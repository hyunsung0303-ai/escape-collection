// 찰칵네컷 오프라인 저장. 같은 주소의 방탈출 게임 저장소(esc-*)는 건드리지 않는다.
const V = 'fourcut-11', FONTS = 'fourcut-fonts';
const CORE = ['./', 'index.html', 'booth.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('fourcut-') && k !== V && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET') return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return e.respondWith(caches.open(FONTS).then(async c => { const h = await c.match(r); if (h) return h; const n = await fetch(r); if (n.ok || n.type === 'opaque') c.put(r, n.clone()); return n; }));
  if (u.origin !== location.origin) return;
  // 새 버전을 먼저 받고, 인터넷이 없으면 저장본을 쓴다.
  // no-cache: 브라우저가 10분쯤 들고 있는 예전 파일을 그냥 쓰지 않고 서버에 새 버전이 있는지 꼭 물어본다
  e.respondWith(fetch(r.url, { cache: 'no-cache' }).then(n => { if (n.ok) { const k = n.clone(); caches.open(V).then(c => c.put(r, k)); } return n; }).catch(() => caches.open(V).then(c => c.match(r, { ignoreSearch: true })).then(h => h || Response.error())));
});
