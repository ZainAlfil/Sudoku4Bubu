// Offline support: everything the game needs is saved on the device at install,
// then served from there, so it opens in Airplane Mode.
// Bump CACHE whenever you change any file so installed copies update.
const CACHE = "sudoku4bubu-v2";
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE)
      // cache: "reload" skips the browser's HTTP cache so we store fresh files.
      .then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // Any page navigation (Home Screen launch, reload, odd URL) gets the game page.
    const cached = req.mode === "navigate"
      ? (await cache.match("./")) || (await cache.match("./index.html"))
      : await cache.match(req, { ignoreSearch: true });
    // Refresh the saved copy in the background when online.
    const network = fetch(req)
      .then(res => { if (res.ok && res.type === "basic" && !res.redirected) cache.put(req.mode === "navigate" ? "./" : req, res.clone()); return res; })
      .catch(() => null);
    if (cached) { e.waitUntil(network); return cached; }
    return (await network) || new Response("Offline", { status: 503, headers: { "Content-Type": "text/plain" } });
  })());
});
