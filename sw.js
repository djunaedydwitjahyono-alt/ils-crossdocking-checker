// Selalu ambil versi terbaru; simpanan hanya dipakai saat internet putus.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone();
    if (r.ok) caches.open('checker-v1').then(c => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match(e.request)));
});
