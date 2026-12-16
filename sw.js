// Bộ nhớ đệm ngoại tuyến: lưu sẵn vỏ app, dữ liệu và ảnh; thời tiết và bản đồ Google luôn cần mạng.
const V = 'hg-v1';
const CORE = ['./', 'index.html', 'style.css', 'app.js', 'data.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'icon-180.png',
  'img/hero.jpg','img/mapileng.jpg','img/nhoque.jpg','img/lungcu.jpg','img/lungcu2.jpg','img/dongvan.jpg','img/quanba.jpg','img/road.jpg','img/saphin.jpg','img/meovac.jpg','img/hg.jpg'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.hostname.includes('open-meteo')) return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(hit => {
    const net = fetch(e.request).then(r => { if ((r.ok || r.type === 'opaque') && (u.origin === location.origin || u.hostname.includes('fonts.g') || u.hostname.includes('wikimedia.org'))) { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});
