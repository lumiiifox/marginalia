# Backlog

Order of work under the teaching mission (CLAUDE.md, "What Marginalia is for", 2026-11-22). Each item names the existing
feature it builds on (see `docs/CODEMAP.md`). An item moves up when the owner wants it while studying; one that nobody has
wanted while reading waits.

## The learning loop already in the app

Reading paths with questions to read with, close readings (Spinoza → Deleuze), primers, the chapter-end summary prompt, the
reconstruction guide and truth tables, disputations, From your margins, Anki export, A draft for critique, and Mastery. The
items below connect these into one loop: read → recall → reconstruct → feedback → re-test.

## Next, in order

1. **Recall before rereading.** *(Done 2026-11-22.)* The chapter-end summary prompt (`summarySheet`) asks for the chapter's main idea written from
   memory, with the text hidden while you write, then one argument from the chapter as premises and conclusion (the
   reconstruction steps, `RECON_STEPS`, folded underneath). Interface only.
2. **Copy for Claude.** *(Done 2026-11-23: asks for one inference, the passage on it, and one sentence to revise or defend; the grading standard is not built yet.)* One button on a chapter's summary, and on a reading-path step, that copies a single block: the
   passage references, your summary, your reconstruction, your open questions, and the standard to grade against (chosen once,
   e.g. "second-year undergraduate"). Built on the For critique export (`exportCritique`). Free: nothing calls an API.
3. **Keep the verdict.** *(Done 2026-12-13: Keep Claude's verdict beside Copy for Claude; verdicts are kept per chapter, the newest
   shown in Where you left off, all of them in Notes and summaries, and the next Copy for Claude quotes them. No grade field yet: Copy for
   Claude asks for one inference and one sentence to revise, with no grading standard.)* Paste Claude's grade back; it is saved with the
   chapter and shown in Where you left off. Touches stored data: pull request.
4. **Error log.** *(Done 2026-12-14: six kinds plus No mistake, ticked when the verdict is kept, from Claude's own `Mistake kinds:` line
   when the reply has one; the Error log card on Study. The kinds are a first guess, to revise once real verdicts show which fit. Doesn't follow added 2026-12-13 as the seventh, before the first verdicts: a failed step is a fault of logic, kept apart from overstating the text.)* Each verdict can tag the kind of mistake (misread term, missing premise, wrong attribution, summary too
   vague). A Study card lists your most frequent kinds. Pull request, together with or after item 3.
5. **Spaced re-testing.** Chapters you summarized come back for recall at growing intervals (for example 3, 10 and 30 days),
   alongside From your margins. Recall is checked against your own saved summary and the verdict.
6. **Steps open in order.** A reading-path step shows as ready once the step before it has a summary and a verdict. Soft gate:
   a later step can still be opened, with a note saying what comes first. Prerequisites between paths (logic before argument
   puzzles; Aristotle and Spinoza before Deleuze) follow the same rule.
7. **Foundation primers by branch** (logic, metaphysics, ethics, epistemology, aesthetics, politics): short, sourced, each
   with a section checklist, written when a reading path needs them.

## Waiting

Items from the earlier backlog stay here until a reading calls for them: two-edition page concordance (English/Minuit),
original text beside translation, import PDF highlights, reading pace per book, density gauge, hear names pronounced, term
histories on the timeline.

**News tab with live headlines** (owner's request, 2026-11-24; parked until the owner picks it up). A fifth tab beside Home,
Library, Study and Reference showing the latest posts as title, source and date, each opening the full post in the browser.
Sources: Daily Nous, Leiter Reports, the Blog of the APA and PEA Soup; for science, tech, sociology and psychology, proposed
Quanta Magazine, Ars Technica, Aeon/Psyche and The Conversation (owner to confirm). Chosen approach: a scheduled GitHub
Action fetches the feeds every few hours and commits a small headlines file (titles, dates, links only), so the app calls no
outside service, needs no new CSP host and still shows the last batch offline. Check each feed exists before building. Keep it
calm: no badges, no "new" counters, nothing on Home. Needs a new data file in `SHELL` and a `CACHE` bump.
