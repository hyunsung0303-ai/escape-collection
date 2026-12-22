/* ===== 주인공 류소연 얼굴 (대화창) ===== */
(function(){
const F=window.__SOY;if(!F||!F.b)return;
const st=document.createElement('style');st.textContent=`.soy{flex:none;width:46px;height:46px;border-radius:50%;overflow:hidden;align-self:center;margin-right:10px;border:2px solid var(--m,var(--ac,#f1d48a));box-shadow:0 2px 10px #0008;background:#111;transition:opacity .2s,transform .2s}.soy img{display:block;width:100%;height:100%;object-fit:cover}.soy.npc{border-color:#7ab0ff}.soy.o{opacity:.35;filter:grayscale(.6)}.soy.pop{transform:scale(1.08)}`;document.head.appendChild(st);
const HAP=/(열렸|풀렸|찾았|확보|발견|성공|맞물|해냈|됐다|딸깍|반짝|웃|고마)/,SUR=/(쾅|헉|깜짝|으악|갑자기|비명|꺄|!\?|\?!|누구|떨린|으스스|소름|정전|불이 나갔|철컥, 잠기)/;
const OTH=/^\s*[가-힣A-Za-z0-9 ]{1,8}\s*:\s|^\s*["「]/;
const NP=window.__NPC||{};const npc=t=>{const m=/^\s*([가-힣]{2,4})\s*:/.exec(t||'');return m&&NP[m[1]]?NP[m[1]]:null};
function face(t){t=t||'';const n=npc(t);if(n){if(SUR.test(t))return n.s||n.b;if(HAP.test(t)||/:\)|웃/.test(t))return n.h||n.b;return n.b}if(SUR.test(t))return F.s||F.b;if(HAP.test(t))return F.h||F.b;return F.b}
function put(el){const t=el.dataset.t||el.textContent;let f=el.previousElementSibling;if(!f||!f.classList||!f.classList.contains('soy')){f=document.createElement('span');f.className='soy';f.setAttribute('aria-hidden','true');f.innerHTML='<img alt="">';el.parentNode.insertBefore(f,el);if(getComputedStyle(el.parentNode).display.indexOf('flex')<0){el.parentNode.style.display='flex';el.parentNode.style.alignItems='center'}}
 el.classList.toggle('lng',(t||'').length>40);const src=face(t),im=f.firstChild;if(im.getAttribute('src')!==src)im.setAttribute('src',src);f.classList.toggle('o',OTH.test(t)&&!npc(t));f.classList.toggle('npc',!!npc(t));f.classList.remove('pop');void f.offsetWidth;f.classList.add('pop');setTimeout(()=>f.classList.remove('pop'),200)}
const SEL='#msg,#p3msg,#mumsg,.rmsg';
new MutationObserver(ms=>{for(const m of ms){const el=m.target;if(el.nodeType===1&&el.matches&&el.matches(SEL))put(el)}}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['data-t']});
document.querySelectorAll(SEL).forEach(put);
})();
