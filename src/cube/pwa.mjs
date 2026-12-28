// cube/ 파일을 고친 뒤 꼭 실행: node src/cube/pwa.mjs  (내용으로 버전을 정해 cube/sw.js를 만든다)
import { readFileSync, writeFileSync } from 'node:fs'; import { createHash } from 'node:crypto';
const D = new URL('../../cube/', import.meta.url), FILES = ['index.html', 'game.js', 'models.js', 'logic.js', 'levels.js', 'endless.js', 'twist.js', 'music.js', 'i18n.js', 'share.js', 'privacy.html', 'vendor/three.min.js', 'jua.woff2', 'manifest.webmanifest', 'icon.png', 'icon-192.png', 'icon-512.png'];
const h = createHash('sha256'); for (const f of FILES) h.update(readFileSync(new URL(f, D)));
const out = `// src/cube/pwa.mjs가 만든 파일. 한 버전의 파일을 통째로 저장해 두고 쓴다(섞이지 않게). 방탈출(esc-)과 사진(fourcut-) 저장소는 건드리지 않는다.
const V = 'memcube-${h.digest('hex').slice(0, 10)}', CORE = ${JSON.stringify(['./', ...FILES])};
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('memcube-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return; e.respondWith(caches.open(V).then(c => c.match(r, { ignoreSearch: true })).then(m => m || fetch(r))); });
`;
if (process.argv[2] === '--check') { const ok = readFileSync(new URL('sw.js', D), 'utf8') === out; console.log('sw.js', ok ? '통과' : '실패: node src/cube/pwa.mjs를 실행하세요'); process.exitCode = ok ? 0 : 1; } else writeFileSync(new URL('sw.js', D), out);
