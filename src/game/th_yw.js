{
/* ================= 시즌 2 · 02  영월, 별이 쏟아지는 밤 (감성·로맨스) ================= */
if(window.DIFF&&window.DIFF.yw==null)window.DIFF.yw=1;
const X=()=>window.DIFF&&window.DIFF.yw===3;
const CLOUD=S=>{const d=window.DIFF&&window.DIFF.yw!=null?window.DIFF.yw:1,mx=[99,12,9,7][d],u=Object.values(S.lt||{}).reduce((a,b)=>a+b,0);return{d,mx,u,left:mx-u}};
window.NEED=Object.assign(window.NEED||{},{yw:{
 load:['ice','bag','wood','meat','blan'],nav:['sms','glove'],fuel:['gauge','price'],
 door2:['sms2','sign2'],fire:['guide','memo2'],grill:['thick'],ice2:['bag2'],
 box3:['note3','keys3'],safe3:['rule','wind'],fw:['labels'],
 sw4:['sticker4'],sq:['book4'],bino:['case4'],
 fall:['hs5']}});
const FN='"Gowun Batang",serif';
const T=(x,y,s,t,c='#1a2238',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}" fill="${c}" font-family="${FN}" font-weight="700">${t}</text>`;
const STARF=(n,seed=7)=>{let s=seed,o='';for(let i=0;i<n;i++){s=(s*9301+49297)%233280;const x=s/233280*360;s=(s*9301+49297)%233280;const y=-60+s/233280*260;o+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(i%7===0?1.5:.8)}" fill="#fff" opacity="${i%3?.55:.9}"/>`}return o};
const SKY={day:['#8ac8f0','#d8f0ff'],dusk:['#3a3a7a','#f0a070'],night:['#05081a','#1a2448']};
const outdoor=(ch)=>{const k=SKY[ch.sky||'day'];return `<defs><linearGradient id="ywsky${ch.sky}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${k[0]}"/><stop offset="1" stop-color="${k[1]}"/></linearGradient></defs><rect x="-300" y="-500" width="960" height="884" fill="url(#ywsky${ch.sky})"/>${ch.sky==='night'?STARF(140):ch.sky==='dusk'?STARF(30,3):''}${ch.mt?`<path d="M-300 260L-120 170 0 230 90 150 200 220 300 140 420 210 660 180V384H-300Z" fill="${ch.sky==='day'?'#c8843a':'#141a30'}" opacity="${ch.sky==='day'?.75:1}"/><path d="M-300 280L-60 220 60 270 170 200 280 260 400 220 660 250V384H-300Z" fill="${ch.sky==='day'?'#d8a040':'#0e1424'}" opacity="${ch.sky==='day'?.8:1}"/>`:''}<rect x="-300" y="370" width="960" height="14" fill="#0006"/><rect x="-300" y="384" width="960" height="300" fill="${ch.fl}"/>`};
const meteor=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0L-30-14" stroke="#fff3b0" stroke-width="3" stroke-linecap="round" opacity=".55"/><path d="M0 0L-18-8" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M0-7L2-2 7-1 3 2 4 7 0 4-4 7-3 2-7-1-2-2Z" fill="#ffe46a" stroke="#c89a1a" stroke-width=".8"/></g>`;
const car=(x,y,s=1,open)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-110 0V-40q4-14 20-18l30-26q8-6 22-6h70q14 0 22 8l26 24q30 4 36 18V0Z" fill="#e8eef4" stroke="#8a98a8" stroke-width="3"/><path d="M-56-58l20-22h40v22ZM12-80h40l22 22H12Z" fill="#9ac0dc"/>${open?'<path d="M90-60l40-40 6 4-40 40Z" fill="#c8d0d8"/>':''}<circle cx="-70" cy="0" r="18" fill="#2a2f38"/><circle cx="70" cy="0" r="18" fill="#2a2f38"/><circle cx="-70" cy="0" r="7" fill="#9aa"/><circle cx="70" cy="0" r="7" fill="#9aa"/></g>`;
const who=(x,y,s=1,f)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9-38h18l2 36h-8l-3-26-3 26h-8Z" fill="${f?'#4a6a9a':'#3a3f4a'}"/><path d="M-11 0h9M2 0h9" stroke="#eee" stroke-width="5" stroke-linecap="round"/><path d="M-13-72q13-8 26 0l4 32h-7l-1 6H-9l-1-6h-7Z" fill="${f?'#f0dcc0':'#8a6a4a'}"/>${f?'<path d="M-9-62h18M-10-54h20M-10-46h20" stroke="#dcc4a0" stroke-width="1.6"/>':'<path d="M-4-74L0-60 4-74Z" fill="#fff"/><path d="M0-60v24" stroke="#5a4028" stroke-width="1.6"/>'}${f?'<path d="M-12-90q0-16 12-16t12 16l2 24q-14 6-28 0Z" fill="#2a1c18"/>':''}<circle cy="-88" r="10" fill="#f6d2b8"/><path d="M-11-88q-1-14 11-14t11 14q-6-8-11-8t-11 8Z" fill="${f?'#2a1c18':'#1c1614'}"/></g>`;
const lying=(x,y,f)=>`<g transform="translate(${x} ${y})"><path d="M0 6v40" stroke="${f?'#f0dcc0':'#8a6a4a'}" stroke-width="24" stroke-linecap="round"/><path d="M-6 50v32M6 50v32" stroke="${f?'#4a6a9a':'#3a3f4a'}" stroke-width="9" stroke-linecap="round"/>${f?'<ellipse cy="-12" rx="15" ry="16" fill="#2a1c18"/>':''}<circle cy="-12" r="11" fill="#f6d2b8"/><path d="M-11-14q0-12 11-12t11 12q-11-6-22 0Z" fill="#1c1614"/><path d="M-6-11h4M2-11h4M-3-6q3 3 6 0" stroke="#5a3a2a" stroke-width="1.4" fill="none"/></g>`;
const bottle=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-7" y="-46" width="14" height="10" rx="2" fill="#2a8a4a"/><path d="M-6-36h12l4 12v24H-10V-24Z" fill="#3fbf6a" opacity=".92"/><rect x="-9" y="-20" width="18" height="12" fill="#e8fff0"/><path d="M-5-14h10" stroke="#2a8a4a" stroke-width="2"/></g>`;
const ICON={
 key:`<svg viewBox="0 0 40 40"><rect x="8" y="10" width="16" height="22" rx="6" fill="#2a3a5a"/><circle cx="16" cy="17" r="2.6" fill="#9ac0ff"/><path d="M24 21h12M32 21v5" stroke="#c8ccd8" stroke-width="4"/></svg>`,
 phone:`<svg viewBox="0 0 40 40"><rect x="11" y="4" width="18" height="32" rx="4" fill="#1a2238"/><rect x="13" y="8" width="14" height="22" rx="2" fill="#bcd4ff"/><path d="M16 15h8M16 19h5" stroke="#3a5a9a" stroke-width="1.6"/></svg>`,
 card:`<svg viewBox="0 0 40 40"><rect x="5" y="9" width="30" height="22" rx="3" fill="#fff" stroke="#8a98b8"/><circle cx="13" cy="19" r="4" fill="#c8d4ec"/><path d="M20 16h11M20 21h9M9 27h22" stroke="#8a98b8" stroke-width="1.6"/></svg>`,
 torch:`<svg viewBox="0 0 40 40"><rect x="8" y="18" width="22" height="10" rx="3" fill="#e05a3a"/><path d="M30 20h6v6h-6Z" fill="#888"/><path d="M36 23q4-5 0-10" stroke="#5ab0ff" stroke-width="3" fill="none"/><rect x="14" y="28" width="6" height="8" rx="2" fill="#a03a2a"/></svg>`,
 coal:`<svg viewBox="0 0 40 40"><path d="M6 30l8-14 8 6 6-10 8 18Z" fill="#2a2a30"/><path d="M8 32h26" stroke="#555" stroke-width="3"/></svg>`,
 meat:`<svg viewBox="0 0 40 40"><path d="M6 22q4-12 18-12 12 0 12 10t-14 10Q8 32 6 22Z" fill="#e86a7a"/><path d="M12 18q8 4 18 0M12 24q8 4 18 0" stroke="#fff3f0" stroke-width="2.4" fill="none"/></svg>`,
 soju:`<svg viewBox="0 0 40 40"><g transform="translate(20 38) scale(.72)"><rect x="-7" y="-46" width="14" height="10" rx="2" fill="#2a8a4a"/><path d="M-6-36h12l4 12v24H-10V-24Z" fill="#3fbf6a"/><rect x="-9" y="-20" width="18" height="12" fill="#e8fff0"/></g></svg>`,
 bucket:`<svg viewBox="0 0 40 40"><path d="M8 12h24l-3 22H11Z" fill="#9ab4c8"/><path d="M8 12q12-10 24 0" stroke="#556" stroke-width="2" fill="none"/><path d="M10 18h20" stroke="#5ab0ff" stroke-width="4"/></svg>`,
 fire:`<svg viewBox="0 0 40 40"><rect x="10" y="10" width="6" height="24" rx="2" fill="#ff6a8a"/><rect x="18" y="8" width="6" height="26" rx="2" fill="#ffd25a"/><rect x="26" y="12" width="6" height="22" rx="2" fill="#5ab0ff"/><path d="M13 10V5M21 8V3M29 12V7" stroke="#888" stroke-width="1.6"/></svg>`,
 lighter:`<svg viewBox="0 0 40 40"><rect x="12" y="14" width="16" height="22" rx="3" fill="#ff8a3a"/><rect x="14" y="8" width="12" height="7" rx="1" fill="#bbb"/><path d="M20 7q-4-4 0-7 4 3 0 7Z" fill="#ffd25a"/></svg>`,
 bino:`<svg viewBox="0 0 40 40"><circle cx="12" cy="24" r="8" fill="#2a3040"/><circle cx="28" cy="24" r="8" fill="#2a3040"/><circle cx="12" cy="24" r="4" fill="#5a8ad8"/><circle cx="28" cy="24" r="4" fill="#5a8ad8"/><rect x="16" y="12" width="8" height="10" fill="#3a4050"/></svg>`,
 blanket:`<svg viewBox="0 0 40 40"><path d="M6 12h28v18H6Z" fill="#c87a5a"/><path d="M6 18h28M6 24h28M14 12v18M24 12v18" stroke="#f0d0a0" stroke-width="2"/></svg>`,
 pack:`<svg viewBox="0 0 40 40"><rect x="10" y="8" width="20" height="26" rx="4" fill="#ff8a5a"/><path d="M14 16q6-5 12 0M14 22q6-5 12 0" stroke="#fff" stroke-width="2" fill="none"/></svg>`,
 light:`<svg viewBox="0 0 40 40"><rect x="8" y="16" width="20" height="10" rx="3" fill="#3a4050"/><path d="M28 14l8-4v22l-8-4Z" fill="#ffe46a"/></svg>`};
const ITEM={key:['차 키','소연이 차 키. 열쇠고리에 작은 별이 달려 있다.'],phone:['휴대폰','현성 씨와의 대화방, 그리고 펜션 예약 문자.'],card:['현성 씨 사원증','"구현성 · 1993. 11. 07". 사진 속 현성 씨가 어색하게 웃고 있다.'],
 torch:['토치','부탄가스 토치. 숯에 불 붙일 때.'],coal:['숯 한 봉지','참숯 3kg. 착화제가 같이 들어 있다.'],meat:['목살','두툼한 목살 두 덩이. 두께 2cm.'],soju:['초록 병 소주','현성 씨가 챙겨 온 초록 병 소주 한 병. 나는 오늘 운전 끝!'],
 bucket:['물 양동이','물이 가득. 불꽃놀이의 기본.'],fire:['손 폭죽','사장님이 맡겨 둔 작은 손 폭죽 네 개.'],lighter:['라이터','펜션 창고에서 빌린 긴 라이터.'],bino:['쌍안경','현성 씨 아버지가 쓰시던 쌍안경. 양쪽 눈 도수 링이 있다.'],
 blanket:['담요','두툼한 담요. 차 트렁크에 넣어 둔 것.'],pack:['핫팩','흔들면 따끈해지는 핫팩 두 개.'],light:['손전등','휴대폰보다 밝은 펜션 손전등.']};
const ART=`<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#141a36"/>${[[30,34],[84,28],[96,62],[24,70],[60,22],[70,46]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%2?1.6:2.4}" fill="#fff"/>`).join('')}<path d="M88 30L58 50" stroke="#ffe46a" stroke-width="3" stroke-linecap="round"/><path d="M14 92q46-26 92 0v20H14Z" fill="#0a0e22"/><path d="M44 90q16-6 32 0" stroke="#8ab4ff" stroke-width="3" fill="none"/></svg>`;
const COVER=`<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="ywg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05081a"/><stop offset=".7" stop-color="#22305a"/><stop offset="1" stop-color="#3a3060"/></linearGradient></defs><rect width="300" height="200" fill="url(#ywg)"/>${STARF(90,11).replace(/cy="(-?[\d.]+)"/g,(m,y)=>`cy="${(+y+60)*.62}"`)}<path d="M40 40q110 30 220-10" stroke="#c8d8ff" stroke-width="18" opacity=".08"/><path d="M232 30L196 52" stroke="#ffe46a" stroke-width="2.6" stroke-linecap="round"/><path d="M0 150L70 118 130 140 190 112 300 136V200H0Z" fill="#0c1022"/><path d="M110 200L146 150h8L190 200Z" fill="#2a2e3a"/><path d="M150 152v48" stroke="#e8e0a0" stroke-width="2" stroke-dasharray="6 6"/>${car(250,170,.32)}<g transform="translate(150 176)"><path d="M-30 0h26M4 0h26" stroke="#c87a5a" stroke-width="12" stroke-linecap="round"/><circle cx="-34" cy="0" r="5" fill="#2a1a14"/><circle cx="34" cy="0" r="5" fill="#1a1a1a"/></g>${T(150,34,15,'영월, 별이 쏟아지는 밤','#fff')}</svg>`;
const SKY4=[[70,116],[110,128],[66,204],[300,116],[150,148],[230,154],[236,226],[146,222],[300,262],[90,262],[200,104],[322,190]];
const SQ=[5,6,7,8],AND=[1,2];
window.ROOM({id:'yw',key:'yw-v1',name:'영월, 별이 쏟아지는 밤',font:'"Gowun Batang",serif',fw:700,
 c:{m:'#8ab4ff',m2:'#d8e6ff',bg1:'#141a2e',bg2:'#0a0e1a',ink:'#eef2ff',on:'#0a1430'},
 base:ch=>outdoor(ch),art:ART,inv0:ch=>ch===1?['phone']:ch===2?['phone','key']:ch===3?['phone','lighter']:ch===4?['phone']:['phone','key'],icon:ICON,item:ITEM,
 secret:{name:'별똥별',svg:(x,y)=>meteor(x,y,.9),found:(n,N)=>`별똥별이다! 얼른 소원을 빌었다. (${n}/${N})`},
 howto:['위쪽 <b>탭</b>으로 장소를 오가요','수상한 곳을 <b>탭</b>해서 살펴봐요','주운 물건은 <b>맞는 곳을 탭하면 알아서</b> 써요','장마다 숨은 <b>별똥별</b>이 하나씩 있어요'],
 late:1,lateTxt:n=>`☁️ 구름 +${n}`,
 sub:S=>{const l=CLOUD(S);return l.d>0?` · ${l.left>0?`☁️ 구름 ${l.u}/${l.mx}`:'☁️ 하늘이 덮였다'}`:''},
 ch:{
 1:{name:'출발',tabs:['트렁크','운전석','주유소'],sky:'day',fl:'#9a9a9a',mt:0,sec:[2,330,128],
  intro:['10월의 토요일 아침 9시. 나, 류소연. 니트에 청바지, 운동화. 오늘은 현성 씨와 영월로 1박 2일! 운전은 내가 한다.','짐 싣고, 내비 찍고, 기름 넣고. 출발하자!'],
  end:['09:40, 영동고속도로','"소연 씨 운전 잘하시네요." 현성 씨가 휴게소 호두과자를 하나 건넸다. 창밖으로 단풍이 빨갛게 번진다. 영월까지 두 시간!'],
  views:[
   f=>`${car(180,330,1.15,1)}<rect x="226" y="236" width="100" height="70" fill="#3a3f4a" opacity="${f.load?.3:.85}"/>${T(276,274,10,f.load?'짐 싣기 완료':'트렁크 (비어 있음)','#fff')}
    ${f.load?'':`<rect x="20" y="318" width="70" height="52" rx="8" fill="#5aa0e0"/>${T(55,348,9,'아이스박스','#fff')}<rect x="100" y="300" width="46" height="70" rx="8" fill="#e05a6a"/>${T(123,340,9,'캐리어','#fff')}<rect x="20" y="276" width="70" height="36" rx="4" fill="#a07040"/>${T(55,298,9,'장작','#fff')}<rect x="104" y="270" width="38" height="26" rx="4" fill="#fff"/>${T(123,287,8,'고기','#c84a5a')}<rect x="150" y="340" width="56" height="30" rx="8" fill="#c87a5a"/>${T(178,359,8,'담요 가방','#fff')}`}
    <rect x="250" y="160" width="76" height="40" rx="4" fill="#fff59a" transform="rotate(-3 288 180)"/>${T(288,176,8,'트렁크 스티커','#5a4a3a')}${T(288,190,8,'"무거운 짐은 아래부터"','#5a4a3a')}`,
   f=>`<rect x="0" y="120" width="360" height="250" fill="#2a2f3a"/><path d="M0 120h360v40H0Z" fill="#9ac0dc" opacity=".6"/><circle cx="110" cy="290" r="62" fill="none" stroke="#14181f" stroke-width="18"/><rect x="190" y="200" width="130" height="80" rx="8" fill="#0e1218"/><rect x="196" y="206" width="118" height="68" rx="4" fill="${f.nav?'#1a5a3a':'#1a2a4a'}"/>${T(255,236,10,f.nav?'목적지: 별빛 펜션':'내비게이션','#cfe')}${T(255,256,8,f.nav?'남은 거리 160km':'목적지를 입력하세요','#9ab')}
    <rect x="40" y="170" width="70" height="40" rx="4" fill="#fff59a"/>${T(75,186,8,'현성 씨 메모','#5a4a3a')}${T(75,200,8,'계기판 옆 ↘','#5a4a3a')}<rect x="150" y="300" width="60" height="30" rx="6" fill="#3a3f4a"/>${T(180,320,9,f.gas?'⛽ 가득':'⛽ 연료 경고','#ffd25a')}<rect x="230" y="300" width="80" height="36" rx="8" fill="${f.fuel&&f.nav&&f.load?'#3fbf6a':'#555'}"/>${T(270,323,10,'시동 버튼','#fff')}
    <rect x="18" y="300" width="60" height="40" rx="6" fill="#3a3f4a"/>${T(48,324,9,'글로브박스','#cde')}<rect x="130" y="150" width="40" height="44" rx="5" fill="#111"/><rect x="134" y="154" width="32" height="34" rx="3" fill="#bcd4ff"/>${T(150,206,8,'휴대폰','#cde')}`,
   f=>`<rect x="20" y="150" width="320" height="30" fill="#e8443a"/>${T(180,171,13,'별다방 주유소','#fff')}<path d="M40 180v190M320 180v190" stroke="#ccc" stroke-width="10"/><rect x="140" y="220" width="70" height="130" rx="8" fill="#f4f4f4" stroke="#bbb" stroke-width="3"/><rect x="150" y="232" width="50" height="34" fill="#1a2a3a"/>${T(175,254,9,f.gas?'충전 완료':'금액 입력','#5f5')}${T(175,300,9,'주유기','#556')}
    <rect x="236" y="210" width="80" height="70" rx="6" fill="#fff"/>${T(276,232,9,'오늘의 가격','#c83a3a')}${T(276,252,10,X()?'휘발유 1,650원/L':'휘발유 1,680원/L','#1a2238')}${T(276,270,8,'카드 · 현금','#556')}
    <rect x="50" y="250" width="70" height="60" rx="6" fill="#ffd25a"/>${T(85,276,9,'편의점','#5a4a1a')}${T(85,294,8,'호두과자','#5a4a1a')}`],
  hot:[f=>[['ice',20,318,70,52],['bag',100,300,46,70],['wood',20,276,70,36],['meat',104,270,38,26],['blan',150,340,56,30],['trunk',226,236,100,70],['stk',250,156,80,48]],
       f=>[['nav',190,200,130,80],['memo1',40,170,70,40],['gauge',150,300,60,30],['start',230,300,80,36],['glove',18,300,60,40],['wheel',60,240,100,100],['sms',126,146,48,64]],
       f=>[['pump',140,220,70,130],['price',236,210,80,70],['shop',50,250,70,60]]],
  act(k,f,A){switch(k){
   case 'ice':A.msg(X()?'아이스박스: 물 10L 얼음팩 + 박스 2kg.':'아이스박스: 12kg. 얼음이 가득.');break;
   case 'bag':A.msg(X()?'캐리어 손잡이 태그: "9,000g".':'캐리어: 9kg. 둘 다 옷이 많다.');break;
   case 'wood':A.msg(X()?'장작: "한 묶음 3.5kg" 두 묶음.':'장작 두 묶음: 7kg.');break;
   case 'meat':A.msg(X()?'고기 봉투: 600g짜리 네 팩.':'고기 봉투: 2.4kg.');break;
   case 'blan':if(!f.key){f.key=1;A.give('key');return A.msg('담요 가방: 2kg. 앞주머니에서 짤랑… 차 키다!')}A.msg('담요 가방: 2kg. 밤에 쓸 담요.');break;
   case 'stk':A.msg('트렁크 스티커: "무거운 짐은 아래부터, 가벼운 짐은 위로".');break;
   case 'trunk':if(f.load)return A.msg('트렁크가 꽉 찼다. 테트리스 성공.');A.pz('load');break;
   case 'nav':if(f.nav)return A.msg('내비: "별빛 펜션까지 2시간 10분".');A.pz('nav');break;
   case 'memo1':A.msg('현성 씨 메모: "번지 힌트는 글로브박스 속 명함 뒤에 적어 놨어요!"');break;
   case 'wheel':A.msg('핸들. 오늘은 안전 운전!');break;
   case 'glove':if(A.has('card'))return A.msg('글로브박스. 휴지와 선글라스.');A.msg(X()?'명함 뒤 현성 씨 글씨: "번지는 □4□. 앞+뒤=12, 뒤가 앞보다 2 커요."':'명함 뒤 현성 씨 글씨: "펜션 번지 가운데는 별점 개수! ★★★★"');f.stk=1;break;
   case 'gauge':f.gauge=1;A.msg(X()?'계기판: 남은 주행 40km · 연비 12km/L. 펜션까지 160km.':'계기판: "10L 넣으면 충분해요" (현성 씨 계산).');break;
   case 'start':if(!f.load)return A.msg('트렁크가 열려 있다. 짐부터 싣자.');if(!f.nav)return A.msg('어디로 가는지 내비부터 찍자.');if(!f.fuel)return A.msg('연료 경고등! 주유소부터.');if(!A.has('key'))return A.msg('차 키가 없다. 어디 뒀더라?');f.go=1;A.msg('부릉! 출발!');break;
   case 'pump':if(f.fuel)return A.msg('주유 완료. 기름 냄새마저 설렌다.');if(!A.has('key'))return A.msg('주유구를 열려면 차 키가 필요하다.');A.pz('fuel');break;
   case 'price':f.price=1;A.msg(X()?'휘발유 1,650원/L. 필요한 만큼만 넣자.':'휘발유 1,680원/L.');break;
   case 'shop':A.msg('구현성: "소연 씨, 호두과자 두 봉지 샀어요!"');break;
   case 'sms':f.sms=1;A.msg(X()?'예약 문자: "별빛 펜션 · 덕포리 □4□".':'예약 문자: "별빛 펜션 · 덕포리 5□7".');break}},
  pz:{load:{type:'seq',title:'트렁크에 싣는 순서',desc:'아래에 깔 짐부터 차례로 누르세요.',opts:['캐리어','담요 가방','아이스박스','고기 봉투','장작'],ans:[2,0,4,3,1],bad:'와르르… 위에 올린 게 더 무겁다. 다시 싣자.',ok(f,A){f.load=1;A.msg('탁! 트렁크가 닫혔다. 테트리스 완성.')}},
   nav:{type:'pad',title:'내비 목적지',desc:'별빛 펜션 번지 세 자리를 누르세요.',ans:[5,4,7],bad:'"검색 결과가 없습니다." 다시 보자.',ok(f,A){f.nav=1;A.msg('"별빛 펜션까지 160km, 2시간 10분."')}},
   fuel:{type:'pad',title:'주유 금액',get desc(){return X()?'펜션까지 갈 만큼만, 1L 단위로 넣으세요. 금액(원)을 누르세요.':'필요한 만큼만 넣으세요. 금액(원)을 누르세요.'},get ans(){return X()?[1,6,5,0,0]:[1,6,8,0,0]},bad:'"그 금액은 계산이 이상한데?" 현성 씨가 고개를 갸웃.',ok(f,A){f.fuel=1;f.gas=1;A.msg('주유 완료! 이제 시동만 걸면 된다.')}}},
  win:f=>f.go,
  goal:(f,A)=>`짐 ${f.load?'✓':''} · 내비 ${f.nav?'✓':''} · 주유 ${f.fuel?'✓':''} · 차 키 ${A.has('key')?'✓':''} · 출발 ${f.go?'✓':''}`,
  hint:(f,A)=>!f.load?(X()?'아이스박스 12kg(10L 물=10kg) → 캐리어 9kg → 장작 7kg → 고기 2.4kg → 담요 2kg.':'트렁크 탭: 아이스박스 → 캐리어 → 장작 → 고기 → 담요 가방.'):!f.nav?(X()?'□4□: 앞+뒤=12, 뒤가 2 크다 → 5와 7. 547.':'예약 문자 5□7 + 별점 4개 → 547.'):!A.has('key')?'트렁크 탭의 담요 가방 앞주머니를 보세요.':!f.fuel?(X()?'160 − 40 = 120km ÷ 12 = 10L × 1,650원 = 16,500원.':'10L × 1,680원 = 16,800원.'):'운전석 탭의 시동 버튼!'},
 2:{name:'바비큐',tabs:['펜션 입구','바비큐장','평상'],sky:'dusk',fl:'#5a4a3a',mt:1,sec:[2,34,150],
  intro:['저녁 6시, 영월 별빛 펜션. 동강이 노을에 물들었다. 오늘 운전은 끝! 이제 고기 굽고, 한잔할 시간.','그런데 사장님은 외출 중. 안내문과 쪽지만 남아 있다.'],
  end:['18:50, 첫 잔','"짠!" 초록 병 소주 두 잔이 부딪쳤다. 목살은 겉은 바삭, 속은 촉촉. 현성 씨가 고기를 잘라 내 접시에 먼저 놓아 준다. 하늘이 점점 어두워진다.'],
  views:[
   f=>`<rect x="70" y="170" width="220" height="200" fill="#e8d8c0"/><path d="M50 172L180 100 310 172Z" fill="#7a4a3a"/><rect x="150" y="250" width="60" height="120" fill="${f.door?'#2a1a10':'#8a5a3a'}"/><rect x="196" y="300" width="10" height="22" rx="2" fill="#222"/>
    <rect x="90" y="130" width="180" height="26" rx="6" fill="#3a2a20"/>${T(180,148,12,X()?'별빛 펜션 · since MMXVIII':'별빛 펜션 · since 2018','#ffe8a0')}${[0,1,2,3,4,5].map(i=>`<rect x="${84+i*32}" y="200" width="24" height="16" rx="3" fill="#fff"/>${T(96+i*32,212,7,'10'+(i+1),'#5a4a3a')}`).join('')}
    <rect x="240" y="290" width="40" height="60" rx="4" fill="#9a8a7a"/>${T(260,324,8,'창고','#fff')}<rect x="14" y="230" width="50" height="56" rx="4" fill="#fff8e0"/>${T(39,252,8,'사장님','#7a3a1a')}${T(39,266,8,'안내문','#7a3a1a')}`,
   f=>`<path d="M84 296l-12 74M206 296l12 74M78 340h134" stroke="#9aa0aa" stroke-width="5"/><path d="M66 272h158l-12 28H78Z" fill="#4a4f5a" stroke="#9aa0aa" stroke-width="2"/><path d="M70 270h150" stroke="#c8ccd4" stroke-width="4" stroke-dasharray="7 3"/>${f.lit?`<path d="M90 268q20-30 30 0 10-30 30 0 10-30 30 0" fill="#ff8a3a" opacity=".85"/>`:''}${f.meat?`<ellipse cx="145" cy="262" rx="40" ry="8" fill="#a0522d"/>`:''}
    <rect x="240" y="210" width="90" height="60" rx="4" fill="#fff"/>${T(285,228,9,'숯불 안내판','#7a3a1a')}${T(285,246,8,'(아래 절반이','#5a4a3a')}${T(285,260,8,'찢어졌다)','#5a4a3a')}<rect x="240" y="300" width="70" height="50" rx="6" fill="#5aa0e0"/>${T(275,330,9,f.ice2?'아이스박스 (열림)':'아이스박스 🔒','#fff')}<rect x="20" y="300" width="40" height="50" rx="4" fill="#6a5a4a" stroke="#a08a6a" stroke-width="2"/>${T(40,330,8,'숯','#fff')}`,
   f=>`${who(248,282,.95,1)}<path d="M0 118q180 40 360 0" stroke="#5a4a40" stroke-width="2" fill="none"/>${[0,1,2,3,4,5,6].map(i=>`<circle cx="${24+i*52}" cy="${124+Math.sin((i+.5)/7*3.14)*16}" r="5" fill="#ffe08a"/>`).join("")}<rect x="40" y="280" width="280" height="24" fill="#a07040"/><path d="M50 304v66M310 304v66" stroke="#7a5030" stroke-width="10"/><rect x="60" y="250" width="70" height="30" rx="4" fill="#fff"/>${T(95,270,8,'정육점 영수증','#5a4a3a')}${f.soju?`${bottle(220,280)}<rect x="244" y="266" width="10" height="14" fill="#e8fff0" opacity=".8"/><rect x="258" y="266" width="10" height="14" fill="#e8fff0" opacity=".8"/>`:''}
    <rect x="150" y="240" width="56" height="34" rx="4" fill="#fff59a"/>${T(178,256,8,'사장님','#5a4a3a')}${T(178,268,8,'쪽지','#5a4a3a')}<rect x="280" y="190" width="56" height="40" rx="6" fill="#ddd"/>${T(308,214,8,'현성 씨 가방','#333')}`],
  hot:[f=>[['door',150,250,60,120],['sign2',90,126,180,32],['shed',240,290,40,60],['rooms',80,196,196,24],['sms2',14,230,50,56]],
       f=>[['grill',70,240,150,60],['guide',240,210,90,60],['ice2b',240,300,70,50],['coal',20,300,40,50]],
       f=>[['thick',60,250,70,30],['memo2',150,240,56,34],['bag2',280,190,56,40],['table',40,276,280,30]]],
  act(k,f,A){switch(k){
   case 'sms2':f.sms2=1;A.msg('사장님 안내문: "104호 비번은 우리 펜션 오픈 연도를 거꾸로 누르세요~"');break;
   case 'sign2':f.sign2=1;A.msg(X()?'간판: "since MMXVIII". 로마 숫자다.':'간판: "별빛 펜션 · since 2018".');break;
   case 'rooms':A.msg('객실 번호판 101~106. 우리 방은 104호.');break;
   case 'door':if(f.door)return A.msg('104호 짐 정리 끝. 마당으로!');A.pz('door2');break;
   case 'shed':if(!f.door)return A.msg('창고 열쇠는 펜션 안에 있겠지.');if(f.torch)return A.msg('창고. 장작과 캠핑 의자.');f.torch=1;A.give('torch');A.msg('창고에서 토치 발견! 숯도 옆에 있대.');break;
   case 'coal':if(!f.door)return A.msg('숯 보관함이 잠겨 있다.');if(f.coal)return A.msg('숯은 그릴로 옮겼다.');f.coal=1;A.give('coal');A.msg('참숯 한 봉지를 꺼냈다.');break;
   case 'guide':f.guide=1;A.msg('안내판: "① 숯을 피라미드로 쌓는다 ② 착화제를 끼운다 …" 아래는 찢겨 있다.');break;
   case 'memo2':f.memo2=1;A.msg('사장님 쪽지: "…불은 토치로, 부채질은 그다음! 하얀 재가 앉으면 고기 올리기."');break;
   case 'grill':if(f.meat)return A.msg('지글지글. 목살이 완벽하게 익었다.');if(f.lit){if(!A.has('meat'))return A.msg('불은 준비됐다. 고기는 아이스박스에!');return A.pz('grill')}if(!A.has('coal')||!A.has('torch'))return A.msg('그릴이 비어 있다. 숯과 토치가 필요하다.');A.pz('fire');break;
   case 'thick':f.thick=1;A.msg(X()?'영수증: "목살 20mm". 뒷면 "1cm당 한 면 3분, 한 번만 뒤집고, 1분 레스팅".':'영수증: "목살 2cm". 뒷면 "1cm당 앞뒤 각 3분".');break;
   case 'bag2':if(A.has('card')||f.card2)return A.msg('현성 씨 가방. 여벌 니트가 들어 있다.');f.card2=1;A.give('card');A.msg('가방 옆주머니에서 현성 씨 사원증이 툭.');break;
   case 'ice2b':if(f.ice2)return A.msg('아이스박스. 얼음만 남았다.');A.pz('ice2');break;
   case 'table':if(f.soju)return A.msg('평상 위에 초록 병 소주와 잔 두 개.');if(!A.has('soju'))return A.msg('평상. 앉을 준비 완료. 마실 게 없네?');if(!f.meat)return A.msg('고기가 먼저다!');A.take('soju');f.soju=1;A.msg('초록 병 소주와 잔 두 개를 올렸다.');break}},
  pz:{door2:{type:'pad',title:'104호 현관 도어락',desc:'네 자리를 누르세요.',ans:[8,1,0,2],bad:'"삐빅." 다시!',ok(f,A){f.door=1;A.msg('띠리릭! 104호 오픈. 짐을 내려놓고 마당으로.')}},
   fire:{type:'seq',title:'숯불 붙이기',desc:'순서대로 누르세요.',opts:['부채질','숯 피라미드 쌓기','고기 올리기','토치로 불 붙이기','착화제 끼우기'],ans:[1,4,3,0,2],bad:'연기만 폴폴… 순서가 틀렸다.',ok(f,A){f.lit=1;A.take('coal');A.take('torch');A.msg('타닥타닥. 숯이 하얗게 달아올랐다!')}},
   grill:{type:'pad',title:'고기 타이머',desc:'총 몇 분 구울까요?',get ans(){return X()?[1,3]:[1,2]},bad:'"…덜 익었는데요?" 현성 씨가 웃는다. 다시!',ok(f,A){f.meat=1;A.take('meat');A.msg('지글지글. 겉은 바삭, 속은 촉촉!')}},
   ice2:{type:'wheel',chars:'0123456789',title:'아이스박스 다이얼',desc:'현성 씨가 채워 둔 네 자리 자물쇠. "내 생일이에요~"',ans:['1','1','0','7'],bad:'철컥. 안 열린다.',ok(f,A){f.ice2=1;A.give('meat');A.give('soju');A.msg('딸깍! 목살과 초록 병 소주 한 병!')}}},
  win:f=>f.soju,
  goal:(f,A)=>`104호 ${f.door?'✓':''} · 숯불 ${f.lit?'✓':''} · 고기 ${f.meat?'✓':''} · 건배 ${f.soju?'✓':''}`,
  hint:(f,A)=>!f.door?(X()?'MMXVIII = 2018 → 거꾸로 8102.':'간판 2018 → 거꾸로 8102.'):!f.lit?'안내판 + 사장님 쪽지: 피라미드 → 착화제 → 토치 → 부채질 → 고기.':!f.ice2?'평상 탭의 현성 씨 가방에서 사원증을 찾으세요. 생일 11월 7일 → 1107.':!f.meat?(X()?'2cm × 3분 × 2면 + 레스팅 1분 = 13분.':'2cm × 3분 × 앞뒤 2면 = 12분.'):'평상 탭에 초록 병 소주를 올리세요.'},
 3:{name:'불꽃놀이',tabs:['마당','창고','개울가'],sky:'night',fl:'#3a4030',mt:1,sec:[2,300,120],
  intro:['밤 8시. 사장님 문자: "창고에 손 폭죽 맡겨 놨어요. 마당에서만! 안전 수칙 꼭 지키기~"','현성 씨가 벌써 신났다.'],
  end:['20:40, 하늘에 핀 꽃','빨강, 노랑, 초록, 파랑. 작은 불꽃이 차례로 하늘을 수놓았다. 현성 씨가 "소원 빌어요!" 했다. 다 쓴 폭죽은 양동이 물속에 쏙.'],
  views:[
   f=>`<rect x="-300" y="330" width="960" height="54" fill="#4a5040"/>${who(224,344,.8,1)}${who(248,344,.86)}<path d="M300 330v-80" stroke="#888" stroke-width="3"/><path d="M300 250l-34 8 34 10Z" fill="#ff6a5a"/>${T(300,346,8,'풍향 깃발','#ddd')}${f.show?[['#ff5a6a',80,140],['#ffd25a',150,110],['#5ad86a',210,140],['#5ab0ff',270,110]].map(([c,x,y])=>`<g transform="translate(${x} ${y})">${[...Array(10)].map((_,i)=>`<path d="M0 0l${Math.cos(i*.628)*26} ${Math.sin(i*.628)*26}" stroke="${c}" stroke-width="2.4"/>`).join('')}</g>`).join(''):''}
    <rect x="40" y="290" width="90" height="40" rx="4" fill="#fff"/>${T(85,308,8,'사장님 안전 수칙','#c83a3a')}${T(85,322,8,'(카드)','#5a4a3a')}<rect x="160" y="300" width="50" height="30" rx="4" fill="${f.bk?'#5ab0ff':'#777'}"/>${T(185,320,8,f.bk?'물 가득':'빈 자리','#fff')}`,
   f=>`<rect x="40" y="160" width="280" height="210" fill="#5a5048"/><rect x="60" y="220" width="100" height="70" rx="4" fill="#c84a3a"/>${T(110,256,10,f.box?'폭죽 상자 (열림)':'폭죽 상자 🔒','#fff')}<rect x="200" y="200" width="90" height="50" rx="4" fill="#fff"/>${T(245,220,8,'사장님 메모','#5a4a3a')}${T(245,236,8,'(상자 위)','#5a4a3a')}
    <rect x="200" y="280" width="90" height="60" rx="4" fill="#ddd"/>${T(245,306,8,'원소 반응표','#333')}${T(245,322,8,'(과학 포스터)','#333')}<rect x="60" y="310" width="100" height="40" rx="4" fill="#8a8a8a"/>${T(110,334,8,'폭죽 라벨','#fff')}<rect x="60" y="170" width="120" height="34" rx="4" fill="#3a3028"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${72+i*19}" cy="184" r="4" fill="#d8b040"/>`).join('')}${T(120,200,7,'객실 열쇠걸이','#ddd')}`,
   f=>`<path d="M-20 340q120-30 400 0V370H-20Z" fill="#2a4a6a"/><rect x="80" y="260" width="30" height="80" fill="#888"/><circle cx="95" cy="258" r="8" fill="#aaa"/>${T(95,356,8,'수도꼭지','#ddd')}${f.bucket?'':`<path d="M200 300h40l-4 34h-32Z" fill="#9ab4c8"/>${T(220,350,8,'빈 양동이','#ddd')}`}`],
  hot:[f=>[['wind',270,240,70,100],['rule',40,290,90,40],['spot',160,300,50,30],['launch',60,100,240,120]],
       f=>[['box3',60,220,100,70],['note3',200,200,90,50],['manual3',200,280,90,60],['labels',60,310,100,40],['keys3',60,170,120,34]],
       f=>[['tapw',70,250,50,100],['bucket3',196,296,50,44]]],
  act(k,f,A){switch(k){
   case 'rule':f.rule=1;A.msg('수칙 카드: "물 준비 · 바람 확인 · 한 명씩 · 다 쓴 건 물에!" 뒷면은 비었다.');break;
   case 'wind':f.wind=1;A.msg('깃발이 개울 쪽으로 펄럭인다. 바람은 펜션 → 개울 방향.');break;
   case 'note3':f.note3=1;A.msg(X()?'메모: "상자 비번 = 객실 수 × 그릴 수 × 2 (세 자리)". 그릴은 4대.':'메모: "상자 비번 = 객실 수 × 그릴 수 (세 자리)". 그릴은 4대.');break;
   case 'manual3':f.manual3=1;A.msg('원소 반응표: 스트론튬=빨강, 나트륨=노랑, 바륨=초록, 구리=파랑.');break;
   case 'keys3':f.keys3=1;A.msg('객실 열쇠걸이: 101호부터 106호까지 열쇠 여섯 개.');break;
   case 'labels':f.labels=1;A.msg(X()?'폭죽 라벨: Ba · Cu · Sr · Na. 색 대신 원소만 적혀 있다.':'폭죽 라벨: 초록 · 파랑 · 빨강 · 노랑.');break;
   case 'box3':if(f.box)return A.msg('폭죽 상자는 비었다.');A.pz('box3');break;
   case 'bucket3':if(f.bucket)return A.msg('양동이는 이미 챙겼다.');f.bucket=1;A.msg('빈 양동이 확보. 물을 채우자.');break;
   case 'tapw':if(!f.bucket)return A.msg('수도꼭지. 물 담을 게 필요하다.');if(A.has('bucket')||f.bk)return A.msg('물은 충분하다.');A.give('bucket');A.msg('콸콸. 양동이에 물이 가득!');break;
   case 'spot':if(f.bk)return A.msg('물 양동이 준비 완료.');if(!A.has('bucket'))return A.msg('여기에 물 양동이를 둬야 한다.');A.take('bucket');f.bk=1;A.msg('물 양동이를 내려놨다.');break;
   case 'launch':if(f.show)return A.msg('하늘에 불꽃 잔상이 남았다.');if(!A.has('fire'))return A.msg('밤하늘. 폭죽은 창고에 있다.');if(!f.bk)return A.msg('잠깐, 물 양동이부터 준비하자!');if(!f.safe)return A.pz('safe3');A.pz('fw');break}},
  pz:{box3:{type:'pad',title:'폭죽 상자 번호키',desc:'세 자리를 누르세요.',get ans(){return X()?[0,4,8]:[0,2,4]},bad:'"삐빅." 객실이 몇 개였더라?',ok(f,A){f.box=1;A.give('fire');A.msg('딸깍! 손 폭죽 네 개.')}},
   safe3:{type:'set',g2:1,title:'불꽃놀이 안전 수칙',desc:'지켜야 할 것을 모두 고르세요.',opts:['물 양동이를 옆에 둔다','바람을 등지고 불 붙인다','불붙은 폭죽을 사람 쪽으로','다 쓴 폭죽은 물에 담근다','한 사람씩 천천히','안 터진 폭죽을 들여다본다','나무 아래에서 터뜨린다','여러 개를 한꺼번에'],ans:[0,1,3,4],bad:'구현성: "어… 그건 위험하지 않아요?"',ok(f,A){f.safe=1;A.msg('안전 점검 끝! 이제 불을 붙이자.')}},
   fw:{type:'seq',title:'불꽃 순서',desc:'현성 씨: "무지개 순서로 쏴요!" 차례로 누르세요.',get opts(){return X()?['Ba 폭죽','Cu 폭죽','Sr 폭죽','Na 폭죽']:['초록 폭죽','파랑 폭죽','빨강 폭죽','노랑 폭죽']},ans:[2,3,0,1],bad:'"무지개가 아닌데요?" 다시!',ok(f,A){f.show=1;A.take('fire');A.msg('펑, 펑, 펑, 펑! 하늘에 무지개가 피었다.')}}},
  win:f=>f.show,
  goal:(f,A)=>`폭죽 ${f.box?'✓':''} · 물 양동이 ${f.bk?'✓':''} · 안전 ${f.safe?'✓':''} · 불꽃 ${f.show?'✓':''}`,
  hint:(f,A)=>!f.box?(X()?'객실 6개 × 그릴 4대 × 2 = 48 → 048.':'객실 6개(101~106) × 그릴 4대 = 24 → 024.'):!f.bk?'개울가 탭: 빈 양동이 → 수도꼭지 → 마당의 빈 자리.':!f.safe?'물 옆에, 바람 등지고, 다 쓴 건 물에, 한 사람씩.':(X()?'반응표로 바꾸면 Sr 빨강 → Na 노랑 → Ba 초록 → Cu 파랑.':'빨강 → 노랑 → 초록 → 파랑.')},
 4:{name:'별 보기',tabs:['펜션 앞','평상','하늘'],sky:'night',fl:'#2a3028',mt:1,sec:[0,40,130],
  intro:['밤 10시. 펜션 앞에 나오니 하늘에 별이 쏟아질 것 같다. 그런데 마당 조명이 너무 밝다.','조명을 끄고, 가을 별자리를 찾아보자!'],
  end:['22:40, 안드로메다','쌍안경 속에 뿌연 솜사탕 같은 빛. "250만 년 전에 출발한 빛이래요." 현성 씨가 속삭였다. 그 빛이 지금 우리 눈에 도착했다.'],
  views:[
   f=>`<rect x="70" y="200" width="220" height="170" fill="#2a2420"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${90+i*36}" cy="190" r="9" fill="${f.sw?(i===2?'#ffd25a':'#333'):'#ffe8a0'}"/>`).join('')}${f.sw?'':'<rect x="-300" y="-500" width="960" height="884" fill="#ffe8a0" opacity=".12"/>'}
    <rect x="300" y="260" width="44" height="70" rx="4" fill="#bbb"/>${T(322,296,8,'스위치함','#333')}<rect x="250" y="340" width="50" height="26" rx="3" fill="#fff59a"/>${T(275,357,7,'스티커','#5a4a3a')}`,
   f=>`<rect x="40" y="290" width="280" height="22" fill="#7a5030"/><rect x="70" y="262" width="60" height="28" rx="4" fill="#3a5a8a"/>${T(100,280,8,'별자리 책','#fff')}<rect x="200" y="262" width="60" height="28" rx="4" fill="#2a2a2a"/>${T(230,280,8,'쌍안경 케이스','#fff')}`,
   f=>`<rect x="-300" y="-500" width="960" height="900" fill="#080c20"/>${STARF(150,5).replace(/cy="(-?[\d.]+)"/g,(m,y)=>`cy="${(+y+60)*1.7-40}"`)}<path d="M-300 372L-40 330 90 352 220 326 420 356 660 330V400H-300Z" fill="#04060f"/>${SKY4.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${SQ.includes(i+1)?4.2:AND.includes(i+1)?3.2:2.4}" fill="#fff"/>${T(x+9,y-6,8,i+1,'#8ab4ff','start')}`).join('')}${f.sq?`<path d="M${SKY4[4].join(' ')}L${SKY4[5].join(' ')}L${SKY4[6].join(' ')}L${SKY4[7].join(' ')}Z" stroke="#8ab4ff" stroke-width="1.4" fill="none" opacity=".8"/>`:''}`],
  hot:[f=>[['swbox',300,260,44,70],['sticker4',250,340,50,26],['lamp',80,176,210,30]],
       f=>[['book4',70,262,60,28],['case4',200,262,60,28]],
       f=>[['sky',10,96,340,186]]],
  act(k,f,A){switch(k){
   case 'sticker4':f.sticker4=1;A.msg('스티커: "③번은 비상등 · 꼭 켜 두세요". 나머지는 정원등.');break;
   case 'lamp':A.msg(f.sw?'비상등 하나만 남았다. 별이 훨씬 또렷하다.':'마당 조명 6개가 눈부시다. 별이 잘 안 보인다.');break;
   case 'swbox':if(f.sw)return A.msg('스위치함. 비상등만 켜져 있다.');A.pz('sw4');break;
   case 'book4':f.book4=1;A.msg(X()?'책: "페가수스 사각형은 가장 밝은 별 넷. 왼쪽 위 꼭짓점에서 왼쪽으로 이어지는 두 별이 안드로메다."':'책: "가을 하늘의 표지판, 페가수스 사각형. 가장 밝은 별 4개가 큰 네모를 그려요."');break;
   case 'case4':f.case4=1;A.msg('케이스 메모: "도수 링은 왼쪽 -2, 오른쪽 -3 · 별 볼 땐 초점 무한대(∞)".');break;
   case 'sky':if(!f.sw)return A.msg('조명 때문에 희미한 별만 보인다. 조명부터 끄자.');if(!f.sq)return A.pz('sq');if(!f.bino){if(!A.has('bino')){f.bino0=1;A.give('bino');return A.msg('구현성: "이거 써 봐요. 사각형 옆에 뭐가 있어요!"')}return A.pz('bino')}A.msg('안드로메다가 희미하게 빛난다.');break}},
  pz:{sw4:{type:'set',g2:1,title:'마당 조명 스위치',desc:'끌 스위치를 모두 고르세요.',opts:['①','②','③','④','⑤','⑥'],ans:[0,1,3,4,5],bad:'"어? 비상등은 켜 둬야죠!" 다시.',ok(f,A){f.sw=1;A.msg('탁, 탁, 탁. 어둠이 내려앉자 별이 쏟아졌다!')}},
   sq:{type:'set',g2:1,get title(){return X()?'페가수스 사각형 + 안드로메다':'페가수스 사각형'},get desc(){return X()?'사각형 별 4개와 안드로메다 두 별을 모두 고르세요.':'사각형을 이루는 별 4개를 고르세요.'},opts:SKY4.map((_,i)=>`${i+1}번 별`),get ans(){return X()?[0,1,4,5,6,7]:[4,5,6,7]},bad:'이건 네모가 아닌데… 밝은 별을 다시 보자.',ok(f,A){f.sq=1;A.msg('찾았다! 커다란 네모. 가을 하늘의 표지판.')}},
   bino:{type:'cyc',title:'쌍안경 맞추기',desc:'양쪽 도수와 초점을 맞추세요.',opts:['-3','-2','-1','0','+1','∞'],lab:['왼쪽 눈','오른쪽 눈','초점'],ans:[1,0,5],bad:'뿌옇다. 도수가 안 맞는다.',ok(f,A){f.bino=1;A.take('bino');A.msg('쌍안경 속에 솜사탕 같은 빛… 안드로메다다!')}}},
  win:f=>f.bino,
  goal:(f,A)=>`조명 ${f.sw?'✓':''} · 사각형 ${f.sq?'✓':''} · 쌍안경 ${f.bino?'✓':''}`,
  hint:(f,A)=>!f.sw?'펜션 앞 스티커: ③번만 남기고 ①②④⑤⑥을 끄세요.':!f.sq?(X()?'가장 큰 별 5·6·7·8번이 네모, 5번에서 왼쪽으로 이어지는 1·2번이 안드로메다.':'하늘 탭: 가장 큰 별 5·6·7·8번.'):!A.has('bino')&&!f.bino?'하늘 탭을 다시 눌러 쌍안경을 받으세요.':'케이스 메모: 왼쪽 -2, 오른쪽 -3, 초점 ∞.'},
 5:{name:'별빛 길',tabs:['펜션 앞','마을길','길 끝'],sky:'night',fl:'#26262a',mt:1,sec:[1,330,110],
  intro:['밤 11시 반. 사장님 문자: "펜션 앞 마을길 끝은 막다른 길이라 밤엔 차가 안 와요. 거기가 별 명당!"','가을밤은 춥다. 담요부터 챙기자.'],
  end:['자정, 별빛 길','담요 위에 나란히 누웠다. 핫팩이 따뜻하다. 하늘 한가득 별. 그때 커다란 별똥별 하나가 길게 떨어졌다.'],
  views:[
   f=>`${car(120,340,.9)}<rect x="230" y="220" width="110" height="150" fill="#2a2420"/><rect x="250" y="250" width="40" height="40" fill="#ffd890" opacity=".8"/>${T(285,214,9,'별빛 펜션','#ffe8a0')}<rect x="250" y="320" width="50" height="30" rx="4" fill="#ddd"/>${T(275,340,8,'손전등','#333')}`,
   f=>`<path d="M120 370L170 200h20L240 370Z" fill="#3a3a40"/><path d="M180 210v160" stroke="#e8e0a0" stroke-width="2" stroke-dasharray="8 8"/><rect x="40" y="250" width="60" height="50" rx="4" fill="#ddd"/>${T(70,272,8,'표지판','#c83a3a')}${T(70,288,7,'(어두워서 흐림)','#555')}`,
   f=>`<path d="M60 370L160 240h40L300 370Z" fill="#3a3a40"/>${[0,1,2].map(i=>`<rect x="${150+i*24}" y="236" width="8" height="30" fill="${f.chk3?'#ff6a5a':'#777'}"/>`).join('')}${T(180,226,8,'차단봉','#ddd')}${f.lay?`<rect x="126" y="272" width="108" height="98" rx="6" fill="#c87a5a"/><path d="M126 296h108M126 344h108M152 272v98M208 272v98" stroke="#f0d0a0" stroke-width="2" opacity=".7"/>${lying(162,302,1)}${lying(198,302)}`:''}
    <rect x="290" y="290" width="56" height="30" rx="4" fill="#fff59a"/>${T(318,309,8,'현성 씨 메모','#5a4a3a')}`],
  hot:[f=>[['trunk5',40,270,160,80],['flash',250,320,50,30],['house',230,220,110,100]],
       f=>[['sign5',40,250,60,50],['road',120,200,120,170]],
       f=>[['bar5',140,226,90,40],['lie',110,270,150,100],['hs5',290,290,56,30],['sky5',20,96,320,120]]],
  act(k,f,A){switch(k){
   case 'trunk5':if(!A.has('key'))return A.msg('트렁크가 잠겨 있다.');if(f.blan)return A.msg('트렁크. 아이스박스만 남았다.');f.blan=1;A.give('blanket');A.give('pack');A.msg('트렁크에서 담요와 핫팩 두 개!');break;
   case 'flash':if(f.light)return A.msg('손전등은 챙겼다.');f.light=1;A.give('light');A.msg('사장님이 두고 간 손전등. 딸깍, 밝다!');break;
   case 'house':A.msg('구현성: "핫초코 타 왔어요. 추우니까 천천히 가요."');break;
   case 'sign5':if(!A.has('light'))return A.msg('너무 어두워서 표지판 글씨가 안 보인다.');f.chk1=1;A.msg('손전등을 비추니: "막다른 길 · 차량 진입 금지". 확인!');break;
   case 'road':if(!A.has('light'))return A.msg('깜깜한 마을길. 불빛이 필요하다.');f.chk2=1;A.msg('손전등으로 길을 쭉 비췄다. 차도, 돌부리도 없다.');break;
   case 'bar5':if(!A.has('light'))return A.msg('뭔가 서 있는데 안 보인다.');f.chk3=1;A.msg('빨간 차단봉 세 개가 길을 막고 있다. 차는 못 들어온다.');break;
   case 'hs5':f.hs5=1;A.msg(X()?'현성 씨 메모: "①북 ②동 ③남 ④서 쪽으로 떨어짐! 우리, 머리를 북쪽에 두고 누웠어요."':'현성 씨 메모: "별똥별 ①은 위로, ②는 오른쪽, ③은 아래, ④는 왼쪽으로 떨어졌어요!"');break;
   case 'sky5':if(!f.lay)return A.msg('서서 보니 목이 아프다. 누워서 보고 싶다.');if(f.fall)return A.msg('별똥별 소원 네 개, 다 빌었다.');A.pz('fall');break;
   case 'lie':if(f.lay)return A.msg('담요 위. 따뜻하다.');if(!(f.chk1&&f.chk2&&f.chk3))return A.msg('눕기 전에 안전 확인! 표지판, 길, 차단봉을 비춰 보자.');if(!A.has('blanket')||!A.has('pack'))return A.msg('바닥이 차갑다. 담요와 핫팩이 필요하다.');A.take('blanket');A.take('pack');f.lay=1;A.msg('담요를 깔고 나란히 누웠다. 핫팩이 따끈하다.');break}},
  pz:{fall:{type:'dir',title:'별똥별 소원',get desc(){return X()?'누운 채로 본 하늘이에요. 화면에서 떨어진 방향대로 누르세요.':'별똥별이 떨어진 방향을 순서대로 누르세요.'},get ans(){return X()?['U','L','D','R']:['U','R','D','L']},bad:'"어… 그쪽 아니었는데?" 현성 씨가 웃는다.',ok(f,A){f.fall=1;f.done5=1;A.msg('소원 네 개, 다 빌었다!')}}},
  win:f=>f.fall,
  goal:(f,A)=>`담요·핫팩 ${f.blan?'✓':''} · 안전 확인 ${f.chk1&&f.chk2&&f.chk3?'✓':''} · 눕기 ${f.lay?'✓':''} · 별똥별 ${f.fall?'✓':''}`,
  hint:(f,A)=>!f.blan?'펜션 앞 탭: 차 트렁크(차 키 있음).':!f.light?'펜션 앞의 손전등을 챙기세요.':!(f.chk1&&f.chk2&&f.chk3)?'표지판, 마을길, 길 끝 차단봉을 모두 비춰 보세요.':!f.lay?'길 끝 탭에서 눕기.':(X()?'머리를 북쪽에 두고 누우면 위=북, 아래=남, 그리고 왼쪽=동, 오른쪽=서. → 위, 왼쪽, 아래, 오른쪽.':'현성 씨 메모: 위 → 오른쪽 → 아래 → 왼쪽.')}
 },
 choiceTitle:'자정, 별빛 길',
 get choiceText(){const S=window.RM.yw&&window.RM.yw.S,l=S?CLOUD(S):{left:1};return l.left<=0?'그런데… 어느새 구름이 하늘을 덮었다. 별이 하나둘 숨는다. 현성 씨가 내 쪽으로 고개를 돌렸다.':'별똥별의 꼬리가 사라지자, 현성 씨가 조용히 내 쪽으로 고개를 돌렸다. "소연 씨."'},
 choices:(S,all)=>CLOUD(S).left<=0?[{e:'K',label:'구름 너머를 함께 바라본다'}]:[{e:'A',label:'"오늘, 정말 행복했어요." 먼저 말한다'},{e:'B',label:'말없이 그의 손을 꼭 잡는다',lt:1}].concat(all?[{e:'C',label:'오늘 빈 별똥별 소원 다섯 개를 털어놓는다'}]:[]),
 resolve:(k,S)=>CLOUD(S).left<=0?'K':k,
 ends:{A:['쏟아지는 별','"저도요." 현성 씨가 웃었다. "다음엔 겨울에 와요. 오리온자리 보러." 다음 계절의 약속이 생겼다. 다음 날 아침, 펜션 사장님이 끓여 준 라면을 먹고 체크아웃했다. 돌아오는 길엔 현성 씨가 운전대를 잡았다.'],
  B:['손끝의 온기','말 대신 손을 잡았다. 현성 씨의 손가락이 천천히 내 손을 감쌌다. 우리는 별이 질 때까지 아무 말도 하지 않았다. 다음 날 아침, 돌아오는 차 안에서 그가 플레이리스트 제목을 바꿨다. "영월, 그 밤".'],
  C:['다섯 개의 소원','"출발할 때 하나, 바비큐 때 하나, 불꽃놀이 때 하나, 안드로메다 볼 때 하나, 그리고 방금." 내 소원을 다 들은 현성 씨가 얼굴이 빨개졌다. "…그 소원들, 제가 다 들어 드려도 돼요?" 그날 밤, 별이 하나 더 떨어졌다.',1],
  K:['구름 뒤의 별','구름이 하늘을 덮었다. "별이 숨었네요." 아쉬워하는 내게 현성 씨가 말했다. "괜찮아요. 구름 뒤에도 그대로 있으니까요. 다음에 또 보러 와요." 다음 날 아침, 하늘은 거짓말처럼 맑았다. (실수와 힌트를 줄이면 별을 끝까지 볼 수 있어요)']},
 hiddenHint:'구름 뒤의 별은 실수와 힌트를 너무 많이 쓰면 나와요. 숨은 엔딩은 장마다 숨은 별똥별 다섯 개를 모두 찾으면 열려요.'
});
window.S2T=(window.S2T||[]).concat([{no:2,id:'yw',key:'yw-v1',name:'영월, 별이 쏟아지는 밤',genre:'감성·로맨스',gname:'감성·로맨스 · 여행',lv:3,fear:1,act:'퍼즐형',mode:'스토리 중심',couple:1,chs:5,ends:4,secn:'별똥별',time:'약 45~60분',ac:'#8ab4ff',art:COVER,
 desc:'10월의 토요일, 현성 씨와 영월로 1박 2일. 짐 싣고 달려가 고기 굽고, 불꽃놀이 하고, 펜션 앞에서 별을 본다. 구름이 몰려오기 전에!',feat:'짐 테트리스 · 주유 계산 · 숯불 순서 · 불꽃 반응 · 가을 별자리 · 쌍안경 · 누워서 보는 하늘',rec:'여행과 별을 좋아하는 분, 둘이 같이 하는 커플',open:()=>()=>window.RM.yw&&window.RM.yw.open()}]);
}
