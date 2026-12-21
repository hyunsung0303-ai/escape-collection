/* ===== 최상 난이도: 계산 봉인 ===== */
(function(){
const KEY='esc-calc';
const rd=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}};
const wr=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const TH={
 lh:{t:'등대 일지의 봉인',c:'#e3b65a',ic:['🗼','⚓','🕯️'],f:'일지 마지막 장에 숫자로 된 수수께끼가 적혀 있다.'},
 p3:{t:'휴대폰 2차 잠금',c:'#6fe0c8',ic:['📱','🔋','✉️'],f:'화면에 "보안 질문에 답하세요"라는 창이 뜬다.'},
 mu:{t:'큐레이터의 봉인 상자',c:'#f2c14e',ic:['💎','👑','🏺'],f:'출구 앞 봉인 상자에 숫자 퍼즐이 새겨져 있다.'},
 cb:{t:'산장 주인의 금고',c:'#9ecbff',ic:['❄️','🔥','🗝️'],f:'금고 문에 손글씨 메모가 붙어 있다.'},
 sc:{t:'교무실 시험지 봉투',c:'#ff7a6e',ic:['📓','🔔','✏️'],f:'봉투에 "풀지 못하면 나갈 수 없다"고 적혀 있다.'},
 ob:{t:'하나의 보안 프로토콜',c:'#78c8ff',ic:['🛰️','🔋','🌍'],f:'하나: "다음 해치는 계산 검증이 필요해요. 도와드릴 수는 없어요."'},
 mo:{t:'김부장의 간식 금고',c:'#ff8cb4',ic:['🐱','🐟','🥫'],f:'현관 앞에 김부장이 지키는 숫자 자물쇠가 생겼다.'},
 ep:{t:'수집가의 마지막 자물쇠',c:'#e3b65a',ic:['🔑','🗝️','🕰️'],f:'마지막 문에는 일곱 겹의 숫자가 엉켜 있다.'}};
const ri=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const pick=(r,a)=>a[Math.floor(r()*a.length)];
const shuf=(r,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const B=s=>`<b>${s}</b>`;
const JC=n=>{n=Math.abs(n);const d=n%10;if(d===0)return n===0?'v':'c';return [0,'r','v','c','v','v','c','r','c','v'][d]};
const J=(n,t)=>{const k=JC(n);if(t==='을')return n+(k==='v'?'를':'을');if(t==='이')return n+(k==='v'?'가':'이');if(t==='로')return n+(k==='c'?'으로':'로');return n+''};

/* --- 문제 생성기: {q, a(정수), how} --- */
const G={
 sym(r,lv,T){const [X,Y,Z]=T.ic;
  if(lv<3){const x=ri(r,3,5+lv*2);let y=ri(r,1,x-1);
   const q=`<div class="ceq">${X} + ${X} + ${Y} = ${B(2*x+y)}<br>${X} + ${Y} + ${Y} = ${B(x+2*y)}</div><p>${X} × ${Y} + ${X} = ?</p>`;
   return {q,a:x*y+x,how:`두 식을 더하면 ${X}와 ${Y}가 세 개씩 → ${X}+${Y}를 먼저 구해 보세요.`}}
  const x=ri(r,4,7+lv),y=ri(r,2,x-1),z=ri(r,2,Math.min(9,x*y-1));
  const q=`<div class="ceq">${X} + ${Y} = ${B(x+y)}<br>${Y} + ${Z} = ${B(y+z)}<br>${X} + ${Z} = ${B(x+z)}</div><p>${X} × ${Y} − ${Z} = ?</p>`;
  return {q,a:x*y-z,how:`세 식을 모두 더하면 (${X}+${Y}+${Z})의 두 배예요. 거기서 식 하나씩 빼 보세요.`}},
 seq(r,lv){const T=pick(r,lv<2?[0,1]:lv<3?[0,1,2]:lv<4?[1,2,3,4]:[2,3,4,5]);let s=[],how;
  if(T===0){let a=ri(r,2,9),d=ri(r,1,4),k=ri(r,1,3);for(let i=0;i<6;i++){s.push(a);a+=d;d+=k}how='이웃한 두 수의 차이를 적어 보세요. 차이도 규칙적으로 늘어나요.'}
  else if(T===1){let a=ri(r,1,4),c=ri(r,1,3);for(let i=0;i<6;i++){s.push(a);a=a*2+c}how='앞의 수에 어떤 수를 곱하고, 같은 수를 더해요.'}
  else if(T===2){const n0=ri(r,2,5),c=ri(r,-3,6);for(let i=0;i<6;i++)s.push((n0+i)*(n0+i)+c);how='제곱수(4, 9, 16, 25…)와 비교해 보세요.'}
  else if(T===3){let a=ri(r,2,6),p=ri(r,2,5),m=ri(r,2,3);for(let i=0;i<6;i++){s.push(a);a=i%2?a*m:a+p}how='두 가지 계산이 번갈아 나와요. 홀수 번째와 짝수 번째를 따로 보세요.'}
  else if(T===4){let a=ri(r,1,4),b=ri(r,2,6);for(let i=0;i<6;i++){s.push(a);[a,b]=[b,a+b]}how='세 번째 수부터는 바로 앞 두 수로 만들어져요.'}
  else{const n0=ri(r,2,4);for(let i=0;i<6;i++){const n=n0+i;s.push(n*n*n-n)}how='n³ − n 꼴이에요. (2→6, 3→24, 4→60 …)'}
  const ans=s.pop();return {q:`<div class="ceq">${s.join(', ')}, <b>?</b></div><p>물음표에 들어갈 수는?</p>`,a:ans,how}},
 back(r,lv){const n=lv<3?2:lv<5?3:4;let x=ri(r,6,14+lv*6),v=x;const ops=[];const used=new Set();
  for(let i=0;i<n;i++){let o;do{o=pick(r,['×','+','−','÷'])}while(used.has(o)&&used.size<4);used.add(o);
   if(o==='×'){const k=ri(r,2,lv<3?4:7);v*=k;ops.push(`${J(k,'을')} 곱하고`)}
   else if(o==='+'){const k=ri(r,5,30+lv*10);v+=k;ops.push(`${J(k,'을')} 더하고`)}
   else if(o==='−'){if(v<3){const k=ri(r,5,20);v+=k;ops.push(`${J(k,'을')} 더하고`);continue}const k=ri(r,1,Math.min(v-1,25+lv*8));v-=k;ops.push(`${J(k,'을')} 빼고`)}
   else{const ds=[2,3,4,5,6].filter(d=>v%d===0);if(!ds.length){const k=ri(r,2,5);v*=k;ops.push(`${J(k,'을')} 곱하고`);continue}const d=pick(r,ds);v/=d;ops.push(`${J(d,'로')} 나누고`)}}
  const last=ops.pop().replace(/고$/,'니');
  return {q:`<p>어떤 수에 ${ops.join(', ')}, ${last} <b>${v}</b>${J(v,'이').slice(String(v).length)} 되었다.</p><p>처음의 어떤 수는?</p>`,a:x,how:'맨 마지막 계산부터 거꾸로, 반대로 되돌리세요. (곱하기↔나누기, 더하기↔빼기)'}},
 avg(r,lv){const k=lv<2?4:5,nums=[];for(let i=0;i<k-1;i++)nums.push(ri(r,8,40+lv*10));const m=ri(r,15,35+lv*8);let last=m*k-nums.reduce((a,b)=>a+b,0);
  if(last<1){return G.avg(r,lv)}
  return {q:`<p>${k}개의 수의 평균이 <b>${m}</b>이다.</p><div class="ceq">${nums.join(', ')}, <b>?</b></div><p>나머지 한 수는?</p>`,a:last,how:`평균 × 개수 = 전체 합. ${m} × ${k}에서 아는 수들을 빼 보세요.`}},
 mod(r,lv){const P=lv<5?pick(r,[[3,4],[3,5],[4,5],[5,7],[3,7]]):pick(r,[[3,4,5],[3,5,7]]);
  const L=P.reduce((a,b)=>a*b,1),x=ri(r,Math.ceil(L/3),L-1),rs=P.map(p=>x%p);
  return {q:`<p>어떤 수를</p><div class="ceq">${P.map((p,i)=>`${J(p,'로')} 나누면 나머지 <b>${rs[i]}</b>`).join('<br>')}</div><p>이 수는 1 이상 <b>${L}</b> 미만이다. 이 수는?</p>`,a:x,how:`가장 큰 수(${P[P.length-1]})로 나눈 나머지가 맞는 수를 차례로 적고, 나머지 조건을 하나씩 확인하세요.`}},
 dig(r,lv){const n=lv<5?3:4,lo=Math.pow(10,n-1),hi=lo*10-1;let code,cons,tries=0;
  const D=v=>String(v).split('').map(Number);
  const mk=()=>{const d=D(code),L=n-1,c=[];const nm=['첫째','둘째','셋째','넷째'];
   c.push([`각 자리 숫자의 합은 ${d.reduce((a,b)=>a+b,0)}`,v=>{const e=D(v);return e.reduce((a,b)=>a+b,0)===d.reduce((a,b)=>a+b,0)}]);
   if(d[0]>d[L])c.push([`${nm[0]} 자리는 ${nm[L]} 자리보다 ${d[0]-d[L]} 크다`,v=>{const e=D(v);return e[0]-e[L]===d[0]-d[L]}]);
   else c.push([d[L]===d[0]?`${nm[L]} 자리와 ${nm[0]} 자리는 같다`:`${nm[L]} 자리는 ${nm[0]} 자리보다 ${d[L]-d[0]} 크다`,v=>{const e=D(v);return e[L]-e[0]===d[L]-d[0]}]);
   c.push([`${nm[0]} 자리 × ${nm[1]} 자리 = ${d[0]*d[1]}`,v=>{const e=D(v);return e[0]*e[1]===d[0]*d[1]}]);
   c.push([`${nm[1]} 자리 + ${nm[2]} 자리 = ${d[1]+d[2]}`,v=>{const e=D(v);return e[1]+e[2]===d[1]+d[2]}]);
   c.push([`${nm[2]} 자리는 ${d[2]%2?'홀수':'짝수'}`,v=>D(v)[2]%2===d[2]%2]);
   if(new Set(d).size===n)c.push(['모든 자리 숫자가 서로 다르다',v=>new Set(D(v)).size===n]);
   if(n===4)c.push([`${nm[2]} 자리 × ${nm[3]} 자리 = ${d[2]*d[3]}`,v=>{const e=D(v);return e[2]*e[3]===d[2]*d[3]}]);
   return c};
  for(;;){tries++;code=ri(r,lo,hi);const all=shuf(r,mk());cons=[];let cand=[];for(let v=lo;v<=hi;v++)cand.push(v);
   for(const c of all){cons.push(c);cand=cand.filter(c[1]);if(cand.length===1)break}
   if(cand.length===1&&cons.length<=6)break;if(tries>40)return G.back(r,lv)}
  return {q:`<p>${n}자리 비밀번호 (첫째 자리는 0이 아님)</p><div class="ceq cl">${cons.map(c=>'· '+c[0]).join('<br>')}</div><p>비밀번호는?</p>`,a:code,how:'곱셈 조건으로 가능한 숫자 쌍을 먼저 좁히고, 합 조건으로 확인하세요.'}}};
const POOL={1:['sym','seq','avg'],2:['sym','seq','back','avg'],3:['sym','seq','back','mod'],4:['back','mod','dig','seq'],5:['dig','mod','back','sym','seq']};
function fin(r,lv,A,Bv){const F=[
  [`Ⓐ × Ⓑ + Ⓐ`,A*Bv+A],[`(Ⓐ + Ⓑ) × ${lv+2}`,(A+Bv)*(lv+2)],
  A>Bv?[`(Ⓐ − Ⓑ) × (Ⓐ + Ⓑ)`,(A-Bv)*(A+Bv)]:[`(Ⓑ − Ⓐ) × (Ⓐ + Ⓑ)`,(Bv-A)*(A+Bv)],
  [`Ⓐ × ${lv+3} + Ⓑ × ${lv+1}`,A*(lv+3)+Bv*(lv+1)],[`Ⓐ × Ⓑ − (Ⓐ + Ⓑ)`,A*Bv-(A+Bv)]].filter(f=>f[1]>0&&f[1]<1e5);if(!F.length)F.push([`Ⓐ + Ⓑ × ${lv+1}`,A+Bv*(lv+1)]);
 const f=pick(r,F);return {q:`<p>봉인 번호를 계산하세요.</p><div class="ceq">봉인 번호 = ${f[0]}</div>`,a:f[1],how:'괄호 안 → 곱셈 → 덧셈·뺄셈 순서로 계산해요. Ⓐ, Ⓑ는 위에 적혀 있어요.'}}
function build(th,ch,seed){const T=TH[th]||TH.ep,lv=th==='ep'?5:Math.max(1,Math.min(5,ch)),r=rng(seed);
 const fam=shuf(r,POOL[lv]).slice(0,2);const s1=G[fam[0]](r,lv,T),s2=G[fam[1]](r,lv,T),s3=fin(r,lv,s1.a,s2.a);return [s1,s2,s3]}

/* --- UI --- */
const css=document.createElement('style');css.textContent=`
#calcOv{position:fixed;inset:0;z-index:8500;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(3,5,6,.86);backdrop-filter:blur(6px);font-family:"Noto Sans KR",system-ui,sans-serif;color:#f3ecdc}
#calcOv.on{display:flex}
#calcOv .cw{width:min(420px,100%);max-height:100%;overflow:auto;background:linear-gradient(#141b1a,#0b0f0e);border:1px solid var(--cc);border-radius:22px;padding:18px 18px 16px;box-shadow:0 0 0 1px #0008,0 18px 60px #000a,0 0 60px color-mix(in srgb,var(--cc) 18%,transparent)}
#calcOv .ch{display:flex;align-items:center;gap:8px;margin-bottom:4px}#calcOv .ch b{font-size:17px;flex:1}#calcOv .ch small{font-size:12px;color:var(--cc);font-weight:700;white-space:nowrap}
#calcOv .cf{font-size:13px;color:#a7b0a9;margin:0 0 10px}
#calcOv .cp{display:flex;gap:6px;margin:0 0 10px}#calcOv .cp i{flex:1;height:5px;border-radius:3px;background:#ffffff1c}#calcOv .cp i.d{background:var(--cc)}#calcOv .cp i.n{background:color-mix(in srgb,var(--cc) 45%,#fff0)}
#calcOv .cv{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 8px}#calcOv .cv span{font-size:12.5px;padding:3px 10px;border-radius:10px;background:#ffffff10;border:1px solid #ffffff1a}#calcOv .cv span b{color:var(--cc)}
#calcOv .cq{background:#0007;border:1px solid #ffffff14;border-radius:14px;padding:12px 14px;font-size:15px;line-height:1.6}
#calcOv .cq p{margin:4px 0}#calcOv .ceq{font-size:18px;line-height:1.75;margin:6px 0;letter-spacing:.2px}#calcOv .ceq b{color:var(--cc)}#calcOv .ceq.cl{font-size:14.5px;line-height:1.7}
#calcOv .cd{margin:12px 0 10px;height:52px;border-radius:14px;background:#000a;border:1.5px solid #ffffff22;display:flex;align-items:center;justify-content:center;font:700 26px "IBM Plex Sans KR","Noto Sans KR",monospace;letter-spacing:4px;transition:border-color .2s}
#calcOv .cd.bad{border-color:#ff5a5a;animation:cshk .35s}#calcOv .cd.ok{border-color:#5ad18a}
@keyframes cshk{20%,60%{transform:translateX(-7px)}40%,80%{transform:translateX(7px)}}
#calcOv .ck{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
#calcOv .ck button{height:50px;border-radius:13px;border:1px solid #ffffff1c;background:#ffffff0d;color:#f3ecdc;font:700 21px "Noto Sans KR",sans-serif;cursor:pointer}
#calcOv .ck button:active{background:#ffffff22}#calcOv .ck .go{background:var(--cc);color:#111;border:0}
#calcOv .cm{display:flex;gap:8px;margin-top:10px}#calcOv .cm button{flex:1;height:40px;border-radius:12px;border:1px solid #ffffff22;background:none;color:#c9d0cb;font:600 13.5px "Noto Sans KR",sans-serif;cursor:pointer}
#calcOv .cm button:disabled{opacity:.35}
#calcOv .ch2{margin:8px 0 0;font-size:13px;color:#e9dfc6;background:#e3b65a14;border:1px dashed #e3b65a55;border-radius:10px;padding:8px 10px}
#calcOv .cmsg{min-height:18px;font-size:12.5px;color:#ff8b8b;text-align:center;margin-top:6px}
#calcOv .cdone{text-align:center;padding:26px 6px}#calcOv .cdone div{font-size:46px}#calcOv .cdone b{display:block;font-size:20px;margin:8px 0 4px;color:var(--cc)}
`;document.head.appendChild(css);
const ov=document.createElement('div');ov.id='calcOv';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','계산 봉인');document.body.appendChild(ov);
let cur=null;
function stKey(th,ch){return th+':'+ch}
function state(th,ch){const o=rd(),k=stKey(th,ch);if(!o[k]){o[k]={seed:(Math.random()*2**31)|0,step:0,hint:0,wrong:0};wr(o)}return o[k]}
function put(th,ch,v){const o=rd();o[stKey(th,ch)]=v;wr(o)}
function render(){if(!cur)return;const {th,ch,st,P}=cur,T=TH[th]||TH.ep;ov.style.setProperty('--cc',T.c);
 if(st.step>=3){ov.innerHTML=`<div class="cw"><div class="cdone"><div>🔓</div><b>봉인이 풀렸다!</b><p class="cf">세 개의 계산을 모두 풀었어요.</p></div></div>`;return}
 const s=P[st.step],lbl=['Ⓐ','Ⓑ','봉인 번호'][st.step];
 ov.innerHTML=`<div class="cw"><div class="ch"><span>🔢</span><b>${T.t}</b><small>${th==='ep'?'에필로그':ch+'장'} · ${st.step+1}/3</small></div>
 <p class="cf">${T.f} 종이와 펜을 준비하세요 ✍️</p>
 <div class="cp">${[0,1,2].map(i=>`<i class="${i<st.step?'d':i===st.step?'n':''}"></i>`).join('')}</div>
 ${st.step?`<div class="cv">${st.step>0?`<span>Ⓐ = <b>${P[0].a}</b></span>`:''}${st.step>1?`<span>Ⓑ = <b>${P[1].a}</b></span>`:''}</div>`:''}
 <div class="cq"><p style="font-size:12px;color:#a7b0a9;margin:0 0 2px">${lbl} 구하기</p>${s.q}</div>
 ${cur.showHow?`<div class="ch2">💡 ${s.how}</div>`:''}
 <div class="cd" id="cdisp">${cur.in||'<span style="opacity:.3">_</span>'}</div>
 <div class="ck">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-ck="${n}">${n}</button>`).join('')}<button data-ck="del" aria-label="지우기">⌫</button><button data-ck="0">0</button><button data-ck="ok" class="go" aria-label="확인">✓</button></div>
 <div class="cmsg" id="cmsg"></div>
 <div class="cm"><button data-ch="hint" ${st.hint?'disabled':''}>💡 풀이 방향 ${st.hint?'(사용함)':'(1회)'}</button><button data-ch="home" data-close>나중에 풀기</button></div></div>`}
function check(){const {th,ch,st,P}=cur,s=P[st.step],d=ov.querySelector('#cdisp'),m=ov.querySelector('#cmsg');if(!cur.in)return;
 if(+cur.in===s.a){d.classList.add('ok');window.vib&&window.vib('ok');st.step++;cur.in='';cur.showHow=false;put(th,ch,st);
  setTimeout(()=>{render();if(st.step>=3){try{window.ACH&&ACH.hit&&ACH.hit('calc1')}catch(e){}window.vib&&window.vib('clear');setTimeout(()=>{const cb=cur.cb,S=cur.S;S.calc=ch;const o=rd();delete o[stKey(th,ch)];wr(o);close();cb&&cb()},1100)}},420)}
 else{st.wrong++;put(th,ch,st);d.classList.remove('bad');void d.offsetWidth;d.classList.add('bad');window.vib&&window.vib('bad');m.textContent=['다시 계산해 보세요.','틀렸어요. 계산 과정을 한 줄씩 다시 확인해 보세요.','아직 아니에요. 처음부터 천천히!'][Math.min(2,st.wrong-1)%3];cur.in='';setTimeout(()=>{d.innerHTML='<span style="opacity:.3">_</span>'},380)}}
ov.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!cur)return;
 if(b.dataset.ck){const k=b.dataset.ck;if(k==='del')cur.in=cur.in.slice(0,-1);else if(k==='ok')return check();else if(cur.in.length<7)cur.in=(cur.in==='0'?'':cur.in)+k;const d=ov.querySelector('#cdisp');d.classList.remove('bad','ok');d.innerHTML=cur.in||'<span style="opacity:.3">_</span>';ov.querySelector('#cmsg').textContent='';return}
 if(b.dataset.ch==='hint'){if(cur.st.hint)return;cur.st.hint=1;cur.showHow=true;put(cur.th,cur.ch,cur.st);render();return}
 if(b.dataset.ch==='home'){close();window.goHome&&window.goHome()}});
function close(){ov.classList.remove('on');ov.innerHTML='';cur=null}
window.CALC={
 need(th,S){/* v8: 장 끝 계산 봉인 폐지 — 최상은 방 안 단서가 수학 트릭 */if(window.DIFF&&window.DIFF[th]===3){try{window.ACH&&window.ACH.hit('calc1')}catch(e){}}return false},
 gate(th,ch,S,cb){const st=state(th,ch);cur={th,ch,S,cb,st,P:build(th,ch,st.seed),in:'',showHow:false};render();ov.classList.add('on')},
 open(){return !!cur},
 _cur(){return cur&&{th:cur.th,ch:cur.ch,step:cur.st.step}},
 _peek(th,ch){const st=state(th,ch);return build(th,ch,st.seed).map(p=>p.a)},
 _build:build};
})();
