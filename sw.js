// Marginalia service worker: lets the app open offline and caches the reading libraries.
// Pages from this site are fetched fresh when the connection answers in time, so updates show up on the next open; on a connection
// that stalls the app opens from its saved copy within a few seconds.
const CACHE = "marginalia-v15";
// Every file index.html loads (tests/smoke.py checks this list against index.html).
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./css/app.css",
  "./js/native.js", "./data/glossary.js", "./data/thinkers.js", "./data/branches.js", "./data/recommendations.js",
  "./js/core.js", "./js/storage.js", "./js/cite.js", "./js/title-page.js", "./js/import.js", "./js/library.js", "./js/writing.js", "./js/study.js", "./js/logic.js", "./js/learning.js", "./data/course.js", "./js/course.js",
  "./js/reference.js", "./js/sheets.js", "./js/wikisource.js", "./js/bookmenu.js", "./js/reader.js", "./js/structure.js", "./js/audit.js", "./js/discovery.js", "./js/mastery.js", "./js/daily.js", "./js/cloud-backup.js", "./js/boot.js"];
// How long an opening waits for the page itself before using the saved copy, and how long one of its files waits once the page came.
const PAGE_WAIT = 3000, FILE_WAIT = 8000;
const indexURL = new URL("index.html", self.registration.scope).href;
const latestKey = new URL(".saved-opening", self.registration.scope).href;
const snapshots = new Map(); // in-progress preparations, shared by concurrent opens of the same release
const pinPrefix = new URL(".opening-client/", self.registration.scope).href;
// Persist each client's choice so worker suspension between the HTML and scripts is harmless.
async function prunePins(base) {
  const keys = (await base.keys()).filter(req => req.url.startsWith(pinPrefix));
  const live = new Set((await self.clients.matchAll({ includeUncontrolled: true })).map(client => client.id));
  for (const req of keys) {
    if (live.has(req.url.slice(pinPrefix.length))) continue;
    const pin = await base.match(req);
    if (pin && Date.now() - Number(pin.headers.get("x-pinned-at")) > 60000) await base.delete(req);
  }
}

// The static entry document uses quoted attributes. Only the app's own scripts and styles block startup.
function dependencies(html) {
  const urls = new Set();
  for (const [tag] of html.matchAll(/<(?:script|link)\b[^>]*>/gi)) {
    const attr = name => tag.match(new RegExp('\\s' + name + '\\s*=\\s*(["\'])(.*?)\\1', 'i'))?.[2];
    const path = /^<script/i.test(tag) ? attr("src") : attr("rel") === "stylesheet" ? attr("href") : null;
    if (!path) continue;
    const url = new URL(path, indexURL);
    if (url.href.startsWith(self.registration.scope)) urls.add(url.href);
  }
  return [...urls];
}
async function prepareOpening(html, response) {
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(html)));
  const name = CACHE + "-opening-" + Array.from(digest, byte => byte.toString(16).padStart(2, "0")).join("");
  if (snapshots.has(name)) return snapshots.get(name);
  const job = (async () => {
    const cache = await caches.open(name);
    // The index is written last. An incomplete download cannot publish this shell.
    const complete = await cache.match(indexURL);
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), FILE_WAIT);
    try {
      await cache.addAll(dependencies(html).map(url => new Request(url, { cache: complete ? "no-cache" : "reload", signal: controller.signal })));
      await cache.put(indexURL, response);
    } finally { clearTimeout(timer); }
    return name;
  })();
  snapshots.set(name, job);
  try { return await job; } finally { snapshots.delete(name); }
}

self.addEventListener("install", (e) => {
  // the saved copy is fetched from the site itself, never from the browser's HTTP cache, so it is one whole version
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: "reload" })))));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => /^marginalia-v\d+(?:$|-opening-)/.test(k) && k !== CACHE && !k.startsWith(CACHE + "-opening-")).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// The network's answer, or null once `ms` pass without one (the request goes on; its answer is then dropped).
const within = (p, ms) => Promise.race([p, new Promise((res) => setTimeout(() => res(null), ms))]);

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const keep = (res) => {
    if (res && (res.ok || res.type === "opaque")) {
      const copy = res.clone();
      e.waitUntil(caches.open(CACHE).then(cache => cache.put(req, copy)).catch(() => {}));
    }
    return res;
  };
  if (url.origin === self.location.origin && url.pathname.includes("/data/books/")) return;
  if (url.origin === self.location.origin) {
    e.respondWith((async () => {
      const base = await caches.open(CACHE);
      const page = req.mode === "navigate" && [self.registration.scope, indexURL].includes(url.origin + url.pathname);
      if (page) {
        const last = await base.match(latestKey);
        const name = last ? await last.text() : CACHE;
        const stable = name === CACHE ? base : await caches.open(name);
        const saved = await stable.match(indexURL) || await base.match(indexURL);
        const useShell = async (key, document) => {
          if (e.resultingClientId) await base.put(pinPrefix + e.resultingClientId,
            new Response(key, { headers: { "x-pinned-at": String(Date.now()) } }));
          return document;
        };
        e.waitUntil(prunePins(base).catch(() => {}));
        // Apply the document deadline to the body as well as the headers.
        const net = fetch(req.url, { cache: "no-cache", credentials: "same-origin" })
          .then(async res => ({ res, html: res.ok ? await res.clone().text() : "" })).catch(() => null);
        const answer = saved ? await within(net, PAGE_WAIT) : await net;
        if (!answer?.res.ok) return saved ? useShell(name, saved) : answer?.res || Response.error();
        const { res, html } = answer;
        try {
          const complete = await prepareOpening(html, res.clone());
          if (complete !== name) await base.put(latestKey, new Response(complete));
          return useShell(complete, res);
        } catch (err) {
          if (saved) return useShell(name, saved);
          throw err;
        }
      }
      const pin = e.clientId && await base.match(pinPrefix + e.clientId);
      const key = pin && await pin.text();
      if (key) {
        const hit = await (key === CACHE ? base : await caches.open(key)).match(req);
        if (hit) return hit;
      }
      const saved = await base.match(req);
      const net = fetch(req, { cache: "no-cache" }).catch(() => null);
      const res = saved ? await within(net, FILE_WAIT) : await net;
      if (res && (res.ok || !saved)) return keep(res);
      return saved || Response.error();
    })());
  } else if (/^(cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(url.hostname)) {
    // A library checked against its hash is asked for with CORS; a copy saved from before the check (opaque) can't answer that, so it
    // is fetched again, and the CORS copy replaces it.
    e.respondWith(caches.match(req).then((hit) => (hit && !(hit.type === "opaque" && req.mode === "cors") ? hit : fetch(req).then(keep))));
  }
});
