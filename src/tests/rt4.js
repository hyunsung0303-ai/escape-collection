// generic runner for engine themes: node rt.js <id> [diff] [shotPrefix]
const {chromium}=require('playwright');
const id=process.argv[2],diff=+(process.argv[3]||1),SP=process.argv[4]||'';
const P=require('./plans.js')[id];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file:///home/user/escape/index.html');await p.evaluate(d=>{localStorage.clear();localStorage.setItem('esc-diff',JSON.stringify({lh:1,p3:1,mu:1,cb:d,sc:d,ob:d,mo:d,ep:d}))},diff);await p.reload();await p.waitForTimeout(400);
if(id==='ep'){await p.evaluate(()=>{for(const k of ['mu-v1','mo-v1','lh-escape-v1','sc-v1','p302-v1','ob-v1','cb-v1'])localStorage.setItem(k,JSON.stringify({ch:5,started:1,done:1,cleared:[1,2,3,4,5],endings:['C'],best:{1:60},sec:{},f:{},inv:[],pz:{},opt:{}}))});await p.reload();await p.waitForTimeout(400);await p.click('.ti[data-ep]');await p.waitForTimeout(300)}
else{await p.click(`.ti[data-th="${id}"]`);await p.waitForTimeout(250);await p.click(`[data-play="${id}"]`);await p.waitForTimeout(300);}
const R=`#${id}`;let n=0;const shot=async(nm)=>{if(SP)await p.screenshot({path:`shots/${SP}${nm}.png`})};
if(SP)await shot('intro');
await p.click(`${R} .rcuc [data-go="1"]`);await p.waitForTimeout(250);
const vis=s=>p.isVisible(s);const solveSeal=async()=>{for(let g=0;g<6;g++){if(!(await p.isVisible('#calcOv.on')))return;const ans=await p.evaluate(i=>window.CALC._peek(i,window.RM[i].S.ch),id);const step=await p.evaluate(()=>document.querySelectorAll('#calcOv .cp i.d').length);
 if(step>=3||!(await p.$('#calcOv .ck'))){await p.waitForTimeout(1500);continue}
 for(const c of String(ans[step]))await p.click(`#calcOv [data-ck="${c}"]`);await p.click('#calcOv [data-ck="ok"]');await p.waitForTimeout(700);SEAL++}
 await p.waitForTimeout(1400)};let SEAL=0;

for(const st of P.steps){const [k,a,c]=st;
 if(k==='go'){await p.click(`${R} .rtabs [data-w="${a}"]`);await p.waitForTimeout(80)}
 else if(k==='act'){await p.evaluate(([i,x])=>window.RM[i].act(x),[id,a]);await p.waitForTimeout(60)}
 else if(k==='tap'){const el=await p.$(`${R} .rscene .h[data-id="${a}"]`);if(!el){console.log('  ! no hotspot',a);errs.push('nohot '+a)}else{await el.click({force:true});await p.waitForTimeout(80)}}
 else if(k==='pad'){for(const ch of a)await p.click(`${R} .rcuc [data-k="${ch}"]`);await p.waitForTimeout(700)}
 else if(k==='seq'){for(const i of a)await p.click(`${R} .rcuc [data-q="${i}"]`);await p.waitForTimeout(700)}
 else if(k==='cyc'){for(let i=0;i<a.length;i++)for(let j=0;j<a[i];j++)await p.click(`${R} .rcuc [data-c="${i}"]`);await p.click(`${R} .rcuc [data-ck]`);await p.waitForTimeout(700)}
 else if(k==='set'){for(const i of a)await p.click(`${R} .rcuc [data-s="${i}"]`);await p.click(`${R} .rcuc [data-ck]`);await p.waitForTimeout(700)}
 else if(k==='close'){if(await vis(`${R} .rcu.on`))await p.click(`${R} .rcuc [data-close]`);await p.waitForTimeout(80)}
 else if(k==='shot'){await p.waitForTimeout(500);await shot(a)}
 else if(k==='hint'){await p.click(`${R} .rhint`);await p.waitForTimeout(150);console.log('   hint:',(await p.textContent(`${R} .rcuc p`)).slice(0,70));await p.click(`${R} .rcuc [data-close]`)}
 else if(k==='look'){await p.click(`${R} .rinv [data-i="${a}"]`);await p.click(`${R} .rlook`);await p.waitForTimeout(150);await shot('look-'+a);await p.click(`${R} .rcuc [data-close]`);await p.click(`${R} .rinv [data-i="${a}"]`)}
 else if(k==='next'){await p.waitForTimeout(1700);await solveSeal();const S=await p.evaluate(i=>({ch:window.RM[i].S.ch,done:window.RM[i].S.done}),id);console.log('  ch',S.ch,'done',S.done);if(!S.done){errs.push('not done ch'+S.ch);console.log('   goal:',await p.textContent(`${R} .rgoal`))}await shot('clear'+S.ch);await p.click(`${R} .rcuc [data-go="${S.ch+1}"]`);await p.waitForTimeout(300)}
 else if(k==='final'){await p.waitForTimeout(1700);await solveSeal();const btns=await p.$$eval(`${R} .rcuc [data-end]`,x=>x.map(y=>y.textContent));console.log('  choices',btns);await shot('choice');
  for(const ix of a){await p.click(`${R} .rcuc [data-end]:nth-of-type(${ix+1})`).catch(async()=>{const bs=await p.$$(`${R} .rcuc [data-end]`);await bs[ix].click()});await p.waitForTimeout(400);console.log('  ending:',await p.textContent(`${R} .rcuc h2`));await shot('end'+ix);if(await vis(`${R} .rcuc [data-retry]`))await p.click(`${R} .rcuc [data-retry]`);await p.waitForTimeout(200)}}
 else if(k==='wheel'){const info=await p.evaluate(i=>{const R=window.RM[i],k=R.S.cu.slice(3);return{chars:R.C.ch[R.S.ch].pz[k].chars,b:R.S.pz[k]}},id);
  for(let i=0;i<a.length;i++){const L=info.chars.length,n=(info.chars.indexOf(a[i])-info.b[i]+L)%L;for(let j=0;j<n;j++)await p.click(`${R} .rcuc [data-wu="${i}"]`)}await p.click(`${R} .rcuc [data-ck]`);await p.waitForTimeout(800)}
 else if(k==='dir'){for(const ch of a)await p.click(`${R} .rcuc [data-k="${ch}"]`);await p.waitForTimeout(800)}
 else if(k==='wire'){for(let i=0;i<a.length;i++){await p.click(`${R} .rcuc [data-wl="${i}"]`);await p.click(`${R} .rcuc [data-wr="${a[i]}"]`)}await p.waitForTimeout(800)}
 else if(k==='rot'){for(let i=0;i<a.length;i++)for(let j=0;j<a[i];j++)await p.click(`${R} .rcuc [data-r="${i}"]`);await p.waitForTimeout(800)}
 else if(k==='rub'){const bb=await (await p.$(`${R} .rrub canvas`)).boundingBox();await p.mouse.move(bb.x+5,bb.y+5);await p.mouse.down();
  for(let r=0;r<9;r++){const y=bb.y+bb.height*(r+.5)/9;await p.mouse.move(bb.x+4,y,{steps:4});await p.mouse.move(bb.x+bb.width-4,y,{steps:14})}await p.mouse.up();await p.waitForTimeout(900)}
 else if(k==='slide'){const st=await p.evaluate(i=>{const R=window.RM[i];return R.S.pz[R.S.cu.slice(3)]},id);
  const adj=e=>{const r=e/3|0,c=e%3,o=[];if(r>0)o.push(e-3);if(r<2)o.push(e+3);if(c>0)o.push(e-1);if(c<2)o.push(e+1);return o};
  const goal='012345678',start=st.join('');const prev=new Map([[start,null]]);const q=[start];let h=0;
  while(h<q.length){const cur=q[h++];if(cur===goal)break;const e=cur.indexOf('8');for(const j of adj(e)){const arr=cur.split('');[arr[e],arr[j]]=[arr[j],arr[e]];const nx=arr.join('');if(!prev.has(nx)){prev.set(nx,[cur,j]);q.push(nx)}}}
  const path=[];let c=goal;while(prev.get(c)){const [pc,j]=prev.get(c);path.unshift(j);c=pc}
  console.log('   slide moves',path.length);for(const j of path)await p.click(`${R} .rcuc [data-t="${j}"]`);await p.waitForTimeout(900)}
 else if(k==='eval'){console.log('  ',await p.evaluate(a))}
 const g=await p.evaluate(i=>window.RM[i].S.f,id);if(c==='f')console.log('   f',JSON.stringify(g))}
const S=await p.evaluate(i=>window.RM[i].S,id);console.log('endings',S.endings,'secrets',Object.keys(S.sec).length,'cleared',S.cleared);
console.log('NOTES',JSON.stringify(S.notes.map(n=>n.c+'| '+n.t)));console.log('SEAL',SEAL,'ERRORS',JSON.stringify(errs));await b.close()})();
