// Marginalia: checking a book's text: the defects a conversion leaves (page headers inside the text, words broken at a line or page
// end, paragraphs cut by a page break, note numbers with no note, gaps in the printed pages, OCR debris, chapters not found), each
// with where it is, and the safe ones fixed with a tap. Used by the Add text sheet (before saving), a book's More menu, and the
// library-wide Check the texts screen. One of the app's scripts, loaded in order by index.html (see CLAUDE.md).

const CHECK_KINDS = {
  heads: { name: "Page headers in the text", why: "A running head or page number from the printed page, left among the words." },
  inhead: { name: "Page headers inside paragraphs", why: "The same capitalised line repeated inside paragraphs, usually a running head the conversion kept." },
  splitpara: { name: "Paragraphs cut by a page break", why: "A paragraph that carries on across a printed page but starts again as a new paragraph." },
  brokenword: { name: "Words broken in two", why: "A word split by the line-end hyphen of the printed page (“knowl- edge”)." },
  orphans: { name: "Note numbers with no note", why: "A note number in the text whose note isn't anywhere in the book." },
  pagegaps: { name: "Gaps in the printed pages", why: "Printed page numbers that skip or go backwards. Blank and picture pages skip legitimately." },
  debris: { name: "Unreadable characters", why: "Characters a scan's text recognition leaves behind (�, ¬, a stray |) or words marked [illegible]." },
  nochapters: { name: "No chapters found", why: "The contents list is empty, so the book can't be moved through by chapter." },
};
const FIXABLE = new Set(["heads", "splitpara", "brokenword"]);
const textBlock = (b) => b && (b.k === "p" || b.k === "c" || b.k === "q") && b.st !== "hide";
const ENDS_SENTENCE = /[.!?:;"”’)\]…—–*]\s*$/u;
const NOT_JOINED = /^(and|or|nor|to|but|vs)\b/i; // "pre- and post-war": a real hyphen before a joining word
const headKey = (s) => fold(plain(s)).replace(/[\d\s.,:;·•—–-]+/g, " ").trim();

// The checks on a list of blocks. info: { title, author, sections }. Returns [{ kind, at: [block indices], n }].
function checkBlocks(B, info = {}) {
  const out = new Map(), add = (kind, k, n = 1) => { const r = out.get(kind) || { kind, at: [], n: 0 }; if (r.at.length < 200 && k != null && !r.at.includes(k)) r.at.push(k); r.n += n; out.set(kind, r); };
  const nearPage = (k) => [k - 1, k - 2, k + 1, k + 2].some((j) => B[j] && B[j].k === "pg");
  // whole blocks repeated near page breaks: running heads (the book's title, author or a chapter title, or any short line seen often)
  const named = new Set([info.title, info.author, ...(info.sections || []).map((s) => s.label)].map(headKey).filter((x) => x.length >= 3));
  const seen = new Map(), heads = new Set();
  B.forEach((b, k) => { if (!textBlock(b) && !(b.k === "front" && b.st !== "hide")) return; const x = plain(b.x); if (x.length > 80) return; const key = headKey(x); if (!key) return; (seen.get(key) || seen.set(key, []).get(key)).push(k); });
  for (const [key, ks] of seen) {
    const near = ks.filter(nearPage).length;
    if ((ks.length >= 4 && near * 2 >= ks.length) || (named.has(key) && ks.length >= 3 && near * 2 >= ks.length) || (/^\d*$/.test(key.replace(/\s/g, "")) && ks.length >= 3))
      for (const k of ks) if (B[k].k !== "front" || nearPage(k)) { add("heads", k); heads.add(k); }
  }
  // a capitalised line repeated inside paragraphs
  const caps = new Map();
  B.forEach((b, k) => { if (!textBlock(b) || heads.has(k)) return; for (const m of plain(b.x).matchAll(/(?:^|[\s(])([\p{Lu}\d][\p{Lu}\d +&:’',.-]{5,58}[\p{Lu}\d])(?=$|[\s),.;:])/gu)) { const key = m[1].replace(/\s+/g, " "); if (!/\p{Lu}{3}/u.test(key) || !/\s/.test(key)) continue; (caps.get(key) || caps.set(key, []).get(key)).push(k); } });
  for (const [, ks] of caps) if (ks.length >= 4) for (const k of ks) add("inhead", k);
  // words broken at a line end, inside a paragraph
  B.forEach((b, k) => { if (!textBlock(b)) return; for (const m of plain(b.x).matchAll(/(\p{L}{2,})- (\p{Ll}{2,})/gu)) if (!NOT_JOINED.test(m[2])) add("brokenword", k); });
  // across a printed page: a paragraph that starts again in lowercase, or a word broken over the page
  B.forEach((b, k) => {
    if (b.k !== "pg") return;
    const pass = (q) => heads.has(q) || (!textBlock(B[q]) && (B[q].k === "pg" || B[q].k === "fn" || B[q].st === "hide"));
    let i = k - 1; while (i >= 0 && pass(i)) i--;
    let j = k + 1; while (j < B.length && pass(j)) j++;
    const a = B[i], c = B[j]; if (!textBlock(a) || !textBlock(c) || c.k !== "p" || a.k === "q") return;
    const ax = plain(a.x).trimEnd(), cx = plain(c.x).trimStart();
    if (/\p{L}-$/u.test(ax) && /^\p{Ll}/u.test(cx)) add("brokenword", j);
    else if (/^\p{Ll}/u.test(cx) && !ENDS_SENTENCE.test(ax)) add("splitpara", j);
  });
  // note numbers with no note anywhere in the book
  const notes = new Set();
  B.forEach((b) => { if (b.k === "pg" || b.k === "h") return; const m = NOTE_START.exec(plain(b.x)); if (m) notes.add(m[1] ? +m[1] : supNum(m[2])); });
  B.forEach((b, k) => { if (!textBlock(b) && b.k !== "h") return; const x = plain(b.x).replace(NOTE_START, ""); for (const m of x.matchAll(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g)) if (!notes.has(supNum(m[0]))) add("orphans", k); });
  // printed pages that skip or go back (numbers only; roman front matter is left alone)
  let last = null, lastK = null;
  B.forEach((b, k) => { if (b.k !== "pg" || !/^\d+$/.test(b.x || "")) return; const n = +b.x; if (last !== null && (n > last + 1 || n <= last)) add("pagegaps", lastK, n > last + 1 ? n - last - 1 : 1); last = n; lastK = k; });
  // debris from text recognition
  B.forEach((b, k) => { if (b.k === "pg") return; const x = plain(b.x); const n = (x.match(/[�¬]|\S\|\S|(?:^|\s)\|(?:\s|$)|\[illegible\]/g) || []).length; if (n) add("debris", k, n); });
  if (B.some((b) => b.k !== "pg") && !B.some((b) => b.s)) add("nochapters", null);
  return Object.keys(CHECK_KINDS).filter((kind) => out.has(kind)).map((kind) => out.get(kind));
}
const checkTotal = (found) => found.reduce((s, r) => s + (r.kind === "nochapters" ? 1 : r.n), 0);
function checkSummary(found) {
  if (!found.length) return "The checks found nothing to fix.";
  return found.map((r) => `${CHECK_KINDS[r.kind].name.toLowerCase()}${r.kind === "nochapters" ? "" : ` (${r.n})`}`).join("; ").replace(/^./, (c) => c.toUpperCase()) + ".";
}

/* ---------- fixing ---------- */
// The blocks a note or a linked term sits on: their words never move, so the note stays on its passage.
function anchoredBlocks(tid) {
  const out = new Set(), put = (a, b) => { for (let k = a; k <= b; k++) out.add(k); };
  for (const n of S.notes.values()) { if (n.textId !== tid || !Number.isInteger(n.at)) continue; const A = n.anchor; put(n.at, A && Number.isInteger(A.b) && A.b >= n.at ? A.b : n.at); }
  for (const m of S.texts.get(tid)?.termMarks || []) if (Number.isInteger(m.at)) put(m.at, m.anchor && Number.isInteger(m.anchor.b) ? m.anchor.b : m.at);
  return out;
}
// The fixed blocks for one kind of defect: [next blocks, how many fixed, how many left alone because a note is on them]. No block is
// added or removed, so every block keeps its place: page headers are hidden (Contents → Show hidden lines brings them back), a
// paragraph cut by a page carries on, and a broken word is joined.
function fixBlocks(B, kind, at, keep, heads = new Set()) {
  const next = B.slice(); let n = 0, kept = 0;
  const set = (k, fn) => { next[k] = { ...next[k] }; fn(next[k]); };
  for (const k of at) {
    const b = next[k]; if (!b) continue;
    if (kind === "heads") { if (b.st === "hide") continue; set(k, (c) => { c.st = "hide"; }); n++; continue; }
    if (kind === "splitpara") { if (b.k !== "p") continue; set(k, (c) => { c.k = "c"; }); n++; continue; }
    if (kind !== "brokenword") continue;
    let fixed = false; // (the across-page join, then any broken words inside the block)
    // a word broken over the page: the second part moves back to the first, and the paragraph carries on
    if (b.k === "p" && /^\p{Ll}/u.test(plain(b.x))) {
      let i = k - 1; while (i >= 0 && (heads.has(i) || !textBlock(next[i]))) i--;
      if (i >= 0 && /\p{L}-\s*$/u.test(next[i].x) && /^\p{Ll}+/u.test(b.x)) {
        if (keep.has(i) || keep.has(k)) { kept++; continue; }
        const part = b.x.match(/^\p{Ll}+[,.;:!?’”)]*/u)[0];
        set(i, (c) => { c.x = c.x.replace(/-\s*$/u, "") + part; });
        set(k, (c) => { c.x = c.x.slice(part.length).trimStart(); c.k = "c"; });
        n++; fixed = true;
      }
    }
    const bx = next[k].x;
    if (!/(\p{L}{2,})- (\p{Ll}{2,})/u.test(bx)) continue;
    if (keep.has(k)) { if (!fixed) kept++; continue; }
    let c0 = 0;
    const x = bx.replace(/(\p{L}{2,})- (\p{Ll}{2,})/gu, (m, a, z) => (NOT_JOINED.test(z) ? m : (c0++, a + z)));
    if (c0) { set(k, (c) => { c.x = x; }); n += c0; }
  }
  return [next, n, kept];
}
// Save a book's fixed blocks; the reader redraws if the book is open. Returns the blocks before, for Undo.
async function saveCheckedBlocks(tid, next) {
  const before = await loadContent(tid);
  if (idb) await idbDo("content", (s) => s.put(next, tid));
  S.content.set(tid, next); CHECK_CACHE.delete(tid);
  if (R.tid === tid && R.blocks) { const spot = currentSpot(); R.blocks = next; Object.assign(R, sectionIndex(next)); R.chunks = chunkStarts(next); R.pagedSpot = null; renderBook(spot.i); requestAnimationFrame(() => { if (R.tid === tid) goToSpot(spot); }); }
  return before;
}
async function applyCheckFix(tid, kind) {
  const t = S.texts.get(tid), B = await loadContent(tid); if (!t || !B) throw new UErr("This book's text isn't on this device.");
  const all = checkBlocks(B, { title: t.title, author: t.author, sections: t.sections }), found = all.find((r) => r.kind === kind);
  if (!found) return toast("Nothing left to fix there.");
  const heads = new Set((all.find((r) => r.kind === "heads") || { at: [] }).at);
  const [next, n, kept] = fixBlocks(B, kind, found.at, anchoredBlocks(tid), heads);
  if (!n) return toast(kept ? `Left as they are: your notes are on ${kept === 1 ? "that passage" : "those passages"}.` : "Nothing the app can fix safely there.");
  const before = await saveCheckedBlocks(tid, next);
  render();
  toast(`${n} fixed${kept ? `; ${kept} left alone, where your notes are` : ""}.`, { label: "Undo", run: async () => { try { await saveCheckedBlocks(tid, before); render(); toast("Undone."); } catch (e) { toast(failMsg(e)); } } });
}

/* ---------- the screens ---------- */
const CHECK_CACHE = new Map(); // tid → { sig, found }: worked out again when the book changes
const checkSig = (t) => `${t.updatedAt || 0}:${(t.sections || []).length}`;
const checkFresh = (tid) => { const t = S.texts.get(tid), c = CHECK_CACHE.get(tid); return !!(t && c && c.sig === checkSig(t)); };
async function checkBook(tid) {
  const t = S.texts.get(tid); if (!t || !t.hasContent) return null;
  if (checkFresh(tid)) return CHECK_CACHE.get(tid).found;
  const B = await loadContent(tid); if (!B) return null;
  const found = checkBlocks(B, { title: t.title, author: t.author, sections: t.sections });
  CHECK_CACHE.set(tid, { sig: checkSig(t), found });
  return found;
}
const snippet = (b) => { const x = plain(b?.x || "").replace(/\s+/g, " ").trim(); return x.length > 110 ? x.slice(0, 109) + "…" : x || "(an empty line)"; };
// One book: each kind of defect, what it is, where (up to five places, each opening the reader there), and Fix where it's safe.
function checkView() {
  const tid = S.checkTid, t = S.texts.get(tid);
  if (!t) return `<p class="empty">This book is no longer in the library.</p>`;
  const B = S.content.get(tid);
  if (!B || !checkFresh(tid)) { loadContent(tid).then(() => checkBook(tid)).then((f) => { if (f && S.content.get(tid) && S.screen === "check" && S.checkTid === tid) render(); }).catch(() => {}); return `<header class="gl-head"><div><h1>Check the text</h1><div class="sub">${esc(t.title)}</div></div></header><p class="hint">Checking…</p>`; }
  const found = CHECK_CACHE.get(tid).found, notes = [...S.notes.values()].some((n) => n.textId === tid);
  return `<header class="gl-head"><div><h1>Check the text</h1><div class="sub">${esc(t.title)}${t.author ? " · " + esc(t.author) : ""}</div></div></header>
    <p class="hint">${found.length ? "What the checks found. Tap a passage to see it in the book." : "The checks found nothing to fix."} The checks look for the marks a conversion leaves; a misread word that is still a word needs your eye.${notes ? " Fixes leave alone any passage your notes are on." : ""}</p>
    ${found.map((r) => `<section class="checkgroup"><h2>${esc(CHECK_KINDS[r.kind].name)}${r.kind === "nochapters" ? "" : ` <span class="cnt">${r.n}</span>`}</h2><p class="hint">${esc(CHECK_KINDS[r.kind].why)}${r.kind === "nochapters" ? " Mark chapter titles in the reader (select one, then Edit), or list them under Edit details." : ""}</p>
      ${r.at.slice(0, 5).map((k) => `<button class="refrow" data-checkgo="${k}"><span class="rr-n">${esc(snippet(B[k]))}</span><span class="rr-t">${esc(pageAt(B, k))}</span></button>`).join("")}
      ${FIXABLE.has(r.kind) ? `<button class="btn primary" data-checkfix="${r.kind}">${r.kind === "heads" ? `Hide ${r.at.length === 1 ? "it" : `these ${r.at.length}`}` : r.kind === "splitpara" ? `Join ${r.at.length === 1 ? "it" : `these ${r.at.length}`}` : "Join the broken words"}</button>` : ""}</section>`).join("")}`;
}
function pageAt(B, k) { for (let i = k; i >= 0; i--) if (B[i].k === "pg" && B[i].x) return "p. " + B[i].x; return ""; }
// Every book with its text on this device, the most defects first.
function checksView() {
  const books = [...S.texts.entries()].filter(([, t]) => t.hasContent);
  const done = books.filter(([id]) => checkFresh(id));
  if (done.length < books.length && !CHECKING) runChecks(books.map(([id]) => id));
  const rows = done.map(([id, t]) => [id, t, CHECK_CACHE.get(id).found]).sort((a, b) => checkTotal(b[2]) - checkTotal(a[2]) || a[1].title.localeCompare(b[1].title));
  return `<header class="gl-head"><div><h1>Check the texts</h1><div class="sub">${done.length < books.length ? `Checking ${done.length + 1} of ${books.length}…` : `${books.length} book${books.length === 1 ? "" : "s"}`}</div></div></header>
    <p class="hint">Each book with its text on this device, checked for the marks a conversion leaves: page headers in the text, broken words and paragraphs, missing notes, gaps in the pages. The most to fix comes first.</p>
    <div class="gl-list">${rows.map(([id, t, f]) => `<button class="thinkrow" data-checkbook="${esc(id)}"><b>${esc(t.title)}</b><span class="ty">${f.length ? `${checkTotal(f)} to look at` : "Nothing found"}</span><span class="td">${esc(f.length ? checkSummary(f) : t.author || "")}</span></button>`).join("")}</div>`;
}
let CHECKING = false;
// One book at a time, letting the screen draw between them (a long book takes a moment to load).
async function runChecks(ids) {
  CHECKING = true;
  try {
    for (const id of ids) {
      if (S.screen !== "checks") break;
      try { await checkBook(id); } catch {}
      if (id !== R.tid && id !== S.textId) S.content.delete(id); // a book loaded only to be checked isn't kept in memory
      if (S.screen === "checks") render();
      await new Promise((r) => setTimeout(r, 0));
    }
  } finally { CHECKING = false; }
}
