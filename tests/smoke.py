"""Smoke test for Marginalia. Run before pushing:  python3 tests/smoke.py

Uses made-up records only (never real books). Checks that:
  1. every screen renders at phone and desktop width without script errors or sideways scrolling;
  2. a book opens in the reader from its Read button;
  3. Save backup -> delete the database -> Restore gives back exactly the same library, and it survives a reload;
  4. a backup made to run script (markup in fields the app draws) is refused, and such records already stored draw as text;
  5. Quiz yourself: ten questions from the glossary (the term blanked out of its definition), from one area when one is
     chosen, and "Who wrote it?" from the thinkers' works with no co-author among the wrong answers; a score at the end;
  6. Home is the reading session (Continue reading at your place, a question of yours from that book, From your margins,
     search); Library, Study and Reference are tabs; Reference lists the glossary, branches and thinkers as one list: every entry,
     filters for each, search across them, rows that open their entry, and links to each full screen;
     Thinkers is its own screen (the glossary no longer lists thinkers as an area): in order of birth or on a timeline,
     every dated life read from its dates line, each period on its own scale; a period in the list opens the timeline
     there; search; its quiz asks who wrote what; a thinker's card lists who lived at the same time.
  7. every file index.html loads (css/, js/, data/) is in the service worker's list, and the app opens offline from it.
Needs: pip install playwright && playwright install chromium
"""
import os
import asyncio, json, subprocess, sys, time
from pathlib import Path
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent
PORT = int(os.environ.get("MG_PORT", 8799))  # tests/run.py gives each test its own port
URL = f"http://localhost:{PORT}/index.html"
STORES = ["texts", "notes", "content", "drafts", "compares", "terms", "paths", "wishlist"]

SEED = """async () => {
  const now = Date.now();
  await put("texts", "t1", { title: "Test Book", author: "Author, Test", sections: [{ id: "s1", label: "Ch. 1" }], bookmarks: [{ at: 1 }], summaries: { s1: "summary" }, next: "Work out why the paragraph comes first", source: { name: "test.pdf", kind: "PDF", pages: 12 }, pos: 0, hasContent: true, conc: { label: "Minuit", pairs: [["2", "9"], ["12", "20"]] }, pair: "t2", days: { "2026-10-01": [600, 2400], "2026-10-02": [90, 300] }, createdAt: now, updatedAt: now, readAt: now });
  await put("content", "t1", [{ k: "p", x: "First paragraph of the test text." }, { k: "p", x: "Second paragraph." },
    // structure marked in the reader (Edit): a hidden running head, a chapter title over two lines, a title glued to its paragraph
    { k: "pg", x: "2" }, { k: "p", x: "2 TEST BOOK", st: "hide" }, { k: "h", l: 2, x: "Chapter", st: "chapter", s: "s1" }, { k: "h", l: 2, x: "two", stj: true },
    { k: "p", x: "Part A Then the paragraph.", st: "heading", sth: 6 }, { k: "front", x: "A title page", st: "title" },
    { k: "front", x: "Front matter line", size: 1.4, space: 2.5, heading: true }]);
  await put("notes", "n1", { textId: "t1", kind: "passage", passage: "paragraph", gloss: "a gloss #tag", page: "12", links: [], at: 0, createdAt: now, updatedAt: now,
    followups: [{ id: "f1", at: now, x: "A later thought" }], was: [{ at: now - 86400000, gloss: "an earlier gloss" }], wordAt: now });
  await put("drafts", "d1", { title: "Draft", items: [{ t: "h", x: "Heading" }, { t: "note", id: "n1" }], critiques: [{ id: "cr1", at: now, by: "A tutor", x: "The reading of [E1] is too quick." }], createdAt: now, updatedAt: now });
  await put("compares", "c1", { title: "Comparison", q: "Question?", verdict: "Conclusion", cols: [{ id: "a", label: "A" }], rows: [{ id: "r1", q: "row" }], cells: { "r1:a": { x: "cell", notes: ["n1"] } }, createdAt: now, updatedAt: now });
  await put("paths", "path-test", { version: 1, n: "My research path", d: "A research question", steps: [{ book: "t1", title: "Test Book", author: "Author, Test", secs: ["s1"], why: "Compare the argument", q: ["What follows?"] }], createdAt: now, updatedAt: now });
  await put("wishlist", "wish-test", {title:"Future reading", author:"A scholar", note:"Compare the argument", url:"https://example.com/book", forBook:"t1", status:"wanted", createdAt:now, updatedAt:now});
  await put("terms", "g1", { t: "Test term", d: "a definition", createdAt: now, updatedAt: now });
}"""
DUMP = "async (st) => { const o = {}; for (const s of st) o[s] = Object.fromEntries(await idbAll(s)); return o; }"
READY = "typeof idb !== 'undefined' && idb && S.mode === 'ready'"  # the library read in, not only storage open: the notes load after idb is set
SCREENS = [("library", {}), ("shelf", {}), ("study", {}), ("text", {"textId": "t1"}), ("glossary", {}), ("branches", {}), ("thinkers", {}), ("reference", {}), ("tag", {"tag": "tag"}),
           ("questions", {}), ("drafts", {}), ("draft", {"draftId": "d1"}), ("concord", {}), ("compares", {}), ("compare", {"cmpId": "c1"}), ("paths", {"pathFocus": None}), ("paths", {"pathFocus": "path-test"}), ("plates", {}), ("lessonnotes", {}), ("writing", {}), ("write", {"draftId": "d1"}), ("checks", {}), ("mastery", {}), ("disputes", {}), ("wishlist", {}), ("recommendations", {"recBook": None, "recAll": True})]

failures = []
def check(ok, what):
    print(("ok   " if ok else "FAIL ") + what)
    if not ok: failures.append(what)

async def cloud_backups(browser):
    """Split transport: fabricated books, byte counts, failure recovery and confirmed restore."""
    import base64
    from urllib.parse import urlsplit
    state = {"private": True, "status": 200, "writes": [], "files": {}, "conflict": False, "fail_asset": False}
    device = "11111111-1111-4111-a111-111111111111"
    path = "marginalia-backups/" + device + ".json"
    config = {"repo": "test/private-notes", "token": "github_pat_fake_test_only", "device": device, "enabledAt": 1}
    ctx = await browser.new_context(bypass_csp=True, viewport={"width": 390, "height": 820})
    async def route(r):
        if "api.github.com" not in r.request.url:
            return await (r.continue_() if "localhost" in r.request.url else r.abort())
        url = r.request.url
        if state["status"] != 200:
            return await r.fulfill(status=state["status"], json={"message": "failure"})
        if "/contents/" not in url:
            return await r.fulfill(json={"id": 123, "private": state["private"], "visibility": "private" if state["private"] else "public", "default_branch": "main"})
        key = urlsplit(url).path.split('/contents/')[1]
        old = state['files'].get(key)
        if r.request.method == "GET" and '/objects/' in key: state.setdefault('object_gets', []).append(key)
        if r.request.method == "PUT":
            body = r.request.post_data_json
            if state['conflict'] or (state['fail_asset'] and '/objects/' in key):
                return await r.fulfill(status=409, json={"message": "conflict"})
            if body.get('sha') != (old['sha'] if old else None):
                return await r.fulfill(status=409, json={"message": "wrong SHA"})
            raw = base64.b64decode(body['content']).decode()
            state['writes'].append((key, raw))
            state['files'][key] = {'raw': raw, 'sha': 'sha-' + str(len(state['writes']))}
            return await r.fulfill(status=201, json={"content": {"sha": state['files'][key]['sha']}, "commit": {"sha": "commit-1"}})
        if key == 'marginalia-backups':
            return await r.fulfill(json=[{'type':'file','name': k.split('/')[-1], 'size':len(v['raw'])} for k,v in state['files'].items() if '/objects/' not in k])
        if not old: return await r.fulfill(status=404, json={'message':'missing'})
        if 'raw' in r.request.headers.get('accept',''): return await r.fulfill(body=old['raw'], content_type='application/json')
        return await r.fulfill(json={'type':'file','sha':old['sha']})
    await ctx.route('**/*', route)
    page = await ctx.new_page(); errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    await page.goto(URL); await page.wait_for_function(READY)
    check(await page.evaluate('cloudConfig() === null'), 'automatic backups start disabled')
    await page.evaluate("""async () => {
      await put('texts', 'remote-book', {title:'Éthique', hasContent:true, total:2, updatedAt:1, pos:0, readAt:1});
      await put('content', 'remote-book', [{k:'p', x:'Imported text — 日本語 '.repeat(10000)}, {k:'p', x:'Last page'}]);
      await put('covers', 'remote-book', new Blob(['test cover'], {type:'image/png'}));
      await put('notes', 'remote-note', {textId:'remote-book', gloss:'Différence — 日本語', updatedAt:1, followups:[{id:'f',at:2,x:'Later'}]});
      await idbDo('notes', s => s.put({textId:'remote-book',gloss:'From another tab',updatedAt:2}, 'other-tab'));
      await putClassic('classic-spinoza-ethics', 1);
      await put('notes', 'classic-note', {textId:'classic-spinoza-ethics', gloss:'My classic annotation', updatedAt:1});
    }""")
    await page.evaluate('cloudSetup()')
    check('same origin' in await page.locator('.sheet').inner_text() and 'imported book' in await page.locator('.sheet').inner_text(), 'setup explains shared-origin tokens and local-only books')
    await page.fill('#cloud-repo',config['repo']); await page.fill('#cloud-token',config['token'])
    await page.click('button[type=submit]')
    check(await page.evaluate('cloudConfig() === null'), 'setup requires explicit consent')
    await page.check('#cloud-consent'); state['private'] = False
    await page.click('button[type=submit]'); await page.wait_for_function("!document.querySelector('form[data-busy]')")
    check(await page.evaluate('cloudConfig() === null') and not state['writes'], 'public repository rejected before upload')
    await page.evaluate('closeOverlay()'); state['private'] = True
    await page.evaluate('(c) => cloudSave(c)',config)
    check(await page.evaluate('cloudUpload()'), 'a library with an imported book still backs up its study records')
    check(len(state['writes'])==1 and not any('Imported text' in raw or 'test cover' in raw for _,raw in state['writes']), 'the imported book\'s text and cover never leave the device')
    data = json.loads(state['files'][path]['raw'])
    check(data['layout']=='split-1' and 'content' not in data and 'covers' not in data, 'small manifest contains references instead of text and cover payloads')
    check('classic-spinoza-ethics' not in data['assets']['content'] and 'classic-spinoza-ethics' not in data['assets']['covers'] and len(state['writes'])==1, 'bundled classic text and cover produce zero asset uploads')
    check('other-tab' in data['notes'] and data['notes']['remote-note']['gloss']=='Différence — 日本語', 'snapshot keeps Unicode and other-tab edits')
    check(config['token'] not in ''.join(raw for _,raw in state['writes']), 'credentials stay out of every uploaded file')
    count = len(state['writes']); state['object_gets'] = []
    await page.evaluate("S.textId='remote-book'; S.screen='reader'")
    for i in range(12):
        await page.evaluate("async (i) => { await put('texts','remote-book',{...S.texts.get('remote-book'),pos:i,readAt:100+i,days:{'2026-10-25':[i*300,i*1000]}}); await cloudUpload(); }", i)
    check(len(state['writes'])==count, 'twelve checks during an hour of reading upload zero bytes and create zero commits')
    check(state['object_gets']==[], f"and ask GitHub nothing about book texts and covers the last backup already lists ({len(state['object_gets'])} requests)")
    await page.evaluate("put('notes','remote-note',{...S.notes.get('remote-note'),gloss:'Updated note',updatedAt:3})")
    await page.evaluate('cloudUpload()')
    delta=state['writes'][count:]
    check(len(delta)==1 and delta[0][0]==path and len(delta[0][1].encode())<20000, f'editing a note uploads only the small manifest ({sum(len(x.encode()) for _,x in delta)} bytes)')
    check(json.loads(delta[0][1])['reading']['remote-book']['pos']==0, 'note backup during reading preserves the previous session position')
    before=len(state['writes']); await page.evaluate('cloudSessionEnd()')
    await page.wait_for_function('!cloudBusy'); await page.wait_for_timeout(300)
    check(len(state['writes'])==before+1 and json.loads(state['files'][path]['raw'])['reading']['remote-book']['pos']==11, 'session boundary uploads the final position once')
    before=len(state['writes']); await page.evaluate('cloudUpload(true)')
    check(len(state['writes'])==before, 'unchanged manual check creates no commit')
    last=await page.evaluate('cloudConfig().last'); state['status']=401
    check(not await page.evaluate('cloudUpload()') and await page.evaluate('cloudConfig().last')==last, 'expired token never advances last upload')
    await page.evaluate("cloudSave({...cloudConfig(),last:Date.now()-4*DAY,verifiedAt:Date.now()-4*DAY}); S.screen='library'; render(); cloudDrawStatus()")
    check(await page.locator('#cloud-warning-slot [role=alert]').count()==1, 'three-day backup failure is visible above the home bookshelf')
    state['status']=200; state['private']=False; before=len(state['writes'])
    check(not await page.evaluate('cloudUpload()') and len(state['writes'])==before, 'public repository receives no further writes')
    state['private']=True
    await page.evaluate('cloudUpload()')
    check(await page.locator('#cloud-warning-slot [role=alert]').count()==0 and len(state['writes'])==before, 'verified unchanged backup clears stale warning without a needless commit')
    before = len(state['writes'])
    await page.evaluate("put('content','remote-book',[{k:'p',x:'Private test text'}])")
    check(await page.evaluate('cloudUpload()') and len(state['writes']) == before, 'changing an imported book\'s text uploads nothing')
    await page.evaluate("async () => { window.uneditedClassic = await idbGet('content','classic-spinoza-ethics'); const c = structuredClone(uneditedClassic); c[7].st='heading'; await put('content','classic-spinoza-ethics',c); }")
    check(await page.evaluate('cloudUpload()') and len(state['writes']) == before, 'an edited classic\'s text stays on the device')
    await page.evaluate("put('content','classic-spinoza-ethics',uneditedClassic)")
    await page.evaluate("async () => { window.bundledCover = await idbGet('covers','classic-spinoza-ethics'); await put('covers','classic-spinoza-ethics',new Blob(['custom test image'])); }")
    check(await page.evaluate('cloudUpload()') and len(state['writes']) == before, 'a custom cover stays on the device')
    await page.evaluate("put('covers','classic-spinoza-ethics',bundledCover)")
    state['conflict']=True
    await page.evaluate("put('notes','other-tab',{...S.notes.get('other-tab'),gloss:'Conflict test',updatedAt:4})")
    last=await page.evaluate('cloudConfig().last')
    check(not await page.evaluate('cloudUpload()') and await page.evaluate('cloudConfig().last')==last, 'manifest SHA conflict never advances success')
    state['conflict']=False; await page.evaluate('cloudUpload()')
    await page.evaluate('cloudList()')
    check(await page.locator('[data-cloud-file]').count()==1, 'remote chooser lists device manifests, excluding assets')
    other=await browser.new_context(bypass_csp=True, viewport={'width':1280,'height':900}); await other.route('**/*',route)
    laptop=await other.new_page(); await laptop.goto(URL); await laptop.wait_for_function(READY)
    await laptop.evaluate('(c)=>cloudSave({...c,device:"22222222-2222-4222-a222-222222222222"})',config)
    # A legacy split backup with an invented book remains readable.
    import hashlib
    raw = json.dumps({'kind':'content','value':[{'k':'p','x':'Corrected imported text'}]})
    digest = hashlib.sha256(raw.encode()).hexdigest()
    data = json.loads(state['files'][path]['raw'])
    data['assets']['content']['remote-book'] = digest
    data['texts']['remote-book']['hasContent'] = True
    state['files'][path]['raw'] = json.dumps(data)
    state['files']['marginalia-backups/objects/'+digest+'.json'] = {'raw':raw,'sha':'legacy'}
    await laptop.evaluate('(name)=>cloudReview(cloudConfig(),name)',device+'.json')
    check(await laptop.evaluate('S.notes.size')==0, 'split restore review makes no local changes')
    await laptop.click('#rs-merge'); await laptop.wait_for_function("S.notes.has('remote-note')")
    check(await laptop.evaluate("S.notes.get('remote-note').gloss==='Updated note' && S.notes.has('classic-note') && S.texts.get('remote-book').pos===11"), 'confirmed restore recovers notes, classic annotations and session position')
    check(await laptop.evaluate("(async()=> (await idbGet('content','remote-book'))[0].x==='Corrected imported text' && (await idbGet('content','classic-spinoza-ethics')).length>100)()"), 'restore downloads hash-verified imported text and rebuilds bundled classics')
    check(await laptop.evaluate("(async()=> !!(await idbGet('covers','classic-spinoza-ethics')))()"), 'restore rebuilds the bundled classic cover')
    check(await laptop.evaluate("idbGet('notes', 'remote-note').then((n) => !!n)"), 'the restored note is in storage before the app is closed')
    await laptop.reload(); await laptop.wait_for_function(READY)
    check(await laptop.evaluate("S.notes.get('remote-note').followups[0].x==='Later'"), 'restored history survives reload')
    # Corruption must fail before a preview can be offered.
    data=json.loads(state['files'][path]['raw']); asset='marginalia-backups/objects/'+data['assets']['content']['remote-book']+'.json'
    old=state['files'][asset]['raw']; state['files'][asset]['raw']='{}'
    check(await laptop.evaluate("async name=>{try{await cloudReview(cloudConfig(),name);return false}catch{return true}}",device+'.json'), 'asset checksum mismatch refuses restore')
    state['files'][asset]['raw']=old
    # Current manifests list no book text: this device's copy is kept, and without one the book comes back without text.
    data=json.loads(state['files'][path]['raw']); data['assets']['content']={}; state['files'][path]['raw']=json.dumps(data)
    kept=await laptop.evaluate("async name=>{await cloudReview(cloudConfig(),name); const t=document.querySelector('.sheet, .panel')?.innerText||''; closeOverlay(); return t.includes('without text')}",device+'.json')
    check(not kept, 'a book whose text this device has restores with it')
    await laptop.evaluate("async()=>{await put('texts','remote-book',{...S.texts.get('remote-book'),hasContent:false}); await del('content','remote-book'); S.content.delete('remote-book')}")
    gone=await laptop.evaluate("async name=>{await cloudReview(cloudConfig(),name); const t=document.querySelector('.sheet, .panel')?.innerText||''; closeOverlay(); return t}",device+'.json')
    check('1 imported book will come back without text' in gone, f'the review says which books need their text from Save backup ({gone[:200]!r})')
    await page.evaluate('cloudBackupPanel()'); await page.click('#cloud-disconnect')
    check(await page.evaluate('cloudConfig()===null') and path in state['files'], 'disconnect removes credentials and retains remote files')
    check(not errors, f'no script errors in split backups ({errors})')
    await other.close(); await ctx.close()

async def fresh_page(browser, w, h):
    page = await browser.new_page(bypass_csp=True, viewport={"width": w, "height": h}, accept_downloads=True)
    errs = []
    page.on("pageerror", lambda e: errs.append(str(e)))
    # Fonts and libraries fail to load without network; only script errors from the app count.
    page.on("console", lambda m: m.type == "error" and "Failed to load resource" not in m.text and errs.append(m.text))
    await page.route("https://commons.wikimedia.org/**", lambda r: r.abort())  # entries' pictures: never fetched for real by the tests
    await page.goto(URL); await page.wait_for_function(READY)
    await page.evaluate(SEED)
    return page, errs

# The app is split into files (css/, js/, data/): every one of them must be in the service worker's SHELL, or the app can't open offline.
async def offline(browser):
    import re
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    local = sorted(set(re.findall(r'<(?:script src|link rel="stylesheet" href)="((?:js|css|data)/[^"]+)"', html)))
    shell = re.search(r"const SHELL = (\[[^\]]*\])", (ROOT / "sw.js").read_text(encoding="utf-8")).group(1)
    listed = set(re.findall(r'"\./([^"]+)"', shell))
    check(local and all(f in listed for f in local) and all((ROOT / f).exists() for f in listed), f"every file index.html loads is kept for offline ({[f for f in local if f not in listed]} missing)")
    # the page's content security policy (tests/csp.py runs the app under it): present before anything loads, and as narrow as it says
    m = re.search(r'<meta http-equiv="Content-Security-Policy" content="([^"]+)">', html)
    pol = {d.split()[0]: d.split()[1:] for d in (m.group(1).split(";") if m else []) if d.strip()}
    check(bool(m) and html.index(m.group(0)) < html.index("<link"), "the page carries its content security policy before anything loads")
    tags = re.findall(r"<script[^>]*>", html)
    check(tags and all(" defer" in t for t in tags), f"every script is deferred, so they load together under the policy ({len(tags)} scripts)")
    check(pol.get("script-src") == ["'self'", "https://cdnjs.cloudflare.com"] and pol.get("object-src") == ["'none'"] and pol.get("default-src") == ["'self'"]
          and "'unsafe-eval'" not in m.group(1) and all("*" not in h or h == "https://*.wikisource.org" for v in pol.values() for h in v),
          f"scripts come only from the site and cdnjs, nothing runs from text, and Wikisource's is the only wildcard host ({pol.get('script-src')})")
    ctx = await browser.new_context(bypass_csp=True, viewport={"width": 390, "height": 844}); page = await ctx.new_page(); errs = []
    page.on("pageerror", lambda e: errs.append(str(e)))
    await page.goto(URL); await page.wait_for_function(READY)
    await page.evaluate("navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready)")
    await page.reload(); await page.wait_for_function(READY)
    controlled = await page.evaluate("!!navigator.serviceWorker.controller")
    await ctx.set_offline(True)
    await page.reload(); ok = True
    try: await page.wait_for_function(READY, timeout=10000)
    except Exception: ok = False
    shown = await page.evaluate("document.querySelector('#main').innerText.length > 50") if ok else False
    check(controlled and ok and shown and not errs, f"offline, the app opens from the service worker's copy ({controlled}, {ok}, {shown}, {errs})")
    await ctx.close()

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        for w, h in [(390, 844), (1280, 800)]:
            page, errs = await fresh_page(browser, w, h)
            for name, extra in SCREENS:
                n = len(errs)
                r = await page.evaluate("""([s, x]) => { try { Object.assign(S, x, { screen: s }); render();
                    return { ok: true, hs: document.documentElement.scrollWidth > innerWidth }; } catch (e) { return { ok: false, err: String(e) }; } }""", [name, extra])
                check(r["ok"] and not r["hs"] and len(errs) == n, f"{w}px {name}" + ("" if r["ok"] else f": {r['err']}") + (" (scrolls sideways)" if r.get("hs") else "") + (f" {errs[n:]}" if len(errs) > n else ""))
            if w == 390:
                figs = await page.evaluate("[GLOSSARY.filter((g) => g.fig && !FIGURES[g.fig]).map((g) => g.id), Object.keys(FIGURES).filter((k) => !GLOSSARY.some((g) => g.fig === k)), (() => { S.gOpen = new Set(GLOSSARY.filter((g) => g.fig).map((g) => g.id)); go({ screen: 'glossary' }); return document.querySelectorAll('.dsvg svg').length; })()]")
                check(figs[0] == [] and figs[1] == [] and figs[2] == len(await page.evaluate("Object.keys(FIGURES)")), f"every glossary diagram belongs to a term and draws ({figs})")
                await page.evaluate("S.gOpen = new Set()")
                home = await page.evaluate("(() => { go({ screen: 'library' }); const a = !!document.querySelector('.nudge'); go({ screen: 'shelf' }); return [a, !!document.querySelector('#backup')]; })()")
                check(home == [False, True], f"the home screen has no backup reminder, and Save backup stays in Library's backups and exports ({home})")
            await page.evaluate("S.screen = 'text'; S.textId = 't1'; render()")
            await page.click("#read"); await page.wait_for_timeout(500)
            check("First paragraph" in await page.inner_text("#reader") and not errs, f"{w}px reader opens the book")
            await page.close()

        page, errs = await fresh_page(browser, 390, 844)
        await page.evaluate("put('texts', 't1', { ...S.texts.get('t1'), rank: 2, termMarks: [{ id: 'rhizome', at: 1, passage: 'First', createdAt: 1 }] })") # a book's place on its arranged shelf, and the terms you linked in it, travel with the backup
        before = await page.evaluate(DUMP, STORES)
        async with page.expect_download() as dl: await page.evaluate("exportBackup()")
        backup = await (await dl.value).path()
        await page.evaluate("new Promise((r) => { idb.close(); const q = indexedDB.deleteDatabase('marginalia'); q.onsuccess = q.onerror = q.onblocked = () => r(); })")
        await page.reload(); await page.wait_for_function(READY)
        empty = await page.evaluate(DUMP, STORES)
        check(all(not v for v in empty.values()), "database wiped before restore")
        await page.evaluate("(txt) => importBackup(new File([txt], 'backup.json'))", Path(backup).read_text())
        await page.click("#rs-merge"); await page.wait_for_timeout(500)
        check(await page.evaluate(DUMP, STORES) == before, "restore gives back the same library")
        await page.reload(); await page.wait_for_function(READY)
        check(await page.evaluate(DUMP, STORES) == before, "restored library survives a reload")
        check(not errs, "no script errors during backup and restore" + (f": {errs}" if errs else ""))

        # 4 markup in a crafted backup
        bad = {"app": "marginalia", "version": 5, "texts": {"x1": {"title": "X", "source": {"name": "a.pdf", "pages": "<img src=x onerror=\"window.__xss=1\">"}}},
               "content": {"x1": [{"k": "p", "x": "Words here.", "st": "hide", "sth": "\"><img src=x onerror=\"window.__xss=1\">"}]}}
        plan = await page.evaluate("(d) => { const p = planRestore(d); return [p.skipped, p.rows.texts.length, p.content.length]; }", bad)
        check(plan == [2, 0, 0], f"a backup with markup where a number belongs is refused ({plan})")
        await page.evaluate("""async () => {
          await put('content', 'x1', [{ k: 'pg', x: '1' }, { k: 'p', x: 'Head words and the paragraph go on.', st: 'hide', sth: '"><img src=x onerror="window.__xss=1">' }, { k: 'p', x: 'More.' }]);
          await put('texts', 'x1', { title: 'X', hasContent: true, total: 3, pos: 0, createdAt: 1, updatedAt: 1, source: { name: 'a.pdf', pages: '<img src=x onerror="window.__xss=1">' } });
        }""")
        await page.evaluate("go({ screen: 'text', textId: 'x1' })"); await page.wait_for_timeout(300)
        await page.evaluate("go({ screen: 'reader', textId: 'x1' })"); await page.wait_for_timeout(600)
        check(not await page.evaluate("!!window.__xss") and not await page.evaluate("!!document.querySelector('#reader img, .srcline img')"), "markup already stored in those fields is drawn as text")

        # 5 the quiz
        page, errs = await fresh_page(browser, 390, 844)
        await page.evaluate("go({ screen: 'glossary' })"); await page.wait_for_timeout(200)
        await page.click("#quiz"); await page.wait_for_selector(".qz-opt")
        for k in range(10):
            await page.click(".qz-opt >> nth=0"); await page.wait_for_selector("[data-qznext]")
            if k == 0: check(await page.locator(".qz-opt.right").count() == 1, "an answer shows which option was right")
            await page.click("[data-qznext]"); await page.wait_for_timeout(50)
        txt = await page.inner_text("#quizbox")
        check(" of 10" in txt and "right" in txt and "Another ten" in txt, f"ten questions end in a score ({txt.splitlines()[3:4]})")
        leaks = await page.evaluate("""() => { quizStart('def', 'all'); let bad = []; for (let r = 0; r < 20; r++) { quizStart('def', 'all');
            for (const q of QZ.qs) { const t = q.g.t.replace(/\\s*\\(.*?\\)\\s*/g, ' ').trim(); if (t.length > 4 && q.prompt.toLowerCase().includes(t.toLowerCase())) bad.push(t); } } return bad; }""")
        check(not leaks, f"a definition never names its own term ({leaks[:3]})")
        # every entry, not a random draw: no clue keeps its term's name, its bracketed other name or a word formed from either
        # (accident → accidental, Dao → Daoists), while words that only share letters with the term stay, so the clue keeps its sense
        masks = await page.evaluate("""() => {
          const bad = [];
          for (const g of allTerms().filter((g) => g.d)) {
            const m = maskTerm(g), names = [g.t.replace(/\\s*\\(.*?\\)\\s*/g, ' ').trim(), ...[...g.t.matchAll(/\\((.*?)\\)/g)].map((x) => x[1].trim())];
            for (const n of names) if (n.length > 2 && new RegExp(`(^|[^\\\\p{L}])${reEsc(n)}(?![\\\\p{L}])`, 'iu').test(m)) bad.push(`${g.t}: ${n}`);
          }
          const of = (t) => maskTerm(allTerms().find((g) => g.t === t));
          const gone = [['Accident', 'accidental'], ['Dao (the Way)', 'Daoists'], ['Commodity fetishism', 'commodities'], ['Four causes', 'cause'],
            ['False cause (post hoc)', 'caused'], ['Many questions', 'question'], ['Situated knowledges', 'knowledge']].filter(([t, w]) => new RegExp(`\\\\b${w}\\\\b`, 'i').test(of(t)));
          const kept = [['Body without organs', 'organism'], ['Moral luck', 'morally'], ['Post-structuralism', 'structuralist']].filter(([t, w]) => !new RegExp(`\\\\b${w}\\\\b`, 'i').test(of(t)));
          return { bad, gone, kept };
        }""")
        check(not masks["bad"], f"no clue in the whole glossary keeps its term's name ({masks['bad'][:3]})")
        check(not masks["gone"], f"words formed from the term are blanked too ({masks['gone']})")
        check(not masks["kept"], f"words that only share letters with the term stay in the clue ({masks['kept']})")
        area = await page.evaluate("() => { quizStart('def', 'ethics'); return [...new Set(QZ.qs.map((q) => q.g.a))]; }")
        check(area == ["ethics"], f"a quiz from one area asks only about its terms ({area})")
        work = await page.evaluate("""() => { const bad = []; for (let r = 0; r < 40; r++) { quizStart('work', 'all'); for (const q of QZ.qs) {
            if (q.opts.length !== 4 || !q.opts[q.answer]) bad.push('shape'); if (/^Plato,|^Aristotle,/.test(q.prompt.replace(/<[^>]+>/g, '').replace('Who wrote ', ''))) bad.push(q.prompt);
            const wrong = q.opts.filter((_, i) => i !== q.answer);
            for (const o of wrong) { const x = THINKERS.find((p) => esc(p.n) === o); const t = q.prompt.replace(/<[^>]+>/g, '').replace(/^Who wrote /, '').replace(/ \\(\\d+\\)\\?$|\\?$/, '').toLowerCase();
              if (x && x.w.some((w) => w.replace(/\\s*\\(.*$/, '').trim().toLowerCase() === t)) bad.push(o + ' also wrote ' + t); } } } return bad; }""")
        check(not work, f"Who wrote it? has one right answer and no co-author among the others ({work[:3]})")
        await page.click("#pclose"); await page.wait_for_timeout(200)
        await page.evaluate("go({ screen: 'reference' })"); await page.wait_for_timeout(200)
        await page.click("#quiz"); await page.wait_for_selector(".qz-opt")
        check(await page.locator(".qz-opt").count() == 4, "the glossary, branches and thinkers list opens the quiz too")
        check(not errs, "no script errors in the quiz" + (f": {errs}" if errs else ""))

        # 6 the timeline
        await page.evaluate("document.querySelector('#pclose') && document.querySelector('#pclose').click()"); await page.wait_for_timeout(200)
        spans = await page.evaluate("""() => { const bad = [], none = []; for (const p of THINKERS) { const s = lifeSpan(p.y);
            if (!s) { none.push(p.y); continue; } if (!(s.a < s.b) || s.b - s.a > (s.approx ? 200 : 130) || s.a < -700 || s.b > 2100) bad.push(p.y + ' ' + JSON.stringify(s)); } return { bad, none: none.filter(Boolean) }; }""")
        check(not spans["bad"] and not spans["none"], f"every dates line reads as a life ({spans})")
        got = await page.evaluate("[lifeSpan('c. 428–348 BCE'), lifeSpan('2nd–3rd c. CE'), lifeSpan('early 5th c. BCE'), lifeSpan('b. 1929').open, lifeSpan('1724–1804')]")
        check(got[0] == {"a": -428, "b": -348, "approx": True, "open": False} and got[1]["a"] == 100 and got[1]["b"] == 300 and got[2]["a"] == -500 and got[2]["b"] == -460 and got[3] and got[4]["a"] == 1724,
              f"BCE dates, centuries and living thinkers are read right ({got[:3]})")
        await page.evaluate("go({ screen: 'library' })"); await page.wait_for_timeout(200)
        # Home is the reading session; the shelf, your writing and the library's tools are in Library; four labelled tabs
        tabs = await page.evaluate("[...document.querySelectorAll('#tabbar [data-tab]')].map((b) => [b.dataset.tab, b.textContent.trim()])")
        check(tabs == [["library", "Home"], ["shelf", "Library"], ["study", "Study"], ["reference", "Reference"]], f"the tab bar has Home, Library, Study and Reference, each labelled ({tabs})")
        home = await page.evaluate("(() => { const m = document.querySelector('#main'); return { q: !!m.querySelector('#q'), off: ['.shelf', '#backup', '.refcard[data-ref]', '#openstudy', '.tod', '#opendrafts'].filter((x) => m.querySelector(x)) }; })()")
        check(home["q"] and not home["off"], f"Home keeps search and leaves the shelf, reference cards, Study card and backups to the tabs ({home})")
        await page.click("#tabbar [data-tab=library]"); await page.wait_for_timeout(500)  # back to the start of the history
        await page.click("#tabbar [data-tab=shelf]"); await page.wait_for_timeout(200)
        ways = await page.evaluate("[S.screen, ['#addtext', '.shelf', '#openwishlist', '#openrecommendations', '#opendrafts', '#opencompares', '#openquestions', '#backup', '#cloudbackup', '#restore', '#exportbtn'].filter((x) => !document.querySelector('#main ' + x))]")
        check(ways == ["shelf", []], f"Library has the shelf, Add text, wishlist, recommendations, your writing and the backup tools ({ways})")
        ver = await page.evaluate("(async () => { await caches.open('marginalia-v41'); await caches.open('marginalia-v42'); await caches.open('marginalia-v42-opening-ab'); await appVersion(); const t = document.querySelector('#appver').textContent; for (const k of ['marginalia-v41', 'marginalia-v42', 'marginalia-v42-opening-ab']) await caches.delete(k); return t; })()")
        check(ver == "App version 41.", f"Library shows which version of the app this phone runs ({ver!r})")
        check(await page.evaluate("document.querySelector('#tabbar [aria-current=page]').dataset.tab") == "shelf", "the tab you're on is marked")
        await page.go_back(); await page.wait_for_timeout(300)
        check(await page.evaluate("[S.screen, NAV.stack.length]") == ["library", 1], "the phone's Back from a tab returns Home")
        await page.click("#tabbar [data-tab=study]"); await page.wait_for_timeout(200)
        await page.click("#tabbar [data-tab=reference]"); await page.wait_for_timeout(200)
        await page.click("#tabbar [data-tab=study]"); await page.wait_for_timeout(500)
        check(await page.evaluate("[S.screen, NAV.stack.length]") == ["study", 2], "a tab already in the history is stepped back to, so tabs don't pile up")
        await page.click("#tabbar [data-tab=library]"); await page.wait_for_timeout(500)
        check(await page.evaluate("[S.screen, NAV.stack.length]") == ["library", 1], "Home steps back to the start")
        # Continue reading: the book read last, skipping a finished book, an example and one never opened in the reader
        cont = await page.evaluate("""async () => {
          const now = Date.now(), book = (id, extra) => put('texts', id, { title: 'Cont ' + id, author: 'A. Writer', hasContent: true, status: 'reading', pos: 5, total: 11, sections: [], createdAt: 1, updatedAt: 1, ...extra });
          for (const id of [...S.texts.keys()]) { const t = S.texts.get(id); if (t.readAt) await put('texts', id, { ...t, readAt: 0 }); }
          go({ screen: 'library' }); const none = !document.querySelector('.contcard'), choose = !!document.querySelector('.choose .shelfbook');
          await put('content', 'c1', Array.from({ length: 11 }, (_, i) => ({ k: i === 3 ? 'pg' : 'p', x: i === 3 ? '17' : 'Paragraph ' + i + ' of the continued book.' })));
          await book('c1', { readAt: now - 5000 }); await book('c2', { readAt: now - 10, status: 'finished' }); await book('c3', { readAt: now - 5, example: true }); await book('c4', {});
          go({ screen: 'library' }); await new Promise((r) => setTimeout(r, 300)); const c = document.querySelector('.contcard'), kids = [...document.querySelector('#main').children];
          return [none, choose, c?.dataset.continue, c?.querySelector('.cc-m')?.textContent, c?.querySelector('.cc-where')?.textContent, kids.findIndex((x) => x.contains(c)) === kids.findIndex((x) => x.id === 'q') + 1]; }""")
        check(cont[0] and cont[1], f"with no book started there is no Continue reading card, and Choose a book offers the shelf ({cont[:2]})")
        check(cont[2:] == ["c1", "50% · last read today", "p. 17", True], f"Continue reading shows the book read last, unfinished, at its page, first under search ({cont})")
        strip = await page.evaluate("""async () => { for (let i = 0; i < 12; i++) await put('texts', 'sx' + i, { title: 'Shelf ' + i, status: 'queued', createdAt: i, updatedAt: i });
          go({ screen: 'library' }); const s = document.querySelector('.strip'), kids = [...document.querySelector('#main').children], ids = [...s.querySelectorAll('.stripbook')].map((b) => b.dataset.open);
          const out = [ids.length, ids.includes('c1'), kids.indexOf(s) === kids.indexOf(document.querySelector('.current')) + 1, getComputedStyle(s.querySelector('.strip-row')).overflowX, document.documentElement.scrollWidth > innerWidth, document.querySelector('.cc-l').textContent];
          for (let i = 0; i < 12; i++) await del('texts', 'sx' + i); return out; }""")
        check(strip == [10, False, True, "auto", False, "Currently reading"], f"Home shows Currently reading, then a sideways strip of up to ten other books from the shelf ({strip})")
        q = await page.evaluate("""async () => { const now = Date.now(), long = 'Why does the proof need this step? '.repeat(8).trim();
          await put('notes', 'hq1', { textId: 'c1', kind: 'question', passage: 'Paragraph 2', gloss: long, page: '17', at: 2, createdAt: now - 1000, updatedAt: now });
          await put('notes', 'hq2', { textId: 'c1', kind: 'question', passage: 'x', gloss: 'An answered one', at: 1, resolved: true, createdAt: now, updatedAt: now });
          go({ screen: 'library' }); const h = document.querySelector('.homeq'); const out = [h?.querySelector('.hq')?.textContent === long, h?.querySelector('.hq-ref')?.textContent];
          await del('notes', 'hq1'); await del('notes', 'hq2'); go({ screen: 'library' }); out.push(!document.querySelector('.homeq')); return out; }""")
        check(q == [True, "p. 17 · asked today", True], f"Home shows an open question from the current book in your words, and nothing when there is none ({q})")
        await page.click(".contcard"); await page.wait_for_timeout(500)
        check(await page.evaluate("[S.screen, S.textId, R.saved, document.querySelector('#tabbar').hidden]") == ["reader", "c1", 5, True], "Continue reading opens the book at your place, with the tab bar hidden")
        await page.evaluate("(async () => { for (const id of ['c1', 'c2', 'c3', 'c4']) { await del('texts', id); } await del('content', 'c1'); go({ screen: 'library' }); })()"); await page.wait_for_timeout(200)
        await page.click("#tabbar [data-tab=study]"); await page.wait_for_timeout(200)
        study = await page.evaluate("[S.screen, ['#openwriting', '#newessay', '#opennotes', '#openmastery', '#openpaths', '#opendisputes', '#puzzles', '#quiz', '#openplates'].filter((x) => !document.querySelector('#main ' + x))]")
        check(study == ["study", []], f"Study lists writing, lesson notes, mastery, reading paths, disputations, puzzles, Quiz yourself and bookplates ({study})")
        opens = []
        for sel, want in (("#opencourse", "screen:course"), ("#openwriting", "screen:writing"), ("#newessay", "panel"), ("#opennotes", "screen:lessonnotes"), ("#openmastery", "screen:mastery"), ("#openpaths", "screen:paths"), ("#opendisputes", "screen:disputes"), ("#openplates", "screen:plates"), ("#puzzles", "panel"), ("#quiz", "panel")):
            await page.evaluate("go({ screen: 'study' })"); await page.wait_for_timeout(100)
            await page.click(f"#main {sel}"); await page.wait_for_timeout(250)
            got = await page.evaluate("NAV.overlay ? 'panel' : 'screen:' + S.screen")
            if got != want: opens.append([sel, got])
            if got == "panel": await page.evaluate("stepBack()")
        check(not opens, f"each of them opens from Study ({opens})")
        await page.evaluate("go({ screen: 'reference' })"); await page.wait_for_timeout(200)
        check(await page.evaluate("!!document.querySelector('#main .tod')"), "Term of the day is on Reference")
        rows = "[document.querySelectorAll('.refrow[data-term]').length, document.querySelectorAll('.refrow[data-branch]').length, document.querySelectorAll('.refrow[data-thinker]').length]"
        n = await page.evaluate("[allTerms().length, BRANCHES.length, THINKERS.length]")
        for k, want, title in (("glossary", [n[0], 0, 0], "Glossary"), ("branches", [0, n[1], 0], "Branches"), ("thinkers", [0, 0, n[2]], "Thinkers")):
            await page.evaluate("go({ screen: 'reference' })"); await page.wait_for_timeout(200)
            await page.click(f"[data-rk={k}]"); await page.wait_for_selector(".refrow")
            got = await page.evaluate(rows)
            check(got == want and await page.inner_text("h1") == title, f"{title} opens all of its entries as a list, and only those ({got})")
        await page.click("[data-rk=all]"); await page.fill("#rq", "kant"); await page.wait_for_timeout(400)
        kinds = await page.evaluate("['term', 'branch', 'thinker'].map((k) => document.querySelectorAll(`.refrow[data-${k}]`).length)")
        check(all(kinds), f"searching finds terms, branches and thinkers together ({kinds})")
        await page.click(".refrow[data-thinker=kant]"); await page.wait_for_selector(".sheet")
        check("Critique of Pure Reason" in await page.inner_text(".sheet"), "a thinker's row opens their card")
        await page.click("#pclose"); await page.wait_for_timeout(200)
        await page.click(".refrow[data-term] >> nth=0"); await page.wait_for_timeout(300)
        check(await page.evaluate("S.screen") == "glossary" and await page.locator("details.term[open]").count() == 1, "a term's row opens it in the glossary")
        await page.evaluate("back()"); await page.wait_for_timeout(300)
        check(await page.evaluate("S.screen") == "reference" and await page.input_value("#rq") == "kant", "Back returns to the list as it was")
        await page.fill("#rq", ""); await page.wait_for_timeout(400)
        await page.click("#openthinkers"); await page.wait_for_selector("#pq")
        check(await page.evaluate("S.screen") == "thinkers", "each group opens its full screen")
        await page.evaluate("go({ screen: 'glossary' })"); await page.wait_for_timeout(200)
        check(await page.locator("[data-area=thinkers]").count() == 0, "the glossary no longer has Thinkers among its areas")
        await page.evaluate("go({ screen: 'reference' })"); await page.wait_for_timeout(200)
        await page.click("[data-era='Medieval']"); await page.wait_for_selector(".tl-row"); await page.wait_for_timeout(200)
        top = await page.evaluate("Math.round(document.querySelector('section.tl-era[data-era=\"Medieval\"]').getBoundingClientRect().top)")
        check(await page.evaluate("S.screen") == "thinkers" and abs(top) < 5, f"a period in the list opens the timeline at that period ({top})")
        await page.click("[data-tl='0']"); await page.wait_for_selector(".thinkrow")
        await page.fill("#pq", "critique of pure"); await page.wait_for_timeout(400)
        check(await page.evaluate("[...document.querySelectorAll('.thinkrow')].map((r) => r.dataset.thinker)") == ["kant"], "searching Thinkers finds a thinker by a work's title")
        await page.fill("#pq", ""); await page.wait_for_timeout(400)
        await page.click("#quiz"); await page.wait_for_selector(".qz-opt")
        check(await page.evaluate("QZ.mode") == "work", "Who wrote it? on Thinkers starts that quiz")
        await page.click("#pclose"); await page.wait_for_timeout(200)
        await page.click("[data-tl='1']"); await page.wait_for_selector(".tl-row")
        tl = await page.evaluate("""() => ({ rows: document.querySelectorAll('.tl-row').length, eras: [...document.querySelectorAll('.tl-era h3')].map((h) => h.textContent),
            dated: THINKERS.filter((p) => lifeSpan(p.y)).length, wide: document.documentElement.scrollWidth > innerWidth })""")
        check(tl["rows"] == tl["dated"] and tl["eras"][0].startswith("Ancient") and "Contemporary" in tl["eras"] and not tl["wide"], f"Timeline shows every dated thinker by period, without sideways scrolling ({tl['rows']} of {tl['dated']}, {tl['eras']})")
        await page.click(".tl-row[data-thinker='kant']"); await page.wait_for_selector(".sheet")
        card = (await page.inner_text(".sheet")).lower()
        check("lived at the same time" in card and "hume" in card.split("lived at the same time")[1], "Kant's card lists Hume among those who lived at the same time")
        await page.click("#pclose"); await page.wait_for_timeout(200)
        # every longer account: drawn as its paragraphs, no stray backslash-n, its sources linked
        bios = await page.evaluate("""() => THINKERS.filter((p) => p.x).map((p) => { thinkerPanel(p.id); const sh = document.querySelector('.sheet'), paras = sh.querySelectorAll('.tmore');
            const links = [...sh.querySelectorAll('.tsrc a')].map((a) => a.href); const r = { id: p.id, paras: paras.length, want: p.x.split(/\\n\\s*\\n/).filter((x) => x.trim()).length,
            slash: /\\\\n|\\n/.test([...paras].map((x) => x.textContent).join('')) || p.x.includes('\\\\n'), links: links.length, ok: links.every((h) => /^https:\\/\\//.test(h)) };
            document.querySelector('#pclose').click(); return r; })""")
        bad = [b for b in bios if b["paras"] != b["want"] or b["slash"] or not b["links"] or not b["ok"]]
        check(len(bios) >= 18 and not bad, f"all {len(bios)} longer accounts show as paragraphs with no stray \\n, and link their sources ({bad[:3]})")
        sina = await page.evaluate("(() => { thinkerPanel('ibnsina'); const h = [...document.querySelectorAll('.sheet .tsrc a')].map((a) => a.href); document.querySelector('#pclose').click(); return h; })()")
        check(len(sina) == 2 and "self-consciousness" in sina[1], f"Ibn Sīnā's card lists the second source for the flying man ({sina})")
        await page.wait_for_timeout(300); await page.click(".tl-row[data-thinker='kant']"); await page.wait_for_selector(".sheet")
        src = await page.evaluate("(() => { const a = document.querySelector('.sheet .tsrc a'); return [!!document.querySelector('.sheet .tmore'), a && a.href, a && a.target]; })()")
        check(src == [True, "https://plato.stanford.edu/entries/kant/", "_blank"], f"a thinker with a longer account shows it, with its source linked ({src})")
        check(not errs, "no script errors on the timeline" + (f": {errs}" if errs else ""))
        # where you left off: page, chapter, summary, open questions, latest notes; a book not started yet has no brief
        await page.evaluate("""(async () => { const t = S.texts.get('t1'); await put('texts', 't1', { ...t, pos: 7 });
          await put('notes', 'q1', { textId: 't1', kind: 'question', passage: 'Then the paragraph', gloss: 'Why this?', page: '2', at: 6, createdAt: Date.now() + 5, updatedAt: Date.now() + 5 });
          S.content.delete('t1'); go({ screen: 'text', textId: 't1' }); })()""")
        await page.wait_for_function("!!document.querySelector('#bsum')", timeout=5000)
        brief = await page.evaluate("""(() => { const b = document.querySelector('.brief'); return [b.querySelector('.bwhere').textContent, b.querySelector('#bsum').textContent,
          [...b.querySelectorAll('.blab')].map((x) => x.textContent), b.querySelector('.brow').textContent, !!b.querySelector('.brow[data-goto-note="6"][data-tid="t1"]')]; })()""")
        check(brief[0].startswith("p. 2 in Ch. 1") and brief[1] == "summary" and brief[2] == ["Next time", "Your summary of this chapter", "Open questions in this book", "Your latest notes", "Questions to read these chapters with"] and "Why this?" in brief[3] and brief[4],
              f"a book's page says where you left off: page, chapter, your summary, open questions and latest notes, each opening the text ({brief})")
        await page.evaluate("(async () => { await put('texts', 'tnew', { title: 'Unread', hasContent: false, pos: 0, createdAt: 1, updatedAt: 1 }); go({ screen: 'text', textId: 'tnew' }); })()"); await page.wait_for_timeout(300)
        check(await page.evaluate("!document.querySelector('.brief')"), "a book not started and without notes has no brief")
        # next time: shown in the brief, asked for in a sheet, shown on continuing, cleared from the toast
        await page.evaluate("(async () => { if (NAV.overlay) await closeOverlay(); go({ screen: 'text', textId: 't1' }); })()"); await page.wait_for_selector(".brief .bnext")
        check("Work out why the paragraph comes first" in await page.inner_text(".brief .bnext"), "the brief shows the line left for next time")
        await page.click("#editnext"); await page.fill("#nx-text", "Check the second paragraph"); await page.click("#sheetroot button[type=submit]"); await page.wait_for_timeout(500)
        check(await page.evaluate("S.texts.get('t1').next") == "Check the second paragraph" and "Check the second paragraph" in await page.inner_text(".brief .bnext"), "Next time can be changed from the book's page")
        await page.click("#read"); await page.wait_for_timeout(900)
        check("Next time: Check the second paragraph" in await page.inner_text("#toast"), "continuing to read shows the line")
        await page.click("#toast .toastbtn"); await page.wait_for_timeout(500)
        check(await page.evaluate("S.texts.get('t1').next === undefined"), "Done with it clears it")
        await page.evaluate("back()"); await page.wait_for_timeout(400)
        # a glossary term's notes, grouped by author and book, each book in reading order, five or more folded
        await page.evaluate("""(async () => { if (NAV.overlay) await closeOverlay();
          await put('texts', 'sp', { title: 'Ethics', author: 'Spinoza, Baruch', hasContent: false, createdAt: 1, updatedAt: 1 });
          await put('texts', 'ar', { title: 'Categories', author: 'Aristotle', hasContent: false, createdAt: 1, updatedAt: 1 });
          for (let k = 0; k < 6; k++) await put('notes', 'sp' + k, { textId: 'sp', kind: 'passage', passage: 'By substance I understand ' + k, gloss: k === 0 ? 'Conceived through itself.' : '', page: String(10 - k), createdAt: k, updatedAt: k });
          await put('notes', 'ar0', { textId: 'ar', kind: 'question', passage: 'A substance is neither said of a subject', gloss: 'Primary or secondary?', page: '2a11', createdAt: 9, updatedAt: 9 });
          openTerm('substance'); })()"""); await page.wait_for_timeout(600)
        grp = await page.evaluate("""(() => { const d = document.querySelector('[data-term-id="substance"]'); return [d.querySelector('.thits .hint')?.textContent,
          [...d.querySelectorAll('.tbook')].map((b) => [b.querySelector('.tbh .src').textContent, b.querySelector('.tbh .cnt').textContent, b.querySelectorAll(':scope > .thit').length, b.querySelector('summary')?.textContent || '', b.querySelector('.thit p')?.textContent]),
          d.querySelector('.tgl')?.textContent]; })()""")
        check(grp[0] == "In 2 books by 2 authors, grouped by author, to compare how each uses it." and grp[1] == [["Categories", "1", 1, "", "A substance is neither said of a subject"], ["Ethics", "6", 4, "2 more from this book", "By substance I understand 5"]] and grp[2] == "Primary or secondary?",
              f"a term's notes are grouped by author and book, in reading order, with your glosses and the rest folded ({grp})")
        # pictures: Wikimedia Commons stood in for (Kant's loads, every other one fails as it would offline); this route takes precedence over fresh_page's
        async def commons(route):
            if "Immanuel_Kant" in route.request.url:
                await route.fulfill(status=200, content_type="image/svg+xml", body='<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="100%" height="100%" fill="#876"/></svg>')
            else: await route.abort()
        await page.route("https://commons.wikimedia.org/**", commons)
        imgs = await page.evaluate("""() => [...GLOSSARY, ...THINKERS, ...BRANCHES].filter((e) => e.img).map((e) => [e.id, !!(e.img.file && e.img.alt && /via$/.test(e.img.cap))])""")
        check(len(imgs) >= 10 and all(ok for _, ok in imgs), f"{len(imgs)} entries have a picture with a file, a description and a credit ({[i for i, ok in imgs if not ok]})")
        n = len(errs)
        await page.evaluate("document.querySelector('#pclose') && document.querySelector('#pclose').click(); thinkerPanel('kant')")
        await page.wait_for_function("document.querySelector('.sheet .efig img') && document.querySelector('.sheet .efig img').complete")
        fig = await page.evaluate("(() => { const f = document.querySelector('.sheet .efig'), a = f.querySelector('figcaption a'); return [f.querySelector('img').naturalWidth, f.querySelector('img').alt, a.href, a.target]; })()")
        check(fig == [400, "Painted portrait of Immanuel Kant", "https://commons.wikimedia.org/wiki/File:Immanuel_Kant_-_Gemaelde_1.jpg", "_blank"], f"Kant's card shows his portrait, credited and linked to its Commons page ({fig})")
        await page.evaluate("document.querySelector('#pclose').click(); thinkerPanel('hegel')"); await page.wait_for_timeout(600)
        gone = await page.evaluate("[!!document.querySelector('.sheet .tdef'), document.querySelectorAll('.sheet .efig').length]")
        check(gone == [True, 0] and len(errs) == n, f"a picture that can't load leaves the card without a gap or an error ({gone}, {errs[n:]})")

        # holding a book on the shelf (a phone's touch screen): its menu; right-click on a computer
        ctx = await browser.new_context(bypass_csp=True, viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        page = await ctx.new_page(); errs = []
        page.on("pageerror", lambda e: errs.append(str(e)))
        await page.route("https://commons.wikimedia.org/**", lambda r: r.abort())
        await page.goto(URL); await page.wait_for_function(READY); await page.evaluate(SEED)
        await page.evaluate("put('texts', 'tdel', { title: 'To Delete', author: 'Nobody', createdAt: 1, updatedAt: 1 })")
        await page.evaluate("go({ screen: 'shelf' })"); await page.wait_for_timeout(300)
        cdp = await ctx.new_cdp_session(page)
        async def touch(sel, hold_ms, dy=0):
            box = await page.evaluate(f"(() => {{ const r = document.querySelector(`{sel}`).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 3]; }})()")
            pt = lambda y: [{"x": box[0], "y": y, "id": 1}]
            await cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": pt(box[1])})
            if dy:
                for k in range(1, 5): await asyncio.sleep(0.03); await cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": pt(box[1] + dy * k / 4)})
            await asyncio.sleep(hold_ms / 1000)
            await cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
            await page.wait_for_timeout(500)
        await touch(".shelfbook[data-open='t1']", 750)
        menu = await page.evaluate("[S.screen, [...document.querySelectorAll('.sheet .menuitem')].map((b) => b.textContent.trim()), document.querySelector('.sheet .hint')?.textContent]")
        check(menu[0] == "shelf" and menu[1] == ["Start reading", "Open the book's page", "Edit details and cover", "Check the text", "Move to Queued", "Move to Finished", "Delete this text"] and "Reading shelf" in (menu[2] or ""),
              f"holding a book opens its menu: read, open, edit, check the text, move to another shelf, delete; letting go doesn't open the book ({menu})")
        await page.click(".sheet [data-move='finished']"); await page.wait_for_timeout(400)
        moved = await page.evaluate("[S.texts.get('t1').status, document.querySelector('#toast').textContent, [...document.querySelectorAll('.shelf')].map((s) => s.querySelector('.label').textContent + ':' + [...s.querySelectorAll('.shelfbook')].map((b) => b.dataset.open).join(','))]")
        check(moved[0] == "finished" and moved[1].startswith("Moved to Finished.") and any(s.startswith("Finished") and "t1" in s for s in moved[2]), f"Move to Finished puts it on that shelf ({moved})")
        await page.click("#toast .toastbtn"); await page.wait_for_timeout(400)
        check(await page.evaluate("(S.texts.get('t1').status || 'reading') === 'reading'"), "Undo puts it back on its shelf")
        await touch(".shelfbook[data-open='t1']", 600, dy=60)
        check(await page.evaluate("!document.querySelector('.sheet') && S.screen === 'shelf'"), "a finger that moves while held scrolls, and opens nothing")
        await touch(".shelfbook[data-open='t1']", 750)
        await page.click("#bm-edit"); await page.wait_for_timeout(400)
        check(await page.evaluate("document.querySelector('#f-title')?.value") == "Test Book", "Edit opens the book's details")
        await page.evaluate("closeOverlay()"); await page.wait_for_timeout(300)
        await touch(".shelfbook[data-open='tdel']", 750)
        await page.click("#bm-delete"); await page.wait_for_timeout(300)
        await page.click("#m-delete-yes"); await page.wait_for_timeout(500)
        check(await page.evaluate("!S.texts.has('tdel') && S.screen === 'shelf' && !document.querySelector(\".shelfbook[data-open='tdel']\")"), "Delete, once confirmed, removes the book and stays on the shelf")
        await touch(".shelfbook[data-open='t1']", 60)
        check(await page.evaluate("S.screen === 'text' && S.textId === 't1'"), "a quick tap still opens the book's page")

        # carrying a book: hold, then move; set it down beside another, or on another shelf
        await page.evaluate("""(async () => { for (const [id, k] of [['r1', 4], ['r2', 3], ['r3', 2], ['r4', 1]]) await put('texts', id, { title: 'Book ' + id, createdAt: k, updatedAt: k });
          await put('texts', 'q1', { title: 'Queued one', status: 'queued', createdAt: 1, updatedAt: 1 }); go({ screen: 'shelf' }); })()"""); await page.wait_for_timeout(400)
        SHELF = "(st) => shelfList(st).map(([x]) => x)"
        async def spot(sel, fx=0.5):
            return await page.evaluate(f"(() => {{ const r = document.querySelector(`{sel} .cover`).getBoundingClientRect(); return [r.left + r.width * {fx}, r.top + r.height / 2]; }})()")
        async def carry(src, dst, fx, mid=None):
            a, b = await spot(src), await spot(dst, fx)
            pt = lambda x, y: [{"x": x, "y": y, "id": 1}]
            await cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": pt(*a)}); await asyncio.sleep(0.65)
            seen = None
            for k in range(1, 13):
                await cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": pt(a[0] + (b[0] - a[0]) * k / 12, a[1] + (b[1] - a[1]) * k / 12)}); await asyncio.sleep(0.03)
                if k == 6 and mid: seen = await page.evaluate(mid)
            await cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []}); await page.wait_for_timeout(600)
            return seen
        before = await page.evaluate(SHELF, "reading")
        mid = await carry(".shelfbook[data-open='r3']", ".shelfbook[data-open='t1']", 0.25, "[!!document.querySelector('.sheet'), !!document.querySelector('.dragghost'), !document.querySelector('.dropmark').hidden]")
        after = await page.evaluate(SHELF, "reading")
        check(before == ["t1", "r1", "r2", "r3", "r4"] and mid == [False, True, True] and after == ["r3", "t1", "r1", "r2", "r4"],
              f"holding a book then moving it puts the menu away, carries it with a marker where it will go, and sets it down there ({before} → {after}, {mid})")
        check(await page.evaluate("[S.screen, document.querySelector('#toast').textContent, ['r3', 't1', 'r1', 'r2', 'r4'].map((x) => S.texts.get(x).rank)]") == ["shelf", "Moved.Undo", [0, 1, 2, 3, 4]], "the shelf keeps that order (each book's place is saved), and letting go opens nothing")
        await page.click("#toast .toastbtn"); await page.wait_for_timeout(400)
        check(await page.evaluate(SHELF, "reading") == before and await page.evaluate("['r3', 't1', 'r1'].every((x) => S.texts.get(x).rank === undefined)"), "Undo puts the shelf back as it was, in order of use")
        await carry(".shelfbook[data-open='r1']", ".shelfbook[data-open='t1']", 0.75)
        check(await page.evaluate(SHELF, "reading") == before and await page.evaluate("S.texts.get('r1').rank === undefined && document.querySelector('#toast').hidden"), "set down where it was, nothing changes")
        await page.evaluate("document.querySelector(\".shelfbook[data-open='r4']\").scrollIntoView({ block: 'start' })"); await page.wait_for_timeout(200)
        await carry(".shelfbook[data-open='r4']", ".shelfbook[data-open='q1']", 0.25)
        cross = await page.evaluate("[S.texts.get('r4').status, shelfList('queued').map(([x]) => x), document.querySelector('#toast').textContent]")
        check(cross == ["queued", ["r4", "q1"], "Moved to Queued.Undo"], f"carried onto another shelf, it moves there, in the place it was set down ({cross})")
        await page.evaluate("window.scrollTo(0, 0)"); await page.wait_for_timeout(200)
        await carry(".shelfbook[data-open='r2']", ".shelfbook[data-open='t1']", 0.25)
        await page.reload(); await page.wait_for_function(READY); await page.evaluate("go({ screen: 'shelf' })"); await page.wait_for_timeout(300)
        check(await page.evaluate(SHELF, "reading") == ["r2", "t1", "r1", "r3"], "the order is still there after closing and opening the app")
        await page.evaluate("(async () => { await put('texts', 'new1', { title: 'Just added', createdAt: Date.now(), updatedAt: Date.now() }); await put('texts', 'r1', { ...S.texts.get('r1'), readAt: Date.now() + 5 }); })()"); await page.wait_for_timeout(300)
        check(await page.evaluate(SHELF, "reading") == ["new1", "r2", "t1", "r1", "r3"], "on an arranged shelf a new book arrives at the front, and reading a book doesn't move it")
        await page.evaluate("moveBook('r3', 'finished')"); await page.wait_for_timeout(300); await page.evaluate("moveBook('r3', 'reading')"); await page.wait_for_timeout(300)
        check(await page.evaluate(SHELF, "reading") == ["r3", "new1", "r2", "t1", "r1"] or await page.evaluate(SHELF, "reading") == ["new1", "r3", "r2", "t1", "r1"], "moved onto a shelf from the menu, a book goes to its front")
        check(not errs, "no script errors holding books" + (f": {errs}" if errs else ""))
        await ctx.close()
        page, errs = await fresh_page(browser, 1280, 800)
        await page.evaluate("go({ screen: 'shelf' })"); await page.wait_for_timeout(300)
        await page.click(".shelfbook[data-open='t1']", button="right"); await page.wait_for_timeout(400)
        check(await page.evaluate("S.screen === 'shelf' && !!document.querySelector('#bm-open')"), "on a computer, right-clicking a book opens the same menu")
        await page.click("#bm-open"); await page.wait_for_timeout(400)
        check(await page.evaluate("S.screen === 'text' && S.textId === 't1'"), "Open the book's page opens it")
        # with a mouse, dragging a book carries it straight away
        await page.evaluate("(async () => { await put('texts', 'm1', { title: 'Mouse one', createdAt: 2, updatedAt: 2 }); await put('texts', 'm2', { title: 'Mouse two', createdAt: 1, updatedAt: 1 }); go({ screen: 'shelf' }); })()"); await page.wait_for_timeout(400)
        box = lambda sel, fx: page.evaluate(f"(() => {{ const r = document.querySelector(`{sel} .cover`).getBoundingClientRect(); return [r.left + r.width * {fx}, r.top + r.height / 2]; }})()")
        a, b = await box(".shelfbook[data-open='m2']", 0.5), await box(".shelfbook[data-open='t1']", 0.2)
        await page.mouse.move(*a); await page.mouse.down()
        for k in range(1, 11): await page.mouse.move(a[0] + (b[0] - a[0]) * k / 10, a[1] + (b[1] - a[1]) * k / 10); await page.wait_for_timeout(20)
        await page.mouse.up(); await page.wait_for_timeout(500)
        check(await page.evaluate("[S.screen, shelfList('reading').map(([x]) => x)]") == ["shelf", ["m2", "t1", "m1"]], "with a mouse, dragging a book moves it, and the drag doesn't open it")
        await cloud_backups(browser)
        await offline(browser)
        await browser.close()

server = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "-d", str(ROOT)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    time.sleep(1); asyncio.run(main())
finally:
    server.terminate()
print(f"\n{len(failures)} failed" if failures else "\nall passed")
sys.exit(1 if failures else 0)
