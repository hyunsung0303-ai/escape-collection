const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
let F=0;const ck=(c,m)=>{console.log((c?'  ✓ ':'  ✗ ')+m);if(!c)F++};
await p.goto('file:///home/user/escape/index.html');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(500);
// home: 도감 버튼, 잠긴 마지막 방
ck(await p.isVisible('#dexBtn'),'홈 도감 버튼');ck((await p.textContent('.ti.ep')).includes('0/7'),'잠긴 마지막 방 카드: '+(await p.textContent('.ti.ep h3')));
await p.click('.ti.ep');await p.waitForTimeout(200);ck(await p.isVisible('#dex.on'),'잠긴 방 탭 → 도감 열림');await p.screenshot({path:'shots/t17-dex.png'});
const dt=await p.textContent('#dex');ck(dt.includes('0/20')&&dt.includes('기억 조각'),'도감 내용');await p.click('[data-dxx]');
// mo 시작
await p.click('.ti[data-th="mo"]');await p.waitForTimeout(250);await p.click('[data-play="mo"]');await p.waitForTimeout(300);
ck((await p.$$('#mo .rcuc [data-coop]')).length===3&&(await p.$$('#mo .rcuc [data-ta]')).length===2,'시작 화면에 협동·타임어택 옵션');
await p.click('#mo .rcuc [data-go="1"]');await p.waitForTimeout(1700);
ck((await p.$$('#mo .rtt .rpd i')).length===5,'진행 점 5개');
// 단계별 힌트
await p.click('#mo .rhint');await p.waitForTimeout(150);let h=await p.$$eval('#mo .rht div',x=>x.map(y=>y.textContent));ck(h.length===1,'힌트 1단계만: '+h[0]);
await p.click('#mo .rcuc [data-hnext]');await p.waitForTimeout(100);h=await p.$$eval('#mo .rht div',x=>x.map(y=>y.textContent));ck(h.length===2,'힌트 2단계: '+h[1]);
await p.screenshot({path:'shots/t17-hint.png'});
const hints=await p.evaluate(()=>window.RM.mo.S.hints);ck(hints===2,'힌트 카운트 2');await p.click('#mo .rcuc [data-close]');
// 단서 수첩
await p.click('#mo .rtabs [data-w="1"]');await p.click('#mo .rscene .h[data-id="cal"]',{force:true});await p.click('#mo .rscene .h[data-id="post"]',{force:true});await p.waitForTimeout(100);
ck(await p.evaluate(()=>document.querySelector('#mo .rnb').classList.contains('new')),'수첩 새 단서 표시');
await p.click('#mo .rnb');await p.waitForTimeout(150);const nt=await p.textContent('#mo .rnl');ck(nt.includes('0327')&&nt.includes('거꾸로'),'수첩에 달력·포스트잇 기록');await p.screenshot({path:'shots/t17-notes.png'});await p.click('#mo .rcuc [data-close]');
// 협동
const co=async r=>{await p.evaluate(r=>{const R=window.RM.mo;R.S.opt.coop=r;R.A.redraw()},r);await p.click('#mo .rscene .h[data-id="cal"]',{force:true});await p.waitForTimeout(400);const a=await p.evaluate(()=>document.querySelector('#mo .rmsg').dataset.t);
 await p.click('#mo .rscene .h[data-id="post"]',{force:true});await p.waitForTimeout(400);const b2=await p.evaluate(()=>document.querySelector('#mo .rmsg').dataset.t);return[a,b2]};
const A1=await co('A'),B1=await co('B');console.log('    A:',A1.map(x=>x.slice(0,24)),'\n    B:',B1.map(x=>x.slice(0,24)));
ck(A1[0].includes('파트너')!==B1[0].includes('파트너')&&A1[1].includes('파트너')!==B1[1].includes('파트너'),'협동: 같은 단서가 A/B 중 한쪽에만 보임');
await p.click('#mo .rmenu');await p.click('#mo .rcuc [data-coop="B"]');await p.click('#mo .rcuc [data-close]');ck((await p.textContent('#mo .rtt')).includes('👫B'),'메뉴에서 B 선택 → 제목에 협동 역할 표시');await p.screenshot({path:'shots/t17-coop.png'});
await p.evaluate(()=>{window.RM.mo.S.opt.coop=0});
// 타임어택
await p.evaluate(()=>{const S=window.RM.mo.S;S.opt.ta=1;S.t=12*60-2});await p.waitForTimeout(3600);
ck(await p.isVisible('#mo .rcu.on')&&(await p.textContent('#mo .rcuc')).includes('시간 초과'),'타임어택 시간 초과 카드');await p.screenshot({path:'shots/t17-ta.png'});await p.click('#mo .rcuc [data-close]');
ck((await p.getAttribute('#mo .pill','class')).includes('over'),'타이머 초과 표시');
// 기록 카드 / 공유
await p.evaluate(()=>window.SHARE({th:'mo',name:'월요일 8시 41분',end:'칼출근의 신',hidden:false,t:1234,hints:0,diff:'중',sec:'5/5',ends:'1/3',ta:true,coop:true,color:'#ff7eb6',color2:'#ffc2dc',bg:'#2c1a28',bg2:'#170d15',font:'"Do Hyeon",sans-serif'}));await p.waitForTimeout(1200);
ck(await p.isVisible('#shOv.on img'),'기록 카드 이미지 생성');await p.screenshot({path:'shots/t17-share.png'});
const src=await p.getAttribute('#shOv img','src');require('fs').writeFileSync('shots/t17-card.png',Buffer.from(src.split(',')[1],'base64'));
await p.click('#shOv [data-shx]');
ck(await p.evaluate(()=>!!window.ACH.A.share),'업적: 인증샷');
// 업적 카운트: 김부장
await p.evaluate(()=>{for(let i=0;i<10;i++)window.ACH.cnt('cat')});ck(await p.evaluate(()=>!!window.ACH.A.cat),'업적: 김부장 10번');await p.waitForTimeout(300);await p.screenshot({path:'shots/t17-toast.png'});
// 조각 7개 → 마지막 방 열림
await p.evaluate(()=>{for(const k of ['mu-v1','mo-v1','lh-escape-v1','sc-v1','p302-v1','ob-v1','cb-v1'])localStorage.setItem(k,JSON.stringify({ch:5,started:1,done:1,cleared:[1,2,3,4,5],endings:['A','C'],best:{1:60},sec:{},f:{},inv:[],pz:{},opt:{}}))});
await p.reload();await p.waitForTimeout(500);ck((await p.textContent('.ti.ep h3')).includes('열쇠 수집가'),'조각 7개 → 마지막 방 열림');
await p.click('#dexBtn');await p.waitForTimeout(200);const d2=await p.textContent('#dex');ck(d2.includes('열쇠는늘네안에'),'도감 문장 완성');await p.screenshot({path:'shots/t17-dex2.png',fullPage:false});
console.log('FAILS',F);console.log('errors',errs);await b.close()})();
