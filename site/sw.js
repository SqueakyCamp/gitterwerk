// Offline-Cache. Hülle: Netz zuerst, dann Cache. Folien (.bin): Cache zuerst.
const V = "gitterwerk-1", D = "gitterwerk-folien-1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("gitterwerk") && x !== V && x !== D).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url); if (e.request.method !== "GET" || u.host !== location.host) return;
  const put = (n, r) => { if (r.ok) { const c = r.clone(); caches.open(n).then(x => x.put(e.request, c)); } return r; };
  if (/\/\d+\.bin$/.test(u.pathname)) e.respondWith(caches.open(D).then(c => c.match(e.request)).then(h => h || fetch(e.request).then(r => put(D, r))));
  else e.respondWith(fetch(e.request).then(r => put(V, r)).catch(() => caches.match(e.request).then(h => h || Response.error())));
});
