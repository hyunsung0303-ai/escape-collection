// src/cube/pwa.mjs가 만든 파일. 한 버전의 파일을 통째로 저장해 두고 쓴다(섞이지 않게). 방탈출(esc-)과 사진(fourcut-) 저장소는 건드리지 않는다.
const V = 'memcube-13cbcb5c32', CORE = ["./","index.html","game.js","models.js","logic.js","levels.js","endless.js","twist.js","music.js","i18n.js","share.js","privacy.html","vendor/three.min.js","jua.woff2","manifest.webmanifest","icon.png","icon-192.png","icon-512.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('memcube-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return; e.respondWith(caches.open(V).then(c => c.match(r, { ignoreSearch: true })).then(m => m || fetch(r))); });
