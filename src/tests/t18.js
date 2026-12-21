const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();let F=0;const ck=(c,m)=>{console.log((c?'  ✓ ':'  ✗ ')+m);if(!c)F++};const errs=[];
const mk=async(opt)=>{const c=await b.newContext(opt);const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});await p.goto('file:///home/user/escape/index.html');return p};
const start=async(p,id,ch=1)=>{await p.click(`.ti[data-th="${id}"]`);await p.waitForTimeout(250);await p.click(`[data-play="${id}"]`);await p.waitForTimeout(300);if(await p.isVisible(`#${id} .rcu.on [data-go]`)){await p.click(`#${id} .rcuc [data-go]`);await p.waitForTimeout(1700)}
 if(ch>1){await p.evaluate(([i,c])=>{const R=window.RM[i];R.S.cleared=[1,2,3,4].filter(x=>x<c)},[id,ch]);await p.click(`#${id} .rmenu`);await p.click(`#${id} .rcuc [data-go="${ch}"]`);await p.waitForTimeout(1700)}};
// 1) 360px 좁은 화면 + 터치(모바일)
let p=await mk({...devices['Galaxy S9+'],viewport:{width:360,height:640}});
await start(p,'ob',4);await p.screenshot({path:'shots/t18-hud360.png'});
const ov=await p.evaluate(()=>{const h=document.querySelector('#ob .hud');return [...h.children].map(x=>{const r=x.getBoundingClientRect();return Math.round(r.right)}).every(r=>r<=362)});ck(ov,'360px: 상단 바가 화면 밖으로 안 넘침');
await p.evaluate(()=>window.RM.ob.pz('ant'));await p.waitForTimeout(200);await p.screenshot({path:'shots/t18-dir360.png'});
const fits=async(n)=>{const w=await p.evaluate(()=>{const c=document.querySelector('#ob .rcuc,#mo .rcuc,#cb .rcuc,#sc .rcuc');let m=0;document.querySelectorAll('.rm:not([hidden]) .rcuc *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width)m=Math.max(m,r.right)});return m});ck(w<=361,`360px: ${n} 퍼즐 가로 넘침 없음 (${Math.round(w)}px)`)};
await fits('방향 자물쇠');await p.click('#ob .rcuc [data-close]');
await p.evaluate(()=>{window.RM.ob.S.ch=3;window.RM.ob.pz('valve')});await p.waitForTimeout(200);await fits('파이프');await p.screenshot({path:'shots/t18-rot360.png'});await p.click('#ob .rcuc [data-close]');
await p.evaluate(()=>{window.RM.ob.S.ch=1;window.RM.ob.pz('lockA')});await p.waitForTimeout(200);await fits('알파벳 4칸');await p.screenshot({path:'shots/t18-alpha360.png'});await p.click('#ob .rcuc [data-close]');
await p.evaluate(()=>window.goHome());await p.waitForTimeout(200);
await start(p,'mo',4);await p.evaluate(()=>window.RM.mo.pz('jam'));await p.waitForTimeout(200);await fits('전선');await p.screenshot({path:'shots/t18-wire360.png'});
// 터치로 전선 연결
await p.tap('#mo .rcuc [data-wl="0"]');await p.tap('#mo .rcuc [data-wr="1"]');await p.tap('#mo .rcuc [data-wl="1"]');await p.tap('#mo .rcuc [data-wr="2"]');await p.tap('#mo .rcuc [data-wl="2"]');await p.tap('#mo .rcuc [data-wr="0"]');await p.waitForTimeout(900);
ck(await p.evaluate(()=>!!window.RM.mo.S.f.jam),'터치로 전선 퍼즐 풀기');
await p.evaluate(()=>window.RM.mo.pz('copies'));await p.waitForTimeout(200);await p.click('#mo .rcuc [data-close]');
// 터치로 문지르기 (CDP touch)
await p.evaluate(()=>window.goHome());await p.waitForTimeout(200);await start(p,'sc',2);await p.evaluate(()=>window.RM.sc.pz('fog'));await p.waitForTimeout(300);await fits('문지르기');
const bb=await (await p.$('#sc .rrub canvas')).boundingBox();const cdp=await p.context().newCDPSession(p);
const T=async(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]});
await T('touchStart',bb.x+5,bb.y+5);for(let r=0;r<10;r++){const y=bb.y+bb.height*(r+.5)/10;for(let i=0;i<=16;i++)await T('touchMove',bb.x+bb.width*i/16,y)}await T('touchEnd');await p.waitForTimeout(1200);
ck(await p.evaluate(()=>!!window.RM.sc.S.f.s2),'터치로 김 서린 창문 문지르기 → 악보 획득');
const fly=await p.evaluate(()=>document.querySelectorAll('.rfly').length);await p.waitForTimeout(1500);ck(await p.evaluate(()=>document.querySelectorAll('.rfly').length)===0,'아이템 날아가는 효과가 남지 않음');
await p.screenshot({path:'shots/t18-after-rub.png'});
// 2) 새로고침 후 이어하기: 슬라이드 상태·옵션 유지
await p.evaluate(()=>window.goHome());await start(p,'mo',5);
await p.evaluate(()=>{const R=window.RM.mo;R.S.f.pc0=1;R.S.opt.coop='A';R.S.opt.ta=1;R.pz('ppt')});await p.waitForTimeout(200);
const before=await p.evaluate(()=>window.RM.mo.S.pz.ppt.join());await p.evaluate(()=>window.RM.mo.S.t=40);await p.waitForTimeout(5200);
await p.reload();await p.waitForTimeout(500);await p.click('.ti[data-th="mo"]');await p.waitForTimeout(200);await p.click('[data-play="mo"]');await p.waitForTimeout(400);
const st=await p.evaluate(()=>{const S=window.RM.mo.S;return{pz:S.pz.ppt&&S.pz.ppt.join(),coop:S.opt.coop,ta:S.opt.ta,ch:S.ch}});
ck(st.pz===before&&st.coop==='A'&&st.ta===1&&st.ch===5,'새로고침 후 퍼즐 상태·협동·타임어택 유지 '+JSON.stringify(st));
ck((await p.getAttribute('#mo .pill','class')).includes('ta'),'이어하기 후 타임어택 타이머 표시');
await p.context().close();
// 3) 모션 줄이기 + 타임어택 성공 + 상 난이도 힌트 제한
p=await mk({viewport:{width:390,height:844},reducedMotion:'reduce'});await p.evaluate(()=>{localStorage.clear();localStorage.setItem('esc-diff',JSON.stringify({lh:1,p3:1,mu:1,cb:1,sc:1,ob:1,mo:2,ep:1}))});await p.reload();await p.waitForTimeout(400);
await p.click('.ti[data-th="mo"]');await p.waitForTimeout(200);await p.click('[data-play="mo"]');await p.waitForTimeout(300);await p.click('#mo .rcuc [data-ta="1"]');await p.click('#mo .rcuc [data-go="1"]');await p.waitForTimeout(300);
ck(await p.evaluate(()=>!document.querySelector('#mo .riris')),'모션 줄이기: 장 전환 효과 생략');
ck((await p.textContent('#mo .rtime'))==='09:00','상 난이도 타임어택 9분부터 카운트다운: '+await p.textContent('#mo .rtime'));
await p.click('#mo .rhint');await p.click('#mo .rcuc [data-hnext]');await p.waitForTimeout(100);ck(!(await p.$('#mo .rcuc [data-hnext]')),'상: 2단계 후 다음 단계 없음');await p.click('#mo .rcuc [data-close]');
await p.evaluate(()=>{window.RM.mo.S.ht=null});await p.click('#mo .rhint');await p.waitForTimeout(100);ck((await p.textContent('#mo .rcuc')).includes('2개까지'),'상: 힌트 3개째 막힘');await p.click('#mo .rcuc [data-close]');
for(const [v,k] of [[2,'cup'],[2,'fridge'],[0,'cat'],[0,'bed'],[1,'cal'],[1,'post']]){await p.click(`#mo .rtabs [data-w="${v}"]`);await p.click(`#mo .rscene .h[data-id="${k}"]`,{force:true});await p.waitForTimeout(60)}
await p.click('#mo .rtabs [data-w="3"]');await p.click('#mo .rscene .h[data-id="door"]',{force:true});for(const c of '7230')await p.click(`#mo .rcuc [data-k="${c}"]`);await p.waitForTimeout(2500);
const cl=await p.textContent('#mo .rcuc');ck(cl.includes('타임어택 성공'),'타임어택 성공 표시');ck(await p.evaluate(()=>!!window.ACH.A.ta1&&!!window.ACH.A.speed),'업적: 타임어택·번개 탈출');
await p.screenshot({path:'shots/t18-taok.png'});
// 4) 레거시 엔딩: 기록 카드 버튼 (박물관 저장 데이터로 엔딩 화면 재현)
console.log('FAILS',F);console.log('errors',errs);await b.close()})();
