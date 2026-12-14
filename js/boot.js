// Marginalia: events for the whole app, the classics that come with it, and starting up. One of the app's scripts, loaded in order by index.html (see CLAUDE.md).
/* ---------- events ---------- */
function arm(btn, run) {
  if (btn.classList.contains("armed")) { run(); return; }
  btn.classList.add("armed"); const old = btn.textContent; btn.textContent = "Tap again to delete";
  setTimeout(() => { if (btn.isConnected) { btn.classList.remove("armed"); btn.textContent = old; } }, 3000);
}
document.addEventListener("click", (e) => {
  const fr = e.target.closest && e.target.closest("#book [data-fn]");
  if (fr && S.screen === "reader") { const s = window.getSelection(); if (!s || s.isCollapsed) { const at = fr.closest("[data-i]"); notePanel(at ? +at.dataset.i : currentBlock(), +fr.dataset.fn); return; } }
  const mk = e.target.closest && e.target.closest("mark[data-note], .mnote[data-note]");
  if (mk && S.screen === "reader") { const s = window.getSelection(); if (!s || s.isCollapsed) { noteSheet(mk.dataset.note); return; } }
  // a contents row naming its chapter opens that chapter's heading (tocGo)
  const tg = e.target.closest && e.target.closest("[data-tocgo]");
  if (tg && S.screen === "reader") { const s = window.getSelection(); if (!s || s.isCollapsed) { const i = +tg.dataset.tocgo; if (R.blocks && R.blocks[i]) { jumpTo(i, false, true); syncNav(); } return; } }
  // a contents row opens its page (the reader's own drawing of a book's contents, tocRows)
  const tp = e.target.closest && e.target.closest("[data-tocpage]");
  if (tp && S.screen === "reader") { const s = window.getSelection(); if (!s || s.isCollapsed) { const i = blockForPage(tp.dataset.tocpage); if (i >= 0) { jumpTo(i, false, true); syncNav(); } else toast("That page isn't in this book's page numbers."); return; } }
  // A button in a panel is the panel's own (openPanel); the path is read as it was when tapped, since a panel that closes on the tap has
  // already left the page by the time the tap reaches here, and the same action ran twice (a book's page opened twice, Back pressed twice).
  const b = e.target.closest && e.target.closest("button"); if (!b || e.composedPath().includes($("#sheetroot"))) return;
  if (b.dataset.tab) return goTab(b.dataset.tab);
  if (labClick(b)) return; // the Logic Lab's own buttons (js/logic.js)
  if (b.id === "openlogic") return go({ screen: "logic" });
  if (b.id === "openerrors") return errorLogPanel();
  if (b.dataset.copyclaude) return copyForClaude(b.dataset.tid || S.textId, b.dataset.copyclaude === "*" ? [] : b.dataset.copyclaude.split(","), b.dataset.from || "");
  if (b.dataset.addverdict) return chapterVerdictSheet(b.dataset.tid || S.textId, b.dataset.addverdict);
  if (b.id === "addtext") return textSheet(null);
  if (b.id === "back") return back();
  if (b.dataset.open) return go({ screen: "text", textId: b.dataset.open });
  if (b.dataset.bookmenu) return bookMenu(b.dataset.bookmenu);
  if (b.dataset.shelf) {
    const st = b.dataset.shelf, closing = S.shelfOpen.has(st);
    if (closing) S.shelfOpen.delete(st); else S.shelfOpen.add(st);
    render();
    if (closing) { const el = $(`[data-shelf="${st}"]`); if (el) el.closest(".shelf").scrollIntoView({ block: "nearest" }); }
    return;
  }
  if (b.id === "read") return go({ screen: "reader", textId: S.textId });
  if (b.id === "loadfile") return fileSheet(S.textId);
  if (b.dataset.inbooks) return runInBooks(b);
  if (b.dataset.bookpage) return openBookPage(b.dataset.bookpage, b.dataset.page);
  if (b.dataset.inbook) return go({ screen: "reader", textId: b.dataset.inbook, at: +b.dataset.at, flash: true, find: b.dataset.find });
  if (b.dataset.gotoNote) return go({ screen: "reader", textId: b.dataset.tid, at: +b.dataset.gotoNote, flash: true });
  if (b.id === "rback") return back();
  if (b.id === "rtback") return trailBack();
  if (b.id === "rthere") return readFromHere(false);
  if (b.id === "fprev") return stepFind(-1);
  if (b.id === "fnext") return stepFind(1);
  if (b.id === "fclose") return endFind();
  if (b.id === "sellook") return lookupSel();
  if (b.id === "rmark") return toggleBookmark();
  if (b.id === "rfind") return findPanel();
  if (b.id === "raa") return readerSettings();
  if (b.id === "rtoc") return tocPanel();
  if (b.id === "rpg") return showNav($("#rnav").hidden);
  if (b.id === "rnav-close") { showBars(false); return showNav(false); }
  if (b.id === "rnav-pp") return printedPagePanel();
  if (b.id === "rnav-pair") return pairPanel();
  if (b.dataset.navnotes) return navNotesOpen(+b.dataset.navnotes);
  if (b.id === "selsave") return saveSel();
  if (b.id === "selsent") return selectSentence();
  if (b.id === "selcopy") return copySel();
  if (b.id === "selhl") return quickHighlight(HL_LAST);
  if (b.id === "selsw") return $("#selbar").classList.add("picking"); // the colours, in place of the other choices
  if (b.id === "selpalx") return $("#selbar").classList.remove("picking");
  if (b.dataset.hlpick) { HL_LAST = b.dataset.hlpick; try { localStorage.setItem("mg-hl", HL_LAST); } catch {} return quickHighlight(HL_LAST); }
  if (b.id === "selpin") return pinSel();
  if (b.id === "selmore") return carrySel();
  if (b.id === "selcarryx") return endCarry();
  if (b.id === "seledit") return structurePanel();
  if (b.id === "more") return moreMenu();
  if (b.dataset.branch) return go({ screen: "branches", focus: b.dataset.branch, sec: b.dataset.bsec });
  if (b.dataset.classic) return openClassic(b.dataset.classic);
  if (b.id === "openbranches") return go({ screen: "branches" });
  if (b.id === "openthinkers") { if (S.screen === "reference") S.tl = true; return go({ screen: "thinkers" }); }
  if (b.dataset.ref) { S.rq = ""; return go({ screen: "reference", rk: b.dataset.ref }); }
  if (b.dataset.rk) { S.rk = b.dataset.rk; const top = NAV.stack[NAV.stack.length - 1]; if (top && top.screen === "reference") top.rk = S.rk; return render(); } // Back returns to this tab
  if (b.dataset.era && !b.closest("#book")) { S.tl = true; S.pq = ""; return go({ screen: "thinkers", era: b.dataset.era }); }
  if (b.dataset.garea) { S.gArea = b.dataset.garea; S.gq = ""; S.gOpen = new Set(); return go({ screen: "glossary" }); }
  if (b.id === "openglossary") { S.gq = ""; S.gArea = "all"; return go({ screen: "glossary" }); }
  if (b.dataset.term) return openTerm(b.dataset.term);
  if (b.dataset.passage) return openPassage(b.dataset.passage, b.dataset.passageAt);
  if (b.dataset.thinker) return thinkerPanel(b.dataset.thinker);
  if (b.dataset.area) { S.gArea = b.dataset.area; return render(); }
  if (b.id === "gchecked") { S.gChecked = !S.gChecked; return render(); } // the glossary narrowed to audited entries
  if (b.dataset.tl) { S.tl = b.dataset.tl === "1"; return render(); }
  if (b.id === "addterm") return termSheet(null);
  if (b.id === "quiz") return quizPanel(S.screen === "glossary" ? S.gArea : S.screen === "thinkers" || (S.screen === "reference" && S.rk === "thinkers") ? "thinkers" : "all");
  if (b.id === "mywords") return wordsPanel();
  if (b.id === "resurfnext") { resurfSkip++; const el = $("#resurf"); if (el) el.outerHTML = resurfHTML(); return; }
  if (b.id === "openwishlist") return go({ screen: "wishlist" });
  if (b.id === "openrecommendations") return go({ screen: "recommendations" });
  if (b.id === "booknotes") return bookNotesPanel(S.textId);
  if (b.dataset.companions) return go({ screen: "recommendations", recBook: b.dataset.companions });
  if (b.id === "rec-browse") { S.recAll = !S.recAll; render(); return; }
  if (b.id === "newwish") return wishSheet();
  if (b.dataset.wishfor) return wishSheet(null, b.dataset.wishfor);
  if (b.dataset.wishedit) return wishSheet(b.dataset.wishedit);
  if (b.dataset.wishrec) return wishRecommendation(b.dataset.wishrec, b.dataset.wishanchor).catch((e) => toast(failMsg(e)));
  if (b.dataset.wishdelete) return arm(b, () => deleteWish(b.dataset.wishdelete).catch((e) => toast(failMsg(e))));
  if (b.id === "allpaths") return go({ screen: "paths" });
  if (b.dataset.pathselect) return selectPathStep(b.dataset.pathselect, +b.dataset.step);
  if (b.dataset.pathmenu) return pathMenu(b.dataset.pathmenu);
  if (b.id === "newpath") return customPathSheet();
  if (b.id === "importpath") return importPathPicker();
  if (b.dataset.pathedit) return customPathSheet(b.dataset.pathedit);
  if (b.dataset.pathcopy) return customPathSheet(b.dataset.pathcopy, true);
  if (b.dataset.pathexport) return exportCustomPath(b.dataset.pathexport).catch((e) => toast(failMsg(e)));
  if (b.dataset.pathdelete) return arm(b, () => deleteCustomPath(b.dataset.pathdelete).catch((e) => toast(failMsg(e))));
  if (b.id === "openpaths") return go({ screen: "paths" });
  if (b.id === "opendisputes") return go({ screen: "disputes" });
  if (b.dataset.dispute) return disputePanel(b.dataset.dispute);
  if (b.id === "openplates") return go({ screen: "plates" });
  if (b.id === "opennotes") return go({ screen: "lessonnotes" });
  if (b.matches("#opencourse,[data-course-act],[data-course-module],[data-course-step],[data-course-answer]")) {
    if (courseAction.busy) return;
    courseAction.busy = true;
    return courseAction(b).catch(e => toast(failMsg(e))).finally(() => { courseAction.busy = false; });
  }
  if (b.id === "openlearning") return go({ screen: "learning" });
  if (b.dataset.lesson) return go({ screen: "learning", lesson: b.dataset.lesson });
  if (b.dataset.learningRead !== undefined) return readLearningPassage(Number(b.dataset.learningRead));
  if (b.id === "learning-feedback" && activeLesson()) return critiqueSheet(learningDraft(activeLesson()));
  if (b.id === "learning-answer") return writeLearningResponse();
  if (b.id === "openmastery") return go({ screen: "mastery" });
  if (b.id === "openstudy") return go({ screen: "study" });
  if (b.id === "opendaily") return go({ screen: "daily" });
  if (b.dataset.dqwrite) return dqWrite(b.dataset.dqwrite);
  if (b.dataset.dqkeep) return dqKeep(b.dataset.dqkeep);
  if (b.dataset.dqopen) return dqPanel(b.dataset.dqopen);
  if (b.id === "allhits") { S.qAll = S.q; return render(); }
  // a note's less used actions open in place, without drawing the screen again
  if (b.hasAttribute("data-noteacts")) { const open = b.closest(".note").classList.toggle("acts-open"); b.setAttribute("aria-expanded", open); b.textContent = open ? "Less" : "More"; return; }
  if (b.dataset.continue) return go({ screen: "reader", textId: b.dataset.continue });
  if (b.dataset.mpath) return go({ screen: "paths", path: b.dataset.mpath });
  if (b.dataset.path) return go({ screen: "paths", path: b.dataset.path });
  if (b.dataset.pathread) { const [tid, sec] = b.dataset.pathread.split("|"); return readStep(tid, sec ? sec.split(",") : []); }
  if (b.dataset.pathadd) return readdClassic(b.dataset.pathadd);
  if (b.dataset.askq) return askQuestion(b.dataset.askq);
  if (b.dataset.askcq) return askCloseQuestion(b.dataset.askcq);
  if (b.dataset.wsfind) { const [lang, q] = b.dataset.wsfind.split("|"); textSheet(null); const v = $("#sheetroot .veil"); if (v && v.wsStart) v.wsStart(lang, q); return; }
  if (b.dataset.pathshare) { const P = PATHS.find((x) => x.id === b.dataset.pathshare); return shareLink(`${appURL()}#path=${encodeURIComponent(P.id)}`, `Reading path: ${P.n}`); }
  if (b.dataset.argquiz) return quizPanel(b.dataset.argquiz);
  if (b.dataset.steps) return stepsPanel();
  if (b.dataset.recon) return reconPanel();
  if (b.id === "guess") return guessPanel();
  if (b.id === "puzzles") return puzzlesMenu();
  if (b.dataset.truth) { const ex = TT_EXAMPLES[+b.dataset.truth]; return truthPanel(ex ? { prem: ex[1], concl: ex[2] } : undefined); }
  if (b.dataset.say) return sayIt(b.dataset.say);
  if (b.dataset.editterm) return termSheet(b.dataset.editterm);
  if (b.dataset.restoreterm) return del("terms", b.dataset.restoreterm).catch((e) => toast(failMsg(e)));
  if (b.dataset.delterm) return arm(b, () => del("terms", b.dataset.delterm).catch((e) => toast(failMsg(e))));
  if (b.id === "cloudbackup" || b.dataset.cloudSettings) return cloudBackupPanel();
  if (b.id === "backup") return exportBackup().catch((e) => toast(failMsg(e)));
  if (b.id === "addnote") return noteSheet(null);
  if (b.dataset.editnote) return noteSheet(b.dataset.editnote);
  if (b.dataset.followup) return noteSheet(b.dataset.followup, null, "fu");
  if (b.dataset.cite) return copyCitation(b.dataset.cite);
  if (b.dataset.jump) return jumpToNote(b.dataset.jump);
  if (b.dataset.todraft) return addToDraftPanel([b.dataset.todraft]);
  if (b.dataset.resolve) {
    const n = S.notes.get(b.dataset.resolve); if (!n) return;
    const resolved = !n.resolved, data = { ...n, resolved, updatedAt: Date.now() };
    if (resolved) data.resolvedAt = Date.now(); else delete data.resolvedAt;
    return put("notes", b.dataset.resolve, data).then(() => toast(resolved ? "Marked resolved." : "Reopened.")).catch((err) => toast(failMsg(err)));
  }
  if (b.hasAttribute("data-tag")) {
    const tg = b.dataset.tag;
    if (S.screen === "tag" && S.tag === tg) return;
    return go({ screen: "tag", tag: tg });
  }
  if (b.id === "openquestions") return go({ screen: "questions" });
  if (b.id === "editsummary") return summarySheet(S.textId, S.sec);
  if (b.id === "editnext") return nextSheet(S.textId);
  if (b.id === "exporttag") return saveFile(`tag-${slug(S.tag)}.md`, quoteBankMarkdown(`#${S.tag}`, taggedWith(S.tag)), "text/markdown").catch(() => toast("Couldn't export."));
  if (b.id === "exportquestions") return saveFile(`open-questions-${stamp()}.md`, quoteBankMarkdown("Open questions", questionNotes().filter(([, n]) => !n.resolved)), "text/markdown").catch(() => toast("Couldn't export."));
  if (b.dataset.readsec) return readSection(S.textId, b.dataset.readsec);
  if (b.dataset.sec) { S.sec = S.sec === b.dataset.sec ? "all" : b.dataset.sec; return render(); }
  if (b.dataset.kind) { S.kind = b.dataset.kind; return render(); }
  // drafts
  if (b.id === "opendrafts") return go({ screen: "drafts" });
  if (b.id === "opentrash") return go({ screen: "trash" });
  if (b.dataset.untrash) return restoreTrash(b.dataset.untrash).catch((e) => toast(failMsg(e)));
  if (b.dataset.purge) return arm(b, () => purgeTrash([b.dataset.purge]).catch((e) => toast(failMsg(e))));
  if (b.id === "trash-empty") return arm(b, () => purgeTrash([...S.trash.keys()]).catch((e) => toast(failMsg(e))));
  if (b.id === "newdraft") return draftTitleSheet(null);
  if (b.dataset.draft) return go({ screen: "draft", draftId: b.dataset.draft });
  // writing (Study → Writing)
  if (b.id === "openwriting") return go({ screen: "writing" });
  if (b.id === "newessay") return newEssay();
  if (b.dataset.write) return go({ screen: "write", draftId: b.dataset.write });
  if (b.id === "w-title") { writeFlush(); return draftTitleSheet(S.draftId); }
  if (b.id === "w-export") return essayExportMenu(S.draftId);
  if (b.id === "w-addnotes") return writeAddNotes(S.draftId);
  if (b.id === "w-arrange") { writeFlush(); return go({ screen: "draft", draftId: S.draftId }); }
  if (b.id === "d-write") return go({ screen: "write", draftId: S.draftId });
  if (b.id === "d-addnotes") { const d = S.drafts.get(S.draftId); if (!d) return; const have = new Set((d.items || []).filter((x) => x.t === "note").map((x) => x.id)); const id = S.draftId; return notePickerPanel("Add notes", have, (ids) => addNotesToDraft(id, ids).then((n) => toast(`Added ${n} note${n === 1 ? "" : "s"}.`))); }
  if (b.id === "d-addh") return draftTextSheet(S.draftId, null, "h");
  if (b.id === "d-addp") return draftTextSheet(S.draftId, null, "p");
  if (b.id === "d-export") return exportMenu(S.draftId);
  if (b.id === "d-more") return draftMore(S.draftId);
  if (b.dataset.ejump) return jumpToItem(+b.dataset.ejump);
  if (b.dataset.critdel) return removeCritique(S.draftId, b.dataset.critdel, b);
  if (b.dataset.dmove) { const [k, dir] = b.dataset.dmove.split(":").map(Number); return moveDraftItem(S.draftId, k, dir); }
  if (b.dataset.dremove) return removeDraftItem(S.draftId, +b.dataset.dremove);
  if (b.dataset.dedit) return draftTextSheet(S.draftId, +b.dataset.dedit);
  // search all books
  if (b.id === "searchall") return go({ screen: "concord" });
  if (b.id === "searchbooks") return go({ screen: "concord", q: S.q.trim() });
  if (b.dataset.conc) return go({ screen: "reader", textId: b.dataset.conc, at: +b.dataset.at, flash: true, find: CONC.q });
  if (b.dataset.concmore) { const id = b.dataset.concmore; if (CONC.open.has(id)) CONC.open.delete(id); else CONC.open.add(id); return drawConcord(); }
  if (b.id === "exportbtn") return exportPanel();
  // comparisons
  if (b.id === "opencompares") return go({ screen: "compares" });
  if (b.id === "checktexts") return go({ screen: "checks" });
  if (b.dataset.checkbook) return go({ screen: "check", checkTid: b.dataset.checkbook });
  if (b.dataset.checkgo) return go({ screen: "reader", textId: S.checkTid, at: +b.dataset.checkgo, flash: true });
  if (b.dataset.checkfix) return applyCheckFix(S.checkTid, b.dataset.checkfix).catch((e) => toast(e instanceof UErr ? e.message : failMsg(e)));
  if (b.id === "newcmp") return cmpNewSheet();
  if (b.dataset.cmp) return go({ screen: "compare", cmpId: b.dataset.cmp });
  if (b.dataset.cell) return cellSheet(S.cmpId, b.dataset.cell);
  if (b.dataset.cside) return sideSheet(S.cmpId, b.dataset.cside);
  if (b.id === "cmp-addside") return sideSheet(S.cmpId, null);
  if (b.id === "cmp-addrow") return rowSheet(S.cmpId, null);
  if (b.dataset.crow) return rowSheet(S.cmpId, b.dataset.crow);
  if (b.dataset.cmove) { const [rid, dir] = b.dataset.cmove.split(":"); return moveCmpRow(S.cmpId, rid, +dir); }
  if (b.dataset.cmode) { cmpMode = b.dataset.cmode === "table" ? "table" : "rows"; try { localStorage.setItem("mg-cmpview", cmpMode); } catch {} return render(); }
  if (b.id === "cmp-gaps") { S.cmpGaps = !S.cmpGaps; return render(); }
  if (b.id === "cmp-verdict") return verdictSheet(S.cmpId);
  if (b.id === "cmp-export") return cmpExportPanel(S.cmpId);
  if (b.id === "cmp-more") return cmpMore(S.cmpId);
});
document.addEventListener("change", (e) => {
  if (e.target.id === "restore") { const f = e.target.files && e.target.files[0]; e.target.value = ""; if (f) importBackup(f); return; }
  if (S.screen !== "text") return;
  const t = S.texts.get(S.textId);
  if (e.target.id === "status" && t) { const rec = { ...t, status: e.target.value, updatedAt: Date.now() }; delete rec.rank; put("texts", S.textId, rec).catch(saveFailed); } // to the front of its new shelf
  if (e.target.dataset && e.target.dataset.tick && t) {
    const sections = t.sections.map((s) => (s.id === e.target.dataset.tick ? { ...s, done: e.target.checked } : s));
    put("texts", S.textId, { ...t, sections, updatedAt: Date.now() }).catch(saveFailed);
  }
});
document.addEventListener("toggle", (e) => {
  const d = e.target;
  if (d && d.matches && d.matches("details.branch")) { if (d.open) S.bOpen.add(d.dataset.branchId); else S.bOpen.delete(d.dataset.branchId); return; }
  if (d && d.matches && d.matches("details.term")) { if (d.open) { S.gOpen.add(d.dataset.termId); fillLinks(d); fillMentions(d); earn("term", d.dataset.termId, "met"); } else S.gOpen.delete(d.dataset.termId); }
}, true);
let qTimer;
document.addEventListener("input", (e) => {
  if (!SEARCH_BOXES.has(e.target.id)) return;
  const key = e.target.id; S[key] = e.target.value;
  clearTimeout(qTimer); qTimer = setTimeout(() => render(), 180); // the box you type in stays as it is, cursor and all (drawMain)
});

/* ---------- classics: public-domain books that come with the app ----------
   Each is added to the library once, the first time the app opens with it: its text from data/books/<id>.json ({ text,
   content }, built by tools/build_classics.py) and its cover from data/books/<id>.jpg, on the Queued shelf. mg-classics
   lists those added, so a classic you delete stays deleted; one that can't be fetched (offline) is tried again next time.
   Tests run in an automated browser, which is left out unless a test asks (addClassics(true)). */
const CLASSICS = ["classic-sophocles-antigone", "classic-plato-socrates", "classic-plato-republic", "classic-xenophon-memorabilia", "classic-aristotle-ethics", "classic-aristotle-metaphysics", "classic-aristotle-physics", "classic-lucretius-nature", "classic-seneca-dialogues", "classic-aurelius-meditations", "classic-augustine-confessions", "classic-boethius-consolation", "classic-machiavelli-prince", "classic-descartes-meditations", "classic-hobbes-leviathan", "classic-spinoza-ethics", "classic-spinoza-ttp", "classic-berkeley-dialogues", "classic-hume-treatise", "classic-hume-enquiry",
  "classic-rousseau-social-contract", "classic-kant-critique", "classic-kant-groundwork", "classic-wollstonecraft-vindication", "classic-shelley-frankenstein", "classic-douglass-narrative", "classic-marx-engels-manifesto", "classic-melville-short-fiction", "classic-mill-liberty", "classic-dostoevsky-underground", "classic-butler-erewhon", "classic-nietzsche-dawn", "classic-nietzsche-beyond", "classic-stevenson-jekyll", "classic-nietzsche-genealogy",
  "classic-bergson-time", "classic-wilde-dorian-gray", "classic-gilman-wallpaper", "classic-cooper-voice", "classic-stoker-dracula", "classic-freud-dreams", "classic-du-bois-souls", "classic-james-pragmatism", "classic-burnet-early", "classic-russell-problems", "classic-eliot-sacred", "classic-freud-pleasure", "classic-mckay-harlem", "classic-burke-sublime", "classic-schopenhauer-pessimism", "classic-lovecraft-cthulhu"]; // in historical order, the shelf's order
let classicsBusy = false;
// One classic from data/books/ into the library, queued, with its text and cover: the record, "here" if it already is, or null if
// the file couldn't be had or isn't what the app accepts. Throws if storage fails.
async function putClassic(id, now, withCover = true) {
  const r = await fetch(`data/books/${id}.json`); if (!r.ok) return null;
  const book = await r.json();
  if (!book || !VALID.texts(book.text) || !VALID.content(book.content)) return null;
  if (S.texts.has(id)) return "here";
  let cover = null;
  if (withCover) try { const c = await fetch(`data/books/${id}.jpg`); if (c.ok && /^image\//.test(c.headers.get("content-type") || "")) cover = await c.blob(); } catch {}
  const rec = { ...book.text, status: "queued", hasContent: true, pos: 0, total: book.content.length, createdAt: now, updatedAt: now };
  await idbTx(cover ? ["content", "texts", "covers"] : ["content", "texts"], (st) => { st("content").put(book.content, id); st("texts").put(rec, id); if (cover) st("covers").put(cover, id); });
  S.texts.set(id, rec); if (cover) S.covers.set(id, cover);
  return rec;
}
async function addClassics(force) {
  if (classicsBusy || !idb || S.mode !== "ready" || (navigator.webdriver && !force)) return [];
  classicsBusy = true;
  const added = [], t0 = Date.now();
  try {
    let done; try { done = new Set(JSON.parse(localStorage.getItem("mg-classics") || "[]")); } catch { done = new Set(); }
    const mark = (id) => { done.add(id); try { localStorage.setItem("mg-classics", JSON.stringify([...done])); } catch {} };
    for (const id of CLASSICS) {
      if (done.has(id)) continue;
      if (S.texts.has(id)) { mark(id); continue; } // already here, from a backup
      try {
        const rec = await putClassic(id, t0 - CLASSICS.indexOf(id)); // the earliest first on the shelf
        if (rec === "here") { mark(id); continue; }
        if (!rec) continue;
        mark(id); added.push(rec.title);
      } catch {} // offline, or the file is missing: next time
    }
  } finally { classicsBusy = false; }
  if (added.length) { render(); toast(added.length === 1 ? `“${added[0]}” was added to your library, on the Queued shelf.` : `${added.length} classics were added to your library, on the Queued shelf.`); }
  return added;
}

/* A classic's cover drawn anew (the star-field covers given paintings, 2026-11-24): a library that still holds the old bundled cover,
   byte for byte, gets the new one; a cover you chose yourself is never touched. A classic that came without its cover (the picture
   couldn't be fetched when it was added) gets it too. Runs at start, after addClassics; nothing new is stored beyond the covers. */
const OLD_CLASSIC_COVERS = {
  "classic-aristotle-metaphysics": "cf3c4a356d1ada6f4471670f0b133dcf63b30b4a27ae113a5ae86368bbe7e6ab",
  "classic-aristotle-physics": "7bf2230a51e7464f63fbb4f5d22ff14a2eb11963d912b52388a2fd1957067c78",
  "classic-augustine-confessions": "0b1a8232f795d09c987df32ee8d426be60fb2096925150bbd17fc48957f124da",
  "classic-bergson-time": "15cb96247f224c1237a2c569c095e45344c26ae649743dc679386bdcf558cecc",
  "classic-berkeley-dialogues": "e9f9007651af373bf309f4fe9af855174c2213cde0740b7610416d389c857de5",
  "classic-burke-sublime": "9293312e0b0d785c9c3b9b0bc9ddb34338ce3deab9a59acca201375cc499e2b2",
  "classic-burnet-early": "913f462f8bf3bf0b3613962ea1ff97a35c3e38815b35fdbc126a7105d4408e2d",
  "classic-eliot-sacred": "d7e1d7f38be63c158f8448cc0354a015de39c5b672d8fee0dfc488eba7425d95",
  "classic-freud-dreams": "7fcea91add2c3961ae4106c4595e8e222be5e82731477dc5a4b874b501aae94a",
  "classic-freud-pleasure": "ec4772d0e29ace87f9da4aa3e2ceac6171dc9e2af728c85cb4af739cc760b1f4",
  "classic-gilman-wallpaper": "37e34c7b5e4b280ffeab5eeaaddb43026e1d9cdea76935f7953606d1b7677af9",
  "classic-kant-critique": "c612a63a397654925da9e64d25b34bb85b162819dd34caac7fb6add7dd38562b",
  "classic-kant-groundwork": "52abc43922b79340cbadb67b1e3b54d6fe2db6ae2cb1a92d8db7fb5f884ac8a3",
  "classic-lucretius-nature": "51f36320561d75b208f70be69175031f6102657237374b58dd47bac8c340cd91",
  "classic-mckay-harlem": "021a1eaed89c21eec9783e3d2a5ebad22ea9dc4143474f44e8af5396c36aef85",
  "classic-nietzsche-dawn": "99a3bf8dc193e82864b44170915af7fde1c3f5a29d468522ced5c57f90d6e273",
  "classic-schopenhauer-pessimism": "63caadfb0504b07610bc180ac0c80d7f1080b363e6f99877ca6c297d103a175e",
  "classic-spinoza-ethics": "60a233544f3efbfba803e7da7b2839361e3356430933bc11fc5171ceb9362175",
  "classic-xenophon-memorabilia": "e30f2aac439496109a67bb3ff0c10c35a669e5d9de2a4300c59ecc13e1171e68"
};
async function refreshClassicCovers(force) {
  if (!idb || S.mode !== "ready" || (navigator.webdriver && !force) || !window.crypto?.subtle) return [];
  const hex = (buf) => [...new Uint8Array(buf)].map((x) => x.toString(16).padStart(2, "0")).join(""), done = [];
  for (const id of CLASSICS) {
    if (!S.texts.has(id)) continue;
    const have = S.covers.get(id);
    try {
      if (have) { const old = OLD_CLASSIC_COVERS[id]; if (!old || hex(await crypto.subtle.digest("SHA-256", await have.arrayBuffer())) !== old) continue; }
      const r = await fetch(`data/books/${id}.jpg`); if (!r.ok || !/^image\//.test(r.headers.get("content-type") || "")) continue;
      await put("covers", id, await r.blob()); done.push(id);
    } catch {} // offline: next time
  }
  if (done.length) render();
  return done;
}

/* ---------- boot ---------- */
// Opening never fails silently: a step that throws, or storage that takes too long to open, says so on screen.
function bootProblem(msg) {
  const el = $("#main"); if (!el || S.screen === "reader") return;
  let b = $("#bootmsg");
  if (!b) { el.insertAdjacentHTML("afterbegin", `<div class="banner" id="bootmsg" role="alert"></div>`); b = $("#bootmsg"); }
  b.textContent = msg;
}
const bootErr = (e) => { if (S.mode !== "ready" || !$("#main").childElementCount || S.renderFailed) bootProblem(`Marginalia couldn't open your library: ${(e && (e.message || e.name)) || e}. Your books and notes are still on this device. Close every copy of the app, open it again, and send this message if it comes back.`); };
window.addEventListener("error", (e) => bootErr(e.error || e.message));
window.addEventListener("unhandledrejection", (e) => bootErr(e.reason));
render();
const bootSlow = setTimeout(() => {
  if (S.mode === "pending") bootProblem("Still opening your library. This usually means Marginalia is open somewhere else, waiting for an update: the installed app and a Chrome tab count separately. Close every copy (swipe them away in recent apps, and close Marginalia tabs in Chrome), then open it again. Your books and notes are safe.");
}, 6000);
(async () => {
  try {
    idb = await idbOpen();
    S.texts = await idbAll("texts");
    S.notes = await idbAll("notes");
    S.covers = await idbAll("covers");
    S.terms = await idbAll("terms");
    S.drafts = await idbAll("drafts");
    S.compares = await idbAll("compares");
    S.paths = await idbAll("paths");
    S.wishlist = await idbAll("wishlist");
    S.mastery = await idbAll("mastery");
    S.daily = await idbAll("daily");
    await loadTrash().catch(() => {});
    S.mode = "ready";
  } catch (e) { idb = null; S.mode = "local"; S.openErr = e; }
  clearTimeout(bootSlow);
  try { render(); } catch (e) { S.renderFailed = true; bootErr(e); return; }
  try { openFromHash(); } catch {}
  if (S.openErr && S.openErr.name && !["InvalidStateError", "SecurityError", "UnknownError"].includes(S.openErr.name)) bootProblem(`Storage didn't open (${S.openErr.name}: ${S.openErr.message}). Close every copy of the app and open it again; your books and notes are still on this device.`);
  addClassics().then(() => refreshClassicCovers()).catch(() => {});
  try { USED_SEEN = usedNow(); } catch {} // what your notes already use, so only new uses are celebrated
  startCloudBackups();
  if (NATIVE) NATIVE.start();
  try { if (navigator.storage && navigator.storage.persist) S.persisted = await navigator.storage.persist(); } catch {}
})();
if (!NATIVE && "serviceWorker" in navigator && location.protocol === "https:") {
  window.addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => {}); });
}
