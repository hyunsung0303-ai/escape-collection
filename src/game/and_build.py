src=open('/home/user/escape/index.html',encoding='utf-8').read()
head=r'''<script>
(function(){if(!window.Android)return;
try{Object.defineProperty(navigator,'vibrate',{configurable:true,value:function(p){try{Android.vibrate(JSON.stringify(Array.isArray(p)?p:[p]))}catch(e){}return true}})}catch(e){}
function b64(blob){return new Promise(function(r){var f=new FileReader();f.onload=function(){r(String(f.result).split(',')[1])};f.readAsDataURL(blob)})}
window.__aB64=b64;
try{Object.defineProperty(navigator,'share',{configurable:true,value:async function(d){var f=d&&d.files&&d.files[0];if(!f)throw new Error('no file');var r=Android.shareImage(await b64(f));if(r==='fail')throw new Error('fail')}});
Object.defineProperty(navigator,'canShare',{configurable:true,value:function(d){return !!(d&&d.files)}})}catch(e){}
var paused=[];window.__aPause=function(){};window.__aResume=function(){};
window.__aBack=function(){
 var vis=function(el){return el&&el.getClientRects().length>0&&getComputedStyle(el).visibility!=='hidden'};
 var ids=['shOv','dex','hs'];for(var i=0;i<ids.length;i++){var o=document.getElementById(ids[i]);if(o&&o.classList.contains('on')){o.classList.remove('on');return true}}
 var cs=[].slice.call(document.querySelectorAll('[data-close],.dxx,.hsx,[data-hclose],[data-nbx],[data-pzx]')).filter(vis);
 if(cs.length){cs[cs.length-1].click();return true}
 var h=document.getElementById('home');
 if(h&&h.hidden){var m=[].slice.call(document.querySelectorAll('#menuBtn,#mumenu,#p3menu,.rmenu')).filter(vis)[0];if(m){m.click();return true}if(window.goHome){window.goHome();return true}}
 return false};
})();
</script>
'''
src=src.replace('</title>','</title>\n'+head,1)
old="const a=document.createElement('a');a.href=sh._u;a.download='escape-record.png'"
assert old in src
src=src.replace(old,"if(window.Android&&sh._b){window.__aSaved=function(ok){n.textContent=ok?'사진첩(Pictures/방탈출)에 저장했어요.':'저장하지 못했어요.'};const r=Android.saveImage(await window.__aB64(sh._b));if(r!=='wait')window.__aSaved(r==='ok');return}"+old,1)
import re
src=re.sub(r'<meta name="claude:search"[^>]*>\n?','',src)
ff='''<style>
@font-face{font-family:"Gowun Batang";font-weight:700;font-display:swap;src:url(fonts/gowun-700.woff2) format("woff2")}
@font-face{font-family:"IBM Plex Sans KR";font-weight:500;font-display:swap;src:url(fonts/plex-500.woff2) format("woff2")}
@font-face{font-family:"IBM Plex Sans KR";font-weight:700;font-display:swap;src:url(fonts/plex-700.woff2) format("woff2")}
@font-face{font-family:"Jua";font-weight:400;font-display:swap;src:url(fonts/jua.woff2) format("woff2")}
@font-face{font-family:"Do Hyeon";font-weight:400;font-display:swap;src:url(fonts/dohyeon.woff2) format("woff2")}
@font-face{font-family:"Song Myung";font-weight:400;font-display:swap;src:url(fonts/songmyung.woff2) format("woff2")}
@font-face{font-family:"Noto Sans KR";font-weight:100 900;font-display:swap;src:url(fonts/noto-var.woff2) format("woff2")}
</style>'''
src2=re.sub(r'<link rel="preconnect" href="https://fonts.googleapis.com">\n?','',src)
src2=re.sub(r'<link href="https://fonts.googleapis.com/css2[^>]*>',ff,src2)
assert 'fonts.googleapis' not in src2
import os,shutil
for d in ['/home/user/escape/android/assets/','/home/user/escape/play/app/src/main/assets/']:
    open(d+'index.html','w',encoding='utf-8').write(src2)
    shutil.copytree('/tmp/claude-0/s/541884487660/scratchpad/fonts/out',d+'fonts',dirs_exist_ok=True)
print('ok',len(src))
