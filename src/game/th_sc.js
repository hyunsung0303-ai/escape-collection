{
const X=()=>window.DIFF&&window.DIFF.sc===3;
/* ================= 자정의 분교 (공포·호러) ================= */
const T=(x,y,s,t,c='#e8e4d8',a='middle',f='Song Myung,serif')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}" fill="${c}" font-family="${f}">${t}</text>`;
const wallB=(w,fl)=>`<rect x="-300" y="-500" width="960" height="884" fill="${w}"/><rect x="-300" y="300" width="960" height="84" fill="#00000030"/><path d="M-300 300h960" stroke="#00000055" stroke-width="4"/><rect x="-300" y="384" width="960" height="600" fill="${fl}"/>${[-200,-120,-40,40,120,200,280,360,440,520].map(x=>`<line x1="${x}" x2="${x+(x-180)*.5}" y1="384" y2="700" stroke="#00000035"/>`).join('')}${[[40,60],[300,90],[200,30]].map(([x,y])=>`<path d="M${x} ${y}l14 22-6 18 10 20" stroke="#00000044" stroke-width="2" fill="none"/>`).join('')}`;
const crane=(x,y,s=1,c='#f2a59c')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 4 0-6 14 4 0 0Z" fill="${c}"/><path d="M0-6 4-16 6-14 2-4Z" fill="${c}"/><path d="M-14 4-20-4-12 2Z" fill="${c}"/><path d="M0 0v6" stroke="${c}" stroke-width="1.4"/></g>`;
const FACE=`<svg viewBox="0 0 200 240"><defs><radialGradient id="scf" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#e8e6e0"/><stop offset=".7" stop-color="#a8a8a0"/><stop offset="1" stop-color="#000"/></radialGradient></defs><rect width="200" height="240" fill="#000"/><path d="M40 60q60-70 120 0l10 90q-70 60-140 0Z" fill="#111"/><ellipse cx="100" cy="120" rx="54" ry="74" fill="url(#scf)"/><path d="M46 70q54-60 108 0-30-16-54-14t-54 14Z" fill="#111"/><path d="M46 70q-6 80 4 130M154 70q6 80-4 130" stroke="#111" stroke-width="18"/><ellipse cx="78" cy="112" rx="13" ry="17" fill="#000"/><ellipse cx="122" cy="112" rx="13" ry="17" fill="#000"/><circle cx="80" cy="114" r="2.4" fill="#e0584f"/><circle cx="120" cy="114" r="2.4" fill="#e0584f"/><path d="M84 166q16 12 32 0q-16 26-32 0Z" fill="#000"/><path d="M78 130l-4 40M122 130l4 34" stroke="#00000055" stroke-width="3"/></svg>`;
const ICON={
 fl:`<svg viewBox="0 0 40 40"><path d="M8 18h16v8H8Z" fill="#5a5a60"/><path d="M24 14l8-4v20l-8-4Z" fill="#8a8a90"/><path d="M32 12l6-3M32 20h7M32 28l6 3" stroke="#ffe8a0" stroke-width="2"/><rect x="11" y="20" width="6" height="4" rx="1" fill="#e0584f"/></svg>`,
 tag:`<svg viewBox="0 0 40 40"><rect x="6" y="12" width="28" height="16" rx="3" fill="#f4f0e4"/><rect x="6" y="12" width="28" height="5" fill="#e0584f"/><text x="20" y="26" text-anchor="middle" font-size="7.5" fill="#222" font-family="serif">이은비</text><circle cx="10" cy="14.5" r="1.4" fill="#fff"/></svg>`,
 s1:`<svg viewBox="0 0 40 40"><path d="M8 6h20l-4 28H8Z" fill="#efe8d4"/>${[12,17,22,27].map(y=>`<path d="M10 ${y}h16" stroke="#555" stroke-width=".8"/>`).join('')}<circle cx="14" cy="17" r="2" fill="#222"/><circle cx="19" cy="15" r="2" fill="#222"/><circle cx="23" cy="22" r="2" fill="#222"/></svg>`,
 s2:`<svg viewBox="0 0 40 40"><path d="M14 6h20v28H10Z" fill="#efe8d4"/>${[12,17,22,27].map(y=>`<path d="M14 ${y}h18" stroke="#555" stroke-width=".8"/>`).join('')}<circle cx="18" cy="20" r="2" fill="#222"/><circle cx="24" cy="22" r="2" fill="#222"/><circle cx="29" cy="25" r="2" fill="#222"/></svg>`,
 sk:`<svg viewBox="0 0 40 40"><circle cx="12" cy="20" r="7" fill="none" stroke="#8ab8a8" stroke-width="3.4"/><path d="M19 20h16M30 20v6M34 20v5" stroke="#8ab8a8" stroke-width="3.4"/><rect x="4" y="28" width="16" height="7" rx="2" fill="#2a4a3a"/><text x="12" y="34" text-anchor="middle" font-size="5.5" fill="#fff">과학실</text></svg>`,
 lk:`<svg viewBox="0 0 40 40"><circle cx="12" cy="20" r="7" fill="none" stroke="#c8a870" stroke-width="3.4"/><path d="M19 20h16M30 20v6M34 20v5" stroke="#c8a870" stroke-width="3.4"/><rect x="4" y="28" width="16" height="7" rx="2" fill="#4a3a2a"/><text x="12" y="34" text-anchor="middle" font-size="5.5" fill="#fff">도서관</text></svg>`,
 pkey:`<svg viewBox="0 0 40 40"><circle cx="12" cy="20" r="7" fill="none" stroke="#b8a070" stroke-width="3.4"/><path d="M19 20h16M30 20v6M34 20v5" stroke="#b8a070" stroke-width="3.4"/><rect x="4" y="28" width="16" height="7" rx="2" fill="#5a2a2a"/><text x="12" y="34" text-anchor="middle" font-size="5.5" fill="#fff">교장실</text></svg>`,
 dip:`<svg viewBox="0 0 40 40"><rect x="6" y="8" width="28" height="24" fill="#f4ecd0" stroke="#b8a070" stroke-width="2"/><text x="20" y="18" text-anchor="middle" font-size="6" fill="#5a2a2a" font-family="serif">졸업장</text><path d="M11 22h18M11 26h12" stroke="#998"/></svg>`,
 seal:`<svg viewBox="0 0 40 40"><rect x="14" y="6" width="12" height="18" rx="3" fill="#7a4a2a"/><rect x="10" y="22" width="20" height="10" rx="2" fill="#c8323a"/><path d="M14 27h12" stroke="#fff" stroke-width="1.4"/></svg>`};
const ITEM={fl:['손전등','어둠 속 물건을 비춘다. 계속 켜져 있다.'],tag:['이은비 이름표','낡은 명찰. "3학년 이은비".'],s1:['악보 왼쪽 반','찢어진 악보의 앞부분.'],s2:['악보 오른쪽 반','찢어진 악보의 뒷부분.'],
 pkey:['교장실 열쇠','책 사이에서 나온 열쇠.'],sk:['과학실 열쇠','피아노 속에서 나온 열쇠.'],lk:['도서관 열쇠','표본 병 속에 잠겨 있던 열쇠.'],dip:['빈 졸업장','"졸업장 — 이은비". 직인 자리가 비어 있다.'],seal:['학교 직인','"달빛분교장인" 빨간 직인.']};
const ART=`<svg viewBox="0 0 120 120"><circle cx="92" cy="26" r="12" fill="#d8dcc8" opacity=".85"/><path d="M14 56 60 30l46 26Z" fill="#2a2a26"/><rect x="22" y="56" width="76" height="50" fill="#3a3a34"/>${[30,52,74].map(x=>`<rect x="${x}" y="64" width="16" height="16" fill="#0c0e0c"/>`).join('')}<rect x="76" y="66" width="12" height="12" fill="#5a1a1a"/><circle cx="82" cy="71" r="3" fill="#e8e0d0"/><rect x="54" y="84" width="12" height="22" fill="#0c0e0c"/><path d="M0 106h120v14H0Z" fill="#1a1c18"/></svg>`;
const NAMES=['최민수','이은비','김철호','박영희'];
const dark=(f,on)=>on?`<rect x="-300" y="-500" width="960" height="1200" fill="url(#scv)"/>`:`<rect x="-300" y="-500" width="960" height="1200" fill="#020202" opacity=".9"/>`;
const NOTE=['도','레','미','파','솔','라','시'],HZ=[262,294,330,349,392,440,494];
window.ROOM({id:'sc',key:'sc-v1',name:'자정의 분교',font:'"Song Myung",serif',fw:400,
 c:{m:'#e0584f',m2:'#f2a59c',bg1:'#1c1515',bg2:'#0b0808',ink:'#efe8e0',on:'#200808'},
 defs:`<defs><radialGradient id="scv" cx="50%" cy="48%" r="62%"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".82"/></radialGradient><radialGradient id="scm"><stop offset="0" stop-color="#cfe0ff" stop-opacity=".35"/><stop offset="1" stop-color="#cfe0ff" stop-opacity="0"/></radialGradient></defs>`,
 base:ch=>wallB(ch.w,ch.fl),art:ART,scareSvg:FACE,icon:ICON,item:ITEM,
 secret:{name:'종이학',svg:(x,y)=>crane(x,y,1.1),found:(n,N)=>`먼지 속에 빨간 종이학이 놓여 있다. 누군가 정성껏 접은 것 같다. (${n}/${N})`},
 howto:['위쪽 <b>탭</b>으로 둘러봐요. 처음엔 <b>아주 어두워요</b>','<b>손전등</b>부터 찾아요','주운 물건은 <b>맞는 곳을 탭하면 알아서</b> 써요','장마다 숨은 <b>종이학</b>이 있어요'],
 warn:'갑자기 놀라는 장면과 큰 소리가 있어요. 아래에서 끌 수 있어요.',
 ch:{
 1:{name:'3학년 교실',tabs:['칠판','책상','사물함','뒷문'],w:'#3e4236',fl:'#2a2218',sec:[1,240,362,f=>f.light],
  intro:['나, 류소연. 친구들과 담력 시험을 하러 온 산골 폐교 「달빛분교」. 혼자 교실에 들어선 순간 문이 쾅 닫혔다. 휴대폰은 먹통이고, 칠판 쪽에서 분필 긁히는 소리가 들린다.','너무 어둡다. 뭔가 비출 것부터 찾아야 한다.'],
  end:['출석 완료','"…고마워." 귓가에 작은 목소리. 뒷문이 끼익 열렸다. 복도 끝 음악실에서 피아노 소리가 흘러나온다.'],
  views:[
   f=>`<rect x="40" y="110" width="280" height="150" fill="#1f3a2a" stroke="#6a5a3a" stroke-width="8"/>${f.light?T(180,170,22,'출석을 불러 줘','#e8e4d8')+T(180,206,12,'1987. 10. 13.','#cfcabb')+`<path d="M90 230q20-6 40 0" stroke="#e8e4d8" opacity=".5"/>`:''}<rect x="40" y="262" width="280" height="8" fill="#6a5a3a"/>
    <rect x="110" y="300" width="140" height="70" fill="#5a3e26"/><rect x="104" y="294" width="152" height="10" fill="#6a4a2e"/>${f.light?`<rect x="150" y="280" width="54" height="16" fill="#2a4a6a"/>${T(177,292,8,'출석부','#fff')}`:''}`,
   f=>[[30,'최민수'],[110,'이은비'],[190,'김철호'],[270,'박영희']].map(([x,n],i)=>`<rect x="${x}" y="280" width="64" height="12" fill="#7a5a3a"/><path d="M${x+6} 292v80M${x+58} 292v80" stroke="#4a3420" stroke-width="5"/><rect x="${x+8}" y="292" width="48" height="22" fill="#5a3e26"/><rect x="${x+8}" y="230" width="48" height="50" fill="#5a3e26"/><path d="M${x+14} 280v-40M${x+50} 280v-40" stroke="#4a3420" stroke-width="3"/>${f.light?`<rect x="${x+10}" y="268" width="44" height="12" fill="#f4f0e4"/>${T(x+32,277,8,n,'#222','middle','Noto Sans KR,sans-serif')}`:''}${i===1&&f.light&&!f.roll?`<path d="M${x+20} 262q12-10 24 0" stroke="#e0584f" stroke-width="1.5" fill="none" opacity=".7"/>`:''}`).join('')+`${f.light?'':''}`,
   f=>`${[0,1,2,3,4,5].map(i=>`<rect x="${32+i*50}" y="150" width="46" height="150" fill="#4a5a5a" stroke="#2a3434" stroke-width="3"/><rect x="${44+i*50}" y="170" width="22" height="4" fill="#2a3434"/><rect x="${44+i*50}" y="178" width="22" height="4" fill="#2a3434"/>${T(55+i*50,214,12,i+1,'#cfd8d8','middle','Noto Sans KR')}`).join('')}${f.light?'':`<g stroke="#e8e4d8" stroke-width="2" opacity=".9"><path d="M174 140l-6-10M184 138v-12M194 140l6-10"/><path d="M168 230l-10 2M200 230l10 2"/></g>`}${f.light?'<rect x="182" y="150" width="46" height="150" fill="#1a1a1a"/><path d="M182 150l-26 10v150l26-10" fill="#4a5a5a"/>':''}`,
   f=>`<rect x="110" y="112" width="140" height="272" fill="#00000055"/><rect x="118" y="120" width="124" height="264" fill="${f.open?'#050505':'#5a4a36'}"/>${f.open?'<path d="M118 120l-20 8v256l20-4Z" fill="#6a5a46"/>':`<rect x="130" y="140" width="100" height="70" fill="#283028"/><path d="M150 250h60M150 250l-6 10M210 250l6 10" stroke="#888" stroke-width="5"/><rect x="170" y="244" width="20" height="26" rx="4" fill="#8a8a8a"/>`}${f.light&&!f.open?T(180,320,12,'자물쇠는 녹슬었다','#bbb'):''}`
  ],
  over:(f,A)=>dark(f,f.light)+(f.light?'':(A.S.v===2?`<g stroke="#e8e4d8" stroke-width="2" opacity=".95"><path d="M174 140l-6-10M184 138v-12M194 140l6-10M168 230l-10 2M200 230l10 2"/></g>${T(196,124,10,'덜컹… 덜컹…','#e8e4d8')}`:'')+`<circle cx="300" cy="70" r="70" fill="url(#scm)"/>`),
  hot:[f=>[['board',40,110,280,150],['roll',140,270,80,40],['tdesk',104,294,152,80]],f=>[['desks',20,226,320,150]],f=>[['locker',180,140,52,170],['lockers',30,150,150,150]],f=>[['door',118,120,124,264]]],
  act(k,f,A){const L=f.light;if(!L&&k!=='locker')return A.msg(k==='lockers'?'어둠 속 사물함들. 그중 하나가 덜컹거린다.':'너무 어두워서 아무것도 안 보인다. 사물함 쪽에서 덜컹거리는 소리가 난다.');
   switch(k){
   case 'locker':if(L)return A.msg('4번 사물함. 안쪽에 손톱으로 긁은 자국이 가득하다.');f.light=1;A.give('fl');A.scare(null,'4번 사물함을 열자 — 하얀 얼굴이 튀어나왔다! …정신을 차려 보니 아무것도 없다. 사물함 바닥에 손전등이 굴러다닌다.');break;
   case 'lockers':A.msg('1번부터 6번까지 사물함. 4번만 문이 덜렁거린다.');break;
   case 'board':f.board=1;A.msg('칠판에 누군가 방금 쓴 듯한 분필 글씨: "출석을 불러 줘". 날짜는 1987년 10월 13일.');break;
   case 'roll':case 'tdesk':f.rl=1;A.card(`<h3>출석부</h3><div class="rnote"><b>3학년 출석부 · 1987년 2학기</b><br>${X()?'최민수 ○○○○ · 번호 2²<br>박영희 ○○○○ · 번호 8÷4<br>이은비 ○○○ <b>결 결 결 결…</b> · 번호 √9<br>김철호 ○○○○ · 번호 0!':'1번 김철호 ○○○○<br>2번 박영희 ○○○○<br>3번 이은비 ○○○ <b>결 결 결 결 결 결…</b><br>4번 최민수 ○○○○'}</div><p class="dim">${X()?'번호 칸에 누군가 장난으로 수식을 적어 놓았다. 은비 칸은 소풍날부터 끝까지 결석이다.':'은비 칸은 10월 14일부터 끝까지 결석이다.'}</p><div class="row"><button class="btn lt" data-close>닫기</button></div>`);break;
   case 'desks':if(f.roll)return A.msg('책상들이 조용하다. 은비 자리 서랍이 열려 있다.');A.pz('roll');break;
   case 'door':if(f.open)return A.msg('뒷문이 열려 있다. 복도 끝에서 피아노 소리가 들린다.');A.msg('녹슨 자물쇠가 걸려 있다. 열쇠 구멍이 없다. …누군가 열어 줘야 하는 문 같다.');break}},
  pz:{roll:{type:'seq',title:'출석 부르기',desc:'출석부 번호 순서대로 이름표를 탭해 출석을 부르세요.',opts:NAMES.map((n,i)=>`${['창가 첫째','둘째','셋째','복도 쪽'][i]} 자리 · ${n}`),ans:[2,3,1,0],bad:'책상이 덜컹! 순서가 틀렸다. 출석부를 다시 보자.',
   ok(f,A){f.roll=1;f.open=1;A.give('tag');A.msg('"이은비." 이름을 부르자 은비 자리 서랍이 스르륵 열리고, 낡은 이름표가 나왔다. 동시에 뒷문 자물쇠가 툭 떨어졌다.')}}},
  win:f=>f.open,
  goal:f=>!f.light?'어둠 속에서 덜컹거리는 소리 따라가기':!f.rl?'칠판과 교탁의 출석부 살펴보기':!f.roll?'출석부 순서대로 출석 부르기':'뒷문으로',
  hint:f=>!f.light?'사물함 탭에서 덜컹거리는 4번 사물함을 탭하세요.':!f.rl?'칠판 탭의 교탁 위 출석부를 탭하세요.':(X()?'0! = 1, 8÷4 = 2, √9 = 3, 2² = 4 → 김철호 → 박영희 → 이은비 → 최민수.':'책상 탭에서 출석부 번호 순서로: 김철호 → 박영희 → 이은비 → 최민수.')},
 2:{name:'음악실',tabs:['피아노','악보장','창가','출구'],w:'#3a3440',fl:'#241c18',sec:[1,120,292],
  intro:['복도 끝 음악실. 문을 여는 순간 피아노 소리가 뚝 멈췄다. 아무도 없다. 건반 위엔 먼지가 없다.','음악실이다. 피아노가 방금까지 울리고 있었다.'],
  end:['은비의 노래','마지막 음이 울리자 피아노 뚜껑이 스르륵 열렸다. 안에는 과학실 열쇠. 창밖 운동장에 작은 그림자가 서서 이쪽을 보고 있다.'],
  views:[
   f=>`<rect x="70" y="170" width="220" height="200" fill="#1a1414"/><rect x="62" y="160" width="236" height="20" fill="#2a2020"/><rect x="80" y="250" width="200" height="34" fill="#efe8d8"/>${[...Array(13)].map((_,i)=>`<path d="M${80+i*16.6} 250v34" stroke="#999"/>`).join('')}${[0,1,3,4,5,7,8,10,11].map(i=>`<rect x="${90+i*16.6}" y="250" width="10" height="20" fill="#111"/>`).join('')}<rect x="80" y="284" width="200" height="10" fill="#2a2020"/>
    ${f.pk?'<path d="M80 250 70 200h220l-10 50" fill="#2a2020"/><circle cx="180" cy="226" r="6" fill="#b8a070"/>':`<rect x="140" y="196" width="80" height="34" fill="#f4f0e4"/>${T(180,212,9,'내 노래를','#333','middle','Noto Sans KR')}${T(180,224,9,'쳐 줘','#333','middle','Noto Sans KR')}`}<rect x="140" y="330" width="80" height="16" fill="#3a2a2a"/>`,
   f=>`<rect x="40" y="130" width="140" height="240" fill="#4a3426"/>${[180,240,300].map(y=>`<rect x="40" y="${y}" width="140" height="8" fill="#2a1a10"/>`).join('')}${[50,70,90,110,130,150].map((x,i)=>`<rect x="${x}" y="${146+i%2*6}" width="14" height="${34-i%2*6}" fill="${['#6a2a2a','#2a4a6a','#4a6a3a','#6a5a2a','#3a3a5a','#5a3a2a'][i]}"/>`).join('')}${f.s1?'':'<path d="M60 268h40l-6 22H60Z" fill="#efe8d4"/>'}
    <rect x="210" y="140" width="120" height="96" fill="#d8d0c0" stroke="#4a3426" stroke-width="5"/>${T(270,156,8,'1987 가을 소풍','#333','middle','Noto Sans KR')}${[226,248,270,292,314].map((x,i)=>`<circle cx="${x}" cy="186" r="7" fill="${i===2?'#c8c0b0':'#7a6a5a'}"/><path d="M${x-8} 214q8-20 16 0" fill="${i===2?'#c8c0b0':'#5a4a3a'}"/>`).join('')}${crane(286,206,.5,'#e0584f')}`,
   f=>`<rect x="50" y="100" width="260" height="200" fill="#0a1020"/><circle cx="250" cy="150" r="24" fill="#d8dcc8"/><rect x="50" y="230" width="260" height="70" fill="#141a14"/>${f.win2?`<g opacity=".8"><circle cx="150" cy="240" r="6" fill="#d8d4c8"/><path d="M142 270q8-28 16 0" fill="#d8d4c8"/></g>`:''}<rect x="44" y="94" width="272" height="212" fill="none" stroke="#3a2e26" stroke-width="12"/><path d="M180 94v212M44 200h272" stroke="#3a2e26" stroke-width="8"/>
    ${f.s2?'':'<path d="M260 206h40v26h-44Z" fill="#efe8d4" transform="rotate(8 280 219)"/>'}<rect x="40" y="306" width="280" height="12" fill="#4a3a2e"/><path d="M60 120q20 80 0 180M300 120q-20 80 0 180" stroke="#5a1a1a" stroke-width="16" opacity=".6"/>`,
   f=>`<rect x="110" y="112" width="140" height="272" fill="#00000055"/><rect x="118" y="120" width="124" height="264" fill="${f.open?'#050505':'#4a3a2e'}"/>${f.open?'':'<rect x="214" y="250" width="16" height="22" rx="3" fill="#8a7a5a"/><circle cx="222" cy="258" r="3" fill="#111"/>'}<rect x="134" y="140" width="92" height="60" fill="#1a1a1a" opacity=".5"/>${T(180,176,12,'과학실 →','#bbb')}`
  ],
  over:()=>dark({},1),
  hot:[f=>[['piano',62,160,236,210]],f=>[['shelf',40,130,140,240],['photo',210,140,120,96]],f=>[['window',44,94,272,212]],f=>[['door',118,120,124,264]]],
  act(k,f,A){switch(k){
   case 'piano':if(f.pk)return A.msg('열린 피아노 뚜껑 안은 텅 비었다.');if(A.has('s1')&&A.has('s2'))A.pz('piano');else A.msg(`건반 위 쪽지: "내 노래를 쳐 줘". 찢어진 악보 두 쪽이 필요하다. (${(A.has('s1')|0)+(A.has('s2')|0)}/2)`);break;
   case 'shelf':if(f.s1)return A.msg('악보장엔 낡은 합창곡집뿐.');f.s1=1;A.give('s1');A.msg(X()?'악보장 아래 칸에 찢어진 악보 한 쪽. 계이름 대신 수식이 적혀 있고, 귀퉁이에 "도=1, 레=2, 미=3 …"':'악보장 아래 칸에 찢어진 악보 한 쪽. 계이름이 연필로 적혀 있다.');break;
   case 'photo':A.msg('1987년 가을 소풍 단체 사진. 가운데 아이 얼굴만 하얗게 바래 있다. 그 아이 손에 빨간 종이학.');break;
   case 'window':if(f.s2)return A.msg(f.win2?'운동장 한가운데 작은 그림자가 서 있다. 눈을 깜빡이자 사라졌다.':'창밖은 캄캄하다.');A.pz('fog');break;
   case 'door':if(f.open)return A.msg('문이 열려 있다.');if(A.has('sk')){A.take('sk');f.open=1;A.vib('ok');A.sfx.ok();A.msg('과학실 열쇠로 문을 열었다. 복도 끝에서 똑, 똑 물소리가 난다.')}else A.msg('과학실 쪽 복도 문. 잠겨 있다.');break}},
  pz:{fog:{type:'rub',title:'김 서린 창문',desc:'유리창이 하얗게 흐려 있다. 안쪽에서 누가 입김을 분 것처럼.',tip:'손가락으로 김을 닦아 보세요',fog:'#c8ccd0',need:.45,
    fogArt:x=>{x.globalAlpha=.35;for(let i=0;i<40;i++){x.fillStyle='#fff';x.beginPath();x.arc((i*71)%300,(i*43)%200,6+(i%5)*3,0,7);x.fill()}x.globalAlpha=1},
    img:()=>`<rect width="300" height="200" fill="#0a1020"/><circle cx="236" cy="46" r="20" fill="#d8dcc8"/><rect y="150" width="300" height="50" fill="#141a14"/><g fill="#e8e4d8" opacity=".85"><path d="M60 60c-8 0-10 14-6 22l4 30h10l4-30c4-8 2-22-6-22Z" opacity=".0"/></g><text x="150" y="92" text-anchor="middle" font-size="26" fill="#e8e0d0" font-family="Song Myung,serif">출석을 불러 줘</text><g opacity=".7">${[0,1,2,3,4].map(i=>`<ellipse cx="${70+i*14}" cy="${130-Math.abs(i-2)*6}" rx="4" ry="9" fill="#e8e0d0" transform="rotate(${(i-2)*12} ${70+i*14} ${130-Math.abs(i-2)*6})"/>`).join('')}<ellipse cx="98" cy="150" rx="20" ry="14" fill="#e8e0d0"/></g>`,
    ok(f,A){f.s2=1;f.win2=1;A.give('s2');A.scare(null,'닦아 낸 자리에 작은 손자국과 글씨 — "출석을 불러 줘". 그리고 유리에 비친 내 얼굴 뒤로, 다른 얼굴이 웃고 있었다! 돌아보니 아무도 없다. 창틀에 악보 한 쪽이 끼어 있다.')}},
   piano:{type:'seq',rep:1,c4:1,title:'은비의 노래',desc:'두 쪽 악보를 이어 붙였다. 계이름대로 건반을 누르세요.',
   show:()=>`<div class="rnote" style="text-align:center;font-size:17px;letter-spacing:2px">${X()?'2×3 · 10−5 · √9 &nbsp;|&nbsp; 8÷4 · 1+2 · 3⁰<br><small style="letter-spacing:0">(도=1, 레=2, 미=3 …)</small>':'라 · 솔 · 미 &nbsp;|&nbsp; 레 · 미 · 도'}</div>`,opts:NOTE,tone:HZ,ans:[5,4,2,1,2,0],bad:'불협화음이 울리고 건반이 쾅 닫혔다. 다시.',
   ok(f,A){f.pk=1;A.give('sk');[440,392,330,294,330,262].forEach((h,i)=>A.tone(h,i*.32,.6,.12,'sine'));A.msg('은비의 노래가 끝나자 피아노 뚜껑이 열렸다. 안에 "과학실" 꼬리표가 달린 열쇠가 있다.')}}},
  win:f=>f.open,
  goal:(f,A)=>!f.pk?`찢어진 악보 두 쪽 모으기 (${(A.has('s1')|0)+(A.has('s2')|0)+(f.pk?2:0)}/2) · 피아노 치기`:'과학실 쪽 문 열기',
  hint:(f,A)=>!f.s1?'악보장 탭의 아래 칸을 보세요.':!f.s2?'창가 탭의 창문을 탭하고 김을 문질러 닦아 보세요. (깜짝 주의)':!f.pk?(X()?'6·5·3 | 2·3·1 (3⁰ = 1) → 라 → 솔 → 미 → 레 → 미 → 도.':'피아노에서 라 → 솔 → 미 → 레 → 미 → 도.'):'출구 탭의 문을 탭하세요.'},
 3:{name:'과학실',tabs:['실험대','표본장','인체 모형','출구'],w:'#34403e',fl:'#1e2220',sec:[0,306,362],
  intro:['과학실. 포르말린 냄새가 코를 찌른다. 칠판에 "빛의 삼원색을 모두 합치면?" 그 아래 삐뚤빼뚤한 글씨로 "하양!"','과학실이다. 어딘가에서 똑, 똑 물 떨어지는 소리.'],
  end:['하얀 빛','세 가지 빛이 겹치자 벽에 하얀 글씨가 떠올랐다. "은비 왔다 감 ♥ 도서관에서 기다릴게." 표본장 속 열쇠가 차갑게 빛난다.'],
  views:[
   f=>`<rect x="30" y="270" width="300" height="16" fill="#2a2a2a"/><rect x="40" y="286" width="280" height="90" fill="#4a4a46"/><rect x="40" y="110" width="280" height="100" fill="#1f3a2a" stroke="#6a5a3a" stroke-width="6"/>${T(180,150,13,'빛의 삼원색을 모두 합치면?','#e8e4d8')}${T(180,182,16,'하양!','#f2a59c')}
    ${['#e0584f','#5ac87a','#4a7ae8'].map((c,i)=>`<path d="M${86+i*80} 270v-28" stroke="#888" stroke-width="4"/><path d="M${70+i*80} 242h32l-6-20h-20Z" fill="${f.rgb?c:'#555'}"/>`).join('')}${f.rgb?'<circle cx="180" cy="200" r="60" fill="#fff" opacity=".18"/>':''}`,
   f=>`<rect x="50" y="110" width="260" height="260" fill="#3a3026" stroke="#2a2018" stroke-width="6"/><rect x="60" y="120" width="240" height="240" fill="#a8c8c0" opacity="${f.rgb?.12:.25}"/>${[160,240,320].map(y=>`<rect x="56" y="${y}" width="248" height="6" fill="#2a2018"/>`).join('')}
    ${[[80,130],[140,130],[210,130],[260,130],[90,210],[170,210],[240,210],[110,290],[200,290]].map(([x,y],i)=>`<rect x="${x}" y="${y}" width="40" height="30" rx="6" fill="#c8d8a0" opacity=".55"/><ellipse cx="${x+20}" cy="${y+18}" rx="10" ry="7" fill="${i===4&&!f.lk?'#b8a070':'#6a7a4a'}"/>`).join('')}${f.rgb?'':`<rect x="166" y="352" width="28" height="22" rx="4" fill="#8a8a8a"/>`}`,
   f=>`<g transform="translate(180 0)"><ellipse cx="0" cy="${f.turn?150:150}" rx="30" ry="36" fill="#e8d8c8"/><rect x="-36" y="190" width="72" height="120" rx="20" fill="#e8d8c8"/><path d="M-2 190v120" stroke="#c84a4a" stroke-width="3"/><path d="M-30 220q30 20 60 0" stroke="#c84a4a" stroke-width="3" fill="none"/>${f.turn?'<circle cx="-10" cy="146" r="5" fill="#000"/><circle cx="10" cy="146" r="5" fill="#000"/><path d="M-8 168q8 6 16 0" stroke="#000" stroke-width="2" fill="none"/>':'<path d="M18 150h10" stroke="#aaa" stroke-width="3"/>'}<path d="M-36 210-56 300M36 210l20 90" stroke="#e8d8c8" stroke-width="14" stroke-linecap="round"/><rect x="-20" y="310" width="40" height="70" fill="#5a5a5a"/></g>${f.nb?'':'<rect x="200" y="250" width="24" height="18" fill="#f4f0e4"/>'}`,
   f=>`<rect x="110" y="112" width="140" height="272" fill="#00000055"/><rect x="118" y="120" width="124" height="264" fill="${f.open?'#050505':'#3a4a46'}"/>${f.open?'':'<rect x="214" y="250" width="16" height="22" rx="3" fill="#8a7a5a"/>'}${T(180,176,12,'도서관 →','#bbb')}`
  ],
  over:()=>dark({},1),
  hot:[f=>[['lamps',60,200,240,80],['board3',40,110,280,100],['bench',40,286,280,90]],f=>[['case',50,110,260,260]],f=>[['model',130,110,100,280],['nb',196,244,34,28]],f=>[['door',118,120,124,264]]],
  act(k,f,A){switch(k){
   case 'lamps':if(f.rgb)return A.msg('세 램프가 하얀 빛을 내고 있다.');A.pz('rgb');break;
   case 'board3':A.msg(X()?'칠판: "필터 번호 — 빨강 1 · 초록 2 · 파랑 3 · 노랑 4 · 보라 5. 세 램프 번호를 곱해도 6, 더해도 6. 왼쪽부터 작은 번호." 그래야 하얀 빛이 된다고.':'칠판: "빛의 삼원색을 모두 합치면?" 답: 하양. 그런데 빛의 삼원색이 뭐였더라. 빨강, 초록, 그리고…');break;
   case 'bench':A.msg('실험대 서랍에 낡은 비커와 알코올 램프.');break;
   case 'case':if(!f.rgb)return A.msg('표본장이 잠겨 있다. 자물쇠 옆에 작은 빛 감지기가 붙어 있다.');if(f.lk)return A.msg('개구리 표본이 이쪽을 보는 것 같다.');f.lk=1;A.give('lk');A.msg('표본장이 열렸다. 노란 표본 병 속에 열쇠가 잠겨 있다… 꺼냈다. 꼬리표: "도서관".');break;
   case 'model':if(!f.turn){f.turn=1;A.scare(null,'인체 모형의 고개가 끼익— 이쪽으로 돌아갔다! …원래 이쪽을 보고 있었던가?');break}A.msg('인체 모형이 나를 보고 있다. 주머니에 뭔가 꽂혀 있다.');break;
   case 'nb':if(f.nb)return A.msg('관찰 일지는 읽었다.');f.nb=1;A.card(`<h3>은비의 관찰 일지</h3><div class="rnote">10월 12일. 종이학을 천 마리 접으면 소원이 이뤄진대.<br>엄마 생신에 줄 거야. <b>지금 612마리!</b><br>모레 소풍 가서 산꼭대기에서 마지막 한 마리 접어야지.</div><div class="row"><button class="btn lt" data-close>닫기</button></div>`);break;
   case 'door':if(f.open)return A.msg('문이 열려 있다.');if(A.has('lk')){A.take('lk');f.open=1;A.vib('ok');A.sfx.ok();A.msg('도서관 열쇠로 문을 열었다.')}else A.msg('도서관 쪽 문. 잠겨 있다.');break}},
  pz:{rgb:{type:'cyc',title:'실험대 램프',desc:'램프 필터를 탭해 색을 바꾸세요. 세 빛을 합쳐 하양을 만드세요.',opts:['빨강','초록','파랑','노랑','보라'],col:['#e0584f','#4ab86a','#4a7ae8','#e8c84a','#9a5ae8'],lab:['왼쪽','가운데','오른쪽'],ans:[0,1,2],bad:'빛이 탁하게 섞인다. 하양이 아니다.',
   ok(f,A){f.rgb=1;A.msg('빨강, 초록, 파랑 — 벽에 하얀 빛이 번지며 글씨가 떠오른다: "은비 왔다 감 ♥". 표본장 쪽에서 딸깍 소리.')}}},
  win:f=>f.open,
  goal:(f,A)=>!f.rgb?'빛의 삼원색으로 램프 맞추기':!f.lk?'표본장 살펴보기':'도서관 쪽 문 열기',
  hint:f=>!f.rgb?(X()?'곱도 6, 합도 6인 서로 다른 세 수는 1·2·3 → 빨강 · 초록 · 파랑.':'실험대 램프: 빨강 · 초록 · 파랑.'):!f.lk?'표본장 탭에서 표본장을 탭하세요.':'출구 탭의 문을 탭하세요.'},
 4:{name:'도서관',tabs:['서가','대출 데스크','열람실','출구'],w:'#3a3026',fl:'#221a12',sec:[2,300,362],
  intro:['도서관. 아무도 없는데 어디선가 책장 넘기는 소리가 난다. 대출 데스크의 스탠드가 혼자 켜져 있다.','은비가 빌려 간 책을 찾아보자.'],
  end:['반납되지 않은 책','"종이학 천 마리" 속 편지를 덮자 책장 사이로 찬 바람이 지나갔다. 남은 건 교장실 하나뿐.'],
  views:[
   f=>`${[60,150,240].map(x=>`<rect x="${x-40}" y="110" width="80" height="270" fill="#4a3426"/>${[150,200,250,300,350].map(y=>`<rect x="${x-40}" y="${y}" width="80" height="5" fill="#2a1a10"/>`).join('')}${[0,1,2,3,4].map(r=>[0,1,2,3,4,5].map(c=>`<rect x="${x-36+c*12}" y="${118+r*50}" width="10" height="${28+(c*7+r*3)%12}" fill="${['#6a2a2a','#2a4a6a','#4a6a3a','#6a5a2a','#3a3a5a','#5a3a2a'][(c+r+x)%6]}"/>`).join('')).join('')}${T(x,106,9,['000~399','400~699','700~999'][x/90|0]||'','#cfc5b0','middle','Noto Sans KR')}`).join('')}${f.book?'<rect x="250" y="370" width="30" height="10" fill="#e0584f"/>':''}`,
   f=>`<rect x="40" y="250" width="280" height="20" fill="#6a4a2e"/><rect x="50" y="270" width="260" height="110" fill="#5a3e26"/><path d="M90 250l-10-40h40l-10 40Z" fill="#b8a070"/><circle cx="100" cy="196" r="40" fill="#ffe8a0" opacity=".25"/>
    <rect x="180" y="214" width="70" height="36" fill="#8a6a4a"/><rect x="186" y="204" width="58" height="14" fill="#f4f0e4"/>${T(215,244,8,'대출 카드','#efe8d4','middle','Noto Sans KR')}<rect x="270" y="150" width="56" height="70" fill="#efe8d4"/>${T(298,170,8,'청구기호로','#333','middle','Noto Sans KR')}${T(298,184,8,'찾아요','#333','middle','Noto Sans KR')}${T(298,206,8,'800 = 문학','#333','middle','Noto Sans KR')}`,
   f=>`${[60,180,300].map(x=>`<rect x="${x-50}" y="270" width="100" height="12" fill="#6a4a2e"/><path d="M${x-40} 282v90M${x+40} 282v90" stroke="#4a3420" stroke-width="6"/>`).join('')}<rect x="150" y="240" width="60" height="30" fill="#efe8d4"/><path d="M180 240v30" stroke="#998"/>${f.read?'':'<path d="M180 240q14-24 26-4" fill="#efe8d4" stroke="#998"/>'}<rect x="160" y="290" width="40" height="60" fill="#5a3e26"/>`,
   f=>`<rect x="110" y="112" width="140" height="272" fill="#00000055"/><rect x="118" y="120" width="124" height="264" fill="${f.open?'#050505':'#4a3a2e'}"/>${f.open?'':'<rect x="214" y="250" width="16" height="22" rx="3" fill="#8a7a5a"/>'}${T(180,176,12,'교장실 →','#bbb')}`
  ],
  over:()=>dark({},1),
  hot:[f=>[['shelf',20,100,320,280]],f=>[['card',176,200,80,50],['guide',266,146,64,80],['lamp',70,150,60,100]],f=>[['book2',140,220,80,60],['chairs',10,260,340,110]],f=>[['door',118,120,124,264]]],
  act(k,f,A){switch(k){
   case 'card':f.card=1;A.card(`<h3>대출 카드</h3><div class="rnote">이름: <b>이은비</b> (3학년)<br>책: 『종이학 천 마리』<br>청구기호: <b>${X()?'8□□.□':'813.7'}</b><br>${X()?'<small>숫자가 지워졌다. 연필 낙서: "세 자리 숫자를 더하면 12, 가운데는 1. 소수점 아래는 세 숫자 중 가장 큰 수 − 가장 작은 수."</small><br>':''}대출: 1987. 10. 13.<br>반납: —</div><div class="row"><button class="btn lt" data-close>닫기</button></div>`);break;
   case 'guide':A.msg('안내문: "책은 청구기호로 찾아요. 800번대는 문학."');break;
   case 'lamp':A.msg('스탠드가 혼자 켜져 있다. 전선은… 콘센트에 꽂혀 있지 않다.');break;
   case 'shelf':if(f.book)return A.msg('바닥에 떨어진 『종이학 천 마리』. 편지는 읽었다.');A.pz('call');break;
   case 'book2':if(!f.read){f.read=1;A.scare(null,'펼쳐진 책장이 저절로 넘어가더니 — 책 사이에서 창백한 얼굴이 올려다봤다! …눈을 떠 보니 그냥 낡은 그림책이다.');break}A.msg('『꼬마 유령의 소풍』. 누군가 방금까지 읽던 것처럼 펼쳐져 있다.');break;
   case 'chairs':A.msg('의자 하나만 빼져 있다. 누가 앉았다 간 것처럼.');break;
   case 'door':if(f.open)return A.msg('문이 열려 있다.');if(A.has('pkey')){A.take('pkey');f.open=1;A.vib('ok');A.sfx.ok();A.msg('교장실 열쇠로 문을 열었다. 복도가 얼음처럼 차갑다.')}else A.msg('교장실로 가는 문. 잠겨 있다.');break}},
  pz:{call:{type:'pad',title:'서가에서 책 찾기',desc:'청구기호를 입력하세요.',keys:[1,2,3,4,5,6,7,8,9,'.',0,'지움'],ans:[8,1,3,'.',7],bad:'그 자리엔 다른 책이 꽂혀 있다.',
   ok(f,A){f.book=1;A.give('pkey');A.card(`<h3>『종이학 천 마리』</h3><div class="rnote">책 사이에 접힌 편지와 열쇠 하나.<br><br>"엄마, 생신 축하해요. 종이학 천 마리 다 접어서 줄게요. 마지막 한 마리는 소풍 가서 산꼭대기에서 접을 거예요! — 은비"</div><p class="dim">열쇠 꼬리표: "교장실"</p><div class="row"><button class="btn lt" data-close>닫기</button></div>`)}}},
  win:f=>f.open,
  goal:(f,A)=>!f.book?'은비가 빌린 책 찾기':'교장실 쪽 문 열기',
  hint:f=>!f.card?'대출 데스크 탭의 대출 카드를 보세요.':!f.book?(X()?'8 + 1 + □ = 12 → 813. 가장 큰 8 − 가장 작은 1 = 7 → 813.7.':'서가를 탭하고 청구기호 813.7을 입력하세요.'):'출구 탭의 문을 탭하세요.'},
 5:{name:'교장실',tabs:['책상','진열장','금고','창문'],w:'#3a2a26',fl:'#241a14',sec:[3,140,322],
  intro:['교장실. 벽시계가 자정에서 멈춰 있다. 책상 위에 펼쳐진 낡은 일기장. 누군가 방금까지 읽고 있던 것처럼.','교장실이다. 은비가 사라진 이유가 여기 있다.'],end:['',''],
  views:[
   f=>`<rect x="40" y="270" width="280" height="16" fill="#6a4a2e"/><path d="M60 286v98M300 286v98" stroke="#4a3420" stroke-width="10"/><rect x="70" y="290" width="90" height="60" fill="#5a3e26"/>
    <path d="M130 266l40-10 40 10-40 4Z" fill="#efe8d4"/><path d="M170 256v14" stroke="#998"/><rect x="232" y="248" width="40" height="22" fill="#3a2a1a"/>${T(252,244,8,'직인함','#bbb','middle','Noto Sans KR')}
    <circle cx="180" cy="140" r="34" fill="#efe8d4" stroke="#4a3426" stroke-width="5"/><path d="M180 140v-24M180 140v-24" stroke="#222" stroke-width="3"/>${f.dip&&f.seal?`<rect x="150" y="300" width="70" height="50" fill="#f4ecd0"/>${T(185,322,9,'졸업장','#5a2a2a')}${f.stamped?'<circle cx="205" cy="338" r="7" fill="#c8323a" opacity=".85"/>':''}`:''}`,
   f=>`<rect x="40" y="120" width="280" height="200" fill="#4a3426"/><rect x="52" y="132" width="256" height="176" fill="#1a1412" opacity=".7"/>${[200,260].map(y=>`<rect x="52" y="${y}" width="256" height="6" fill="#4a3426"/>`).join('')}${[[80,'#b8a070'],[140,'#9aa0a6'],[200,'#b8a070'],[260,'#8a6a4a']].map(([x,c],i)=>`<path d="M${x-14} 160h28l-4 24h-20Z" fill="${c}"/><rect x="${x-4}" y="184" width="8" height="10" fill="${c}"/><rect x="${x-10}" y="194" width="20" height="6" fill="${c}"/>`).join('')}${T(180,240,10,'달빛분교 개교 40주년','#cfc5b0','middle','Noto Sans KR')}${[90,150,210,270].map(x=>`<rect x="${x-14}" y="270" width="28" height="30" fill="#6a5a4a"/>`).join('')}`,
   f=>`<rect x="100" y="180" width="160" height="190" rx="8" fill="#3a3a3e" stroke="#1a1a1e" stroke-width="6"/><circle cx="180" cy="260" r="34" fill="#2a2a2e" stroke="#8a8a90" stroke-width="4"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M180 230v6" stroke="#8a8a90" stroke-width="2" transform="rotate(${i*45} 180 260)"/>`).join('')}<rect x="210" y="320" width="34" height="20" rx="3" fill="#1a1a1e"/>${f.safe?'<path d="M100 180l-30 14v170l30-4" fill="#4a4a4e"/>':''}`,
   f=>`<rect x="50" y="100" width="260" height="200" fill="#060a14"/><circle cx="110" cy="150" r="20" fill="#d8dcc8"/><rect x="50" y="240" width="260" height="60" fill="#121610"/><g opacity="${f.stamped?.9:.35}"><circle cx="220" cy="248" r="6" fill="#d8d4c8"/><path d="M212 278q8-28 16 0" fill="#d8d4c8"/></g><rect x="44" y="94" width="272" height="212" fill="none" stroke="#3a2e26" stroke-width="12"/><path d="M180 94v212" stroke="#3a2e26" stroke-width="8"/>`
  ],
  over:()=>dark({},1),
  hot:[f=>[['diary',126,250,90,26],['sealbox',230,240,46,34],['clock',146,106,68,68],['ddesk',60,280,240,100]],f=>[['trophy',52,150,256,52],['cab',40,200,280,120]],f=>[['safe',100,180,160,190]],f=>[['win',44,94,272,212]]],
  act(k,f,A){switch(k){
   case 'diary':f.diary=1;A.card(`<h3>교장 선생님의 일기</h3><div class="rnote">${X()?'1987년 가을, 소풍날. 10월의 두 번째 수요일이었다.':'1987년 10월 14일.'}<br>가을 소풍날, 은비가 돌아오지 않았다. 빨간 종이학을 날리며 뛰어가던 게 마지막이었다. 온 산을 뒤졌지만 찾지 못했다.<br><br>그 아이 졸업장은 끝내 주지 못하고 <b>금고</b>에 넣어 두었다. 비밀번호는 <b>그 아이가 사라진 날</b>로 했다. 잊지 않으려고.<br><br>직인은… 트로피 안에 숨겨 두었다. 아이들이 장난칠까 봐.</div><div class="row"><button class="btn lt" data-close>닫기</button></div>`);break;
   case 'sealbox':A.msg('직인함이 텅 비어 있다.');break;
   case 'clock':A.msg('벽시계가 12시 정각에 멈춰 있다. 초침만 떨리듯 움직인다.');break;
   case 'ddesk':if(f.stamped)return A.msg('직인이 찍힌 졸업장. 이제 은비에게 전해 주자.');if(A.has('dip')&&A.has('seal')){A.take('seal');f.stamped=1;A.vib('ok');A.sfx.ok();A.msg('책상 위에 졸업장을 펴고 직인을 꾹 눌렀다. "졸업장 — 이은비, 위 어린이는…" 창밖 그림자가 선명해진다.')}else A.msg('넓은 교장 책상. 서랍마다 오래된 서류.');break;
   case 'trophy':if(f.seal)return A.msg('트로피들이 반짝인다.');if(!f.diary)return A.msg('먼지 쌓인 트로피들. 하나가 유난히 무겁다.');f.seal=1;A.give('seal');A.msg('일기대로 가장 무거운 트로피를 뒤집자 빨간 직인이 떨어졌다.');break;
   case 'cab':A.msg(X()?'졸업 앨범들 사이에 1987년 학사 달력 한 장: "10월 1일(목) 국군의 날 — 휴교". 1988년 앨범엔 은비 사진이 없다.':'졸업 앨범들. 1988년 앨범엔 은비 사진이 없다.');break;
   case 'safe':if(f.safe)return A.msg('금고는 비었다.');A.pz('safe');break;
   case 'win':A.msg(f.stamped?'운동장 한가운데, 단발머리 아이가 서서 이쪽을 보고 있다. 두렵지 않다.':'운동장에 희미한 그림자. 자세히 보려 하면 흐려진다.');break}},
  pz:{safe:{type:'wheel',chars:'0123456789',title:'금고 다이얼',desc:'▲▼로 바퀴를 돌려 네 자리를 맞추세요. (월·일)',ans:['1','0','1','4'],bad:'딸깍… 열리지 않는다.',ok(f,A){f.safe=1;f.dip=1;A.give('dip');A.msg('금고 안에 누렇게 바랜 졸업장 한 장. "이은비". 직인 자리만 비어 있다.')}}},
  win:f=>f.stamped,
  goal:(f,A)=>!f.dip?'은비가 사라진 날로 금고 열기':!f.seal?'숨겨 둔 직인 찾기':'책상에서 졸업장에 직인 찍기',
  hint:f=>!f.diary?'책상 탭의 일기장을 읽어 보세요.':!f.dip?(X()?'10월 1일이 목요일이면 수요일은 7일, 14일. 두 번째 수요일 = 10월 14일 → 1014.':'금고 비밀번호는 10월 14일 — 1014예요.'):!f.seal?'진열장 탭의 트로피를 탭하세요.':'책상 탭의 큰 책상을 탭해 직인을 찍으세요.'}
 },
 choiceTitle:'운동장의 아이',choiceText:'직인을 찍은 졸업장을 들고 운동장으로 나왔다. 단발머리 아이가 고개를 든다. 어떻게 할까?',
 choices:(S,all)=>[{e:'A',label:'은비에게 졸업장을 건넨다'},{e:'B',label:'졸업장을 두고 정문으로 달린다',lt:1}].concat(all?[{e:'C',label:'종이학 다섯 마리를 졸업장과 함께 건넨다'}]:[]),
 ends:{A:['졸업식','"…졸업, 축하해." 졸업장을 받은 은비가 처음으로 웃었다. 운동장 스피커에서 지직거리는 교가가 흘러나오고, 아이는 빛 속으로 천천히 흐려졌다. 정문이 열려 있었다. 동이 트고 있었다.'],
  B:['도망친 밤','정신없이 달려 정문을 빠져나왔다. 살았다. …그런데 그날부터 매일 밤 12시, 휴대폰 알림이 울린다. "출석을 불러 줘." 발신자는 없다.'],
  C:['마지막 소풍','종이학을 받은 은비가 말한다. "…천 마리째야. 엄마한테 주려던 거." 은비는 37년 전 잃어버린 길을 알려 주었다. 다음 날, 산 너머 마을에서 은비 어머니를 찾았다. 할머니가 된 어머니는 종이학을 꼭 쥐고 오래 울었다. 그날 밤, 폐교의 피아노는 다시 울리지 않았다.',1]},
 hiddenHint:'숨은 엔딩은 다섯 마리의 종이학을 모두 모으면 열려요.'
});
}
