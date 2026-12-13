"""The Android app's side of the page (js/native.js). Run after changes to saving, backups or js/native.js:  python3 tests/native.py

The Android app (android/) answers to window.MarginaliaNative; this test stands in for it with a pretend phone, so it runs in the
same browser as the other tests. Made-up records only. Checks that:
  1. on the website there is no NATIVE, and nothing changes;
  2. in the app, Save backup and every export go to the phone (Documents › Marginalia), whole, however large, and say where;
     a file the phone couldn't save says so;
  3. the automatic backup writes a complete backup once a day, skips a library that is only what a new copy starts with, and the
     backup screen says when it last ran and which version of the app this is;
  4. the clipboard, the share sheet, keeping the screen on, the phone's voice and a buzz go through the phone;
  5. the status bar is given the page's colour, and the automatic-backup setup says where the token is kept.
The emulator test (android/ci/smoke.py, run by .github/workflows/android.yml) checks the same things on a real Android WebView.
Needs: pip install playwright && playwright install chromium
"""
import os
import asyncio, base64, json, subprocess, sys, time
from pathlib import Path
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent
PORT = int(os.environ.get("MG_PORT", 8823))  # tests/run.py gives each test its own port
URL = f"http://localhost:{PORT}/index.html"
READY = "typeof idb !== 'undefined' && idb && S.mode === 'ready'"

# A pretend phone: keeps what the page sends it, and answers the way android/…/Bridge.java does.
PHONE = """window.MarginaliaNative = {
  n: 0, files: {}, log: [], failNext: false,
  info() { return JSON.stringify({ version: "2026.12.13-test", build: 7, folder: "Documents/Marginalia" }); },
  begin(kind, name, mime) { const id = "f" + (++this.n); this.files[id] = { kind, name, mime, parts: [] }; return id; },
  append(id, b64) { this.files[id].parts.push(b64); return true; },
  finish(id) { const f = this.files[id], fail = this.failNext; this.failNext = false; f.finished = true;
    setTimeout(() => NATIVE._done(id, !fail, fail ? { error: "No space left on the phone." } : { name: f.kind === "auto" ? "marginalia-auto-backup.json" : f.name, folder: "Documents/Marginalia" }), 5); },
  cancel(id) { this.files[id].cancelled = true; },
  copyText(t) { this.clip = t; this.html = ""; return true; }, copyHtml(h, t) { this.clip = t; this.html = h; return true; }, readClipboard() { return this.clip || ""; },
  share(title, text) { this.shared = [title, text]; }, open(u) { this.opened = u; },
  keepAwake(on) { this.log.push("awake:" + on); this.awake = on; }, setBars(c) { this.bars = c; },
  speak(t, lang, rate) { this.spoken = [t, lang, rate]; }, stopSpeaking() { this.log.push("hush"); }, vibrate(p) { this.buzz = p; },
};"""
# Every file the pretend phone was sent, put back together from its pieces.
FILES = """() => Object.values(MarginaliaNative.files).map((f) => {
  const bytes = f.parts.map((p) => Uint8Array.from(atob(p), (c) => c.charCodeAt(0)));
  const all = new Uint8Array(bytes.reduce((n, b) => n + b.length, 0)); let at = 0; for (const b of bytes) { all.set(b, at); at += b.length; }
  return { kind: f.kind, name: f.name, mime: f.mime, pieces: f.parts.length, finished: !!f.finished, cancelled: !!f.cancelled, text: new TextDecoder().decode(all) };
})"""

failures = []
def check(ok, what):
    print(("ok   " if ok else "FAIL ") + what)
    if not ok: failures.append(what)

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()

        # 1 the website
        ctx = await browser.new_context(bypass_csp=True, viewport={"width": 390, "height": 820})
        await ctx.route("**/*", lambda r: r.abort() if "localhost" not in r.request.url else r.continue_())
        page = await ctx.new_page(); errs = []
        page.on("pageerror", lambda e: errs.append(str(e)))
        await page.goto(URL); await page.wait_for_function(READY)
        await page.click('.tab[data-tab="shelf"]'); await page.wait_for_timeout(300)
        web = await page.evaluate("[NATIVE, !!document.getElementById('autobackup'), !!document.getElementById('appver'), typeof navigator.clipboard.writeText]")
        check(web == [None, False, True, "function"], f"on the website there is no NATIVE, no automatic-backup line, and the browser's clipboard ({web})")
        await ctx.close()

        # 2-5 the app
        ctx = await browser.new_context(bypass_csp=True, viewport={"width": 390, "height": 820}, has_touch=True, is_mobile=True)
        await ctx.route("**/*", lambda r: r.abort() if "localhost" not in r.request.url else r.continue_())
        await ctx.add_init_script(PHONE)
        page = await ctx.new_page()
        page.on("pageerror", lambda e: errs.append(str(e)))
        await page.goto(URL); await page.wait_for_function(READY)
        await page.click('.tab[data-tab="shelf"]'); await page.wait_for_timeout(300)  # Library: the backups footer
        first = await page.evaluate("[NATIVE.version, MarginaliaNative.bars, document.getElementById('appver').textContent, document.getElementById('autobackup').textContent]")
        check(first[0] == "2026.12.13-test" and first[1] == "#e4d8c4", f"the app reads its version from the phone and gives the status bar the page's colour ({first[:2]})")
        check(first[2] == "App version 2026.12.13-test.", f"the backup screen shows the app's version ({first[2]})")
        check("once a day" in first[3] and "Documents › Marginalia" in first[3], f"before the first automatic backup, the backup screen says where and how often it will run ({first[3]})")

        # 3 the automatic backup: nothing of yours yet, nothing to keep
        none = await page.evaluate("""(async () => {
          await put("daily", "dq-shown", { first: Date.now(), seen: [Date.now()] }); // a question only shown on the home screen
          return [await NATIVE.autoBackup(true), Object.keys(MarginaliaNative.files).length]; })()""")
        check(none == [None, 0], f"a library with nothing of yours in it (questions only shown, never answered) isn't backed up automatically ({none})")
        same = await page.evaluate("""(async () => {
          const d = await backupData(), t = await NATIVE.backupBlob(d).text();
          const odd = { app: "x", u: undefined, pin: { at: 3, gone: undefined }, list: [1, undefined], when: new Date(0), store: { a: { b: [1, "é…"] }, skip: undefined } };
          return [t === JSON.stringify(d), await NATIVE.backupBlob(odd).text() === JSON.stringify(odd)]; })()""")
        check(same == [True, True], f"the automatic backup is written piece by piece as exactly the same text as Save backup's ({same})")
        await page.evaluate("""(async () => {
          const now = Date.now();
          await put("texts", "t1", { title: "An Invented Treatise", author: "Nobody, A.", status: "reading", pos: 3, createdAt: now, updatedAt: now, sections: [] });
          await put("content", "t1", [{ k: "p", x: "A first invented paragraph." }, { k: "p", x: "A second invented paragraph." }]);
          await put("notes", "n1", { textId: "t1", kind: "passage", passage: "invented", gloss: "an invented gloss", page: "1", createdAt: now, updatedAt: now });
        })()""")
        auto = await page.evaluate("(async () => { const r = await NATIVE.autoBackup(true); return [r && r.name, +localStorage.getItem('mg-native-auto') > Date.now() - 60000, document.getElementById('autobackup').textContent]; })()")
        files = await page.evaluate(FILES)
        data = json.loads(files[-1]["text"]) if files else {}
        check(auto[0] == "marginalia-auto-backup.json" and auto[1] and files and files[-1]["kind"] == "auto" and files[-1]["finished"],
              f"the automatic backup goes to the phone as the automatic backup file and is recorded ({auto[:2]}, {files[-1]['kind'] if files else None})")
        check(data.get("app") == "marginalia" and "t1" in data.get("texts", {}) and data.get("content", {}).get("t1", [{}])[0].get("x") == "A first invented paragraph."
              and "n1" in data.get("notes", {}), "the automatic backup is a complete backup: the book, its text and its note")
        check("Automatic backup:" in auto[2] and "previous" in auto[2], f"the backup screen then says when it last ran ({auto[2]})")
        again = await page.evaluate("(async () => [await NATIVE.autoBackup(), Object.keys(MarginaliaNative.files).length])()")
        check(again == [None, 1], f"it runs once a day, not every time it's asked ({again})")

        # 2 saving files
        saved = await page.evaluate("(async () => [await saveFile('invented-notes.md', '# Notes\\n\\nAn invented note — with “quotes”.', 'text/markdown'), document.getElementById('toast').textContent])()")
        f = (await page.evaluate(FILES))[-1]
        check(saved[0] is True and f["kind"] == "file" and f["name"] == "invented-notes.md" and f["text"] == "# Notes\n\nAn invented note — with “quotes”.",
              f"an export goes to the phone whole, under its own name ({f['name']}, {f['kind']})")
        check("Saved to Documents › Marginalia as invented-notes.md" in saved[1], f"and the app says where it went ({saved[1]})")
        big = await page.evaluate("(async () => { const s = 'é…' + 'a'.repeat(2500000) + 'Ω'; await saveFile('big.txt', s, 'text/plain'); return s.length; })()")
        f = (await page.evaluate(FILES))[-1]
        check(f["pieces"] >= 3 and f["text"] == "é…" + "a" * 2500000 + "Ω", f"a large file goes in pieces and comes out identical ({f['pieces']} pieces)")
        await page.evaluate("exportBackup()"); await page.wait_for_timeout(300)
        f = (await page.evaluate(FILES))[-1]
        b = json.loads(f["text"])
        check(f["name"].startswith("marginalia-backup-") and f["kind"] == "file" and "n1" in b["notes"], f"Save backup goes to the phone as a normal backup file ({f['name']})")
        bad = await page.evaluate("(async () => { MarginaliaNative.failNext = true; return [await saveFile('x.md', 'x', 'text/markdown'), document.getElementById('toast').textContent]; })()")
        check(bad[0] is False and "Couldn't save the file: No space left on the phone." in bad[1], f"a file the phone couldn't save says so ({bad})")

        # 4 the phone's clipboard, share sheet, screen, voice and buzz
        clip = await page.evaluate("""(async () => { await navigator.clipboard.writeText('an invented line'); const a = await navigator.clipboard.readText();
          const ok = await copyRich('<b>bold</b> words', 'bold words'); return [a, ok, MarginaliaNative.html, MarginaliaNative.clip]; })()""")
        check(clip == ["an invented line", True, "<b>bold</b> words", "bold words"], f"copying and pasting go through the phone's clipboard, rich copies too ({clip})")
        await page.evaluate("navigator.share({ title: 'A path', text: 'Read this', url: 'https://example.org/p' })")
        check(await page.evaluate("MarginaliaNative.shared") == ["A path", "Read this\nhttps://example.org/p"], "sharing opens the phone's share sheet with the text and link")
        wake = await page.evaluate("(async () => { const l = await navigator.wakeLock.request('screen'); const on = MarginaliaNative.awake; let heard = false; l.addEventListener('release', () => heard = true); await l.release(); return [on, MarginaliaNative.awake, heard, l.released]; })()")
        check(wake == [True, False, True, True], f"keeping the screen on asks the phone, and letting go releases it ({wake})")
        say = await page.evaluate("(() => { sayIt('Spinoza'); return [CAN_SAY, MarginaliaNative.spoken, MarginaliaNative.log.includes('hush')]; })()")
        check(say == [True, ["Spinoza", "en", 0.85], True], f"Hear it said uses the phone's voice ({say})")
        buzz = await page.evaluate("(() => { navigator.vibrate([18, 60, 30]); return MarginaliaNative.buzz; })()")
        check(buzz == "[18,60,30]", f"a buzz goes to the phone ({buzz})")

        # 5 the status bar follows the theme chosen in the app; the token's home is described for the app
        bars = await page.evaluate("(async () => { document.documentElement.dataset.theme = 'dark'; await new Promise((r) => setTimeout(r, 50)); const d = MarginaliaNative.bars; delete document.documentElement.dataset.theme; await new Promise((r) => setTimeout(r, 50)); return [d, MarginaliaNative.bars]; })()")
        check(bars == ["#2a2019", "#e4d8c4"], f"the status bar takes the dark page colour when the app is set to dark, and back ({bars})")
        await page.evaluate("cloudSetup()"); await page.wait_for_timeout(200)
        hint = await page.evaluate("document.getElementById('sheetroot').textContent")
        check("the app's own storage on this phone" in hint and "lumiiifox.github.io" not in hint, "the automatic-backup setup says the token stays in the app's own storage")

        check(not errs, "no script errors" + (f": {errs}" if errs else ""))
        await browser.close()

server = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "-d", str(ROOT)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    time.sleep(1); asyncio.run(main())
finally:
    server.terminate()
print(f"\n{len(failures)} failed" if failures else "\nall passed")
