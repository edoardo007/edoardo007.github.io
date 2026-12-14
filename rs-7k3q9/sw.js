// Serves the page from the tablet's own copy, so it runs without a connection.
// Change the version to make installed tablets fetch a new copy when they are online.
const CACHE = "regularity-v11";
const FILES = ["./", "index.html", "help.html", "manifest.json", "icon-192.png", "icon-512.png"];
self.addEventListener("install", (e) => {
  // "reload" skips the browser's own cache, which may still hold the previous version.
  e.waitUntil(caches.open(CACHE).then(
    (c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))));
  self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request))
  );
});
