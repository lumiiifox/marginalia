// Marginalia: the home screen and a book's page: bookplates, from your margins, notes through the book, reading pace, where you left off, tags and open questions. One of the app's scripts, loaded in order by index.html (see CLAUDE.md).
/* ---------- derived ---------- */
const notesFor = (tid) => [...S.notes.entries()].filter(([, n]) => n.textId === tid);
function sortNotes(list, t) {
  const order = new Map((t?.sections || []).map((s, i) => [s.id, i]));
  return list.sort(([, a], [, b]) => {
    if (!t) return (b.createdAt || 0) - (a.createdAt || 0);
    const sa = order.has(a.sectionId) ? order.get(a.sectionId) : 1e9, sb = order.has(b.sectionId) ? order.get(b.sectionId) : 1e9;
    return sa - sb || pnum(a.page) - pnum(b.page) || (a.at ?? 1e9) - (b.at ?? 1e9) || (a.createdAt || 0) - (b.createdAt || 0);
  });
}
const matches = (n, q) => !q || fold([n.passage, n.gloss, n.page, n.original, ...(n.premises || []), n.conclusion, ...fuTexts(n), ...wasTexts(n)].join(" ")).includes(fold(q));

/* ---------- render: library and text ---------- */
const SEARCH_BOXES = new Set(["q", "tq", "gq", "pq", "rq"]);
function render(keep) {
  // a search box you're typing in stays the same element through any redraw, a save's included (drawMain)
  const typing = document.activeElement; if (!keep && typing && SEARCH_BOXES.has(typing.id)) keep = typing;
  if ((S.screen === "text" || S.screen === "reader") && !S.texts.has(S.textId)) { S.screen = "library"; resetReader(); }
  buildBacklinks();
  if (S.screen === "draft" && !S.drafts.has(S.draftId)) S.screen = "drafts";
  if (S.screen === "write" && !S.drafts.has(S.draftId)) S.screen = "writing";
  // the essay being written survives a redraw (a save elsewhere, a backup): words typed are kept, and the cursor put back
  const wbox = S.screen === "write" && typing && typing.matches && typing.matches("textarea[data-wrun]") ? [+typing.dataset.wrun, typing.selectionStart, typing.selectionEnd, window.scrollY] : null;
  if (S.screen === "write" && writeTimer) writeSave(S.draftId).catch((e) => toast(failMsg(e))); // its in-memory copy is updated before this returns
  if (S.screen === "compare" && !S.compares.has(S.cmpId)) S.screen = "compares";
  document.body.classList.toggle("path-mode", S.screen === "paths");
  document.body.classList.toggle("discovery-mode", ["wishlist", "recommendations"].includes(S.screen));
  const reading = S.screen === "reader";
  $("#main").hidden = reading;
  $("#reader").hidden = !reading;
  syncThemeColor(); drawPin(); drawTabs();
  if (reading) { refreshMarks(); return; }
  wakeOff();
  $("#selbar").hidden = true;
  const views = { wishlist: wishlistView, recommendations: recommendationsView, text: textView, glossary: glossaryView, branches: branchesView, thinkers: thinkersView, reference: referenceView, tag: tagView, questions: questionsView, drafts: draftsView, draft: draftView, trash: trashView, paths: pathsView, plates: platesView, mastery: masteryView, shelf: shelfView, study: studyView, course: courseView, check: checkView, checks: checksView, lessonnotes: lessonNotesView, writing: writingView, write: writeView, learning: learningView, daily: dailyView, disputes: disputesView, concord: concordView, compares: comparesView, compare: compareView, logic: logicView, lab: labView };
  drawMain((views[S.screen] || libraryView)(), keep);
  if (S.screen === "write") {
    writeGrowAll();
    const box = wbox && document.querySelector(`textarea[data-wrun="${wbox[0]}"]`);
    if (box) { box.focus({ preventScroll: true }); try { box.setSelectionRange(wbox[1], wbox[2]); } catch {} window.scrollTo(0, wbox[3]); }
  }
}
/* Draws the screen. With `keep`, the search box being typed in, everything around the box is replaced and the box itself stays the
   same element, so the cursor, a selection and a word the keyboard is still composing (Android's suggestions) are untouched. When
   the new screen has no box in the same place, the screen is drawn whole and the cursor put back where it was. */
function drawMain(html, keep) {
  const main = $("#main");
  if (!keep || !keep.isConnected || !main.contains(keep) || !keep.id) { main.innerHTML = html; return; }
  const fresh = document.createElement("div"); fresh.innerHTML = html;
  const twin = fresh.querySelector(`#${CSS.escape(keep.id)}`);
  const up = (el, top) => { const p = []; for (let x = el; x && x !== top; x = x.parentNode) p.push(x); return p; };
  const oldPath = up(keep, main), newPath = twin ? up(twin, fresh) : [];
  const same = twin && oldPath.length === newPath.length && oldPath.every((x, k) => x.tagName === newPath[k].tagName);
  if (!same) {
    const at = [keep.selectionStart, keep.selectionEnd, keep.selectionDirection], had = document.activeElement === keep;
    main.innerHTML = html;
    const el = $(`#${CSS.escape(keep.id)}`);
    if (el && had) { el.focus(); try { el.setSelectionRange(Math.min(at[0], el.value.length), Math.min(at[1], el.value.length), at[2]); } catch {} }
    return;
  }
  // from the box up to the screen: at each level the box's line keeps its element and its neighbours are swapped for the new ones
  for (let k = 0; k < oldPath.length; k++) {
    const o = oldPath[k], n = newPath[k], op = o.parentNode, np = n.parentNode, before = [], after = [];
    let seen = false; for (const c of [...np.childNodes]) { if (c === n) seen = true; else (seen ? after : before).push(c); }
    for (const c of [...op.childNodes]) if (c !== o) c.remove();
    o.before(...before); o.after(...after);
    if (k > 0) { for (const a of [...o.attributes]) if (!n.hasAttribute(a.name)) o.removeAttribute(a.name); for (const a of [...n.attributes]) if (o.getAttribute(a.name) !== a.value) o.setAttribute(a.name, a.value); }
  }
}

function banner() {
  if (S.mode === "pending" && S.blocked) return `<div class="banner">Marginalia is updating its storage. Close it in any other tabs or windows and this will finish on its own.</div>`;
  if (S.mode === "pending") return `<div class="banner">Opening your reading log…</div>`;
  if (S.mode === "local") return `<div class="banner">This browser isn't letting the app save (private browsing does this). Anything you add disappears when you close the page.</div>`;
  return "";
}

const OPENABLE = new Set(["question", "objection"]);
const noteSnippet = (n, len = 90) => { const x = String(n.passage || n.gloss || n.conclusion || (n.premises || [])[0] || "").replace(/\s+/g, " ").trim(); return x.length > len ? x.slice(0, len - 1) + "…" : x; };
// Where a note sits, for lists and links: "p. 159" within its own text, "Ethics, p. 159" elsewhere.
function noteWhere(n, sameText) {
  const t = S.texts.get(n.textId), l = loc(n.page);
  if (sameText) return l || KINDS[n.kind] || "Note";
  return [t ? shortTitleOf(t.title) : "Unknown text", l].filter(Boolean).join(", ");
}
// Links between notes run both ways; built once per render.
let BACKLINKS = new Map();
function buildBacklinks() {
  const m = new Map();
  for (const [id, n] of S.notes) for (const to of n.links || []) { if (!m.has(to)) m.set(to, new Set()); m.get(to).add(id); }
  BACKLINKS = m;
}
const linkedNotes = (id, n) => [...new Set([...(n.links || []), ...(BACKLINKS.get(id) || [])])].filter((x) => x !== id && S.notes.has(x));
function noteHTML(id, n, t, showSrc) {
  const sec = t?.sections?.find((s) => s.id === n.sectionId);
  const arg = n.kind === "argument" && n.premises && n.premises.length;
  const links = linkedNotes(id, n);
  // the actions: Show in text and Edit always, and Resolve on an open question; the rest under More (data-noteacts)
  const resolveBtn = (main) => OPENABLE.has(n.kind) && main === !n.resolved ? `<button class="btn ghost" data-resolve="${esc(id)}">${n.resolved ? "Reopen" : "Resolve"}</button>` : "";
  return `<article class="note k-${esc(n.kind)}${hlClass(n)}${n.resolved ? " resolved" : ""}" data-nid="${esc(id)}">
    <div class="meta">
      ${n.page ? `<span class="pg">${esc(loc(n.page))}</span>` : ""}
      ${n.page && t && t.conc && concLabel(t, n.page) ? `<span class="pg2">${esc(concLabel(t, n.page))}</span>` : ""}
      ${sec ? `<span>${esc(sec.label)}</span>` : ""}
      <span class="chip k-${esc(n.kind)}">${esc(KINDS[n.kind] || "Note")}</span>
      ${OPENABLE.has(n.kind) && n.resolved ? `<span class="chip done">Resolved</span>` : ""}
      ${n.example ? `<span class="chip ex">Example</span>` : ""}
    </div>
    ${showSrc && t ? `<button class="src" data-open="${esc(n.textId)}">${esc(t.title)}</button>` : ""}
    ${n.passage ? `<p class="passage"><span>${esc(n.passage)}</span></p>` : ""}
    ${n.original ? `<p class="orig"><span class="olabel">Original</span> ${esc(n.original)}</p>` : ""}
    ${arg ? `<div class="argbox"><ol class="arg">${n.premises.map((p, j) => `<li>${withTags(esc(p))}${n.logic && n.logic.f[j] ? `<span class="argf">${esc(n.logic.f[j])}</span>` : ""}</li>`).join("")}</ol><p class="argc"><span aria-hidden="true">∴</span><span class="sr">Therefore:</span> ${withTags(esc(n.conclusion))}${n.logic && n.logic.c ? `<span class="argf">${esc(n.logic.c)}</span>` : ""}</p></div>` : ""}
    ${n.gloss ? `<p class="gloss ${n.passage || arg ? "after" : ""}">${withTags(esc(n.gloss))}</p>` : ""}
    ${laterHTML(n)}
    ${links.length ? `<div class="links"><span class="clabel">Linked notes</span>${links.map((x) => { const m = S.notes.get(x); return `<button class="lrow" data-jump="${esc(x)}"><b>${esc(noteWhere(m, m.textId === n.textId))}</b><span>${esc(noteSnippet(m, 80))}</span></button>`; }).join("")}</div>` : ""}
    <div class="noteacts">
      ${t?.hasContent && Number.isInteger(n.at) ? `<button class="btn ghost" data-goto-note="${n.at}" data-tid="${esc(n.textId)}">Show in text</button>` : ""}
      ${resolveBtn(true)}
      <button class="btn ghost" data-editnote="${esc(id)}">Edit</button>
      ${arg ? `<button class="btn ghost" data-lab="${esc(id)}">Logic Lab</button>` : ""}
      <button class="btn ghost" data-noteacts aria-expanded="false">More</button>
      <span class="more-acts">
        <button class="btn ghost" data-cite="${esc(id)}">Cite</button>
        <button class="btn ghost" data-todraft="${esc(id)}">Add to draft</button>
        ${resolveBtn(false)}
        <button class="btn ghost" data-followup="${esc(id)}">Follow up</button>
      </span>
    </div>
  </article>`;
}
// Follow-ups, dated, under the note; earlier wordings of your note folded below them.
const wasHTML = (w) => `<p class="fu"><span class="fud">Written ${esc(fmtDate(w.at))}</span>${w.premises && w.premises.length ? esc(w.premises.map((x, k) => `${k + 1}. ${x}`).join("\n") + (w.conclusion ? `\n∴ ${w.conclusion}` : "")) + (w.gloss ? "\n" : "") : ""}${esc(w.gloss || "")}</p>`;
function laterHTML(n) {
  const fu = n.followups || [], was = n.was || [];
  if (!fu.length && !was.length) return "";
  return `<div class="later">${fu.map((f) => `<p class="fu"><span class="fud">Follow-up, ${esc(fmtDate(f.at))}</span>${withTags(esc(f.x))}</p>`).join("")}
    ${was.length ? `<details class="earlier"><summary>Earlier wording${was.length > 1 ? `s (${was.length})` : ""}</summary>${was.slice().reverse().map(wasHTML).join("")}</details>` : ""}</div>`;
}

// Books per shelf row: 3 on a phone, 4 once the screen is wide enough to keep covers readable.
const wideShelf = window.matchMedia ? matchMedia("(min-width: 520px)") : null;
const shelfPer = () => (wideShelf && wideShelf.matches ? 4 : 3);
if (wideShelf) wideShelf.addEventListener("change", () => { if (S.screen === "library") render(); });
// A shelf's books in order: books you've put in place (rank) keep their places, after any that have come onto the shelf since,
// newest first. A shelf you've never arranged is simply in order of recent use.
function shelfList(st) {
  const books = [...S.texts.entries()].filter(([, t]) => (t.status || "reading") === st);
  const placed = books.filter(([, t]) => Number.isFinite(t.rank)).sort(([, a], [, b]) => a.rank - b.rank);
  const fresh = books.filter(([, t]) => !Number.isFinite(t.rank)).sort(([, a], [, b]) => lastActive(b) - lastActive(a));
  return [...fresh, ...placed];
}
// The leaf of the app's icon (tools/build_icons.py draws the icon from the same path).
const LEAF_SVG = `<svg viewBox="10 17 76 76" aria-hidden="true"><path d="M27.0 75.0 C23 51 42 29 76.0 23.0 C74 53 56 73 27.0 75.0 Z M27.0 75.0 Q50.5 51.5 71.8 27.6 M38.8 62.5 Q43.4 63.4 49.2 62.9 M38.8 62.5 Q37.7 58.4 37.9 52.9 M47.6 53.2 Q52.5 54.0 58.6 53.5 M47.6 53.2 Q46.5 48.8 46.6 43.1 M56.4 43.8 Q60.5 44.6 65.9 44.1 M56.4 43.8 Q55.4 40.1 55.6 35.1 M64.2 35.5 Q66.9 36.2 70.7 35.7 M64.2 35.5 Q63.3 33.2 63.7 29.5 M27.0 75.0 C24.5 78.5 21.5 81.5 16.5 83.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SEARCH_FIRST = 12; // notes a search shows before "Show all"
function searchHTML(texts) {
  // a search shows its first SEARCH_FIRST notes, newest first, then a button for the rest (S.qAll: the search they were all shown for)
  const hits = sortNotes([...S.notes.entries()].filter(([, n]) => matches(n, S.q)), null);
  const ql = fold(S.q.trim());
  const th = allTerms().filter((g) => fold(g.t).includes(ql)).slice(0, 6); // accents ignored, as for notes and books
  const fq = fold(S.q.trim()), who = fq.length > 2 ? THINKERS.filter((p) => thinkerMatches(p, fq)).slice(0, 6) : [];
  const anyLoaded = [...S.texts.values()].some((t) => t.hasContent);
  const fb = fold(S.q.trim()), bk = texts.filter(([, t]) => fold(`${t.title} ${t.author || ""}`).includes(fb)).slice(0, 8);
  const booksHit = bk.length ? `<section class="group"><div class="label">Your books<span class="cnt">${bk.length}</span></div><div class="termhits">${bk.map(([id, t]) => `<button class="termhit" data-open="${esc(id)}"><b>${esc(t.title)}</b><span>${[t.author, `${STATUS[t.status || "reading"] || ""} shelf`].filter(Boolean).map(esc).join(" · ")}</span></button>`).join("")}</div></section>` : "";
  return `${booksHit}${dqSearchHTML(S.q)}${anyLoaded && S.q.trim().length > 1 ? `<button class="btn searchbooks" id="searchbooks">Search inside your books for “${esc(S.q.trim())}”</button>` : ""}${th.length || who.length ? `<section class="group"><div class="label">In the glossary</div>${who.length ? `<div class="chips">${thinkerChips(who.map((p) => p.id))}</div>` : ""}${th.length ? `<div class="termhits">${th.map((g) => `<button class="termhit" data-term="${esc(g.id)}"><b>${esc(g.t)}</b><span>${esc(g.d.length > 150 ? g.d.slice(0, 150) + "…" : g.d)}</span></button>`).join("")}</div>` : ""}</section>` : ""}
    <section class="group"><div class="label">${hits.length ? `${hits.length} note${hits.length === 1 ? "" : "s"} matching “${esc(S.q)}”` : `Notes matching “${esc(S.q)}”`}</div>
    <div class="noteslist">${(S.qAll === S.q ? hits : hits.slice(0, SEARCH_FIRST)).map(([id, n]) => noteHTML(id, n, S.texts.get(n.textId), true)).join("") || `<p class="empty">No notes match. Search looks through passages, your notes and page numbers.</p>`}</div>
    ${S.qAll !== S.q && hits.length > SEARCH_FIRST ? `<button class="btn" id="allhits">Show all ${hits.length} notes</button>` : ""}</section>`;
}
// One book on a shelf row: its cover, title, which copy it is when two share a title, progress and notes.
function sameTitles() { const same = new Map(); for (const [, t] of S.texts) { const k = norm(t.title || ""); same.set(k, (same.get(k) || 0) + 1); } return same; }
function shelfBookHTML([id, t], same) {
  // Two books with the same title (two translations, a PDF and an EPUB) each say which they are, under the title.
  const w = same.get(norm(t.title || "")) > 1 ? [t.author, t.edition, t.year].filter(Boolean).join(", ") || [t.source && t.source.kind, t.createdAt ? `added ${new Date(t.createdAt).toLocaleDateString()}` : ""].filter(Boolean).join(", ") : "";
  const nc = notesFor(id).length, p0 = progressOf(t), pc = p0 > 0 ? p0 : null;
  const meta = [pc != null ? `${pc}%` : "", nc ? `${nc} note${nc === 1 ? "" : "s"}` : ""].filter(Boolean).join(", ");
  return `<div class="sbwrap"><button class="shelfbook" data-open="${esc(id)}" aria-label="${esc(t.title + (w ? ", " + w : ""))}">
    ${coverHTML(t, coverURL(id))}
    <span class="sb-title">${esc(t.title)}</span>${w ? `<span class="sb-which">${esc(w)}</span>` : ""}
    ${meta ? `<span class="sb-meta">${meta}</span>` : ""}
    ${pc != null ? `<span class="sb-prog"><i style="width:${pc}%"></i></span>` : ""}
  </button><button class="sbmenu" data-bookmenu="${esc(id)}" aria-label="More for ${esc(t.title)}">⋯</button></div>`;
}
function shelfRowsHTML(books, per, same) {
  const rows = []; for (let k = 0; k < books.length; k += per) rows.push(books.slice(k, k + per));
  return rows.map((row) => `<div class="shelfrow" style="--per:${per}"><div class="plank"></div>${row.map((b) => shelfBookHTML(b, same)).join("")}</div>`).join("");
}
function shelvesHTML() {
  const per = shelfPer(), same = sameTitles();
  return Object.keys(STATUS).map((st) => {
    const books = shelfList(st);
    if (!books.length) return "";
    // Long shelves show their two most recent rows until you ask for the rest.
    const cap = per * 2, open = S.shelfOpen.has(st) || books.length <= cap + 1, shown = open ? books : books.slice(0, cap);
    return `<section class="shelf" data-st="${st}"><div class="label">${STATUS[st]}<span class="cnt">${books.length}</span></div>
      ${shelfRowsHTML(shown, per, same)}
      ${books.length > cap + 1 ? `<button class="btn shelfmore" data-shelf="${st}" aria-expanded="${open}">${open ? "Show fewer" : `Show all ${books.length}`}</button>` : ""}
    </section>`;
  }).join("");
}
/* Home: the reading session. The book you're reading at your place, one open question of yours from it, an older note from your
   margins, and search across everything. The bookshelf and your writing are in Library (shelfView); the rest is in the tab bar. */
function libraryView() {
  const texts = [...S.texts.entries()], searching = !!S.q.trim(), ready = S.mode !== "pending";
  let body = "";
  if (searching) body = searchHTML(texts);
  else if (!ready) body = "";
  else if (continueBook()) body = continueHTML() + shelfStripHTML() + dqCardHTML() + bookQuestionHTML() + resurfHTML();
  else if (texts.length) body = chooseHTML() + dqCardHTML() + resurfHTML();
  else body = `<section class="home-sec firstuse"><h2>Add your first text</h2><p class="hint">Bring in a book from a PDF, EPUB, Word or text file, then read it here and save passages as you go. If you used Marginalia on another device, restore its backup instead.</p>
    <div class="row"><button class="btn primary" id="addtext">Add your first text</button><span class="btn filebtn">Restore a backup<input id="restore" type="file" aria-label="Restore from a backup file"></span></div></section>`;
  return `<header class="top"><h1 class="mark-leaf">${LEAF_SVG}<span class="sr">Marginalia</span></h1></header>
    ${banner()}<div id="cloud-warning-slot">${cloudBackupWarningHTML()}</div>
    <input class="search" id="q" type="search" placeholder="Search books, notes, glossary" value="${esc(S.q)}" aria-label="Search your books, notes and the glossary">
    ${body}`;
}
/* A strip of the shelf on Home, swiped sideways: up to SHELF_STRIP books in the shelves' order (Reading, Queued, Finished), the
   current book left out since it is just above. A tap opens the book's page; holding and arranging stay on Library's shelves. */
const SHELF_STRIP = 10;
function shelfStripHTML() {
  const cur = continueBook(), skip = cur ? cur[0] : null;
  const all = Object.keys(STATUS).flatMap((st) => shelfList(st)).filter(([id, t]) => id !== skip && !t.example), list = all.slice(0, SHELF_STRIP);
  if (!list.length) return "";
  return `<section class="strip" aria-label="Your shelf"><div class="strip-head"><h2>On your shelf</h2><button class="linkbtn" data-tab="shelf">${all.length > list.length ? `All ${all.length + (skip ? 1 : 0)}` : "Library"}</button></div>
    <div class="strip-row" tabindex="0" style="--n:${list.length}">${list.map(([id, t]) => { const pc = progressOf(t);
      return `<button class="stripbook" data-open="${esc(id)}" aria-label="${esc(t.title)}">${coverHTML(t, coverURL(id))}<span class="sb-title">${esc(t.title)}</span>${pc > 0 ? `<span class="sb-prog"><i style="width:${pc}%"></i></span>` : ""}</button>`; }).join("")}
    <div class="plank" aria-hidden="true"></div></div></section>`;
}
// Books on the shelf but none started: a few to choose from, unfinished ones first, in the shelves' order.
function chooseHTML() {
  const per = shelfPer(), pick = Object.keys(STATUS).filter((st) => st !== "finished").flatMap((st) => shelfList(st)).slice(0, per);
  const list = pick.length ? pick : shelfList("finished").slice(0, per);
  return `<section class="home-sec choose"><h2>Choose a book</h2><p class="hint">Open one and start reading; it will wait here at your place next time.</p>
    ${shelfRowsHTML(list, per, sameTitles())}<button class="linkbtn" data-tab="shelf">The whole library</button></section>`;
}
/* Library: the full bookshelf, the wishlist and recommendations, your writing (drafts, comparisons, open questions, tags) and the
   library's tools (backup, restore, export, recently deleted). */
function shelfView() {
  const texts = [...S.texts.entries()];
  const shelves = !texts.length && S.mode !== "pending" ? `<p class="empty"><b>No texts yet.</b> Add a book from a PDF, EPUB, Word or text file, then read it here and save passages as you go.</p>` : shelvesHTML();
  return `${banner()}<header class="gl-head"><div><h1>Library</h1><div class="sub">${S.texts.size} text${S.texts.size === 1 ? "" : "s"}, ${S.notes.size} note${S.notes.size === 1 ? "" : "s"}</div></div><button class="btn primary" id="addtext">Add text</button></header>
    <section class="home-sec">${shelves}
      <p class="textlinks discovery-home"><button class="linkbtn" id="openwishlist">Wishlist · ${S.wishlist.size}</button><button class="linkbtn" id="openrecommendations">Reading recommendations</button></p>
    </section>
    ${S.mode === "pending" ? "" : writingHTML() + backupView()}`;
}
/* Continue reading: the book you read last, at the top of the home screen; one tap opens it at your place. A finished book, an
   example or a book never opened in the reader doesn't show. Nothing stored: it reads each book's readAt. */
function continueBook() {
  let best = null;
  for (const [id, t] of S.texts) if (!t.example && t.hasContent && t.status !== "finished" && t.readAt && (!best || t.readAt > best[1].readAt)) best = [id, t];
  return best;
}
// The current book: one large button opening the reader at your place, with the page and chapter you're at (the book's text is
// loaded once for that, as Where you left off does) and the line you left yourself for next time.
const HOME_LOADING = new Set();
function homePlace(id, t) {
  if (!Number.isInteger(t.pos) || t.pos <= 0 || !t.hasContent) return null;
  const B = S.content.get(id); if (B) return placeIn(B, t, t.pos);
  if (!HOME_LOADING.has(id)) { HOME_LOADING.add(id); loadContent(id).then((x) => { if (x && S.screen === "library" && !S.q.trim()) render(); }).catch(() => {}); }
  return null;
}
function continueHTML() {
  const hit = continueBook(); if (!hit) return "";
  const [id, t] = hit, pc = progressOf(t), d = Math.floor((Date.now() - t.readAt) / DAY), where = homePlace(id, t);
  const when = d < 1 ? "today" : d < 2 ? "yesterday" : d < 14 ? `${d} days ago` : new Date(t.readAt).toLocaleDateString(undefined, { month: "short", day: "numeric" });
  const place = [where && where.page ? loc(where.page) : "", where && where.label ? `in ${where.label}` : ""].filter(Boolean).join(" ");
  return `<section class="current"><button class="contcard" data-continue="${esc(id)}" aria-label="${esc(`Currently reading ${t.title}, continue${place ? `, ${place}` : ""}`)}">
    <span class="cc-cover">${coverHTML(t, coverURL(id))}</span>
    <span class="cc-l">Currently reading</span><span class="cc-t">${esc(t.title)}</span>${t.author ? `<span class="cc-a">${esc(t.author)}</span>` : ""}
    ${place ? `<span class="cc-where">${esc(place)}</span>` : ""}
    <span class="cc-m">${pc > 0 ? `${pc}% · ` : ""}last read ${esc(when)}</span>${pc > 0 ? `<span class="rc-meter cc-meter" aria-hidden="true"><i style="width:${pc}%"></i></span>` : ""}
    <span class="rc-go" aria-hidden="true">›</span></button>
    ${t.next ? `<p class="cc-next"><span>Next time</span> ${esc(t.next)}</p>` : ""}
    <p class="textlinks"><button class="linkbtn" data-open="${esc(id)}">The book's page</button></p></section>`;
}
// One open question of yours from the current book, in your words (a Question note's gloss), newest first; nothing when there's none.
function bookQuestion(id) {
  const open = notesFor(id).filter(([, n]) => n.kind === "question" && !n.resolved && (n.gloss || "").trim());
  return open.sort((a, b) => (b[1].createdAt || 0) - (a[1].createdAt || 0))[0] || null;
}
function askedLabel(ms) {
  if (!ms) return ""; const d = Math.floor((Date.now() - ms) / DAY);
  return d < 1 ? "asked today" : d < 2 ? "asked yesterday" : `asked ${agoLabel(ms)}`;
}
function bookQuestionHTML() {
  const hit = continueBook(); if (!hit) return "";
  const [id, t] = hit, q = bookQuestion(id); if (!q) return "";
  const [nid, n] = q, more = notesFor(id).filter(([, x]) => OPENABLE.has(x.kind) && !x.resolved).length - 1;
  return `<section class="group homeq"><div class="label">A question from this book</div>
    <p class="hq">${esc(n.gloss.trim())}</p>
    <p class="hq-ref">${[n.page ? loc(n.page) : "", askedLabel(n.createdAt)].filter(Boolean).map(esc).join(" · ")}</p>
    <p class="textlinks">${t.hasContent && Number.isInteger(n.at) ? `<button class="linkbtn" data-goto-note="${n.at}" data-tid="${esc(id)}">Show in text</button>` : `<button class="linkbtn" data-editnote="${esc(nid)}">Open the note</button>`}${more > 0 ? `<button class="linkbtn" id="openquestions">All open questions</button>` : ""}</p></section>`;
}
/* ---------- bookplates: marks of reading, worked out from the library each time; nothing is stored and none expire ----------
   Firsts (your first gloss, question, objection, argument, return to a note, summary, draft, comparison), per book (every chapter
   read, every chapter summed up, finished) and each reading path walked. Back matter doesn't count as a chapter (BACK_MATTER). */
const BACK_MATTER = /^(notes|endnotes|footnotes|index|bibliography|contents|glossary|editor[’']s note)$/i;
const FIRSTS = [
  ["gloss", "First gloss", "Write a note in your own words.", (n) => n.gloss && n.gloss.trim()],
  ["question", "First question", "Save a note as a Question.", (n) => n.kind === "question"],
  ["objection", "First objection", "Save a note as an Objection.", (n) => n.kind === "objection"],
  ["argument", "First argument set out", "Save an Argument note with its premises and conclusion.", (n) => (n.premises || []).length > 0],
];
function bookPlates(tid, t = S.texts.get(tid)) {
  if (!t || t.example) return [];
  const secs = (t.sections || []).filter((x) => !BACK_MATTER.test(String(x.label || "").trim())), sums = t.summaries || {}, out = [];
  if (secs.length >= 2 && secs.every((x) => x.done)) out.push({ id: `read:${tid}`, n: "Read through", sub: t.title, tid, how: "every chapter ticked as read" });
  if (secs.length >= 2 && secs.every((x) => (sums[x.id] || "").trim())) out.push({ id: `sum:${tid}`, n: "Every chapter summed up", sub: t.title, tid, how: "a summary for each chapter" });
  if (t.status === "finished") out.push({ id: `fin:${tid}`, n: "Finished", sub: t.title, tid, how: "on the Finished shelf" });
  return out;
}
function bookplates() {
  const notes = [...S.notes.values()].filter((n) => { const t = S.texts.get(n.textId); return t && !t.example; }).sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
  const earned = [], todo = [];
  const where = (n) => S.texts.get(n.textId)?.title || "";
  for (const [id, name, how, test] of FIRSTS) { const n = notes.find(test); if (n) earned.push({ id, n: name, sub: where(n), at: n.createdAt, tid: n.textId, first: true }); else todo.push([name, how]); }
  let fu = null; for (const n of notes) for (const f of n.followups || []) if (!fu || f.at < fu.f.at) fu = { n, f };
  const formal = notes.filter((n) => lgFull(n)).sort((a, b) => (a.logic.at || a.updatedAt || 0) - (b.logic.at || b.updatedAt || 0))[0];
  if (formal) earned.push({ id: "formal", n: "First argument in symbols", sub: where(formal), at: formal.logic.at || formal.updatedAt, tid: formal.textId, first: true }); else todo.push(["First argument in symbols", "Give an Argument note a formula for every premise and its conclusion in the Logic Lab."]);
  if (fu) earned.push({ id: "followup", n: "First return to a note", sub: where(fu.n), at: fu.f.at, tid: fu.n.textId, first: true }); else todo.push(["First return to a note", "Add a follow-up to a note you made earlier."]);
  const summed = [...S.texts.entries()].find(([, t]) => !t.example && Object.values(t.summaries || {}).some((x) => String(x).trim()));
  if (summed) earned.push({ id: "summary", n: "First chapter summed up", sub: summed[1].title, tid: summed[0], first: true }); else todo.push(["First chapter summed up", "Write a summary when a chapter ends, or from its name on the book's page."]);
  const firstOf = (m) => [...m.values()].sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0))[0];
  const d = firstOf(S.drafts); if (d) earned.push({ id: "draft", n: "First draft", sub: d.title || "", at: d.createdAt, first: true }); else todo.push(["First draft", "Start a draft from your notes, or from an essay template."]);
  const c = firstOf(S.compares); if (c) earned.push({ id: "compare", n: "First comparison", sub: c.title || "", at: c.createdAt, first: true }); else todo.push(["First comparison", "Set two views side by side in Comparisons."]);
  const books = [...S.texts.keys()].flatMap((tid) => bookPlates(tid));
  const paths = bookPaths().filter((P) => P.steps.length > 0 && P.steps.every((st) => stepState(st).done)).map((P) => ({ id: `path:${P.id}`, n: "A path walked", sub: P.n, path: P.id }));
  if (!books.length) todo.push(["A book read through", "Tick every chapter of a book as read, on its page."]);
  if (!paths.length) todo.push(["A path walked", "Finish every step of a reading path."]);
  return { firsts: earned, books, paths, todo, count: earned.length + books.length + paths.length };
}
function plateHTML(x) {
  const attr = x.tid ? ` data-open="${esc(x.tid)}"` : x.path ? ` data-path="${esc(x.path)}"` : "";
  return `<button class="plate"${attr}${attr ? "" : " disabled"}><span class="pl-leaf" aria-hidden="true">${LEAF_SVG}</span><span class="pl-ex">ex libris</span>
    <span class="pl-n">${esc(x.n)}</span>${x.sub ? `<span class="pl-sub">${esc(x.sub)}</span>` : ""}${x.at ? `<span class="pl-at">${esc(fmtDate(x.at))}</span>` : x.how ? `<span class="pl-at">${esc(x.how)}</span>` : ""}</button>`;
}
function platesView() {
  const P = bookplates(), grid = (list) => `<div class="plates">${list.map(plateHTML).join("")}</div>`;
  const sec = (title, list) => (list.length ? `<section class="group"><div class="label">${title}<span class="cnt">${list.length}</span></div>${grid(list)}</section>` : "");
  return `
    <header class="gl-head"><div><h1>Bookplates</h1><div class="sub">${P.count ? `${P.count} earned` : "None yet"}</div></div></header>
    <p class="hint">Marks of reading and argument, worked out from your library each time you look. Nothing is counted for you to keep up, and none expire.</p>
    ${sec("Firsts", P.firsts)}${sec("Books", P.books)}${sec("Reading paths", P.paths)}
    ${P.count ? "" : `<p class="empty"><b>No bookplates yet.</b> They come from your notes, summaries and the chapters you tick as read.</p>`}
    ${P.todo.length ? `<details class="tmorehits plates-todo"><summary>Still to come (${P.todo.length})</summary><ul class="bq-list">${P.todo.map(([n, how]) => `<li><b>${esc(n)}</b>: ${esc(how)}</li>`).join("")}</ul></details>` : ""}`;
}
/* ---------- from your margins: one of your older notes a day, on the home screen ----------
   A note made at least RESURF_DAYS ago, chosen by the date so it stays the same all day; Another shows the next one for now.
   Nothing is stored. */
const RESURF_DAYS = 14;
let resurfSkip = 0;
function resurfPool() {
  const cut = Date.now() - RESURF_DAYS * DAY;
  return [...S.notes.entries()].filter(([, n]) => { const t = S.texts.get(n.textId); return t && !t.example && n.createdAt && n.createdAt <= cut && (n.passage || n.gloss || (n.premises || []).length); })
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
}
function resurfaced(day = dayNumber()) {
  const pool = resurfPool(); if (!pool.length) return null;
  return pool[((day * 2654435761) % pool.length + resurfSkip) % pool.length]; // a large odd step, so neighbouring days land far apart
}
function agoLabel(ms) {
  const d = Math.floor((Date.now() - ms) / DAY);
  if (d < 14) return `${d} days ago`;
  if (d < 60) return `${Math.round(d / 7)} weeks ago`;
  if (d < 365) { const m = Math.round(d / 30.4); return m <= 1 ? "a month ago" : `${m} months ago`; }
  const y = Math.floor(d / 365); return y === 1 ? "a year ago" : `${y} years ago`;
}
function resurfHTML() {
  const hit = resurfaced(); if (!hit) return "";
  const [id, n] = hit, t = S.texts.get(n.textId), cut = (x, k) => (x.length > k ? x.slice(0, k - 1).replace(/\s+\S*$/, "") + "…" : x);
  const arg = (n.premises || []).length && !n.passage;
  return `<section class="group" id="resurf"><div class="label">From your margins <span class="rs-ago">${esc(agoLabel(n.createdAt))}</span></div><div class="paperpanel rsurf">
    ${n.passage ? `<p class="passage"><span>${esc(cut(n.passage, 320))}</span></p>` : ""}
    ${arg ? `<ol class="arg">${n.premises.map((x) => `<li>${esc(x)}</li>`).join("")}</ol><p class="argc">∴ ${esc(n.conclusion || "")}</p>` : ""}
    ${n.gloss ? `<p class="gloss${n.passage || arg ? " after" : ""}">${esc(cut(n.gloss, 400))}</p>` : ""}
    <p class="rs-src"><button class="src" data-open="${esc(n.textId)}">${esc(t.title)}</button>${n.page ? ` <span>${esc(loc(n.page))}</span>` : ""}${(n.followups || []).length ? ` <span>· ${n.followups.length} follow-up${n.followups.length === 1 ? "" : "s"}</span>` : ""}</p>
    <div class="noteacts">
      ${t.hasContent && Number.isInteger(n.at) ? `<button class="btn ghost" data-goto-note="${n.at}" data-tid="${esc(n.textId)}">Show in text</button>` : ""}
      <button class="btn ghost" data-followup="${esc(id)}">Follow up</button>
      ${resurfPool().length > 1 ? `<button class="btn ghost" id="resurfnext">Another</button>` : ""}
    </div>
  </div></section>`;
}
// Which version of the app this phone runs (the saved copy's number, marginalia-vN), and whether a newer one has downloaded and
// waits for the app to be closed fully: the way to tell that an update has taken over.
const APPVER = { text: "" };
async function appVersion() {
  let text = "";
  if (NATIVE) text = `App version ${NATIVE.version}.`; // the Android app: updates come as a new copy of the app
  else try {
    const ns = (await caches.keys()).map((k) => /^marginalia-v(\d+)$/.exec(k)).filter(Boolean).map((m) => +m[1]);
    const reg = "serviceWorker" in navigator ? await navigator.serviceWorker.getRegistration() : null;
    if (ns.length) text = `App version ${Math.min(...ns)}.`;
    if (reg && reg.waiting && ns.length > 1) text += ` Version ${Math.max(...ns)} has downloaded: close the app fully and open it again to finish the update.`;
  } catch {}
  if (text !== APPVER.text) { APPVER.text = text; const el = $("#appver"); if (el) el.textContent = text; }
}
function backupView() {
  setTimeout(appVersion, 0);
  let last = 0; try { last = +localStorage.getItem("mg-backup") || 0; } catch {}
  const when = last ? new Date(last).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "never";
  return `<footer class="backup">
    <div class="label">Backups and exports</div>
    <p class="hint">Last backup ${esc(when)}. Your working library is stored on this device. A backup file keeps it safe and moves it to another device; Export gives you Markdown, a bibliography and BibTeX for writing elsewhere.</p>
    <div class="row">
      <button class="btn" id="backup">Save backup</button>
      <button class="btn" id="cloudbackup">Automatic backups</button>
      <span class="btn filebtn">Restore<input id="restore" type="file" aria-label="Restore from a backup file"></span>
      <button class="btn" id="exportbtn">Export</button>
    </div>
    ${cloudBackupStatusHTML()}
    ${NATIVE ? `<p class="hint" id="autobackup">${esc(NATIVE.autoLine())}</p>` : ""}
    <p class="hint appver" id="appver">${esc(APPVER.text)}</p>
    ${S.trash.size ? `<button class="btn ghost" id="opentrash" style="padding-left:0">Recently deleted (${S.trash.size})</button>` : ""}
  </footer>`;
}

function trashView() {
  const list = [...S.trash.entries()].sort(([, a], [, b]) => b.at - a.at);
  const what = (e) => e.kind === "text" ? `“${esc(e.title)}”${e.notes ? ` and its ${e.notes === 1 ? "note" : `${e.notes} notes`}` : ""}`
    : e.kind === "note" ? `A note${e.title ? ` in “${esc(e.title)}”` : ""}` : `${e.kind === "draft" ? "Draft" : e.kind === "path" ? "Reading path" : e.kind === "wish" ? "Wishlist book" : "Comparison"} “${esc(e.title)}”`;
  const left = (e) => { const d = Math.max(1, Math.ceil((e.at + TRASH_DAYS * DAY - Date.now()) / DAY)); return `${d} day${d === 1 ? "" : "s"} left`; };
  return `${banner()}
    <header class="gl-head"><div><h1>Recently deleted</h1><div class="sub">${list.length} item${list.length === 1 ? "" : "s"}</div></div>${list.length > 1 ? `<button class="btn ghost danger" id="trash-empty">Empty</button>` : ""}</header>
    <p class="hint">Books, notes, drafts, comparisons, reading paths and wishlist books you delete stay here for ${TRASH_DAYS} days, then go for good. Backups don't include them.</p>
    ${list.length ? `<div class="gl-list">${list.map(([id, e]) => `<div class="thinkrow trashrow"><b>${what(e)}</b><span class="ty">${esc(fmtDate(e.at))}</span>
      ${e.snip ? `<span class="td">${esc(e.snip)}</span>` : ""}<span class="td">${left(e)}</span>
      <div class="trashacts"><button class="btn" data-untrash="${esc(id)}">Restore</button><button class="btn ghost danger" data-purge="${esc(id)}">Delete now</button></div></div>`).join("")}</div>`
      : `<p class="empty"><b>Nothing here.</b> What you delete waits here for ${TRASH_DAYS} days before it goes.</p>`}`;
}
// A classic taken from a Project Gutenberg transcription carries the sentence its licence (1.E.1) asks to be shown wherever the text is
// displayed, linked to the full licence. The bundled copies drop Gutenberg's header and footer, so the book's page shows it instead.
const pgClassic = (id, t) => id.startsWith("classic-") && [t.publisher, t.source && t.source.name].some((v) => /Project Gutenberg/.test(v || ""));
function textView() {
  const id = S.textId, t = S.texts.get(id), secs = t.sections || [];
  const all = notesFor(id);
  const counts = new Map(); all.forEach(([, n]) => counts.set(n.sectionId, (counts.get(n.sectionId) || 0) + 1));
  const list = sortNotes(all.filter(([, n]) => (S.sec === "all" || n.sectionId === S.sec) && (S.kind === "all" || n.kind === S.kind) && matches(n, S.tq)), t);
  const secName = S.sec === "all" ? null : secs.find((s) => s.id === S.sec)?.label;
  const sums = t.summaries || {}, sum = secName ? sums[S.sec] || "" : "";
  return `
    ${banner()}
    <header class="head">
      <div class="headrow">
        <div class="headcover">${coverHTML(t, coverURL(id))}</div>
        <div class="headtext">
          <h1>${esc(t.title)}</h1>
          ${t.author || t.edition ? `<div class="byline">${esc([t.author, t.edition].filter(Boolean).join(", "))}</div>` : ""}
          ${authorThinkers(t.author).map((p) => `<button class="src authlink" data-thinker="${esc(p.id)}">About ${esc(p.sn)}</button>`).join("")}
          ${pairOf(t) ? `<button class="src authlink" data-open="${esc(t.pair)}">Paired with “${esc(pairOf(t).title)}”</button>` : ""}
          ${t.source ? `<div class="srcline">From ${esc(t.source.name)}${t.source.pages ? `, ${esc(t.source.pages)} pages` : ""}${progressOf(t) > 0 ? `, ${progressOf(t)}% read` : ""}${t.readAt ? `, last read ${esc(fmtDate(t.readAt))}` : ""}</div>` : ""}
          ${pgClassic(id, t) ? `<div class="srcline pgline">This eBook is for the use of anyone anywhere at no cost and with almost no restrictions whatsoever. You may copy it, give it away or re-use it under the terms of the <a href="https://www.gutenberg.org/policy/license" target="_blank" rel="noopener">Project Gutenberg License</a> online at www.gutenberg.org.</div>` : ""}
        </div>
      </div>
      <div class="actions">
        ${t.hasContent ? `<button class="btn primary" id="read">${t.pos > 0 ? "Continue reading" : "Read"}</button>` : ""}
        ${t.hasContent ? "" : `<button class="btn primary" id="loadfile">Load the book</button>`}
        <select id="status" aria-label="Status">${Object.entries(STATUS).map(([k, v]) => `<option value="${k}" ${(t.status || "reading") === k ? "selected" : ""}>${v}</option>`).join("")}</select>
        <button class="btn" id="more" aria-haspopup="dialog">More</button>
        <button class="btn" id="booknotes">Notes and summaries</button>
        <button class="btn" data-companions="${esc(id)}">Companion books</button>
        ${t.example ? `<span class="chip ex">Example</span>` : ""}
      </div>
    </header>
    ${primerHTML(id, t)}
    ${briefHTML(id, t)}
    ${classicMentionsHTML(id)}
    ${bookPlates(id, t).length ? `<section class="group"><div class="label">Bookplates</div><div class="plates">${bookPlates(id, t).map((x) => plateHTML({ ...x, tid: null, sub: "" })).join("")}</div></section>` : ""}
    ${spreadHTML(id, t)}
    ${paceHTML(id, t)}
    ${densityHTML(id, t)}
    ${secs.length ? `<section class="group"><div><div class="label">Sections</div><p class="hint">Tick a section once you have read it. Tap its name to see its notes, or › to read it from its start.</p></div><div class="sections">
      ${secs.map((s) => `<div class="sec ${s.done ? "done" : ""} ${S.sec === s.id ? "sel" : ""}">
        <input type="checkbox" id="chk-${esc(s.id)}" data-tick="${esc(s.id)}" ${s.done ? "checked" : ""} aria-label="Mark ${esc(s.label)} as read">
        <button data-sec="${esc(s.id)}">${esc(s.label)}</button><span class="n">${sums[s.id] ? `<span class="hassum" title="Has a summary">¶</span> ` : ""}${counts.get(s.id) || 0}</span>${t.hasContent ? `<button class="secgo" data-readsec="${esc(s.id)}" aria-label="Read ${esc(s.label)} from its start">›</button>` : ""}</div>`).join("")}
    </div></section>` : ""}
    ${secName ? `<section class="group"><div class="notesbar"><div class="label">Summary of ${esc(secName)}</div><button class="btn" id="editsummary">${sum ? "Edit" : "Write summary"}</button></div>
      ${sum ? `<div class="paperpanel summary"><p>${esc(sum)}</p></div>` : `<p class="hint">Put the section's argument in your own words, in a few sentences. Summaries go into the Markdown export.</p>`}</section>` : ""}
    <section class="group">
      <div class="notesbar"><div class="label">${secName ? `Notes on ${esc(secName)}` : "Notes"}<span class="cnt">${list.length}</span></div><button class="btn primary" id="addnote">Add note</button></div>
      <div class="chips">
        ${secName ? `<button class="chip on" data-sec="all">${esc(secName)} ✕</button>` : ""}
        ${["all", ...Object.keys(KINDS)].map((k) => `<button class="chip ${S.kind === k ? "on" : ""}" data-kind="${k}">${k === "all" ? "All kinds" : KINDS[k]}</button>`).join("")}
      </div>
      <input class="search" id="tq" type="search" placeholder="Search this text's notes" value="${esc(S.tq)}" aria-label="Search this text's notes">
      <div class="noteslist">${list.map(([nid, n]) => noteHTML(nid, n, t, false)).join("") || `<p class="empty">${all.length ? "No notes match these filters." : t.hasContent ? `<b>No notes yet.</b> Open the text, select a passage and save it.` : `<b>No notes yet.</b> Log a passage word for word with its page, or load the book's file to read and select passages here.`}</p>`}</div>
    </section>`;
}

/* ---------- your notes through the book: where in it you took them, on a book's page ----------
   The book in SPREAD_BINS stretches, each bar as tall as its share of your notes; lines where chapters begin (once the text is loaded)
   and a dot at your place. A bar with notes goes to the first of them. Nothing is stored. */
const SPREAD_BINS = 48;
function spreadHTML(id, t) {
  const total = t.total || (S.content.get(id) || []).length;
  if (!t.hasContent || total < 2) return "";
  const at = notesFor(id).map(([, n]) => n).filter((n) => Number.isInteger(n.at) && n.at >= 0 && n.at < total).sort((a, b) => a.at - b.at);
  if (at.length < 2) return "";
  const bin = (i) => Math.min(SPREAD_BINS - 1, Math.floor((SPREAD_BINS * i) / total)), bins = Array.from({ length: SPREAD_BINS }, () => []);
  at.forEach((n) => bins[bin(n.at)].push(n));
  const top = Math.max(...bins.map((b) => b.length)), pct = (i) => (100 * i) / total;
  const B = S.content.get(id), chapters = B ? B.map((b, i) => [b, i]).filter(([b]) => b.s && !b.stj && roleOf(b) === "chapter").map(([, i]) => i) : [];
  const half = Math.round(SPREAD_BINS / 2), firstHalf = bins.slice(0, half).reduce((k, b) => k + b.length, 0);
  const busiest = bins.indexOf(bins.reduce((a, b) => (b.length > a.length ? b : a))), from = Math.round((100 * busiest) / SPREAD_BINS);
  return `<section class="group"><div class="label">Your notes through the book</div><div class="paperpanel spread">
    <div class="sp-bars" role="group" aria-label="Where in the book your ${at.length} notes are">
      ${chapters.map((i) => `<i class="sp-ch" style="left:${pct(i)}%" aria-hidden="true"></i>`).join("")}
      ${bins.map((b, k) => b.length ? `<button class="sp-bin" style="left:${(100 * k) / SPREAD_BINS}%;height:${Math.max(14, Math.round((100 * b.length) / top))}%" data-goto-note="${b[0].at}" data-tid="${esc(id)}" aria-label="${b.length} note${b.length === 1 ? "" : "s"} about ${Math.round((100 * k) / SPREAD_BINS)}% through"></button>` : "").join("")}
      ${Number.isInteger(t.pos) && t.pos > 0 ? `<i class="sp-pos" style="left:${pct(t.pos)}%" title="Your place" aria-hidden="true"></i>` : ""}
    </div>
    <div class="sp-ends"><span>Start</span><span>End</span></div>
    <p class="hint">${at.length} notes; the most around ${from}% of the way through${at.length >= 6 ? `, ${firstHalf > at.length * 0.65 ? "most in the first half" : firstHalf < at.length * 0.35 ? "most in the second half" : "spread across both halves"}` : ""}. ${chapters.length ? "Lines mark chapters. " : ""}${Number.isInteger(t.pos) && t.pos > 0 ? "The dot is your place. " : ""}Tap a bar to go to its notes.</p>
  </div></section>`;
}

/* ---------- your reading pace, on a book's page: from t.days (see savePos) ----------
   The last PACE_SHOWN days' minutes as bars; time in the book; words a minute and minutes a reading day over the last PACE_RECENT days
   (all of them when that's too little to go on); and, once the text is loaded, the time to the end of the text before the back matter. */
const PACE_SHOWN = 14, PACE_RECENT = 30;
const fmtDur = (sec) => { const m = Math.round(sec / 60); return m < 60 ? `${Math.max(1, m)} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}`; };
function paceOf(t, now = new Date()) {
  const days = Object.entries(t.days || {}).filter(([k, d]) => DAY_KEY.test(k) && Array.isArray(d));
  const total = days.reduce((a, [, d]) => a + d[0], 0);
  if (total < 60) return null;
  const since = new Date(now); since.setDate(since.getDate() - PACE_RECENT + 1);
  const recent = days.filter(([k]) => k >= dayKey(since)), sum = (L, j) => L.reduce((a, [, d]) => a + d[j], 0);
  const base = sum(recent, 0) >= 600 && sum(recent, 1) >= 1000 ? recent : days, secs = sum(base, 0), words = sum(base, 1);
  const read = base.filter(([, d]) => d[0] >= 60);
  return { total, on: days.filter(([, d]) => d[0] > 0).length, wpm: secs >= 600 && words >= 1000 ? (60 * words) / secs : 0, daily: read.length ? sum(read, 0) / read.length : 0, recentOnly: base === recent };
}
function paceHTML(id, t) {
  const P = paceOf(t); if (!P) return "";
  const today = new Date(), bars = Array.from({ length: PACE_SHOWN }, (_, k) => { const d = new Date(today); d.setDate(d.getDate() - (PACE_SHOWN - 1 - k)); return [d, ((t.days || {})[dayKey(d)] || [0])[0]]; });
  const top = Math.max(60, ...bars.map(([, x]) => x)), shown = bars.reduce((a, [, x]) => a + x, 0);
  let left = "";
  const B = S.content.get(id), pos = Number.isInteger(t.pos) ? t.pos : 0;
  if (B && P.wpm) {
    const names = new Map((t.sections || []).map((x) => [x.id, x.label]));
    let end = B.length; for (const i of chapterHeads(B)) if (i > pos && BACK_MATTER.test((names.get(B[i].s) || "").trim())) { end = i; break; }
    const wc = wordCum(B), words = Math.max(0, wc[end] - wc[Math.min(pos, end)]), secs = (60 * words) / P.wpm;
    left = words < 50 ? "You're at the end of the text." : `At that pace, about ${fmtDur(secs)} to the end of the text${end < B.length ? " (before the back matter)" : ""}${P.daily >= 60 ? (secs <= P.daily * 1.25 ? ", about a day's reading" : `, some ${Math.round(secs / P.daily)} reading days`) : ""}.`;
  } else if (!B && t.hasContent && P.wpm && !BRIEF_LOADING.has(id)) { BRIEF_LOADING.add(id); loadContent(id).then((x) => { if (x && S.screen === "text" && S.textId === id) render(); }).catch(() => {}); }
  const day = (d) => d.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });
  return `<section class="group"><div class="label">Your reading pace</div><div class="paperpanel pace">
    <div class="pace-bars" role="img" aria-label="Minutes read on each of the last ${PACE_SHOWN} days: ${bars.map(([d, x]) => `${day(d)} ${Math.round(x / 60)}`).join(", ")}">
      ${bars.map(([d, x], k) => `<i${k === PACE_SHOWN - 1 ? ' class="today"' : ""} style="height:${x ? Math.max(6, Math.round((100 * x) / top)) : 0}%" title="${esc(day(d))}: ${esc(x ? fmtDur(x) : "none")}"></i>`).join("")}
    </div>
    <div class="sp-ends"><span>Two weeks ago</span><span>Today</span></div>
    <p class="hint"><b>${esc(fmtDur(P.total))}</b> in this book, over ${P.on} day${P.on === 1 ? "" : "s"}${shown && shown < P.total ? `; ${esc(fmtDur(shown))} in the last two weeks` : ""}.
      ${P.wpm ? `${P.recentOnly ? "Lately" : "So far"} about ${Math.round(P.wpm / 10) * 10} words a minute${P.daily >= 60 ? `, ${esc(fmtDur(P.daily))} on a day you read it` : ""}.` : "Read a little longer for a pace."} ${esc(left)}</p>
  </div></section>`;
}

/* ---------- chapter density, on a book's page ----------
   For each chapter (back matter left out): words a sentence, the glossary's terms per thousand words (readerTermNames, plurals
   counted) and the time it takes at your pace in this book (paceOf), or at DENSITY_WPM until there is one. Two separate measures,
   never one score: both are rough guides to how hard a chapter reads. Worked out from the text each time; nothing is stored. */
// Bars are on fixed scales (DENSITY_SENT_FULL words a sentence, DENSITY_TERMS_FULL terms per 1,000 words fill one), so they compare across books.
const DENSITY_WPM = 200, DENSITY_MIN_WORDS = 200, DENSITY_TOP_TERMS = 3, DENSITY_SENT_FULL = 50, DENSITY_TERMS_FULL = 20;
const DENSITY_CACHE = new WeakMap();
// Glossary names that are mostly everyday English in the classics (a gift of nature, a transgression of duty); the reader still links them.
const DENSITY_SKIP = new Set(["gift", "transgression", "recognition", "discourse"]);
const densityWords = (s) => fold(s).replace(/[-–—]/g, " ").match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) || [];
function densityOf(B, t) {
  const names = readerTermNames(), hit = DENSITY_CACHE.get(B);
  if (hit && hit.n === names.length && hit.t === t.sections) return hit.res;
  const byFirst = new Map();
  for (const n of names) { const w = densityWords(n.s); if (!w.length || DENSITY_SKIP.has(n.s)) continue; if (!byFirst.has(w[0])) byFirst.set(w[0], []); byFirst.get(w[0]).push({ w, id: n.id }); }
  for (const L of byFirst.values()) L.sort((a, b) => b.w.length - a.w.length);
  const same = (tok, want, last) => tok === want || (last && (tok === want + "s" || tok === want + "es"));
  const labels = new Map((t.sections || []).map((x) => [x.id, x.label])), heads = chapterHeads(B), res = [];
  heads.forEach((h, k) => {
    const label = (labels.get(B[h].s) || "").trim(), end = k + 1 < heads.length ? heads[k + 1] : B.length;
    if (!label || BACK_MATTER.test(label)) return;
    let words = 0, sentences = 0; const terms = new Map();
    for (let i = h + 1; i < end; i++) {
      const b = B[i]; if (b.k === "pg" || b.k === "fn" || isHidden(b) || (b.s && !b.stj && roleOf(b) === "chapter")) continue;
      const x = shownText(b), toks = densityWords(x); if (!toks.length) continue;
      words += toks.length;
      sentences += Math.max(1, (x.match(/[.!?]+(?=[\s"”’)\]]|$)/g) || []).length);
      for (let j = 0; j < toks.length; j++) {
        const w = toks[j], L = byFirst.get(w) || (w.endsWith("s") && byFirst.get(w.slice(0, -1))) || (w.endsWith("es") && byFirst.get(w.slice(0, -2))); if (!L) continue;
        const m = L.find((c) => c.w.every((w, q) => j + q < toks.length && same(toks[j + q], w, q === c.w.length - 1)));
        if (m) { terms.set(m.id, (terms.get(m.id) || 0) + 1); j += m.w.length - 1; }
      }
    }
    if (words < DENSITY_MIN_WORDS) return;
    const top = [...terms].sort((a, b) => b[1] - a[1]).slice(0, DENSITY_TOP_TERMS).map(([id]) => id);
    res.push({ at: h, label, words, perSentence: words / sentences, perK: (1000 * [...terms.values()].reduce((a, c) => a + c, 0)) / words, top });
  });
  DENSITY_CACHE.set(B, { n: names.length, t: t.sections, res });
  return res;
}
function densityHTML(id, t) {
  if (!t.hasContent) return "";
  const B = S.content.get(id);
  if (!B) { if (!BRIEF_LOADING.has(id)) { BRIEF_LOADING.add(id); loadContent(id).then((x) => { if (x && S.screen === "text" && S.textId === id) render(); }).catch(() => {}); } return ""; }
  const C = densityOf(B, t); if (C.length < 2) return "";
  const P = paceOf(t), wpm = P && P.wpm ? P.wpm : DENSITY_WPM, tmap = termMap();
  const shortest = C.reduce((a, c) => (c.perSentence < a.perSentence ? c : a)), longest = C.reduce((a, c) => (c.perSentence > a.perSentence ? c : a)), termiest = C.reduce((a, c) => (c.perK > a.perK ? c : a));
  const bar = (v, full) => `<span class="dn-bar" aria-hidden="true"><i style="width:${Math.min(100, Math.max(4, Math.round((100 * v) / full)))}%"></i></span>`;
  const rows = C.map((c) => `<li class="dn-row">
      <div class="dn-head"><button class="dn-ch" data-goto-note="${c.at}" data-tid="${esc(id)}">${esc(c.label)}</button><span class="dn-time">${esc(fmtDur((60 * c.words) / wpm))}</span></div>
      <div class="dn-m">${bar(c.perSentence, DENSITY_SENT_FULL)}<small>${Math.round(c.perSentence)} words a sentence</small></div>
      <div class="dn-m">${bar(c.perK, DENSITY_TERMS_FULL)}<small>${c.perK < 0.5 ? "almost no" : Math.round(c.perK)} glossary terms per 1,000 words</small></div>
      ${c.top.length ? `<div class="chips dn-terms">${termChips(c.top, tmap)}</div>` : ""}
    </li>`).join("");
  return `<section class="group"><div class="label">Chapter density</div><div class="paperpanel density">
    <p class="dn-sum">${longest.perSentence >= 1.2 * shortest.perSentence ? `Longest sentences: <b>${esc(longest.label)}</b> (${Math.round(longest.perSentence)} words).` : `Sentence length is even, ${Math.round(shortest.perSentence)}–${Math.round(longest.perSentence)} words.`} Most glossary terms: <b>${esc(termiest.label)}</b>${termiest.perK >= 0.5 ? ` (${Math.round(termiest.perK)} per 1,000 words)` : ""}.</p>
    <details class="dn-list"><summary>Chapter by chapter</summary><ol>${rows}</ol></details>
    <p class="hint">Times are at ${P && P.wpm ? `your pace in this book, about ${Math.round(P.wpm / 10) * 10} words a minute` : `${DENSITY_WPM} words a minute until your pace in this book is measured`}. Sentence length and term counts are rough guides: they count only the glossary's own terms, and a short sentence can still be hard. Tap a chapter to open it.</p>
  </div></section>`;
}

/* ---------- where I left off: the brief on a book's page, beside Continue reading ----------
   Your place (page and chapter), your summary of that chapter or the last one you summarized, your latest notes and the
   book's open questions. Nothing is stored for it. The chapter needs the book's text, loaded once and then kept. */
const BRIEF_LOADING = new Set();
function placeIn(blocks, t, at) {
  let page = "", sec = null, sum = null;
  const names = new Map((t.sections || []).map((x) => [x.id, x.label])), sums = t.summaries || {};
  for (let k = Math.min(at, blocks.length - 1); k >= 0; k--) {
    const b = blocks[k];
    if (!page && b.k === "pg" && b.x) page = String(b.x);
    if (b.s && !b.stj && roleOf(b) === "chapter" && names.has(b.s)) {
      if (!sec) sec = b.s;
      if (!sum && sums[b.s]) sum = b.s;
      if (page && sum) break;
    }
  }
  return { page, sec, label: sec ? names.get(sec) : "", sum, sumLabel: sum ? names.get(sum) : "" };
}
// Next time: one line you leave yourself (t.next), shown here and when you next continue reading.
function nextSheet(tid) {
  const t = S.texts.get(tid); if (!t) return;
  openSheet(`<h2>Next time</h2>
    <div class="field"><label for="nx-text">What to pick up when you come back</label><textarea id="nx-text" name="next" rows="3" placeholder="Work out why he rejects…">${esc(t.next || "")}</textarea>
    <span class="hint">Shown on the book's page and when you next continue reading. Leave it empty to clear it.</span></div>`,
  async (fd) => {
    const now = S.texts.get(tid); if (!now) return;
    const v = fd.get("next").trim(), rec = { ...now, updatedAt: Date.now() };
    if (v) rec.next = v; else delete rec.next;
    await put("texts", tid, rec);
  });
}
/* ---------- verdicts: Claude's reply to Copy for Claude, kept with the chapter (t.verdicts: { sectionId: [{ id, at, by, x, k?, kAt? }] }) ----------
   Pasted back from the chat, dated and credited, oldest first. Where you left off shows the newest on the chapter whose summary it
   shows; Notes and summaries shows them all, each with Remove; the next Copy for Claude for that chapter includes them, and so does
   the notes export. Kept in backups; a restore keeps both copies' verdicts (withVerdicts). k lists the kinds of mistake the verdict
   points out (MISTAKE_KINDS, below), kAt when they were last set; the Error log on Study counts them. */
const verdictsOf = (t, sec) => ((t && t.verdicts) || {})[sec] || [];
// The kinds of mistake a verdict can point out (the error log, 2026-12-14). Chosen before any verdict had been kept, so expect to
// revise them: a name or hint can change freely. Doesn't follow added 2026-12-13, with the owner: Copy for Claude asks for a judgment
// on one inference, and a step that fails is a fault of logic, kept apart from Overstates the text (a misreading). It and Missing
// premise split on whether something the author plainly accepts closes the gap. The id is what each verdict stores, so to retire a kind, take it off this list:
// verdicts keep it, the Error log shows it under its id, and backups still restore. Copy for Claude asks Claude to name them by id.
const MISTAKE_KINDS = [
  { id: "term", n: "Misread term", h: "A word taken in a sense the author doesn't give it in this text" },
  { id: "premise", n: "Missing premise", h: "Your reconstruction or your own step leaves unstated a premise the author plainly accepts" },
  { id: "inference", n: "Doesn't follow", h: "Your step fails even granting your reasons, and nothing the author holds would close the gap" },
  { id: "overreach", n: "Overstates the text", h: "A conclusion stronger or wider than the one the passage draws" },
  { id: "attribution", n: "Wrong attribution", h: "A view given to the author that the text gives to an opponent, an objector or another work" },
  { id: "evidence", n: "Passage doesn't bear it out", h: "The passage you rely on says something else, or weakens the claim" },
  { id: "vague", n: "Too vague", h: "True as far as it goes, and too general to check against the chapter" },
];
const NO_MISTAKE = "none";
const kindName = (id) => (id === NO_MISTAKE ? "No mistake pointed out" : (MISTAKE_KINDS.find((m) => m.id === id) || { n: id }).n);
// The kinds named on the reply's last "Mistake kinds:" line (Copy for Claude asks for one), or null when it has none.
function kindsFromReply(x) {
  const lines = [...String(x || "").matchAll(/^[\s>*_#]*mistake kinds?[\s*_]*:(.*)$/gim)];
  if (!lines.length) return null;
  const words = lines[lines.length - 1][1].toLowerCase().split(/[^a-z]+/).filter(Boolean);
  const ks = MISTAKE_KINDS.map((m) => m.id).filter((id) => words.includes(id));
  return ks.length ? ks : words.includes(NO_MISTAKE) ? [NO_MISTAKE] : [];
}
// What was ticked: "none" only when nothing else is; a retired kind the verdict already had stays as ticked.
const pickedKinds = (fd) => { const ks = [...new Set(fd.getAll("k").map(String))]; return ks.some((k) => k !== NO_MISTAKE) ? ks.filter((k) => k !== NO_MISTAKE) : ks; };
function kindsFieldHTML(sel) {
  const opts = [...MISTAKE_KINDS, ...sel.filter((id) => id !== NO_MISTAKE && !MISTAKE_KINDS.some((m) => m.id === id)).map((id) => ({ id, n: id, h: "No longer on the list" })), { id: NO_MISTAKE, n: kindName(NO_MISTAKE), h: "" }];
  return `<fieldset class="tplpick vkinds"><legend>Kinds of mistake it points out</legend>
    ${opts.map((m) => `<label class="tplopt"><input type="checkbox" name="k" value="${esc(m.id)}"${sel.includes(m.id) ? " checked" : ""}><span><b>${esc(m.n)}</b>${m.h ? `<small>${esc(m.h)}</small>` : ""}</span></label>`).join("")}
    <span class="hint">Tick every kind the verdict names, or none yet. You can change them later in Notes and summaries.</span></fieldset>`;
}
const kindsLine = (c) => ((c.k || []).length ? `<div class="vkline">${c.k.map((id) => `<span class="vk${id === NO_MISTAKE ? " ok" : ""}">${esc(kindName(id))}</span>`).join("")}</div>` : "");
function chapterVerdictHTML(c, open, sec) {
  return `<details class="crit verdict" data-vid="${esc(c.id)}"${open ? " open" : ""}>
    <summary><b>${esc(c.by || "Verdict")}</b><span>${esc(fmtDate(c.at))}</span></summary>
    ${kindsLine(c)}
    <div class="critbody">${critiqueText(c.x)}</div>
    ${sec ? `<div class="noteacts"><button class="btn ghost" data-verdictkinds="${esc(c.id)}" data-sec="${esc(sec)}">Kinds of mistake</button><button class="btn ghost danger" data-keep="1" data-verdictdel="${esc(c.id)}" data-sec="${esc(sec)}">Remove</button></div>` : ""}</details>`;
}
function chapterVerdictSheet(tid, secId) {
  const t = S.texts.get(tid), sec = t && (t.sections || []).find((s) => s.id === secId);
  if (!sec) return;
  openSheet(`<h2>Verdict on ${esc(sec.label)}</h2>
    <p class="hint">Paste Claude's reply to Copy for Claude for this chapter. It is kept with the chapter, dated, and shown with your summary.</p>
    <div class="field"><label for="v-x">The verdict</label><textarea id="v-x" name="x" rows="12"></textarea></div>
    ${navigator.clipboard && navigator.clipboard.readText ? `<button type="button" class="btn ghost" id="v-paste">Paste from the clipboard</button>` : ""}
    <div class="field"><label for="v-by">From</label><input id="v-by" name="by" value="Claude" autocomplete="off"></div>
    ${kindsFieldHTML([])}
    <p class="hint" id="v-kfrom" hidden>Ticked from the reply's "Mistake kinds" line. Check them against what it says.</p>`,
  async (fd) => {
    const x = String(fd.get("x") || "").trim(); if (!x) return "Paste or write the verdict.";
    if (x.length > CRIT_MAX) return `That's too long to keep with a chapter (over ${CRIT_MAX.toLocaleString()} characters).`;
    const now = S.texts.get(tid); if (!now) return;
    const at = Date.now(), verdicts = { ...(now.verdicts || {}) }, k = pickedKinds(fd);
    verdicts[secId] = [...verdictsOf(now, secId), { id: gid(), at, by: String(fd.get("by") || "").trim(), x, ...(k.length ? { k, kAt: at } : {}) }];
    await put("texts", tid, { ...now, verdicts, updatedAt: at });
    return () => toast("Verdict kept with the chapter.");
  });
  const box = document.getElementById("v-x");
  // the reply's own "Mistake kinds:" line ticks the boxes, until you tick one yourself
  let mine = false;
  document.querySelectorAll(".vkinds input").forEach((i) => i.addEventListener("change", () => { mine = true; }));
  const fromReply = () => {
    if (mine) return;
    const ks = kindsFromReply(box.value);
    document.querySelectorAll(".vkinds input").forEach((i) => { i.checked = !!ks && ks.includes(i.value); });
    document.getElementById("v-kfrom").hidden = !(ks && ks.length);
  };
  box.addEventListener("input", fromReply);
  const pb = document.getElementById("v-paste");
  if (pb) pb.onclick = async () => { try { const v = await navigator.clipboard.readText(); if (v) { box.value = v; fromReply(); } else toast("The clipboard is empty."); } catch { toast("Couldn't read the clipboard. Paste into the box instead."); } };
}
// Change the kinds of mistake on a kept verdict; back reopens where you came from (Notes and summaries, or the Error log).
function verdictKindsSheet(tid, secId, vid, back) {
  const t = S.texts.get(tid), sec = t && (t.sections || []).find((s) => s.id === secId), c = verdictsOf(t, secId).find((v) => v.id === vid);
  if (!c) return;
  openSheet(`<h2>Kinds of mistake</h2>
    <p class="hint">${esc(c.by || "Verdict")}, ${esc(fmtDate(c.at))}, on ${esc(sec ? sec.label : "a chapter")} of ${esc(t.title)}</p>
    <div class="critbody vkx">${critiqueText(c.x)}</div>
    ${kindsFieldHTML(c.k || [])}`,
  async (fd) => {
    const now = S.texts.get(tid); if (!now) return;
    const k = pickedKinds(fd), at = Date.now();
    const list = verdictsOf(now, secId).map((v) => { if (v.id !== vid) return v; const o = { ...v, kAt: at }; if (k.length) o.k = k; else delete o.k; return o; });
    await put("texts", tid, { ...now, verdicts: { ...now.verdicts, [secId]: list }, updatedAt: at });
    return () => { toast(k.length ? "Kinds saved." : "Kinds cleared."); if (back) back(); };
  }, () => {});
}
function removeChapterVerdict(tid, secId, vid, btn) {
  arm(btn, async () => {
    const now = S.texts.get(tid); if (!now) return;
    const verdicts = { ...(now.verdicts || {}) }, left = verdictsOf(now, secId).filter((c) => c.id !== vid);
    if (left.length) verdicts[secId] = left; else delete verdicts[secId];
    const rec = { ...now, verdicts, updatedAt: Date.now() };
    if (!Object.keys(verdicts).length) delete rec.verdicts;
    await put("texts", tid, rec);
    toast("Verdict removed.");
    bookNotesPanel(tid);
  });
}
/* ---------- the Error log (Study): the kinds of mistake your kept verdicts point out, most frequent first ----------
   Read from t.verdicts on every book; nothing stored here. A verdict can name more than one kind, and counts once for each. */
function errorLog() {
  const rows = [];
  for (const [tid, t] of S.texts) for (const [sec, list] of Object.entries(t.verdicts || {})) {
    const s = (t.sections || []).find((x) => x.id === sec);
    for (const c of list) rows.push({ tid, t, sec, label: s ? s.label : "", c });
  }
  const by = new Map();
  for (const r of rows) for (const id of r.c.k || []) { if (!by.has(id)) by.set(id, []); by.get(id).push(r); }
  const last = (rs) => Math.max(...rs.map((r) => r.c.at));
  const kinds = [...by.entries()].filter(([id]) => id !== NO_MISTAKE).sort((a, b) => b[1].length - a[1].length || last(b[1]) - last(a[1]));
  return { rows, kinds, last, none: by.get(NO_MISTAKE) || [], untagged: rows.filter((r) => !(r.c.k || []).length) };
}
function errorLogSub() {
  const L = errorLog(), n = L.rows.length;
  if (!n) return "Tag Claude's verdicts by the kind of mistake they point out, and your most frequent kinds show here";
  if (!L.kinds.length) return `${n} ${n === 1 ? "verdict" : "verdicts"} kept, ${L.untagged.length ? `${L.untagged.length} not tagged yet` : "no mistakes named"}`;
  return `Most frequent: ${L.kinds.slice(0, 2).map(([id, rs]) => `${kindName(id)} (${rs.length})`).join(", ")}${L.untagged.length ? `; ${L.untagged.length} not tagged yet` : ""}`;
}
function errorLogPanel() {
  const L = errorLog(), n = L.rows.length;
  const first = (x) => { const l = String(x).split("\n").map((y) => y.replace(/^[\s>#*_-]+/, "").trim()).find(Boolean) || ""; return l.length > 110 ? l.slice(0, 109) + "…" : l; };
  const row = (r, tag) => `<button class="brow" ${tag ? `data-vktag="${esc(r.c.id)}" data-sec="${esc(r.sec)}" data-tid="${esc(r.tid)}"` : `data-elbook="${esc(r.tid)}"`}><span>${esc(first(r.c.x))}</span><small>${esc([r.label, r.t.title, fmtDate(r.c.at)].filter(Boolean).join(", "))}</small></button>`;
  const newest = (rs) => [...rs].sort((a, b) => b.c.at - a.c.at);
  const kind = ([id, rs]) => { const m = MISTAKE_KINDS.find((x) => x.id === id); return `<details class="elkind" data-kind="${esc(id)}"><summary><b>${esc(kindName(id))}</b><span class="cnt">${rs.length}</span><small>${esc(m ? m.h : "No longer on the list")}. Last named ${esc(fmtDate(L.last(rs)))}.</small></summary>${newest(rs).map((r) => row(r)).join("")}</details>`; };
  openPanel(`<h2>Error log</h2>
    <p class="hint">${n ? `The kinds of mistake named in the ${n} ${n === 1 ? "verdict" : "verdicts"} you kept, most frequent first. A verdict can name more than one. Tap one to open its book's notes.` : "Nothing yet. After Copy for Claude, keep Claude's reply with Keep Claude's verdict and tick the kinds of mistake it points out."}</p>
    <div class="brief ellog">${L.kinds.length ? `<div class="elkinds">${L.kinds.map(kind).join("")}</div>` : ""}
    ${L.none.length ? `<p class="hint">${L.none.length} ${L.none.length === 1 ? "verdict named" : "verdicts named"} no mistake.</p>` : ""}
    ${L.untagged.length ? `<div class="blab">Not tagged yet</div>${newest(L.untagged).map((r) => row(r, true)).join("")}` : ""}</div>`,
  (b) => {
    if (b.dataset.vktag) return verdictKindsSheet(b.dataset.tid, b.dataset.sec, b.dataset.vktag, errorLogPanel);
    if (b.dataset.elbook) return bookNotesPanel(b.dataset.elbook);
  });
}
function briefHTML(id, t) {
  const pos = Number.isInteger(t.pos) && t.pos > 0 ? t.pos : null;
  const mine = notesFor(id), when = (n) => Math.max(n.updatedAt || 0, n.createdAt || 0);
  const open = mine.filter(([, n]) => OPENABLE.has(n.kind) && !n.resolved), shown = new Set(open.slice(0, 3).map(([nid]) => nid));
  const recent = mine.filter(([nid]) => !shown.has(nid)).sort((a, b) => when(b[1]) - when(a[1])).slice(0, 3);
  if (pos === null && !mine.length && !t.next) return "";
  let where = null;
  if (pos !== null && t.hasContent) {
    const B = S.content.get(id);
    if (B) where = placeIn(B, t, pos);
    else if (!BRIEF_LOADING.has(id)) { BRIEF_LOADING.add(id); loadContent(id).then((x) => { if (x && S.screen === "text" && S.textId === id) render(); }).catch(() => {}); }
  }
  const row = ([nid, n]) => `<button class="brow"${Number.isInteger(n.at) && t.hasContent ? ` data-goto-note="${n.at}" data-tid="${esc(id)}"` : ` data-editnote="${esc(nid)}"`}><span>${esc(OPENABLE.has(n.kind) && n.gloss ? noteSnippet({ gloss: n.gloss }, 110) : noteSnippet(n, 110))}</span><small>${esc([KINDS[n.kind] || "", loc(n.page)].filter(Boolean).join(", "))}</small></button>`;
  const summary = where && where.sum ? (t.summaries || {})[where.sum] : "", vs = summary ? verdictsOf(t, where.sum) : [];
  return `<section class="group"><div class="label">Where you left off</div><div class="paperpanel brief">
    ${pos !== null ? `<p class="bwhere">${where ? `${esc(where.page ? loc(where.page) : `${progressOf(t)}% through`)}${where.label ? ` <span>in ${esc(where.label)}</span>` : ""}` : `${progressOf(t)}% through`}${t.readAt ? ` <span>· ${esc(fmtDate(t.readAt))}</span>` : ""}</p>` : ""}
    ${t.next ? `<div class="bnext"><div class="blab">Next time</div><p class="bsum">${esc(t.next)}</p><button class="linkbtn" id="editnext">Change or clear it</button></div>` : ""}
    ${summary ? `<div><div class="blab">${where.sum === where.sec ? "Your summary of this chapter" : `Your summary of ${esc(where.sumLabel)}`}</div><p class="bsum" id="bsum">${esc(summary)}</p>
      ${vs.length ? `<div class="blab">Verdict on it</div>${chapterVerdictHTML(vs[vs.length - 1], true)}${vs.length > 1 ? `<div class="bmore">${vs.length - 1} earlier in Notes and summaries</div>` : ""}` : ""}
      <button class="linkbtn" data-copyclaude="${esc(where.sum)}" data-tid="${esc(id)}">Copy for Claude</button>
      <button class="linkbtn" data-addverdict="${esc(where.sum)}" data-tid="${esc(id)}">${vs.length ? "Keep a new verdict" : "Keep Claude's verdict"}</button></div>` : ""}
    ${open.length ? `<div><div class="blab">Open questions in this book</div>${open.slice(0, 3).map(row).join("")}${open.length > 3 ? `<div class="bmore">and ${open.length - 3} more</div>` : ""}</div>` : ""}
    ${recent.length ? `<div><div class="blab">Your latest notes</div>${recent.map(row).join("")}</div>` : ""}
    ${(() => { const at = where && stepAt(id, S.content.get(id), pos); return at ? `<div><div class="blab">Questions to read these chapters with</div>${readQsHTML(at.P, at.k, true, true)}<div class="bmore">From the reading path “${esc(at.P.n)}”</div></div>` : ""; })()}
    ${t.next ? "" : `<div class="bnext"><button class="linkbtn" id="editnext">Leave yourself a line for next time</button></div>`}
  </div></section>`;
}

/* ---------- Notes and summaries: everything you've written on a book, chapter by chapter, in one place ---------- */
// From the book's page (#booknotes). Each section with a summary or notes, in the book's order: the summary in full (tap to edit, or
// write one where there are notes but no summary), then its notes, an Argument note set out as premises and conclusion. Notes outside
// any section come last; a section's verdicts follow its notes, the newest open. Nothing stored here.
function bookNotesPanel(id) {
  const t = S.texts.get(id); if (!t) return;
  const sums = t.summaries || {}, notes = sortNotes(notesFor(id), t), bySec = new Map();
  notes.forEach(([nid, n]) => { const k = (t.sections || []).some((s) => s.id === n.sectionId) ? n.sectionId : ""; if (!bySec.has(k)) bySec.set(k, []); bySec.get(k).push([nid, n]); });
  const noteRow = ([nid, n]) => {
    const arg = n.kind === "argument" && (n.premises || []).length;
    return `<button class="brow" data-editnote="${esc(nid)}">${arg ? `<span class="nsarg"><ol class="arg">${n.premises.map((x) => `<li>${esc(x)}</li>`).join("")}</ol><span class="argc">∴ ${esc(n.conclusion || "")}</span></span>` : `<span>${esc(noteSnippet(n, 160))}</span>`}<small>${esc([KINDS[n.kind] || "", loc(n.page)].filter(Boolean).join(", "))}</small></button>`;
  };
  const groups = (t.sections || []).filter((s) => String(sums[s.id] || "").trim() || bySec.has(s.id) || verdictsOf(t, s.id).length).map((s) => `<section class="nsec">
      <h3>${esc(s.label)}</h3>
      ${String(sums[s.id] || "").trim() ? `<div class="blab">Your summary</div><p class="bsum">${esc(sums[s.id])}</p><button class="linkbtn" data-editsum="${esc(s.id)}">Edit summary</button>`
        : `<button class="linkbtn" data-editsum="${esc(s.id)}">Write a summary of this section</button>`}
      ${bySec.has(s.id) ? `<div class="blab">Notes</div>${bySec.get(s.id).map(noteRow).join("")}` : ""}
      ${(() => { const vs = verdictsOf(t, s.id); return vs.length ? `<div class="blab">${vs.length === 1 ? "Verdict" : "Verdicts, oldest first"}</div><div class="crits">${vs.map((c, k) => chapterVerdictHTML(c, k === vs.length - 1, s.id)).join("")}</div>` : ""; })()}
      <button class="linkbtn" data-copyclaude="${esc(s.id)}">Copy for Claude</button>
      <button class="linkbtn" data-addverdict="${esc(s.id)}">Keep Claude's verdict</button>
    </section>`);
  if (bySec.has("")) groups.push(`<section class="nsec"><h3>${(t.sections || []).length ? "Not in a section" : "Notes"}</h3>${bySec.get("").map(noteRow).join("")}</section>`);
  const nSum = Object.values(sums).filter((x) => String(x).trim()).length;
  openPanel(`<h2>Notes and summaries</h2>
    <p class="hint">${esc(t.title)}: ${nSum} ${nSum === 1 ? "summary" : "summaries"}, ${notes.length} ${notes.length === 1 ? "note" : "notes"}, in the book's order. Tap one to open it.</p>
    ${groups.length ? `<div class="brief nsall">${groups.join("")}</div>` : `<p class="empty">Nothing written on this book yet. Summaries come from the end of each chapter as you read, and notes from Add note or a passage you select.</p>`}`,
  (b) => {
    if (b.dataset.editsum) return summarySheet(id, b.dataset.editsum);
    if (b.dataset.editnote) return noteSheet(b.dataset.editnote);
    if (b.dataset.copyclaude) return copyForClaude(id, [b.dataset.copyclaude]);
    if (b.dataset.addverdict) return chapterVerdictSheet(id, b.dataset.addverdict);
    if (b.dataset.verdictdel) return removeChapterVerdict(id, b.dataset.sec, b.dataset.verdictdel, b);
    if (b.dataset.verdictkinds) return verdictKindsSheet(id, b.dataset.sec, b.dataset.verdictkinds, () => bookNotesPanel(id));
  });
}

/* ---------- tags and open questions ---------- */
// Notes grouped by text (texts in title order), each group in reading order.
function byText(list) {
  const m = new Map();
  list.forEach((e) => { const k = e[1].textId; if (!m.has(k)) m.set(k, []); m.get(k).push(e); });
  return [...m].map(([tid, notes]) => [tid, sortNotes(notes, S.texts.get(tid))])
    .sort(([a], [b]) => ((S.texts.get(a) || {}).title || "").localeCompare((S.texts.get(b) || {}).title || ""));
}
function groupsHTML(list) {
  return byText(list).map(([tid, notes]) => {
    const t = S.texts.get(tid);
    return `<section class="group"><div class="label">${t ? `<button class="src grouptitle" data-open="${esc(tid)}">${esc(t.title)}</button>` : "Unknown text"}<span class="cnt">${notes.length}</span></div>
      <div class="noteslist">${notes.map(([id, n]) => noteHTML(id, n, t, false)).join("")}</div></section>`;
  }).join("");
}
const taggedWith = (tg) => [...S.notes.entries()].filter(([, n]) => tagsOf(n).includes(tg));
function tagView() {
  const head = `${banner()}`;
  if (!S.tag) {
    const tags = allTags();
    return `${head}<header class="gl-head"><div><h1>Tags</h1><div class="sub">${tags.length} tag${tags.length === 1 ? "" : "s"} in your notes</div></div></header>
      ${tags.length ? `<div class="chips">${tags.map(([tg, c]) => `<button class="chip tagchip" data-tag="${esc(tg)}">#${esc(tg)}<span class="cnt">${c}</span></button>`).join("")}</div>` : `<p class="empty">No tags yet. Write #something in a note to start one.</p>`}`;
  }
  const list = taggedWith(S.tag), texts = new Set(list.map(([, n]) => n.textId)).size;
  const near = new Map();
  list.forEach(([, n]) => tagsOf(n).forEach((x) => { if (x !== S.tag) near.set(x, (near.get(x) || 0) + 1); }));
  const nearList = [...near].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 8);
  return `${head}
    <header class="gl-head"><div><h1>#${esc(S.tag)}</h1><div class="sub">${list.length} note${list.length === 1 ? "" : "s"}${texts > 1 ? ` across ${texts} texts` : ""}</div></div>${list.length ? `<button class="btn" id="exporttag">Export</button>` : ""}</header>
    ${nearList.length ? `<div class="group"><div class="label">Often tagged with it</div><div class="chips">${nearList.map(([tg, c]) => `<button class="chip tagchip" data-tag="${esc(tg)}">#${esc(tg)}<span class="cnt">${c}</span></button>`).join("")}</div></div>` : ""}
    ${groupsHTML(list) || `<p class="empty">No notes carry #${esc(S.tag)} any more.</p>`}`;
}
const questionNotes = () => [...S.notes.entries()].filter(([, n]) => OPENABLE.has(n.kind));
function questionsView() {
  const all = questionNotes(), open = all.filter(([, n]) => !n.resolved), done = all.filter(([, n]) => n.resolved);
  return `${banner()}
    <header class="gl-head"><div><h1>Open questions</h1><div class="sub">${open.length} open, ${done.length} resolved</div></div>${open.length ? `<button class="btn" id="exportquestions">Export</button>` : ""}</header>
    <p class="hint">Every note of the kind Question or Objection stays here until you mark it resolved. Edit the note to record the answer you found.</p>
    ${dqKeptHTML()}
    ${groupsHTML(open) || `<p class="empty"><b>Nothing open.</b> ${all.length ? "Every question and objection is resolved." : "Save a note as a Question or an Objection and it will wait here."}</p>`}
    ${done.length ? `<details class="resolvedlist"><summary class="label">Resolved<span class="cnt">${done.length}</span></summary>${groupsHTML(done)}</details>` : ""}`;
}
function writingHTML() {
  const qs = questionNotes(), open = qs.filter(([, n]) => !n.resolved).length, tags = allTags();
  const loaded = [...S.texts.values()].some((t) => t.hasContent);
  const link = (id, name, n) => `<button class="linkbtn wlink" id="${id}">${name}${n != null ? ` <span class="cnt">${n}</span>` : ""}</button>`;
  return `<section class="home-sec writing"><h2>Your writing</h2><div class="wlinks">
    ${link("opendrafts", "Drafts", S.drafts.size)}${link("opencompares", "Comparisons", S.compares.size)}${link("openquestions", "Open questions", open)}
    ${loaded ? link("searchall", "Search inside all books") + link("checktexts", "Check the texts") : ""}</div>
    ${tags.length ? `<div class="label">Tags</div><div class="chips">${tags.slice(0, 8).map(([tg, c]) => `<button class="chip tagchip" data-tag="${esc(tg)}">#${esc(tg)}<span class="cnt">${c}</span></button>`).join("")}${tags.length > 8 ? `<button class="chip" data-tag="">All ${tags.length} tags</button>` : ""}</div>` : ""}
  </section>`;
}

/* ---------- jumping to a note ---------- */
function jumpToNote(id) {
  const n = S.notes.get(id); if (!n) return toast("That note was deleted.");
  go({ screen: "text", textId: n.textId, note: id });
}
