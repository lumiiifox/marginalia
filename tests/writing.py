"""Writing (Study → Writing): your own essays. Run after changes to drafts or the writing page:  python3 tests/writing.py

Made-up notes and essays only, phone-sized touch screen. Checks that:
  1. Study has a Writing section, between Learning and Practice, whose cards open the list of essays and New essay;
  2. New essay (blank or from a template) opens the writing page; the list leaves out lesson notes and the course's responses;
  3. typing saves by itself, as ordinary draft items: a line starting with # is a heading, a blank line starts a paragraph;
     the word count follows the typing and leaves out a template's guide lines;
  4. a note in the essay stays where it was, between two boxes of text, and words typed on either side keep their place;
  5. words typed just before leaving the page are saved, and a redraw while typing keeps the words and the cursor;
  6. Export saves a text file and a Markdown file (quotations with their citation, guide lines left out) and shares the text;
  7. the essay is an ordinary draft: Arrange opens it in Drafts, whose Write button comes back, and it passes the backup check.
Needs: pip install playwright && playwright install chromium
"""
import os
import asyncio, subprocess, sys, time
from playwright.async_api import async_playwright

PORT = int(os.environ.get("MG_PORT", 8841))  # tests/run.py gives each test its own port
URL = f"http://localhost:{PORT}/index.html"
READY = "typeof idb !== 'undefined' && idb && S.mode === 'ready'"
SEED = """(async () => {
  const now = Date.now();
  await put('texts', 'b1', { title: 'A Made-up Treatise', author: 'Nobody, Anne', year: '1900', sections: [], createdAt: now, updatedAt: now });
  await put('notes', 'n1', { textId: 'b1', kind: 'passage', passage: 'freedom is the recognition of necessity', gloss: 'An invented line.', page: '12', createdAt: now, updatedAt: now });
  await put('drafts', 'course-notes-foundations', { title: 'Lesson notes · What is philosophy?', items: [{ t: 'p', x: 'lesson words' }], createdAt: now, updatedAt: now });
  await put('drafts', 'learning-x', { title: 'A course response', items: [{ t: 'p', x: 'response' }], createdAt: now, updatedAt: now });
  await put('drafts', 'e1', { title: 'On necessity', items: [{ t: 'h', x: 'Introduction' }, { t: 'p', x: 'Before the note.' }, { t: 'note', id: 'n1' }, { t: 'p', x: 'After the note.' }], createdAt: now - 5000, updatedAt: now - 5000 });
})()"""

failures = []
def check(ok, what):
    print(("ok   " if ok else "FAIL ") + what)
    if not ok: failures.append(what)

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        ctx = await browser.new_context(bypass_csp=True, viewport={"width": 412, "height": 915}, device_scale_factor=2.625, is_mobile=True, has_touch=True)
        page = await ctx.new_page(); errs = []
        page.on("pageerror", lambda e: errs.append(str(e)))
        page.on("console", lambda m: m.type == "error" and "Failed to load resource" not in m.text and errs.append(m.text))
        await page.route("https://commons.wikimedia.org/**", lambda r: r.abort())
        await page.goto(URL); await page.wait_for_function(READY)
        await page.evaluate(SEED)
        draft = lambda i: page.evaluate(f"JSON.parse(JSON.stringify(S.drafts.get('{i}') || null))")
        saved = lambda i: page.evaluate(f"idbAll('drafts').then((all) => {{ const r = new Map(all).get('{i}'); return r ? JSON.parse(JSON.stringify(r)) : null; }})")

        # 1 Study: Learning, then Writing, then Practice
        await page.evaluate("go({ screen: 'study' })"); await page.wait_for_timeout(200)
        heads = await page.evaluate("[...document.querySelectorAll('#main .studygroup > h2')].map((h) => h.textContent)")
        order = await page.evaluate("(() => { const all = [...document.querySelectorAll('#main #opencourse, #main .studygroup')]; return all.map((x) => x.id || x.querySelector('h2').textContent); })()")
        check(heads[:2] == ["Writing", "Practice"] and order[:3] == ["opencourse", "Writing", "Practice"], f"Study has Writing between Learning and Practice ({order})")
        sub = await page.inner_text("#openwriting")
        check("1 essay" in sub and "word" in sub, f"the Your essays card counts essays and words, lesson notes left out ({sub!r})")
        await page.click("#openwriting"); await page.wait_for_timeout(200)
        rows = await page.evaluate("[...document.querySelectorAll('[data-write]')].map((b) => b.dataset.write)")
        check(await page.evaluate("S.screen") == "writing" and rows == ["e1"], f"the list shows your essays only ({rows})")
        tab = await page.evaluate("document.querySelector('#tabbar [data-tab=study]').getAttribute('aria-current') || document.querySelector('#tabbar [data-tab=study]').className")
        check("page" in tab or "on" in tab, f"the Study tab stays lit ({tab})")

        # 2 New essay from a template
        await page.click("#newessay"); await page.wait_for_selector("#d-title")
        first = await page.evaluate("(() => { const r = document.querySelector('input[name=tpl]'); return [r.value, r.checked, r.closest('label').textContent.trim().startsWith('No template')]; })()")
        check(first == ["", True, True], f"New essay offers No template first, chosen unless you pick a template ({first})")
        await page.fill("#d-title", "Argued essay"); await page.check("input[name=tpl][value=argue]"); await page.click("button[type=submit]")
        await page.wait_for_timeout(400)
        nid = await page.evaluate("S.draftId")
        check(await page.evaluate("S.screen") == "write" and (await draft(nid))["title"] == "Argued essay", "New essay opens the writing page")
        words = await page.inner_text("#w-count")
        check(words == "0 words", f"a template's guide lines don't count as words ({words})")
        text = await page.input_value("textarea[data-wrun='0']")
        check(text.startswith("# Introduction\n\nGuide: "), "the template's headings show as lines starting with #")

        # 3 typing saves as headings and paragraphs
        await page.fill("textarea[data-wrun='0']", "# Thesis\n\nFreedom is a kind of knowledge.\nIt has degrees.\n\n\n# Objection\n\nBut knowledge is not action.")
        await page.dispatch_event("textarea[data-wrun='0']", "input")
        check(await page.inner_text("#w-count") == "14 words", f"the count follows the typing, headings left out ({await page.inner_text('#w-count')})")
        await page.wait_for_timeout(900)
        items = (await saved(nid))["items"]
        check(items == [{"t": "h", "x": "Thesis"}, {"t": "p", "x": "Freedom is a kind of knowledge.\nIt has degrees."}, {"t": "h", "x": "Objection"}, {"t": "p", "x": "But knowledge is not action."}],
              f"typing is saved by itself as headings and paragraphs ({items})")
        check(await page.inner_text("#w-saved") == "Saved", "the page says it is saved")

        # 4 a note between two boxes of text
        await page.evaluate("go({ screen: 'write', draftId: 'e1' })"); await page.wait_for_timeout(300)
        boxes = await page.evaluate("[...document.querySelectorAll('textarea[data-wrun]')].map((t) => t.value)")
        check(boxes == ["# Introduction\n\nBefore the note.", "After the note."] and await page.evaluate("!!document.querySelector('.essay .wnote')"),
              f"a note sits between two boxes of text ({boxes})")
        await page.fill("textarea[data-wrun='1']", "After the note, revised.\n\nA new paragraph.")
        await page.dispatch_event("textarea[data-wrun='1']", "input"); await page.wait_for_timeout(900)
        items = (await saved("e1"))["items"]
        check([it.get("x", it.get("id")) for it in items] == ["Introduction", "Before the note.", "n1", "After the note, revised.", "A new paragraph."], f"words on either side of a note keep their place ({items})")

        # 5 leaving straight after typing, and a redraw while typing
        await page.fill("textarea[data-wrun='0']", "# Introduction\n\nBefore the note, last words.")
        await page.dispatch_event("textarea[data-wrun='0']", "input")
        await page.evaluate("go({ screen: 'writing' })"); await page.wait_for_timeout(300)
        check((await saved("e1"))["items"][1]["x"] == "Before the note, last words.", "words typed just before leaving are saved")
        await page.evaluate("go({ screen: 'write', draftId: 'e1' })"); await page.wait_for_timeout(300)
        await page.focus("textarea[data-wrun='1']")
        await page.evaluate("(() => { const t = document.querySelector(\"textarea[data-wrun='1']\"); t.value = 'Typed, not yet saved.'; t.setSelectionRange(5, 5); t.dispatchEvent(new Event('input', { bubbles: true })); })()")
        await page.evaluate("put('terms', 'g9', { t: 'Unrelated', d: 'a save elsewhere redraws the screen', createdAt: 1, updatedAt: 1 })"); await page.wait_for_timeout(200)
        kept = await page.evaluate("(() => { const t = document.activeElement; return [t.dataset.wrun, t.value, t.selectionStart]; })()")
        check(kept == ["1", "Typed, not yet saved.", 5], f"a redraw while typing keeps the words and the cursor ({kept})")

        # 6 export
        await page.evaluate("(() => { window.SAVED = []; saveFile = async (name, text, type) => { SAVED.push([name, String(text), type]); return true; }; navigator.share = async (d) => { SAVED.push(['share', d.text, d.title]); }; return 1; })()")
        for how in ("txt", "md", "share"):
            await page.evaluate(f"essayExport('e1', '{how}')"); await page.wait_for_timeout(150)
        out = await page.evaluate("SAVED")
        names = [o[0] for o in out]
        check(names == ["on-necessity.txt", "on-necessity.md", "share"], f"Export saves a text file and a Markdown file, and shares ({names})")
        txt, md, shared = out[0][1], out[1][1], out[2][1]
        check(txt.startswith("On necessity\n\nIntroduction\n\nBefore the note, last words.") and "    freedom is the recognition of necessity" in txt and "A Made-up Treatise" in txt,
              "the text file has the title, headings, paragraphs and the quotation with its citation")
        check("## Introduction" in md and "> freedom is the recognition of necessity" in md, "the Markdown file has headings and the quotation")
        check(shared == txt, "Share sends the same text")
        await page.evaluate("go({ screen: 'write', draftId: S.drafts.has('x') ? 'x' : [...S.drafts.keys()].find((k) => S.drafts.get(k).title === 'Argued essay') })"); await page.wait_for_timeout(200)
        await page.click("#w-export"); await page.wait_for_selector("#ex-txt")
        check(await page.evaluate("!!document.querySelector('#ex-md') && !!document.querySelector('#ex-share') && !!document.querySelector('#ex-crit')"), "the export menu offers text, Markdown, share and critique")
        await page.evaluate("stepBack()"); await page.wait_for_timeout(200)

        # 7 an ordinary draft
        await page.evaluate("go({ screen: 'write', draftId: 'e1' })"); await page.wait_for_timeout(200)
        await page.click("#w-arrange"); await page.wait_for_timeout(300)
        check(await page.evaluate("[S.screen, S.draftId]") == ["draft", "e1"], "Arrange opens the essay in Drafts")
        await page.click("#d-write"); await page.wait_for_timeout(300)
        check(await page.evaluate("S.screen") == "write", "Write in Drafts opens the writing page")
        check(await page.evaluate("[...S.drafts.entries()].every(([, d]) => VALID.drafts(d))"), "every essay passes the backup check")
        check(not errs, "no script errors" + (f": {errs}" if errs else ""))
        await browser.close()

server = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "-d", str(__import__('pathlib').Path(__file__).resolve().parent.parent)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    time.sleep(1); asyncio.run(main())
finally:
    server.terminate()
print(f"\n{len(failures)} failed" if failures else "\nall passed")
sys.exit(1 if failures else 0)
