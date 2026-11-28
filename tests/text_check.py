"""Check the text (js/audit.js):  python3 tests/text_check.py

Invented text only. Checks that:
  1. the checks find page headers left as lines and inside paragraphs, a paragraph cut by a page break, words broken at a line end
     and over a page (with a header between), a note number with no note, a gap in the printed pages, OCR debris, and a book
     with no chapters; and leave alone a real hyphen ("pre- and post-war") and a paragraph that ends with its sentence;
  2. each fix keeps every block in its place (no block added or removed): headers are hidden, a cut paragraph carries on, a
     broken word is joined;
  3. a passage a note is on is left as it is, and Undo puts the book back exactly;
  4. the Add text sheet reports the checks before saving; a book's menu opens its check; Check the texts lists every book with
     the most to fix first, and a passage opens the reader there.
"""
import asyncio, json, os, subprocess, sys, time
from pathlib import Path
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent
PORT = int(os.environ.get("MG_PORT", 8813))
URL = f"http://localhost:{PORT}/index.html"
failures = []
def check(ok, what):
    print(("ok   " if ok else "FAIL ") + what)
    if not ok: failures.append(what)

BOOK = [
    {"k": "h", "x": "Chapter One", "s": "s1"}, {"k": "pg", "x": "1"},
    {"k": "p", "x": "An opening paragraph with a note.¹ It runs to the page end and Every-"}, {"k": "pg", "x": "2"}, {"k": "p", "x": "INVENTED BOOK"},
    {"k": "p", "x": "thing carries on with knowl- edge broken, and a pre- and post-war compound kept."},
    {"k": "p", "x": "A sentence that the page cuts"}, {"k": "pg", "x": "3"}, {"k": "p", "x": "INVENTED BOOK"}, {"k": "p", "x": "and carries on after the page."},
    {"k": "p", "x": "This one ends properly."}, {"k": "pg", "x": "4"}, {"k": "p", "x": "INVENTED BOOK"}, {"k": "p", "x": "A new paragraph.² With ¬ debris."},
    {"k": "pg", "x": "7"}, {"k": "p", "x": "INVENTED BOOK"}, {"k": "p", "x": "Last paragraph."},
    {"k": "fn", "x": "1. The first note."},
]

async def main():
    server = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "-d", str(ROOT)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1)
    try:
        async with async_playwright() as p:
            browser = await p.chromium.launch(); ctx = await browser.new_context(bypass_csp=True, service_workers="block", viewport={"width": 390, "height": 820})
            page = await ctx.new_page(); errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            await page.goto(URL); await page.wait_for_function("typeof idb !== 'undefined' && idb && S.mode === 'ready'")
            info = {"title": "Invented Book", "author": "A. Writer", "sections": [{"id": "s1", "label": "Chapter One"}]}
            found = await page.evaluate("([B, info]) => Object.fromEntries(checkBlocks(B, info).map((r) => [r.kind, [r.n, r.at]]))", [BOOK, info])
            check(found.get("heads", [0, []])[1] == [4, 8, 12, 15], f"the repeated header lines are found ({found.get('heads')})")
            check(found.get("splitpara", [0, []])[1] == [9], f"the paragraph the page cut is found, and the one that ends its sentence is not ({found.get('splitpara')})")
            check(found.get("brokenword", [0])[0] == 2, f"a word broken over the page (past a header) and one inside a paragraph are found, a real hyphen is not ({found.get('brokenword')})")
            check(found.get("orphans", [0, []])[1] == [13], f"note 2, which has no note, is found; note 1 is not ({found.get('orphans')})")
            check(found.get("pagegaps", [0])[0] == 2, f"pages 5 and 6 missing are found ({found.get('pagegaps')})")
            check(found.get("debris", [0])[0] == 1 and "nochapters" not in found and "inhead" not in found, f"debris found; chapters present; header lines not counted twice ({sorted(found)})")
            none = await page.evaluate("() => checkBlocks([{k:'p',x:'Plain text with no chapters.'}], {}).map((r) => r.kind)")
            check(none == ["nochapters"], f"a book with no chapters says so ({none})")
            # the fixes, on a stored book
            await page.evaluate("""async (B) => {
              await put('texts', 'ck-book', { title: 'Invented Book', author: 'A. Writer', hasContent: true, total: B.length, sections: [{ id: 's1', label: 'Chapter One' }], status: 'reading', updatedAt: 1, createdAt: 1 });
              await put('content', 'ck-book', B); S.content.delete('ck-book');
              await put('notes', 'ck-note', { textId: 'ck-book', at: 13, passage: 'A new paragraph.', kind: 'note', gloss: 'Mine', createdAt: 1, updatedAt: 1 });
            }""", BOOK)
            await page.evaluate("go({ screen: 'check', checkTid: 'ck-book' })")
            await page.wait_for_selector("[data-checkfix=heads]")
            groups = await page.locator(".checkgroup h2").all_inner_texts()
            check(len(groups) == 6 and groups[0].startswith("Page headers"), f"the book's check lists each kind with its count ({groups})")
            for kind in ("heads", "splitpara", "brokenword"):
                await page.click(f"[data-checkfix={kind}]"); await page.wait_for_timeout(300)
            after = await page.evaluate("(async () => (await idbGet('content', 'ck-book')).map((b) => [b.k, b.st || '', b.x]))()")
            check(len(after) == len(BOOK), "no block is added or removed, so every note and page keeps its place")
            check([a[1] for i, a in enumerate(after) if i in (4, 8, 12, 15)] == ["hide"] * 4, "the header lines are hidden")
            check(after[9][0] == "c" and after[2][2].endswith("Everything") and after[5][0] == "c" and after[5][2].startswith("carries on with knowledge broken")
                  and "pre- and post-war" in after[5][2], f"the cut paragraph carries on and broken words are joined, a real hyphen kept ({after[2][2][-12:]!r}, {after[5][2][:40]!r})")
            # a note's passage stays as it is
            await page.evaluate("""async () => { const B = await idbGet('content', 'ck-book'); B[13] = { ...B[13], x: 'A new para- graph.² With ¬ debris.' }; await put('content', 'ck-book', B); S.content.set('ck-book', B); await put('texts', 'ck-book', { ...S.texts.get('ck-book'), updatedAt: 2 }); }""")
            await page.evaluate("go({ screen: 'check', checkTid: 'ck-book' })"); await page.wait_for_selector("[data-checkfix=brokenword]")
            await page.click("[data-checkfix=brokenword]"); await page.wait_for_timeout(300)
            kept = await page.evaluate("(async () => (await idbGet('content', 'ck-book'))[13].x)()")
            toast = await page.locator("#toast").inner_text()
            check(kept == "A new para- graph.² With ¬ debris." and "notes" in toast, f"a passage your note is on is left alone, and the toast says why ({toast!r})")
            # undo
            await page.evaluate("""async () => { const B = await idbGet('content', 'ck-book'); B[13] = { ...B[13], x: 'Another broken- word here.' }; await del('notes', 'ck-note'); await put('content', 'ck-book', B); S.content.set('ck-book', B); await put('texts', 'ck-book', { ...S.texts.get('ck-book'), updatedAt: 3 }); }""")
            before = await page.evaluate("(async () => JSON.stringify(await idbGet('content', 'ck-book')))()")
            await page.evaluate("go({ screen: 'check', checkTid: 'ck-book' })"); await page.wait_for_selector("[data-checkfix=brokenword]")
            await page.click("[data-checkfix=brokenword]"); await page.wait_for_timeout(300)
            fixed = await page.evaluate("(async () => (await idbGet('content', 'ck-book'))[13].x)()")
            await page.click("#toast button"); await page.wait_for_timeout(300)
            back = await page.evaluate("(async () => JSON.stringify(await idbGet('content', 'ck-book')))()")
            check(fixed == "Another brokenword here." and back == before, "Undo puts the book back exactly")
            # a passage opens the reader there
            await page.evaluate("go({ screen: 'check', checkTid: 'ck-book' })"); await page.wait_for_selector("[data-checkgo]")
            at = int(await page.locator("[data-checkgo]").first.get_attribute("data-checkgo"))
            await page.locator("[data-checkgo]").first.click(); await page.wait_for_function("S.screen === 'reader' && R.blocks")
            check(await page.evaluate("S.textId") == "ck-book", f"a listed passage opens the book in the reader (block {at})")
            # the library-wide list: the most to fix first
            await page.evaluate("""async () => { await put('texts', 'ck-clean', { title: 'A Clean Book', hasContent: true, total: 2, sections: [{ id: 'c1', label: 'One' }], status: 'reading', updatedAt: 1, createdAt: 1 });
              await put('content', 'ck-clean', [{ k: 'h', x: 'One', s: 'c1' }, { k: 'p', x: 'Clean text.' }]); go({ screen: 'checks' }); }""")
            await page.wait_for_function("document.querySelectorAll('[data-checkbook]').length >= 2 && !/Checking/.test(document.querySelector('.gl-head .sub').textContent)")
            order = await page.evaluate("[...document.querySelectorAll('[data-checkbook]')].map((b) => b.dataset.checkbook).filter((id) => id.startsWith('ck-'))")
            check(order == ["ck-book", "ck-clean"], f"Check the texts lists the book with the most to fix first ({order})")
            check(await page.evaluate("!S.content.has('ck-clean')"), "a book loaded only to be checked isn't kept in memory")
            await page.click("[data-checkbook='ck-clean']"); await page.wait_for_function("S.screen === 'check' && !/Checking…/.test(document.querySelector('#main').innerText)")
            check("found nothing" in await page.locator("#main").inner_text(), "a clean book says the checks found nothing")
            # the shelf menu and the Add text sheet
            await page.evaluate("bookMenu('ck-clean')"); await page.click("#bm-check")
            check(await page.evaluate("S.screen === 'check' && S.checkTid === 'ck-clean'"), "a book's menu opens its check")
            await page.evaluate("go({ screen: 'shelf' })"); await page.evaluate("textSheet(null)")
            html = "<html><head><title>Invented</title></head><body><h2>One</h2><span role='doc-pagebreak' aria-label='1'></span><p>A sentence the page</p><span role='doc-pagebreak' aria-label='2'></span><p>cuts in two.</p><h2>Two</h2><p>x</p><h2>Three</h2><p>y</p></body></html>"
            await page.set_input_files("#f-file", files=[{"name": "invented.html", "mimeType": "text/html", "buffer": html.encode()}])
            await page.wait_for_function("!document.querySelector('#f-check').hidden")
            line = await page.locator("#f-check").inner_text()
            check("paragraphs cut by a page break (1)" in line.lower(), f"the Add text sheet reports the checks before saving ({line!r})")
            check(not errors, f"no script errors ({errors})")
            await browser.close()
    finally:
        server.terminate()
    if failures: print(f"\n{len(failures)} failed"); sys.exit(1)
    print("\nall passed")

asyncio.run(main())
