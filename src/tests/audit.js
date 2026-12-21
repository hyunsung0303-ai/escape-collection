// 각 장 시작 시점 힌트 1단계 + 플레이 후 수첩 내용 + 협동 분배
const {chromium}=require('playwright');const id=process.argv[2];const P=require('./plans.js')[id];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/escape/index.html');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(400);
const out={tiers:[],notes:null,coop:[]};
// 각 장 첫 힌트 + 장별 hotspot 소유 분포
const NCH=await p.evaluate(i=>Object.keys(window.RM[i].C.ch).length,id);
for(let ch=1;ch<=NCH;ch++){const r=await p.evaluate(([i,ch])=>{const R=window.RM[i];R.open();const S=R.S;S.ch=ch;S.started=1;S.done=0;S.f={};S.v=0;const C=R.C.ch[ch];
  const T=R.dbg.tiers();const hs=[];C.hot.forEach((h,v)=>h(S.f,R.A).forEach(x=>hs.push(x[0])));const own={A:[],B:[]};[...new Set(hs)].forEach(k=>own[R.dbg.own(k)].push(k));return{T:T.L,own}},[id,ch]);
 out.tiers.push([ch,r.T]);out.coop.push([ch,r.own])}
console.log(JSON.stringify(out,null,1));console.log('errs',errs);await b.close()})();
