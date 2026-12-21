const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});let fails=0;const ck=(c,m)=>{console.log(c?'  ✓':'  ✗',m);if(!c)fails++};
const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file:///home/user/escape/index.html');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(500);
await p.screenshot({path:'shots/h3-home.png'});
const ids=()=>p.$$eval('#hl .ti[data-th]',x=>x.map(y=>y.dataset.th).join(','));
ck((await ids())==='mu,mo,lh,sc,p3,ob,cb','홈에 테마 7개: '+await ids());
ck((await p.textContent('#hcount'))==='테마 7개','개수 표시');
const F=async(k,v)=>{await p.click(`[data-f="${k}:${v}"]`);await p.waitForTimeout(80)};
for(const [i,id] of [[1,'cb'],[2,'sc'],[3,'mu'],[4,'p3'],[5,'lh'],[6,'ob'],[7,'mo']]){await F('fg',i);ck((await ids())===id,'장르 필터 '+i+' → '+id)}
await F('fg',0);await F('fd',4);ck((await ids())==='cb','난이도 극악 → 산장');await F('fd',1);ck((await ids())==='mu,mo','입문 → 박물관·월요일');await F('fd',0);
await p.click('[data-f="cp:1"]');await p.waitForTimeout(80);ck((await ids())==='mu,lh,cb','커플 추천 → '+await ids());await p.click('[data-f="cp:0"]');
ck(!(await p.isVisible('#fe')),'추가 필터 기본 접힘');await p.click('#fmb');await p.waitForTimeout(80);ck(await p.isVisible('#fe'),'더보기 → 공포도·활동성·진행 표시');
await F('fe',4);ck((await ids())==='sc','공포도 강함 → 분교');await F('fe',0);await F('fa',3);ck((await ids())==='sc,p3','체험형 → '+await ids());await F('fa',0);await F('fm',3);ck((await ids())==='mo,sc','연출 중심 → '+await ids());
await p.screenshot({path:'shots/h3-filter.png'});await F('fm',0);await F('fe',1);await F('fd',3);ck((await p.textContent('#hl')).includes('조건에 맞는 테마가 없어요'),'조건 없음 안내');await F('fe',0);await F('fd',0);await p.click('#fmb');
// sheet
await p.click('.ti[data-th="sc"]');await p.waitForTimeout(250);const sh=await p.textContent('#hsc');ck(sh.includes('공포도')&&sh.includes('강함')&&sh.includes('체험형')&&sh.includes('5장 · 엔딩 3개'),'상세: 공포도·활동성·구성');await p.screenshot({path:'shots/h3-sheet.png'});
// diff 하 sparkles & BGM
await p.click('#hsc [data-diff="sc:0"]');await p.click('[data-play="sc"]');await p.waitForTimeout(600);
await p.click('#sc .rcuc [data-go="1"]');await p.waitForTimeout(500);ck(await p.$$eval('#sc .rscene .spk',x=>x.length)>0,'하 난이도 반짝임 (새 테마)');ck((await p.textContent('#sc .rgoal')).length>0,'하: 목표 줄');
const st=()=>p.evaluate(()=>window.BGM.state());
const lvl=async()=>{let pk=0,sum=0,n=0;for(let t=0;t<20;t++){const s=await st();pk=Math.max(pk,s.rms.peak);sum+=s.rms.rms;n++;await p.waitForTimeout(250)}return {avg:+(sum/n).toFixed(4),peak:+pk.toFixed(3)}};
for(const id of ['sc','cb','ob','mo']){if(id!=='sc'){await p.evaluate(()=>window.goHome());await p.waitForTimeout(200);await p.click(`.ti[data-th="${id}"]`);await p.waitForTimeout(250);await p.click(`[data-play="${id}"]`);await p.waitForTimeout(300);await p.click(`#${id} .rcuc [data-go="1"]`)}
 await p.waitForTimeout(900);const s=await st();const L=await lvl();console.log('   ',id,s.name,L);ck(s.name===id&&L.avg>0.004&&L.peak<0.95,id+' 전용 BGM 재생');
 // other themes hidden
 ck(await p.evaluate(i=>[...document.querySelectorAll('.rm,#mu,#p3')].filter(x=>!x.hidden).map(x=>x.id).join()===i,id),id+'만 보임');
 await p.click(`#${id} .rmenu`);await p.waitForTimeout(150);ck((await p.textContent(`#${id} .rcuc [data-sndnow]`)).length>0,id+' 메뉴 소리 설정: '+await p.textContent(`#${id} .rcuc [data-sndnow]`));await p.click(`#${id} .rcuc [data-close]`)}
// 상 hint limit
await p.click('#mo .rmenu');await p.click('#mo .rcuc [data-diff="mo:2"]');await p.click('#mo .rcuc [data-close]');ck((await p.textContent('#mo .rgoal'))==='','상: 목표 줄 숨김');
await p.click('#mo .rhint');await p.waitForTimeout(120);await p.click('#mo .rcuc [data-hnext]');await p.waitForTimeout(120);await p.click('#mo .rcuc [data-close]');await p.evaluate(()=>{window.RM.mo.S.ht=null});await p.click('#mo .rhint');await p.waitForTimeout(120);
ck((await p.textContent('#mo .rcuc')).includes('2개까지'),'상: 힌트 2개 제한');await p.click('#mo .rcuc [data-close]');
// persistence
await p.click('#mo .rtabs [data-w="2"]');await p.evaluate(()=>window.RM.mo.act('cup'));await p.reload();await p.waitForTimeout(500);
const tx=await p.textContent('.ti[data-th="mo"]');ck(tx.includes('이어서'),'홈: 이어서 표시');await p.click('.ti[data-th="mo"]');await p.waitForTimeout(200);ck((await p.textContent('[data-play="mo"]'))==='이어서 하기','상세: 이어서 하기');
await p.click('[data-play="mo"]');await p.waitForTimeout(300);ck(await p.evaluate(()=>window.RM.mo.S.inv.includes('churu')&&window.RM.mo.S.v===2),'저장된 진행 복원');
// hotspot audit: every hotspot center hits itself
await p.setViewportSize({width:390,height:844});
const bad=await p.evaluate(async()=>{const out=[];for(const id of ['cb','sc','ob','mo']){const R=window.RM[id];document.querySelectorAll('.rm').forEach(x=>x.hidden=x.id!==id);window.THEME=id;
 for(const ch of [1,2,3]){R.S.ch=ch;R.S.started=1;R.S.done=0;R.S.f={light:1,pow:1};document.querySelector('#'+id+' .rcu').classList.remove('on');
  for(let v=0;v<4;v++){R.S.v=v;R.go(v===0?1:0);R.go(v);await new Promise(r=>setTimeout(r,20));
   document.querySelectorAll('#'+id+' .rscene .h').forEach(h=>{const r=h.getBoundingClientRect();const e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);if(e!==h)out.push(`${id} ${ch}장 ${v} ${h.dataset.id}→${e&&(e.dataset.id||e.className.baseVal||e.className||e.tagName)}`)})}}}return out});
console.log('   가려진 핫스팟:',bad);ck(bad.length===0,'모든 핫스팟 중심이 탭 가능');
ck(errs.length===0,'오류 없음 '+JSON.stringify(errs));console.log('FAILS',fails);await b.close()})();
