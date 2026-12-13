# Marginalia

A personal app for learning philosophy: a reader, reading log and study tool that teaches from foundations to advanced continental work through close reading of primary texts, recall from memory and written argument, with every reference claim traced to a scholarly source. Load a PDF, EPUB, Word (.docx), plain text or Markdown file, read it in the app's own typography, and save selected passages as notes with their page numbers.

## Where things are stored

Everything (book text, notes, reading positions) is stored in the browser's own storage on the device you use it on. Nothing leaves the device unless you turn on **Automatic backups**, which sends your study records (notes, drafts, reading positions) to a private GitHub repository of your own. Book texts and covers stay on the device: Save backup is the complete copy. Nothing from your library is ever committed to this repository. **Never commit books or PDFs here: the repository is public.** The one exception is `data/books/`: a few public-domain classics that come with the app and are added to the library the first time it opens with them.

Use **Save backup** on the library screen now and then. The backup file is also how you move your library to another device (**Restore from backup**).

On Android, Marginalia is also an app of its own: download **[Marginalia.apk](https://github.com/lumiiifox/marginalia/releases/latest/download/Marginalia.apk)** on the phone and open it. Its library lives in the app's own storage, Save backup and exports go to Documents › Marginalia, and it writes an automatic backup there once a day (`android/README.md`).

On iPhone, add the app to the Home Screen (Share → Add to Home Screen). Safari deletes a website's storage after 7 days without a visit; Home Screen apps are exempt.

## Files

- `index.html`: the page itself, which loads the rest
- `css/app.css`: the styles
- `js/`: the app, in seventeen plain scripts by area (storage, importing, the reader, study tools and so on), loaded in order by `index.html`; `docs/CODEMAP.md` maps every feature to its functions and stored fields
- `sw.js`: service worker for offline use
- `data/`: the glossary, thinkers and branches; `data/books/`: the classics that come with the app (Standard Ebooks editions, public domain), built by `tools/build_classics.py`
- `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png`: Home Screen install
- `android/`: the Android app, a small native shell around these same files, built and published by `.github/workflows/android.yml`; `js/native.js` is the page's side of it
- `tests/`: browser tests (`python3 tests/run.py`) and `tests/audit/`, the audit records of the reference content
- `tools/`: scripts that build the bundled classics and the icons

Libraries (PDF.js, JSZip, Mammoth) and fonts load from cdnjs and Google Fonts the first time they're needed, and are cached after that. Each library file is checked against its SHA-384 hash before it runs.
