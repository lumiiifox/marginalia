// Marginalia: what changes when the app runs as the Android app (android/), where the phone's own side answers to
// window.MarginaliaNative. On the website this file does nothing. Loaded first by index.html (see CLAUDE.md).
//
// In the app: files you save go to the phone's Documents › Marginalia folder; an automatic backup is written there once a day; the
// clipboard, the share sheet, keeping the screen on, the phone's voice and a buzz go through the phone itself; the status bar takes
// the page's colour. The website's service worker isn't used: the app's files are inside the app.
const NATIVE = (() => {
  const B = window.MarginaliaNative;
  if (!B) return null;
  let info = {};
  try { info = JSON.parse(B.info()) || {}; } catch {}
  // The test copy on the emulator check: the app behaves as it does under the website's automated tests (the classics wait to be asked for).
  if (info.test) try { Object.defineProperty(navigator, "webdriver", { value: true, configurable: true }); } catch {}
  const waiting = new Map(); // id -> { res, rej } for files being saved

  // A Blob's bytes as base64, a piece at a time, so a large backup never sits in memory twice over.
  const base64 = (blob) => new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => res(String(fr.result).slice(String(fr.result).indexOf(",") + 1));
    fr.onerror = () => rej(fr.error);
    fr.readAsDataURL(blob);
  });
  const PIECE = 768 * 1024;
  async function save(name, blob, type, kind = "file") {
    const id = B.begin(kind, name, type || blob.type || "");
    if (!id) throw new Error("The phone didn't start the file.");
    try {
      for (let at = 0; at < blob.size; at += PIECE) {
        if (!B.append(id, await base64(blob.slice(at, at + PIECE)))) throw new Error("The phone couldn't write the file.");
      }
    } catch (e) { B.cancel(id); throw e; }
    return new Promise((res, rej) => { waiting.set(id, { res, rej }); B.finish(id); });
  }
  function _done(id, ok, detail) {
    const w = waiting.get(id); if (!w) return;
    waiting.delete(id);
    if (ok) w.res(detail || {}); else w.rej(new Error((detail && detail.error) || "The file wasn't saved."));
  }

  /* ---------- the automatic backup: once a day, to Documents › Marginalia, the one before it kept too ---------- */
  const AUTO_KEY = "mg-native-auto", EVERY = 20 * 3600 * 1000, IDLE = 60 * 1000;
  let autoBusy = false, lastTouch = Date.now();
  const autoLast = () => { try { return +localStorage.getItem(AUTO_KEY) || 0; } catch { return 0; } };
  // A library that is only what a new copy of the app starts with (the bundled classics, unread; questions only shown) has
  // nothing to keep.
  function worthKeeping() {
    if (["notes", "drafts", "terms", "compares", "paths", "wishlist", "mastery"].some((k) => S[k] && S[k].size)) return true;
    for (const r of (S.daily || new Map()).values()) if (r && (r.answer || r.kept || (r.followups && r.followups.length))) return true;
    for (const [id, t] of S.texts) if (!String(id).startsWith("classic-") || (t && (t.pos > 0 || (t.status && t.status !== "queued")))) return true;
    return false;
  }
  // The backup as JSON, written into a Blob a few megabytes at a time, so a large library never becomes one huge string.
  // The same text as JSON.stringify(data).
  function backupBlob(data) {
    const blobs = [], parts = []; let size = 0;
    const add = (s) => { parts.push(s); size += s.length; if (size > 4e6) { blobs.push(new Blob(parts)); parts.length = 0; size = 0; } };
    add("{"); let first = true;
    for (const [k, v] of Object.entries(data)) {
      if (v === undefined || typeof v === "function") continue;
      add((first ? "" : ",") + JSON.stringify(k) + ":"); first = false;
      if (v && typeof v === "object" && !Array.isArray(v) && typeof v.toJSON !== "function") {
        add("{"); let f = true;
        for (const [id, rec] of Object.entries(v)) {
          const j = JSON.stringify(rec); if (j === undefined) continue;
          add((f ? "" : ",") + JSON.stringify(id) + ":" + j); f = false;
        }
        add("}");
      } else add(JSON.stringify(v));
    }
    add("}");
    blobs.push(new Blob(parts));
    return new Blob(blobs, { type: "application/json" });
  }
  async function autoBackup(force = false) {
    if (autoBusy || typeof idb === "undefined" || !idb || S.mode !== "ready") return null;
    if (!force && Date.now() - autoLast() < EVERY) return null;
    if (!worthKeeping()) return null;
    autoBusy = true;
    try {
      const r = await save("marginalia-auto-backup.json", backupBlob(await backupData()), "application/json", "auto");
      try { localStorage.setItem(AUTO_KEY, String(Date.now())); } catch {}
      const el = document.getElementById("autobackup"); if (el) el.textContent = autoLine();
      return r;
    } catch (e) {
      console.warn("automatic backup:", e && e.message);
      return null;
    } finally { autoBusy = false; }
  }
  function autoLine() {
    const last = autoLast();
    if (!last) return `Automatic backup: once a day, to Documents › Marginalia on this phone, as soon as the library has something of yours.`;
    const when = new Date(last).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
    return `Automatic backup: ${when}, to Documents › Marginalia on this phone (the one before it is kept as …-previous).`;
  }
  // It runs when the app is put away, or after a minute without a touch while it's open, so it never holds up what you're doing.
  function start() {
    for (const ev of ["pointerdown", "keydown", "wheel", "scroll"]) document.addEventListener(ev, () => { lastTouch = Date.now(); }, { passive: true, capture: true });
    setInterval(() => { if (Date.now() - lastTouch > IDLE) autoBackup(); }, 5 * 60 * 1000);
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") autoBackup(); });
  }

  /* ---------- the phone's own clipboard, share sheet, screen, voice and buzz, in place of the browser's ---------- */
  const define = (obj, key, value) => { try { Object.defineProperty(obj, key, { value, configurable: true, writable: true }); } catch {} };
  define(navigator, "clipboard", {
    async writeText(t) { if (!B.copyText(String(t))) throw new Error("Copy failed."); },
    async readText() { return B.readClipboard() || ""; },
    async write(items) {
      let html = "", text = "";
      for (const it of items || []) for (const type of it.types || []) {
        const b = await it.getType(type);
        if (type === "text/html") html = await b.text(); else if (type === "text/plain") text = await b.text();
      }
      if (!B.copyHtml(html, text)) throw new Error("Copy failed.");
    },
    async read() { throw new DOMException("Reading rich text from the clipboard isn't supported.", "NotAllowedError"); },
  });
  define(navigator, "share", async (d = {}) => { B.share(String(d.title || ""), [d.text, d.url].filter(Boolean).join("\n")); });
  define(navigator, "canShare", (d) => !(d && d.files && d.files.length));
  define(navigator, "vibrate", (p) => { try { B.vibrate(JSON.stringify(p)); } catch {} return true; });
  // Screen wake lock: the screen stays on while any lock is held; the page lets its locks go when it's hidden, as a browser does.
  const locks = new Set();
  const awake = () => B.keepAwake(locks.size > 0);
  define(navigator, "wakeLock", {
    async request() {
      const l = new EventTarget();
      l.type = "screen"; l.released = false;
      l.release = async () => { if (l.released) return; l.released = true; locks.delete(l); awake(); l.dispatchEvent(new Event("release")); };
      locks.add(l); awake();
      return l;
    },
  });
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") for (const l of [...locks]) l.release(); });
  // The phone's voice for "Hear it said": the page uses speechSynthesis, which the app's WebView doesn't have.
  class Utterance extends EventTarget {
    constructor(text) { super(); this.text = String(text || ""); this.lang = ""; this.rate = 1; this.pitch = 1; this.volume = 1; this.voice = null; }
  }
  define(window, "SpeechSynthesisUtterance", Utterance);
  define(window, "speechSynthesis", {
    speaking: false, pending: false, paused: false, onvoiceschanged: null,
    speak(u) { B.speak(String((u && u.text) || ""), String((u && u.lang) || "en"), +(u && u.rate) || 1); },
    cancel() { B.stopSpeaking(); }, pause() {}, resume() {}, getVoices() { return []; },
    addEventListener() {}, removeEventListener() {},
  });

  /* ---------- the status bar takes the page's colour: the theme-color for the theme in use (the reader sets its paper's) ---------- */
  function barColor() {
    const forced = document.documentElement.dataset.theme;
    const dark = forced ? forced === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    const metas = [...document.querySelectorAll('meta[name="theme-color"]')];
    const m = metas.find((x) => (x.media || "").includes(dark ? "dark" : "light")) || metas[0];
    return m && m.content;
  }
  let lastBar = "";
  function bars() { const c = barColor(); if (c && c !== lastBar) { lastBar = c; try { B.setBars(c); } catch {} } }
  document.addEventListener("DOMContentLoaded", () => {
    bars();
    new MutationObserver(bars).observe(document.head, { attributes: true, subtree: true, attributeFilter: ["content", "media"] });
    new MutationObserver(bars).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", bars);
  });

  return { version: info.version || "", build: info.build || 0, folder: info.folder || "Documents/Marginalia", save, _done, autoBackup, autoLine, backupBlob, start };
})();
