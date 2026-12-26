/* Stratený raj: appka sa otvorí aj bez internetu. Zvuk sťahuje a číta priamo stránka. */
const CACHE = 'raj-app-f01f55ffb1';
const FILES = ['./', 'manifest.webmanifest', 'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith('raj-app-') && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/audio/')) return;
  e.respondWith(caches.open(CACHE)
    .then(c => c.match(r.mode === 'navigate' ? './' : r, { ignoreSearch: true }))
    .then(hit => hit || fetch(r)));
});
