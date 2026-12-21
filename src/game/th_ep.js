{
const X=()=>window.DIFF&&window.DIFF.ep===3;
/* ================= 에필로그: 열쇠 수집가의 방 ================= */
const T=(x,y,s,t,c='#f6e2a6',a='middle',w=400)=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}" fill="${c}" font-family="Song Myung,Gowun Batang,serif" font-weight="${w}">${t}</text>`;
const key=(x,y,s=1,r=0,c='#c9a45a')=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><circle cy="-14" r="10" fill="none" stroke="${c}" stroke-width="5"/><path d="M0-4v34m0-10h8m-8 8h6" stroke="${c}" stroke-width="5" stroke-linecap="round" fill="none"/></g>`;
const room=(w,fl)=>`<rect x="-300" y="-500" width="960" height="884" fill="${w}"/>${[...Array(26)].map((_,i)=>key(-260+(i*83)%900,-60+(i*57)%160,.55,(i*47)%60-30,'#c9a45a33')).join('')}<rect x="-300" y="370" width="960" height="14" fill="#3a2a18"/><rect x="-300" y="384" width="960" height="600" fill="${fl}"/>${[-200,-100,0,100,200,300,400,500].map(x=>`<line x1="${x}" x2="${x+(x-180)*.5}" y1="384" y2="700" stroke="#00000030" stroke-width="3"/>`).join('')}`;
const FR=window.ACH?ACH.FR:{mu:['🦉','열'],mo:['🐱','쇠'],lh:['🗼','는'],sc:['🕊️','늘'],p3:['📱','네'],ob:['🛰️','안'],cb:['❄️','에']};
const NM={mu:'한밤의 박물관',mo:'월요일 8시 41분',lh:'등대지기의 방',sc:'자정의 분교',p3:'302호의 휴대폰',ob:'궤도 정거장',cb:'눈 덮인 산장'};
const RN={mu:'Ⅰ',mo:'Ⅱ',lh:'Ⅲ',sc:'Ⅳ',p3:'Ⅴ',ob:'Ⅵ',cb:'Ⅶ'};
const V0=['cb','lh','mo','ob'],V1=['mu','sc','p3'];
const RX={mu:'7−6',mo:'√4',lh:'0!+2',sc:'2²',p3:'15÷3',ob:'3!',cb:'2³−1'};
const SYL=['네','는','열','안','에','늘','쇠'];/* 보기 순서 (섞임) */
const caseSvg=(t,x,y,f)=>`<g transform="translate(${x} ${y})"><rect x="-34" y="-50" width="68" height="100" rx="6" fill="#f6e2a60e" stroke="#c9a45a" stroke-width="3"/><rect x="-40" y="50" width="80" height="16" rx="3" fill="#5a3e22"/>${T(0,64,13,X()?RX[t]:RN[t],'#f6e2a6','middle',700)}<text x="0" y="-8" text-anchor="middle" font-size="30">${FR[t][0]}</text>${f['c_'+t]?T(0,32,22,FR[t][1],'#fff4c8'):`<circle cx="0" cy="26" r="7" fill="#f1d48a" opacity=".5"/>`}</g>`;
const ICON={mkey:`<svg viewBox="0 0 40 40">${key(20,16,.9,0,'#f1d48a')}</svg>`};
const ITEM={mkey:['마스터키','일곱 조각을 합쳐 만든 열쇠. 손잡이에 "너의 것"이라고 새겨져 있다.']};
const ART=`<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#1e170e"/>${key(60,58,2.1,0,'#f1d48a')}</svg>`;
const DOOR=`<rect width="300" height="300" fill="#1e170e"/>${[...Array(9)].map((_,i)=>key(40+(i%3)*110,50+(i/3|0)*100,.9,(i*41)%50-25,'#c9a45a66')).join('')}<path d="M90 280V110q60-70 120 0v170Z" fill="#3a2a18" stroke="#f1d48a" stroke-width="6"/><circle cx="150" cy="170" r="30" fill="#f1d48a22"/>${key(150,170,1.6,0,'#f6e2a6')}<text x="150" y="262" text-anchor="middle" font-size="22" fill="#f6e2a6" font-family="Song Myung,serif">너의 것</text>`;
window.ROOM({id:'ep',key:'ep-v1',name:'열쇠 수집가의 방',font:'"Song Myung","Gowun Batang",serif',fw:400,
 c:{m:'#f1d48a',m2:'#fff1c4',bg1:'#231b10',bg2:'#0e0a05',ink:'#f6efe0',on:'#2a1a06'},
 base:ch=>room(ch.w,ch.fl),art:ART,icon:ICON,item:ITEM,
 secret:{name:'여덟 번째 열쇠',svg:(x,y)=>`<g>${key(x,y+4,.9,20,'#fff4c8')}<circle cx="${x}" cy="${y}" r="16" fill="#fff4c8" opacity=".12"/></g>`,found:()=>'벽 틈에 걸린 여덟 번째 열쇠. 다른 열쇠들과 달리 아직 아무 이름도 새겨져 있지 않다.'},
 howto:['진열장마다 탭해서 <b>기억 조각</b>을 꺼내 보세요','조각에 새겨진 <b>숫자 순서</b>가 중요해요','숨은 <b>여덟 번째 열쇠</b>가 있어요'],
 ch:{
 1:{name:'열쇠 수집가의 방',tabs:['진열장 Ⅰ','진열장 Ⅱ','책상','출구'],w:'#2a2014',fl:'#1a120a',sec:[3,312,140],
  intro:['일곱 개의 문을 지나 마지막 문을 열자, 벽 가득 열쇠가 걸린 방이 나왔다. 진열장 일곱 칸엔 당신이 지나온 곳의 흔적이 하나씩 놓여 있다. 책상 위에 「류소연 님께」라고 적힌 편지 한 장.','진열장을 하나씩 열어 보자.'],
  end:['',''],
  views:[
   f=>V0.map((t,i)=>caseSvg(t,52+i*85,250,f)).join('')+T(180,140,14,'─ 진열장 Ⅰ ─','#c9a45a'),
   f=>V1.map((t,i)=>caseSvg(t,90+i*90,250,f)).join('')+T(180,140,14,'─ 진열장 Ⅱ ─','#c9a45a'),
   f=>`<rect x="30" y="250" width="300" height="16" fill="#5a3e22"/><path d="M46 266v110M314 266v110" stroke="#3a2a18" stroke-width="12"/><rect x="200" y="200" width="100" height="50" rx="4" fill="#3a2a18" stroke="#c9a45a" stroke-width="3"/>${T(250,230,12,f.word?'열림':'🔒 일곱 칸 자물쇠','#f6e2a6')}
    <rect x="60" y="214" width="96" height="36" fill="#f4ecd8" transform="rotate(-4 108 232)"/>${T(108,237,12,'편지','#3a2a18')}<path d="M120 196q10-20 26-10" stroke="#c9a45a" stroke-width="3" fill="none"/><circle cx="118" cy="198" r="5" fill="#c9a45a"/>
    ${f.word&&!f.pic?`<rect x="210" y="256" width="80" height="20" fill="#f1d48a55"/>${T(250,270,10,'서랍 속 그림 조각','#f6e2a6')}`:''}`,
   f=>`<rect x="110" y="112" width="140" height="272" rx="70" fill="#00000055"/><path d="M118 384V190q62-80 124 0v194Z" fill="${f.out?'#fff4c8':'#3a2a18'}" stroke="#c9a45a" stroke-width="5"/>${f.out?'':`<circle cx="180" cy="270" r="14" fill="#1a120a" stroke="#f1d48a" stroke-width="3"/><path d="M180 276v18" stroke="#1a120a" stroke-width="7"/>`}${T(180,170,12,'출구','#f6e2a6')}`
  ],
  over:()=>`<radialGradient id="epl"><stop offset="0" stop-color="#f1d48a" stop-opacity=".18"/><stop offset="1" stop-color="#f1d48a" stop-opacity="0"/></radialGradient><circle cx="180" cy="200" r="260" fill="url(#epl)"/>`,
  hot:[f=>V0.map((t,i)=>['c_'+t,18+i*85,196,68,124]),f=>V1.map((t,i)=>['c_'+t,56+i*90,196,68,124]),f=>[['letter',56,196,110,60],['lock',200,196,100,58],['drawer',200,252,100,40]],f=>[['door',118,160,124,224]]],
  act(k,f,A){if(k.startsWith('c_')){const t=k.slice(2);f[k]=1;A.msg(`진열장 ${X()?RX[t]:RN[t]} — ${FR[t][0]} 「${FR[t][1]}」. ${NM[t]}에서 가져온 조각이다.`);return}
   switch(k){
   case 'letter':A.card(`<h3>수집가의 편지</h3><div class="rnote">일곱 개의 문을 모두 지나온 사람에게.<br><br>나는 평생 열쇠를 모았지만, 정작 내 문은 열지 못했다네. 진열장의 조각들을 <b>번호 순서대로</b> 읽어 보게. 그게 마지막 자물쇠의 답이야.<br><br>— 수집가</div><div class="row"><button class="btn lt" data-close>닫기</button></div>`);break;
   case 'lock':if(f.word)return A.msg('일곱 칸 자물쇠는 열려 있다. 서랍을 보자.');A.pz('word');break;
   case 'drawer':if(!f.word)return A.msg('서랍이 잠겨 있다. 위의 일곱 칸 자물쇠와 연결돼 있다.');if(f.pic)return A.msg('빈 서랍.');A.pz('pic');break;
   case 'door':if(f.out)return A.msg('문이 열려 있다. 빛이 쏟아진다.');if(!A.has('mkey'))return A.msg('커다란 문. 열쇠 구멍이 이 방의 어떤 열쇠와도 맞지 않는다.');A.take('mkey');f.out=1;A.vib('ok');A.sfx.ok();A.msg('마스터키가 딸깍 맞아 들어갔다. 문 틈으로 아침 햇살이 쏟아진다.');break}},
  pz:{word:{type:'seq',title:'일곱 칸 자물쇠',get desc(){return X()?'진열장 번호판의 값이 작은 것부터 순서대로 조각을 누르세요.':'진열장 번호(Ⅰ→Ⅶ) 순서대로 조각을 누르세요.'},opts:SYL,g2:1,ans:[2,6,1,5,0,3,4],bad:'철컥. 글자 순서가 틀렸다.',ok(f,A){f.word=1;A.msg('일곱 글자가 맞물리자 문장이 완성됐다. "열쇠는 늘 네 안에." 아래 서랍이 덜컥 열렸다.')}},
   pic:{type:'slide',title:'흩어진 그림',desc:'서랍 속 그림이 조각나 있다. 원래대로 맞추세요.',img:()=>DOOR,ok(f,A){f.pic=1;A.give('mkey');A.msg('그림이 완성되자 그림 속 열쇠가 손바닥 위로 툭 떨어졌다. 손잡이에 "너의 것".')}}},
  win:f=>f.out,
  goal:f=>!f.word?'진열장의 조각 순서대로 일곱 칸 자물쇠 열기':!f.pic?'서랍 속 그림 맞추기':'출구 열기',
  hint:f=>!f.word?(X()?'7−6=1, √4=2, 0!+2=3, 2²=4, 15÷3=5, 3!=6, 2³−1=7 → 열 · 쇠 · 는 · 늘 · 네 · 안 · 에.':'진열장 Ⅰ·Ⅱ를 모두 탭하고 번호 순서대로 — 열 · 쇠 · 는 · 늘 · 네 · 안 · 에.'):!f.pic?'책상 탭의 서랍을 탭해 그림을 맞추세요. 빈칸 옆 조각만 움직여요.':'출구 탭의 문을 탭하세요.'}
 },
 choiceTitle:'마지막 문',choiceText:'문 너머로 아침이 보인다. 등 뒤에는 일곱 개의 진열장과 텅 빈 수집가의 의자.',
 choices:(S,all)=>[{e:'A',label:'문을 열고 아침 속으로 나간다'},{e:'B',label:'수집가의 의자에 앉아 본다',lt:1}].concat(all?[{e:'C',label:'여덟 번째 열쇠에 내 이름을 새긴다'}]:[]),
 ends:{A:['일곱 개의 문 너머','문을 나서자 익숙한 내 방이었다. 책상 위엔 휴대폰 하나. 화면에 일곱 개의 방이 나란히 떠 있다. 등대의 불빛, 302호의 새벽, 박물관의 부엉이, 산장의 눈, 분교의 종이학, 정거장의 하나, 그리고 김부장. 모두 무사하다. 오늘 밤은 푹 잘 수 있을 것 같다.'],
  B:['새로운 수집가','의자에 앉자 방이 조용히 숨을 쉬었다. 벽의 열쇠들이 하나씩 반짝인다. 언젠가 또 누군가 길을 잃고 이 방에 오겠지. 그때는 내가 편지를 남겨 둘 차례다. "진열장의 조각들을 번호 순서대로 읽어 보게."'],
  C:['여덟 번째 문','이름을 새기자 여덟 번째 열쇠가 따뜻해졌다. 방 한쪽 벽이 스르르 열리며 아직 아무도 들어가 본 적 없는 문이 나타났다. 문패엔 이렇게 적혀 있다. "다음 이야기는, 네가 만들 차례." — 방탈출 컬렉션을 끝까지 함께해 줘서 고마워요.',1]},
 hiddenHint:'숨은 엔딩은 벽에 걸린 여덟 번째 열쇠를 찾으면 열려요.'
});
}
