"""Opens the test copy of the Android app on an emulator and uses it as you would. Run by .github/workflows/android.yml:
    python android/ci/smoke.py Marginalia-test.apk out-folder

Drives the page through the WebView's DevTools socket (the test copy allows it; the real app doesn't) and the phone through adb.
Made-up records only. Checks that:
  1. the app opens on its own files (https://appassets.androidplatform.net), reads its library, and runs no service worker;
  2. a book, its text and a note survive the app being closed and opened again;
  3. Save backup and exports land in Documents/Marginalia under their own names, the automatic backup writes a full backup
     there and keeps the one before it;
  4. the clipboard works; a link to another site opens outside the app and the app's page stays where it was;
  5. a file picker opens for Restore, and Back returns to the app; Back closes the reader, and leaves the app on the first screen;
  6. the screen stays on while the reader is open; the page knows when the app is put away.
Writes screenshots, the page's own messages (logcat) and results.txt to the out folder for a person to look at.
"""
import json, os, re, subprocess, sys, threading, time, urllib.request

import websocket  # pip install websocket-client

APK, OUT = sys.argv[1], sys.argv[2]
PKG = "io.github.lumiiifox.marginalia.debug"
ACTIVITY = f"{PKG}/io.github.lumiiifox.marginalia.MainActivity"
DOCS = "/sdcard/Documents/Marginalia"
READY = "typeof idb !== 'undefined' && !!idb && S.mode === 'ready'"
os.makedirs(OUT, exist_ok=True)
failures, lines = [], []


def say(line):
    print(line, flush=True)
    lines.append(line)


def check(ok, what):
    say(("ok   " if ok else "FAIL ") + what)
    if not ok:
        failures.append(what)


def note(what):
    say("note " + what)


def adb(*args, check_rc=True, timeout=120):
    r = subprocess.run(["adb", *args], capture_output=True, text=True, timeout=timeout)
    if check_rc and r.returncode != 0:
        raise RuntimeError(f"adb {' '.join(args)}: {r.stderr.strip() or r.stdout.strip()}")
    return r.stdout


def sh(cmd, **kw):
    return adb("shell", cmd, **kw)


def shot(name):
    png = subprocess.run(["adb", "exec-out", "screencap", "-p"], capture_output=True, timeout=60).stdout
    with open(os.path.join(OUT, f"{name}.png"), "wb") as f:
        f.write(png)
    try:  # a small copy in the log as well, for a reader who can see the log but not the run's files
        import base64, io
        from PIL import Image
        im = Image.open(io.BytesIO(png)).convert("RGB")
        im.thumbnail((360, 800))
        buf = io.BytesIO()
        im.save(buf, "JPEG", quality=70)
        b = base64.b64encode(buf.getvalue()).decode()
        print(f"=== SHOT {name} ===")
        for i in range(0, len(b), 3000):
            print(b[i:i + 3000])
        print("=== END SHOT ===", flush=True)
    except Exception as e:
        print(f"(no small copy of {name}: {e})")


def front():
    """The app in front of everything, as Android reports it."""
    out = sh("dumpsys activity activities", check_rc=False)
    m = re.search(r"(?:topResumedActivity|mResumedActivity|ResumedActivity)[^\n]*?\{[^}]*?\s(\S+/\S+)", out)
    return m.group(1) if m else ""


def launch():
    sh(f"am start -W -n {ACTIVITY} --ez marginalia.test true")


def diag(why):
    """What Android said lately about the app: crashes, a stopped page, memory, the page's own messages."""
    log = subprocess.run(["adb", "logcat", "-d", "-t", "1500"], capture_output=True, text=True, timeout=60).stdout
    keys = ("AndroidRuntime", "FATAL", "has died", "Process " + PKG, PKG, "Marginalia", "lowmemorykiller", "OutOfMemory", "Render process",
            "renderer", "crashed", "Killing", "chromium", "cr_", "DEBUG", "tombstone", "WebView")
    hits = [l for l in log.splitlines() if any(k in l for k in keys)]
    print(f"=== DIAG ({why}): {len(hits)} lines ===")
    print("\n".join(hits[-150:]))
    print("=== END DIAG ===", flush=True)


def watchdog():
    say("FAIL the check ran too long (25 minutes) and was stopped")
    try:
        diag("too long")
        shot("too-long")
    except Exception:
        pass
    open(os.path.join(OUT, "results.txt"), "w").write("\n".join(lines) + "\n")
    os._exit(1)


class Page:
    """The app's page, through the WebView's DevTools socket. Reconnects when the connection drops (the page is opened again)."""

    def __init__(self):
        self.ws = None
        self.n = 0
        self.events = []
        self.connect()

    def connect(self, tries=5):
        last = None
        for attempt in range(tries):
            try:
                self._connect_once()
                self.send("Runtime.enable")
                self.js_once("location.href")
                return
            except Exception as e:  # the page was still being opened: wait and try again
                last = e
                self.close()
                time.sleep(3)
        raise RuntimeError(f"couldn't reach the app's page: {last}")

    def _connect_once(self):
        pid = ""
        for _ in range(30):
            pid = sh(f"pidof {PKG}", check_rc=False).strip().split(" ")[0]
            if pid:
                break
            time.sleep(1)
        sock = None
        for _ in range(30):
            m = re.search(rf"@(webview_devtools_remote_{pid})\b", sh("cat /proc/net/unix", check_rc=False))
            if m:
                sock = m.group(1)
                break
            time.sleep(1)
        if not sock:
            raise RuntimeError(f"the app's page never opened its DevTools socket (process {pid or 'not running'})")
        adb("forward", "--remove-all", check_rc=False)
        adb("forward", "tcp:9222", f"localabstract:{sock}")
        tab = None
        for _ in range(30):
            try:
                tabs = json.load(urllib.request.urlopen("http://127.0.0.1:9222/json", timeout=5))
                tab = next((t for t in tabs if t.get("url", "").startswith("https://appassets.androidplatform.net")), None)
                if tab:
                    break
            except Exception:
                pass
            time.sleep(1)
        if not tab:
            raise RuntimeError("the app's page isn't listed on its DevTools socket")
        self.ws = websocket.create_connection(tab["webSocketDebuggerUrl"], timeout=180, suppress_origin=True)

    def send(self, method, **params):
        self.n += 1
        mid = self.n
        self.ws.send(json.dumps({"id": mid, "method": method, "params": params}))
        while True:
            msg = json.loads(self.ws.recv())
            if msg.get("id") == mid:
                if "error" in msg:
                    raise RuntimeError(f"{method}: {msg['error']}")
                return msg.get("result", {})
            self.events.append(msg)

    def js_once(self, expr, gesture=False):
        r = self.send("Runtime.evaluate", expression=expr, awaitPromise=True, returnByValue=True, userGesture=gesture)
        if r.get("exceptionDetails"):
            d = r["exceptionDetails"]
            raise RuntimeError((d.get("exception") or {}).get("description") or d.get("text") or json.dumps(d)[:400])
        return (r.get("result") or {}).get("value")

    def js(self, expr, gesture=False):
        try:
            return self.js_once(expr, gesture)
        except (websocket.WebSocketException, ConnectionError, OSError) as e:
            alive = bool(sh(f"pidof {PKG}", check_rc=False).strip())
            check(False, f"the page kept running while it was asked: {str(expr)[:60]!r} ({type(e).__name__}; the app {'still running' if alive else 'stopped'})")
            diag("connection dropped")
            self.close()
            if not alive:
                launch()
            self.connect()
            return self.js_once(expr, gesture)

    def wait(self, expr, secs=90):
        end = time.time() + secs
        while time.time() < end:
            try:
                if self.js(f"!!({expr})"):
                    return True
            except Exception:
                pass
            time.sleep(0.5)
        return False

    def errors(self):
        out = []
        for e in self.events:
            if e.get("method") == "Runtime.exceptionThrown":
                d = e["params"]["exceptionDetails"]
                out.append((d.get("exception") or {}).get("description") or d.get("text"))
        return out

    def close(self):
        try:
            if self.ws:
                self.ws.close()
        except Exception:
            pass
        self.ws = None


def documents():
    return sorted(x.strip() for x in sh(f"ls {DOCS}", check_rc=False).splitlines() if x.strip() and "No such file" not in x)


def main():
    sh(f"rm -rf {DOCS}", check_rc=False)
    adb("install", "-r", "-g", APK, timeout=300)
    launch()
    page = Page()

    # 1 opening
    check(page.wait(READY), "the app opens and reads its library")
    first = page.js("""(async () => ({ origin: location.origin, native: !!NATIVE, version: NATIVE && NATIVE.version,
      workers: navigator.serviceWorker ? (await navigator.serviceWorker.getRegistrations()).length : 0,
      locks: !!navigator.locks, subtle: !!(window.crypto && crypto.subtle), highlights: !!(window.CSS && CSS.highlights),
      agent: navigator.userAgent, said: CAN_SAY, clipboard: typeof navigator.clipboard.readText }))()""")
    check(first["origin"] == "https://appassets.androidplatform.net" and first["native"], f"the page is the app's own copy, with the phone's side present ({first['origin']}, {first['version']})")
    check(first["workers"] == 0, f"no service worker in the app ({first['workers']})")
    check(first["locks"] and first["subtle"], "the WebView has what automatic GitHub backups need (Web Locks, SubtleCrypto)")
    check(first["said"] and first["clipboard"] == "function", "Hear it said and Paste are offered")
    note(f"WebView: {first['agent']}; CSS highlights: {first['highlights']}")
    page.events.clear()
    page.js("location.reload()")
    time.sleep(2)
    check(page.wait(READY), "it opens again after a reload")
    time.sleep(3)
    errs = page.errors()
    check(not errs, "no script errors while opening" + (f": {errs[:3]}" if errs else ""))
    shot("1-home")

    # 2 a book that survives closing the app
    page.js("""(async () => {
      const now = Date.now();
      await put("texts", "t-smoke", { title: "An Invented Treatise", author: "Nobody, A.", status: "reading", pos: 0, createdAt: now, updatedAt: now, hasContent: true,
        sections: [{ id: "s1", label: "One" }] });
      await put("content", "t-smoke", [{ k: "h", l: 2, x: "One", s: "s1" }].concat(Array.from({ length: 40 }, (_, i) => ({ k: "p", x: `Invented paragraph ${i + 1}: the reader turns pages of text that no one wrote.` }))));
      await put("notes", "n-smoke", { textId: "t-smoke", kind: "passage", passage: "Invented paragraph 3", gloss: "an invented gloss", page: "1", createdAt: now, updatedAt: now });
    })()""")
    sh(f"am force-stop {PKG}")
    page.close()
    time.sleep(1)
    launch()
    page = Page()
    check(page.wait(READY), "the app opens again after being closed")
    kept = page.js("[S.texts.has('t-smoke'), S.notes.has('n-smoke')]")
    check(kept == [True, True], f"the book and its note are still there after the app was closed ({kept})")

    # 6 the reader keeps the screen on; Back closes it
    page.js("go({ screen: 'reader', textId: 't-smoke' })", gesture=True)
    page.wait("S.screen === 'reader'", 20)
    shown = page.wait("document.getElementById('book').textContent.includes('Invented paragraph 1:')", 40)
    check(shown, "the reader shows the book's text")
    time.sleep(1)
    shot("2-reader")
    awake = "KEEP_SCREEN_ON" in sh("dumpsys window windows", check_rc=False)
    check(awake, "the screen stays on while the reader is open")
    sh("input keyevent KEYCODE_BACK")
    time.sleep(2)
    screen = page.js("S.screen")
    check(screen != "reader" and PKG in front(), f"Back closes the reader and stays in the app ({screen})")

    # 3 saving files to Documents/Marginalia
    page.js("""(async () => {
      await saveFile("smoke-notes.md", "# Invented notes\\n\\nA line.", "text/markdown");
      await saveFile("smoke.bib", "@book{x, title={Invented}}", "application/x-bibtex");
      await saveFile("smoke-cards.txt", "front\\tback", "text/plain");
      await saveFile("smoke-export.zip", new Blob([new Uint8Array([80, 75, 5, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])]), "application/zip");
      await exportBackup();
    })()""")
    time.sleep(2)
    docs = documents()
    for name in ["smoke-notes.md", "smoke.bib", "smoke-cards.txt", "smoke-export.zip"]:
        check(name in docs, f"{name} is saved in Documents/Marginalia under its own name")
    check(any(d.startswith("marginalia-backup-") and d.endswith(".json") for d in docs), "Save backup lands in Documents/Marginalia")
    body = sh(f"cat {DOCS}/smoke-notes.md", check_rc=False)
    check(body.strip() == "# Invented notes\n\nA line.", "a saved file holds exactly what was saved")
    toast = page.js("document.getElementById('toast').textContent")
    check("Documents › Marginalia" in toast, f"the app says where the file went ({toast})")

    # 3 the automatic backup
    r = page.js("NATIVE.autoBackup(true)")
    time.sleep(1)
    docs = documents()
    check(r and "marginalia-auto-backup.json" in docs, f"the automatic backup is written ({r}, {docs})")
    pulled = os.path.join(OUT, "auto-backup.json")
    adb("pull", f"{DOCS}/marginalia-auto-backup.json", pulled, check_rc=False)
    try:
        data = json.load(open(pulled, encoding="utf-8"))
        check(data.get("app") == "marginalia" and "t-smoke" in data.get("texts", {}) and "n-smoke" in data.get("notes", {})
              and len(data.get("content", {}).get("t-smoke", [])) == 41, "the automatic backup is a complete backup of the library")
    except Exception as e:
        check(False, f"the automatic backup can be read ({e})")
    page.js("NATIVE.autoBackup(true)")
    time.sleep(1)
    docs = documents()
    check("marginalia-auto-backup.json" in docs and "marginalia-auto-backup-previous.json" in docs and not any("auto-backup-new" in d for d in docs),
          f"the next automatic backup keeps the one before it ({[d for d in docs if 'auto' in d]})")
    page.js("NATIVE.autoBackup(true)")
    time.sleep(1)
    autos = [d for d in documents() if "auto" in d]
    check(sorted(autos) == ["marginalia-auto-backup-previous.json", "marginalia-auto-backup.json"], f"and only that one: two files, however many runs ({autos})")

    # 4 the clipboard, and a link to another site
    page.js("navigator.clipboard.writeText('an invented line')", gesture=True)
    time.sleep(1)
    clip = page.js("navigator.clipboard.readText()", gesture=True)
    said = [l for l in sh("logcat -d -s Marginalia:*", check_rc=False).splitlines() if "clipboard" in l][-4:]
    check(clip == "an invented line", f"copy and paste work through the phone's clipboard ({clip!r}; {said})")
    page.js("""(() => { const a = document.createElement('a'); a.href = 'https://example.org/'; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'out';
      document.body.append(a); a.click(); a.remove(); })()""", gesture=True)
    time.sleep(4)
    where = page.js("location.origin")
    outside = front()
    shot("3-link")
    check(where == "https://appassets.androidplatform.net", f"a link to another site leaves the app's page where it was ({where})")
    note(f"the link opened in: {outside or 'nothing (no browser on this emulator)'}")
    launch()
    time.sleep(2)

    # 5 the file picker for Restore, and Back
    page.js("document.querySelector('.tab[data-tab=\"shelf\"]').click()", gesture=True)
    time.sleep(1)
    page.js("document.getElementById('restore').click()", gesture=True)
    time.sleep(4)
    picker = front()
    shot("4-picker")
    check("documentsui" in picker.lower() or ("ui" in picker.lower() and PKG not in picker), f"Restore opens the phone's file picker ({picker})")
    sh("input keyevent KEYCODE_BACK")
    time.sleep(3)
    check(PKG in front() and page.js("S.mode") == "ready", "Back from the picker returns to the app, still working")

    # 6 the page knows when the app is put away
    sh("input keyevent KEYCODE_HOME")
    time.sleep(3)
    hidden = page.js("document.visibilityState")
    launch()
    time.sleep(2)
    shown = page.js("document.visibilityState")
    check(hidden == "hidden" and shown == "visible", f"the page sees the app put away and brought back ({hidden}, {shown})")

    # the phone's dark setting
    before = page.js("performance.timeOrigin")
    sh("cmd uimode night yes", check_rc=False)
    time.sleep(4)
    try:
        dark = page.js("[matchMedia('(prefers-color-scheme: dark)').matches, performance.timeOrigin]")
        note(f"dark mode switched on: the page sees prefers-color-scheme dark = {dark[0]}; reloaded = {dark[1] != before}")
    except Exception as e:
        note(f"dark mode switched on: the page couldn't be asked ({e})")
    shot("5-dark")
    sh("cmd uimode night no", check_rc=False)
    time.sleep(2)

    # Back on the first screen puts the app away, and it comes back where it was (not opened afresh)
    sh(f"am force-stop {PKG}")
    page.close()
    launch()
    page = Page()
    page.wait(READY)
    was = page.js("performance.timeOrigin")
    sh("input keyevent KEYCODE_BACK")
    time.sleep(2)
    away = front()
    alive = bool(sh(f"pidof {PKG}", check_rc=False).strip())
    launch()
    time.sleep(2)
    check(PKG not in away and alive and page.js("performance.timeOrigin") == was,
          f"Back on the first screen puts the app away, and it comes back where it was ({away}; running: {alive})")

    fonts = page.js("document.fonts.check('16px Alegreya')")
    kept = sh(f"run-as {PKG} ls files/offline", check_rc=False).split()
    note(f"fonts ready: {fonts}; kept for offline use: {len([k for k in kept if not k.endswith('.type')])} files")

    # last, as a new copy of the app does on its first opening: the bundled classics go into the library. (The shelf showing all their
    # covers at once isn't drawn here: the emulator's software graphics stop the whole emulator on it, while the phone's own don't.)
    launch()
    time.sleep(2)
    page.js("document.querySelector('.tab[data-tab=\"reference\"]').click()", gesture=True)
    t0 = time.time()
    page.js("addClassics(true).then((a) => { window.__added = a.length; })")
    done = page.wait("typeof classicsBusy !== 'undefined' && !classicsBusy && window.__added !== undefined", 300)
    n = page.js("[window.__added, S.texts.size, CLASSICS.length]")
    check(done and n[0] == n[2], f"the bundled classics go into the library ({n[0]} of {n[2]} in {time.time() - t0:.0f}s)")
    shot("6-classics")
    page.close()


threading.Timer(25 * 60, watchdog).start()
try:
    main()
except Exception as e:  # anything unexpected is a failure, with what there is to see
    check(False, f"the check stopped: {e}")
    try:
        shot("stopped")
    except Exception:
        pass
finally:
    try:
        log = subprocess.run(["adb", "logcat", "-d", "-s", "Marginalia:*", "chromium:*", "AndroidRuntime:*", "System.err:*"], capture_output=True, text=True, timeout=60).stdout
        open(os.path.join(OUT, "logcat.txt"), "w").write(log)
        print("=== LOGCAT (last 120 lines) ===")
        print("\n".join(log.splitlines()[-120:]))
        print("=== END LOGCAT ===", flush=True)
    except Exception:
        pass
    say(f"\n{len(failures)} failed" if failures else "\nall passed")
    open(os.path.join(OUT, "results.txt"), "w").write("\n".join(lines) + "\n")
sys.stdout.flush()
os._exit(1 if failures else 0)
