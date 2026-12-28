import re, json, hashlib, shutil, os
src=open('/home/user/escape/index.html',encoding='utf-8').read()
out='/home/user/escape/pwa/'
head='''<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#0b1110">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black">
<meta name="apple-mobile-web-app-title" content="방탈출">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" href="icons/favicon.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">'''
import shutil as _sh
FF='''<style>
@font-face{font-family:"Gowun Batang";font-weight:700;font-display:swap;src:url(fonts/gowun-700.woff2) format("woff2")}
@font-face{font-family:"IBM Plex Sans KR";font-weight:500;font-display:swap;src:url(fonts/plex-500.woff2) format("woff2")}
@font-face{font-family:"IBM Plex Sans KR";font-weight:700;font-display:swap;src:url(fonts/plex-700.woff2) format("woff2")}
@font-face{font-family:"Jua";font-weight:400;font-display:swap;src:url(fonts/jua.woff2) format("woff2")}
@font-face{font-family:"Do Hyeon";font-weight:400;font-display:swap;src:url(fonts/dohyeon.woff2) format("woff2")}
@font-face{font-family:"Song Myung";font-weight:400;font-display:swap;src:url(fonts/songmyung.woff2) format("woff2")}
@font-face{font-family:"Noto Sans KR";font-weight:100 900;font-display:swap;src:url(fonts/noto-var.woff2) format("woff2")}
</style>'''
src=re.sub(r'<link rel="preconnect" href="https://fonts.googleapis.com">\n?','',src)
src=re.sub(r'<link href="https://fonts.googleapis.com/css2[^>]*>',FF,src)
assert 'fonts.googleapis' not in src
_sh.copytree('/tmp/claude-0/s/541884487660/scratchpad/fonts/out',out+'fonts',dirs_exist_ok=True)
src=src.replace('<meta name="viewport" content="width=device-width,initial-scale=1">',head,1)
assert 'manifest.webmanifest' in src
inst=r'''<style>
#pwaI{position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9000;display:none;align-items:center;gap:10px;width:min(92vw,420px);padding:10px 10px 10px 16px;border-radius:16px;background:rgba(12,18,16,.94);border:1px solid rgba(227,182,90,.45);box-shadow:0 10px 30px rgba(0,0,0,.5);color:#f3ecdc;font:14px/1.4 "Noto Sans KR",system-ui,sans-serif;backdrop-filter:blur(8px)}
#pwaI.on{display:flex}#pwaI .t{flex:1}#pwaI b{color:#f6d48b}
#pwaI button{border:0;border-radius:11px;padding:9px 14px;font:700 14px "Noto Sans KR",sans-serif;cursor:pointer}
#pwaI .go{background:linear-gradient(#f6d48b,#d9a441);color:#1a1408}#pwaI .x{background:transparent;color:#a7b0a9;padding:9px 8px}
#pwaU{position:fixed;left:50%;top:calc(12px + env(safe-area-inset-top));transform:translateX(-50%);z-index:9001;display:none;padding:9px 14px;border-radius:12px;background:#1c2622;border:1px solid rgba(227,182,90,.45);color:#f3ecdc;font:600 13px "Noto Sans KR",sans-serif;cursor:pointer}
#pwaU.on{display:block}
html{background:#070a09}
</style>
<div id="pwaI" role="dialog" aria-label="앱 설치"><div class="t"></div><button class="go" hidden>설치</button><button class="x" aria-label="닫기">✕</button></div>
<div id="pwaU" role="button">✨ 새 버전이 있어요 · 눌러서 업데이트</div>
<script>
(function(){
var SA=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
var box=document.getElementById('pwaI'),txt=box.querySelector('.t'),go=box.querySelector('.go'),x=box.querySelector('.x'),dp=null;
var K='esc-pwa-hide',hid=+localStorage.getItem(K)||0,later=Date.now()-hid<3*864e5;
function show(h,btn){if(SA||later)return;txt.innerHTML=h;go.hidden=!btn;setTimeout(function(){box.classList.add('on')},2500)}
x.onclick=function(){box.classList.remove('on');localStorage.setItem(K,Date.now())};
addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;show('<b>앱으로 설치</b>하면 홈 화면에서 바로, 인터넷 없이도 플레이할 수 있어요.',true)});
go.onclick=async function(){if(!dp)return;dp.prompt();try{await dp.userChoice}catch(_){}dp=null;box.classList.remove('on')};
addEventListener('appinstalled',function(){box.classList.remove('on')});
var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
if(ios&&!SA)show('아래 <b>공유 버튼 ⬆︎</b> → <b>홈 화면에 추가</b>를 누르면 앱처럼 쓸 수 있어요.',false);
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 navigator.serviceWorker.register('sw.js').then(function(r){
  function ask(w){var u=document.getElementById('pwaU');u.classList.add('on');u.onclick=function(){w.postMessage('skip')}}
  if(r.waiting&&navigator.serviceWorker.controller)ask(r.waiting);
  r.addEventListener('updatefound',function(){var w=r.installing;w&&w.addEventListener('statechange',function(){if(w.state==='installed'&&navigator.serviceWorker.controller)ask(w)})});
  if(r.waiting)r.waiting.postMessage('skip');
  setInterval(function(){r.update().catch(function(){})},6e5);
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')r.update().catch(function(){})});
 }).catch(function(){});
 var rl=false,pend=false;function go(){if(rl)return;rl=true;location.reload()}
 navigator.serviceWorker.addEventListener('controllerchange',function(){if(!window.THEME||window.THEME==='home')go();else{pend=true;var u=document.getElementById('pwaU');u.textContent='✨ 새 버전 준비 완료 · 홈으로 나가면 적용돼요';u.classList.add('on');u.onclick=go;setTimeout(function(){u.classList.remove('on')},6000)}});
 var gh=window.goHome;if(gh)window.goHome=function(){if(pend)return go();return gh.apply(this,arguments)};
}
})();
</script>
</body>'''
i=src.rfind('</body>'); src=src[:i]+inst+src[i+7:]
src=re.sub(r'<meta name="claude:search"[^>]*>\n?','',src)
open(out+'index.html','w',encoding='utf-8').write(src)
ver=hashlib.sha1(src.encode()).hexdigest()[:8]
man={"name":"방탈출 컬렉션","short_name":"방탈출","description":"등대, 302호, 박물관, 산장, 분교, 궤도 정거장, 월요일 — 7개의 방과 마지막 방이 있는 모바일 방탈출 게임",
"lang":"ko","id":"./","start_url":"./","scope":"./","display":"standalone","orientation":"portrait",
"background_color":"#070a09","theme_color":"#0b1110","categories":["games"],
"icons":[{"src":"icons/icon-192.png","sizes":"192x192","type":"image/png","purpose":"any"},
{"src":"icons/icon-512.png","sizes":"512x512","type":"image/png","purpose":"any"},
{"src":"icons/maskable-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]}
open(out+'manifest.webmanifest','w',encoding='utf-8').write(json.dumps(man,ensure_ascii=False,indent=1))
sw='''const V='esc-%s';const CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png','icons/favicon.png','fonts/gowun-700.woff2','fonts/plex-500.woff2','fonts/plex-700.woff2','fonts/jua.woff2','fonts/dohyeon.woff2','fonts/songmyung.woff2','fonts/noto-var.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('esc-')&&k!==V&&k!=='esc-fonts').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){e.respondWith(caches.open('esc-fonts').then(async c=>{const h=await c.match(r);if(h)return h;try{const n=await fetch(r);if(n.ok||n.type==='opaque')c.put(r,n.clone());return n}catch(_){return new Response('',{status:504})}}));return}
 if(u.origin!==location.origin||['photo/','cube/'].some(d=>u.pathname.startsWith(new URL(d,self.registration.scope).pathname)))return;
 if(r.mode==='navigate'){e.respondWith(caches.match('index.html').then(h=>h||fetch(r)));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||fetch(r)));
});
'''%ver
open(out+'sw.js','w').write(sw)
open(out+'.nojekyll','w').write('')
print('ver',ver)
