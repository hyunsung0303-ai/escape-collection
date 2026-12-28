const V='esc-5b4b8d57';const CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png','icons/favicon.png','fonts/gowun-700.woff2','fonts/plex-500.woff2','fonts/plex-700.woff2','fonts/jua.woff2','fonts/dohyeon.woff2','fonts/songmyung.woff2','fonts/noto-var.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('esc-')&&k!==V&&k!=='esc-fonts').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){e.respondWith(caches.open('esc-fonts').then(async c=>{const h=await c.match(r);if(h)return h;try{const n=await fetch(r);if(n.ok||n.type==='opaque')c.put(r,n.clone());return n}catch(_){return new Response('',{status:504})}}));return}
 if(u.origin!==location.origin||['photo/','cube/'].some(d=>u.pathname.startsWith(new URL(d,self.registration.scope).pathname)))return;
 if(r.mode==='navigate'){e.respondWith(caches.match('index.html').then(h=>h||fetch(r)));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||fetch(r)));
});
