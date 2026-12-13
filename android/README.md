# Marginalia for Android

The Android app is Marginalia as an app of its own: the same files as the website (`index.html`, `css/`, `js/`, `data/`), packed
into an APK with a small native shell, so it runs with no browser. Every change to the website's files reaches the app with the next
build: there is nothing to keep in step by hand.

## Installing and updating

On the phone, open **https://github.com/lumiiifox/marginalia/releases/latest/download/Marginalia.apk** and open the file it
downloads. The first time, Android asks to allow installs from that app (the browser, or Files): allow it once. An update is the
same link and the same steps; it installs over the app already there and the library stays as it is.

Android's Play Protect may say it doesn't recognise the app: it was built here, not in the Play Store. Choose to install anyway.

## Where things are kept

- **The library** is in the app's own storage on the phone. Clearing a browser's data doesn't touch it; uninstalling the app, or
  Settings → Apps → Marginalia → Storage → Clear storage, does.
- **Save backup and exports** go to the phone's **Documents › Marginalia** folder (the Files app shows it). Files there stay even
  if the app is uninstalled.
- **The automatic backup**: once a day, `marginalia-auto-backup.json` in the same folder, with the one before it kept as
  `marginalia-auto-backup-previous.json`. Restore takes either.
- **Moving from the website**: Save backup in the website, then Restore in the app. The automatic GitHub backup needs its token
  entered again in the app.

## How it's built

`.github/workflows/android.yml`, on every push and pull request:

1. **Build**: Gradle builds the test copy (`Marginalia-test.apk`, id `io.github.lumiiifox.marginalia.debug`, installs beside the
   real app with a library of its own) and, when the signing key is set, the real app (`Marginalia.apk`). The version number is the
   minutes since 2026-01-01, so each build installs over the one before; the version name is the date and the commit.
2. **Emulator**: `ci/smoke.py` opens the test copy on an Android emulator and uses it (opening, a book surviving a restart, saving
   files and the automatic backup, the clipboard, links, the file picker, Back, keeping the screen on). Screenshots and the log are
   kept with the run (`emulator-check`).
3. **Release** (on `main` only, once the emulator check passed and the key is set): a Release `app-<number>` with `Marginalia.apk`,
   marked latest. The ten newest are kept.

To build it elsewhere: Android Studio (open `android/`), or the Android SDK and `./gradlew assembleDebug` in `android/`.

## The signing key

Android only installs an update signed with the same key as the app already installed. The key is a PKCS12 keystore (alias
`marginalia`, one password for the store and the key). GitHub holds it as the Actions secret **MARGINALIA_SIGNING_KEY**, whose value
is `password:base64-of-the-keystore` on one line (`.github/workflows/android.yml` reads it).

- It is never in this repository. Keep a copy of the keystore and its password somewhere of your own: GitHub can't show a secret
  again once it's saved.
- If the key were lost, a new one would work for new installs, but the phone would refuse it as an update: make a backup, uninstall
  the app, install the new one, restore.
- Without the secret the workflow still builds and checks the test copy; it publishes nothing.

## The code

- `app/src/main/java/io/github/lumiiifox/marginalia/`: `MainActivity` (the WebView, the file picker, links, Back), `Bridge` (what
  the page can ask of the phone, as `window.MarginaliaNative`), `Documents` (files in Documents › Marginalia), `OfflineCopies`
  (fonts and libraries kept for use without a connection).
- `js/native.js` is the page's side; `docs/CODEMAP.md` (The Android app) describes both.
- `tests/native.py` checks the page's side in the normal test run; `ci/smoke.py` checks the real app on the emulator.
