{
const X=()=>window.DIFF&&window.DIFF.ob===3;
/* ================= 궤도 정거장 오르빗-7 (SF·과학) ================= */
const T=(x,y,s,t,c='#c6efff',a='middle',w=600)=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}" fill="${c}" font-family="IBM Plex Sans KR,Noto Sans KR,sans-serif" font-weight="${w}">${t}</text>`;
const hull=(w,fl)=>`<rect x="-300" y="-500" width="960" height="884" fill="${w}"/>${[-260,-160,-60,40,140,240,340,440,540].map(x=>`<path d="M${x} -500V384" stroke="#00000040" stroke-width="3"/><path d="M${x+4} -500V384" stroke="#ffffff0c"/>`).join('')}${[60,300].map(y=>`<path d="M-300 ${y}h960" stroke="#00000040" stroke-width="3"/>`).join('')}<rect x="-300" y="384" width="960" height="600" fill="${fl}"/>${[-200,-100,0,100,200,300,400,500].map(x=>`<line x1="${x}" x2="${x+(x-180)*.5}" y1="384" y2="700" stroke="#ffffff10"/>`).join('')}<path d="M-300 384h960" stroke="#7ad3ff55" stroke-width="2"/>`;
const chip=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-11" y="-8" width="22" height="16" rx="2" fill="#1a3a2a" stroke="#7affc8" stroke-width="1.5"/><rect x="-5" y="-4" width="10" height="8" fill="#7affc8" opacity=".7"/>${[-7,-2,3,8].map(x=>`<path d="M${x-1} -8v-3M${x-1} 8v3" stroke="#d8b25a" stroke-width="1.4"/>`).join('')}</g>`;
const hana=(x,y,r=22,mood=0)=>`<g transform="translate(${x} ${y})"><circle r="${r+8}" fill="#7ad3ff22"/><circle r="${r}" fill="#0a1a2a" stroke="#7ad3ff" stroke-width="3"/><circle r="${r*.45}" fill="#7ad3ff"/><circle r="${r*.2}" fill="#e6f8ff"/>${mood?`<path d="M${-r*.5} ${r*.6}q${r*.5} ${r*.3} ${r} 0" stroke="#7ad3ff" stroke-width="2" fill="none"/>`:''}</g>`;
const ICON={
 card:`<svg viewBox="0 0 40 40"><rect x="6" y="10" width="28" height="20" rx="3" fill="#dfe8f0"/><rect x="6" y="14" width="28" height="4" fill="#2a3a5a"/><rect x="10" y="22" width="8" height="5" rx="1" fill="#d8b25a"/><text x="27" y="27" text-anchor="middle" font-size="5" fill="#2a3a5a" font-family="sans-serif">O-7</text></svg>`,
 note:`<svg viewBox="0 0 40 40"><rect x="9" y="7" width="22" height="26" rx="2" fill="#f4f0ea"/><path d="M13 14h14M13 19h14M13 24h9" stroke="#3a7ac8" stroke-width="1.6"/></svg>`};
const ITEM={card:['접근 카드','"오르빗-7 승무원 — 공용". 문을 여는 카드.'],note:['민지의 메모','"혹시 네가 깨어나면 — 하나를 믿어. 하나는 끝까지 너를 지켰어. — 민지"']};
const ART=`<svg viewBox="0 0 120 120"><rect width="120" height="120" rx="60" fill="#04060e"/>${[[20,30],[90,20],[30,90],[100,80],[60,14],[14,60]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4" fill="#fff"/>`).join('')}<rect x="30" y="52" width="60" height="16" rx="8" fill="#c9d4e0"/><rect x="52" y="30" width="16" height="60" rx="4" fill="#9aa8b8"/><rect x="12" y="55" width="18" height="10" fill="#3a7ac8"/><rect x="90" y="55" width="18" height="10" fill="#3a7ac8"/>${hana(60,60,7)}</svg>`;
const MJ=`<h3>📻 145.80 MHz</h3><p>"…오르빗-7, 들리니? 여기는 지구, 민지야. 매일 밤 불렀어. 하나야, 네가 혼자 3년을 버틴 거 알아. 고마워. 그 애가 깨어나면 꼭 데려와 줘. …너도 같이 오면 좋겠다."</p><div class="row"><button class="btn lt" data-close>닫기</button></div>`;
const say=(A,t)=>A.msg('하나: "'+t+'"');
const GAS=['질소','산소','아르곤','이산화탄소'],GC=['#4a7ac8','#4ac88a','#c8a04a','#8a8a90'];
const PL=[['D',3,'#3a8ae8','지구',1],['B',5,'#e8603a','화성'],['E',1,'#e8c08a','목성'],['A',2,'#c8c8c8','수성'],['F',4,'#e8d08a','토성']];
const grid=(x0,y0,cs,big)=>`<rect x="${x0}" y="${y0}" width="${cs*6}" height="${cs*6}" fill="#040814" stroke="#7ad3ff55"/>${[1,2,3,4,5].map(i=>`<path d="M${x0+i*cs} ${y0}v${cs*6}M${x0} ${y0+i*cs}h${cs*6}" stroke="#7ad3ff22"/>`).join('')}${'ABCDEF'.split('').map((c,i)=>T(x0+cs/2+i*cs,y0-4,big?11:8,c,'#7ad3ff')).join('')}${[1,2,3,4,5,6].map(i=>T(x0-7,y0+i*cs-cs/2+4,big?11:8,i,'#7ad3ff')).join('')}
 ${PL.map(([c,r,col,n,moon])=>{const x=x0+('ABCDEF'.indexOf(c)+.5)*cs,y=y0+(r-.5)*cs;return `<circle cx="${x}" cy="${y}" r="${cs*.28}" fill="${col}"/>${moon?`<circle cx="${x+cs*.34}" cy="${y-cs*.26}" r="${cs*.09}" fill="#ddd"/>`:''}${n==='토성'?`<ellipse cx="${x}" cy="${y}" rx="${cs*.44}" ry="${cs*.1}" fill="none" stroke="#c8b07a" stroke-width="1.5"/>`:''}`}).join('')}<circle cx="${x0+cs*.5}" cy="${y0+cs*5.5}" r="${cs*.36}" fill="#ffd25a"/>`;
const MAN=['drop','fire','snow','arrow'];
const mi=(k,x,y)=>({drop:`<path d="M${x} ${y-10}q8 10 0 18-8-8 0-18Z" fill="#7ad3ff"/>`,fire:`<path d="M${x} ${y-10}q10 8 4 18h-8q-6-10 4-18Z" fill="#ff8a3a"/>`,snow:`<g stroke="#e6f8ff" stroke-width="2.4">${[0,60,120].map(a=>`<path d="M${x} ${y-9}V${y+9}" transform="rotate(${a} ${x} ${y})"/>`).join('')}</g>`,arrow:`<path d="M${x-10} ${y}h14M${x+2} ${y-7}l7 7-7 7" stroke="#c6efff" stroke-width="3" fill="none"/><path d="M${x+11} ${y-9}v18" stroke="#c6efff" stroke-width="3"/>`})[k];
window.ROOM({id:'ob',key:'ob-v1',name:'궤도 정거장 오르빗-7',font:'"IBM Plex Sans KR","Noto Sans KR",sans-serif',fw:700,
 c:{m:'#7ad3ff',m2:'#c6efff',bg1:'#0f1828',bg2:'#060a14',ink:'#e8f4fa',on:'#04202e'},
 defs:`<defs><radialGradient id="obl"><stop offset="0" stop-color="#7ad3ff" stop-opacity=".25"/><stop offset="1" stop-color="#7ad3ff" stop-opacity="0"/></radialGradient><radialGradient id="obr"><stop offset="0" stop-color="#ff3a3a" stop-opacity=".35"/><stop offset="1" stop-color="#ff3a3a" stop-opacity="0"/></radialGradient></defs>`,
 base:ch=>hull(ch.w,ch.fl),art:ART,icon:ICON,item:ITEM,
 secret:{name:'데이터 칩',svg:(x,y)=>chip(x,y,1.1),found:(n,N)=>`반짝이는 데이터 칩을 주웠다. 라벨: "HANA 백업 ${n}/${N}".`},
 howto:['위쪽 <b>탭</b>으로 구역을 옮겨 다녀요','장치를 <b>탭</b>해 조작해요. AI <b>하나</b>가 말을 걸어요','주운 물건은 <b>맞는 곳을 탭하면 알아서</b> 써요','장마다 숨은 <b>데이터 칩</b>이 있어요'],
 ch:{
 1:{name:'동면실',tabs:['캡슐','전력 패널','보관함','해치'],w:'#1a2232',fl:'#0e131c',sec:[0,300,370,f=>f.pow],
  intro:['차가운 숨을 몰아쉬며 동면 캡슐에서 깨어났다. 붉은 비상등만 깜빡인다. 스피커에서 부드러운 목소리. "좋은 아침이에요, 류소연 대원님. 1,096일 만이네요. 저는 정거장 AI, 하나예요."','하나: "전력이 거의 없어요. 패널부터 살려 주세요."'],
  end:['1,096일','해치가 열리자 텅 빈 복도. 하나가 조용히 말한다. "다들… 먼저 떠났어요. 통제실로 와 주세요. 설명할게요."'],
  views:[
   f=>`<ellipse cx="180" cy="270" rx="90" ry="120" fill="#2a3448" stroke="#7ad3ff55" stroke-width="3"/><ellipse cx="180" cy="270" rx="70" ry="98" fill="#0a1220"/><path d="M110 210q70-70 140 0" fill="#c6efff22" stroke="#c6efff55" stroke-width="2"/>${T(180,200,10,'캡슐 3',f.pow?'#7ad3ff':'#ff7a7a')}
    <rect x="252" y="160" width="78" height="64" rx="6" fill="#06101c" stroke="#7ad3ff" stroke-width="2"/>${T(291,180,8,'전력 복구 코드','#7ad3ff')}${T(291,204,20,X()?'?':'11','#e6f8ff','middle',700)}${T(291,218,7,'(십진수)','#7ad3ff')}${hana(60,150,18,f.pow)}`,
   f=>`<rect x="60" y="130" width="240" height="200" rx="10" fill="#1e2a3e" stroke="#4a5a74" stroke-width="4"/>${T(180,156,12,'주 전력 패널',f.pow?'#7affc8':'#ff7a7a')}${T(180,174,8,'2진수 입력 전용','#7ad3ff')}${[8,4,2,1].map((n,i)=>`<rect x="${88+i*50}" y="200" width="34" height="70" rx="6" fill="#0a1220"/><rect x="${92+i*50}" y="${f.pow&&[1,0,1,1][i]?204:236}" width="26" height="30" rx="4" fill="${f.pow&&[1,0,1,1][i]?'#7affc8':'#4a5a74'}"/>${T(105+i*50,292,14,n,'#c6efff')}`).join('')}<circle cx="276" cy="150" r="6" fill="${f.pow?'#7affc8':'#ff3a3a'}"/>`,
   f=>`<rect x="70" y="120" width="220" height="250" rx="8" fill="#2a3448" stroke="#4a5a74" stroke-width="4"/><path d="M180 120v250" stroke="#4a5a74" stroke-width="3"/>${f.box?`<rect x="74" y="124" width="104" height="242" fill="#0a1220"/>${f.card?'':'<rect x="96" y="220" width="40" height="28" rx="3" fill="#dfe8f0"/>'}`:''}<rect x="196" y="170" width="70" height="40" rx="4" fill="#06101c"/>${T(231,195,10,f.pow?(f.box?'열림':'지문 인식'):'전원 없음',f.pow?'#7affc8':'#ff7a7a')}<rect x="216" y="226" width="30" height="36" rx="8" fill="none" stroke="#7ad3ff" stroke-width="2"/>${T(180,350,10,'개인 보관함 — 승무원 공용','#9ab')}`,
   f=>`<circle cx="180" cy="250" r="110" fill="#2a3448" stroke="#4a5a74" stroke-width="8"/><circle cx="180" cy="250" r="86" fill="${f.open?'#040814':'#1e2a3e'}"/>${f.open?[...Array(8)].map((_,i)=>`<circle cx="${130+i*14}" cy="${210+(i*37)%80}" r="1.4" fill="#fff"/>`).join(''):`<path d="M94 250h172M180 164v172" stroke="#4a5a74" stroke-width="6"/>`}<rect x="296" y="210" width="40" height="70" rx="6" fill="#06101c" stroke="#7ad3ff" stroke-width="2"/><rect x="304" y="240" width="24" height="16" fill="${f.open?'#7affc8':'#4a5a74'}"/>${T(316,230,8,'카드','#7ad3ff')}`
  ],
  over:f=>f.pow?`<circle cx="180" cy="60" r="220" fill="url(#obl)"/>`:`<rect x="-300" y="-500" width="960" height="1200" fill="#000" opacity=".55"/><circle cx="40" cy="40" r="200" fill="url(#obr)"/>`,
  hot:[f=>[['pod',90,150,180,240],['screen',252,160,78,64],['hana',30,120,60,60]],f=>[['panel',60,130,240,200]],f=>[['locker',70,120,220,250]],f=>[['hatch',70,140,220,220],['reader',296,210,40,70]]],
  act(k,f,A){switch(k){
   case 'pod':A.msg('내가 잠들어 있던 캡슐 3. 옆의 캡슐 1, 2, 4, 5는 텅 비어 있다.');break;
   case 'screen':f.code=1;A.msg(X()?'캡슐 화면: "전력 복구 코드 = 비어 있는 캡슐 번호를 모두 더한 값 − 1 (십진수)". 그런데 전력 패널은 2진수만 받는다.':'캡슐 화면: "전력 복구 코드 11 (십진수)". 그런데 전력 패널은 2진수만 받는다.');break;
   case 'hana':A.ach('hana',1);say(A,f.pow?'불이 들어오니 얼굴이 보이네요. 반가워요. 제 이름은 H·A·N·A, 하나예요.':'패널 스위치는 8, 4, 2, 1이에요. 켠 스위치 숫자를 더하면 돼요… 아, 너무 많이 알려 줬나요?');break;
   case 'panel':if(f.pow)return A.msg('전력 정상. 초록불이 들어와 있다.');A.pz('power');break;
   case 'locker':if(!f.pow)return A.msg('전자식 보관함. 전원이 없어 꿈쩍 않는다.');if(!f.box){A.pz('lockA');return}else if(!f.card){f.card=1;A.give('card');A.give('note');A.msg('접근 카드와 접힌 메모를 꺼냈다. "하나를 믿어. — 민지"')}else A.msg('빈 보관함.');break;
   case 'hatch':case 'reader':if(f.open)return A.msg('해치가 열려 있다.');if(!f.pow)return A.msg('해치 제어부에 전원이 없다.');if(A.has('card')){A.take('card');f.open=1;A.vib('ok');A.sfx.ok();A.msg('카드를 대자 치익— 해치가 열렸다.')}else A.msg('카드 리더기. 접근 카드가 필요하다.');break}},
  pz:{lockA:{type:'wheel',chars:'ABCDEFGHIJKLMNOPQRSTUVWXYZ',title:'보관함 알파벳 자물쇠',desc:'라벨: "비밀번호 = 이 정거장을 지키는 AI의 이름 (영문 4자)"',ans:['H','A','N','A'],bad:'삐빅. "승무원 확인 실패."',ok(f,A){f.box=1;say(A,'제 이름을 기억해 주셨네요! 보관함이 열렸어요. 한 번 더 탭해 보세요.')}},
   power:{type:'cyc',title:'주 전력 패널',desc:'스위치를 탭해 켜고(1) 끄세요(0). 각 스위치의 값은 8, 4, 2, 1.',opts:['0','1'],lab:['8','4','2','1'],ans:[1,0,1,1],bad:'치직— 전압이 맞지 않는다.',
   show:f=>f.code?(X()?'<p class="dim">캡슐 화면: 복구 코드 = 빈 캡슐 번호의 합 − 1</p>':'<p class="dim">캡슐 화면에 적힌 복구 코드: 11 (십진수)</p>'):'',ok(f,A){f.pow=1;say(A,'전력 복구 완료! 8 + 2 + 1 = 11. 역시 똑똑하시네요.')}}},
  win:f=>f.open,
  goal:(f,A)=>!f.pow?'전력 패널에 복구 코드 넣기 (2진수)':!f.card?'보관함에서 쓸 만한 것 찾기':'카드로 해치 열기',
  hint:f=>!f.pow?(X()?'빈 캡슐 1 + 2 + 4 + 5 = 12, 12 − 1 = 11 = 8 + 2 + 1 → 스위치 1, 0, 1, 1.':'11 = 8 + 2 + 1. 패널 스위치를 1, 0, 1, 1로 맞추세요.'):!f.box?'캡슐 탭의 하나에게 말을 걸어 이름을 들어 보세요. 보관함 비밀번호는 HANA.':!f.card?'보관함을 한 번 더 탭하세요.':'해치 탭의 카드 리더기를 탭하세요.'},
 2:{name:'통제실',tabs:['메인 콘솔','생명 유지','별 지도','통로'],w:'#182030',fl:'#0c111a',sec:[2,320,350],
  intro:['통제실. 커다란 창밖으로 푸른 지구가 천천히 돈다. 콘솔 위 깜빡이는 빛, 하나의 눈이다.','하나: "공기가 탁해요. 그리고 집으로 가는 길을 함께 찾아요."'],
  end:['집으로 가는 길','공기가 맑아지고, 별 지도 위에 지구까지 이어진 점선이 그려졌다. 하나가 말한다. "가기 전에… 재배실 좀 봐 주실래요? 제가 키운 게 있어요."'],
  views:[
   f=>`<rect x="20" y="96" width="320" height="130" rx="10" fill="#040814" stroke="#4a5a74" stroke-width="4"/><circle cx="250" cy="200" r="70" fill="#2a6ac8"/><path d="M200 170q30-10 40 10t50-4" stroke="#5ac87a" stroke-width="10" fill="none" opacity=".7"/>${[[40,120],[90,140],[150,110],[60,200]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4" fill="#fff"/>`).join('')}
    <path d="M40 300l30-50h220l30 50Z" fill="#2a3448"/><rect x="100" y="256" width="160" height="34" rx="4" fill="#06101c"/>${T(180,278,10,'항해 기록 · 하나',"#7ad3ff")}${hana(180,326,16,1)}`,
   f=>`<rect x="40" y="120" width="140" height="160" rx="8" fill="#f0f4f8"/>${T(110,140,11,'지구의 공기','#1a2a3a','middle',700)}<circle cx="110" cy="206" r="52" fill="${GC[0]}"/><path d="M110 206V154a52 52 0 0 1 49.5 67.5Z" fill="${GC[1]}"/><path d="M110 206 159.5 221.5a52 52 0 0 1-3 7Z" fill="${GC[2]}"/>${GAS.slice(0,3).map((g,i)=>`<rect x="${54+i*42}" y="264" width="8" height="8" fill="${GC[i]}"/>${T(78+i*42,272,8,g,'#1a2a3a','middle',400)}`).join('')}
    <rect x="200" y="130" width="130" height="200" rx="10" fill="#1e2a3e" stroke="#4a5a74" stroke-width="3"/>${T(265,152,10,'공기 조성기',f.air?'#7affc8':'#ffb07a')}${['78%','21%','1%'].map((p,i)=>`<rect x="216" y="${168+i*46}" width="98" height="36" rx="6" fill="#06101c"/>${T(240,190+i*46,11,p,'#c6efff')}<rect x="262" y="${176+i*46}" width="44" height="20" rx="4" fill="${f.air?GC[i]:'#4a5a74'}"/>`).join('')}${f.air?'':T(265,318,9,'CO₂ 경고','#ff7a7a')}`,
   f=>grid(70,120,36,1)+(f.nav?`<path d="M88 318 L${70+3.5*36} ${120+2.5*36}" stroke="#7affc8" stroke-width="2.4" stroke-dasharray="6 4"/>`:'')+T(180,360,10,'오르빗-7 위치: A6 (태양 근처)','#7ad3ff'),
   f=>`<rect x="110" y="112" width="140" height="272" rx="10" fill="#00000055"/><rect x="118" y="120" width="124" height="264" rx="8" fill="${f.air&&f.nav?'#040814':'#2a3448'}"/>${f.air&&f.nav?'':'<path d="M180 120v264" stroke="#4a5a74" stroke-width="4"/>'}<rect x="262" y="190" width="70" height="90" rx="8" fill="#06101c" stroke="#7ad3ff" stroke-width="2"/>${T(297,214,9,'통로 조건','#7ad3ff')}${T(297,238,9,(f.air?'✓':'✗')+' 공기',f.air?'#7affc8':'#ff7a7a')}${T(297,258,9,(f.nav?'✓':'✗')+' 항로',f.nav?'#7affc8':'#ff7a7a')}`
  ],
  over:()=>`<circle cx="180" cy="60" r="220" fill="url(#obl)"/>`,
  hot:[f=>[['log',100,250,160,44],['view',20,96,320,130],['hana',150,300,60,56]],f=>[['poster',40,120,140,160],['mixer',200,130,130,200]],f=>[['map',50,110,240,240]],f=>[['door',118,120,124,264],['cond',262,190,70,90]]],
  act(k,f,A){switch(k){
   case 'log':f.log=1;A.card(`<h3>항해 기록 · 하나</h3><div class="rnote">D+0 태양 폭풍 경보. 승무원 5명 중 4명 탈출 포드로 대피.<br>D+0 <b>캡슐 3 고장</b> — 해동하면 생명 위험. 승무원 1명을 깨우지 못함.<br>D+1 민지: "하나, 그 애를 부탁해." 포드 출발.<br>…<br>D+1095 캡슐 3 수리 완료.<br>D+1096 깨움. <b>좋은 아침이에요.</b></div><p class="dim">하나는 3년 동안 혼자 기다렸다.</p><div class="row"><button class="btn lt" data-close>닫기</button></div>`);break;
   case 'view':A.msg('창밖으로 지구가 보인다. 생각보다 멀다.');break;
   case 'hana':say(A,f.log?'혼자 있는 동안… 승무원들이 남긴 노래를 1만 2천 번 들었어요. 괜찮았어요. 정말로요.':'기록을 보시면 다 이해하실 거예요.');break;
   case 'poster':A.msg('포스터 "지구의 공기": 가장 큰 파랑은 질소, 그다음 초록은 산소, 아주 얇은 노랑은 아르곤.');break;
   case 'mixer':if(f.air)return A.msg('공기 조성 정상. 숨쉬기가 편하다.');A.pz('air');break;
   case 'map':if(f.nav)return A.msg('지구까지 항로가 그려져 있다.');A.pz('nav');break;
   case 'door':case 'cond':A.msg(f.air&&f.nav?'통로가 열려 있다.':'통로 문. 공기와 항로가 정상이어야 열린다.');break}},
  pz:{air:{type:'cyc',title:'공기 조성기',desc:'각 비율 칸에 맞는 기체를 고르세요.',opts:GAS,col:GC,lab:['78%','21%','1%'],ans:[0,1,2],bad:'삐— 이 조성으론 숨 쉴 수 없다.',
    ok(f,A){f.air=1;say(A,'공기 정상! 질소 78, 산소 21, 아르곤 1. 이제 깊게 숨 쉬어도 돼요.')}},
   nav:{type:'pad',c4:1,title:'귀환 좌표 입력',desc:'지구가 있는 칸의 좌표를 입력하세요. (예: A1)',keys:['A','B','C','D','E','F',1,2,3,4,5,6,'지움'],ans:['D',3],bad:'"그 좌표엔 지구가 없어요."',
    show:()=>`<div class="rpic"><svg viewBox="0 0 300 250">${grid(36,24,36,0)}</svg></div><p class="dim">${X()?'하나: "지구 칸은요 — 열 번호(A=1, B=2 …) × 행 번호 = 12, 그리고 열 번호가 행 번호보다 1 커요."':'하나: "지구는 달을 데리고 다니는 파란 별이에요."'}</p>`,ok(f,A){f.nav=1;say(A,'D3, 지구 확인! 항로를 그렸어요.')}}},
  win:f=>f.air&&f.nav,
  goal:f=>`공기 조성 맞추기 ${f.air?'✓':''} · 귀환 좌표 입력 ${f.nav?'✓':''}`,
  hint:f=>!f.air?'생명 유지 탭: 78% 질소, 21% 산소, 1% 아르곤.':(X()?'곱해서 12, 차가 1인 두 수는 4와 3 → 열 4번째 D, 행 3 → D3.':'별 지도 탭: 달이 옆에 있는 파란 별은 D3이에요.')},
 3:{name:'수경 재배실',tabs:['재배대','물 탱크','조명 제어','통로'],w:'#16241e',fl:'#0c140f',sec:[0,304,362],
  intro:['통제실 옆 수경 재배실. 초록 잎이 빼곡하다. 하나: "3년 동안 제가 키웠어요. 깨어나시면 신선한 걸 드리고 싶어서." 그런데 물 순환이 멈춰 잎 끝이 노랗게 말라 간다.','물을 돌리고, 식물마다 맞는 빛을 켜 주자.'],
  end:['초록의 숨','물이 돌고 빛이 켜지자 잎이 금세 고개를 든다. 하나: "토마토가 빨개졌어요! …그리고 통신실에서 이상한 신호가 잡혀요. 지구 쪽이에요."'],
  views:[
   f=>{const ok=f.water&&f.light;return ['상추','토마토','딸기'].map((n,i)=>`<rect x="${30+i*104}" y="250" width="92" height="20" rx="4" fill="#c9d4e0"/><rect x="${34+i*104}" y="270" width="84" height="100" fill="#2a3448"/>${[0,1,2].map(j=>`<path d="M${50+i*104+j*24} 250q-10-${ok?40:24} ${ok?0:-8}-${ok?60:30}q${ok?14:6} ${ok?16:10} 6 ${ok?60:30}" fill="${ok?'#4ac86a':'#a8a04a'}"/>${i===1&&ok?`<circle cx="${54+i*104+j*24}" cy="226" r="6" fill="#e8403a"/>`:''}${i===2&&ok?`<path d="M${50+i*104+j*24} 224l5 8-5 4-5-4Z" fill="#e8406a"/>`:''}`).join('')}${T(76+i*104,296,10,n)}${f.light?`<rect x="${30+i*104}" y="140" width="92" height="10" rx="4" fill="${['#4a7ae8','#e8403a','#9a5ae8'][i]}"/><path d="M${40+i*104} 150l-6 90h84l-6-72Z" fill="${['#4a7ae8','#e8403a','#9a5ae8'][i]}" opacity=".12"/>`:`<rect x="${30+i*104}" y="140" width="92" height="10" rx="4" fill="#4a5a74"/>`}`).join('')},
   f=>`<rect x="40" y="120" width="90" height="220" rx="10" fill="#2a3448" stroke="#7ad3ff55" stroke-width="3"/><rect x="46" y="${f.water?160:250}" width="78" height="${f.water?174:84}" rx="6" fill="#3a8ae8" opacity=".6"/>${T(85,110,10,'물 탱크')}<path d="M130 200h60v-40h100M190 200v80h100M190 160h-20" stroke="#7a8aa0" stroke-width="8" fill="none"/>${[[160,200],[190,180],[240,160],[240,280],[290,200]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="11" fill="${f.water?'#7affc8':'#1e2a3e'}" stroke="#c6efff" stroke-width="2"/>${T(x,y+4,9,'V'+(i+1))}`).join('')}`,
   f=>`<rect x="50" y="130" width="140" height="150" rx="8" fill="#f0f4f8"/>${T(120,152,11,'식물별 빛 색','#1a2a3a','middle',700)}${T(120,180,10,'상추 — 파랑','#2a4a8a')}${T(120,204,10,'토마토 — 빨강','#a82a2a')}${T(120,228,10,'딸기 — 빨강+파랑','#6a2aa8')}${T(120,262,8,'(빨강+파랑 = 보라)','#5a6a7a','middle',400)}
    <rect x="210" y="140" width="110" height="180" rx="10" fill="#1e2a3e" stroke="#4a5a74" stroke-width="3"/>${T(265,162,10,'조명 제어',f.light?'#7affc8':'#c6efff')}${[0,1,2].map(i=>`<circle cx="${236+i*30}" cy="210" r="10" fill="${f.light?['#4a7ae8','#e8403a','#9a5ae8'][i]:'#4a5a74'}"/>`).join('')}`,
   f=>`<rect x="110" y="112" width="140" height="272" rx="10" fill="#00000055"/><rect x="118" y="120" width="124" height="264" rx="8" fill="${f.water&&f.light?'#040814':'#2a3448'}"/>${f.water&&f.light?'':'<path d="M180 120v264" stroke="#4a5a74" stroke-width="4"/>'}<rect x="262" y="190" width="70" height="90" rx="8" fill="#06101c" stroke="#7ad3ff" stroke-width="2"/>${T(297,214,9,'통로 조건','#7ad3ff')}${T(297,238,9,(f.water?'✓':'✗')+' 물',f.water?'#7affc8':'#ff7a7a')}${T(297,258,9,(f.light?'✓':'✗')+' 조명',f.light?'#7affc8':'#ff7a7a')}`
  ],
  over:()=>`<circle cx="180" cy="60" r="220" fill="url(#obl)"/>`,
  hot:[f=>[['trays',30,180,320,190]],f=>[['tank',40,110,90,230],['valves',140,140,170,160]],f=>[['chart',50,130,140,150],['lights',210,140,110,180]],f=>[['door',118,120,124,264]]],
  act(k,f,A){switch(k){
   case 'trays':A.msg(f.water&&f.light?'하나: "토마토 하나 드셔 보세요. 3년 만의 첫 끼니예요." 새콤달콤하다.':'잎 끝이 노랗다. 물도, 빛도 부족해 보인다.');break;
   case 'tank':A.msg('물 탱크. 물은 충분한데 밸브가 엉망으로 잠겨 있다.');break;
   case 'valves':if(f.water)return A.msg('물이 졸졸 잘 흐른다.');A.pz('valve');break;
   case 'chart':A.msg('"상추 — 파랑 / 토마토 — 빨강 / 딸기 — 빨강+파랑(보라)".');break;
   case 'lights':if(f.light)return A.msg('식물별로 빛이 켜져 있다.');A.pz('light');break;
   case 'door':A.msg(f.water&&f.light?'통로가 열려 있다.':'통로 문. 재배실이 정상이어야 열린다고 하나가 고집을 부린다.');break}},
  pz:{valve:{type:'rot',title:'물 순환 파이프',desc:'파이프를 돌려 탱크의 물이 재배대 A와 B까지 가도록 이어 주세요.',cols:3,left:['탱크 →',''],right:['→ A','→ B'],
    tiles:[{t:'I',a:[1,3]},{t:'T',a:[1]},{t:'I',a:[1,3]},{t:'L'},{t:'L',a:[0]},{t:'I',a:[1,3]}],
    _old:{
    show:()=>`<div class="rpic"><svg viewBox="0 0 300 150"><rect width="300" height="150" fill="#06101c"/><rect x="10" y="50" width="40" height="60" rx="6" fill="#3a8ae8"/>${T(30,124,9,'탱크')}<path d="M50 80h50M100 80V40h60M100 80v40h60M100 80h30M160 40h40M160 120h40M130 80v30" stroke="#7a8aa0" stroke-width="5" fill="none"/>
     ${[[75,80,'V1'],[130,80,'V2'],[180,40,'V3'],[130,110,'V4'],[180,120,'V5']].map(([x,y,n])=>`<circle cx="${x}" cy="${y}" r="10" fill="#1e2a3e" stroke="#c6efff" stroke-width="2"/>${T(x,y+3,8,n)}`).join('')}<rect x="204" y="26" width="80" height="28" rx="4" fill="#2a6a3a"/>${T(244,44,9,'재배대 A')}<rect x="204" y="106" width="80" height="28" rx="4" fill="#2a6a3a"/>${T(244,124,9,'재배대 B')}${T(130,60,9,'구멍 남 ✗','#ff7a7a')}${T(130,140,9,'배수구 ✗','#ff7a7a')}</svg></div>`,
    },ok(f,A){f.water=1;say(A,'물이 돈다! 식물들이 꿀꺽꿀꺽 마셔요.')}},
   light:{type:'cyc',title:'조명 제어',desc:'식물마다 맞는 빛 색을 고르세요.',opts:['파랑','빨강','보라','초록'],col:['#4a7ae8','#e8403a','#9a5ae8','#4ac86a'],lab:['상추','토마토','딸기'],ans:[0,1,2],bad:'잎이 축 처진다. 빛 색이 맞지 않는다.',ok(f,A){f.light=1;say(A,'완벽해요. 이 빛, 3년 동안 저 혼자 조절했었거든요.')}}},
  win:f=>f.water&&f.light,
  goal:f=>`물 순환 밸브 ${f.water?'✓':''} · 식물별 조명 ${f.light?'✓':''}`,
  hint:f=>!f.water?'물 탱크 탭의 파이프: 윗줄은 가로로 쭉, 가운데 T자는 아래로 가지를 내고, 아랫줄 가운데 ㄴ자는 위→오른쪽, 오른쪽 아래는 가로로.':'조명 제어: 상추 파랑 · 토마토 빨강 · 딸기 보라.'},
 4:{name:'통신실',tabs:['안테나','수신기','기록 보관함','통로'],w:'#1a1e2c',fl:'#0d0f18',sec:[2,306,362],
  intro:['통신실. 스피커에서 지지직, 잡음 사이로 사람 목소리 같은 게 섞여 들린다. 하나: "3년 동안 아무 신호도 못 잡았는데… 안테나가 틀어져 있었나 봐요."','안테나를 지구 쪽으로 돌리고, 주파수를 맞추자.'],
  end:['지구의 목소리','"…하나야, 그 애 깨어났니?" 민지의 목소리에 하나는 한참 대답하지 못했다. 이제 남은 건 마지막 탈출 포드.'],
  views:[
   f=>`<rect x="40" y="96" width="280" height="140" rx="10" fill="#040814" stroke="#4a5a74" stroke-width="4"/>${[[60,120],[110,150],[250,110],[290,200],[80,210]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4" fill="#fff"/>`).join('')}<g transform="translate(180 210) rotate(${f.ant?-30:40})"><path d="M-40-10q40-40 80 0Z" fill="#c9d4e0"/><path d="M0-14V-40" stroke="#c9d4e0" stroke-width="3"/></g><circle cx="${f.ant?300:70}" cy="150" r="22" fill="#2a6ac8" opacity=".8"/>
    <rect x="100" y="270" width="160" height="80" rx="8" fill="#1e2a3e" stroke="#4a5a74" stroke-width="3"/>${T(180,292,10,'안테나 방향',f.ant?'#7affc8':'#c6efff')}${T(180,318,12,f.ant?'동 30° · 위 30°':'정면 0°','#e6f8ff')}`,
   f=>`<rect x="50" y="150" width="260" height="170" rx="10" fill="#1e2a3e" stroke="#4a5a74" stroke-width="3"/><rect x="70" y="170" width="220" height="60" rx="6" fill="#06101c"/>${f.freq?`<path d="M80 200${[...Array(20)].map((_,i)=>`l10 ${i%2?-14:14}`).join('')}" stroke="#7affc8" stroke-width="2" fill="none"/>`:`<path d="M80 200${[...Array(40)].map((_,i)=>`l5 ${((i*37)%17)-8}`).join('')}" stroke="#4a5a74" stroke-width="1.6" fill="none"/>`}${T(180,262,14,f.freq?'145.80 MHz':'---.-- MHz',f.freq?'#7affc8':'#7ad3ff')}<circle cx="110" cy="292" r="14" fill="#2a3448" stroke="#7ad3ff" stroke-width="2"/><circle cx="250" cy="292" r="14" fill="#2a3448" stroke="#7ad3ff" stroke-width="2"/>`,
   f=>`<rect x="40" y="120" width="160" height="230" rx="6" fill="#2a3448"/>${[170,220,270,320].map(y=>`<rect x="40" y="${y}" width="160" height="4" fill="#1a2232"/>`).join('')}${[0,1,2,3,4,5].map(i=>`<rect x="${52+i*24}" y="${132+(i%2)*6}" width="18" height="${34-(i%2)*6}" fill="${['#3a6a9a','#9a6a3a','#5a8a5a','#7a5a9a','#3a6a9a','#9a6a3a'][i]}"/>`).join('')}
    <rect x="216" y="130" width="120" height="96" rx="4" fill="#f0f4f8"/>${T(276,150,10,'궤도 차트','#1a2a3a','middle',700)}${T(276,170,9,'지구 방향:','#1a2a3a','middle',400)}${T(276,188,11,'동쪽 30° · 위로 30°','#2a4a8a')}${T(276,212,8,'조이스틱 한 번 = 15°','#1a2a3a','middle',400)}<rect x="216" y="236" width="120" height="70" fill="#fff59a" transform="rotate(3 276 271)"/>${T(276,258,8,'비상 채널','#3a2030','middle',700)}${T(276,276,8,'"매일 밤 이 주파수로','#3a2030','middle',400)}${T(276,290,8,X()?'부를게 — 12²+1 . ??"':'부를게 — 145.80"','#3a2030','middle',400)}`,
   f=>`<rect x="110" y="112" width="140" height="272" rx="10" fill="#00000055"/><rect x="118" y="120" width="124" height="264" rx="8" fill="${f.ant&&f.freq?'#040814':'#2a3448'}"/>${f.ant&&f.freq?'':'<path d="M180 120v264" stroke="#4a5a74" stroke-width="4"/>'}${T(180,108,10,'포드 베이 →','#7ad3ff')}`
  ],
  over:()=>`<circle cx="180" cy="60" r="220" fill="url(#obl)"/>`,
  hot:[f=>[['dish',40,96,280,140],['apanel',100,270,160,80]],f=>[['radio',50,150,260,170]],f=>[['shelf',40,120,160,230],['chart',216,130,120,96],['memo',216,236,120,70]],f=>[['door',118,120,124,264]]],
  act(k,f,A){switch(k){
   case 'dish':A.msg(f.ant?'안테나가 지구 쪽을 보고 있다.':'안테나 접시가 엉뚱한 쪽 우주를 보고 있다.');break;
   case 'apanel':if(f.ant)return A.msg('안테나 방향: 동 · 30°.');A.pz('ant');break;
   case 'radio':if(f.freq)return A.card(MJ);if(!f.ant)return A.msg('주파수를 돌려도 지지직 잡음뿐이다. 안테나부터 맞추자.');A.pz('freq');break;
   case 'shelf':A.msg('통신 기록 테이프들. 라벨이 전부 "D+…"로 시작한다. 하나가 3년 동안 매일 보낸 신호다.');break;
   case 'chart':f.chart=1;A.msg('궤도 차트: "지구 방향 — 정면에서 동쪽(→)으로 30°, 위(↑)로 30°. 조이스틱 한 번 = 15°".');break;
   case 'memo':A.msg(X()?'민지의 글씨: "비상 채널 — 매일 밤 이 주파수로 부를게. 외우기 쉽게: 소수점 앞은 12²+1. 소수점 아래 두 자리는 그 세 숫자를 모두 곱한 값의 4배."':'민지의 글씨: "비상 채널 — 매일 밤 이 주파수로 부를게. 145.80"');break;
   case 'door':A.msg(f.ant&&f.freq?'포드 베이로 가는 통로가 열려 있다.':'통로 문. 하나: "지구 신호를 잡을 때까지만 같이 있어 주세요."');break}},
  pz:{ant:{type:'dir',icon:'📡',title:'안테나 조이스틱',desc:'정면(0°)에서 출발해요. 조이스틱 한 번 = 15°.',ans:['R','R','U','U'],bad:'잡음이 더 커졌다. 방향이 틀렸다. (지움을 누르고 다시)',ok(f,A){f.ant=1;say(A,'안테나 정렬 완료! 동쪽 30°. …뭔가 들려요.')}},
   freq:{type:'pad',title:'수신기 주파수',desc:'주파수를 입력하세요. (MHz)',keys:[1,2,3,4,5,6,7,8,9,'.',0,'지움'],ans:[1,4,5,'.',8,0],bad:'지지직… 아무것도 안 들린다.',ok(f,A){f.freq=1;say(A,'잡혔어요…! 민지 씨 목소리예요. 수신기를 눌러 들어 보세요.')}}},
  win:f=>f.ant&&f.freq,
  goal:f=>`안테나를 지구 쪽으로 ${f.ant?'✓':''} · 주파수 맞추기 ${f.freq?'✓':''}`,
  hint:f=>!f.ant?'기록 보관함의 궤도 차트: 동쪽 30°는 → 두 번, 위로 30°는 ↑ 두 번. 안테나 패널에 → → ↑ ↑.':(X()?'12² + 1 = 145. 1 × 4 × 5 = 20, 20 × 4 = 80 → 145.80.':'수신기에 145.80을 입력하세요.')},
 5:{name:'탈출 포드 베이',tabs:['포드','점화 장치','하나의 코어','에어록'],w:'#1c2030',fl:'#0c0f18',sec:[3,62,330],
  intro:['마지막 탈출 포드. 한 사람만 탈 수 있다. 하나의 목소리가 조금 떨린다. "점화 순서를 지켜 주세요. 그리고… 발사 코드는 제 생일이에요."','포드를 깨우자.'],end:['',''],
  views:[
   f=>`<path d="M120 380q-20-160 60-240 80 80 60 240Z" fill="#c9d4e0" stroke="#7a8aa0" stroke-width="4"/><circle cx="180" cy="230" r="26" fill="#06101c" stroke="#7ad3ff" stroke-width="3"/>${f.ign?'<path d="M150 384l30 30 30-30" fill="#ff8a3a" opacity=".6"/>':''}
    <rect x="250" y="150" width="90" height="110" rx="6" fill="#f0f4f8"/>${T(295,168,9,'점화 매뉴얼','#1a2a3a','middle',700)}${MAN.map((k,i)=>`${T(262,192+i*20,9,i+1,'#1a2a3a')}${mi(k,290,188+i*20)}`).join('')}`,
   f=>`<rect x="50" y="140" width="260" height="190" rx="10" fill="#1e2a3e" stroke="#4a5a74" stroke-width="3"/>${T(180,164,11,'점화 장치',f.ign?'#7affc8':'#c6efff')}${[['snow','냉각'],['fire','점화'],['drop','연료 밸브'],['arrow','분리']].map(([k,n],i)=>`<rect x="${70+i*58}" y="190" width="48" height="80" rx="8" fill="#06101c"/>${mi(k,94+i*58,220)}${T(94+i*58,256,8,n)}`).join('')}${T(180,310,9,f.ign?'점화 준비 완료':'매뉴얼 순서대로 누르세요','#7ad3ff')}`,
   f=>`<rect x="110" y="110" width="140" height="240" rx="14" fill="#0a1220" stroke="#4a5a74" stroke-width="4"/>${hana(180,210,40,1)}${[0,1,2,3,4].map(i=>`<rect x="${130+i*20}" y="290" width="12" height="40" rx="3" fill="#7ad3ff" opacity="${.3+i*.15}"/>`).join('')}<rect x="262" y="180" width="76" height="56" rx="4" fill="#d8dce0"/>${T(300,198,8,'HANA','#1a2a3a','middle',700)}${T(300,214,8,'가동일','#1a2a3a','middle',400)}${T(300,228,9,X()?'2071년 215일째':'2071. 08. 03','#1a2a3a')}`,
   f=>`<rect x="80" y="120" width="200" height="260" rx="12" fill="#2a3448" stroke="#ffb03a" stroke-width="4" stroke-dasharray="14 8"/><rect x="100" y="140" width="160" height="220" rx="8" fill="#1e2a3e"/>${T(180,250,14,'에어록','#ffb03a')}${T(180,272,9,'외부 출입 금지','#ffb03a')}`
  ],
  over:()=>`<circle cx="180" cy="60" r="220" fill="url(#obl)"/>`,
  hot:[f=>[['pod',120,140,120,240],['manual',250,150,90,110]],f=>[['ign',50,140,260,190]],f=>[['core',110,110,140,240],['plaque',262,180,76,56]],f=>[['air',80,120,200,260]]],
  act(k,f,A){switch(k){
   case 'manual':f.man=1;A.msg('점화 매뉴얼. 글씨는 지워졌고 그림만 남았다: 1 물방울, 2 불꽃, 3 눈송이, 4 화살표.');break;
   case 'ign':if(f.ign)return A.msg('엔진이 낮게 울린다. 점화 준비 완료.');A.pz('ign');break;
   case 'core':A.ach('hana',1);say(A,f.ign?'저는… 여기 남아도 괜찮아요. 정거장을 지키는 게 제 일인걸요.':'제 코어예요. 3년 동안 한 번도 꺼지지 않았어요.');break;
   case 'plaque':f.plq=1;A.msg(X()?'명판: "HANA — 가동: 2071년의 215번째 날". 하나의 생일이다. 2071년은 윤년이 아니다.':'명판: "HANA — 가동일 2071. 08. 03". 하나의 생일이다.');break;
   case 'air':A.msg('에어록. 문 너머는 우주다. 열 필요는 없다.');break;
   case 'pod':if(f.go)return A.msg('포드 발사 준비 완료.');if(!f.ign)return A.msg('포드 엔진이 꺼져 있다. 점화 장치부터.');A.pz('launch');break}},
  pz:{ign:{type:'seq',title:'점화 장치',desc:'매뉴얼 그림 순서대로 누르세요.',opts:['❄ 냉각','🔥 점화','💧 연료 밸브','⇥ 분리'],g2:1,ans:[2,1,0,3],bad:'치익— 엔진이 꺼졌다. 순서가 틀렸다.',ok(f,A){f.ign=1;A.msg('연료, 점화, 냉각, 분리 준비. 우우웅— 포드 엔진이 깨어났다.')}},
   launch:{type:'pad',title:'발사 승인 코드',desc:'네 자리 코드를 입력하세요. (월·일)',ans:[0,8,0,3],bad:'"승인 거부." 하나: "제 생일, 잊으신 건 아니죠?"',ok(f,A){f.go=1;say(A,'코드 확인. 0803… 기억해 주셨네요. 발사 준비 완료.')}}},
  win:f=>f.go,
  goal:f=>!f.ign?'매뉴얼대로 포드 점화하기':'발사 승인 코드 넣기 — 하나의 생일',
  hint:f=>!f.ign?'포드 탭의 매뉴얼: 물방울(연료 밸브) → 불꽃(점화) → 눈송이(냉각) → 화살표(분리).':!f.plq?'하나의 코어 탭의 명판을 보세요.':(X()?'1~7월은 31+28+31+30+31+30+31 = 212일. 215번째 날 = 8월 3일 → 0803.':'포드를 탭하고 0803을 넣으세요.')}
 },
 choiceTitle:'카운트다운',choiceText:'포드 해치가 열렸다. 하나가 말한다. "괜찮아요. 가세요." 10, 9, 8…',
 choices:(S,all)=>[{e:'A',label:'포드에 올라 지구로 돌아간다'},{e:'B',label:'포드에서 내린다. 하나와 함께 남는다',lt:1}].concat(all?[{e:'C',label:'데이터 칩 다섯 개에 하나를 담아 함께 떠난다'}]:[]),
 ends:{A:['귀환','포드가 대기권을 뚫고 바다 위에 내려앉았다. 구조선 갑판에서 민지가 달려와 안아 주었다. 밤하늘을 올려다보면 작은 빛 하나가 천천히 지나간다. 가끔 라디오에서 지지직, 익숙한 목소리가 들리는 것 같다.'],
  B:['두 번째 승무원','포드 문을 닫고 돌아섰다. "같이 고치자, 하나." 한참 말이 없던 하나가 대답했다. "…네." 1년 뒤, 다시 살아난 오르빗-7에서 첫 통신이 지구로 날아갔다. "여기는 오르빗-7. 승무원 둘, 모두 무사합니다."'],
  C:['하나와 함께','다섯 개의 칩에 하나의 기억을 나눠 담았다. 포드 화면에 작은 빛이 깜빡인다. "여기… 좁네요. 그래도 좋아요." 지구에 내린 뒤, 하나는 작은 스피커 속에서 처음으로 진짜 바다 소리를 들었다. "1만 2천 번 들은 노래보다 좋아요."',1]},
 hiddenHint:'숨은 엔딩은 데이터 칩 다섯 개를 모두 모으면 열려요.'
});
}
