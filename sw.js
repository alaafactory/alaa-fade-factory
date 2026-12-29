// Network first: visitors always get the latest version; the cache is only used offline.
const CACHE = "alaa-fade-v1";
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req, { cache: "no-cache" })
      .then(res => {
        if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(req, copy))); }
        return res;
      })
      .catch(() => caches.match(req).then(r => r || Response.error()))
  );
});
