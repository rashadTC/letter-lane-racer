// Newest version when online, saved copy when offline.
const CACHE = 'letter-lane-racer-14336674';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('letter-lane-racer-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith('http')) return;
  const saved = () => caches.match(e.request, { ignoreSearch: true });
  const net = () => fetch(e.request.mode === 'navigate' ? new Request(e.request.url, { cache: 'no-cache' }) : e.request).then(res => {
    if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  });
  if (e.request.mode === 'navigate') {
    const n = net();
    e.respondWith(Promise.race([n, new Promise((_, no) => setTimeout(no, 4000))]).catch(() => saved().then(h => h || caches.match('./index.html')).then(h => h || n)));
    e.waitUntil(n.catch(() => {}));
  } else e.respondWith(saved().then(h => h || net()));
});
