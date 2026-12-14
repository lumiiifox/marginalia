# Map of the code

Where everything lives and how it fits. CLAUDE.md has the rules; this file is the reference.

`index.html` is only the page's skeleton: the reader's and sheets' fixed markup, then the stylesheet and the scripts. The styles are
`css/app.css`. The app is plain scripts in `js/`, loaded in this order and sharing one global scope, so a function or `const` in one is
visible to all the others once they've loaded. Code that runs while the page loads (outside a function) may only use what earlier files
and its own file define; everything else (event handlers, rendering) runs after `boot.js` and can use anything. Moving code between files
can break that order: keep new code in the file of its area, and check with a test.

| File | What's in it |
|---|---|
| `js/native.js` | loaded first; does nothing on the website. In the Android app (`android/`) it is `NATIVE`: saving files to the phone, the daily automatic backup, and the phone's clipboard, share sheet, screen, voice, buzz and bar colours in place of the browser's |
| `js/core.js` | the app's state (`S`, `R`), the libraries loaded from cdnjs (`LIBS`), small helpers (`$`, `esc`, `plain`, …) |
| `js/storage.js` | IndexedDB (`STORES`, `idbOpen`, `put`), Recently deleted, covers, toasts and `saveFile`, backup and restore (`VALID`, `planRestore`, `applyRestore`) |
| `js/cite.js` | citations, tags, the Markdown export of notes |
| `js/import.js` | parsing PDF (and highlights from a PDF), EPUB, Word, HTML, plain text and Markdown |
| `js/library.js` | Home and Library (the shelf, your writing, the library's tools) and a book's page, with what's drawn on them (bookplates, from your margins, notes through the book, reading pace, where you left off), tags and open questions |
| `js/writing.js` | Writing (Study's essays page), drafts, comparisons, the concordance, search across books, exports and Anki |
| `js/study.js` | the glossary and Quiz yourself, guess the thinker, puzzles, the reconstruction guide, quiz sets, truth tables |
| `js/reference.js` | Look up, thinkers and branches, reading paths, disputations |
| `js/sheets.js` | navigation, the back button and the tab bar, and the sheets (forms) |
| `js/wikisource.js` | the Wikisource search and import |
| `js/bookmenu.js` | a book's More menu (another edition's pages, the paired original), the book menu and arranging the shelf |
| `js/reader.js` | the reader: layout, swipe pages and the flip, your place and jumps, reading pace, highlights and notes in the text, the pinned passage |
| `js/audit.js` | Check the text: `checkBlocks` finds what a conversion leaves (page headers as lines or inside paragraphs, paragraphs cut by a page break, broken words, note numbers with no note, gaps in printed pages, OCR debris, no chapters); `fixBlocks` fixes the safe kinds without adding or removing a block (headers hidden with `st: "hide"`, a cut paragraph becomes `c`, broken words joined), leaving passages notes or linked terms sit on (`anchoredBlocks`) alone; `applyCheckFix` saves with an Undo toast. Screens `check` (one book, `S.checkTid`: from the shelf menu's Check the text) and `checks` (Library → Your writing → Check the texts: every book with text, most to fix first, checked one at a time by `runChecks` and dropped from memory after). The Add text sheet shows `checkSummary` before saving (`#f-check`). Tested by `tests/text_check.py`. |
| `js/structure.js` | Edit → marking a book's structure, and the reader's gestures and controls |
| `js/mastery.js` | mastery: the collection earned by reading checked material, its toasts and screen |
| `js/daily.js` | Today's question on the home screen, the Daily questions screen, and your answers to them |
| `js/discovery.js` | wishlist records and forms, sourced reading recommendations, and companion books |
| `js/logic.js` | the Logic Lab: reading formulas (`lgParse`, `lgShow`), checking arguments (`lgCheck`, `lgValid`, `lgModels`), an Argument note's formal version (`n.logic`, `validLogic`, `lgRealign`, `logicMd`), and the `logic` and `lab` screens |
| `js/learning.js` | Optional research track and previous response portfolio. Each response is an ordinary draft keyed by the stable lesson id. |
| `data/course.js`, `js/course.js` | Chronological lessons and question pools, exact passage anchors, test and period gates, and assignment export. The course opens with two Foundations modules, What is philosophy? (`foundations`: the branches and a first close reading of Russell) and How do arguments work? (`arguments`: premises, validity, forms, induction, charity, and Descartes' dream argument as the passage, with the truth table and logic practice under Glossary and practice), then the Ancient period (`ancientModules`). The Ancient period runs in the order things happened, India, Greece and China side by side: `COURSE_UNITS` (data/course.js) names its stretches of time (id, period, title, when, intro), and each Ancient module carries `unit`, `era` (the dates shown), `year` (for ordering), `region` (India, Greece, China or Rome, drawn as a coloured chip by `regionChip`, `REGION_KEY`), `place`, `short` (its name in the unit's line) and `people` ([name, dates]). The overview (`courseOverview`) shows each period that has modules, its units as groups (`.cunit`: title, dates, how many passed, intro, then the rows, each with its chip and dates, `courseMeta`), and the periods still empty as one Still to come line. A module page opens with `courseWhere`: period and unit, chip, dates and place, the people, and the unit's modules as a line with this one marked. A lesson (`courseLesson`) has a table of contents (`.lesson-toc`, act `jump`, sections `ls-<i>`) and its sections numbered; a section's items are paragraphs (strings) or blocks drawn by `lessonItem`: `passage` (a quoted primary text with its citation and, when it names `book`, `sec` and `anchor`, a Read it in your books button, act `passage`), `think` (a question with the answer behind a disclosure), `steps` (an argument as numbered premises and a conclusion) and `aside` (a box on context). Question targets and cloze paragraphs sit in the string paragraphs only (`secText`). `openCoursePassage(book, sec, anchor)` adds the book if missing and opens the reader at the anchored paragraph; besides the classics, it opens short course books that are not on the shelf list (`CLASSICS`) and arrive only when a lesson's passage is opened: `data/books/course-upanishads.json` (Müller, SBE 1 and 15: Chandogya VI.1, VI.12–13; Brihadaranyaka II.4, III.4) `data/books/course-analects.json` (Legge: chapters from Books I, II, III, VII, XII, XIII, XIV and XV), `data/books/course-buddha.json` (Sujato, CC0: SN 56.11 and MN 63, with omissions marked), `data/books/course-plato.json` (Jowett, from the Standard Ebooks text: passages of the Protagoras, Gorgias, Theaetetus and Symposium) `data/books/course-laozi.json` (Legge’s Daodejing, SBE 39, seventeen chapters), `data/books/course-zhuangzi.json` (Giles, 1889, five passages, his commentary left out), `data/books/course-mencius.json` (Legge’s Mencius 1A1 and 1A7, from Wilson’s Chinese Literature), `data/books/course-schools.json` (Diogenes Laertius in Yonge’s translation, 1853: Diogenes the Cynic, Zeno, Pyrrho, Epicurus’ Letter to Menoeceus and Principal Doctrines; Epictetus’ Enchiridion 1, 3, 5 and 8 in Long’s; Sextus Empiricus, Outlines of Pyrrhonism I, chapters I, IV–VI, XI–XIII, the opening of XIV and XV, in Mary Mills Patrick’s, 1899) and the older `course-notself.json`, all added without a cover. A course book stored before its lessons grew is replaced when a lesson asks for a passage it lacks (`refreshCourseBook`, course-* books only: the record keeps its status and reading position). A module is open when it comes no later than the first one not yet passed, or has been passed (`courseAvailable`), so a module added earlier in the course never locks one already passed. A module page's step bar has four steps, Learn, Notes, Read (optional) and Test, the last two opening once the notes are done; Next appears only once the module is passed. Overview rows come from `courseRow` (open, passed or locked, each with a small brass mark drawn in SVG); styles under "The course" in css/app.css use the app's paper, ink, leather and brass colours. A lesson ends in Write lesson notes (`courseNotes`, step `notes`): the lesson's section headings as an outline, a prompt for your own words under each, and the second question of each pair in `COURSE_BANK` (`notesQs`) under its section (`q.s`); a right answer is recorded as mastery `course:<id>:n<q>` and added to the notes, a wrong one set aside with the section to reread (`NOTES_WRONG`, this sitting); then Fill in the blanks: two of the lesson's own paragraphs per module (`COURSE_CLOZE` in data/course.js: section, paragraph, the exact words left out) with a gap for each (`clozeHTML`, `clozeInput`); a word matching the lesson's (case, accents, punctuation and a leading article aside, `foldAns`) turns into text, a wrong one is marked on Enter or leaving it, the words can be shown shuffled, and a finished paragraph is recorded (`course:<id>:c<k>`) and added whole to the notes under its section. Every question and paragraph done (`notesDone`) opens Finish notes and continue. The notes are a draft, `course-notes-<id>` (`saveNotes`; typing saves quietly, `quiet`, so the screen isn't redrawn under the cursor). The test (`courseTest`, `startCourseTest`) is ten questions, each `[module id, index]` in `COURSE_BANK` (four options each, the first right, shown shuffled): eight from this module, one per concept pair (a first test the first of each pair, the one the notes didn't ask; a retake either of each pair at random), and two review questions from earlier modules already passed (`reviewPool`: those never yet answered right first), labelled Review · the module's title; the first module, with nothing before it, asks ten of its own. Eight right passes. Once answered, the right option and a wrong one chosen are marked in words and colour (`is-right`, `is-wrong`, `.ans-mark`); a right answer is recorded under its own module (`course:<id>:q<n>`), and Read the supporting sentence opens that module's lesson. The attempt is kept in localStorage (`mg-course-v1:<id>`); one saved before review questions (bare indices) still loads, one whose option orders no longer fit is dropped. The options' audit is `tests/audit/course-questions.json`. The lessons' factual audit is `tests/audit/course-lessons.json`. Study's Lesson notes card (`opennotes`, subtitle `lessonNotesSub`) opens `lessonNotesView` (screen `lessonnotes`): each module's notes draft in course order, marked Finished once the lesson is done, each row opening the draft. |
| `js/boot.js` | events for the whole app, the classics (`CLASSICS`) and starting up |

## The Android app

`android/` builds Marginalia as an Android app (an APK) from the same files as the website: no web build step, and the web code
stays the one source. GitHub builds it on every push (`.github/workflows/android.yml`), tries the test copy on an Android emulator
(`android/ci/smoke.py`), and on `main` publishes it as a Release (`app-<number>`, the newest at
`releases/latest/download/Marginalia.apk`). How to build it elsewhere, the signing key and what to keep safe: `android/README.md`.

- The shell (`android/app/src/main/java/…/marginalia/`): `MainActivity` shows the app's files in a WebView at
  `https://appassets.androidplatform.net` (`WebViewAssetLoader`, files copied into the app by `copyWebApp` in `app/build.gradle`),
  sends every other address to the phone's browser (`openOutside`), opens the phone's file picker for `<input type="file">`
  (`onShowFileChooser`, `mimeTypes`), steps Back through the page's history and puts the app away on the first screen, and opens the
  page again if Android stops it. `OfflineCopies` keeps the fonts and cdnjs libraries the page loads in the app's storage (the
  service worker's job on the website). `Documents` writes files to the phone's Documents/Marginalia through MediaStore.
  `Bridge` is `window.MarginaliaNative`.
- The page's side (`js/native.js`, `NATIVE`, null on the website): `NATIVE.save(name, blob, type, kind)` sends a file in base64 pieces
  (`begin`, `append`, `finish`) and resolves when the phone calls `NATIVE._done`; `saveFile` uses it, so Save backup and every export
  land in Documents/Marginalia. `NATIVE.autoBackup(force)` writes `backupData()` as marginalia-auto-backup.json at most once in 20
  hours (`mg-native-auto` in localStorage), never for a library that is only the untouched classics and questions shown but never
  answered (`worthKeeping`); the JSON is written into a Blob a few megabytes at a time (`backupBlob`, the same text as
  `JSON.stringify`), and the phone keeps the one before as marginalia-auto-backup-previous.json (`Documents.saveAutoBackup`). It runs
  when the app is put away, or after a minute without a touch while it's open (checked every five minutes; `NATIVE.start`, called
  by boot.js). `navigator.clipboard`, `share`, `canShare`, `vibrate`, `wakeLock`,
  `speechSynthesis` and `SpeechSynthesisUtterance` are replaced by the phone's own; the status bar takes the theme-color for the
  theme in use (`barColor`). In the app, boot.js registers no service worker, the backup footer shows the app's version and the last
  automatic backup (`#autobackup`), and the automatic GitHub backup setup says the token stays in the app's own storage.
- Tests: `tests/native.py` (the page's side, with a pretend phone, in the normal test run) and `android/ci/smoke.py` (the real app on
  an emulator, in the Android workflow).

Each entry below names its functions; `grep -n` over `js/` finds them.

- Storage: `STORES`, `idbOpen`, `put`, `del`, `idbTx`. `put` changes the copy in memory before writing, so two saves of one record in quick succession build on each other; a failed write puts the old copy back. Restore keeps a book's shelf place (`keepRank`) whichever copy wins. Backup export and restore follow. The `trash` and `trashlist` stores (version 8) are Recently deleted: every delete of a book, note, draft or comparison goes through `trashAndRemove`, filing the removed records as one entry in `trash` and its summary in `trashlist` (on a full device nothing is removed: `noRoom` asks, and only a confirmed Delete permanently runs `removeForGood`). Only `trashlist` is read at start (`loadTrash`, which also clears entries past `TRASH_DAYS`). `restoreTrash` puts back only records missing from the library (`putBackMissing`), never over one that came back another way. Neither store is backed up. The `files` store (version 7) holds
  original PDFs kept for the printed page, by text id; it is never loaded at start and never backed up (`keepPdf`, `pdfDoc`).
  A text's `pdfLabels` are its PDF pages' labels, used to find the PDF page for a printed page number.
  The printed page panel (`printedPagePanel`, `printedInto`, `drawPdfPage`) keeps its page and size in the panel (`st`), set at the tap, so
  quick taps each count; a request superseded by a later one stops (`box._ask`, the render task cancelled); sizes 1×, 1.5×, 2× and 3×
  (`PP_ZOOMS`), drawn sharp up to `PP_MAX_PX`; each page's working data is let go (`page.cleanup`), and the PDF closes when you leave the
  book (`resetReader` → `closePdf`). In the dark theme the page is shown dark (`.ppwrap.dim`, colours turned round), changed with Dark
  page / Light page and kept in `mg-ppdark`. Tested by `tests/printed_page.py`.
- Highlight colours and underlining (`HL`, `KIND_HL`, `hlOf`, `hlClass` in core.js; a note's optional `hl`): nine bright colours
  (yellow, orange, red, pink, purple, blue, teal, green, grey, the `--hc-*` tokens, the same in both themes, each with dark ink
  `--on-mark` at 7:1 or better) and `underline` (a 3px line, `--uline`). Each kind has its own colour (`KIND_HL`: passage yellow, gloss
  green, question blue, objection red, argument purple) until you choose another; `hl` is stored only when it differs from the
  kind's, so a new kind's colour follows unless you chose one. In the selection bar, Highlight uses the last choice (`HL_LAST`,
  localStorage `mg-hl`; the button reads Underline after underlining) and the swatch beside it (`#selsw`) shows all ten (`#selpal`,
  `data-hlpick`, the bar's `picking` class); Edit note has the same choice for every kind (`#n-hl`). An Underline or Squiggly
  annotation from a PDF comes in underlined (`under` in `marksOnPage`). Overlapping notes are all drawn (`inlineMarks`): each
  stretch gets one mark whose fill is the innermost filling note, `uline` added where any note underlines, and a tap there opens the
  innermost note. Drawn on the text's marks, Your notes rows, note cards and draft items; `VALID.notes` takes `hl` as a string.
  Tested by `tests/highlights.py` and `tests/reader_details.py`.
- Selecting in the reader: the bar's Whole sentence (`selectSentence`, `sentenceStart`, `sentenceEnd`, `ABBR`; `pointIn` and
  `textNodesOf` turn a block's offsets back into a place in its text) grows the selection to the sentence it touches, and again to the
  next, from the next paragraph when this one ends; a paragraph split over pages is taken up to this page's end; past a footnote the
  next sentence is selected on its own (one selection would take the note's words in), unless the two are one paragraph drawn whole
  over a printed page; a sentence running on over a printed page is taken to its end there; at the book's end it says so. Copy (`copySel`)
  puts `R.sel.text` on the clipboard. The bar moves to the top of the screen when the selection runs low (`placeSelbar`, `attop`).
  Tested by `tests/highlights.py`.
- Highlights from a PDF (`readPdfMarks`, `marksOnPage`, `findMark`, `addMarks`; offered after a PDF import by `offerMarks`, and from a book's More →
  `marksSheet`): Highlight, Underline and Squiggly annotations become passage notes with the book's own words and an `anchor`, the comment as
  the gloss; `bookIndex` matches typographic variants, `findMark` prefers the mark's own page. `pdfOpen` starts PDF.js for both this and `parsePDF`.
- Wikisource (Add text → Or find a public-domain text on Wikisource; a reading path's `ws` search via `data-wsfind`): `wsSearch`, then `wsFile` fetches the
  work and its subpages (from `ws-summary`, else links under the title, in order; contents pages' own subpages in place, up to `WS_MAX`) through the
  MediaWiki API with `origin=*`, cleans each with `wsClean` (drops `ws-noexport`, page numbers to page breaks, references to notes) and hands one
  HTML file, with `marginalia:*` metas for translator, year and language, to the ordinary importer. Stored like any import, so it reads offline.
- Another edition's pages (`t.conc = { label, pairs: [[this page, other page]] }`, `CONC_MAX`; book's More → `concSheet`): `concPage` gives the other
  edition's page (exact at a pair, in proportion between and beyond, `back` for the reverse); `concLabel` in the reader's footer (`updatePg`),
  on note cards and in the Markdown export; Go to page takes "Minuit 34". Checked by `VALID.texts`.
- A book and its original (`t.pair`, the other book's id, kept on both by `setPair`, which unpairs an old partner; book's More → `pairSheet`): in the
  reader, `#rnav-pair` under the page number (`pairName`: "In the French") opens `pairPanel`, the matching passage by `pairSpot`: chapter by chapter
  when both have the same number of chapters (`chapterHeads`), else through `t.conc` pages, else in proportion (`textCum`), from the middle of
  your paragraph; Earlier and Later, then Open it there. A pair pointing at a missing book is simply ignored (`pairOf`).
- Reading pace (`t.days = { "YYYY-MM-DD": [seconds, words] }`, up to `DAYS_MAX` days): `savePos` counts time between turns or scrolls (`paceTick`,
  a pause over `PACE_GAP` counts as `PACE_GAP`, nothing while hidden) and words when your place moves on by up to `PACE_JUMP` (`paceRead`,
  `wordCum`); visits and jumps add none. `withPace` writes from `PACE`, this run's copy per book, so overlapping writes lose nothing; `savePos(true)`
  on leaving the reader or hiding the app writes the time even without a move. `days` is in `ACTIVITY`; a restore keeps the larger of each day's
  figures (`withDays`, inside `withReading`). The book's page shows it (`paceHTML`, `paceOf`): the last `PACE_SHOWN` days, words a minute and
  minutes a reading day over `PACE_RECENT` days, and the time to the end before the back matter.
- Libraries from cdnjs (`LIBS`, `need`, `loadScript`, in core.js): each file is loaded with its SHA-384 from `LIB_SRI` and CORS, so the
  browser refuses changed bytes; PDF.js's worker is fetched with its hash and started from the checked text (`pdfWorker`, used by
  `pdfOpen` and `pdfDoc`), else PDF.js runs in the page from the checked worker file, else opening the PDF stops. `sw.js` fetches again a
  library it saved before the checks (opaque), since a CORS request can't use it. Tests that set `LIBS` to local copies carry no hash.
- Content security policy (the meta tag at the top of index.html): scripts only from the site and cdnjs, workers from the site or a blob
  (PDF.js's checked worker), styles and fonts from the site and Google Fonts, pictures from Wikimedia Commons, requests to cdnjs, GitHub
  (automatic backups), Wiktionary and Wikisource; no plugins, no script run from text. Every test but `tests/csp.py` runs with it off
  (`bypass_csp`), since Playwright's waiting helpers run text as script; csp.py waits from Python and walks every outside call. The
  scripts in index.html are `defer`red: with a policy in the page Chrome stops fetching ahead, and plain scripts loaded one at a time.
  Tested by `tests/integrity.py` (the real files on GitHub's runners).
- Citations: `CITE_STYLES`, `citeAt`, `bibEntry`, `bibtex`.
- Import/parsing:
  - `dropMarginRefs` (a scholarly edition's margin references, Kant's A/B pages or Stephanus and Bekker numbers, taken out before lines
    are built, by `MARGIN_REF` and their place beside the text column; generated `margins` book)
  - `sourceSpaces` (a scanned book's OCR layer whose words overlap: the spaces the PDF itself holds, read from the page's glyphs with
    `getOperatorList` and put back item by item, and spaced-out titles spelled as the source has them; tried on the first 12 pages with
    text, kept up only where it changes something; tested by the generated `ocrlayer` book in `tests/pdf_import.py`)
  - `linesOf` (an item joins a line when it sits near the line or near any item on it, so a word OCR set a few points high stays in
    order) and `unmerge` (PDF lines; scans' merged words)
  - `parsePDF` (per-page body size; a part's title page of two or three lines is a heading, measured by the book's line spacing; a title
    in large type at a chapter's start is never taken for the running head it repeats; a lone page number before a title ends no
    sentence (generated `parttitle` book); a list item's run-over lines hanging under its number continue it (`PDF_LIST`, `curList`;
    never a quote), generated `listbook`; in a quotation a line stopping far short of the margin without ending a sentence is a line of
    verse, joined by " / ", kept only while every part is one printed line (`proseSlashes`, `segs`); a paragraph the layout split
    between quotation and prose, a piece ending mid-sentence then the other kind, with a page break between or not, is mended into one
    paragraph, verse excepted (`mendSplits`, after the pages; checked directly in `tests/pdf_import.py`); a top or bottom line carrying
    the page's own number is a running head however seldom it recurs, generated `headed`, roman numbers too (`romanVal`; a page after a
    roman-numbered one carries the count on); a footnote that recurs word for word ("3. Ibid., 30.") is never a running foot (`noteLine`);
    a line's end is joined reading its last 120 characters only (`joinLine`), keeping a compound's hyphen when the word before already has
    one or is self-, non- or quasi- (`KEEP_PREFIX`) and the second half is a word the book uses on its own (so "Merleau-Pon-/ty" and
    "self-/ish" join), a suspended hyphen's space only before a conjunction and a compound ("pre- and post-war") or, in German, "und" and
    a noun, and a range's hyphen ("1670-1677");
    all tested by `tests/pdf_book.py`; a letter-spaced running head ("s a d i e p l a
    n t") counts as one word when matched loosely, compared in the same form as the recurring heads (generated `spaced`); a title the
    book's contents lists (`tocTitles`, from front lines "title 12") is a heading wherever a line set apart reads as it, in any case and
    at any size, and a contents entry is never joined to the next (generated `lowtitles`); on front pages a line running on in lowercase
    at its size is joined to the one above, generated `bio`; page numbers, headings (in a book with no outline of its own, a short line
    set in bold at the text's size, standing apart or after a finished sentence, is a heading, its run-over line too; faces are bold by
    their names, `BOLD_FACE`, read on at most `FONT_LOOKS` pages; never where over 30% of the text's lines are bold; a line's `bd`;
    generated `boldheads` book), lost hyphens (a justified line ending a hyphen's width short, joined only when the book has the joined
    word or neither half is a common word (`WHOLE_WORDS`) or a word found elsewhere; generated `lineends` book); `GAP` marks words OCR
    left blank as "[…]")
  - `ocrRepair` (scans only, gated by `ocrSigns`: split and misread words corrected against the book's own vocabulary, dashes, note
    numbers, split numbers, "[illegible]")
  - `domToBlocks` / `parseHTML` (EPUB, DOCX: list items keep their markers (`listMark`), a `<br>` is kept as " / " where the lines are
    short (`brLines`, `BR_MARK`), note references set as links are superscripts, a note's link back is dropped unless it is its number,
    a table's row is one line, cells apart by " · ")
  - `parsePlain` (Markdown: front matter's title and author, list markers, hard line breaks as " / ", footnotes `[^n]`, pipe tables,
    quote paragraphs; plain text: verse kept line by line when its lines are much shorter than the file's (`wrapW`), lists split into
    items, table rules dropped; both: `smartQuotes`). Text files are read in the encoding they were saved in (`readText`: UTF-8, UTF-16
    by its mark, an HTML file's own charset, else Windows-1252); bytes that read as control codes are another kind of file and refused
    (`looksLikeText`). Tested by `tests/text_import.py`.
  - When an import fails it says why in plain words (`UErr`): an empty file; a PDF, EPUB or Word file that is damaged or cut off (PDF.js's
    `InvalidPDFException` and kin, JSZip or Mammoth failing); a file that isn't text; an unknown type. Saving a new book
    (`saveNewText`, wikisource.js) writes its text, record, cover and kept PDF in one transaction, as does replacing a book's text
    (`fileSheet`), so a save cut off by closing the app or a full disk leaves the whole book or none of it. The same file imported again
    (`sameText`: as many paragraphs, each of the same kind and words; marked headings and section links ignored) is pointed out when
    it is read and on Save, and a second Save adds the copy. Tested by `tests/import_failures.py`.
- The glossary as the app sees it (`allTerms`, study.js): built-in entries with your own and edited terms, alphabetical (`TERMS_ORDER`).
  Kept in `TERMS_CACHE` until a record in `S.terms` changes (compared by identity each call, so put, delete and restore all show at
  once); each call gets its own copy of the list, the entries frozen. Tested by `terms_cache` in `tests/study_tools.py`.
- The tab bar (`#tabbar` in index.html; `drawTabs`, `goTab`, `TAB_OF`, in sheets.js): Home (`library`), Library (`shelf`), Study (`study`)
  and Reference (`reference`), labelled, the current one marked `aria-current`; every other screen belongs to one of them (`TAB_OF`).
  Hidden in the reader, and on a touch screen while a text field has the cursor (`body.typing`; it comes back 400 ms after the cursor leaves, so a tap that moved the cursor lands where aimed). A tab already in the history is
  stepped back to through `history.go`, so the phone's Back keeps working and tabs don't pile up; Home is always the first step.
- Home (`libraryView`), the reading session, top to bottom: backup warnings (`banner`, `cloudBackupWarningHTML`); search (`#q`,
  `searchHTML`: books, glossary, notes, and Search inside your books); Continue reading (`continueHTML`, `continueBook`: the
  unfinished, non-example book with the latest `readAt`, one large button opening the reader at your place via `data-continue`, with
  the page and chapter there (`homePlace`, loading the book's text once, `HOME_LOADING`), your line for next time and the book's page as
  a text link; labelled Currently reading); On your shelf (`shelfStripHTML`, `SHELF_STRIP`: up to ten other books in the shelves'
  order, a strip of covers on one plank that scrolls sideways, each opening its book's page; holding and arranging stay on Library);
  Today's question (`dqCardHTML`, daily.js); one open Question note of yours from that book in your words, newest first (`bookQuestion`, `bookQuestionHTML`); From
  your margins. With books but none started, Choose a book (`chooseHTML`: a shelf row, unfinished first); with an empty library once
  loading is done, Add your first text and Restore a backup. Sections with nothing to show are left out.
- Library (`shelfView`, the `shelf` screen): the shelves (`shelvesHTML`, `shelfRowsHTML`, `shelfBookHTML`), Add text, Wishlist and
  Reading recommendations as text links, Your writing (`writingHTML`: Drafts, Comparisons, Open questions, Search inside all books,
  tags), then the library's tools (`backupView`: backup, automatic backups, restore, export, Recently deleted).
- Study (`studyView`, the `study` screen): Learning (the course card), then Writing (Your essays, New essay; below), then Practice: Lesson notes, Mastery (with its meter), Reading paths, Disputations, the Error log (below), Logic Lab,
  Puzzles, Quiz yourself and Bookplates, each opening as before. `.noteacts.boxed` sets a row of bordered buttons on the text's edge. Tested in
  `tests/smoke.py` (Home's contents, the tabs and Back, every way out of Library, each Study entry opening).
- Tap areas (end of css/app.css): button chips, text links (`button.src`), the toast's button, the recommendations' source links and the
  small summaries get an invisible `::after` layer reaching past what's drawn, so a tap reaches 32px or more with nothing on screen moving;
  only buttons get one, so a plain label never takes a tap meant for its neighbour. Tested by `tests/tap_targets.py`.
- A note card's actions (`noteHTML`): Show in text, Edit, and Resolve on an open question, in one row; Cite, Add to draft, Reopen and Follow up under More (`data-noteacts` toggles `.acts-open` on the card in place, no redraw; Less folds them). Tested in `tests/followups.py`.
- Home search results: books, the glossary, then matching notes newest first, the first `SEARCH_FIRST` (12) with a Show all button (`#allhits`, `S.qAll`: the search it was pressed for, so a new search starts short). Tested in `tests/search_box.py`.
- Search boxes (`SEARCH_BOXES`: home, a book's notes, glossary, thinkers, the reference list): typing redraws the results 180 ms after the
  last key, and any redraw while a box has the cursor (a save's included) goes through `drawMain`, which replaces everything around the
  box and keeps the box itself, so the cursor, a selection and a word the keyboard is still composing stay put; when the new screen has
  no box in the same place it is drawn whole and the cursor put back. Tested by `tests/search_box.py`.
- Views: `render` dispatches to `libraryView`, `textView`, `tagView`, `questionsView`, `draftsView`/`draftView`, `comparesView`/`compareView`, `concordView`, glossary, branches and `thinkersView`. The Reference tab opens
  `referenceView`: Term of the day, then every term, branch or thinker as one list (`S.rk` picks the group, `S.rq` searches), each row opening its entry
  and each group linking to its full screen.
- Data: reference content lives in `data/`, loaded by plain `<script>` tags before the app script: `data/glossary.js` (`GLOSSARY`),
  `data/thinkers.js` (`THINKERS`), `data/branches.js` (`BRANCHES`). Edit entries there, not in `js/`. `LINKS`, `THINKER` and `BRANCH`
  are built from them in `js/`. A new data file needs its `<script>` tag in index.html and its path in `SHELL` in `sw.js`.
  An entry's optional `img` (`figHTML`) is a public-domain Wikimedia Commons file, loaded from Commons when online and not cached
  by the service worker; a picture that fails to load removes its figure, so offline the entry simply shows without it.
  A glossary term's optional `fig` names one of `FIGURES` (end of `data/glossary.js`): a diagram drawn as SVG, shown by `diaHTML` in the
  app's colours and offline. Give each marker id a per-figure suffix, since closed entries hide the SVG that defines it.
- A branch article's sources by section: `xs` on the entry, `{ "<heading>": [{ src, srcName }] }`, drawn by `sectionSources` as one line under
  that section (SEP and IEP shortened in the line, full name on hover). A heading key must match a heading in `x` (tested by `tests/study_tools.py`).
- Citation design (owner's decision, 2026-10-21): sources sit under each section, never between sentences; compact SEP/IEP labels with the
  full name behind the link; subdued but WCAG AA, 24px tap targets; a source may recur across sections it supports, never twice in one.
  Sections get sources only as part of an article's audit, aiming at full traceability: every verified claim's deciding source listed
  under its own section (unverified claims reported apart).
- Citations into a classic (`xr` on a branch entry names one style in `PASSAGE_STYLES`, or a list): each style has the classic's `book`, an
  `item` pattern for one reference and a `find(B, groups)` for its block. Now "spinoza-ethics" ("(I, Proposition 17, Corollary 2)", "(I, Appendix)", "(III, Preface)", and the standard notation "(E1p17c2)", "(E1p8s2)", "(E2d7)", read by its `canon` through `canonRef`; found by the
  book's own labels in `spinozaBlock`), "nietzsche-genealogy" ("(GM II §12)"), "nietzsche-beyond" ("(BGE §260)"), "aristotle-metaphysics" ("(Met. V.2)": book and chapter), "aristotle-physics" ("(Phys. II.3)": book and chapter; links.py checks that "Physics" inside "Metaphysics" is not taken for it), "aristotle-ethics" ("(NE I.7)", or with a Bekker number, "(NE II.6, 1106a36–b7)": only those listed in `NE_BEKKER`, each opening the paragraph in its chapter that holds its words, since Peters prints no Bekker numbers; the table notes the scholar each line comes from, and the audit how it was checked against Bywater's Greek), "rousseau-social-contract"
  ("(SC I.6)"), "hobbes-leviathan" ("(Lev. XIII)"), "hume-treatise" ("(T 1.4.6)", "(T App.)" for the Appendix), "hume-enquiry" ("(EHU IV.2)"), "descartes-meditations" ("(Med. VI)", "(Disc. IV)"),
  "plato-republic" ("(Rep. V)"), "plato-socrates" ("(Apology)"), "plato-republic-st" and "plato-socrates-st" ("(Rep. 433a)", "(Phaedo 74c)",
  "(Euthyphro 10a)", "(Apology 21d)": only the Stephanus numbers listed in `PLATO_ST`, each found by words of its passage inside its own dialogue
  (`stephBlocks`; a section of short exchanges lists several blocks and opens the first), since Jowett prints none; each was matched to Burnet's Greek), "xenophon-memorabilia" ("(Mem. IV.6)", or a section, "(Mem. IV.6.4)": only those listed in `XEN_MEM`, found by words of their first block in the chapter, since Dakyns prints no section numbers; each matched to the Greek sections Perseus marks), "kant-groundwork" ("(G II)"), "kant-critique" ("(A26/B42)", "(Bxvi)": only the A/B pages listed in `KANT_AB`, each found by
  words of its passage, since Meiklejohn prints no A/B numbers; the table notes where each number comes from), "marx-engels-manifesto" ("(CM I)"), "du-bois-souls"
  ("(Souls I)", "(Souls Forethought)"), "mill-liberty" ("(OL I)") and "russell-problems" ("(PP VII)", a chapter of The Problems of Philosophy), all but Spinoza's found by headings (`headPath`). `passageLinks` turns a bracket into links
  when every "; "-joined item matches one style; anything else stays text. `openPassage` opens the classic there, adding it back if deleted.
  A reference added to an audited article is checked against the bundled edition and logged in its audit record. Tested by `tests/links.py`.
  A glossary entry takes `xr` the same way (`termHTML`, `fillLinks`): the Hume entries cite "(T 1.3.14)" and "(EHU VII.2)" in their text, and
  `tests/links.py` checks that each opens its section and each quotation before one is that section's words (for a Kant page, the
  paragraph found and the notes printed after it); the Kant entries cite "(A491/B519)", and every `KANT_AB` page must find its passage. The Aristotle entries (eudaimonia, virtue-mean, phronesis, akrasia) cite "(NE VI.12, 1144a7–8)", and every `NE_BEKKER` number must open a paragraph in its own chapter. The Plato entries cite Stephanus numbers, and every `PLATO_ST`
  reference must find all its blocks (a quotation is checked against all of them).
- The classics named in the reference pages (`CLASSIC_NAMES`, `classicHits`, in reference.js): a bundled classic's title in an article
  (through `branchLinks`), a thinker card (`classicParas`, key works) or a glossary entry (its note and source line) links to the book
  (`data-classic`, `openClassic`, which adds a deleted classic back first). Full titles match anywhere in their own capitals; short ones
  (`own`: "the Ethics", "Meditations", "Groundwork") only on the author's card; `pre`/`post`/`notPost` guard look-alikes such as the Dutch
  Republic. A classic's page lists where it is named or cited (`classicMentions`, `classicMentionsHTML`, drawn by `mentionsHTML`). Tested by
  `tests/links.py`. A new classic needs its entry in `CLASSIC_NAMES`.
- A glossary entry's source line (`sourceLinks`, `SRC_LOCS`): each bundled classic's title links to its page, and each locator after it
  ("Ethics I, Def. 3", "III, Props. 6–9, 11 Schol.", "Leviathan (1651), ch. 13", "Treatise … I.iv.6", "§§13, 36") to that passage in the
  classic's citation style; a short title counts after its author's name ("Spinoza, Ethics"); a range links its first number; a locator the
  bundled edition can't be found by stays text. Tested by `tests/links.py`.
- Audits of the articles: `tests/audit/<id>.json`, one record per sentence with each claim's verdict and source (see `tests/audit/README.md`).
  An audit's fixes ship only after an independent second review.
- Audits in place (owner's decision, 2026-10-23): an audit corrects the article as it stands: it fixes what the sources contradict,
  cuts what no source supports (and empty or contrastive hedges), merges duplicate sections and adds section sources (`xs`). The
  record keeps a verdict on every old sentence (`sentences`) and the shipped text sentence by sentence (`new_text`). Fixes ship once
  the independent review passes, without waiting for the owner. Work in batches of about three articles, taking them from
  `tests/audit/QUEUE.md`. 
- A branch written as an article: when any paragraph of its `x` starts with a heading line (heading, newline, text), `branchesView` draws
  each such paragraph as a section, and `branchLinks` links the first mention of each thinker, glossary term and classic (its candidates built
  once per array of terms and thinkers, `linkSet`). Glossary entries and thinker cards link the same way, never to themselves (`refParas`;
  an entry's text when it opens, `fillLinks`) (accents ignored; names under five
  letters in exact case; `LINK_FULL_ONLY` names, such as Said and Land, only in full; a name two entries share never links).
- Quiz yourself (`quizPanel`, from the glossary, Reference and Study): questions made from `allTerms()` definitions
  (only checked entries, `isCheckedTerm`, and checked thinkers' works unless Include unchecked entries, `QZ.all`, is on; a shared set
  is quizzed as sent; Name the fallacy says how many fallacies are unchecked) (the term blanked out by `maskTerm`: its names, title and bracketed other name with their inflections and the words formed from them by
  `MASK_DERIVED`'s suffixes, accidental, Daoists; a single word of a longer name only with its inflections, so a clue keeps its sense;
  tested over every entry in `tests/smoke.py`) and `THINKERS` key works (`worksOf` leaves out works by other authors); nothing is stored.
  Argument puzzles (from the Logic branch, `argModes`): Name the fallacy uses each fallacy's `ex` examples, never offering a `FAL_NEAR` pair
  together; Valid or not? (`validQuestion`) makes random arguments, checked by `ttCheck`, about half valid.
  Missing premise (`missingQuestion`): a valid argument less one premise; wrong options each have a counterexample. Put the steps in order
  (`stepsPanel`, `ST`): a shuffled modus ponens chain, checked exactly, with the proof written out.
  How to reconstruct an argument (`reconPanel`, from the Logic branch; `RECON_STEPS` also fold out under an Argument note's premises): steps, a worked
  example (`RECON_EXAMPLE`) and sources.
- Quiz sets to share (`setMaker`, from Quiz yourself; `setLink`, `readSet`): chosen terms travel in a `#set=` link as base64url JSON (built-in ids,
  and your own or edited terms in full, within `SET_LIMITS`); `openFromHash` at start and on `hashchange` opens the quiz with `QZ.set`, or a
  `#path=` link's reading path, then cleans the address. Nothing stored.
- Today's question (`js/daily.js`; `DAILY_QUESTIONS` at the end of `data/branches.js`; `dqCardHTML` under Continue reading, `dqToday` by
  `dayNumber`, in list order): the question, whose words its passage are (`who`), the passage with links (`xr`), Write an answer and Keep for
  later. Each question shown is stored in the `daily` store (IndexedDB version 12) under its id once a day (`dqMarkSeen`, after drawing):
  a copy of the question, `first` and `seen` (local days), `kept`, `answer: {at, day, x}` and `followups` (Answer again, dated). A second
  visit the same day changes that day's words (`dqWrite`). `dqPanel` is one question's entry (source, answers, what to look at on a second
  attempt, its path); `dailyView` (the `daily` screen, Study → Daily questions) lists every one seen; kept ones show in Open questions
  (`dqKeptHTML`); home search matches the question, its thinker, work, topic and your answers (`dqSearch`, `dqSearchHTML`). Backed up
  (backup version unchanged: the store is an added key); restore checks with `validDaily` and joins both copies' days and follow-ups
  (`withDaily`; `seen` counts as activity). Eighteen questions (Plato and Aristotle); content audits: `tests/audit/daily-questions.json`
  (the first three) and `tests/audit/daily-questions-2.json` (the other fifteen). Tested by `tests/daily.py`.
- Term of the day (`termOfDay`, `todHTML`, at the top of Reference when nothing is searched): one of the checked entries (`TOD_POOL`: `GLOSSARY` in `VERIFIED_TERMS`) a day by
  `dayNumber`, in an order shuffled once per round so every one comes up before any repeats; your edit of it if you made one. Nothing is stored.
- Hear it (`sayBtn`, `sayIt`, `CAN_SAY`): on a glossary term and a thinker's card, the phone's own voice (Web Speech API, English) says the name;
  no button where the device has no voice.
- Flashcards for Anki (Export → `ankiRows`, `ankiFile`): tab-separated text with Anki's import headers (2.1.54+), HTML fields made safe by
  `ankiCell`; "mine" is your notes, the terms you added or edited and your looked-up words, "glossary" every entry.
- Connections between thinkers (`CONNECTIONS` at the end of `data/thinkers.js`; `connectionsHTML` on both thinkers' cards, `CONN_KINDS`,
  `connectionsOf`; `from` and `to` are an id or a list, `connFrom`/`connTo`, so co-authors act together and each co-author's card says "(with …)"): each has a kind (influence, critique, reinterpretation), a one-sentence claim, `text` (what the primary texts show: a
  reference into a bundled classic, opened like an article's, or where the words were checked) kept apart from `reading` (what named
  scholarship argues, with its source). Every connection has a reading and a passed independent review in `tests/audit/connections.json`;
  a "drew on" entry in `THINKERS` may rest on one. Tested by `tests/study_tools.py` (`connections`).
- A term's thinkers in time (`termTimeHTML`, in each glossary entry): the term's `p` on one scale, in order of birth. A thinker's card goes
  two steps along "drew on" (`lineageSteps`: Further back, Further on), long rows folded by `foldChips`.
- Your notes through the book (`spreadHTML`, on a book's page under Where you left off): notes by `at` in `SPREAD_BINS` stretches of `t.total`,
  chapter lines once the text is loaded, a dot at `t.pos`; a bar goes to its first note. Nothing stored.
- Fallacies: glossary entries with `fal` ("formal" or "informal"), listed in the Logic branch by `fallacyCatalogHTML`. A formal one's entry opens
  the truth table on its example (`TT_TERMS` maps an entry to one of `TT_EXAMPLES`), and `ttExampleOf` offers the entry back from the table.
- Reading paths (`PATHS` at the end of `data/branches.js`; `pathsView`, the `paths` screen, from Study and a branch's entry via `pathsFor`):
  steps through the classics by book id and section ids. `readStep` opens the reader at the step's first chapter (`stepRange`), or at your place
  when you're inside it; a step is done when its sections are ticked. On a book's page each section's › (`readSection`, `data-readsec`)
  opens the reader at that section's first line through the same `stepRange`, your place kept as for any jump; a section not marked
  in the text says how to mark it. (Inside the reader, Contents in ☰ lists the headings, `tocPanel`.) A deleted classic comes back with `readdClassic`, which uses `putClassic`
  (also what `addClassics` uses). `CLASSIC_TITLES` names books not in the library; the tests check it against `data/books/`.
  Each step's `q` are questions to read it with (`readQsHTML`): folded on the path, and in Where you left off while your place is inside the
  step's chapters (`stepAt`); `askQuestion` turns one into an ordinary Question note on the book, once. A built-in step may also have `who`
  (whose words, shown above the notes: "Plato's Socrates · Euthyphro"), `xr` (a citation style, so bracketed references in `why` open the
  passage), `reading` (named scholarship, `{says, src, srcName}`) and `dispute` (a `DISPUTES` id, opened from the step). "socratic-piety"
  uses them; its audit is `tests/audit/daily-questions.json`.
- Close readings (a `PATHS` entry with `kind: "close"`, a `book`, its citation `style` and `parts` of stations; `closePathHTML` on the paths
  screen, `bookPaths()` for the other paths): each station's `refs` open the book at its passages through `passageLinks` (so your place is kept
  as ← Your place), `says` gives the text's own words, `deleuze` what named scholarship says of Deleuze's reading (sources in `PATH_SRC`), with
  `terms`, questions (`askCloseQuestion`) and the path's typed `conns`. A station is read once a note of yours falls in one of its passages'
  blocks (`passageSpan`: a proposition with its proof, corollaries and notes; questions added from the path don't count; `closeState`, which loads each path's book once, `CLOSE_ASKED`, and redraws Reading paths or Mastery when it arrives).
  A station's `qFirst` puts its questions before the scholarship ("Work it out first"); its `solo` asks you to set out a proof on
  your own and folds the scholarship until you have a note on the station's passages (it can still be opened). Station 3 (one
  substance) and station 4 (the immanent cause) use them.
  Nothing stored. Now "spinoza-deleuze", all five parts (30 stations); a Deleuze line marked `own` is his own words from a lecture transcript,
  labelled apart from scholarship; every quotation is checked against the bundled text and each station's
  independent review is in `tests/audit/spinoza-deleuze.json`. Tested by `tests/study_tools.py` (`close_reading`).
- Bookplates (`platesView`, the `plates` screen, from Study; a book's own on its page): `bookplates()` works them
  out each time from notes, follow-ups, summaries, ticked chapters, shelves, drafts, comparisons and `PATHS` (`FIRSTS`, `bookPlates`; `BACK_MATTER`
  sections don't count as chapters; example books never count). Nothing stored, nothing expires.
- Primers (`PRIMERS` at the end of `data/branches.js`, keyed by classic id; `primerHTML` on the book's page): what the book is, how it's built,
  (`missing`, optional: passages of the work the bundled edition lacks, shown as "Not in this edition"; the Critique's first-edition passages),
  words to know and its reading paths, with sources; open until you start reading or take a note. Every id in `CLASSICS` needs one (tested).
- Disputations (`DISPUTES` at the end of `data/branches.js`; `disputesView`, the `disputes` screen, from Study; `disputePanel`): an argument
  from a classic (book, section, `find` words to open the reader at), your objection (kept in `DSP` while the app is open), then the classic one,
  paraphrased from its sources. Save makes an ordinary Objection note on the book, tagged #disputation (`disputeNotes` finds them).
- From your margins (`resurfHTML`, `resurfaced`, on Home after the current book and its question): one note made `RESURF_DAYS` or more ago, picked by
  `dayNumber`; Another (`resurfSkip`) redraws only the card. Nothing stored.
- A draft for critique (a draft's Export → `exportMenu`: the essay as before, or For critique, saved or copied, `exportCritique`): `critiqueMarkdown`
  writes the draft (guide lines left out) with each quoted passage marked [E1]…, then the evidence: each passage checked against its book's
  text when it is here (`placeNote`: verbatim at its saved place, found elsewhere, not found, or not checked), the page and chapter at that
  place (`sectionIndex`) with the note's own page where it disagrees, the paragraph around it, the gloss and follow-ups; then the glossary terms
  found in the writer's own words only (`termNeedles`, `findNeedles`), with a warning that a definition is no evidence of a passage's sense;
  then works cited. Nothing stored. Tested by `tests/study_tools.py`.
- Copy for Claude (`studyMarkdown`, `copyForClaude`, writing.js; `data-copyclaude` with the section ids, or `*` for a whole book, and
  `data-tid`, `data-from`): on each section of Notes and summaries, under your summary in Where you left off, and on a reading-path
  step. One block for a chat: the chapters and their pages, your summary written from memory, the arguments you set out, every passage
  you marked there numbered [E1]… and checked by `evidenceLines` (shared with For critique), and your open questions; the ask is one
  inference in your answer, the passage that bears on it, and one sentence to revise or defend. Verdicts kept on those chapters come last,
  oldest first and quoted line by line (4. Earlier verdicts). Nothing stored or sent. Tested by `teaching` in `tests/study_tools.py`.
- Verdicts on a chapter (`chapterVerdictSheet`, `chapterVerdictHTML`, `removeChapterVerdict`, `verdictsOf`, library.js; `data-addverdict`
  with the section id): Claude's reply to Copy for Claude, pasted back with Keep Claude's verdict (Paste from the clipboard, From set to
  Claude), kept on the book as `t.verdicts = { sectionId: [{ id, at, by, x }] }`, oldest first, up to `CRIT_MAX` characters each, drawn by
  `critiqueText` (bold, quoted lines; an [E…] stays text). Where you left off shows the newest on the chapter whose summary it shows;
  Notes and summaries shows them all, the newest open, each with Remove (two taps; the last one removed drops the field). The notes
  export has them under the chapter's summary. Checked by `VALID.texts` (`goodVerdict`); a restore keeps both copies' verdicts
  (`withVerdicts`, in `withReading`); the study backup carries them with the book's record. Tested by `tests/verdicts.py`.
- Kinds of mistake on a verdict (the error log; `MISTAKE_KINDS`, `NO_MISTAKE`, `kindName`, `kindsFromReply`, `kindsFieldHTML`, `pickedKinds`,
  `verdictKindsSheet`, library.js): a verdict may carry `k: [kind id, …]` and `kAt` (when they were last set). The kinds are a list in code,
  chosen 2026-12-14 before any verdict was kept (Doesn't follow, `inference`, added after; it and Missing premise split on whether something
  the author plainly accepts closes the gap), and meant to be revised: names and hints change freely; ids are stored, so a kind taken off
  the list stays on its verdicts and shows under its id. `none` (No mistake pointed out) only alone. Copy for Claude asks Claude to end with
  `Mistake kinds: id, id`; the keep sheet ticks those (`#v-kfrom` says so) until you tick a box yourself. Shown as chips (`.vkline`) on a
  verdict; Notes and summaries has Kinds of mistake on each. The notes export names them. `goodKinds` (in `goodVerdict`) takes any short
  lower-case id; `withVerdicts` gives a verdict both copies have the kinds whose `kAt` is later. Tested by `tests/verdicts.py` (6).
- Error log (`errorLog`, `errorLogSub`, `errorLogPanel`, library.js; Study's `#openerrors` card): every kept verdict on every book, counted by
  kind, most frequent first (ties: named most recently), each kind opening its verdicts, newest first (a tap opens the book's Notes and
  summaries); then how many named no mistake, and the verdicts not tagged yet, each opening `verdictKindsSheet`. Nothing stored here.
- Critiques you received (a draft's More → Add a critique you received, `critiqueSheet`; `d.critiques = [{ id, at, by, x }]`, up to `CRIT_MAX`
  characters each): kept with the draft, apart from its text, under it as `critiquesHTML`; a critique's [E1], [E2] … open the items the export
  numbers as evidence (`critiqueEvidence`, `jumpToItem`), an [E…] with no passage stays text. The next export For critique quotes them as
  Earlier critiques. Checked by `VALID.drafts`; a restore keeps both copies' critiques (`withCritiques`, in `applyRestore`). Tested by
  `tests/study_tools.py` (`critique_import`) and the round trip in `tests/smoke.py`.
- Writing (writing.js; Study → Writing, screens `writing` and `write`, both under the Study tab): `writingView` lists the essays, newest
  first (`essaysList`: every draft except lesson notes `course-notes-*` and course responses `learning-*`, `isEssay`); New essay
  (`newEssay`) is New draft (`draftTitleSheet`, templates included) opening the writing page. `writeView` shows a draft as boxes of
  text (`textarea[data-wrun]`) with its notes as cards between (`writeRuns`); a box's text is its headings and paragraphs (`runText`:
  a heading as a line starting with #, paragraphs split by a blank line; `runItems` reads it back). Typing saves 500 ms after the
  last key without redrawing (`writeInput`, `writeSave`: the draft's ordinary items, so no new record shape), and at once when the
  screen changes (`writeFlush` in `showView`), the app is put away, or anything redraws (`render` saves first and puts the cursor
  back). Word count `essayWords` leaves out headings and template guide lines. Export (`essayExportMenu`, `essayExport`): a text file
  (`essayPlain`, quotations indented with their citation), Markdown (`draftMarkdown`), the phone's share sheet, copy, or For critique;
  saved files go to Documents › Marginalia in the Android app. Arrange opens the draft screen, whose Write button comes back.
  Tested by `tests/writing.py`.
- Essay templates (`ESSAY_TEMPLATES`, in New draft, `draftTitleSheet`): headings, each followed by a paragraph starting with `GUIDE`, drawn
  muted (`.dguide`); ordinary draft items, so backups need nothing new.
- Puzzles (Thinkers → Puzzles, `puzzlesMenu`): Guess the thinker, Connect two thinkers and Order of birth. Connect (`connectPanel`, state in `CN`):
  `tookMap` reads the "drew on" lists the other way, `lineFrom` finds distances and a shortest route; a target is `CN.k` steps on, with
  `CN_SLACK` steps to spare. A step along a checked connection is marked ✓ (`cnChecked`, `CN_TICK`) and counts toward Mastery. Order of birth (`orderPanel`, `OB`): five exact births `ORDER_GAP` years apart, the answer drawn by `termTimeHTML`.
  Nothing stored.
- Guess the thinker (`guessPanel`, from Thinkers → Puzzles): `guessOfDay` picks from `guessPool` by `dayNumber`, every one once a round;
  `guessClues` builds up to `GUESS_MAX` clues from the entries with the name blanked out. Today's game is in `localStorage` as `mg-guess` (not in
  backups); `guessResult` is the text to share. No streaks or scores are kept.
- Truth table (`truthPanel`, from the Logic branch and the glossary's `TT_TERMS`): `ttLex`/`ttParse` read premises and a conclusion
  (¬ ∧ ∨ → ↔, ASCII or words; → groups right), `ttCheck` builds every row (up to `TT_MAX` letters) and finds counterexamples, `ttShow` writes a
  formula back with only the brackets it needs. Nothing is stored. Tested by `tests/study_tools.py`.
- Logic Lab (js/logic.js; Study → Logic Lab, screen `logic`, and Logic Lab on an Argument note's card, screen `lab` with `S.labId`):
  `lgLex`/`lgParse` read a formula: capitals are sentence letters or, with brackets, predicates (M(x), R(x, y)); lowercase letters are
  names, or variables under ∀/∃; ¬ ∧ ∨ ⊕ → ↔, = ≠, ⊥ ⊤, □ ◇; ASCII, the words and LaTeX (`LG_LATEX`) are shortcuts. `lgShow` writes it
  back with only the brackets needed. `lgCheck(premises, conclusion)` looks for a counterexample through `lgModels`: letters only, every
  row (`table`); one-place predicates without =, every set of kinds of thing up to the number a counterexample can need (2^k, or
  names + quantifiers when no quantifier's scope has another variable free, `sig.unnested`), exact (`monadic`); relations or =, every
  model up to the domain size `LG_BUDGET` allows (`bounded`: a counterexample settles it, none found is reported as no proof); □ ◇
  not checked (`modal`). For a valid argument `need` says which premises it needs, each with the counterexample without it. The
  Lab shows the passage, a symbol dictionary (`lgMissingHTML` offers the symbols it lacks), each premise's words and formula with
  "I supplied this", the conclusion, the symbol keys (`LG_KEYS`, moved under the formula field in use, typing at the cursor,
  `lgType`) and the verdict (`lgOutHTML`, `lgCxHTML`). It saves as you type without redrawing (`labChanged` → `labSave`, flushed on
  leaving the screen or hiding the app, `labFlush`), keeping earlier wording like Edit note (`keepWas`, wikisource.js). Stored on the
  note as `logic: { f: [formula per premise], c, d: [[symbol, meaning]], s: [supplied premises], at, v: [your verdict per premise: "t", "f", ""] }` (`validLogic` in `VALID.notes`);
  Edit note keeps each formula with its premise's words (`lgRealign`).
  Formulas from the words: `lgwS` reads a sentence by textbook translation patterns (all/every/no/some/not all/only, who/that,
  everything/something/nothing, there is, a name with is/is a/is not/identity/a relation/a verb; not, and, but, or, either … or,
  neither … nor, if … then, only if, if and only if, unless; necessarily, possibly; "if something is F, it is G") into concepts
  (S sentence, P predicate, R relation, N name; `lgwC`, `lgwKey` reduces a meaning so "… is a man" and "men" match); anything else is
  one sentence letter (`fb`). `lgwAll` reads every sentence of the argument at once, takes each concept's symbol from the dictionary
  (`lgwEntryKeys`) or picks a new letter (`lgwPick`), adds the new ones as entries marked `auto` (and `kind`, this visit only) and
  drops `auto` entries nothing uses. In the Lab each premise and the conclusion carries `auto` (its formula follows its words: empty
  on opening, or equal to what the words give, `lgSame`), `sug` and `fb`: `labStart` on opening (formulas filled then are saved),
  `labRead` after every edit, `labSync` updates fields, `lgFromHTML` lines ("Written from the words…", or "From the words: … Use
  this", `data-lguse`) and the dictionary (`lgDictHTML`, never redrawn while you type in it; `labSettle` tidies it once you leave a
  formula or the dictionary). Typing a formula makes it yours; a dictionary letter changed renames it in formulas that follow the
  words; a meaning reworded keeps answering to its old wording this visit (`k0`). `lgFromWords(texts, d)` for tests. The symbol guide
  (`LG_GUIDE`, `lgGuideHTML`, `#lgguide`) is on the Logic Lab and Lab screens; the keys' ? (`data-lgguide`) opens it.
  Everyday arguments that go wrong (`LG_EVERYDAY`, opened as `ev:k` by `labLoad`, listed on the Logic Lab in two groups,
  `.lgevgroup`): k "invalid" are formal fallacies in everyday words (the Lab finds a counterexample); k "unsound" are informal
  fallacies reconstructed with the premise they rely on (often supplied, `s`), valid in form so the verdict on that premise decides
  soundness. Each has `said` (shown as What you might hear), `why` (folded What goes wrong, `.lgwhy`) and `term` (its glossary
  fallacy entry, a `data-term` button). Their formulas are what the words give (tests check every one, and its verdict).
  Layout (2026-12-03): the screen sits in `.labscr`, which sets the Lab's colours (`--lg-acc` purple for the text's premises,
  `--lg-sup` gold for yours, `--lg-yes`/`--lg-no` for verdicts, per theme) and draws hints in full ink. Order: passage, the
  argument (premise cards: badge, From the text / Supplied by me toggle `data-lgmine` (a button), × remove; sentence; formula
  underlined; truth switch; then the add buttons and the conclusion card), Does it follow? (verdict box first, then the explanation,
  the argument in symbols folded in `.lgmore`), Symbols folded (`#lgsyms`, summary `lgSymSummary` with the count and missing
  ones; open state kept in `LAB.symOpen`), the guide (which also holds valid/sound and the typing shortcuts).
  Valid and sound: each premise has Is it true? True / False / Not sure (`lgTvHTML`, `data-lgtv`, stored as `v`, kept with its words by
  `lgRealign`), unless logic alone settles it (`lgByLogic`: true or false on every reading, letters and one-place predicates only).
  `lgVerdicts` combines the two, `lgSound(check, verdicts)` gives valid (yes / no / not proved / not checked) and sound (yes / no /
  not decided, with the reason: invalid, a false premise, inconsistent premises, validity unproved, premises not judged). The check
  ends with that box (`lgVerdictHTML`, `.lgverdict`); `logicMd` adds "My verdict on the premises" and "Sound: …"; the list says
  Valid and sound or Valid, not sound (`lgStatus`). Shown under the premises on the note's card, in the notes'
  Markdown and Copy for Claude (`logicMd`), and earns the bookplate First argument in symbols. `LG_EXAMPLES` open unsaved. Tested
  by `tests/logic_lab.py`.
- Thinkers' timeline (Thinkers → Timeline, `S.tl`; a period in Reference opens it there): `lifeSpan` reads a thinker's dates line (BCE, centuries, "b. 1929"),
  `timelineHTML` draws each period in `TL_ERAS` on its own scale; `contemporariesOf` (lives overlapping 20+ years) is on the thinker card.
- A chapter's end (`chapterEndCheck`, from `updatePg`): reading on from within about a page of a chapter's end into the next asks
  for a summary (`summarySheet`, saved in `t.summaries`), once a visit and only without one; `RS.sum` "off" stops it. The summary is
  written from memory: its veil gets the `recall` class, which covers the page completely. Its folded "One argument from this section"
  (premises and conclusion, `reconSteps(true)` folded under it) saves a separate ordinary Argument note on the section; no new stored field.
- Your words (`lookedUp`, `wordsPanel`; glossary): the `mg-dict` cache of Look up, one usable sense each; quiz mode "words".
- A book's menu (`bookMenu`, `moveBook`): holding a book on the shelf for half a second (`HOLD`, pointer events), right-clicking it or
  the keyboard's menu key opens Start/Continue reading, the book's page, Edit, Move to another shelf (its status, with Undo) and Delete
  (`confirmDelete(id)`, which stays on the shelf). The release after a hold is swallowed so it doesn't also open the book.
- Arranging the shelf (`startDrag`, `dragTo`, `dropBook`, `shelfList`): after the hold lifts a book, moving the finger puts the menu away
  and carries it (a mouse drags at once); `dragTo` marks the place beside the nearest book of the shelf under the finger, `edgeScroll`
  scrolls near the screen's edges. Setting it down saves the shelf's order as each book's `rank` (another shelf also changes its status),
  with Undo. `shelfList`: unranked books (new, or moved onto the shelf by status) first, newest first, then ranked ones in order; a shelf
  never arranged is in order of use. `rank` is in `ACTIVITY`, so a restore compares records without it and keeps this device's order.
- Seneca’s Dialogues (Aubrey Stewart), Marcus Aurelius’s Meditations (George Long), Machiavelli’s The Prince (W. K. Marriott), James’s Pragmatism and Wilde’s The Picture of Dorian Gray (expanded novel) use Standard Ebooks editions and covers.
- Four shelf editions: Boethius (H. R. James), Shelley (1831 revision) and Dostoevsky (Constance Garnett) use Standard Ebooks. Berkeley’s three dialogues use the Project Gutenberg no. 4724 transcription. Edition details and primers are on each book page.
- Augustine (Pusey, Gutenberg 3296) and Bergson (Pogson, Gutenberg 56852) use the HTML transcriptions. Butler’s Erewhon and Melville’s Short Fiction use the Standard Ebooks editions.
  Both copyright legs, checked 2026-11-24: Pusey died 1882 (translation 1838); Pogson died 1910 (Library of Congress heading
  "Pogson, Frank Lubecki, -1910", via the Online Books Page), and 56852 is the 1913 printing of his 1910 translation; Bergson died 1941,
  Butler 1902 (Erewhon, revised text of 1901), Melville 1891.
- Gutenberg licence line (`pgClassic`, js/library.js): a classic whose record names Project Gutenberg (publisher or source) shows, on
  its page under "From …", the sentence the Project Gutenberg License (1.E.1) asks to appear wherever the text is displayed, linked to
  the full licence. The bundled copies drop Gutenberg's header and footer; a classic whose record names no Gutenberg edition falls under
  1.C (all references removed) and shows nothing. Tested in `tests/study_tools.py` (primers).
- Antigone (Storr), Douglass’s Narrative, Dracula and Jekyll and Hyde use Standard Ebooks. Gilman (1952), Lucretius (785, Leonard) and Burnet (67097, 1908 edition) use the numbered Project Gutenberg transcriptions.
- The Dawn of Day (Kennedy), The Sacred Wood and Harlem Shadows use Gutenberg transcriptions. Their primers use `srcs` for Oskar’s recordings of the individual selections.
- Classics (`CLASSICS`, `addClassics`, at start): public-domain books that come with the app, each added to the library once, queued,
  from `data/books/<id>.json` (`{ text, content }`, the shapes a backup holds) and its cover `<id>.jpg`. `mg-classics` lists those added,
  so a deleted classic stays deleted; one that can't be fetched is tried next time. A classic whose bundled cover was redrawn gets the new one at start (`refreshClassicCovers`) when the library
  still holds the old one byte for byte (`OLD_CLASSIC_COVERS`, SHA-256) or none at all; a cover the owner chose stays. Covers drawn from
  another Standard Ebooks edition's painting name it in the build entry (`art_repo`, `credit`); `--covers` redraws covers alone. Skipped in automated browsers unless a test passes
  `true`. Burke's Inquiry comes from the first volume of Nimmo's Works and Schopenhauer's Studies in Pessimism from Gutenberg's
  text (`burke_sublime`, `schopenhauer_pessimism`); The Call of Cthulhu is one file of Standard Ebooks' Lovecraft Short Fiction.
  Two audits run on demand, outside CI: `tools/check_classics_structure.py` (in the app: broken characters and leftover markup,
  sections against their headings, repeated paragraphs, and every note number resolved by the reader's `findNote`) and
  `tools/check_classics_text.py` (every paragraph found, letters only, in its source edition, which it clones).
  `tools/build_classics.py` builds them from Standard Ebooks sources (the Groundwork, the Critique of Pure Reason, Spinoza's Ethics and Aristotle's Metaphysics and Physics from plain-text transcriptions, through their converters; the Metaphysics from a pinned commit of a repository holding the Internet Classics Archive's text of Ross's translation, the Physics (`aristotle_physics`) from the archive's own repository, TheMITTech/classics, at commit 494702c, its physics.mb.txt of Hardie and Gaye's translation; the Theologico-Political Treatise (`spinoza_ttp`) from Project Gutenberg's four HTML parts, a `text_source` whose `more` lists the files after the first, joined in order) with
  the app's own parser; add a new id to `CLASSICS`.
- Mentioned in (`mentionsOf`, `mentionsHTML`, in study.js): the article sections, thinker cards and glossary entries whose text uses a term's
  name (`termNeedles`: its name, the name in its brackets, a pair's halves listed in `k`) or a thinker's (`thinkerNeedles`: as `branchLinks`
  links them), each once with the sentence of its first mention marked (`mentionSnip`). A glossary entry fills it when it opens (`fillMentions`,
  from the toggle event); a thinker's card shows it with your notes that name them (`thinkerNotes`). An article row opens the article at its
  section (`go({ screen: "branches", focus, sec })`, sections carry `data-bsec`). `mentionSources` folds the built-in texts once. Nothing stored.
- Page references that open your copy (`pageLinks`, `PAGE_BOOKS`, `PAGE_REF`, `pageBook`, `openBookPage`, in study.js; `TERM_PAGES` at the end of
  data/glossary.js): in a built-in, unedited entry read in the books, each bare "(p. …)" or "(pp. …)" has its book in `TERM_PAGES` (DR, AO, ATP,
  WIP, KAF, LOS, FN for Land's Fanged Noumena, or null for another author's page), in order; when a book with its text loaded has a title beginning with that book's English
  title (after any leading "Deleuze and Guattari:" or "Nick Land:"), isn't a guide, introduction or reader, and has Deleuze (Land for FN, `au`) among any authors given, the
  reference becomes a button opening it at the printed page's first block (`blockForPage(want, B)`, reader.js), else it stays text. A
  numbered page the copy lacks opens the nearest page before it, and a page it can't place opens the book where you left off, each with a
  note. Look up's panel shows entries without these links or disputes. `TERM_PAGES` is built from the audit records' sources per sentence; rebuild it when such an entry's text changes
  (tests/page_links.py checks the counts line up).
- Where readers disagree (`disputesHTML`, `TERM_DISPUTES` at the end of data/glossary.js): an entry's open disputes, drawn from its audit's,
  shown under its sources; an entry you edited shows none. Tested by `tests/page_links.py`.
- A glossary term's "In your books" (`inBooksStart`, Search your books → `runInBooks`, `bookOccurrences`, `inBooksHTML`): searched only when asked,
  every book with its text read as Find reads it (`textRuns`, which `findRuns` also uses: a paragraph and its continuations past page breaks
  are one run), by `termNeedles` through `findNeedles` (whole words, accents ignored, plurals); every occurrence counts. Your links to the
  term (`t.termMarks`, placed by `placeNote`) are listed as Your link, and a name inside one counts as the link. Each book's count, its first
  `INBOOK_SHOWN` hits and `INBOOK_LISTED` more folded, in reading order, each with page and chapter from `sectionIndex` and its sentence; a hit
  (`data-inbook`) opens the reader there with the word in Find and ← Your place. Closing the entry or starting again stops a search
  (`INBOOK_RUN`); books that can't be read are counted apart. Texts are read from IndexedDB without being kept in `S.content`. Nothing
  stored. Tested by `tests/in_your_books.py`.
- A glossary term's "In your notes" (`termHitsHTML`, from `termNotes`): your notes using the term, grouped by author and then book, each book in
  reading order with your glosses, four shown and the rest folded. Only your own notes; nothing is written about the term for you.
- Chapter density (`densityHTML`, `densityOf`, on a book's page under reading pace): per chapter (back matter and chapters under
  `DENSITY_MIN_WORDS` left out) words a sentence and glossary terms per 1,000 words (`readerTermNames`, plurals counted, `DENSITY_SKIP`
  everyday-sense names left out), each a bar on a fixed scale (`DENSITY_SENT_FULL`, `DENSITY_TERMS_FULL`) so books compare, never one score;
  the chapter's top terms as chips, and its time at your pace (`paceOf`) or `DENSITY_WPM`. A chapter opens the reader at its heading.
  Cached per content array (`DENSITY_CACHE`). Nothing stored. Tested by `tests/density.py`.
- Notes and summaries (`bookNotesPanel`, the book page's `#booknotes` button): every section with a summary or notes, in the book's
  order: the whole summary (`data-editsum` opens `summarySheet`, or offers to write one), then its notes (`data-editnote`), an Argument
  note set out as premises and conclusion, then its verdicts (above); notes outside any section last. Nothing stored here. Tested by
  `tests/navigate.py` (7) and `tests/verdicts.py`.
- Where you left off (`briefHTML`, `placeIn`, on a book's page under Continue reading): page and chapter at `t.pos`, your summary of that
  chapter or the last one summarized with the newest verdict on it, Copy for Claude and Keep Claude's verdict, the book's open questions and
  latest notes. Nothing stored here; it loads the book's text once for the chapter.
- The pinned passage (`PIN`, `drawPin`, `pinGo`): one passage or note kept at the foot of the reader, from Pin on a selection or a note's
  sheet. Stored in `localStorage` as `mg-pin`, outside the library; backups carry it as `pin` (`goodPin` checks it on restore); the pages are cut above it (`PINH` in `layoutPages`),
  and the reader's bottom buttons and toasts sit above it (`--pin-h`).
- Your notes on the slider (`drawNavNotes`, `navNoteGroups`, `navNotesOpen`): a mark per note above it, notes within `NAVNOTE_PX` sharing
  a numbered mark that lists them; going to one uses `jumpTo`, so the trail offers ← Your place.
- The icons (`icon-*.png`, `apple-touch-icon.png`) are drawn by `tools/build_icons.py`: a leaf carved in outline into oak. Home's
  mark (`LEAF_SVG`) is the same leaf path; change both together.
- Glossary terms in the text (Reading settings → Glossary terms in this book, or a book's More menu; `termsOn`, `setTermsOn`, the books
  listed in `localStorage` as `mg-terms`, not backed up): `termHits` finds each paragraph run's first mention of each term name of more
  than one word, and a one-word name's first in each chapter (`readerTermNames`, from `termNeedles`; shared names and `READER_SKIP` words never link) over `findRuns`, `paintTerms` underlines them with the
  CSS Highlight API (`::highlight(term)`, after each render), so the text's markup never changes; a tap is matched by `termAt` before
  tap-to-turn and opens `termPanel`, whose Open in the glossary leaves the reader with Back returning to your place.
- Terms you link yourself (Look up → Link to a glossary term, `linkTermPanel`, `addTermMark`; Unlink in `termPanel`, `removeTermMark`): kept on the
  book as `t.termMarks = [{ id, at, passage, anchor, createdAt }]`, placed like a note's passage (`placeNote`, in `markHits`) and underlined
  whether or not the book links terms by itself. Checked by `VALID.texts`; a restore keeps both copies' links (`withTermMarks`, in `withReading`).
- How text is set (`inlineMarks`, `blockHTML`): a stanza that follows a stanza starts a line's space below it (verse is stored a stanza a
  block; not after a page's continuation, `.cont`); verse stored with " / " between its lines (`isVerse`, every part a line's length, `VERSE_LINE`) is drawn line by line (`VBR`: the slash hidden in `.vs`, then a `<br>`; `.verse` hangs a long line's run-over), so positions and quoted passages keep the slash; a short paragraph starting with a list's number or bullet hangs (`isListItem`, `.li`); a joiner before a close-set dash (`WJ` in `.rx`, skipped by `offsetIn`, `rangeFor` and `selectionText` like other drawn-only text) keeps a line from starting with it; a chapter title over 60 characters is `.long`, set smaller; a text in the geometric order (`leadIn`: "PROP. XIII.", "DEFINITION I.", "Proof.—", "Corollary II.—") sets a statement apart (`.stmt`: label in small capitals, statement in italics) and a proof's or note's label in italics (`.part`), wrapping the label as it stands; Justified pages narrow word spaces a little and fall back to ragged right, hyphenated, below about 40 characters a line (`.short-lines`). Tested by `tests/verse_lists.py`.
- Title pages (`js/title-page.js`): More → Title page edits the private display fields and cropped raster on any loaded book. Custom fields live on the first content block, with no new block indices. Marked HTML retains its opening roles and original text; applying it again (`attachOpening`) with fewer marked paragraphs returns the dropped ones to their original kind (`openingKind`). A lazy record migration recognizes old semantic openings, including plain mode, independent of the catalogue title or author. Local export/restore includes the opening; study-only backup omits it. Scroll and swipe use the same renderer. Covered by tests/title_page.py.
- Front matter in the reader: a contents line that names its chapter (`toc`, `go`: the heading's block, `tl`: its level 1–3) is drawn as a row opening that heading, its printed page on the right when the line ends with one, level 3 indented (`tocGo`, `data-tocgo`, boot.js); otherwise a book's contents are drawn as rows, title, dot leader and page, each opening its page (`tocEntries`, `tocRows`, `tocBefore`: page numbers rise through the contents, which settles numbers OCR split in two; `data-tocpage` → `blockForPage`); a title page's printed gaps are kept to at most 1em; page markers between front pages draw only a gap; a page marker at a paragraph's very start draws nothing. A page beginning between two paragraphs (`.bpg`) shows its number small at the right in a 12px strip, with no rule across the text. A table's rows (cells joined by " · ", as the HTML, EPUB and Markdown importers write them) are drawn as a grid when two to six short cells sit beside a block with as many (`tableCols`, `TSEP`, `.trow`, `.tc`, `.tsep`): columns line up, the separators stay in the page hidden, so offsets and quotations are the stored text's. Tested by `tests/verse_lists.py`. Tested by `tests/verse_lists.py`.
- A paragraph running over a printed page (`groupHTML`, `paraHTML`'s `extra`) keeps its kind in Swipe pages: a list item's hang, verse,
  a proposition's lead-in, a quotation or note. Italics opened in one block and closed in the next are closed and reopened at the
  block's edges when drawn (`balanceItalics`), so each block draws the same alone (after a highlight) as in the whole book; emphasis inside
  italics is roman (`em em`). A heading that is only a number (an aphorism's) is `.num`, with a line's room around it.
- Turning the phone in Scroll mode puts the place back where it was (`R.scrollSpot`, kept by `updatePg`; the resize handler in
  structure.js acts only when the width changes, so the toolbar coming and going leaves the place alone). Tested by `tests/reader_details.py`.
- Swipe pages (`layoutPages`): with the toolbar hidden a page runs from the reader's top (below a notch) and its foot clears the page
  count and the phone's gesture bar (`env(safe-area-inset-bottom)`). CSS columns, one a page; a column is no wider than the Aa reading width (`MEASURE` × type size), centred by `--col-gap`, so one page is one screen (`pageStride`) at any width.
- Opening offline and on a weak connection (`sw.js`): the app's own files are fetched fresh when the connection answers. With a saved copy,
  an opening waits `PAGE_WAIT` for the page itself; if it doesn't come, the opening is marked in `SAVED` (by its client id) and every file it
  loads comes from the saved copy, so one opening never mixes versions, and a late answer is dropped so the saved copy stays one whole
  version. A file of an opening whose page came fresh waits `FILE_WAIT`. The first visit, with nothing saved, waits as long as it takes.
  The page and the files are all asked for with `cache: "no-cache"`, so the browser's HTTP cache (GitHub Pages lets it keep a page ten
  minutes) never pairs an old page with new scripts after a deploy; a server error is not taken over a saved copy. Installing fetches the
  saved copy with `cache: "reload"`, so it is one whole new version.
  Tested by `tests/slow_network.py` (a server that holds its answers), `tests/deploy.py` (a deploy within the ten minutes) and the
  offline check in `tests/smoke.py`.
- Navigation (`NAV`, `go`, `back`, `histBack`, the `popstate` handler in sheets.js): every step adds a history entry, so the phone's back
  button steps back through the app. Screens carry no "← Back" button of their own (owner's request: the phone's Back and the tab bar
  cover it); the reader keeps its `#rback`, since the tab bar is hidden there, and a reading path keeps "← Reading paths". A sheet you have typed in isn't closed by one Back, Escape or tap beside it (`sheetGuard`; the form's
  `data-dirty`, set by typing in a text field, not a search box): the first says your words aren't saved, the second leaves them; Cancel leaves them at once. The browser's Forward can't
  go forward again, so the history is put back where the app is and the next Back still works. Tested by `tests/reader_details.py`.
- A save made in passing (reading place, status, a ticked chapter, last active) that fails says so, at most once a minute (`saveFailed`, core.js).
- Reader settings live in `localStorage` under `mg-reader`; other small preferences use `mg-*` keys (`mg-dict`: Wiktionary definitions kept for offline).
- A text's `lang` (optional, e.g. "fr") sets the reader's `lang` for hyphenation; without it the language is guessed from the text (`guessLang`).
- Book structure the owner marks in the reader (Edit → chapter title, heading, running head, title page, block quote, plain text) is stored on
  content blocks: `st` (the role), `sth` (only the first sth characters are the title or running head), `stj` (continues the
  title above). `roleOf(b)` reads it; a chapter keeps its section id in `b.s`, and `t.sections` follows the chapter blocks in
  order (`sectionsFor`). Block indices never change, since notes, bookmarks and reading positions point at them.
- A note made from a selection keeps `anchor: {a, ao, b, bo, pre, suf}`: start block and character, end block and character
  (exclusive), and the words either side; characters are counted in the block's text without italics markers. `placeNote`
  checks the anchor still reads as the passage and otherwise finds the passage near `at` (older notes have no anchor and are
  placed the same way). `marksByBlock` turns placed notes into per-block ranges.
- A note's follow-ups (`followups: [{id, at, x}]`, Follow up on the card or the note's sheet) are dated thoughts added later; changing
  your note's words keeps the old ones in `was: [{at, gloss, premises, conclusion}]` unless they were written within `REWORD_GRACE`
  (`wordAt` dates the current words). `laterHTML` draws both; follow-ups count for search, tags and export, earlier wordings for search
  only. Restore never drops either: `withThoughts` adds the other copy's to whichever copy wins.

- Custom reading paths (`S.paths`, IndexedDB version 9, backup version 6): Create a reading path on the paths screen, choose library books and whole books or chapter ranges, reorder readings, and add notes/questions. `customPathSheet` edits a separate draft until Save. `validCustomPath` bounds the versioned record and rejects unknown fields; paths render as plain text. `exportCustomPath` / `importCustomPath` use reference-only JSON files, imported as a new copy after review. Missing books can be rebound in the editor, never guessed by title. Deletions use Recently deleted. Built-in chapter paths can be copied. Checked by `custom_paths` in study_tools.py and the smoke backup round trip.

- App version (`appVersion`, `#appver` under Backups and exports): the saved copy's number (`marginalia-vN`, the lowest cache while an update waits) and, when a newer service worker is installed and waiting, a line saying to close the app fully to finish the update.
- Automatic private backups (`js/cloud-backup.js`): opt-in fine-grained GitHub token, scoped to a dedicated private repository,
  stored in `mg-cloud-backup` after explicit consent. All Pages projects on the same origin can read it; setup explains this and
  which study records leave the device. Each device writes one manifest with a reading map. The snapshot is checked before any GitHub
  upload. The upload carries study records only (`backupData(true)` skips the content and covers stores): imported texts, custom
  covers, title-page artwork and edits to bundled books stay on the device and travel in Save backup. On restore (`cloudReview`) a
  bundled classic is rebuilt from the app; an imported book keeps this device's text if it has one, and otherwise comes back without
  text (`hasContent` dropped, counted in the review's note). Older manifests that list content objects still restore them.
  During reading, periodic note backups retain the previous session's position, readAt and days. Leaving the reader, switching books
  or hiding the app queues a session-end upload after local position writes. If hidden execution is suspended, the next opening
  retries the durable local state. Explicit Back up now includes current progress. Background checks never force unchanged commits.
  Every write rechecks privacy and connection identity. Web Locks serialize tabs; manifests use SHA leases. Restore validates object hashes and hydrates a normal backup before the existing review/confirmation.
  Nothing is written locally by cloud preview. Legacy version-7 single-file snapshots still restore.
  The home-screen banner appears after three days without a successful upload or verified unchanged remote backup, including failed
  first setup. `last` records real uploads; `verifiedAt` records successful verification. Errors never advance either. Per-file 50 MiB
  is an application limit, not a claimed GitHub upload limit. Original PDFs and trash remain excluded. Smoke tests mock GitHub,
  measure zero writes across twelve reading checks, and cover private-book upload prevention, session throttling, failure recovery and split restore.

- Mastery (`js/mastery.js`, IndexedDB version 11, the `mastery` store): only audited material counts (`VERIFIED_TERMS` at the end of
  `data/glossary.js`, `VERIFIED_THINKERS` at the end of `data/thinkers.js`, every `CONNECTIONS` entry, every close-reading station).
  Stages (`MASTERY_STAGES`): met (opening the entry: `openTerm`, a glossary entry's toggle, `termPanel`, `thinkerPanel`, which also meets
  its connections), answered (a right answer in `quizPanel`, solving `guessPanel`, a step of `connectPanel` along a connection) and used
  (your notes name it: `termNotes`, `t.termMarks`, `thinkerNotes`); a station has one stage, read (`closeState`). `earn(kind, id, stage)`
  stores `{ met, ans }` times keyed `term:<id>`, `thinker:<id>`, `conn:<from>><to>`; used and read are worked out from notes each time
  (`masteryStages`). The whole collection is worked out by `masteryState` and kept in `MASTERY_CACHE` (key: `masteryKeyNow`); `put` and
  `del` drop it whenever a note changes (`notesChanged`, storage.js), so a save works it out once. `put` calls `masteryNoteChanged(id)`
  after a note is saved, which reads what's used from that same state (`usedNow`) and celebrates only what that note itself brings
  (`USED_SEEN`, set at start). `celebrate` batches what's earned together into one toast (`flushEarned`: pips, a pop, `navigator.vibrate`).
  `withinReach` unlocks an item when something next to it is met (a station when the one before is read); locked ones fold into one tile.
  Screens: `masteryCardHTML` on the Study screen (it loads no book to count stations), `masteryView` (`S.screen` "mastery").
  Backups carry the store; `planRestore` merges each stage's earlier time (`plan.mastery`), so restoring never takes anything away.
  Tested by `tests/mastery.py`.

- Book titles in the reference texts (`bookTitles`, `titleSpans`, in `linkWith`, js/reference.js): every thinker's key works (`w`, titles of
  two words or more) and `BOOK_TITLES` (end of data/thinkers.js; one-word titles only by hand) are set in italics (`cite.wtitle`), and no
  thinker or term links inside them. A title in quotation marks in `w` is an essay: it only keeps links out. A bundled classic's first
  mention in a paragraph still links (`wtitle` on the link too); later mentions are titles.


- Checked and unchecked (`isCheckedTerm`, `isCheckedThinker`, `checkMark`, in study.js): a built-in glossary entry or thinker card says
  whether it passed an audit (`VERIFIED_TERMS`, `VERIFIED_THINKERS`): a ✓ line, or "Unchecked: not yet audited against its sources";
  an unchecked entry's summary line also says "unchecked". Your own or edited terms carry no mark. Reference's Glossary and
  Thinkers groups and the two screens' subtitles count the checked ones; the glossary's ✓ Checked only chip (`#gchecked`, `S.gChecked`,
  for this sitting, not stored) lists only those. Tested by `tests/mastery.py`.
