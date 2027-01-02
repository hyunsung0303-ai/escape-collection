// 그리기 도구. 화면 1080x1920. 안전 영역: x 60~1020, y 200~1500 (아래와 오른쪽 끝은 쇼츠 버튼에 가림)
const NAVY='#12203f',DEEP='#0a1530',Y='#ffc93c',YD='#d99a12',W='#fffdf5',R='#ff5a4f',B='#4f8cff',SKY='#b9d2ff',G='#4cd19b';
const cl=x=>Math.min(1,Math.max(0,x)),p=(t,a,d)=>cl((t-a)/d),out=x=>1-Math.pow(1-x,3),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,back=x=>x<=0?0:x>=1?1:1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2),mix=(a,b,k)=>a+(b-a)*k;
const rnd=i=>{const s=Math.sin(i*127.1+11.7)*43758.5;return s-Math.floor(s)},won=n=>Math.round(n).toLocaleString('en-US');
const tx=(s,x,y,z,c=W,a='middle',e='')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="${a}" ${e}>${s}</text>`;
const big=(s,x,y,z,c=W,a='middle')=>tx(s,x,y,z,c,a,'font-family="H"');            // 굵은 제목체
const rc=(x,y,w,h,f,r=0,e='')=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${f}" ${e}/>`;
const at=(x,y,s,k=1,a=0)=>k<=0?'':`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${s}</g>`;
const op=(o,s)=>o<=0?'':`<g opacity="${o}">${s}</g>`;
const bill=(x,y,s,a=0,sx=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s*sx} ${s})">${rc(-77,-34,154,68,Y,8)}${rc(-68,-25,136,50,'none',5,`stroke="${YD}" stroke-width="4"`)}<circle r="19" fill="${YD}"/>${tx('원',0,10,27,Y)}</g>`;
const coin=(x,y,k=1)=>at(x,y,`<circle r="50" fill="${YD}"/><circle r="42" fill="${Y}"/>${big('원',0,20,54,YD)}`,k);
// 제목 줄: [[글,크기,색,y],...] u=장면 시간, a=시작
const head=(ls,u,a=.05)=>ls.map((l,i)=>at(540,l[3],big(l[0],0,0,l[1],l[2]),back(p(u,a+i*.12,.3)))).join('');
const rain=(t,n=30)=>{let s='';for(let i=0;i<n;i++){const v=430+rnd(i)*380,y=((rnd(i+50)*2300+t*v)%2300)-190;s+=bill(rnd(i+99)*1080,y,.8+rnd(i+7)*.6,rnd(i+3)*360+t*70*(rnd(i+4)-.5),Math.cos(t*4+i))}return s};
const stars=(n=50,c=W)=>[...Array(n).keys()].map(i=>`<circle cx="${rnd(i)*1080}" cy="${rnd(i+30)*1900}" r="${2+rnd(i+9)*3}" fill="${c}" opacity="${.25+rnd(i+5)*.5}"/>`).join('');
const firework=(x,y,u,c,r=230)=>{if(u<0||u>1.3)return'';const k=out(cl(u/1)),o=1-p(u,.6,.7);let s='';for(let i=0;i<16;i++){const a=i*Math.PI/8;for(const m of [1,.6])s+=`<circle cx="${Math.cos(a+m)*r*k*m}" cy="${Math.sin(a+m)*r*k*m+60*u*u}" r="${9*m*(1.2-u*.5)}" fill="${c}"/>`}return op(o,at(x,y,s))};
// 둘 중 고르기 가운데 표시, 지도 위 제목용 어두운 띠
const vs=(x,y)=>`<circle cx="${x}" cy="${y}" r="58" fill="${DEEP}"/>`+big('VS',x,y+20,54,Y);
const shade=(h=560,c=DEEP)=>`<defs><linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset=".8" stop-color="${c}" stop-opacity=".94"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs>`+rc(-100,-100,1280,h+100,'url(#sh)');
// 사건부터 시작하는 형식용: 바탕색, 방사선, 놀란 얼굴 캐릭터
const full=c=>rc(-200,-200,1480,2320,c);
const burst=(x,y,c,t)=>{let s='';for(let i=0;i<14;i++){const a=i*Math.PI/7+t*.25;s+=`<path d="M${x} ${y} L${x+1700*Math.cos(a)} ${y+1700*Math.sin(a)} L${x+1700*Math.cos(a+.22)} ${y+1700*Math.sin(a+.22)}Z" fill="${c}"/>`}return s};
// 얼굴: m=놀람 0~1, look=눈동자 방향, cry=눈물
const face=(x,y,k,m,look,t,cry=0)=>at(x+5*m*Math.sin(t*38),y,`<path d="M-250 420 Q-250 215 0 210 Q250 215 250 420Z" fill="#26407f"/><path d="M-45 205 L0 262 L45 205Z" fill="#fff"/><path d="M-16 246 H16 L26 380 L0 410 L-26 380Z" fill="${R}"/><circle r="225" fill="${YD}"/><circle r="212" fill="${Y}"/><path d="M-160 -125 q55 -50 105 -${18+20*m} M160 -125 q-55 -50 -105 -${18+20*m}" stroke="${NAVY}" stroke-width="20" fill="none" stroke-linecap="round"/><circle cx="-85" cy="-42" r="${52+12*m}" fill="#fff"/><circle cx="85" cy="-42" r="${52+12*m}" fill="#fff"/><circle cx="${-85+look*24}" cy="-38" r="22" fill="${NAVY}"/><circle cx="${85+look*24}" cy="-38" r="22" fill="${NAVY}"/><ellipse cy="${100+8*m}" rx="${44+14*m}" ry="${20+52*m}" fill="#5a1620"/>${cry?[-1,1].map(d=>`<path d="M${d*118} ${20+((t*170+d*40)%110+110)%110} q-22 36 0 46 q22 -10 0 -46" fill="#5cc3ff"/>`).join(''):''}`,k);
// 팔다리 달린 사람: a=기울기, w=버둥거림
const guy=(x,y,k,a,t,m=1,c='#26407f')=>{const w=Math.sin(t*26)*46,f=face(0,0,1,m,0,0).split('#26407f').join(c);return at(x,y,`<path d="M-95 380 L${-150-w} 600 M95 380 L${150-w} 600" stroke="#1b2747" stroke-width="86" stroke-linecap="round"/><path d="M${-170-w} 622 h-70 M${170-w} 622 h70" stroke="${R}" stroke-width="62" stroke-linecap="round"/><path d="M-205 300 L-390 ${170+w*2} M205 300 L390 ${170-w*2}" stroke="${c}" stroke-width="74" stroke-linecap="round"/><circle cx="-400" cy="${160+w*2}" r="42" fill="#ffd2ad"/><circle cx="400" cy="${160-w*2}" r="42" fill="#ffd2ad"/>${f}`,k,a)};
// 만 원짜리 뭉치
const pile=(x,y,n)=>{let s='';for(let i=0;i<n;i++)s+=bill(x+(rnd(i)-.5)*46,y-i*21,2.35,(rnd(i+9)-.5)*9);return s};
// 채널 공통: 자막, 출처, 진행 막대, 장면 전환 줌. EP와 TM(타이밍)은 make.py가 넣는다
const CH=[];
function chunks(){EP.lines.forEach((l,i)=>{const T={s:TM[i].s,e:TM[i].e,b:TM[i].b},ws=l.show.split(' ');let g=[],c='';for(const w of ws){if(c&&(c+' '+w).length>12||/[.?!,]$/.test(c)){g.push(c);c=w}else c=c?c+' '+w:w}g.push(c);
 const wt=s=>s.replace(/\d/g,'가나').replace(/[ ,_]/g,'').length+(/[.?!,]$/.test(s)?2:0),S=g.reduce((a,s)=>a+wt(s),0);let t=T.s;for(const s of g){const d=(T.e-T.s)*wt(s)/S;CH.push([t,s===g[g.length-1]?T.b:t+d,s.replace(/[.,]$/,'')]);t+=d}})}
window.render=t=>{if(!CH.length)chunks();let i=TM.findIndex(x=>t<x.b);if(i<0)i=TM.length-1;const x=TM[i],u=t-x.a,D=x.b-x.a,z=1+.05*(1-out(p(u,0,.25)))*(i?1:0)+.02*u/D;
 let s=rc(0,0,1080,1920,EP.bg||NAVY)+`<g transform="translate(540 860) scale(${z}) translate(-540 -860)">${EP.draw(i,u,D,t)}</g>`;
 const c=CH.find(c=>t>=c[0]&&t<c[1]);if(c&&!EP.nocap){const k=.85+.15*back(p(t,c[0],.13)),sz=Math.min(92,960/(c[2].length*.82));s+=at(540,1400,`<text text-anchor="middle" font-family="H" font-size="${sz}" fill="${Y}" stroke="#000a1f" stroke-width="20" stroke-linejoin="round" paint-order="stroke">${c[2].replace(/_/g,' ')}</text>`,k)}
 if(i||u>1)s+=tx(EP.src,540,1486,32,EP.srcc||SKY,'middle','opacity=".85"');
 s+=rc(0,0,1080*t/TM[TM.length-1].b,10,Y);
 document.getElementById('r').innerHTML=`<svg width="1080" height="1920" viewBox="0 0 1080 1920">${s}</svg>`};
