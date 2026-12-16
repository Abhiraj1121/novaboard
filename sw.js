/* NovaBoard service worker: after one online visit the app (and its CDN libraries) opens offline.
   AI / image / live-share requests are never cached. Bump CACHE when you want everyone to re-download. */
const CACHE = 'novaboard-v13';
const CDN = ['cdnjs.cloudflare.com', 'cdn.jsdelivr.net', 'cdn.tailwindcss.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.add('./').catch(() => {}))); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url), cdn = CDN.includes(url.hostname);
  if (url.origin !== location.origin && !cdn) return;
  const store = (res) => { if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; };
  if (cdn) { e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then(store))); return; }
  e.respondWith(fetch(req).then(store).catch(() => caches.match(req).then((h) => h || caches.match('./'))));
});
