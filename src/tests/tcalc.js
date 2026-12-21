const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
const ok=(n,c)=>console.log((c?'  ✓ ':'  ✗ ')+n);
await p.goto('file:///home/user/escape/index.html');await p.evaluate(()=>{localStorage.clear()});await p.reload();await p.waitForTimeout(500);
await p.click('.ti[data-th="mo"]');await p.waitForTimeout(300);
const segs=await p.$$eval('#hs .seg button',bs=>bs.map(b=>b.textContent));ok('난이도 4단계 '+segs.join('/'),segs.join()==='하,중,상,최상');
await p.click('#hs [data-diff="mo:3"]');await p.waitForTimeout(200);const desc=await p.textContent('#hs [data-thd="mo"]');ok('설명: '+desc,desc.includes('계산 봉인'));
await p.screenshot({path:'shots/c-sheet.png'});
await p.click('[data-play="mo"]');await p.waitForTimeout(400);await p.click('#mo .rcuc [data-go="1"]');await p.waitForTimeout(1800);
ok('목표 안내 숨김',!(await p.textContent('#mo .rgoal')).trim());
// 힌트 1개 제한
await p.click('#mo .rhint');await p.waitForTimeout(200);await p.click('#mo .rcuc [data-close]').catch(()=>{});
await p.evaluate(()=>{const R=window.RM.mo;R.S.ht=null});await p.click('#mo .rhint');await p.waitForTimeout(200);
ok('힌트 1개 제한',(await p.textContent('#mo .rcuc')).includes('1개까지'));await p.click('#mo .rcuc [data-close]').catch(()=>{});
// 강제로 장 클리어
await p.evaluate(()=>{const R=window.RM.mo;R.S.done=1;const o=JSON.parse(localStorage.getItem('mo-v1'));o.done=1;localStorage.setItem('mo-v1',JSON.stringify(o))});await p.evaluate(()=>window.RM.mo.open());await p.waitForTimeout(500);
ok('봉인 표시',await p.isVisible('#calcOv.on'));await p.screenshot({path:'shots/c-seal1.png'});
const ans=await p.evaluate(()=>CALC._peek('mo',1));
// 오답
await p.click('#calcOv [data-ck="9"]');await p.click('#calcOv [data-ck="9"]');await p.click('#calcOv [data-ck="9"]');await p.click('#calcOv [data-ck="9"]');await p.click('#calcOv [data-ck="9"]');await p.click('#calcOv [data-ck="ok"]');await p.waitForTimeout(200);
const m=await p.textContent('#cmsg');ok('오답 메시지: '+m,m.length>0&&ans[0]!==99999);
// 힌트
await p.click('#calcOv [data-ch="hint"]');await p.waitForTimeout(200);ok('풀이 방향 표시',await p.isVisible('#calcOv .ch2'));ok('힌트 1회 후 비활성',await p.$eval('#calcOv [data-ch="hint"]',b=>b.disabled));
await p.screenshot({path:'shots/c-seal-hint.png'});
// 1단계 풀기
for(const c of String(ans[0]))await p.click(`#calcOv [data-ck="${c}"]`);await p.click('#calcOv [data-ck="ok"]');await p.waitForTimeout(800);
ok('2단계 진행 + Ⓐ 표시',(await p.textContent('#calcOv .cv')).includes(String(ans[0])));
// 나중에 풀기 → 홈
await p.click('#calcOv [data-ch="home"]');await p.waitForTimeout(400);ok('홈으로 이동',await p.isVisible('#home'));
// 새로고침 후 다시 들어가면 같은 문제 2단계부터
await p.reload();await p.waitForTimeout(600);await p.click('.ti[data-th="mo"]');await p.waitForTimeout(300);await p.click('[data-play="mo"]');await p.waitForTimeout(700);
ok('재진입 시 봉인 재표시',await p.isVisible('#calcOv.on'));const st=await p.evaluate(()=>CALC._cur());ok('2단계에서 이어짐 (step='+st.step+')',st.step===1);
const ans2=await p.evaluate(()=>CALC._peek('mo',1));ok('같은 문제 유지',JSON.stringify(ans2)===JSON.stringify(ans));
for(const i of [1,2]){for(const c of String(ans[i]))await p.click(`#calcOv [data-ck="${c}"]`);await p.click('#calcOv [data-ck="ok"]');await p.waitForTimeout(800)}
await p.screenshot({path:'shots/c-done.png'});await p.waitForTimeout(1800);
const card=await p.textContent('#mo .rcuc').catch(()=>'');ok('봉인 해제 후 1장 클리어 카드',card.includes('1장 클리어'));ok('난이도 최상 표기',card.includes('최상'));
ok('업적 calc1',await p.evaluate(()=>!!ACH.A.calc1));
// 다시 열어도 봉인 반복 안 함
await p.evaluate(()=>window.goHome());await p.click('.ti[data-th="mo"]');await p.waitForTimeout(300);await p.click('[data-play="mo"]');await p.waitForTimeout(600);ok('해제 후 재진입 시 봉인 없음',!(await p.isVisible('#calcOv.on')));
// 도감
await p.evaluate(()=>window.goHome());await p.click('#dexBtn');await p.waitForTimeout(300);ok('도감에 새 업적',(await p.textContent('#dex')).includes('계산의 달인'));
console.log('errs',errs);await b.close()})();
