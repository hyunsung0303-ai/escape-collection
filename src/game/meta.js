{
/* ================= 업적 · 도감 · 기록 카드 · 기억 조각 ================= */
const MCSS=`
#achT{position:fixed;left:50%;top:max(14px,env(safe-area-inset-top));translate:-50% calc(-100% - 40px);z-index:90;display:flex;align-items:center;gap:10px;padding:10px 16px 10px 12px;border-radius:16px;background:#1b1f26f2;border:1px solid #f1d48a66;color:#f6f1e6;box-shadow:0 10px 30px #0008;transition:translate .35s cubic-bezier(.3,1.3,.6,1);pointer-events:none;max-width:92vw}
#achT.on{translate:-50% 0}#achT i{font-style:normal;font-size:26px}#achT small{display:block;font-size:11px;color:#f1d48a;font-weight:700}#achT b{font-size:15px}
#dex,#shOv{position:fixed;inset:0;z-index:80;display:none;background:#0b0e12f7;color:#f1ece2;overflow:auto;-webkit-overflow-scrolling:touch}
#dex.on,#shOv.on{display:block}
.dxw{max-width:520px;margin:0 auto;padding:max(16px,env(safe-area-inset-top)) 16px 40px}
.dxh{display:flex;align-items:center;gap:10px;margin-bottom:12px}.dxh h2{flex:1;margin:0;font:700 24px "Noto Sans KR",sans-serif}
.dxx{width:40px;height:40px;border-radius:50%;border:1px solid #ffffff2a;background:#ffffff0d;color:#f1ece2;font-size:16px}
.dxs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:16px}.dxs div{padding:10px;border-radius:14px;background:#ffffff0b;text-align:center;font-size:11.5px;color:#9aa6b0}.dxs b{display:block;font-size:20px;color:#f1d48a}
.dxt{font-size:13px;font-weight:700;color:#f1d48a;margin:18px 0 8px;letter-spacing:.5px}
.dxf{display:grid;grid-template-columns:repeat(7,1fr);gap:5px}.dxf div{aspect-ratio:.78;border-radius:12px;display:grid;place-items:center;align-content:center;gap:2px;background:#ffffff08;border:1px dashed #ffffff22;font-size:20px}
.dxf div.on{background:linear-gradient(#f1d48a26,#f1d48a0a);border:1px solid #f1d48a88}.dxf div b{font:700 18px "Song Myung",serif;color:#f6e7bd}.dxf div small{font-size:9px;color:#9aa6b0}
.dxq{margin:10px 0 0;padding:12px;border-radius:14px;background:#ffffff08;text-align:center;font:400 22px "Song Myung",serif;letter-spacing:6px;color:#f6e7bd}.dxq+p{text-align:center;font-size:12.5px;color:#9aa6b0;margin:8px 0 0}
.dxr{display:grid;gap:6px}.dxr div{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;background:#ffffff08;font-size:13.5px}.dxr div span{flex:1}.dxr em{font-style:normal;font-size:12px;color:#9aa6b0}
.dxr .e{display:flex;gap:4px}.dxr .e i{width:20px;height:20px;border-radius:6px;display:grid;place-items:center;font-size:10px;font-style:normal;background:#ffffff10;color:#6a737c}.dxr .e i.on{background:#f1d48a;color:#2a1a06}.dxr .e i.h.on{background:#c59af0}
.dxa{display:grid;grid-template-columns:1fr 1fr;gap:8px}.dxa div{display:flex;gap:10px;align-items:center;padding:10px;border-radius:14px;background:#ffffff08;border:1px solid #ffffff10}
.dxa div i{font-style:normal;font-size:24px;flex:none;width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:#ffffff0d}
.dxa div b{display:block;font-size:13px}.dxa div small{display:block;font-size:11px;color:#9aa6b0;line-height:1.35}
.dxa div.off{opacity:.45}.dxa div.off i{filter:grayscale(1)}.dxa div.on{border-color:#f1d48a55}
.shw{max-width:440px;margin:0 auto;padding:max(16px,env(safe-area-inset-top)) 16px 30px;text-align:center}
.shw img{width:100%;border-radius:16px;box-shadow:0 14px 40px #000a;display:block;margin:10px 0 14px}
.shw p{font-size:12.5px;color:#9aa6b0;margin:0 0 12px}
.shw a,.shw button{display:flex;align-items:center;justify-content:center;width:100%;min-height:48px;margin-top:8px;border-radius:14px;border:0;font:700 15px "Noto Sans KR",sans-serif;text-decoration:none}
.shw .dxh .dxx{width:40px;min-height:40px;margin:0;flex:none;display:grid}.shw .dxh h2{text-align:left;font-size:20px}
.shw .p{background:linear-gradient(160deg,#f6e2a6,#d9a94a);color:#2a1a06}.shw .s{background:transparent;color:#f1ece2;border:1px solid #ffffff2a}
.ti.ep{--ac:#f1d48a}.ti.ep.lk .th{filter:grayscale(1) brightness(.5)}.ti.ep .th svg{width:100%;height:100%}
`;
document.head.appendChild(document.createElement('style')).textContent=MCSS;
const KEYS={mu:'mu-v1',mo:'mo-v1',lh:'lh-escape-v1',sc:'sc-v1',p3:'p302-v1',ob:'ob-v1',cb:'cb-v1'};
const NAMES={mu:'한밤의 박물관',mo:'월요일 8시 41분',lh:'등대지기의 방',sc:'자정의 분교',p3:'302호의 휴대폰',ob:'궤도 정거장 오르빗-7',cb:'눈 덮인 산장'};
const FR={mu:['🦉','열'],mo:['🐱','쇠'],lh:['🗼','는'],sc:['🕊️','늘'],p3:['📱','네'],ob:['🛰️','안'],cb:['❄️','에']};
const ORDER=['mu','mo','lh','sc','p3','ob','cb'];
const rd=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
const DEF=[['first','🚪','첫 탈출','아무 테마나 끝까지 탈출하기'],['all7','🏅','일곱 개의 문','7개 테마 모두 탈출하기'],['endall','📚','모든 결말','한 테마의 엔딩 3개 모두 보기'],
 ['hidden1','🔑','첫 번째 조각','숨은 엔딩 처음 보기'],['hidden7','🗝️','열쇠 수집가','숨은 엔딩 7개 모두 보기'],['epi','🌅','마지막 문','열쇠 수집가의 방 탈출하기'],
 ['secall','✨','눈썰미','한 테마의 숨은 아이템 모두 찾기'],['nohint','🧠','힌트는 사치','힌트 없이 한 테마 끝까지 (새 테마)'],['hard','🔥','상급자','상 난이도로 테마 탈출하기'],
 ['calc1','🔢','수학 탐정','최상 난이도에서 한 장 탈출하기'],['calc5','🧮','계산의 달인','최상 난이도로 테마 끝까지 탈출하기'],
 ['speed','⚡','번개 탈출','한 장을 3분 안에 탈출하기'],['ta1','⏱️','시간을 이긴 자','타임어택으로 한 장 탈출하기'],['taall','🏃','완주','타임어택으로 한 테마 전체 탈출하기'],
 ['coop','👫','둘이서 한 마음','협동 모드로 한 장 탈출하기'],['notes','📒','기록광','단서 수첩에 단서 30개 모으기'],['scare','😱','강심장','깜짝 연출 10번 견디기'],
 ['cat','🐈','집사의 자격','김부장 10번 쓰다듬기'],['hana','🤖','다정한 대화','하나에게 10번 말 걸기'],['share','📸','인증샷','기록 카드 처음 만들기']];
const CNT={notes:30,scare:10,cat:10,hana:10};
let AC=rd('esc-ach')||{},NC=rd('esc-cnt')||{};
const sv=()=>{try{localStorage.setItem('esc-ach',JSON.stringify(AC));localStorage.setItem('esc-cnt',JSON.stringify(NC))}catch(e){}};
const tq=[];let tb=0;const T=document.createElement('div');T.id='achT';document.body.appendChild(T);
function toast(d){tq.push(d);if(!tb)nextT()}
function nextT(){const d=tq.shift();if(!d){tb=0;return}tb=1;T.innerHTML=`<i>${d[1]}</i><div><small>업적 달성</small><b>${d[2]}</b></div>`;T.classList.add('on');window.vib&&window.vib('ok');setTimeout(()=>{T.classList.remove('on');setTimeout(nextT,400)},2300)}
function hit(id,quiet){if(AC[id])return;const d=DEF.find(x=>x[0]===id);if(!d)return;AC[id]=Date.now();sv();if(!quiet)toast(d)}
function cnt(k,n=1){NC[k]=(NC[k]||0)+n;sv();if(CNT[k]&&NC[k]>=CNT[k])hit(k)}
const frags=()=>ORDER.filter(t=>((rd(KEYS[t])||{}).endings||[]).includes('C'));
function scan(quiet){let cl=0;ORDER.forEach(t=>{const s=rd(KEYS[t]);if(!s)return;const e=s.endings||[];if(e.length){cl++;hit('first',quiet)}if(e.length>=3)hit('endall',quiet);if(e.includes('C'))hit('hidden1',quiet);
  const sc=s.sec||s.stamps;if(sc&&Object.keys(sc).length>=5)hit('secall',quiet)});
 if(cl>=7)hit('all7',quiet);if(frags().length>=7)hit('hidden7',quiet);const ep=rd('ep-v1');if(ep&&(ep.endings||[]).length)hit('epi',quiet)}
window.ACH={hit,cnt,scan,frags,DEF,FR,ORDER,NAMES,get A(){return AC},get N(){return NC}};
window.fragLine=t=>FR[t]?`<p class="sub" style="margin-top:10px">🔑 기억 조각 <b>${FR[t][0]} 「${FR[t][1]}」</b> 조각을 얻었어요 · 홈의 🏆 도감에서 확인</p>`:'';
window.legacyEnd=(th,hidden)=>{setTimeout(()=>{scan();if(window.DIFF&&window.DIFF[th]>=2)hit('hard');if(window.DIFF&&window.DIFF[th]===3)hit('calc5')},0);return (hidden?window.fragLine(th):'')};
scan(true);

/* ---------- 도감 ---------- */
const dex=document.createElement('div');dex.id='dex';document.body.appendChild(dex);
const fmt=t=>String(t/60|0).padStart(2,'0')+':'+String(t%60|0).padStart(2,'0');
window.openDex=()=>{scan(true);const fr=frags();let eT=0,hT=0;
 const rows=ORDER.map(t=>{const s=rd(KEYS[t])||{},e=s.endings||[];eT+=e.length;if(e.includes('C'))hT++;const b=s.best&&Object.keys(s.best).length?Object.values(s.best).reduce((x,y)=>x+y,0):0;
  return `<div><span>${NAMES[t]}</span><em>${b?'누적 '+fmt(b):''}</em><span class="e" style="flex:none">${['A','B','C'].map(x=>`<i class="${e.includes(x)?'on':''}${x==='C'?' h':''}">${x==='C'?'★':x}</i>`).join('')}</span></div>`}).join('');
 const na=DEF.filter(d=>AC[d[0]]).length;
 dex.innerHTML=`<div class="dxw"><div class="dxh"><h2>🏆 도감</h2><button class="dxx" data-dxx aria-label="닫기">✕</button></div>
 <div class="dxs"><div><b>${na}/${DEF.length}</b>업적</div><div><b>${eT}/21</b>엔딩</div><div><b>${hT}/7</b>숨은 엔딩</div></div>
 <div class="dxt">🔑 기억 조각</div><div class="dxf">${ORDER.map(t=>fr.includes(t)?`<div class="on">${FR[t][0]}<b>${FR[t][1]}</b><small>${NAMES[t].split(' ')[0]}</small></div>`:`<div>?<small>${NAMES[t].split(' ')[0]}</small></div>`).join('')}</div>
 <div class="dxq">${ORDER.map(t=>fr.includes(t)?FR[t][1]:'□').join('')}</div><p>${fr.length>=7?'일곱 조각이 모였어요. 홈 맨 아래 <b>마지막 방</b>이 열렸어요.':'각 테마의 숨은 엔딩에서 조각을 하나씩 얻어요. 일곱 개를 모두 모으면 마지막 방이 열려요.'}</p>
 <div class="dxt">📖 엔딩 기록</div><div class="dxr">${rows}</div>
 <div class="dxt">🎖️ 업적</div><div class="dxa">${DEF.map(d=>{const on=!!AC[d[0]],c=CNT[d[0]];return `<div class="${on?'on':'off'}"><i>${on?d[1]:'🔒'}</i><span><b>${d[2]}</b><small>${d[3]}${c&&!on?` (${Math.min(NC[d[0]]||0,c)}/${c})`:''}</small></span></div>`}).join('')}</div></div>`;
 dex.classList.add('on');dex.scrollTop=0};
dex.addEventListener('click',e=>{if(e.target.closest('[data-dxx]'))dex.classList.remove('on')});

/* ---------- 기록 카드 ---------- */
const sh=document.createElement('div');sh.id='shOv';document.body.appendChild(sh);
sh.addEventListener('click',async e=>{const b=e.target.closest('button,a');if(!b)return;if(b.dataset.shx!=null)sh.classList.remove('on');
 if(b.dataset.shs!=null&&sh._f){try{await navigator.share({files:[sh._f],title:'방탈출 기록'})}catch(_){}}
 if(b.dataset.shsave!=null){const n=sh.querySelector('.shn');
  if(window.claude&&typeof window.claude.use==='function'&&sh._b){try{const dl=await window.claude.use('downloads');if(dl){try{await dl.save({filename:'escape-record.png',data:sh._b});n.textContent='저장했어요.';return}catch(er){if(er&&er.code==='declined'){n.textContent='저장을 취소했어요.';return}}}}catch(_){}}
  const a=document.createElement('a');a.href=sh._u;a.download='escape-record.png';document.body.appendChild(a);a.click();a.remove();n.textContent='이미지가 저장되지 않으면 위 이미지를 길게 눌러 저장하세요.'}});
function wrap(x,t,mw){const out=[];let line='';for(const ch of t){if(x.measureText(line+ch).width>mw&&line){out.push(line);line=ch}else line+=ch}if(line)out.push(line);return out}
window.SHARE=async o=>{try{await document.fonts.ready}catch(e){}
 const W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
 const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,o.bg||'#1a1e26');g.addColorStop(1,o.bg2||'#07090c');x.fillStyle=g;x.fillRect(0,0,W,H);
 const rg=x.createRadialGradient(W/2,360,10,W/2,360,700);rg.addColorStop(0,(o.color||'#f1d48a')+'55');rg.addColorStop(1,'#0000');x.fillStyle=rg;x.fillRect(0,0,W,H);
 for(let i=0;i<60;i++){x.fillStyle='#ffffff'+(i%3?'22':'44');x.beginPath();x.arc((i*197)%W,(i*131)%700,i%4?2:3.4,0,7);x.fill()}
 x.strokeStyle=(o.color||'#f1d48a')+'aa';x.lineWidth=4;x.strokeRect(40,40,W-80,H-80);
 const SANS='"Noto Sans KR",sans-serif',ff=o.font||SANS;x.textAlign='center';
 x.fillStyle=o.color||'#f1d48a';x.font=`700 34px ${SANS}`;x.fillText('방탈출 컬렉션 · 탈출 기록',W/2,130);
 x.fillStyle='#ffffff';x.font=`700 84px ${ff}`;let y=250;wrap(x,o.name,880).forEach(l=>{x.fillText(l,W/2,y);y+=96});
 const rank=o.hints===0?'S':o.hints<=3?'A':o.hints<=8?'B':'C';
 x.beginPath();x.arc(W/2,y+150,122,0,7);x.fillStyle=(o.color||'#f1d48a');x.fill();x.lineWidth=10;x.strokeStyle='#ffffff55';x.stroke();
 x.fillStyle='#111';x.font=`900 150px ${SANS}`;x.fillText(rank,W/2,y+203);x.fillStyle=o.color2||'#fff';x.font=`700 30px ${SANS}`;x.fillText('RANK',W/2,y+320);
 y+=400;x.fillStyle=o.color2||'#fff';x.font=`700 32px ${SANS}`;x.fillText(o.hidden?'★ 숨은 엔딩':'엔딩',W/2,y);
 x.fillStyle='#ffffff';x.font=`700 60px ${ff}`;y+=76;wrap(x,'「'+o.end+'」',900).forEach(l=>{x.fillText(l,W/2,y);y+=70});
 x.font=`800 110px ui-monospace,Menlo,monospace`;x.fillStyle=o.color2||'#fff';x.fillText(fmt(o.t),W/2,y+100);
 const st=[['난이도',o.diff],['힌트',o.hints+'개'],['숨은 아이템',o.sec],['엔딩',o.ends]];const bx=110,bw=(W-220)/4;y+=170;
 st.forEach(([k,v],i)=>{const cx=bx+bw*i+bw/2;x.fillStyle='#ffffff14';x.beginPath();x.roundRect?x.roundRect(cx-bw/2+8,y,bw-16,130,22):x.rect(cx-bw/2+8,y,bw-16,130);x.fill();x.fillStyle='#ffffffaa';x.font=`500 26px ${SANS}`;x.fillText(k,cx,y+46);x.fillStyle='#fff';x.font=`700 40px ${SANS}`;x.fillText(v,cx,y+100)});
 y+=150;const bd=[o.ta?'⏱ 타임어택 성공':'',o.coop?'👫 협동 탈출':'',o.hints===0?'🧠 노힌트':''].filter(Boolean).join('   ');if(bd){x.fillStyle=o.color||'#f1d48a';x.font=`700 34px ${SANS}`;x.fillText(bd,W/2,y)}
 const d=new Date();x.fillStyle='#ffffff77';x.font=`500 26px ${SANS}`;x.fillText(`${d.getFullYear()}. ${d.getMonth()+1}. ${d.getDate()}.`,W/2,H-62);
 const url=cv.toDataURL('image/png');let file=null,bl=null;try{bl=await new Promise(r=>cv.toBlob(r,'image/png'));file=new File([bl],'escape-record.png',{type:'image/png'})}catch(e){}sh._b=bl;sh._u=url;
 sh._f=file;const can=file&&navigator.canShare&&navigator.canShare({files:[file]});
 sh.innerHTML=`<div class="shw"><div class="dxh"><h2 style="text-align:left">📸 기록 카드</h2><button class="dxx" data-shx aria-label="닫기">✕</button></div><img alt="탈출 기록 카드" src="${url}"><p>폰에서는 이미지를 길게 눌러 저장할 수도 있어요.</p>${can?'<button class="p" data-shs>공유하기</button>':''}<button class="${can?'s':'p'}" data-shsave>이미지 저장</button><p class="shn" style="margin:8px 0 0"></p><button class="s" data-shx>닫기</button></div>`;
 sh.classList.add('on');hit('share')};
window.shareBtn=o=>{window.__sh=o;return '<button class="btn" data-legshare>📸 기록 카드 만들기</button>'};
document.addEventListener('click',e=>{if(e.target.closest('[data-legshare]')&&window.__sh)window.SHARE(window.__sh)});
setTimeout(()=>{const h=document.getElementById('home');if(h&&!h.hidden&&window.goHome)window.goHome()},0);
}
