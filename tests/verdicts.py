"""Verdicts kept with a chapter: Claude's reply to Copy for Claude, pasted back. Run after changes to Where you left off, Notes and
summaries, Copy for Claude, backup or restore:  python3 tests/verdicts.py

Made-up book only, phone-sized touch screen. Checks that:
  1. Where you left off offers Keep Claude's verdict beside Copy for Claude; the sheet refuses an empty verdict, takes one from the
     clipboard, and saves a dated, credited verdict on the chapter, changing nothing else about the book;
  2. Where you left off shows the newest verdict open, and says how many earlier ones Notes and summaries has;
  3. Notes and summaries lists a chapter's verdicts oldest first, the newest open; Remove takes two taps, and removing the last one
     leaves the book as it was before;
  4. Copy for Claude adds the chapter's earlier verdicts as a last, quoted section, oldest first, and has none without them;
     the notes export has them under the chapter's summary;
  5. restore keeps both copies' verdicts, whichever copy of the book wins; a backup with a malformed verdict is refused;
     the study backup (cloud) carries them.
Needs: pip install playwright && playwright install chromium
"""
import os
import asyncio, subprocess, sys, time
from playwright.async_api import async_playwright

PORT = int(os.environ.get("MG_PORT", 8809))  # tests/run.py gives each test its own port
URL = f"http://localhost:{PORT}/index.html"
READY = "typeof idb !== 'undefined' && idb && S.mode === 'ready'"
DAY = 86400000
SEED = """(DAY) => (async () => {
  const now = Date.now();
  const B = [{ k: 'pg', x: '1' }, { k: 'h', l: 1, x: 'Chapter 1', s: 'c1' }];
  for (let n = 0; n < 20; n++) B.push({ k: 'p', x: 'Paragraph ' + n + ' argues that every event has a cause, and so on.' });
  B.push({ k: 'h', l: 1, x: 'Chapter 2', s: 'c2' });
  for (let n = 0; n < 20; n++) B.push({ k: 'p', x: 'Later paragraph ' + n + ' turns to freedom.' });
  await put('content', 'b1', B);
  await put('texts', 'b1', { title: 'A made-up book', author: 'Nobody', hasContent: true, total: B.length, pos: 12, readAt: now - DAY,
    sections: [{ id: 'c1', label: 'Chapter 1' }, { id: 'c2', label: 'Chapter 2' }],
    summaries: { c1: 'Every event has a cause, so nothing happens by chance.' }, createdAt: now - 9 * DAY, updatedAt: now - 9 * DAY });
})()"""

failures = []
def check(ok, what):
    print(("ok   " if ok else "FAIL ") + what)
    if not ok: failures.append(what)

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        ctx = await browser.new_context(bypass_csp=True, viewport={"width": 412, "height": 915}, device_scale_factor=2.625, is_mobile=True, has_touch=True)
        await ctx.grant_permissions(["clipboard-read", "clipboard-write"], origin=f"http://localhost:{PORT}")
        page = await ctx.new_page(); errs = []
        page.on("pageerror", lambda e: errs.append(str(e)))
        page.on("console", lambda m: m.type == "error" and "Failed to load resource" not in m.text and errs.append(m.text))
        await page.route("https://commons.wikimedia.org/**", lambda r: r.abort())
        await page.goto(URL); await page.wait_for_function(READY)
        await page.evaluate(SEED, DAY)
        book = lambda: page.evaluate("JSON.parse(JSON.stringify(S.texts.get('b1')))")
        before = await book()

        # 1 keeping a verdict from Where you left off
        await page.evaluate("go({ screen: 'text', textId: 'b1' })"); await page.wait_for_selector("#bsum")
        brief = page.locator(".brief")
        check(await brief.locator("[data-copyclaude='c1']").count() == 1 and await brief.locator("[data-addverdict='c1']").inner_text() == "Keep Claude's verdict",
              "Where you left off offers Keep Claude's verdict beside Copy for Claude")
        await brief.locator("[data-addverdict='c1']").click(); await page.wait_for_selector("#v-x")
        check(await page.input_value("#v-by") == "Claude", "the sheet credits Claude unless you change it")
        await page.click("button[type=submit]"); await page.wait_for_timeout(200)
        check("Paste or write the verdict" in await page.inner_text("#err"), "an empty verdict is refused")
        await page.evaluate("navigator.clipboard.writeText('The inference from cause to necessity is **not shown**.\\n\\n> every event has a cause\\n\\nRevise the second sentence.')")
        await page.click("#v-paste"); await page.wait_for_timeout(200)
        check((await page.input_value("#v-x")).startswith("The inference from cause"), "Paste from the clipboard fills the box")
        await page.click("button[type=submit]"); await page.wait_for_timeout(400)
        after = await book()
        vs = (after.get("verdicts") or {}).get("c1") or []
        now = await page.evaluate("Date.now()")
        check(len(vs) == 1 and vs[0]["by"] == "Claude" and vs[0]["x"].endswith("Revise the second sentence.") and vs[0]["id"] and abs(vs[0]["at"] - now) < 60000,
              f"saving keeps one dated verdict, credited to Claude, on the chapter ({vs})")
        same = {k: v for k, v in after.items() if k not in ("verdicts", "updatedAt")} == {k: v for k, v in before.items() if k != "updatedAt"}
        check(same, "...and changes nothing else about the book")

        # 2 shown in Where you left off
        await page.wait_for_selector(".brief details.verdict[open]")
        shown = await page.inner_text(".brief details.verdict")
        check("Claude" in shown and "not shown" in shown and await page.locator(".brief details.verdict b", has_text="not shown").count() == 1
              and await page.locator(".brief details.verdict blockquote").count() == 1,
              f"Where you left off shows the verdict open, credited, with its bold and quoted lines ({shown[:120]!r})")
        check(await page.locator(".brief .verdict [data-verdictdel]").count() == 0, "...with no Remove there")
        await page.evaluate("(DAY) => (async () => { const t = S.texts.get('b1'); await put('texts', 'b1', { ...t, verdicts: { c1: [{ id: 'older', at: Date.now() - 3 * DAY, by: 'Claude', x: 'An older verdict.' }, ...t.verdicts.c1] } }); render(); })()", DAY)
        await page.wait_for_timeout(300)
        shown = await page.inner_text(".brief")
        check("not shown" in shown and "An older verdict" not in shown and "1 earlier in Notes and summaries" in shown and "Keep a new verdict" in shown,
              "with two, it shows the newest and points to the earlier one")

        # 3 Notes and summaries
        await page.click("#booknotes"); await page.wait_for_selector("#sheetroot .nsec")
        sec = page.locator("#sheetroot .nsec").first
        order = await sec.locator("details.verdict").evaluate_all("els => els.map((e) => [e.dataset.vid, e.open])")
        check(len(order) == 2 and order[0] == ["older", False] and order[1][1] is True, f"Notes and summaries lists them oldest first, the newest open ({order})")
        await sec.locator("details[data-vid='older'] summary").click()
        await sec.locator("[data-verdictdel='older']").click(); await page.wait_for_timeout(150)
        check(len((await book())["verdicts"]["c1"]) == 2 and await sec.locator("[data-verdictdel='older']").inner_text() == "Tap again to delete",
              "one tap on Remove only asks to be sure")
        await sec.locator("[data-verdictdel='older']").click(); await page.wait_for_timeout(400)
        check([c["x"][:20] for c in (await book())["verdicts"]["c1"]] == ["The inference from c"], "the second tap removes it")
        await page.wait_for_selector("#sheetroot .nsec details.verdict")
        check(await page.locator("#sheetroot .nsec details.verdict").count() == 1, "...and the panel shows what is left")

        await page.click("#pclose"); await page.wait_for_timeout(200)

        # 4 Copy for Claude and the notes export
        md = await page.evaluate("studyMarkdown('b1', ['c1'])")
        tail = md.split("## 4. Earlier verdicts")[-1] if "## 4. Earlier verdicts" in md else ""
        check(md.index("## 3. My open questions") < md.index("## 4. Earlier verdicts") and "> The inference from cause" in tail and "> > every event has a cause" in tail
              and "### Claude," in tail, "Copy for Claude ends with the chapter's verdicts, quoted line by line")
        md2 = await page.evaluate("studyMarkdown('b1', ['c2'])")
        check("Earlier verdicts" not in md2, "...and a chapter without verdicts has no such section")
        notes = await page.evaluate("notesMarkdown('b1')")
        check(notes.index("*Summary.*") < notes.index("*Verdict, Claude, ") < notes.index("> The inference from cause"), "the notes export has the verdict under the chapter's summary")

        # 5 restore and backups
        data = await page.evaluate("backupData()")
        data["texts"]["b1"]["verdicts"]["c1"].append({"id": "fromphone", "at": 1700000000000, "by": "Claude", "x": "Written on the phone."})
        data["texts"]["b1"]["updatedAt"] = 1  # the backup's copy is older: this device's copy wins
        await page.evaluate("(d) => applyRestore(planRestore(d), false)", data); await page.wait_for_timeout(300)
        xs = [c["x"] for c in (await book())["verdicts"]["c1"]]
        check(xs[0] == "Written on the phone." and len(xs) == 2, f"restoring an older copy of the book adds its verdict, in date order ({xs})")
        data["texts"]["b1"]["updatedAt"] = 9e12; data["texts"]["b1"]["verdicts"] = {"c2": [{"id": "only-in-backup", "at": 1, "x": "Old one."}]}
        await page.evaluate("(d) => applyRestore(planRestore(d), false)", data); await page.wait_for_timeout(300)
        v = (await book())["verdicts"]
        check(len(v.get("c1") or []) == 2 and [c["id"] for c in v.get("c2") or []] == ["only-in-backup"],
              f"when the backup's copy wins, this device's verdicts stay ({ {k: len(x) for k, x in v.items()} })")
        bad = {"app": "marginalia", "version": 7, "texts": {"z": {"title": "Bad", "verdicts": {"c1": [{"id": "q", "at": "<img>", "x": "x"}]}}}}
        check(await page.evaluate("(d) => planRestore(d).skipped", bad) == 1, "a backup with a malformed verdict is refused")
        cloud = await page.evaluate("backupData(true)")
        check(len(cloud["texts"]["b1"].get("verdicts", {}).get("c1") or []) == 2, "the study backup carries the verdicts")

        # removing every verdict leaves the record without the field
        await page.evaluate("(async () => { const t = S.texts.get('b1'); await put('texts', 'b1', { ...t, verdicts: { c1: t.verdicts.c1.slice(0, 1) } }); })()")
        await page.evaluate("go({ screen: 'text', textId: 'b1' })"); await page.wait_for_selector("#bsum")
        await page.click("#booknotes"); await page.wait_for_selector("#sheetroot [data-verdictdel]")
        await page.click("#sheetroot [data-verdictdel]"); await page.click("#sheetroot [data-verdictdel]"); await page.wait_for_timeout(400)
        check("verdicts" not in await book(), "removing the last verdict leaves no empty field on the book")
        check(not errs, "no script errors" + (f": {errs}" if errs else ""))
        await browser.close()

server = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "-d", str(__import__('pathlib').Path(__file__).resolve().parent.parent)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    time.sleep(1); asyncio.run(main())
finally:
    server.terminate()
print(f"\n{len(failures)} failed" if failures else "\nall passed")
sys.exit(1 if failures else 0)
