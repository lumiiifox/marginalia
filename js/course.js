// Chronological course. Completed work travels in the ordinary Mastery and Drafts backup.
const COURSE_PERIODS = ["Foundations", "Ancient", "Medieval", "Renaissance", "Early modern", "19th century", "20th century and contemporary"];
const courseRoute = () => NAV.stack[NAV.stack.length - 1];
const courseKey = (m, item) => "course:" + m.id + ":" + item;
const courseHas = (m, item) => S.mastery.has(courseKey(m, item));
const coursePassed = m => courseHas(m, "pass");
const courseNext = () => COURSE.find(m => !coursePassed(m));
// open: every module up to the first one not yet passed, and any module already passed (so a module added earlier in the
// course never locks one you have passed)
const courseAvailable = m => coursePassed(m) || COURSE.indexOf(m) <= (courseNext() ? COURSE.indexOf(courseNext()) : COURSE.length);
const ancientModules = () => COURSE.filter(m => m.period === "Ancient");
const assignmentID = "course-writing-ancient";
const assignmentPrompt = "Choose one Ancient argument. Reconstruct it in 300–500 words. Identify the passage, state the conclusion and give the premises in your own words. Mark one assumption you supply. Present a serious objection and a reply that the author could defend.";
const assignmentRubric = "Assess textual accuracy, the link between premises and conclusion, the force of the objection, and the reply. Give 0–2 points for each, cite a sentence from the submission for each judgment, and suggest one specific revision. Flag any source you could not verify.";
let courseFilter = "";
const COURSE_ATTEMPTS = new Map();
/* A test is ten questions, each [module id, index in its COURSE_BANK]: eight from this module, one per concept, and two review
   questions from earlier modules already passed (the first module, with none before it, asks ten of its own). An attempt kept from before
   review questions held bare indices into this module's bank; those still load. One whose option orders no longer fit its
   questions (an option was added since) is dropped, so the test starts afresh. */
const testItem = ([id, i]) => COURSE_BANK[id]?.[i];
function courseAttempt(m) {
  if (!COURSE_ATTEMPTS.has(m.id)) {
    try {
      const a = JSON.parse(localStorage.getItem("mg-course-v1:" + m.id));
      if (a && Array.isArray(a.order)) a.order = a.order.map(x => Number.isInteger(x) ? [m.id, x] : x);
      const ok = a && a.order.length === 10 && new Set(a.order.map(String)).size === 10 && a.order.every(x => Array.isArray(x) && Number.isInteger(x[1]) && testItem(x))
        && Array.isArray(a.answers) && a.answers.length <= 10 && a.choices?.length === 10
        && a.choices.every((c, k) => Array.isArray(c) && c.length === testItem(a.order[k]).options.length && new Set(c).size === c.length);
      if (ok) COURSE_ATTEMPTS.set(m.id, a);
    } catch {}
  }
  return COURSE_ATTEMPTS.get(m.id);
}
function storeAttempt(m, a) {
  COURSE_ATTEMPTS.set(m.id, a);
  try { localStorage.setItem("mg-course-v1:" + m.id, JSON.stringify(a)); } catch {}
}
function courseShuffle(xs) {
  const result = xs.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
const TEST_REVIEW = 2;
// review questions: from the modules before this one that you have passed, those never yet answered right first
function reviewPool(m) {
  const all = COURSE.slice(0, COURSE.indexOf(m)).filter(coursePassed).flatMap(x => COURSE_BANK[x.id].map((_, i) => [x.id, i]));
  const fresh = all.filter(([id, i]) => !S.mastery.has("course:" + id + ":q" + i));
  return [...courseShuffle(fresh), ...courseShuffle(all.filter(x => !fresh.includes(x)))];
}
function startCourseTest(m) {
  const bank = COURSE_BANK[m.id], previous = courseAttempt(m), review = reviewPool(m).slice(0, TEST_REVIEW);
  // Each pair in the bank tests one concept. The lesson notes ask the second of each pair (notesQs), so a first test asks the
  // first; a retake picks either question of a pair at random, so no set of questions can be learned by heart.
  const own = Array.from({length: bank.length / 2}, (_, k) => 2*k + (previous && Math.random() < 0.5 ? 1 : 0));
  const order = courseShuffle([...courseShuffle(own).slice(0, 10 - review.length).map(i => [m.id, i]), ...review]);
  storeAttempt(m, { order, choices: order.map(x => courseShuffle(testItem(x).options.map((_, n) => n))), answers: [] });
}
const courseButton = (act, title, disabled = false) => `<button class="btn" data-course-act="${act}" ${disabled ? "disabled" : ""}>${esc(title)}</button>`;
function courseCard() {
  const m = courseNext(), n = ancientModules().filter(coursePassed).length;
  return `<button class="refcard pathcard courselead" id="opencourse"><span class="rc-t">Learning</span><span class="rc-s">${m ? esc(m.period + " · " + m.title) : "Ancient period assignment"}</span><span class="rc-s">${m ? (courseHas(m,"learn") ? "Resume at the test" : "Begin the lesson") + " · " : ""}${n} of ${ancientModules().length} Ancient modules passed</span></button>`;
}
// One module in the overview: a small brass mark (a padlock, a tick or an open dot) beside its title, its state and its tags.
const COURSE_ICONS = {
  locked: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  passed: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5" stroke-width="1.6"/><path d="M7.5 12.5l3 3 6-6.5"/></svg>',
  open: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/></svg>'
};
const courseRow = (state, attr, title, status, meta = "") => `<button class="course-row mod is-${state}" ${attr} ${state === "locked" ? "disabled" : ""}><span class="cr-ic" aria-hidden="true">${COURSE_ICONS[state]}</span>${meta ? `<span class="cr-when">${meta}</span>` : ""}<strong>${esc(title)}</strong><span class="cr-st">${esc(status)}</span></button>`;
/* Where and when a module sits: its tradition as a labelled chip (each its own colour, the name always written out), its dates
   and its place. COURSE_UNITS (data/course.js) groups a period's modules into stretches of time, each with its dates. */
const REGION_KEY = { India: "in", Greece: "gr", China: "cn", Rome: "ro" };
const regionChip = r => r ? `<span class="rg rg-${REGION_KEY[r] || "x"}">${esc(r)}</span>` : "";
const courseMeta = m => [regionChip(m.region), m.era ? esc(m.era) : ""].filter(Boolean).join(" ");
const courseState = m => coursePassed(m) ? "passed" : courseAvailable(m) ? "open" : "locked";
const courseStatus = m => coursePassed(m) ? "Test passed" : courseAvailable(m) ? (courseHas(m,"learn") ? "Continue to the test" : "Begin the lesson") : "Locked";
const courseModRow = m => courseRow(courseState(m), `data-course-module="${m.id}"`, m.title, courseStatus(m), courseMeta(m));
function courseOverview() {
  const filterOptions = [...new Set(COURSE.flatMap(m => m.tags))].sort();
  const match = m => !courseFilter || m.tags.includes(courseFilter);
  const units = typeof COURSE_UNITS === "undefined" ? [] : COURSE_UNITS;
  const later = COURSE_PERIODS.filter(p => !COURSE.some(m => m.period === p));
  return `<h1>Learning</h1><p>Philosophy from its beginnings, in the order it happened. India, Greece and China appear side by side, so you meet thinkers who lived at the same time together.</p>
    <label>Follow a branch or tradition <select id="course-filter"><option value="">All modules</option>${filterOptions.map(t => `<option ${t === courseFilter ? "selected" : ""}>${esc(t)}</option>`).join("")}</select></label>
    ${COURSE_PERIODS.filter(p => !later.includes(p)).map(period => {
      const all = COURSE.filter(m => m.period === period), groups = [];
      for (const u of units.filter(u => u.period === period)) groups.push([u, all.filter(m => m.unit === u.id)]);
      const loose = all.filter(m => !units.some(u => u.id === m.unit)); if (loose.length) groups.unshift([null, loose]);
      const body = groups.map(([u, ms]) => {
        const rows = ms.filter(match).map(courseModRow).join("");
        if (!u) return rows;
        return `<div class="cunit"><h3>${esc(u.title)}</h3><p class="cu-when">${esc(u.when)} · ${ms.filter(coursePassed).length} of ${ms.length} passed</p><p class="cu-intro">${esc(u.intro)}</p>${rows || "<p>No modules here match this filter.</p>"}</div>`;
      }).join("");
      return `<section><h2>${period}</h2><p>${all.filter(coursePassed).length} of ${all.length} passed</p>${body}${period === "Ancient" ? courseRow(courseNext() && ancientModules().some(m => !coursePassed(m)) ? "locked" : "open", 'data-course-act="assignment"', "Ancient period assignment", courseNext() ? "Opens after every Ancient test is passed" : "Write the assignment") : ""}</section>`;
    }).join("")}
    ${later.length ? `<section><h2>Still to come</h2><p>${esc(later.join(" · "))}. These periods are planned once the Ancient period is finished.</p></section>` : ""}
    <section><h2>Optional research track</h2><p>After the course, develop an annotated bibliography, referee report and research paper.</p>${researchLessons.map(l => `<button class="course-row" data-lesson="${l.id}">${esc(l.title)}</button>`).join("")}</section>
    <details><summary>Previous learning portfolio</summary><p>Revisit the earlier exercises and your saved responses.</p><button class="btn" id="openlearning">Open portfolio</button></details>`;
}
function courseTools(m) {
  const terms = m.terms.map(id => GLOSSARY_BY_ID.get(id)).filter(Boolean);
  const logic = m.id === "arguments" ? '<button class="btn" data-truth="0">Truth table</button> <button class="btn" data-argquiz="valid">Validity practice</button> <button class="btn" data-argquiz="fallacy">Fallacy practice</button>' : "";
  if (!terms.length && !logic) return "";
  return `<details><summary>Glossary and practice</summary>${terms.map(t => `<button class="btn" data-term="${esc(t.id)}">${esc(t.t)}</button>`).join(" ")} ${logic}</details>`;
}
/* A lesson section is [title, ...items]. An item is a paragraph (a string) or a block: { k: "passage", x, cite, book?, sec?,
   anchor? } a primary text quoted at length (paragraphs split on blank lines), with a link to it in your books; { k: "think", q, a }
   a question to answer before reading on, with an answer to compare against; { k: "steps", t?, x: [premises], c } an argument laid
   out step by step; { k: "aside", t, x } a box of context. Targets, blanks and notes use paragraphs only (secText). */
const secText = sec => sec.slice(1).filter(x => typeof x === "string").join(" ");
// a passage's paragraphs; a dialogue line's speaker ("Socrates: …") is set apart so the turns are easy to follow
const paras = x => String(x).split(/\n\s*\n/).map(p => { const t = p.trim(), w = /^([A-Z][a-z]+): /.exec(t);
  return `<p>${w ? `<b class="lp-who">${esc(w[1])}</b> ${esc(t.slice(w[0].length))}` : esc(t)}</p>`; }).join("");
// the conclusion's label already says "So"; a conclusion written as "So …" drops its own
const soLess = c => { const t = String(c).replace(/^So,?\s+/, ""); return t === c ? c : t.charAt(0).toUpperCase() + t.slice(1); };
function lessonItem(p, target) {
  if (typeof p === "string") {
    const at = target ? p.indexOf(target) : -1;
    return "<p>" + (at < 0 ? esc(p) : esc(p.slice(0,at)) + '<mark id="course-evidence" tabindex="-1">' + esc(target) + "</mark>" + esc(p.slice(at+target.length))) + "</p>";
  }
  if (p.k === "passage") return `<figure class="lp lp-passage"><blockquote>${paras(p.x)}</blockquote><figcaption>${esc(p.cite)}${p.book ? ` <button class="linkish" data-course-act="passage" data-book="${esc(p.book)}" data-sec="${esc(p.sec)}" data-anchor="${esc(p.anchor)}">Read it in your books</button>` : ""}</figcaption></figure>`;
  if (p.k === "think") return `<div class="lp lp-think"><p class="lp-label">Stop and think</p><p class="lp-q">${esc(p.q)}</p><details><summary>Then compare your answer</summary>${paras(p.a)}</details></div>`;
  if (p.k === "steps") return `<div class="lp lp-steps"><p class="lp-label">${esc(p.t || "The argument, step by step")}</p><ol>${p.x.map(x => `<li>${esc(x)}</li>`).join("")}</ol><p class="lp-c"><span>So</span> ${esc(soLess(p.c))}</p></div>`;
  if (p.k === "aside") return `<aside class="lp lp-aside"><p class="lp-label">${esc(p.t)}</p>${paras(p.x)}</aside>`;
  return "";
}
// the module's place: tradition, dates and place, the people it is about, and the rest of its stretch of time with this module marked
function courseWhere(m) {
  const u = typeof COURSE_UNITS === "undefined" ? null : COURSE_UNITS.find(x => x.id === m.unit), mates = u ? COURSE.filter(x => x.unit === u.id) : [];
  const line = [m.period, u && u.title].filter(Boolean).map(esc).join(" · ");
  return `<p class="course-kicker">${line}</p>${m.era || m.region ? `<p class="cw-meta">${courseMeta(m)}${m.place ? ` <span class="cw-place">${esc(m.place)}</span>` : ""}</p>` : ""}
    ${m.people ? `<p class="cw-people">${m.people.map(([n, d]) => `<span><b>${esc(n)}</b> ${esc(d)}</span>`).join("")}</p>` : ""}
    ${mates.length > 1 ? `<ol class="cu-line" aria-label="${esc(u.title)}, in order of time">${mates.map(x => `<li class="${x === m ? "here" : ""}"${x === m ? ' aria-current="true"' : ""}><span class="cl-era">${esc(x.era || "")}</span> ${esc(x.short || x.title)}</li>`).join("")}</ol>` : ""}`;
}
function courseLesson(m, evidence) {
  const target = COURSE_BANK[m.id][evidence]?.target;
  const toc = m.sections.length > 2 ? `<nav class="lesson-toc" aria-label="In this lesson"><p class="lp-label">In this lesson</p><ol>${m.sections.map(([title], i) => `<li><button class="linkish" data-course-act="jump" data-sec="${i}">${esc(title)}</button></li>`).join("")}</ol></nav>` : "";
  return toc + m.sections.map(([title,...ps],i) => `<section id="ls-${i}"><p class="ls-n">${i + 1} of ${m.sections.length}</p><h2>${esc(title)}</h2>${ps.map(p => lessonItem(p, target)).join("")}<footer>Sources · ${m.refs[i].map(([name,url]) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)}</a>`).join(" · ")}</footer></section>`).join("") + courseTools(m) + courseButton("notes", notesDraft(m) ? "Continue your lesson notes" : "Write lesson notes");
}
// a passage of a primary text, opened in the reader: the book (bundled), its section and the paragraph holding anchor
async function openCoursePassage(book, sec, anchor) {
  if (!S.texts.has(book) && !await putClassic(book,Date.now(),!book.startsWith("course-"))) return toast("The passage could not be downloaded. Try again when connected.");
  const find = async () => { const blocks = await loadContent(book), range = blocks && stepRange(blocks,[book+"-s"+sec]);
    return range ? blocks.findIndex((b,i) => i>=range[0] && i<range[1] && plain(b.x).includes(anchor)) : -1; };
  let at = await find();
  // a course book (the app's own short excerpts) added before its lessons grew: bring in the current one and look again
  if (at < 0 && book.startsWith("course-") && await refreshCourseBook(book)) at = await find();
  if (at < 0) return toast("This edition does not contain the marked paragraph.");
  return go({screen:"reader",textId:book,at,flash:true});
}
async function refreshCourseBook(id) {
  if (!String(id).startsWith("course-")) return false; // only the app's own lesson excerpts, never a book from the owner's library
  try {
    const r = await fetch(`data/books/${id}.json`); if (!r.ok) return false;
    const book = await r.json(), old = S.texts.get(id);
    if (!old || !VALID.texts(book.text) || !VALID.content(book.content)) return false;
    // sections the owner had marked done stay marked
    if (!Array.isArray(book.text.sections)) return false;
    // a done mark carries over only to the same section under the same name (ids were reused when a book grew)
    const key = (x) => x.id + "\u0000" + x.label, done = new Set((old.sections || []).filter((x) => x.done).map(key));
    const sections = book.text.sections.map((x) => ({ ...x, done: done.has(key(x)) || !!x.done }));
    const rec = { ...old, ...book.text, sections, total: book.content.length, pos: Math.min(old.pos || 0, book.content.length - 1), updatedAt: Date.now() };
    await idbTx(["content", "texts"], (st) => { st("content").put(book.content, id); st("texts").put(rec, id); });
    S.texts.set(id, rec); S.content.delete(id);
    return true;
  } catch { return false; }
}
/* Lesson notes: an outline of the lesson, one section a heading, each with a prompt for your own words and the multiple-choice
   questions on that section (the second of each pair in COURSE_BANK). A right answer goes into the notes under its heading; a
   wrong one is set aside and the section named to reread. Every question answered right finishes the lesson. The notes are an
   ordinary draft (course-notes-<module>, in Drafts and in backups); the answers solved are mastery records ("course:<id>:n<q>"). */
const notesID = m => "course-notes-" + m.id;
const notesDraft = m => S.drafts.get(notesID(m));
const notesQs = m => COURSE_BANK[m.id].map((q, i) => [q, i]).filter(([, i]) => i % 2 === 1);
const notesSec = (m, q) => Number.isInteger(q.s) ? q.s : Math.max(0, m.sections.findIndex(s => q.target && secText(s).includes(q.target)));
const NOTE_MARK = "✓ ", NOTES_WRONG = new Map(), NOTES_ORDER = new Map();
// Study → Lesson notes: each module's notes in course order, marked Finished once the lesson is done; each row opens its draft.
function lessonNotesView() {
  const rows = COURSE.filter(m => notesDraft(m)).map(m => {
    const d = notesDraft(m), done = courseHas(m, "learn"), got = d.items.filter(it => it.t === "p" && it.x.startsWith(NOTE_MARK)).length;
    return `<button class="thinkrow" data-draft="${esc(notesID(m))}"><b>${esc(m.title)}</b><span class="ty">${done ? "Finished" : "In progress"}</span><span class="td">${esc(m.period)} · ${got} answer${got === 1 ? "" : "s"} recorded · ${esc(fmtDate(d.updatedAt))}</span></button>`;
  });
  return `
    <header class="gl-head"><div><h1>Lesson notes</h1><div class="sub">${rows.length ? `${rows.length} lesson${rows.length === 1 ? "" : "s"}` : "None yet"}</div></div></header>
    ${rows.length ? `<div class="gl-list">${rows.join("")}</div>` : `<p class="empty"><b>No lesson notes yet.</b> Write them at the end of a lesson in Learning; they appear here as you go.</p>`}`;
}
const lessonNotesSub = () => { const ms = COURSE.filter(m => notesDraft(m)), f = ms.filter(m => courseHas(m, "learn")).length;
  return ms.length ? `${f} finished${ms.length > f ? `, ${ms.length - f} in progress` : ""}: your outline, own words and checked answers for each lesson` : "Your notes from each lesson, kept here once you write them"; };
// your own words for each section, read back from the draft (a line of a right answer starts with NOTE_MARK)
function notesMine(m) {
  const out = m.sections.map(() => ""), d = notesDraft(m); if (!d) return out;
  let k = -1;
  for (const it of d.items) { if (it.t === "h") { k = m.sections.findIndex(s => s[0] === it.x); continue; } if (k >= 0 && it.t === "p" && !it.x.startsWith(NOTE_MARK) && !out[k]) out[k] = it.x; }
  return out;
}
// what's typed on screen wins over what was saved, so an answer tapped while a box still has the cursor keeps its words
function notesTyped(m) {
  const mine = notesMine(m);
  document.querySelectorAll("textarea[data-notes-sec]").forEach(t => { mine[+t.dataset.notesSec] = t.value; });
  return mine;
}
async function saveNotes(m, mine, quiet) {
  const items = [];
  m.sections.forEach(([title], k) => {
    items.push({ t: "h", x: title });
    if ((mine[k] || "").trim()) items.push({ t: "p", x: mine[k].trim() });
    for (const [q, i] of notesQs(m)) if (notesSec(m, q) === k && courseHas(m, "n" + i)) items.push({ t: "p", x: NOTE_MARK + q.q + " " + q.options[0] });
    clozes(m).forEach((c, j) => { if (c.s === k && courseHas(m, "c" + j)) items.push({ t: "p", x: NOTE_MARK + clozeText(m, c) }); });
  });
  const prev = notesDraft(m), now = Date.now(), rec = { ...prev, title: "Lesson notes · " + m.title, items, createdAt: prev?.createdAt || now, updatedAt: now };
  // words saved as you type are written without redrawing, so the box keeps the cursor and a tap on an answer still lands
  if (quiet) { S.drafts.set(notesID(m), rec); if (idb) await idbDo("drafts", (st) => st.put(rec, notesID(m))); return; }
  await put("drafts", notesID(m), rec);
}
/* Fill in the blanks: two of the lesson's own paragraphs (COURSE_CLOZE) with key words left out, typed back in. A blank is right
   when it matches the lesson's words, case, accents, punctuation and a leading "the" or "a" aside; it then shows as text. A paragraph
   with every blank right is recorded (mastery "course:<id>:c<k>") and added, whole, to the notes under its section. The words
   can be shown, shuffled, under each paragraph. Blanks right in a paragraph not yet finished are kept for this sitting only. */
const clozes = m => (typeof COURSE_CLOZE !== "undefined" && COURSE_CLOZE[m.id]) || [];
const clozeText = (m, c) => m.sections[c.s][c.p + 1];
const CLOZE_GOT = new Set(), CLOZE_BANK = new Map();
const foldAns = x => fold(String(x || "")).toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, "").replace(/\s+/g, " ").trim().replace(/^(the|a|an) /, "");
function clozeParts(m, c) {
  const para = clozeText(m, c), at = c.blanks.map((b, j) => [para.indexOf(b), j]).sort((a, b) => a[0] - b[0]), out = [];
  let pos = 0;
  for (const [i, j] of at) { out.push(para.slice(pos, i), j); pos = i + c.blanks[j].length; }
  out.push(para.slice(pos)); return out;
}
function clozeHTML(m, c, k) {
  const done = courseHas(m, "c" + k), key = m.id + ":" + k;
  if (!CLOZE_BANK.has(key)) CLOZE_BANK.set(key, courseShuffle(c.blanks));
  const parts = clozeParts(m, c).map(x => typeof x !== "number" ? esc(x)
    : done || CLOZE_GOT.has(key + ":" + x) ? `<b class="cz-ok">${esc(c.blanks[x])}</b>`
    : `<input class="cz" data-cz="${k}:${x}" aria-label="Blank ${x + 1} from “${esc(m.sections[c.s][0])}”" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="next" style="width:${Math.min(22, Math.max(6, c.blanks[x].length + 2))}ch">`).join("");
  return `<div class="czp${done ? " done" : ""}"><p class="cz-label">From “${esc(m.sections[c.s][0])}”</p><p class="cz-text">${parts}</p>
    ${done ? `<p class="nq-a">✓ <span>added to your notes</span></p>` : `<details class="cz-bank"><summary>Show the words to choose from</summary><p>${CLOZE_BANK.get(key).map(esc).join(" · ")}</p></details>`}</div>`;
}
const notesDone = m => notesQs(m).every(([, i]) => courseHas(m, "n" + i)) && clozes(m).every((_, k) => courseHas(m, "c" + k));
// a blank typed: right, it becomes text and the next blank takes the cursor; a finished paragraph is saved into the notes
async function clozeInput(t) {
  const m = COURSE.find(x => x.id === courseRoute().module); if (!m) return;
  const [k, j] = t.dataset.cz.split(":").map(Number), c = clozes(m)[k]; if (!c) return;
  t.classList.remove("cz-no"); t.removeAttribute("aria-invalid");
  if (foldAns(t.value) !== foldAns(c.blanks[j])) return;
  CLOZE_GOT.add(m.id + ":" + k + ":" + j);
  const box = t.closest(".czp"), b = document.createElement("b"); b.className = "cz-ok"; b.textContent = c.blanks[j]; t.replaceWith(b);
  const next = box && box.querySelector("input.cz"); if (next) { next.focus(); return; }
  const mine = notesTyped(m);
  await put("mastery", courseKey(m, "c" + k), { ans: Date.now() }); await saveNotes(m, mine);
  document.querySelectorAll("input.cz")[0]?.focus();
}
function notesQuestion(m, q, i) {
  if (courseHas(m, "n" + i)) return `<div class="nq done"><p>${esc(q.q)}</p><p class="nq-a">✓ ${esc(q.options[0])} <span>· added to your notes</span></p></div>`;
  const key = m.id + ":" + i, wrong = NOTES_WRONG.get(key) || new Set();
  if (!NOTES_ORDER.has(key)) NOTES_ORDER.set(key, courseShuffle(q.options.map((_, n) => n)));
  return `<div class="nq"><p>${esc(q.q)}</p>${NOTES_ORDER.get(key).map(n => `<button class="course-row" data-course-act="noteq" data-notes-q="${i}" data-notes-opt="${n}" ${wrong.has(n) ? "disabled" : ""}>${esc(q.options[n])}${wrong.has(n) ? " · not this one" : ""}</button>`).join("")}
    ${wrong.size ? `<p class="nq-hint" role="status">Not this one. Reread “${esc(m.sections[notesSec(m, q)][0])}” and try again.</p>` : ""}</div>`;
}
function courseNotes(m) {
  const mine = notesMine(m), qs = notesQs(m), cz = clozes(m);
  const solved = qs.filter(([, i]) => courseHas(m, "n" + i)).length + cz.filter((_, k) => courseHas(m, "c" + k)).length, all = qs.length + cz.length;
  return `<h2>Lesson notes</h2><p>The lesson's outline, a section at a time. Put each section's point in your own words, then answer its questions: each right answer is added to your notes under its heading. Then fill in the blanks in ${cz.length === 1 ? "a paragraph" : cz.length + " paragraphs"} from the lesson. Finish all ${all} to finish the lesson. Your notes are kept in Drafts.</p>
    ${m.sections.map(([title], k) => `<section><h3>${esc(title)}</h3>
      <label>In your own words: what does this section claim, and on what grounds?<textarea data-notes-sec="${k}" rows="4">${esc(mine[k])}</textarea></label>
      ${qs.filter(([q]) => notesSec(m, q) === k).map(([q, i]) => notesQuestion(m, q, i)).join("")}</section>`).join("")}
    ${cz.length ? `<section class="cloze"><h3>Fill in the blanks</h3><p>Type the lesson's word or phrase into each gap. A right answer turns into text; each finished paragraph is added to your notes.</p>${cz.map((c, k) => clozeHTML(m, c, k)).join("")}</section>` : ""}
    <p class="course-progress" role="status">${solved} of ${all} done</p>
    ${courseButton("learn", "Finish notes and continue", solved < all)} ${courseButton("lesson", "Back to the lesson")}`;
}
function courseTest(m) {
  const a = courseAttempt(m);
  if (!a) return `<h2>Test your understanding</h2><p>Ten questions${reviewPool(m).length ? `: ${10 - TEST_REVIEW} on this module and ${TEST_REVIEW} from modules you have passed` : ""}. A score of eight passes the module.</p>` + courseButton("start","Start test");
  const answered = a.answers.length, score = a.answers.filter(x => x === 0).length;
  if (answered === 10 && a.done) return `<h2>${score} of 10 correct</h2><p>${score >= 8 ? "Test passed." : "Review the lesson and take a fresh set of questions."}</p>${courseButton("start","Retake with different questions")}`;
  const n = a.cursor ?? 0, [mid] = a.order[n], q = testItem(a.order[n]), submitted = answered > n, picked = a.answers[n];
  const from = mid !== m.id ? COURSE.find(x => x.id === mid) : null;
  // once answered, the right option is marked, and so is a wrong one you chose, in words as well as colour
  const mark = i => !submitted ? "" : i === 0 ? `<span class="ans-mark">✓ ${picked === 0 ? "Your answer, right" : "Right answer"}</span>` : i === picked ? `<span class="ans-mark">✗ Your answer</span>` : "";
  const cls = i => !submitted ? "" : i === 0 ? " is-right" : i === picked ? " is-wrong" : "";
  return `<h2>Question ${n+1} of 10</h2>${from ? `<p class="course-review">Review · ${esc(from.title)}</p>` : ""}<p>${esc(q.q)}</p>${a.choices[n].map(i => `<button class="course-row${cls(i)}" data-course-answer="${i}" ${submitted ? "disabled" : ""}>${esc(q.options[i])}${mark(i)}</button>`).join("")}
    ${submitted ? `<div role="status"><h3>${a.answers[n] === 0 ? "Correct" : "Review this answer"}</h3><p>${esc(q.e)}</p></div>${courseButton("evidence","Read the supporting sentence")}${courseButton("advance", n === 9 ? "See result" : "Continue test")}` : ""}`;
}
function courseAssignment() {
  const d = S.drafts.get(assignmentID);
  return `<h1>Ancient period assignment</h1><p>${assignmentPrompt}</p><p>${assignmentRubric}</p>${courseButton("write",d ? "Revise assignment" : "Write assignment")}
    ${d ? courseButton("copy","Copy for Claude") + courseButton("grade","Record grade and feedback") + critiqueListCourse(d) : ""}`;
}
function critiqueListCourse(d) {
  return (d.critiques || []).map(c => `<section><h2>Feedback · ${esc(c.by || "Reader")}</h2><p>${esc(c.x)}</p></section>`).join("");
}
function courseView() {
  const v = courseRoute(), m = COURSE.find(x => x.id === v.module);
  let body;
  if (v.assignment && !courseNext()) body = courseAssignment();
  else if (!m || !courseAvailable(m)) body = courseOverview();
  else {
    const step = courseHas(m,"learn") ? (v.step || "learn") : v.step === "notes" ? "notes" : "learn";
    const next = COURSE[COURSE.indexOf(m)+1];
    const read = `<h2>Optional primary passage</h2><p>${esc(m.read)}</p>${courseButton("read",m.citation)} ${courseButton("test","Continue to test")}`;
    body = `${courseWhere(m)}<h1>${esc(m.title)}</h1><nav aria-label="Module steps">${[["learn","1 Learn"],["notes","2 Notes"],["passage","3 Read","optional"],["test","4 Test"]].map(([s,label,sub],i) => `<button class="btn" data-course-step="${s}" ${s===step ? 'aria-current="step"' : ""} ${i > 1 && !courseHas(m,"learn") ? "disabled" : ""}>${label}${sub ? `<span class="step-sub">${sub}</span>` : ""}</button>`).join("")}</nav>
      ${step === "test" ? courseTest(m) : step === "passage" ? read : step === "notes" ? courseNotes(m) : courseLesson(m,v.evidence)}
      ${coursePassed(m) ? `<div class="course-next">${courseButton("next",next ? "Next · "+next.title : "Ancient period assignment")}</div>` : ""}`;
  }
  return `<article class="course-page">${body}</article>`;
}
async function courseAction(b) {
  const v = courseRoute(), m = COURSE.find(x => x.id === v.module), act = b.dataset.courseAct;
  const route = (x,step) => go({screen:"course",module:x.id,step});
  if (b.id === "opencourse") return go({screen:"course"});
  if (b.dataset.courseModule) {
    const x = COURSE.find(x => x.id === b.dataset.courseModule);
    if (x && courseAvailable(x)) route(x, courseHas(x,"learn") && !coursePassed(x) ? "test" : "learn");
    return;
  }
  if (act === "assignment" && !courseNext()) return go({screen:"course",assignment:true});
  if (v.assignment && !courseNext()) {
    const d = S.drafts.get(assignmentID), draft = d?.items.map(i => i.x).join("\n\n") || "";
    if (act === "copy" && d) {
      const readings = ancientModules().map(m => m.title + " · " + m.citation + "\n" + m.sources.map(s => s[1]).join(" ")).join("\n");
      const copied = await copyText([assignmentPrompt,assignmentRubric,"Course readings",readings,"Student submission",draft].join("\n\n"));
      return toast(copied ? "Assignment and rubric copied for Claude." : "Clipboard unavailable. Select and copy your draft.");
    }
    if (act === "grade" && d) return critiqueSheet(assignmentID);
    if (act === "write") return openSheet(`<h2>Ancient assignment</h2><p>${assignmentPrompt}</p><label>Your argument<textarea name="answer" rows="12">${esc(draft)}</textarea></label>`,async fd => {
      const x = String(fd.get("answer")).trim(); if (!x) return "Enter your argument before saving.";
      const now = Date.now(), prev = S.drafts.get(assignmentID);
      await put("drafts",assignmentID,{...prev,title:"Ancient period assignment",items:[{t:"p",x}],createdAt:prev?.createdAt || now,updatedAt:now});
    });
  }
  if (!m || !courseAvailable(m)) return;
  if (act === "notes") return route(m,"notes");
  if (act === "jump") { const el = document.getElementById("ls-" + b.dataset.sec); el?.scrollIntoView({block:"start"}); el?.querySelector("h2")?.setAttribute("tabindex","-1"); el?.querySelector("h2")?.focus({preventScroll:true}); return; }
  if (act === "passage") return openCoursePassage(b.dataset.book, b.dataset.sec, b.dataset.anchor);
  if (act === "lesson") { await saveNotes(m, notesTyped(m)); return route(m,"learn"); }
  if (act === "noteq") {
    const i = +b.dataset.notesQ, n = +b.dataset.notesOpt, q = COURSE_BANK[m.id][i], mine = notesTyped(m);
    if (!q || courseHas(m,"n"+i) || i % 2 !== 1) return;
    if (n === 0) { await put("mastery",courseKey(m,"n"+i),{ans:Date.now()}); await saveNotes(m, mine); return; }
    const key = m.id + ":" + i; NOTES_WRONG.set(key, new Set([...(NOTES_WRONG.get(key) || []), n]));
    if (notesDraft(m) || mine.some(x => x.trim())) await saveNotes(m, mine); else render();
    return;
  }
  if (act === "learn") {
    if (!notesDone(m)) return toast("Answer every question and fill every blank in your notes first.");
    await saveNotes(m, notesTyped(m)); await put("mastery",courseKey(m,"learn"),{met:Date.now()}); return route(m,"passage");
  }
  if (b.dataset.courseStep === "learn" || b.dataset.courseStep === "notes") return route(m,b.dataset.courseStep);
  if (!courseHas(m,"learn")) return;
  if (b.dataset.courseStep) return route(m,b.dataset.courseStep);
  if (act === "test") return route(m,"test");
  if (act === "read") return openCoursePassage(m.book, m.sec, m.anchor);
  if (act === "next" && coursePassed(m)) {
    const next = COURSE[COURSE.indexOf(m)+1];
    return next ? route(next,"learn") : go({screen:"course",assignment:true});
  }
  if (act === "start") { startCourseTest(m); return render(); }
  const a = courseAttempt(m); if (!a || a.done) return;
  const i = a.cursor ?? 0, [mid, qid] = a.order[i], qkey = "course:" + mid + ":q" + qid;
  if (b.dataset.courseAnswer !== undefined && a.answers.length === i) {
    const ans = Number(b.dataset.courseAnswer);
    a.answers.push(ans);
    try {
      if (ans === 0 && !S.mastery.has(qkey)) await put("mastery",qkey,{ans:Date.now()});
    } catch (err) {
      a.answers.pop(); render(); throw err;
    }
  } else if (act === "evidence" && a.answers.length > i) {
    go({screen:"course",module:mid,step:"learn",evidence:qid});
    const mark = document.getElementById("course-evidence"); mark?.focus(); mark?.scrollIntoView({block:"center"}); return;
  } else if (act === "advance" && a.answers.length > i) {
    if (i === 9) {
      if (a.answers.filter(x => x===0).length >= 8) await put("mastery",courseKey(m,"pass"),{ans:Date.now()});
      a.done = true;
    } else a.cursor = i+1;
  } else return;
  storeAttempt(m,a); render();
}
let notesTimer = 0;
document.addEventListener("input",e => { if (e.target.matches && e.target.matches("input.cz") && S.screen === "course") clozeInput(e.target).catch(err => toast(failMsg(err))); });
const clozeWrong = t => { if (t.matches && t.matches("input.cz") && t.isConnected && t.value.trim()) { t.classList.add("cz-no"); t.setAttribute("aria-invalid", "true"); } };
document.addEventListener("keydown",e => { if (e.key === "Enter" && e.target.matches && e.target.matches("input.cz")) { e.preventDefault(); clozeWrong(e.target); } });
document.addEventListener("input",e => {
  if (!(e.target.dataset && e.target.dataset.notesSec !== undefined && S.screen === "course")) return;
  clearTimeout(notesTimer);
  notesTimer = setTimeout(() => { const m = COURSE.find(x => x.id === courseRoute().module); if (m) saveNotes(m, notesTyped(m), true).catch(err => toast(failMsg(err))); }, 500);
});
document.addEventListener("change",e => {
  if (e.target.matches && e.target.matches("input.cz")) return clozeWrong(e.target);
  if (e.target.dataset && e.target.dataset.notesSec !== undefined && S.screen === "course") { clearTimeout(notesTimer); const m = COURSE.find(x => x.id === courseRoute().module); if (m) saveNotes(m, notesTyped(m), true).catch(err => toast(failMsg(err))); return; }
  if (e.target.id === "course-filter") {courseFilter=e.target.value; render(); document.getElementById("course-filter")?.focus();} });
