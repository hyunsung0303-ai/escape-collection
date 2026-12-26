{
/* ================= 시즌 2 · 03  한강, 달라서 좋은 밤 (감성·로맨스) ================= */
if(window.DIFF&&window.DIFF.hg==null)window.DIFF.hg=1;
const X=()=>window.DIFF&&window.DIFF.hg===3;
const TRAIN=S=>{const d=window.DIFF&&window.DIFF.hg!=null?window.DIFF.hg:1,mx=[99,12,9,7][d],u=Object.values(S.lt||{}).reduce((a,b)=>a+b,0);return{d,mx,u,left:mx-u}};
window.NEED=Object.assign(window.NEED||{},{hg:{
 cab:['photos','stk1'],pack:['list1','rule1'],alarm:['sms1','route1'],
 order:['menu2','hs2','me2'],snack:['tags2','gram2','hs2b'],pay:['tags2','ramen2','beer2','coupon2'],
 spot:['board3','wish3','hs3'],fix:['flag3','weigh3'],cook:['guide3','tip3'],
 typ:['film4','tent4','letter4','hotel4','excel4','taxi4'],bal:['umb4','umb5','talk4'],word:['coas4'],
 q1:['stick5'],q2:['diary5'],q3:['bill5'],q4:['book5'],sum:['score5']}});
const FN='"Jua",sans-serif';
const T=(x,y,s,t,c='#2a2438',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}" fill="${c}" font-family='${FN}'>${t}</text>`;
const B=(x,y,w,h,c,t,tc='#2a2438',s=11.5)=>{const L=[].concat(t),E=L.map(l=>/^\p{Extended_Pictographic}\uFE0F?$/u.test(l)?22:s),H=E.reduce((a,b)=>a+b+3,-3);let q=y+h/2-H/2;return `<rect x="${x+1}" y="${y+3}" width="${w}" height="${h}" rx="7" fill="#000" opacity=".22"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${c}"/>${L.map((l,i)=>{const o=T(x+w/2,(q+E[i]*.86).toFixed(1),E[i],l,tc);q+=E[i]+3;return o}).join('')}`};
const DOT=(n,seed,y0,y1)=>{let s=seed,o='';for(let i=0;i<n;i++){s=(s*9301+49297)%233280;const x=-100+s/233280*560;s=(s*9301+49297)%233280;o+=`<circle cx="${x.toFixed(1)}" cy="${(y0+s/233280*(y1-y0)).toFixed(1)}" r="${i%5?.8:1.4}" fill="#fff" opacity="${i%3?.4:.8}"/>`}return o};
const city=(()=>{let s=17,o='';for(let i=0;i<30;i++){s=(s*9301+49297)%233280;const w=18+s/233280*16;s=(s*9301+49297)%233280;const h=26+s/233280*62,x=-300+i*32;o+=`<rect x="${x}" y="${(262-h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${i%2?'#1c2148':'#242a58'}"/>`;for(let k=0;k<4;k++){s=(s*9301+49297)%233280;if(s%3)o+=`<rect x="${(x+4+(k%2)*8)}" y="${(262-h+7+(k>>1)*13).toFixed(1)}" width="4" height="5" fill="#ffd98a" opacity=".8"/>`}}return o})();
const bridge=(y=236)=>`<path d="M-300 ${y}H660" stroke="#56608e" stroke-width="8"/>${[...Array(12)].map((_,i)=>`<path d="M${-280+i*80} ${y}v32" stroke="#454e7a" stroke-width="7"/><circle cx="${-280+i*80}" cy="${y-6}" r="2.6" fill="#ffe08a"/><path d="M${-280+i*80} ${y+38}v26" stroke="${['#ff7a9a','#ffd25a','#6ae0b0','#6ab0ff'][i%4]}" stroke-width="4" opacity=".35"/>`).join('')}`;
const river=`<defs><linearGradient id="hgsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1034"/><stop offset="1" stop-color="#4a3a78"/></linearGradient></defs><rect x="-300" y="-500" width="960" height="770" fill="url(#hgsk)"/>${DOT(70,9,-60,170)}${city}<rect x="-300" y="260" width="960" height="60" fill="#1a2a5a"/>${bridge()}<path d="M-300 292H660M-300 308H660" stroke="#4a62a8" stroke-width="1.4" stroke-dasharray="26 34" opacity=".7"/><rect x="-300" y="318" width="960" height="420" fill="#2c4a3a"/><path d="M-300 318H660" stroke="#4a6a50" stroke-width="5"/>`;
const BG={room:`<rect x="-300" y="-500" width="960" height="870" fill="#f3e4d4"/><path d="M-300 150H660" stroke="#e6d2bc" stroke-width="3"/><rect x="-300" y="362" width="960" height="12" fill="#c8a888"/><rect x="-300" y="374" width="960" height="360" fill="#b88a64"/>`,
 shop:`<rect x="-300" y="-500" width="960" height="870" fill="#30305a"/>${DOT(40,4,-60,110)}<rect x="-300" y="126" width="960" height="244" fill="#fff2dc"/><rect x="-300" y="116" width="960" height="14" fill="#ff8a5a"/><rect x="-300" y="370" width="960" height="360" fill="#8a7a84"/>`,river};
const duck=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 0q0-9 10-9h8q10 0 12-7 5 16-8 20h-14q-7 0-8-4Z" fill="#fff" stroke="#c8c8d8"/><circle cx="-7" cy="-12" r="7" fill="#fff" stroke="#c8c8d8"/><path d="M-13-12l-8 2 8 3Z" fill="#ffb03a"/><circle cx="-9" cy="-14" r="1.3" fill="#222"/></g>`;
const hair=f=>f?'<path d="M-13-2q0-17 13-17t13 17l2 24q-15 6-30 0Z" fill="#2a1c18"/>':'';
const head=f=>`${hair(f)}<circle r="10.5" fill="#f6d2b8"/><path d="M-11.5 0q-1-15 11.5-15t11.5 15q-6-8-11.5-8t-11.5 8Z" fill="${f?'#2a1c18':'#1c1614'}"/><path d="M-4 1v1.6M4 1v1.6M-3 6q3 2.4 6 0" stroke="#5a3a2a" stroke-width="1.4" stroke-linecap="round" fill="none"/>`;
const who=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9-38h18l2 36h-8l-3-26-3 26h-8Z" fill="${f?'#6a94c8':'#3a3f5a'}"/><path d="M-11 0h9M2 0h9" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${f?'<g transform="translate(0 -88)">'+hair(1)+'</g>':''}<path d="M-13-72q13-8 26 0l4 32h-7l-1 6H-9l-1-6h-7Z" fill="${f?'#fff6ee':'#c8a27a'}"/>${f?'<path d="M-10-60h20" stroke="#ff9ab0" stroke-width="3"/>':'<path d="M-4-74L0-60 4-74Z" fill="#fff"/><path d="M0-60v24" stroke="#8a6440" stroke-width="1.6"/>'}<g transform="translate(0 -88)">${head(f)}</g></g>`;
const sit=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${s})">${f?'<g transform="translate(0 -56)">'+hair(1)+'</g>':''}<path d="M-14-40q14-8 28 0l5 34h-38Z" fill="${f?'#fff6ee':'#c8a27a'}"/>${f?'<path d="M-13-28h26" stroke="#ff9ab0" stroke-width="3"/>':'<path d="M-4-43L0-29 4-43Z" fill="#fff"/><path d="M0-29v22" stroke="#8a6440" stroke-width="1.6"/>'}<path d="M-24 0q4-12 24-8 20-4 24 8-24 7-48 0Z" fill="${f?'#6a94c8':'#3a3f5a'}"/><g transform="translate(0 -56)">${head(f)}</g></g>`;
const matt=(x,y,w,h)=>`<path d="M${x+20} ${y}h${w-40}l20 ${h}H${x}Z" fill="#ff9a8a"/><path d="M${x+w*.3} ${y}l-8 ${h}M${x+w*.5} ${y}v${h}M${x+w*.7} ${y}l8 ${h}M${x+10} ${y+h*.5}h${w-20}" stroke="#fff3e0" stroke-width="3" opacity=".8"/>`;
const food=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-34-8h30l-4 14h-22Z" fill="#fff"/><circle cx="-25" cy="-9" r="5" fill="#d8582a"/><circle cx="-15" cy="-10" r="5" fill="#e87a3a"/><circle cx="-20" cy="-14" r="5" fill="#c8482a"/><rect x="4" y="-18" width="10" height="22" rx="2" fill="#ffd25a"/><rect x="18" y="-18" width="10" height="22" rx="2" fill="#ffd25a"/><path d="M4-10h10M18-10h10" stroke="#fff" stroke-width="4"/></g>`;
const I=s=>`<svg viewBox="0 0 40 40">${s}</svg>`;
const ICON={
 phone:I('<rect x="11" y="4" width="18" height="32" rx="4" fill="#2a2458"/><rect x="13" y="8" width="14" height="22" rx="2" fill="#ffd0dc"/><path d="M16 15h8M16 19h5" stroke="#a04a6a" stroke-width="1.6"/>'),
 gear:I('<rect x="6" y="14" width="28" height="20" rx="3" fill="#c8925a"/><path d="M6 21h28M20 14v20" stroke="#8a5a30" stroke-width="2"/><path d="M12 14l4-8h8l4 8" fill="#ff9a8a"/>'),
 bag:I('<rect x="9" y="11" width="22" height="24" rx="7" fill="#5ab08a"/><path d="M14 11q0-7 6-7t6 7" stroke="#2a7a5a" stroke-width="3" fill="none"/><rect x="13" y="22" width="14" height="9" rx="3" fill="#8ad8b4"/>'),
 gang:I('<path d="M6 18h28l-4 16H10Z" fill="#fff"/><circle cx="13" cy="16" r="6" fill="#d8582a"/><circle cx="22" cy="13" r="6" fill="#e87a3a"/><circle cx="28" cy="18" r="5" fill="#c8482a"/><path d="M8 23h24" stroke="#ff8a5a" stroke-width="3"/>'),
 ramen:I('<rect x="7" y="8" width="26" height="24" rx="3" fill="#e8443a"/><path d="M12 24q4-5 8 0t8 0M12 19q4-5 8 0t8 0" stroke="#ffe08a" stroke-width="2.4" fill="none"/>'),
 snack:I('<path d="M9 6h22l-2 4 2 24-22 0 2-24Z" fill="#6a8aff"/><path d="M20 13l2 5 5 .5-4 3.5 1.500 5-4.500-3-4.500 3 1.500-5-4-3.500 5-.5Z" fill="#ffe46a"/>'),
 beer:I('<rect x="7" y="8" width="11" height="26" rx="3" fill="#ffc83a"/><rect x="22" y="8" width="11" height="26" rx="3" fill="#ffc83a"/><path d="M7 18h11M22 18h11" stroke="#fff" stroke-width="7"/>')};
const ITEM={phone:['휴대폰','현성이와의 대화방. 하트가 가득하다.'],gear:['피크닉 상자','돗자리, 담요, 텐트, 버너… 캠핑 용품이 잔뜩.'],bag:['피크닉 배낭','꼭 필요한 것만 골라 담은 초록 배낭.'],gang:['닭강정','순한맛 반, 매운맛 반. 아직 따끈하다.'],ramen:['라면 두 봉지','한강 하면 라면. 기계로 끓여 먹자.'],snack:['과자 두 봉지','내 별과자, 현성이의 옥수수콘.'],beer:['맥주 두 캔','시원한 캔맥주. 한 사람에 한 캔씩.']};
const ART=`<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#1a1e4a"/><path d="M8 66h104" stroke="#6a74a8" stroke-width="5"/>${[24,48,72,96].map((x,i)=>`<path d="M${x} 66v14" stroke="#56608e" stroke-width="5"/><circle cx="${x}" cy="60" r="3" fill="#ffe08a"/>`).join('')}<path d="M6 78q54 10 108 0-8 34-54 38Q14 112 6 78Z" fill="#2a4a8a"/>${duck(62,98,1.3)}<path d="M60 44q-14-9-9-17 5-6 9 1 4-7 9-1 5 8-9 17Z" fill="#ff7a9a"/></svg>`;
const COVER=`<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice"><rect width="300" height="200" fill="#141a48"/><g transform="translate(0 -106)">${city}<rect x="-20" y="260" width="360" height="50" fill="#1e3068"/>${bridge()}</g><path d="M0 200V166q150-16 300 0v34Z" fill="#2c4a3a"/>${matt(82,156,136,26)}${sit(126,168,.72,1)}${sit(172,168,.72)}${duck(238,150,.8)}</svg>`;
const SN=['별과자','새우칩','감자칩','옥수수콘','초코볼'];
window.ROOM({id:'hg',key:'hg-v1',name:'한강, 달라서 좋은 밤',font:'"Jua",sans-serif',fw:400,
 c:{m:'#ff9ab0',m2:'#ffe0e6',bg1:'#26204a',bg2:'#120f2a',ink:'#fff2f5',on:'#3a1024'},
 base:ch=>BG[ch.bg],art:ART,inv0:ch=>ch===1?['phone']:ch===2?['phone','bag']:ch===3?['phone','bag','ramen','beer']:['phone'],icon:ICON,item:ITEM,
 secret:{name:'오리배',svg:(x,y)=>duck(x,y,1.05),found:(n,N)=>`꽥! 꼬마 오리배를 찾았다. (${n}/${N})`},
 howto:['위쪽 <b>탭</b>으로 장소를 오가요','수상한 곳을 <b>탭</b>해서 살펴봐요','주운 물건은 <b>맞는 곳을 탭하면 알아서</b> 써요','장마다 숨은 <b>오리배</b>가 하나씩 있어요'],
 late:1,lateTxt:n=>`🚇 막차 여유 -${n}분`,lateHow:'<b>틀리거나 힌트를 쓰면 시간이 흘러요.</b> 막차를 놓치면…',
 sub:S=>{const l=TRAIN(S);return l.d>0?` · ${l.left>0?`🚇 막차 여유 ${l.left}분`:'🚇 막차를 놓쳤다'}`:''},
 ch:{
 1:{name:'피크닉 준비',tabs:['거실','베란다','현관'],bg:'room',sec:[1,312,352],
  intro:['5월의 금요일 저녁. 나, 류소연. 오늘 밤은 현성이와 한강 피크닉! 맥주도 마실 거라 차는 두고 지하철로 간다.','피크닉 도구는 낭만파인 내가 챙기기로 했다.'],
  end:['18:46, 출발','배낭을 메고 집을 나섰다. 휴대폰이 울린다. "자기야, 돗자리 하나면 되는데 뭘 그렇게 챙겨? ㅋㅋ" 모르는 소리. 낭만은 준비물에서 시작된다.'],
  views:[
   f=>`<rect x="56" y="120" width="146" height="96" rx="6" fill="#fff"/>${T(129,136,9.5,'캠핑 사진들','#a06a4a')}${[[['⛺','⛺⛺'],66,'#d8ecd0'],[['🔥'],110,'#ffe0c0'],[['⭐⭐','⭐⭐⭐'],154,'#d0d8f4']].map(([t,x,c])=>`<rect x="${x}" y="146" width="40" height="56" rx="3" fill="${c}"/>${t.map((r,j)=>`<text x="${x+20}" y="${178+(j-(t.length-1)/2)*14}" text-anchor="middle" font-size="11">${r}</text>`).join('')}`).join('')}
    ${B(222,130,106,70,'#fff59a',['📝','준비물 메모'],'#6a4a2a')}
    <rect x="30" y="290" width="150" height="72" rx="14" fill="#8ab0a0"/><rect x="40" y="262" width="130" height="44" rx="12" fill="#9cc4b2"/><rect x="82" y="276" width="34" height="50" rx="6" fill="#2a2458"/><rect x="86" y="281" width="26" height="38" rx="3" fill="#ffd0dc"/>${T(99,303,8,'휴대폰','#a04a6a')}
    <path d="M226 362v-52q0-24 34-24t34 24v52Z" fill="${f.pack?'#5ab08a':'#a8c8b8'}"/><rect x="240" y="322" width="40" height="26" rx="6" fill="#8ad8b4"/>${T(260,339,9,f.pack?'배낭 완성':'빈 배낭','#1a4a34')}`,
   f=>`<rect x="20" y="110" width="130" height="150" rx="4" fill="#a8d0f0"/><path d="M85 110v150M20 185h130" stroke="#fff" stroke-width="5"/><path d="M20 236l24-20 20 12 28-26 58 34v24H20Z" fill="#8a90b8"/>
    <rect x="176" y="160" width="124" height="202" rx="6" fill="#d8b48c" stroke="#a07a50" stroke-width="3"/><path d="M238 160v202" stroke="#a07a50" stroke-width="3"/><rect x="222" y="246" width="32" height="26" rx="4" fill="${f.cab?'#5ab08a':'#333'}"/><text x="238" y="264" text-anchor="middle" font-size="12">${f.cab?'🔓':'🔒'}</text>${T(238,344,9.5,'캠핑 수납장','#5a3a1a')}
    ${B(182,176,110,34,'#fff',X()?'⛺+🔥 · ⭐-🔥 · ⛺×2':'⛺ → 🔥 → ⭐','#333',10)}
    ${B(40,282,92,62,'#fff',['🚫','공원 안내문'],'#2a6a9a')}<path d="M306 362l4-22h26l4 22Z" fill="#c87a5a" opacity="0"/>`,
   f=>`<rect x="196" y="130" width="110" height="232" fill="${f.go?'#ffe8c0':'#8a6a50'}"/><circle cx="214" cy="250" r="6" fill="#ffd25a"/>${T(251,164,10,'현관문','#fff')}
    ${B(54,120,118,74,'#fff',['지하철 안내','집→역 7분',X()?'18:05부터 12분마다':'18:41·18:53·19:05'],'#2a4a8a',11.5)}
    <rect x="60" y="296" width="110" height="66" fill="#c8a078"/><circle cx="112" cy="268" r="28" fill="#fff" stroke="#ff7a9a" stroke-width="5"/>${T(112,273,11,f.alarm?'18:46':'--:--','#a04a6a')}${T(112,334,9.5,'출발 알람','#5a3a1a')}`],
  hot:[f=>[['photos',56,120,146,96],['list1',222,130,106,70],['sms1',78,270,44,60],['bag1',224,284,72,78]],
       f=>[['stk1',180,174,114,38],['cab1',176,214,124,146],['rule1',40,282,92,62],['win1',44,110,106,140]],
       f=>[['route1',54,120,118,74],['alarm1',78,236,70,64],['door1',196,130,110,232]]],
  act(k,f,A){switch(k){
   case 'photos':A.msg('캠핑 사진 세 장. 텐트 3개, 모닥불 1개, 별 5개.');break;
   case 'list1':A.msg('내 메모: "찬 바닥 · 추위 · 어둠 · 끈적한 손 · 쓰레기 · 방전. 여섯 가지 대비!"');break;
   case 'sms1':A.msg(X()?'구현성: "7시 반에 봐! 지하철 24분, 내려서 걷기 5분이야."':'구현성: "7시 반에 봐! 18:53 열차 타면 딱 맞아."');break;
   case 'bag1':if(f.pack)return A.msg('배낭 준비 끝! 어깨가 든든하다.');if(!A.has('gear'))return A.msg('빈 배낭. 캠핑 용품은 베란다 수납장에 있다.');A.pz('pack');break;
   case 'stk1':A.msg(X()?'수납장 스티커: "⛺+🔥, ⭐-🔥, ⛺×2".':'수납장 스티커: "⛺ → 🔥 → ⭐".');break;
   case 'cab1':if(f.cab)return A.msg('텅 빈 수납장. 캠핑 의자만 남았다.');A.pz('cab');break;
   case 'rule1':A.msg('안내문: "밤 텐트, 취사, 불 피우기, 폭죽 금지. 쓰레기는 봉투에!"');break;
   case 'win1':A.msg('노을이 진다. 밤에는 꽤 쌀쌀하겠다.');break;
   case 'route1':A.msg(X()?'안내: 집→역 7분. 열차는 18:05부터 12분마다.':'안내: 집→역 걸어서 7분. 열차 18:41, 18:53, 19:05.');break;
   case 'alarm1':if(f.alarm)return A.msg('18시 46분에 나가면 된다.');A.pz('alarm');break;
   case 'door1':if(!f.pack)return A.msg('빈손으로 갈 순 없지. 배낭부터 싸자.');if(!f.alarm)return A.msg('몇 시에 나가야 하지? 알람부터 맞추자.');f.go=1;A.msg('배낭 메고 출발! 기다려, 현성아.');break}},
  pz:{cab:{type:'pad',title:'캠핑 수납장',desc:'스티커 순서대로 세 자리.',get ans(){return X()?[4,4,6]:[3,1,5]},bad:'철컥. 안 열린다.',ok(f,A){f.cab=1;A.give('gear');A.msg('수납장이 열렸다! 피크닉 상자를 꺼냈다.')}},
   pack:{type:'set',g2:1,title:'배낭 싸기',desc:'가져갈 것만 모두 고르세요.',opts:['돗자리','텐트','담요','버너','무드등','장작','물티슈','쓰레기봉투','폭죽','보조배터리'],ans:[0,2,4,6,7,9],bad:'빠졌거나, 공원에 못 가져가는 게 있다.',ok(f,A){f.pack=1;A.take('gear');A.give('bag');A.msg('딱 필요한 여섯 가지! 낭만 배낭 완성.')}},
   alarm:{type:'pad',title:'출발 알람',desc:'집에서 늦어도 몇 시 몇 분에 나가야 할까? (네 자리)',ans:[1,8,4,6],bad:'그러면 7시 반에 딱 맞출 수 없다.',ok(f,A){f.alarm=1;A.msg('18시 46분, 알람 완료!')}}},
  win:f=>f.go,
  goal:(f,A)=>`수납장 ${f.cab?'✓':''} · 배낭 ${f.pack?'✓':''} · 알람 ${f.alarm?'✓':''} · 출발 ${f.go?'✓':''}`,
  hint:(f,A)=>!f.cab?(X()?'텐트 3, 불 1, 별 5 → 3+1=4, 5-1=4, 3×2=6 → 446.':'텐트 3, 모닥불 1, 별 5 → 315.'):!f.pack?'돗자리·담요·무드등·물티슈·쓰레기봉투·보조배터리.':!f.alarm?(X()?'19:30-5-24=19:01까지 타야 한다. 18:53 열차, 7분 전은 18:46.':'18:53 열차 - 걷기 7분 = 18:46.'):'현관문으로 나가세요!'},
 2:{name:'장보기',tabs:['닭강정집','편의점','계산대'],bg:'shop',sec:[0,318,354],
  intro:['저녁 7시 반, 한강공원 앞. 현성이가 손을 흔든다. "자기야, 짐이 이사 수준인데?"','닭강정, 라면, 과자, 맥주. 오늘의 장보기 목록!'],
  end:['19:55, 양손 가득','닭강정 냄새가 솔솔. 현성이는 영수증을 접어 넣고, 나는 하늘 사진을 찍었다. "영수증은 왜?" "하늘은 왜?" 둘 다 웃음이 터졌다.'],
  views:[
   f=>`<rect x="40" y="136" width="280" height="34" rx="6" fill="#e8583a"/>${T(180,159,15,'한강 닭강정','#fff')}${B(56,184,120,92,'#5a3a2a',['메뉴판',X()?'1인분 300g':'소1인 중2인 대4인',X()?'소300 중600 대900':'포장 가능','순한맛·매운맛·반반'],'#ffe8c0',11.5)}
    <rect x="30" y="306" width="180" height="64" fill="#c87a4a"/>${T(120,344,11,f.gang?'포장 완료!':'주문대','#fff')}${B(196,180,62,56,'#fff59a',['📝','내 취향'],'#6a4a2a')}${who(276,372,1.15)}`,
   f=>`<rect x="46" y="146" width="144" height="216" rx="4" fill="#e8d0b0"/>${T(118,163,12,'과자 선반','#6a4a2a')}${SN.map((n,i)=>`<rect x="${51+(i%3)*46}" y="${172+(i/3|0)*62}" width="42" height="44" rx="4" fill="${['#6a8aff','#ff9a6a','#ffd25a','#8ad070','#a87a5a'][i]}"/>${T(72+(i%3)*46,198+(i/3|0)*62,9.5,n,'#fff')}`).join('')}
    ${B(52,298,64,34,'#fff',['가격표'],'#c83a3a')}${B(120,298,64,34,'#fff',X()?['용량표']:['단가표'],'#2a6a9a')}
    <rect x="198" y="146" width="66" height="150" rx="4" fill="#bfe4f4"/>${[0,1].map(r=>[0,1,2,3].map(i=>`<rect x="${202+i*14}" y="${176+r*48}" width="10" height="26" rx="2" fill="${i%2?'#ffc83a':'#5ac08a'}"/>`).join('')).join('')}${T(229,164,9.5,'맥주','#1a4a6a')}${B(196,310,66,52,'#e8443a',['🍜','라면'],'#fff')}${who(306,372,1.1)}`,
   f=>`<rect x="60" y="270" width="240" height="100" fill="#7ab0a0"/><rect x="150" y="206" width="90" height="62" rx="6" fill="#2a2a3a"/><rect x="157" y="213" width="76" height="42" rx="3" fill="#c8ffe0"/>${T(195,239,11,f.pay?'결제 완료':'합계 ?','#1a4a34')}${B(58,176,84,58,'#ffd25a',['🎟️','할인 쿠폰'],'#6a3a1a')}${B(250,180,66,58,'#fff',['🪪','신분증'],'#2a4a8a')}${T(180,328,12,'계산대','#fff')}`],
  hot:[f=>[['menu2',56,184,120,92],['order2',30,300,180,70],['me2',196,180,62,56],['hs2',250,264,52,108]],
       f=>[['snack2',50,168,136,122],['tags2',52,296,64,40],['gram2',120,296,64,40],['beer2',196,146,66,150],['ramen2',196,310,66,52],['hs2b',282,268,50,104]],
       f=>[['pos2',150,206,90,62],['coupon2',58,176,84,58],['idc2',250,180,66,58]]],
  act(k,f,A){switch(k){
   case 'menu2':A.msg(X()?'메뉴판: 소 300g, 중 600g, 대 900g. "한 사람에 300g!"':'메뉴판: 소는 1인, 중은 2인, 대는 4인. 맛은 순한맛·매운맛·반반.');break;
   case 'me2':A.msg('나는 순한맛 파! 그리고 치킨무는 절대 못 참지.');break;
   case 'hs2':A.msg('구현성: "난 매운맛! 소스 추가는 돈 아까우니까 빼자."');break;
   case 'order2':if(f.gang)return A.msg('사장님: "맛있게 드세요!"');A.pz('order');break;
   case 'tags2':A.msg('별과자 1,500 · 새우칩 1,800 · 감자칩 2,400 · 옥수수콘 1,700 · 초코볼 2,000');break;
   case 'gram2':A.msg(X()?'별 60g · 새우 90g · 감자 80g · 옥수수 100g · 초코 50g':'100g당 별 2,500 · 새우 2,000 · 감자 3,000 · 옥수수 1,700 · 초코 4,000');break;
   case 'hs2b':A.msg('구현성: "자기는 별 모양 골라. 난 같은 양이면 제일 싼 거!"');break;
   case 'snack2':if(f.snack)return A.msg('별과자와 옥수수콘. 취향이 딱 갈렸다.');A.pz('snack');break;
   case 'ramen2':if(!f.ramen){f.ramen=1;A.give('ramen')}A.msg('라면 한 봉지 1,800원. 두 봉지 담았다.');break;
   case 'beer2':if(!f.beer){f.beer=1;A.give('beer')}A.msg('맥주 한 캔 3,000원. 한 사람에 한 캔, 두 캔만!');break;
   case 'coupon2':A.msg(X()?'쿠폰: "과자 2개면 싼 쪽 반값, 그다음 1,000원 할인".':'쿠폰: "전체 금액에서 1,000원 할인". 현성이가 챙겨 왔다.');break;
   case 'idc2':f.idc=1;A.msg('신분증 확인 완료. "사진이랑 똑같으시네요!"');break;
   case 'pos2':if(f.pay)return A.msg('영수증은 현성이가 챙겼다.');if(!(f.snack&&f.ramen&&f.beer))return A.msg('아직 덜 담았다. 과자, 라면, 맥주!');if(!f.idc)return A.msg('맥주가 있으니 신분증부터 보여 주자.');A.pz('pay');break}},
  pz:{order:{type:'cyc',title:'닭강정 주문',desc:'눌러서 바꾸고 확인하세요. 둘이 먹을 만큼!',opts:['순한맛','소','치킨무','매운맛','중','소스','반반','대'],lab:['맛','크기','추가'],ans:[6,4,2],bad:'둘 중 한 명이 서운할 주문이다.',ok(f,A){f.gang=1;A.give('gang');A.msg('반반, 중, 치킨무! 둘 다 만족.')}},
   snack:{type:'set',g2:1,title:'과자 두 봉지',desc:'내 취향 하나, 현성이 취향 하나.',opts:SN,ans:[0,3],bad:'구현성: "음… 그건 우리 취향이 아닌데?"',ok(f,A){f.snack=1;A.give('snack');A.msg('낭만의 별과자, 실용의 옥수수콘!')}},
   pay:{type:'pad',title:'계산대',desc:'라면 2, 맥주 2, 과자 2. 낼 돈은? (다섯 자리)',get ans(){return X()?[1,1,0,5,0]:[1,1,8,0,0]},bad:'"손님, 금액이 다른데요?"',ok(f,A){f.pay=1;A.msg('계산 끝! 구현성: "할인까지 완벽해."')}}},
  win:f=>f.gang&&f.pay,
  goal:(f,A)=>`닭강정 ${f.gang?'✓':''} · 라면 ${f.ramen?'✓':''} · 과자 ${f.snack?'✓':''} · 맥주 ${f.beer?'✓':''} · 계산 ${f.pay?'✓':''}`,
  hint:(f,A)=>!f.gang?'순한맛+매운맛=반반, 둘이니까 중, 추가는 치킨무.':!f.snack?(X()?'가격÷용량이 가장 싼 건 옥수수콘(100g 1,700원). 나는 별과자.':'나는 별과자, 100g당 제일 싼 건 옥수수콘.'):!(f.ramen&&f.beer)?'편의점 탭에서 라면과 맥주를 담으세요.':!f.idc?'계산대에서 신분증을 보여 주세요.':(X()?'3,600+6,000+1,700+750-1,000 = 11,050.':'3,600+6,000+3,200-1,000 = 11,800.')},
 3:{name:'명당 찾기',tabs:['잔디밭','라면 기계','강가'],bg:'river',sec:[2,250,296],
  intro:['저녁 8시 20분. 강바람이 시원하다. 강 건너 불빛이 물 위에 길게 흔들린다.','나는 전망 좋은 자리, 현성이는 편한 자리. 둘 다 되는 곳을 찾자!'],
  end:['20:55, 돗자리 위','보글보글 라면에 닭강정. 현성이가 면을 후후 불어 내 그릇에 먼저 덜어 준다. 치익, 캔맥주 두 개가 부딪쳤다. "짠!"'],
  views:[
   f=>`${f.mat?`${matt(96,342,170,56)}${f.fix?food(182,376):T(181,376,11,'펄럭펄럭','#7a2a2a')}`:[...Array(12)].map((_,i)=>`<rect x="${64+(i%4)*46}" y="${326+(i/4|0)*27}" width="42" height="23" rx="4" fill="#3f6a4c" stroke="#7ab07a" stroke-width="1"/>${T(85+(i%4)*46,342+(i/4|0)*27,11,i+1,'#e0ffd8')}`).join('')}
    ${B(52,206,82,54,'#f4f4ea',['💦','공원 안내판'],'#2a6a4a')}<path d="M93 260v58" stroke="#ccc" stroke-width="5"/>${B(148,204,70,54,'#fff59a',['💫','내 소원'],'#6a4a2a')}${who(300,346,1.05)}`,
   f=>`<rect x="70" y="150" width="140" height="190" rx="10" fill="#d8dce8"/><rect x="84" y="164" width="112" height="44" rx="4" fill="#1a2a3a"/>${T(140,191,11,f.cook?'맛있게 드세요!':'즉석 라면 조리기','#7affb0')}<rect x="96" y="286" width="88" height="14" rx="4" fill="#444"/>${f.cook?'<path d="M106 262h68l-8 26h-52Z" fill="#fff"/><path d="M116 262q24-16 48 0" fill="#ff9a4a"/><path d="M126 246q-6-10 0-18M142 244q-6-10 0-18M158 246q-6-10 0-18" stroke="#fff" stroke-width="2.4" fill="none" opacity=".7"/>':T(140,268,9.5,'용기 자리','#667')}
    ${B(230,156,88,70,'#fff',['📋','사용법','(번짐)'],'#c83a3a')}${B(230,250,88,60,'#fff59a',['📝','앞사람 쪽지'],'#6a4a2a')}`,
   f=>`${B(52,176,96,50,'#ff7a9a',['🎏','현수막'],'#fff')}<path d="M54 176v142M146 176v142" stroke="#ccc" stroke-width="4"/><path d="M236 306q60-14 124 0" stroke="#fff" stroke-width="2" opacity=".3" fill="none"/>${B(186,336,112,52,'#fff',['⚖️','짐 무게'],'#2a4a8a')}<rect x="66" y="344" width="86" height="12" rx="3" fill="#a07850"/><path d="M76 356v24M142 356v24" stroke="#7a5838" stroke-width="6"/>`],
  hot:[f=>[['grid3',60,322,192,84],['board3',52,206,82,54],['wish3',148,204,70,54],['hs3',276,244,50,104]],
       f=>[['cook3',74,210,132,120],['guide3',230,156,88,70],['tip3',230,250,88,60]],
       f=>[['flag3',52,176,96,50],['weigh3',186,336,112,52],['bench3',62,340,94,42],['bridge3',160,216,150,48]]],
  act(k,f,A){switch(k){
   case 'board3':A.msg(X()?'안내판: "스프링클러는 4로 나누면 1이 남는 자리". 자리는 12칸.':'안내판: "1, 5, 9번 자리는 밤에 스프링클러가 켜집니다".');break;
   case 'wish3':A.msg('내 소원: "강이 바로 보이는 맨 앞줄!" 앞줄은 1~4번.');break;
   case 'hs3':A.msg('구현성: "두 칸 붙은 자리. 화장실이 왼쪽이니 왼쪽일수록 좋아."');break;
   case 'grid3':if(f.fix)return A.msg('우리의 명당. 바람에도 끄떡없다.');A.pz(f.mat?'fix':'spot');break;
   case 'flag3':A.msg('현수막이 잔디 쪽으로 펄럭인다. 바람은 강에서 분다. 강 쪽을 무겁게!');break;
   case 'weigh3':A.msg(X()?'배낭 3kg · 맥주는 배낭의 1/3 · 신발은 맥주보다 300g 가볍다 · 과자 200g':'짐 무게: 배낭 3kg · 맥주 1kg · 신발 700g · 과자 200g.');break;
   case 'bench3':A.msg('벤치에 앉은 할아버지가 하모니카를 분다. 낭만 점수 +1.');break;
   case 'bridge3':A.msg('다리 조명이 강물에 번진다. 사진 찍을 맛 난다.');break;
   case 'guide3':A.msg('사용법: "① 용기에 면과 스프 ② … ③ … ④ 시작 ⑤ 저어서 먹기". 가운데가 번졌다.');break;
   case 'tip3':A.msg('쪽지: "용기를 안 올리면 바코드가 안 찍혀요! 저도 알고 싶지 않았어요."');break;
   case 'cook3':if(f.cook)return A.msg('보글보글. 한강 라면 두 그릇 완성!');if(!A.has('ramen'))return A.msg('라면이 필요하다.');A.pz('cook');break}},
  pz:{spot:{type:'set',g2:1,title:'돗자리 명당',desc:'붙어 있는 두 칸을 고르세요.',opts:[...Array(12)].map((_,i)=>`${i+1}번`),ans:[1,2],bad:'앗, 여기는 조건이 안 맞는다.',ok(f,A){f.mat=1;A.msg('2번과 3번! 그런데 바람에 돗자리가 펄럭인다.')}},
   fix:{type:'cyc',title:'네 모서리 누르기',desc:'강 쪽부터, 왼쪽에서 오른쪽으로 무거운 순서대로.',opts:['비움','신발','과자','배낭','맥주'],lab:['강 왼쪽','강 오른쪽','잔디 왼쪽','잔디 오른쪽'],ans:[3,4,1,2],bad:'휙! 한쪽 모서리가 뒤집혔다.',ok(f,A){f.fix=1;A.take('bag');A.take('beer');A.msg('돗자리 고정 완료! 무드등도 켰다.')}},
   cook:{type:'seq',title:'한강 라면 끓이기',desc:'순서대로 누르세요.',opts:['시작 버튼 누르기','바코드 찍기','저어서 먹기','용기에 면과 스프 넣기','기계에 용기 올리기'],ans:[3,4,1,0,2],bad:'"삐. 처음부터 다시 해 주세요."',ok(f,A){f.cook=1;A.take('ramen');A.msg('쪼르륵, 보글보글. 라면 냄새 최고!')}}},
  win:f=>f.fix&&f.cook,
  goal:(f,A)=>`자리 ${f.mat?'✓':''} · 돗자리 고정 ${f.fix?'✓':''} · 라면 ${f.cook?'✓':''}`,
  hint:(f,A)=>!f.mat?'앞줄 1~4번 중 스프링클러 1번을 빼고, 왼쪽부터 붙은 두 칸 → 2번, 3번.':!f.fix?'배낭 → 맥주 → 신발 → 과자 순서. 강 왼쪽부터 놓으세요.':'면과 스프 → 용기 올리기 → 바코드 → 시작 → 저어서 먹기.'},
 4:{name:'우리의 성향',tabs:['돗자리','내 이야기','현성이 이야기'],bg:'river',sec:[1,322,300],
  intro:['밤 9시. 배도 부르고 바람도 좋다. 현성이가 물었다. "자기는 어떤 여행이 제일 좋아?"','그렇게 우리의 성향 이야기가 시작됐다.'],
  end:['21:50, 다를 뿐이야','현성이의 메모장에는 "소연이랑 캠핑 가기: 허리 편한 의자 알아보기"가 적혀 있었다. 우리는 참 다르다. 그런데 하나도 싫지 않다. 그냥 다를 뿐이다.'],
  views:[
   f=>`${matt(50,334,260,66)}${sit(104,372,1.05,1)}${sit(256,372,1.05)}${food(182,372)}${B(148,204,68,56,'#fff',['🃏','성향 카드'],'#a04a6a')}${B(226,204,66,56,'#2a2458',[f.word?'🔓':'🔒','커플 앱'],'#ffd0dc')}${B(64,204,74,56,'#ffd25a',['🍺','맥주 받침'],'#6a3a1a')}`,
   f=>`${sit(74,372,1.15,1)}${B(52,176,78,58,'#e8d8c0',['📷','필름 카메라'],'#5a3a1a')}${B(150,176,74,58,'#5ab08a',['⛺','텐트 사진'],'#fff')}${B(244,176,74,58,'#ffc8d4',['💌','손편지'],'#a04a6a')}${B(150,262,96,50,'#6a94c8',['☔','비 오면? 나'],'#fff')}`,
   f=>`${sit(290,372,1.15)}${B(52,176,78,58,'#c8a27a',['🏨','호텔 앱'],'#fff')}${B(150,176,74,58,'#4a9a6a',['📊','일정표'],'#fff')}${B(244,176,74,58,'#fff',['🚕','영수증'],'#333')}${B(120,262,100,50,'#6a94c8',['☔','비 오면? 현성'],'#fff')}`],
  hot:[f=>[['coas4',64,204,74,56],['card4',148,204,68,56],['phone4',226,204,66,56],['talk4',74,290,212,64],['eat4',140,356,80,40]],
       f=>[['film4',52,176,78,58],['tent4',150,176,74,58],['letter4',244,176,74,58],['umb4',150,262,96,50]],
       f=>[['hotel4',52,176,78,58],['excel4',150,176,74,58],['taxi4',244,176,74,58],['umb5',120,262,100,50]]],
  act(k,f,A){switch(k){
   case 'film4':A.msg('나는 필름 카메라가 좋아. 뭐가 찍혔는지 기다리는 시간까지 설레거든.');break;
   case 'tent4':A.msg('여행은 역시 캠핑! 계획 없이 떠나 별 보며 걷는 게 최고야.');break;
   case 'letter4':A.msg('선물은 손편지. 비뚤비뚤해도 마음이 보이잖아.');break;
   case 'umb4':A.msg('비 오면? 텐트에서 빗소리를 들어야지! 일부러 기다린 적도 있어.');break;
   case 'hotel4':A.msg('구현성: "난 호캉스! 침대 푹신하고 조식 나오면 끝이지."');break;
   case 'excel4':A.msg('구현성: "여행은 분 단위 일정표, 사진은 자동 백업. 마음이 편해."');break;
   case 'taxi4':A.msg('구현성: "힘들면 택시 타자. 선물은 꼭 필요한 걸로, 상품권 최고!"');break;
   case 'umb5':A.msg('구현성: "비 오면 바로 실내로 변경! 그래서 2안까지 짜 둬."');break;
   case 'talk4':A.msg('기념일은 꼭 챙기고, 맛있는 건 상대 먼저. 어? 이건 우리 둘 다 똑같네!');break;
   case 'eat4':A.msg('구현성: "자기야, 순한맛 마지막 하나는 자기 거."');break;
   case 'coas4':A.msg(X()?'받침 뒷면: "좋 6÷2 · 달 5-4 · 아 2×2 · 라 8-6". 숫자는 순서일까?':'받침 뒷면: "좋③ · 달① · 아④ · 라②". 숫자는 순서일까?');break;
   case 'card4':if(!f.typ)return A.pz('typ');if(!f.bal)return A.pz('bal');A.msg('카드 뒷면: "다름은 틀림이 아니다".');break;
   case 'phone4':if(f.word)return A.msg('메모장: "소연이랑 캠핑 가기". 언제 이런 걸 적었지?');if(!f.bal)return A.msg('구현성: "성향 카드 다 맞히면 비밀 메모 보여 줄게!"');A.pz('word');break}},
  pz:{typ:{type:'set',g2:1,title:'성향 카드 ① 현성이는?',desc:'현성이가 고를 것을 모두 고르세요.',opts:['캠핑','호캉스','필름 카메라','사진 자동 백업','손편지','상품권 선물','별 보며 걷기','택시 타기','즉흥 여행','분 단위 일정표'],ans:[1,3,5,7,9],bad:'구현성: "에이, 그건 자기 취향이잖아!"',ok(f,A){f.typ=1;A.msg('전부 정답! 우리, 진짜 하나도 안 겹치네?')}},
   bal:{type:'cyc',title:'성향 카드 ② 누구 이야기?',desc:'눌러서 누구 이야기인지 맞히세요.',opts:['?','소연','현성','둘 다'],lab:['비 오면 2안','기념일 챙기기','비 오면 빗소리','맛난 건 먼저 주기'],ans:[2,3,1,3],bad:'다시 떠올려 보자. 분명 말해 줬는데.',ok(f,A){f.bal=1;A.msg('다른 줄만 알았는데, 똑같은 것도 있었다.')}},
   word:{type:'wheel',chars:'다달름라서싫아좋',title:'커플 앱 비밀 메모',desc:'네 글자를 맞추세요.',ans:['달','라','좋','아'],bad:'"비밀번호가 다릅니다."',ok(f,A){f.word=1;A.msg('열렸다! 메모 제목: "소연이랑 캠핑 가기".')}}},
  win:f=>f.word,
  goal:(f,A)=>`성향 카드 ① ${f.typ?'✓':''} · ② ${f.bal?'✓':''} · 비밀 메모 ${f.word?'✓':''}`,
  hint:(f,A)=>!f.typ?'현성이는 호캉스, 자동 백업, 상품권, 택시, 일정표.':!f.bal?'2안=현성, 기념일=둘 다, 빗소리=소연, 먼저 주기=둘 다.':(X()?'달(1) 라(2) 좋(3) 아(4) → 달라좋아.':'받침 숫자 순서대로 → 달라좋아.')},
 5:{name:'상식 퀴즈',tabs:['퀴즈 영상','가방 옆','돗자리 위'],bg:'river',sec:[2,66,300],
  intro:['밤 10시. 유튜브에서 상식 퀴즈 영상을 틀었다. 나는 대마산대학교, 현성이는 짭하냥대학교 출신. 학교의 명예가 걸렸다!','"진 사람이 돗자리 정리하기!"'],
  end:['22:40, 최종 결과','105 대 65. 대마산대학교 류소연의 완승! 짭하냥대학교 구현성은 점수판을 세 번이나 다시 계산했다.'],
  views:[
   f=>`<rect x="60" y="150" width="240" height="150" rx="12" fill="#111428"/><rect x="70" y="160" width="220" height="122" rx="6" fill="#ff5a6a"/>${T(180,196,16,'한밤의 상식 퀴즈','#fff')}${T(180,222,12,f.q4?'최종 점수 차이는?':`${f.q3?4:f.q2?3:f.q1?2:1}번 문제`,'#fff')}<circle cx="180" cy="254" r="17" fill="#fff"/><path d="M175 245l14 9-14 9Z" fill="#ff5a6a"/>${matt(50,340,260,60)}${sit(108,378,1,1)}${sit(252,378,1)}${T(180,382,11,`소연 ${[0,1,2,3,4][(f.q1|0)+(f.q2|0)+(f.q3|0)+(f.q4|0)]} : ${[0,0,1,1,1][(f.q1|0)+(f.q2|0)+(f.q3|0)+(f.q4|0)]} 현성`,'#7a2a2a')}`,
   f=>`${B(60,170,100,72,'#4a62b8',['🥤','대마산대학교','텀블러'],'#fff')}${B(200,170,104,72,'#8a2a4a',['🧥','짭하냥대학교','과 잠바'],'#fff')}${B(60,272,100,54,'#c8e8c0',['🐳','동물 스티커'],'#2a5a2a')}${B(200,272,104,54,'#8ad0a0',['💵','만 원 지폐'],'#1a4a2a')}`,
   f=>`${matt(40,326,280,74)}${B(52,176,86,62,'#ffd0a0',['🗺️','여행 책자'],'#6a3a1a')}${B(156,176,72,62,'#c8c0f0',['🪐','다이어리'],'#3a2a7a')}${B(246,176,76,62,'#fff',['🏆','점수판'],'#333')}${food(180,370)}`],
  hot:[f=>[['play5',60,150,240,150],['us5',76,310,206,80]],
       f=>[['tum5',60,170,100,72],['jac5',200,170,104,72],['stick5',60,272,100,54],['bill5',200,272,104,54]],
       f=>[['book5',52,176,86,62],['diary5',156,176,72,62],['score5',246,176,76,62],['last5',140,340,80,46]]],
  act(k,f,A){switch(k){
   case 'us5':A.msg('구현성: "짭하냥대의 자존심을 걸고! …근데 자기, 왜 이렇게 여유로워?"');break;
   case 'tum5':A.msg('대마산대학교 텀블러. 도서관에서 밤새우던 시절의 동반자.');break;
   case 'jac5':A.msg('구현성: "짭하냥대 과 잠바야. 비싸게 줬으니 10년은 입어야지."');break;
   case 'stick5':A.msg('동물 스티커: "새끼에게 젖을 먹이면 포유류! 알을 낳는 별난 포유류도 있어요."');break;
   case 'bill5':A.msg(X()?'만 원 속 세종대왕. "1418년 즉위, 28년 뒤 훈민정음 반포".':'만 원 속 세종대왕. "1443년에 만들고 3년 뒤 반포!"');break;
   case 'diary5':A.msg(X()?'다이어리: "금성은 지구 바로 안쪽, 화성은 바로 바깥쪽. 토성은 목성 다음."':'다이어리에 적은 주문: "수·금·지·화!"');break;
   case 'book5':A.msg(X()?'책자: "가장 큰 도시가 수도는 아니다. 시드니, 토론토, 이스탄불, 상파울루에 속지 말 것!"':'책자: "호주는 캔버라, 캐나다는 오타와. 튀르키예는 이스탄불이 아니다!"');break;
   case 'score5':A.msg(X()?'소연 OOOOOOXOOO · 현성 OXOOOXOXOX. 정답 10점, 3연속마다 +5점.':'소연 9개+연속 보너스 3번 · 현성 6개+보너스 1번. 정답 10점, 보너스 5점.');break;
   case 'last5':A.msg(f.sum?'닭강정 마지막 조각은 승자의 것!':'닭강정이 딱 한 조각 남았다. 이긴 사람 몫!');break;
   case 'play5':if(f.sum)return A.msg('영상: "구독과 좋아요, 알림 설정까지!"');A.pz(!f.q1?'q1':!f.q2?'q2':!f.q3?'q3':!f.q4?'q4':'sum');break}},
  pz:{q1:{type:'set',g2:1,title:'1번. 포유류를 모두 고르면?',desc:'확신이 없으면 단서를 다시!',opts:['고래','펭귄','박쥐','상어','오리너구리','악어'],ans:[0,2,4],needMsg:'급하게 찍지 말자. 가방 옆에서 단서부터!',bad:'"땡!" 다시 생각해 보자.',ok(f,A){f.q1=1;A.msg('딩동댕! 구현성: "오리너구리가 포유류라고?!"')}},
   q2:{type:'seq',title:'2번. 태양에서 가까운 순서는?',desc:'가까운 행성부터 누르세요.',get opts(){return X()?['지구','토성','수성','화성','목성','금성']:['지구','수성','화성','금성']},get ans(){return X()?[2,5,0,3,4,1]:[1,3,0,2]},needMsg:'순서가 헷갈린다. 돗자리 위에 적어 둔 게 있는데.',bad:'"땡!" 행성이 길을 잃었다.',ok(f,A){f.q2=1;A.msg('딩동댕! 이번엔 현성이도 맞혔다. 의기양양하다.')}},
   q3:{type:'pad',title:'3번. 훈민정음 반포 연도는?',desc:'네 자리를 누르세요.',ans:[1,4,4,6],needMsg:'세종대왕님을 어디서 봤더라? 가방 옆을 보자.',bad:'"땡!" 만든 해와 반포한 해는 다르다.',ok(f,A){f.q3=1;A.msg('딩동댕! 구현성: "난 1443년이라고 할 뻔했어…"')}},
   q4:{type:'wire',title:'4번. 나라와 수도를 이으면?',desc:'왼쪽을 누르고 오른쪽을 누르세요.',L:['호주','캐나다','튀르키예','브라질'],R:['오타와','앙카라','캔버라','브라질리아'],ans:[2,0,1,3],needMsg:'수도라면… 돗자리 위 여행 책자!',bad:'"땡!" 유명한 도시가 꼭 수도는 아니다.',ok(f,A){f.q4=1;A.msg('딩동댕! 구현성: "호주 수도, 시드니 아니었어?!"')}},
   sum:{type:'pad',title:'최종 점수 차이',desc:'열 문제가 모두 끝났다. 두 사람의 점수 차이는? (두 자리)',ans:[4,0],needMsg:'돗자리 위 점수판부터 보자.',bad:'구현성: "잠깐, 다시 계산해 봐!"',ok(f,A){f.sum=1;A.msg('105 대 65, 40점 차! 내가 이겼다!')}}},
  win:f=>f.sum,
  goal:(f,A)=>`1번 ${f.q1?'✓':''} · 2번 ${f.q2?'✓':''} · 3번 ${f.q3?'✓':''} · 4번 ${f.q4?'✓':''} · 결과 ${f.sum?'✓':''}`,
  hint:(f,A)=>!f.q1?'젖을 먹이는 동물: 고래, 박쥐, 그리고 알 낳는 오리너구리.':!f.q2?(X()?'수성 → 금성 → 지구 → 화성 → 목성 → 토성.':'수성 → 금성 → 지구 → 화성.'):!f.q3?(X()?'1418 + 28 = 1446.':'1443 + 3 = 1446.'):!f.q4?'호주-캔버라, 캐나다-오타와, 튀르키예-앙카라, 브라질-브라질리아.':'소연 90+15=105, 현성 60+5=65 → 40점 차.'}
 },
 choiceTitle:'이긴 사람의 소원',
 get choiceText(){const S=window.RM.hg&&window.RM.hg.S,l=S?TRAIN(S):{left:1};return l.left<=0?'돗자리를 접는데 휴대폰 시계가 눈에 들어왔다. 23:58. 막차가… 방금 떠났다.':'현성이가 돗자리를 접으며 말했다. "약속대로, 다음 데이트는 이긴 사람이 정해." 캠핑일까, 호캉스일까?'},
 choices:(S,all)=>TRAIN(S).left<=0?[{e:'K',label:'손잡고 강변을 걷는다'}]:[{e:'A',label:'"내 방식대로, 캠핑 가자!"'},{e:'B',label:'"이번엔 자기 방식대로, 호캉스!"',lt:1}].concat(all?[{e:'C',label:'"반반으로 하자. 닭강정처럼!"'}]:[]),
 resolve:(k,S)=>TRAIN(S).left<=0?'K':k,
 ends:{A:['모닥불 예약','"좋아. 대신 의자는 내가 고른다. 허리 편한 걸로." 현성이는 벌써 캠핑장 후기를 비교하고 있었다. 내 낭만에 그의 실용이 더해지니, 더 근사한 계획이 됐다. 그가 나를 빤히 보더니 엄지를 들었다. "근데 자기, 생각보다 똑똑하네!"'],
  B:['조식 포함','"진짜? 자기 캠핑 좋아하잖아." "자기가 좋아하는 것도 궁금해졌어." 현성이의 눈이 동그래졌다. 그는 한강이 보이는 방을 찾기 시작했다. 자기만의 방식으로 고른 낭만이었다. 그러다 불쑥, 감탄하듯 말했다. "자기, 생각보다 똑똑하네!"'],
  C:['반반의 정답','"낮에는 숲에서 캠핑, 밤에는 푹신한 호텔." 현성이가 멍하니 나를 봤다. 오리배 다섯 척이 강물 위에서 나란히 흔들렸다. 다른 두 사람이 같은 곳을 보는 방법은, 의외로 간단했다. 한참 만에 그가 입을 열었다. "와… 자기, 생각보다 똑똑하네!"',1],
  K:['막차를 놓친 밤','"택시 부를까?" 하던 현성이가 휴대폰을 도로 넣었다. "아니다. 오늘은 자기처럼 좀 걷자." 가장 실용적이지 않은 선택이었다. 강바람을 맞으며 다리 하나를 건널 때쯤, 그가 뜬금없이 말했다. "근데 자기, 생각보다 똑똑하네!"']},
 hiddenHint:'막차를 놓친 밤은 실수와 힌트를 너무 많이 쓰면 나와요. 숨은 엔딩은 장마다 숨은 오리배 다섯 척을 모두 찾으면 열려요.'
});
window.S2T=(window.S2T||[]).concat([{no:3,id:'hg',key:'hg-v1',name:'한강, 달라서 좋은 밤',genre:'감성·로맨스',gname:'감성·로맨스 · 피크닉',lv:3,fear:1,act:'퍼즐형',mode:'스토리 중심',couple:1,chs:5,ends:4,secn:'오리배',time:'약 45~60분',ac:'#ff9ab0',art:COVER,
 desc:'낭만파 소연과 실용파 현성의 한강 밤 피크닉. 닭강정과 라면, 맥주를 펼쳐 놓고 서로의 성향을 알아 간다. 달라도 너무 다른데, 싫지가 않다. 상식 퀴즈의 승자는?',feat:'배낭 싸기 · 반반 주문 · 할인 계산 · 명당 찾기 · 라면 기계 · 성향 카드 · 상식 퀴즈',rec:'취향이 정반대인 커플, 퀴즈를 좋아하는 분',open:()=>()=>window.RM.hg&&window.RM.hg.open()}]);
}
