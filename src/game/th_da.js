{
const LATE=S=>{const d=window.DIFF&&window.DIFF.da!=null?window.DIFF.da:1,sl=[99,12,9,7][d],u=Object.values(S.lt||{}).reduce((a,b)=>a+b,0);return{d,left:sl-u}};
window.NEED=Object.assign(window.NEED||{},{da:{lock1:['mail','box','sticky'],plug:['dress'],pouch:['card','bag'],mk:['memo'],lip:['card','lips'],lock3:['duck2','duck3'],brush:['poster'],stair:['sign']}});
const X=()=>window.DIFF&&window.DIFF.da===3;
if(window.DIFF&&window.DIFF.da==null)window.DIFF.da=1;
/* ================= 시즌 2 · 01  7시 30분, 소개팅 (감성·로맨스) ================= */
const FN='Jua,Noto Sans KR,sans-serif';
const T=(x,y,s,t,c='#3a1a14',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}" fill="${c}" font-family="${FN}">${t}</text>`;
const room=(w,fl,dk)=>`<rect x="-300" y="-500" width="960" height="884" fill="${w}"/>${dk?'':[...Array(14)].map((_,i)=>`<path d="M${-280+i*70} -500v870" stroke="#ffffff22" stroke-width="18"/>`).join('')}<rect x="-300" y="370" width="960" height="14" fill="#00000018"/><rect x="-300" y="384" width="960" height="600" fill="${fl}"/>${[-200,-80,40,160,280,400,520].map(x=>`<line x1="${x}" x2="${x+(x-180)*.5}" y1="384" y2="700" stroke="#00000012" stroke-width="3"/>`).join('')}`;
const clover=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${[0,90,180,270].map(r=>`<path transform="rotate(${r})" d="M0 0C-9-6-11-17-4-19 0-20 1-16 0-13 1-16 4-20 6-17 11-12 7-4 0 0Z" fill="#4cbf6a" stroke="#2e8a48" stroke-width="1.2"/>`).join('')}<path d="M0 0q4 10 10 14" stroke="#2e8a48" stroke-width="2.4" fill="none"/><circle r="2.4" fill="#2e8a48"/></g>`;
const dress=(x,y,s=1,wet=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8-60h16l6 6q20 4 24 22l-8 34-12-4v40H-26v-40l-12 4-8-34q4-18 24-22Z" fill="#fbfbfd" stroke="#b8c0cc" stroke-width="2"/><path d="M0-60v6M-4-40h8M-4-24h8M-4-8h8" stroke="#c8ccd8" stroke-width="2"/><path d="M-14-20h28" stroke="#fff6" stroke-width="4"/>${wet?[[-10,64],[4,70],[16,62],[-20,58]].map(([a,b],i)=>`<path d="M${a} ${b}q-3 6 0 9q3-3 0-9Z" fill="#7ac8f0"><animate attributeName="opacity" values="1;0;1" dur="${1.2+i*.3}s" repeatCount="indefinite"/></path>`).join(''):`<path d="M-30-40l-6-6M30-40l6-6M0-74v-6" stroke="#ffd25a" stroke-width="3" stroke-linecap="round"/>`}</g>`;
const ICON={
 dryer:`<svg viewBox="0 0 40 40"><path d="M6 12h18a8 8 0 0 1 0 14H14Z" fill="#ff8aa8"/><rect x="12" y="24" width="7" height="13" rx="3" fill="#e86a8a"/><path d="M30 15h6M30 19h7M30 23h6" stroke="#9ad8f8" stroke-width="2" stroke-linecap="round"/><circle cx="23" cy="19" r="3" fill="#fff"/></svg>`,
 dress:`<svg viewBox="0 0 40 40"><path d="M16 6h8l3 3q8 2 10 10l-4 12-5-2v10H12V29l-5 2-4-12q2-8 10-10Z" fill="#fff" stroke="#9aa"/></svg>`,
 phone:`<svg viewBox="0 0 40 40"><rect x="11" y="4" width="18" height="32" rx="4" fill="#2a1a20"/><rect x="13" y="8" width="14" height="22" rx="2" fill="#ffd0c0"/><path d="M16 15h8M16 19h5" stroke="#ff8a6a" stroke-width="1.6"/></svg>`,
 paste:`<svg viewBox="0 0 40 40"><path d="M8 14h20l6 6-6 6H8Z" fill="#fff" stroke="#9ab"/><path d="M8 14h8v12H8Z" fill="#4ab0e8"/><rect x="33" y="17" width="5" height="6" rx="1" fill="#4ab0e8"/></svg>`,
 sneaker:`<svg viewBox="0 0 40 40"><path d="M4 26q0-10 6-12l6 6q8 2 16 2 4 0 4 4v4H4Z" fill="#fff" stroke="#9ab" stroke-width="1.4"/><path d="M4 30h32" stroke="#ff8a6a" stroke-width="3"/><path d="M14 18l3 3M17 16l3 3" stroke="#9ab" stroke-width="1.4"/></svg>`,
 heels:`<svg viewBox="0 0 40 40"><path d="M12 4h10v20l10 4v6H8v-4l4-2Z" fill="#1a1a1e"/><path d="M8 34h6v3H8Z" fill="#000"/></svg>`,
 key:`<svg viewBox="0 0 40 40"><circle cx="13" cy="20" r="7" fill="none" stroke="#d8b040" stroke-width="4"/><path d="M20 20h16M30 20v6M34 20v4" stroke="#d8b040" stroke-width="4"/></svg>`,
 tank:`<svg viewBox="0 0 40 40"><rect x="8" y="10" width="24" height="24" rx="4" fill="#eef2f6" stroke="#9ab" stroke-width="2"/><rect x="10" y="18" width="20" height="14" fill="#7ac8f0"/></svg>`,
 remote:`<svg viewBox="0 0 40 40"><rect x="14" y="4" width="12" height="32" rx="5" fill="#556"/><circle cx="20" cy="11" r="3" fill="#ff5a4a"/><path d="M17 18h6M17 23h6M17 28h6" stroke="#ccd" stroke-width="2"/></svg>`,
 handle:`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="12" fill="#4a8ad8"/><path d="M10 20h20" stroke="#2a5a9a" stroke-width="5"/></svg>`,
 wallet:`<svg viewBox="0 0 40 40"><rect x="6" y="11" width="28" height="20" rx="4" fill="#c89a6a"/><rect x="22" y="17" width="12" height="8" rx="2" fill="#a07a4a"/><circle cx="26" cy="21" r="1.6" fill="#ffd25a"/></svg>`};
const ITEM={dryer:['드라이기','1,500W. 머리 말리라고 산 건데 오늘은 옷부터.'],dress:['흰 블라우스','보송보송. 짧은 검은 치마, 검은 블레이저와 맞춰 입을 옷.'],phone:['휴대폰','구현성 씨와의 대화방이 맨 위에 있다.'],paste:['새 치약','민트 맛. 과거의 나, 비상용을 사 두다니 천재.'],sneaker:['운동화','발에 착 붙는다. 달릴 준비 완료.'],heels:['검은 부츠','쇼핑백 속에 쏙. 가게 앞에서 갈아 신자.'],key:['보조키 열쇠','현관 보조 잠금 열쇠.'],tank:['제습기 물통','물이 가득. 무겁다.'],remote:['선풍기 리모컨','선풍기는 이걸로만 켜진다.'],handle:['밸브 손잡이','세면대 밸브에 끼우는 파란 손잡이.'],wallet:['지갑','카드 두 장, 현금 만 원. 그리고 행운의 영수증.']};
const BLK=[[0,3,0,2],[1,3,2,3],[1,1,1,0],[2,2,2,1],[2,1,2,0],[1,2,2,2]];
const MAP=()=>`${[0,1,2,3].map(i=>`<path d="M0 ${i*45}h135M${i*45} 0v135" stroke="#c8ccd8" stroke-width="7"/>`).join('')}${BLK.map(([a,b,c,d])=>`<path d="M${a*45} ${b*45}L${c*45} ${d*45}" stroke="#ff6a4a" stroke-width="7" stroke-dasharray="5 4"/>`).join('')}<circle cx="0" cy="135" r="8" fill="#4a8ad8"/><text x="135" y="6" text-anchor="middle" font-size="18">🍣</text>`;
const SHOPS=[{fl:1,c:'#2a3a7a',ic:'🐟',no:145,lab:'🐟 남색 노렌 · 1층'},{fl:2,c:'#8a2a2a',ic:'🐟',no:236,lab:'🐟 빨간 노렌 · 2층'},{fl:2,c:'#2a3a7a',ic:'🌙',no:712,lab:'🌙 남색 노렌 · 2층'},{fl:2,c:'#2a3a7a',ic:'🐟',no:253,lab:'🐟 남색 노렌 · 2층'}],SHOPANS=3;
const ART=`<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#ffd0c0"/><circle cx="60" cy="54" r="30" fill="#fff" stroke="#ff8a6a" stroke-width="4"/><path d="M60 54V36M60 54l-14 8" stroke="#3a1a14" stroke-width="4" stroke-linecap="round"/>${T(60,102,13,'7:30','#c84a3a')}<path d="M92 28c-4-6-14-2-10 6l10 10 10-10c4-8-6-12-10-6Z" fill="#ff6a8a"/></svg>`;
const COVER=`<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="dag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a5a"/><stop offset=".55" stop-color="#e8806a"/><stop offset="1" stop-color="#ffc890"/></linearGradient></defs><rect width="300" height="200" fill="url(#dag)"/>${[[20,60,40,140],[64,90,30,110],[100,40,46,160],[200,70,40,130],[246,30,54,170]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#2a1a2a"/>${[...Array(Math.floor(h/22))].map((_,j)=>`<rect x="${x+8}" y="${y+10+j*22}" width="8" height="8" fill="#ffd27a" opacity="${(j+x)%3?'.9':'.25'}"/><rect x="${x+w-16}" y="${y+10+j*22}" width="8" height="8" fill="#ffd27a" opacity="${(j*x)%2?'.8':'.3'}"/>`).join('')}`).join('')}<rect x="150" y="112" width="46" height="88" fill="#3a2418"/><rect x="146" y="104" width="54" height="14" fill="#d8b070"/>${T(173,115,10,'로초코','#3a1a14')}<path d="M152 120h42v22h-42Z" fill="#2a3a7a"/><path d="M162 120v22M173 120v22M184 120v22" stroke="#1a2050" stroke-width="2"/><rect x="156" y="148" width="34" height="40" fill="#ffd890" opacity=".85"/><g transform="translate(110 164)"><circle cx="0" cy="-30" r="7" fill="#3a2a2a"/><path d="M-9-22h18l2 14H-11Z" fill="#fff"/><path d="M-11-22h5v16h-6ZM6-22h5l1 16h-6Z" fill="#111"/><path d="M-11-8h22l2 10h-26Z" fill="#111"/><path d="M-5 2l-8 16M5 2l10 12" stroke="#f2c4a0" stroke-width="4" stroke-linecap="round"/><path d="M-13 18l-3 7M15 14l4 6" stroke="#111" stroke-width="6" stroke-linecap="round"/><path d="M-8-16l-14 8M8-16l14-10" stroke="#3a2a2a" stroke-width="4" stroke-linecap="round"/></g><circle cx="250" cy="22" r="10" fill="#fff6d8" opacity=".9"/></svg>`;
const msgB=(x,y,w,t,me)=>`<rect x="${x}" y="${y}" width="${w}" height="22" rx="11" fill="${me?'#ffd25a':'#fff'}"/>${T(x+(me?w-10:10),y+15,10,t,'#3a1a14',me?'end':'start')}`;
window.ROOM({id:'da',key:'da-v1',name:'7시 30분, 소개팅',font:'"Jua","Noto Sans KR",sans-serif',fw:400,
 c:{m:'#ff8a6a',m2:'#ffd0c0',bg1:'#2a1a1e',bg2:'#140c10',ink:'#fff4ef',on:'#3a120a'},
 base:ch=>room(ch.w,ch.fl,ch.dk),art:ART,inv0:ch=>ch===1?[]:ch===2?['dress','phone']:ch===5?['phone','wallet']:['phone'],icon:ICON,item:ITEM,
 secret:{name:'네잎클로버',svg:(x,y)=>clover(x,y,.9),found:(n,N)=>`네잎클로버 발견! 오늘 운이 좋으려나 보다. (${n}/${N})`},
 howto:['위쪽 <b>탭</b>으로 집 안 이곳저곳을 오가요','수상한 곳을 <b>탭</b>해서 살펴봐요','주운 물건은 <b>맞는 곳을 탭하면 알아서</b> 써요','장마다 숨은 <b>네잎클로버</b>가 있어요','시간은 흘러가요. 7시 30분까지 도착!'],
 ch:{
 1:{name:'빨래 (18:30)',tabs:['베란다','방','거실'],w:'#fbe6d8',fl:'#d8b898',sec:[1,318,358],
  intro:['토요일 저녁 6시 30분. 나, 류소연. 오늘 7시 30분, 금천구 가산동 일식집 「로초코」에서 친구가 소개해 준 구현성 씨를 처음 만난다. 그런데 오늘 입으려던 흰 블라우스가… 아직 축축하다.','바람 나오는 건 전부 동원해서 블라우스를 말리자. 그런데 드라이기는 어디 뒀더라?'],
  end:['18시 48분, 보송보송','블라우스가 따끈하게 말랐다. 주름까지 바람에 펴졌다. 짧은 검은 치마에 검은 블레이저까지 걸치고 거울 앞에 섰는데… 맨얼굴이다. 화장해야 한다!'],
  views:[
   f=>`<rect x="20" y="100" width="320" height="200" fill="#ffb88a"/><circle cx="270" cy="160" r="26" fill="#ffe0a0" opacity=".9"/>${[[30,200,40,100],[80,170,34,130],[230,190,50,110]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#8a5a6a" opacity=".55"/>`).join('')}<path d="M20 100h320v200H20Z" fill="none" stroke="#fff" stroke-width="10"/><path d="M180 100v200" stroke="#fff" stroke-width="6"/>
    <path d="M60 230h200M80 230l-20 140M240 230l20 140" stroke="#c8ccd8" stroke-width="6"/>${f.dry?'':dress(150,300,1,1)}<rect x="196" y="232" width="34" height="30" fill="#ffe8a0"/>
    <rect x="290" y="300" width="50" height="76" rx="8" fill="#eef2f6" stroke="#aab" stroke-width="2"/><rect x="298" y="310" width="34" height="10" rx="3" fill="${f.dehum?'#5ad86a':'#ff6a5a'}"/>${T(315,350,9,'제습기','#556')}
    <rect x="16" y="330" width="56" height="40" rx="4" fill="#c8a878"/>${T(44,354,9,'우편물','#5a4a3a')}<ellipse cx="250" cy="378" rx="18" ry="5" fill="#556"/>${T(250,370,8,'배수구','#556')}`,
   f=>`<rect x="40" y="200" width="150" height="20" rx="4" fill="#e8d0c0"/><rect x="50" y="220" width="130" height="90" fill="#f4e4d8" stroke="#d8b8a0" stroke-width="2"/><rect x="60" y="232" width="110" height="30" rx="4" fill="#fff" stroke="#d8b8a0"/>${f.dr?'':'<rect x="104" y="242" width="22" height="16" rx="3" fill="#9aa"/><circle cx="115" cy="250" r="3" fill="#556"/>'}<rect x="60" y="270" width="110" height="30" rx="4" fill="#fff" stroke="#d8b8a0"/><circle cx="115" cy="285" r="4" fill="#c89a6a"/><path d="M60 310v60M170 310v60" stroke="#c8a888" stroke-width="8"/>
    <ellipse cx="115" cy="140" rx="46" ry="56" fill="#dff0f8" stroke="#e8d0c0" stroke-width="8"/><rect x="146" y="176" width="30" height="24" fill="#fff59a" transform="rotate(8 161 188)"/>
    <rect x="220" y="250" width="140" height="70" rx="10" fill="#fff"/><rect x="214" y="300" width="152" height="70" rx="8" fill="#f8c8b8"/><rect x="230" y="262" width="50" height="24" rx="10" fill="#ffe8e0"/>${f.phone?'':'<rect x="300" y="290" width="22" height="12" rx="3" fill="#2a1a20"/><circle cx="318" cy="292" r="4" fill="#ff4a4a"/>'}
    <rect x="234" y="120" width="90" height="70" fill="#fff" stroke="#c8a888" stroke-width="4"/>${T(279,150,10,'2019. 8. 14','#5a4a3a')}${T(279,170,9,'첫 자취 기념','#5a4a3a')}`,
   f=>`<rect x="30" y="140" width="150" height="90" rx="6" fill="#2a2a34"/><rect x="36" y="146" width="138" height="78" fill="#4a5a7a"/>${T(105,190,11,'오늘 저녁 날씨: 맑음','#cde')}<rect x="90" y="230" width="30" height="20" fill="#2a2a34"/>
    <rect x="186" y="200" width="160" height="70" rx="14" fill="#9a7ac8"/><rect x="194" y="186" width="70" height="30" rx="10" fill="#b89ae0"/><rect x="270" y="186" width="70" height="30" rx="10" fill="#b89ae0"/>
    <g transform="translate(300 310)"><circle r="34" fill="#e8f4fa" stroke="#9ab" stroke-width="3"/>${[0,90,180,270].map(r=>`<ellipse transform="rotate(${r+(f.plug?20:0)})" cx="0" cy="-17" rx="8" ry="15" fill="#9ad8f8"/>`).join('')}<circle r="5" fill="#9ab"/><path d="M0 34v30" stroke="#9ab" stroke-width="6"/></g>
    <rect x="40" y="352" width="110" height="22" rx="5" fill="#fff" stroke="#ccc" stroke-width="2"/>${[0,1,2,3,4].map(i=>`<rect x="${50+i*18}" y="358" width="12" height="10" rx="2" fill="${f.plug&&i<3?'#ff8a6a':'#ddd'}"/>`).join('')}<circle cx="142" cy="363" r="4" fill="${f.plug?'#5ad86a':'#ff4a4a'}"/>
    <rect x="200" y="290" width="60" height="50" fill="#c8a070"/><path d="M200 300h60" stroke="#a07a4a" stroke-width="3"/>${T(230,324,9,f.box?'택배 (열림)':'택배','#3a2a1a')}`],
  hot:[f=>[['dress',110,220,90,170],['window',20,100,320,120],['dehum',290,300,50,76],['mail',16,326,60,48],['drain',226,360,50,24]],f=>[['drawer',60,232,110,34],['drawer3',60,270,110,34],['mirror',70,84,90,110],['sticky',144,172,34,30],['bed',220,250,140,120],['photo',234,120,90,70]],f=>[['tap',30,345,130,36],['fan',266,276,70,100],['sofa',186,186,160,90],['box',200,290,60,50],['tv',30,140,150,90]]],
  act(k,f,A){switch(k){
   case 'dress':if(f.dry)return A.msg('건조대가 텅 비었다.');if(f.plug){f.dry=1;A.give('dress');return A.msg('세 대의 합동 작전! 블라우스가 보송보송. 해냈다!')}A.msg(X()?'축축하다. 라벨: "다림질 금지 · 바람으로 건조". 멀티탭은 정격을 넘으면 차단!':'축축하다. 라벨: "다림질 금지 · 바람으로 건조". 멀티탭은 2,000W까지!');break;
   case 'window':A.msg('노을이 예쁘다. 감상할 시간은 없다.');break;
   case 'dehum':if(f.dehum)return A.msg('제습기 정상 작동 중. 스티커: '+(X()?'"0.4kW".':'"400W".'));if(f.tankE){f.dehum=1;A.take('tank');return A.msg('비운 물통을 끼웠다. 위잉— 제습기가 다시 돈다!')}if(A.has('tank'))return A.msg('물통이 꽉 찬 채로는 안 돌아간다. 비울 곳을 찾자.');A.give('tank');A.msg('제습기 빨간불: "물통 가득". 물통을 빼냈다.');break;
   case 'drain':if(!A.has('tank'))return A.msg('베란다 배수구.');if(f.tankE)return A.msg('물통은 이미 비웠다. 제습기에 다시 끼우자.');f.tankE=1;A.msg('콸콸콸. 물통을 비웠다. 이제 제습기에 다시 끼우자.');break;
   case 'mail':f.mail=1;A.msg('찢긴 관리비 고지서: "…빌라 □0□호". 가운데 숫자만 남았다.');break;
   case 'sticky':f.stk=1;A.msg(X()?'포스트잇: "드라이기 서랍 비번 = 우리 집 호수 × 2"':'포스트잇: "드라이기 서랍 비번 = 우리 집 호수". 몇 호였더라…');break;
   case 'drawer':if(f.dr)return A.msg('서랍은 이미 열었다. 고데기와 머리끈뿐.');A.pz('lock1');break;
   case 'drawer3':A.msg('아래 칸 서랍. 양말과… 작년 크리스마스 카드. 지금은 아니야.');break;
   case 'mirror':A.msg('거울 속 나: 머리는 질끈, 얼굴은 맨얼굴, 옷은 잠옷. 갈 길이 멀다.');break;
   case 'photo':A.msg('액자: "첫 자취 기념". 그때 집은 202호였다. 지금 집은 아니다.');break;
   case 'bed':if(f.phone)return A.msg('침대에 눕고 싶다. 안 돼.');f.phone=1;A.give('phone');A.msg('구현성: "오늘 7시 반 로초코 맞죠? 창가 자리 예약했어요 :)"');break;
   case 'box':if(f.box)return A.msg('택배 송장: "소담빌라 3□4호".');f.box=1;A.msg('택배 송장: "소담빌라 3□4호 류소연". 한 글자가 테이프에 가려졌다.');break;
   case 'sofa':if(f.remote)return A.msg('소파. 쿠션 사이엔 이제 과자 부스러기뿐.');f.remote=1;A.give('remote');A.msg('소파 쿠션 사이에서… 선풍기 리모컨 발견!');break;
   case 'fan':if(A.has('remote')){f.fanOn=1;A.take('remote');return A.msg('리모컨 삑! 선풍기 전원이 대기 상태로 켜졌다. '+(X()?'뒷면 "0.1kW".':'뒷면 "100W".'))}if(f.fanOn)return A.msg('선풍기 대기 중. 멀티탭에 꽂으면 돈다.');A.msg('선풍기. 전원 버튼 고장, 리모컨으로만 켜진다.');break;
   case 'tv':A.msg('TV: "오늘 서울 저녁 기온 18도, 맑음." 다리미 1,200W, 전기장판 '+(X()?'0.5kW':'500W')+', 에어프라이어 '+(X()?'1.4kW':'1,400W')+'도 거실에 있다.');break;
   case 'tap':if(f.plug)return A.msg('지이잉— 세 대가 힘차게 돌아간다. 이제 베란다의 블라우스로!');if(!A.has('dryer'))return A.msg('멀티탭. 꽂을 드라이기부터 찾자.');if(!f.dehum)return A.msg('제습기가 빨간불이다. 그대로 꽂아 봤자 안 돈다.');if(!f.fanOn)return A.msg('선풍기는 리모컨이 있어야 켜진다.');A.pz('plug');break}},
  pz:{lock1:{type:'wheel',chars:'0123456789',title:'화장대 서랍 자물쇠',desc:'세 자리 번호 자물쇠.',get ans(){return X()?['6','0','8']:['3','0','4']},bad:'철컥. 안 열린다. 우리 집 호수가 아닌가?',ok(f,A){f.dr=1;A.give('dryer');A.msg('딸깍! 서랍 속에 드라이기 확보! '+(X()?'손잡이에 "1.5kW".':'손잡이에 "1,500W".'))}},
   plug:{type:'set',lockMsg:'차단기가 뜨거워졌다. 식을 때까지 기다리자.',title:'멀티탭에 무엇을 꽂을까?',get desc(){return X()?'바람으로 블라우스를 말릴 수 있는 걸 전부 꽂되, 멀티탭 정격(10A · 220V)을 넘으면 안 돼요.':'바람으로 블라우스를 말릴 수 있는 걸 전부 꽂되, 합계 2,000W를 넘으면 안 돼요.'},
   get opts(){return X()?['드라이기 1.5kW','다리미 1,200W','제습기 0.4kW','선풍기 100W','전기장판 0.5kW','에어프라이어 1.4kW']:['드라이기 1,500W','다리미 1,200W','제습기 400W','선풍기 100W','전기장판 500W','에어프라이어 1,400W']},ans:[0,2,3],
   bad:'퍽! 차단기가 내려갔다… 아니면 블라우스가 탈 뻔했다. 다시 골라 보자.',ok(f,A){f.plug=1;A.msg('딸깍! 세 대가 동시에 돈다. 베란다의 블라우스를 가져오자!')}}},
  win:(f,A)=>f.dry,
  goal:(f,A)=>`드라이기 ${f.dr?'✓':'찾기'} · 제습기 ${f.dehum?'✓':'고치기'} · 선풍기 ${f.fanOn?'✓':'켜기'} · 멀티탭 ${f.plug?'✓':''} · 블라우스 ${f.dry?'✓':''}`,
  hint:(f,A)=>!f.dr?(!(f.box&&f.mail)?'우리 집 호수는 거실 택배 송장과 베란다 고지서에 반씩 남아 있어요.':X()?'송장 3□4 + 고지서 □0□ → 304호. × 2 = 608.':'송장 3□4 + 고지서 □0□ → 304호. (액자의 202호는 옛날 집)'):!f.dehum?'제습기 물통을 빼서 베란다 배수구에 비우고 다시 끼우세요.':!f.fanOn?'선풍기 리모컨은 거실 소파 쿠션 사이에.':!f.plug?(X()?'10A × 220V = 2,200W. 바람으로 옷을 말릴 수 있는 건 드라이기·제습기·선풍기 = 2.0kW.':'드라이기 + 제습기 + 선풍기 = 정확히 2,000W.'):'베란다의 블라우스를 탭하세요.'},
 2:{name:'화장 (18:50)',tabs:['화장대','옷장','거울'],w:'#fde8e8',fl:'#e0c0b0',sec:[1,40,344],
  intro:['6시 50분. 빨래 때문에 화장할 시간이 확 줄었다. 그래도 오늘은 제일 예쁘게 해야 한다. 그런데 메이크업 파우치가 안 보인다.','파우치를 찾아 열고, 순서대로 화장하고, 오늘에 맞는 립 색을 고르자!'],
  end:['19시 03분, 완벽','거울 속 내가 낯설 만큼 예쁘다. 활짝 웃어 보았다. …어? 이 사이에 점심에 먹은 고춧가루가. 그러고 보니 양치를 안 했다!'],
  views:[
   f=>`<rect x="20" y="250" width="320" height="18" rx="4" fill="#f4d8c8"/><rect x="30" y="268" width="300" height="100" fill="#fff0e8" stroke="#e8c8b8" stroke-width="2"/>
    <rect x="50" y="200" width="28" height="50" rx="6" fill="#e8f4ff" stroke="#d8b8a8" stroke-width="2"/>${T(64,194,9,'스킨','#5a3a3a')}<rect x="92" y="206" width="28" height="44" rx="6" fill="#fff8c8" stroke="#d8b8a8" stroke-width="2"/>${T(106,200,9,'선크림','#5a3a3a')}
    ${f.pouch?`<rect x="150" y="214" width="150" height="36" rx="12" fill="#ffb8c8"/>${[['쿠션','#f8d8c8'],['섀도','#c8a0c8'],['마스카라','#3a2a3a'],['립','#e85a5a']].map(([n,c],i)=>`<rect x="${158+i*36}" y="${i===0?226:204}" width="${i===0?30:20}" height="${i===0?16:38}" rx="5" fill="${c}"/>${X()?'':`${T(170+i*36,196,8,'STEP '+(i+3),'#c84a3a')}`}`).join('')}${X()?'':T(64,184,8,'STEP 1','#c84a3a')+T(106,190,8,'STEP 2','#c84a3a')}`:T(220,236,11,'파우치가 없다…','#a07a7a')}
    ${[['#d83a3a'],['#ff7a4a'],['#b06a9a'],['#6a2a4a']].map(([c],i)=>`<rect x="${60+i*30}" y="300" width="14" height="40" rx="4" fill="#3a2a2a"/><rect x="${60+i*30}" y="292" width="14" height="12" rx="3" fill="${c}"/>${T(67+i*30,354,8,'#'+[101,205,310,412][i],'#5a3a3a')}`).join('')}${T(240,320,10,'립스틱 4개','#5a3a3a')}`,
   f=>`<rect x="40" y="110" width="280" height="262" rx="6" fill="#e8d8c8" stroke="#c8a888" stroke-width="4"/><path d="M180 110v262" stroke="#c8a888" stroke-width="3"/><path d="M50 140h120" stroke="#9a8a7a" stroke-width="4"/>${[70,100,130].map((x,i)=>`<path d="M${x} 140v8" stroke="#9a8a7a" stroke-width="2"/><rect x="${x-14}" y="148" width="28" height="70" rx="4" fill="${['#9ab0d8','#d8d0b8','#c8a0a0'][i]}"/>`).join('')}
    <rect x="80" y="260" width="70" height="56" rx="8" fill="#c87a5a"/><path d="M90 260q25-26 50 0" stroke="#8a4a3a" stroke-width="4" fill="none"/>${T(115,292,9,'가방','#fff')}
    <rect x="196" y="130" width="110" height="150" fill="#fff" stroke="#e8c8c8" stroke-width="2"/>${T(251,150,11,'퍼스널 컬러 진단서','#c84a3a')}${T(251,168,9,'류소연 님 · 봄 웜톤','#5a3a3a')}${T(251,186,9,'베스트 컬러','#5a3a3a')}${[['#ff6a50','코랄'],['#fff0d8','아이보리'],['#ffb08a','살구'],['#ffcfb8','피치']].map(([c,n],i)=>`<rect x="${206+(i%2)*48}" y="${194+(i>>1)*34}" width="40" height="22" rx="4" fill="${c}" stroke="#e8c8c8"/>${T(226+(i%2)*48,226+(i>>1)*34,8,n,'#5a3a3a')}`).join('')}${T(251,270,8,X()?'노랑을 섞은 색이 잘 받아요':'◎ 오렌지 기 도는 색','#5a3a3a')}
    ${f.pouch?'':'<rect x="196" y="300" width="80" height="50" rx="14" fill="#ffb8c8"/><rect x="226" y="294" width="20" height="14" rx="3" fill="#9aa"/>'}${T(236,366,8,f.pouch?'':'파우치 (색 버튼 잠금)','#5a3a3a')}`,
   f=>`<ellipse cx="180" cy="230" rx="110" ry="140" fill="#dff0f8" stroke="#f4d8c8" stroke-width="14"/>${[...Array(10)].map((_,i)=>`<circle cx="${180+Math.cos(i*.63)*124}" cy="${230+Math.sin(i*.63)*154}" r="8" fill="#fff8d0" stroke="#e8d0a0"/>`).join('')}
    <g transform="translate(180 250)"><ellipse rx="56" ry="70" fill="${f.mk?'#ffe2d4':'#f4d0bc'}"/><path d="M-58-20q-6-60 58-64 64 4 58 64-14-36-58-36-44 0-58 36Z" fill="#3a2420"/>${f.mk?'<path d="M-30-8q8-6 16 0M14-8q8-6 16 0" stroke="#2a1a1a" stroke-width="3" fill="none"/><ellipse cx="-30" cy="14" rx="10" ry="5" fill="#ffb0a0" opacity=".7"/><ellipse cx="30" cy="14" rx="10" ry="5" fill="#ffb0a0" opacity=".7"/>':'<circle cx="-22" cy="-4" r="4" fill="#2a1a1a"/><circle cx="22" cy="-4" r="4" fill="#2a1a1a"/>'}<path d="M-14 34q14 ${f.lip?10:4} 28 0" stroke="${f.lip?'#ff6a50':'#c89080'}" stroke-width="${f.lip?6:3}" fill="none" stroke-linecap="round"/></g>
    <rect x="280" y="96" width="60" height="70" fill="#fff59a" transform="rotate(6 310 130)"/>${T(310,114,8,'과거의 나','#5a3a3a')}${X()?T(310,128,7,'물처럼 묽은 것부터','#5a3a3a')+T(310,140,7,'자외선 → 바탕','#5a3a3a')+T(310,152,7,'피부→눈→입술','#5a3a3a')+T(310,164,7,'속눈썹은 눈의 끝','#5a3a3a'):T(310,132,7,'STEP 순서대로!','#5a3a3a')+T(310,146,7,'피부→눈→입술','#5a3a3a')}`],
  hot:[f=>[['table',40,180,280,74],['lips',50,286,130,70]],f=>[['clothes',50,140,120,80],['bag',76,252,80,68],['card',196,130,110,150],['pouchL',190,290,96,64]],f=>[['face',90,110,180,250],['memo',276,92,68,78]]],
  act(k,f,A){switch(k){
   case 'table':if(!f.pouch)return A.msg('스킨, 선크림뿐. 나머지는 파우치에… 옷장 가방 안?');if(f.mk)return A.msg('바탕 화장 완료. 이제 립 컬러만 고르면 된다.');A.pz('mk');break;
   case 'lips':f.lipsSeen=1;A.msg('립스틱: #101 루비 레드 · #205 선셋 오렌지 · #310 모브 퍼플 · #412 플럼 와인');break;
   case 'clothes':A.msg('원피스 세 벌. 오늘은 블라우스에 치마로 정했다.');break;
   case 'bag':if(f.tag)return A.msg('가방은 비었다. 파우치는 옷장 문 아래 칸에 꺼내 뒀다.');f.tag=1;A.msg(X()?'파우치 발견! 동생이 채운 색 잠금. 꼬리표: "베스트 컬러, 연한 색부터. 블라우스 닮은 색은 맨 끝 ^^"':'파우치 발견! 동생이 채운 색 잠금. 꼬리표: "언니 베스트 컬러, 진한 색부터 ^^"');break;
   case 'card':f.card=1;A.msg(X()?'진단서: "봄 웜톤 · 베스트 컬러 4개. 노랑 섞인 색 ◎, 파랑·검정 섞인 색 ✕"':'진단서: "봄 웜톤 · 베스트 컬러 4개. ◎ 오렌지 계열 ✕ 보라·와인"');break;
   case 'pouchL':if(f.pouch)return A.msg('파우치는 화장대로 옮겼다.');if(!f.tag)return A.msg('색 버튼 잠금이 달린 파우치. 누가 잠갔지? 가방에 꼬리표가 있었던 것 같은데.');A.pz('pouch');break;
   case 'memo':f.memo=1;A.msg(X()?'메모: "묽은 것부터 · 자외선은 바탕 전 · 피부→눈→입술 · 속눈썹은 눈의 끝"':'과거의 나 메모: "화장품마다 STEP 스티커 붙여 놨어. 순서대로!"');break;
   case 'face':if(!f.mk)return A.msg('맨얼굴의 나. 화장대에서 바탕부터 하자.');if(f.lip)return A.msg('완벽하다. 오늘의 나, 최고.');A.pz('lip');break}},
  pz:{pouch:{type:'seq',rep:1,title:'파우치 색 버튼 잠금',desc:'네 가지 색 버튼을 순서대로 누르세요.',opts:['코랄','아이보리','살구','피치'],col:['#ff6a50','#fff0d8','#ffb08a','#ffcfb8'],c4:1,get ans(){return X()?[3,2,0,1]:[0,2,3,1]},bad:'삐익. 잠금이 안 풀린다. 동생 녀석…',ok(f,A){f.pouch=1;A.msg('딸깍! 파우치 열림. 화장대로 가져가자.')}},
   mk:{type:'seq',rep:1,title:'화장 순서',get desc(){return X()?'메모의 규칙대로 하나씩 탭하세요.':'STEP 순서대로 하나씩 탭하세요.'},opts:['립','선크림','쿠션','섀도','마스카라','스킨'],ans:[5,1,2,3,4,0],bad:'으앗, 순서가 꼬였다. 판다 눈이 됐다. 지우고 다시!',ok(f,A){f.mk=1;A.msg('바탕 화장 완료! 립은 거울 앞에서 고르자.')}},
   lip:{type:'set',g2:1,pen:2,lockMsg:'입술이 따끔하다. 립을 너무 여러 번 지웠다.',title:'오늘의 립 컬러',desc:'흰 블라우스에 검은 블레이저, 봄 웜톤. 어떤 립스틱을 바를까?',opts:['#101 루비 레드','#205 선셋 오렌지','#310 모브 퍼플','#412 플럼 와인'],ans:[1],bad:'거울 속 얼굴이 갑자기 칙칙해 보인다. 지우고 다시!',ok(f,A){f.lip=1;A.msg('선셋 오렌지를 톡톡. 얼굴이 환해졌다!')}}},
  win:f=>f.mk&&f.lip,
  goal:f=>`파우치 ${f.pouch?'✓':'찾아서 열기'} · 바탕 화장 ${f.mk?'✓':''} · 립 ${f.lip?'✓':''}`,
  hint:f=>!f.tag?'옷장 탭의 가방을 열어 보세요.':!f.pouch?(X()?'연한 순: 아이보리 → 피치 → 살구 → 코랄. 흰 블라우스와 비슷한 아이보리는 맨 뒤로 → 피치 · 살구 · 코랄 · 아이보리.':'진한 순: 코랄 → 살구 → 피치 → 아이보리.'):!f.mk?(X()?'묽은 스킨 → 자외선 차단(선크림) → 바탕(쿠션) → 눈(섀도 → 마스카라) → 입술(립).':'화장대: 스킨 → 선크림 → 쿠션 → 섀도 → 마스카라 → 립.'):(X()?'노랑을 섞은 색은 오렌지 계열. 모브(파랑 섞임)·플럼(검정 섞임)·루비는 아니에요. → #205 선셋 오렌지.':'오렌지 기 도는 색 → #205 선셋 오렌지.')},
 3:{name:'화장실 (19:03)',tabs:['세면대','수납장','샤워부스'],w:'#e4f2f6',fl:'#c8d8de',dk:1,sec:[2,326,140],
  intro:['7시 3분. 화장은 완벽한데 양치를 안 했다. 그런데 수도꼭지를 틀어도 물이 안 나오고, 치약은 다 썼다.','물을 살리고, 새 치약을 찾고, 화장이 번지지 않게 양치하자.'],
  end:['19시 12분, 민트 향','상쾌하다. 이제 정말 나가야 한다. 휴대폰이 울린다. 구현성: "저 먼저 도착했어요. 천천히 오세요 :)" 천천히 갈 수가 없다.'],
  views:[
   (f,A)=>`${[...Array(6)].map((_,i)=>`<path d="M-300 ${120+i*44}h960" stroke="#ffffff66" stroke-width="2"/>`).join('')}<rect x="80" y="250" width="200" height="40" rx="18" fill="#fff" stroke="#c8d0d8" stroke-width="3"/><ellipse cx="180" cy="262" rx="70" ry="12" fill="#e4eef2"/><rect x="170" y="210" width="20" height="40" rx="4" fill="#c8d0d8"/><path d="M180 214h28v10" stroke="#c8d0d8" stroke-width="8" fill="none"/>${f.water?'<path d="M204 226v30" stroke="#7ac8f0" stroke-width="5"/>':''}
    <rect x="60" y="100" width="240" height="100" rx="8" fill="#dff0f8" stroke="#c8d0d8" stroke-width="6"/>${f.fog?T(180,140,12,'수납장 비번: 오리 친구들','#4a8ad8')+T(180,162,12,X()?'작은 아이부터 ♥':'큰 아이부터 ♥','#4a8ad8'):'<rect x="64" y="104" width="232" height="92" rx="6" fill="#f4f8fa" opacity=".9"/>'+T(180,156,11,'김이 서려 뿌옇다','#889')}
    ${[[100,244,1.3],[132,246,1],[156,248,.7]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="12" ry="8" fill="#ffd23a"/><circle cx="-6" cy="-9" r="6" fill="#ffd23a"/><path d="M-12-9h-5l5 3" fill="#ff8a3a"/></g>`).join('')}
    <rect x="130" y="290" width="100" height="80" fill="#e8eef2" stroke="#c8d0d8" stroke-width="3"/><circle cx="180" cy="326" r="10" fill="${f.water?'#4a8ad8':'#c8d0d8'}"/>${f.water?'<path d="M168 326h24" stroke="#2a5a9a" stroke-width="5"/>':''}${T(180,358,9,f.water?'밸브: 열림':'밸브 (손잡이 없음)','#556')}
    <path d="M60 230h40l6 6-6 6H60Z" fill="${A.has('paste')||f.brush?'#fff':'#ddd'}" stroke="#9ab"/>`,
   f=>`<rect x="70" y="110" width="220" height="260" rx="6" fill="#fff" stroke="#c8d0d8" stroke-width="3"/>${[190,270].map(y=>`<path d="M70 ${y}h220" stroke="#c8d0d8" stroke-width="3"/>`).join('')}
    <rect x="70" y="110" width="220" height="80" fill="${f.cab?'#f4f8fa':'#e8eef2'}" stroke="#c8d0d8" stroke-width="3"/>${f.cab?(f.paste?'':'<rect x="200" y="140" width="56" height="16" rx="5" fill="#4ab0e8"/>')+T(130,156,10,'구급상자 · 면봉','#556'):`<rect x="170" y="138" width="24" height="30" rx="4" fill="#9aa"/>${T(182,184,8,'아기 안전 잠금','#556')}`}
    ${[[90,214,'#ffd0d8','샴푸'],[150,214,'#d0f0e0','린스'],[210,220,'#fff0c0','휴지']].map(([x,y,c,n])=>`<rect x="${x}" y="${y}" width="40" height="${266-y}" rx="5" fill="${c}"/>${T(x+20,y-4,9,n,'#556')}`).join('')}
    <rect x="96" y="290" width="160" height="60" rx="4" fill="#f4f8fa"/>${T(176,316,9,'조카가 다녀간 흔적:','#556')}${T(176,334,9,'스티커가 덕지덕지','#556')}`,
   f=>`<rect x="40" y="100" width="280" height="272" fill="#dff0f8" opacity=".6" stroke="#c8d0d8" stroke-width="6"/><path d="M180 100v272" stroke="#c8d0d8" stroke-width="4"/><path d="M240 120v60l-20 20" stroke="#aab" stroke-width="6" fill="none"/><circle cx="220" cy="210" r="14" fill="#c8d0d8"/>
    <rect x="70" y="150" width="90" height="110" fill="#fff" stroke="#c8d0d8"/>${T(115,170,10,'바른 양치법','#c84a3a')}${X()?T(115,192,9,'(유리 반대편에서','#889')+T(115,206,9,'붙인 포스터)','#889')+T(115,228,9,'윗니 ↓ 아랫니 ↑','#3a3a4a')+T(115,246,9,'씹는 면 → ←','#3a3a4a'):T(115,196,9,'① 윗니 ↓','#3a3a4a')+T(115,214,9,'② 아랫니 ↑','#3a3a4a')+T(115,232,9,'③ 씹는 면 ← →','#3a3a4a')}
    <rect x="70" y="320" width="70" height="50" rx="6" fill="#4ab0a0"/>${T(105,348,9,'청소 바구니','#fff')}<rect x="220" y="330" width="40" height="40" rx="4" fill="#ffb0c0"/>${T(240,326,8,'목욕 바구니','#556')}`],
  hot:[(f,A)=>[['fog',60,100,240,100],['sink',80,200,240,90],['valve',130,290,100,80],['duck1',84,232,30,26],['duck2',120,236,26,22],['duck3',146,240,22,18],['tube',56,224,56,26]],f=>[['cab',70,110,220,80],['shelf',70,190,220,80],['low',96,290,160,60]],f=>[['poster',70,150,90,110],['bucket',70,320,70,50],['bath',220,330,40,40],['shower',200,110,80,120]]],
  act(k,f,A){switch(k){
   case 'fog':if(f.fog)return A.msg(X()?'"수납장 비번: 오리 친구들, 작은 아이부터 ♥"':'"수납장 비번: 오리 친구들, 큰 아이부터 ♥"');A.pz('fog');break;
   case 'duck1':f.d1=1;A.msg(X()?'제일 큰 오리. 뒤집어 보니 바닥에 "V".':'제일 큰 오리. 뒤집어 보니 바닥에 "5".');break;
   case 'duck2':f.d2=1;A.msg(X()?'중간 오리. 바닥에 "VIII".':'중간 오리. 바닥에 "8".');break;
   case 'duck3':f.d3=1;A.msg(X()?'제일 작은 오리. 바닥에 "II".':'제일 작은 오리. 바닥에 "2".');break;
   case 'valve':if(f.water)return A.msg('밸브 열림. 물 잘 나온다.');if(!A.has('handle'))return A.msg('밸브 손잡이가 빠져 있다. 어디 뒀더라?');A.take('handle');f.water=1;A.msg('손잡이를 끼우고 끼익— 돌렸다. 물이 나온다!');break;
   case 'tube':if(A.has('paste')||f.brush)return A.msg('새 치약 준비 완료.');A.msg('치약을 짜 봤다. 쀽… 공기만 나온다. 다 썼다!');break;
   case 'sink':if(!f.water)return A.msg('수도를 틀었는데 물이 안 나온다. 세면대 아래 밸브가 잠겨 있다.');if(!A.has('paste'))return A.msg('칫솔은 있는데 치약이 없다.');if(f.brush)return A.msg('양치 끝. 민트 향.');A.pz('brush');break;
   case 'cab':if(f.cab){if(f.paste)return A.msg('맨 위 칸. 이제 구급상자와 면봉뿐.');f.paste=1;A.give('paste');return A.msg('맨 위 칸 뒤쪽에… 새 치약 발견!')}A.pz('lock3');break;
   case 'shelf':A.msg('샴푸, 린스, 휴지. 치약은 없다.');break;
   case 'low':A.msg('조카가 붙인 스티커뿐. 숫자 "7" 스티커는 장난이다.');break;
   case 'poster':f.post=1;A.msg(X()?'유리 너머 포스터, 좌우가 뒤집혀 보인다: "윗니 ↓ · 아랫니 ↑ · 씹는 면 → ←"':'포스터: "① 윗니 ↓ ② 아랫니 ↑ ③ 씹는 면 ← →"');break;
   case 'bucket':if(f.hd)return A.msg('청소 바구니. 솔과 세제뿐.');f.hd=1;A.give('handle');A.msg('청소 바구니에서 밸브 손잡이 발견!');break;
   case 'bath':A.msg('목욕 바구니. 입욕제와 고무 오리… 는 세면대에 다 나가 있다.');break;
   case 'shower':A.msg('샤워기. 아까 샤워한 김이 아직 화장실에 가득하다.');break}},
  pz:{fog:{type:'rub',title:'김 서린 거울',desc:'손가락으로 닦아 보세요.',img:()=>`<rect width="300" height="200" fill="#dff0f8"/>${T(150,80,18,'수납장 비번: 오리 친구들','#4a8ad8')}${T(150,116,18,X()?'작은 아이부터 ♥':'큰 아이부터 ♥','#4a8ad8')}${T(150,160,11,'(어제의 내가 손가락으로 써 둔 글씨)','#889')}`,fog:'#eef3f6',ok(f,A){f.fog=1;A.msg('뽀득! 글씨: "수납장 비번: 오리 친구들, '+(X()?'작은':'큰')+' 아이부터 ♥"')}},
   lock3:{type:'wheel',chars:'0123456789',title:'아기 안전 잠금',desc:'조카 때문에 달아 둔 세 자리 잠금.',get ans(){return X()?['2','8','5']:['5','8','2']},bad:'딸깍딸깍. 안 열린다.',ok(f,A){f.cab=1;A.msg('잠금이 풀렸다! 맨 위 칸을 다시 탭해 보자.')}},
   brush:{type:'dir',title:'바른 양치',get desc(){return X()?'포스터를 올바른 방향으로 읽어 순서대로 닦으세요.':'포스터 순서대로 칫솔을 움직이세요.'},icon:'🪥',ans:['D','U','L','R'],bad:'칫솔이 미끄러져 입가에 치약이 묻었다. 화장 조심! 다시.',ok(f,A){f.brush=1;A.msg('쓱싹쓱싹. 양치 완료! 민트 향.')}}},
  win:f=>f.brush,
  goal:(f,A)=>`물 ${f.water?'✓':'살리기'} · 새 치약 ${f.paste||A.has('paste')?'✓':'찾기'} · 양치 ${f.brush?'✓':''}`,
  hint:(f,A)=>!f.water?(A.has('handle')?'세면대 아래 밸브를 탭하세요.':'밸브 손잡이는 샤워부스의 청소 바구니에.'):!f.fog?'세면대 위 김 서린 거울을 문질러 닦으세요.':!f.cab?(!(f.d1&&f.d2&&f.d3)?'세면대의 고무 오리 세 마리를 하나씩 뒤집어 보세요.':X()?'로마 숫자: II=2, VIII=8, V=5. 작은 오리부터 → 285.':'큰 오리부터 5 · 8 · 2 → 582.'):!f.paste?'수납장 맨 위 칸을 다시 탭하세요.':(X()?'뒤집혀 보이는 포스터의 "→ ←"는 실제로 "← →". 순서: ↓ ↑ ← →.':'세면대에서 ↓ ↑ ← → 순서로.')},
 4:{name:'현관 (19:12)',tabs:['신발장','휴대폰','현관문'],w:'#f4ece4',fl:'#b8a898',sec:[2,320,352],
  intro:['7시 12분. 약속까지 18분. 「로초코」까지 2.7km. 그런데 현관 보조 잠금 열쇠가 안 보이고, 신발장엔 신발이 너무 많다.','가장 빨리 가는 방법을 계산하고, 맞는 신발과 열쇠를 찾아 나가자!'],
  end:['19시 13분, 출발','현관문이 닫히기도 전에 뛰기 시작했다. 짧은 검은 치마 자락이 펄럭인다. 부츠 굽이 또각또각 바쁘다. 금천구의 저녁 바람이 시원하다.'],
  views:[
   f=>`<rect x="40" y="110" width="240" height="262" fill="#e8d8c8" stroke="#c8a888" stroke-width="4"/><path d="M160 110v262M40 240h240" stroke="#c8a888" stroke-width="4"/>${[[100,175,1],[220,175,2],[100,305,3],[220,305,4]].map(([x,y,n])=>`<circle cx="${x+40}" cy="${y}" r="5" fill="#8a6a4a"/>${T(x-30,y-40,16,n,'#8a6a4a')}${f['sd'+n]?T(x,y+6,10,['','장화','슬리퍼','운동화','부츠'][n]+(n===4&&!f.key?' 🔑':''),'#3a2a1a'):''}`).join('')}
    <rect x="290" y="150" width="60" height="70" fill="#fff59a" transform="rotate(4 320 185)"/>${T(320,168,8,'신발장 정리','#5a4a3a')}${T(320,182,7,'장화는 1번','#5a4a3a')}${T(320,194,7,'운동화는 장화','#5a4a3a')}${T(320,206,7,'바로 아래 칸','#5a4a3a')}
    <rect x="290" y="250" width="60" height="40" rx="8" fill="#d8c0a8"/>${f.wal?'':'<rect x="300" y="240" width="40" height="14" rx="4" fill="#c89a6a"/>'}${T(320,276,8,'바구니','#5a4a3a')}`,
   f=>`<rect x="90" y="100" width="180" height="290" rx="24" fill="#2a1a20"/><rect x="100" y="116" width="160" height="262" rx="8" fill="#fff4ef"/>
    <rect x="106" y="122" width="148" height="58" rx="8" fill="#e8f4ff"/>${T(112,138,9,'🚌 643번 버스','#3a5a8a','start')}${T(112,154,9,X()?'도착까지 11분 · 정류장 9곳':'11분 후 도착','#3a3a4a','start')}${T(112,170,9,X()?'정류장 간격 평균 1분 40초':'탑승 후 15분','#3a3a4a','start')}
    <rect x="106" y="184" width="148" height="58" rx="8" fill="#fff6d8"/>${T(112,200,9,'🚕 택시','#8a6a1a','start')}${T(112,216,9,'배차 대기 7분','#3a3a4a','start')}${T(112,232,9,X()?'평소 9분 · 지금 정체로 2배':'정체로 18분','#3a3a4a','start')}
    <rect x="106" y="246" width="148" height="58" rx="8" fill="#e8f8ff"/>${T(112,262,9,'🚲 공공자전거','#2a6a8a','start')}${T(112,278,9,X()?'대여소 도보 4분 · 시속 15km':'대여소 4분 + 11분','#3a3a4a','start')}${T(112,294,8,'집 앞 대여소 남은 자전거: 0대','#c84a3a','start')}
    <rect x="106" y="308" width="148" height="64" rx="8" fill="#e8ffe8"/>${T(112,324,9,'🏃 러닝 앱','#2a7a3a','start')}${T(112,340,9,'로초코까지 2.7km','#3a3a4a','start')}${T(112,356,9,X()?'내 평균 속도 시속 9km':'달리면 약 18분','#3a3a4a','start')}`,
   f=>`<rect x="100" y="110" width="160" height="262" rx="6" fill="#8a6a5a"/><rect x="108" y="118" width="144" height="254" rx="4" fill="#a07a6a"/><circle cx="236" cy="250" r="8" fill="#ffd25a"/><rect x="226" y="196" width="22" height="34" rx="4" fill="#2a2a2a"/><rect x="226" y="290" width="22" height="22" rx="4" fill="${f.out?'#5ad86a':'#c8a040'}"/>${T(237,326,8,'보조키','#fff')}
    <rect x="270" y="150" width="60" height="80" rx="4" fill="#fff" stroke="#ccc"/>${T(300,172,9,'오늘 할 일','#c84a3a')}${T(300,190,8,'☑ 빨래','#5a4a3a')}${T(300,204,8,'☑ 화장','#5a4a3a')}${T(300,218,8,'☑ 양치','#5a4a3a')}
    <path d="M30 220h50v30H30Z" fill="#7a6a5a"/>${T(55,240,8,'우산꽂이','#fff')}<path d="M40 372h280" stroke="#7a6a5a" stroke-width="6"/>`],
  hot:[f=>[['sd1',40,110,120,130],['sd2',160,110,120,130],['sd3',40,240,120,132],['sd4',160,240,120,132],['note4',286,146,68,80],['basket',286,236,68,60]],f=>[['app',100,116,160,262]],f=>[['door',100,110,160,262],['todo',270,150,60,80],['umb',30,210,50,44]]],
  act(k,f,A){const sd=n=>{f['sd'+n]=1};switch(k){
   case 'note4':f.n4=1;A.msg(X()?'메모: "장화 1번. 운동화는 장화 아래. 부츠는 운동화 대각선 아님. 슬리퍼 < 부츠"':'메모: "장화 1번. 운동화는 장화 바로 아래. 부츠는 운동화 바로 오른쪽."');break;
   case 'sd1':sd(1);A.msg('1번 칸: 장화. 오늘은 비 안 온다.');break;
   case 'sd2':sd(2);A.msg('2번 칸: 슬리퍼와 등산화. 오늘의 주인공은 아니다.');break;
   case 'sd3':sd(3);A.msg('3번 칸: 운동화. 오늘 옷엔 검은 부츠지!');break;
   case 'sd4':sd(4);if(f.hl)return A.msg('4번 칸: 부츠 상자만 남았다.');f.hl=1;f.snk=1;f.key=1;A.give('key');A.msg('4번 칸: 검은 부츠! 신었더니 안에서 짤랑… 보조키 열쇠 발견!');break;
   case 'basket':if(f.wal)return A.msg('바구니에 마스크뿐.');f.wal=1;A.give('wallet');A.msg('지갑 확보!');break;
   case 'umb':A.msg('우산꽂이. 열쇠는 여기 없다. 오늘은 비도 안 온다.');break;
   case 'app':if(f.way)return A.msg('결정했다. 달린다!');A.pz('way');break;
   case 'todo':A.msg('오늘 할 일 목록. 마지막 줄에 작게: "☐ 웃기. 긴장하지 말기."');break;
   case 'door':if(!f.way)return A.msg('잠깐, 어떻게 갈지부터 정하자. 휴대폰 탭!');if(!A.has('key'))return A.msg('보조 잠금! 열쇠가 있어야 연다.');if(!f.snk)return A.msg('맨발로 나갈 순 없다. 신발장에서 검은 부츠를 찾자.');if(!A.has('wallet'))return A.msg('지갑! 지갑 없이 나갈 뻔했다.');A.take('key');f.out=1;A.msg('철컥. 보조 잠금이 풀렸다. 간다!');break}},
  pz:{way:{type:'pad',pen:2,title:'가장 빨리 가면 몇 분?',get desc(){return X()?'지금 7시 12분. 앱 정보로 직접 계산해서, 지금 바로 쓸 수 있는 가장 빠른 방법의 소요 시간(분)을 누르세요.':'지금 7시 12분. 지금 바로 쓸 수 있는 가장 빠른 방법은 몇 분 걸릴까요?'},ans:[1,8],bad:'다시 계산해 보니 그게 아니다. 휴대폰 화면을 다시 보자. (쓸 수 없는 방법도 있다!)',ok(f,A){f.way=1;A.msg('18분! 버스 26분 · 택시 25분 · 자전거 0대. 그냥 달리자!')}}},
  win:f=>f.out,
  goal:(f,A)=>`방법 ${f.way?'✓':'계산'} · 검은 부츠 ${f.hl?'✓':'찾기'} · 지갑 ${A.has('wallet')?'✓':''} · 보조키 ${f.out?'✓':A.has('key')?'열쇠 ✓':''}`,
  hint:(f,A)=>!f.way?(X()?'휴대폰 탭: 버스 11분 + 9 × 1분 40초 = 26분, 택시 7 + 9 × 2 = 25분, 자전거는 남은 0대라 불가, 달리기 2.7 ÷ 9 = 0.3시간 = 18분.':'휴대폰 탭: 버스 26분, 택시 25분, 자전거 0대 → 달리기 18분.'):!f.hl?(X()?'장화 1번 → 운동화는 바로 아래 3번. 3번의 대각선은 2번이니 부츠는 4번, 슬리퍼는 2번.':'장화 1번 → 운동화 3번 → 부츠는 바로 오른쪽 4번.'):!A.has('wallet')&&!f.out?'신발장 옆 바구니에 지갑이 있어요.':'현관문을 탭하세요.'},
 5:{name:'가산동 (19:13)',tabs:['큰길','골목','2층 입구'],w:'#3a2a4a',fl:'#4a4a5a',dk:1,sec:[0,40,360],
  intro:['7시 13분, 금천구의 저녁 거리. 퇴근길 사람들 사이로 달린다. 지도 앱을 켜니 여기저기 공사 중이다.','길을 뚫고, 진짜 「로초코」를 찾아, 2층까지 올라가자!'],
  views:[
   f=>`<rect x="-300" y="-500" width="960" height="560" fill="#2a2040"/>${[[0,110,60,200],[300,150,60,160]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#1a1428"/>${[...Array(Math.floor(h/24))].map((_,j)=>`<rect x="${x+10}" y="${y+10+j*24}" width="10" height="10" fill="#ffd27a" opacity=".7"/>`).join('')}`).join('')}
    <rect x="80" y="120" width="200" height="200" rx="6" fill="#fff" stroke="#3a8a5a" stroke-width="4"/>${T(180,140,10,'가산동 안내 지도','#3a8a5a')}<g transform="translate(110 160)">${MAP()}</g>${T(180,312,8,'🔴 공사 중 · 🔵 현재 위치 · 🍣 로초코','#556')}
    <path d="M-300 384h960" stroke="#fff" stroke-width="2"/>${[0,1,2,3,4,5].map(i=>`<rect x="${20+i*56}" y="390" width="34" height="10" fill="#fff" opacity=".7"/>`).join('')}`,
   f=>`<rect x="-300" y="-500" width="960" height="560" fill="#2a2040"/>${SHOPS.map((s,i)=>`<g transform="translate(${48+i*68} 66.6) scale(.82)"><rect x="0" y="120" width="80" height="250" fill="#3a2a2a"/><rect x="3" y="${s.fl===2?136:250}" width="74" height="18" fill="#d8b070"/>${T(40,s.fl===2?149:263,9,'? ? ?','#3a1a14')}<rect x="8" y="${s.fl===2?154:268}" width="64" height="22" fill="${s.c}"/>${T(40,s.fl===2?170:284,11,s.ic,'#fff')}<rect x="12" y="${s.fl===2?182:296}" width="56" height="${s.fl===2?44:56}" fill="#ffd890" opacity=".7"/>${T(40,s.fl===2?218:340,8,s.fl+'층','#3a1a14')}${s.fl===2?'<path d="M24 236h32v130H24Z" fill="#5a4a3a"/>':''}${T(40,362,8,X()?s.no+'번지':'','#fff')}</g>`).join('')}
    ${T(180,108,10,'간판 불이 아직 안 켜졌다. 일식집이 넷이나!','#ffd0c0')}`,
   f=>`<rect x="-300" y="-500" width="960" height="560" fill="#2a2040"/><rect x="60" y="110" width="240" height="262" fill="#3a2418"/><rect x="50" y="96" width="260" height="28" fill="#d8b070"/>${T(180,116,15,'로초코 · 2층','#3a1a14')}<rect x="70" y="124" width="220" height="30" fill="#2a3a7a"/>${T(180,145,10,X()?'☎ 02-861-24■3':'☎ 02-861-2473','#fff')}
    <rect x="90" y="166" width="120" height="206" fill="#9ad0f0" opacity=".25"/><rect x="90" y="166" width="120" height="206" fill="none" stroke="#5a3a2a" stroke-width="6"/>
    <g opacity=".6" transform="translate(150 260)"><circle cy="-20" r="16" fill="#3a2420"/><path d="M-14 0h28v30h-28Z" fill="#fff"/><path d="M-16 0h8v32h-8ZM8 0h8v32h-8Z" fill="#111"/><path d="M-14 30h28l4 18h-36Z" fill="#111"/><path d="M-8 48v22M8 48v22" stroke="#111" stroke-width="8"/>${f.hair?'':'<path d="M-16-30l-10-10M16-30l12-8M0-36l2-12" stroke="#3a2420" stroke-width="4" stroke-linecap="round"/>'}</g>
    <rect x="226" y="220" width="56" height="80" rx="6" fill="#2a2a2a"/><rect x="232" y="228" width="44" height="14" fill="${f.stair?'#5ad86a':'#9ae8c8'}"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<circle cx="${242+c*12}" cy="${254+r*13}" r="4" fill="#666"/>`).join('')).join('')}${T(254,316,8,'계단 문','#fff')}`],
  hot:[f=>[['map',80,120,200,200],['cross',0,380,360,30]],f=>SHOPS.map((s,i)=>['s'+i,48+i*68,165,66,205]),f=>[['glass',90,166,120,206],['pad5',226,220,56,80],['sign',50,96,260,60]]],
  act(k,f,A){if(/^s\d$/.test(k)){if(!f.route)return A.msg('길부터 찾아야 한다. 큰길 탭의 안내 지도!');if(f.shop)return A.msg(k==='s'+SHOPANS?'저기다. 진짜 「로초코」.':'여기는 아니다.');A.msg(X()?'구현성: "번지수는 홀수, 숫자 합 10, 2층이에요!"':'구현성: "2층, 남색 노렌에 물고기 그림이요!"');return A.pz('shop')}switch(k){
   case 'map':if(f.route)return A.msg('길은 외웠다. 골목으로!');A.pz('route');break;
   case 'cross':A.msg('횡단보도 신호가 바뀐다. 초록불. 달려!');break;
   case 'sign':A.msg(X()?'전화번호 "02-861-24■3". 한 자리가 가려졌다. 뒷자리 네 숫자의 합은 16이라던데…':'간판 아래 가게 전화번호: "02-861-2473".');break;
   case 'pad5':if(f.stair)return A.msg('계단 문은 열렸다.');if(!f.shop)return A.msg('먼저 가게를 찾자.');f.ask5=1;A.msg('구현성: "계단 문 비번은 가게 전화번호 뒷자리예요!"');A.pz('stair');break;
   case 'glass':if(!f.stair)return A.msg('계단 문 유리에 내 모습이 비친다. 일단 문부터 열자.');if(!f.hair){f.hair=1;return A.msg('머리 쓱쓱, 블레이저 깃 정리. 됐다!')}f.in=1;A.msg('후— 심호흡. 계단을 올라 가게 문 앞. 7시 30분 정각.');break}},
  pz:{route:{type:'dir',title:'공사 중인 길 피하기',desc:'파란 점(현재 위치)에서 🍣(로초코)까지, 공사 구간을 피해 가장 짧은 길로.',icon:'🗺️',show:()=>`<svg viewBox="-16 -16 172 172" style="width:180px;display:block;margin:6px auto"><rect x="-16" y="-16" width="172" height="172" rx="10" fill="#fff"/>${MAP()}</svg>`,ans:['R','U','U','R','R','U'],bad:'공사장 펜스에 막혔다! 돌아가자.',ok(f,A){f.route=1;A.msg('골목 도착! 그런데 일식집이 넷이다.')}},
   shop:{type:'set',g2:1,pen:2,lockMsg:'엉뚱한 가게만 기웃거렸다. 숨 좀 고르자.',title:'어느 가게일까?',get desc(){return X()?'번지수가 홀수 · 세 자리 숫자 합이 10 · 2층':'2층 · 남색 노렌 · 물고기 그림'},get opts(){return SHOPS.map(s=>X()?s.no+'번지':s.lab)},get ans(){return [SHOPANS]},bad:'문을 열려다 간판을 다시 봤다. 아니다, 여기 아니야!',ok(f,A){f.shop=1;A.msg('찾았다! 「로초코」. 2층 입구로!')}},
   stair:{type:'pad',pen:1,lockMsg:'도어락이 "보안 모드"로 잠겼다.',title:'계단 문 번호키',desc:'네 자리를 누르세요.',ans:[2,4,7,3],bad:'"삐빅." 안 열린다.',ok(f,A){f.stair=1;A.msg('띠리릭! 계단 문 열림. 유리에 비친 모습 좀 정리하자.')}}},
  win:f=>f.in,
  goal:(f,A)=>`길 ${f.route?'✓':''} · 가게 ${f.shop?'✓':''} · 계단 문 ${f.stair?'✓':''} · 머리 ${f.hair?'✓':''}`,
  hint:f=>!f.route?'지도: → ↑ ↑ → → ↑ (먼저 오른쪽으로 한 칸).':!f.shop?(X()?'홀수 + 합 10 + 2층: 253번지. (145는 1층, 236·712는 짝수)':'2층 + 남색 + 물고기 = 오른쪽 끝 가게.'):!f.stair?(X()?'2 + 4 + ■ + 3 = 16 → ■ = 7. 전화번호 뒷자리 2473.':'간판의 전화번호 뒷자리: 2473.'):!f.hair?'계단 문 유리를 탭해 머리를 정리하세요.':'유리를 한 번 더 탭해 올라가세요.'}
 },
 late:1,
 sub:S=>{const l=LATE(S);return l.d>0?` · ${l.left>=0?`⏰ 여유 ${l.left}분`:`⏰ ${-l.left}분 지각 중`}`:''},
 resolve:(k,S)=>LATE(S).left<0?'L':k,
 get choiceTitle(){const S=window.RM.da&&window.RM.da.S,l=S?LATE(S):{left:0};return l.left<0?`오후 7시 ${30-l.left}분, 로초코`:'오후 7시 30분, 로초코'},
 get choiceText(){const S=window.RM.da&&window.RM.da.S,l=S?LATE(S):{left:0};return l.left<0?`드르륵 문을 열었다. ${-l.left}분 늦었다. 창가 자리의 남자가 휴대폰을 내려놓으며 일어났다. 구현성: "소연 씨… 맞죠?" 숨이 턱까지 찼다.`:this._ct},
 _ct:'드르륵 문을 열자 창가 자리의 남자가 일어났다. 구현성: "소연 씨 맞죠? 구현성입니다." 숨이 아직 가쁘다. 검은 부츠 굽에 공사장 흙이 살짝 묻어 있다.',
 choices:(S,all)=>LATE(S).left<0?[{e:'L',label:'"정말 죄송해요…!" 고개를 숙인다'}]:[{e:'A',label:'"…사실 뛰어왔어요!" 솔직하게 웃는다'},{e:'B',label:'아무 일 없던 척 우아하게 앉는다',lt:1}].concat(all?[{e:'C',label:'오는 길에 모은 네잎클로버 다섯 장을 테이블에 올려 둔다'}]:[]),
 ends:{A:['달려온 사람들','"뛰어왔어요?" 현성 씨가 웃음을 터뜨렸다. "사실 저도 5분 전에 뛰어 들어왔어요." 둘 다 이마에 땀이 송골송골. 초밥보다 물을 먼저 두 잔씩 마셨다. 웃다 보니 어색함이 사라졌다. 헤어질 때 그가 물었다. "다음엔 같이 뛰어 볼래요? 안양천에서."'],
  B:['우아한 척의 대가','"전혀 안 바빴어요~" 우아하게 앉으려는 순간 부츠 굽이 의자 다리에 걸려 휘청했다. 현성 씨가 얼른 팔을 잡아 주었다. 정적. 그가 부츠에 묻은 흙을 보더니 진지하게 물었다. "…혹시 그 부츠로 뛰어오신 거예요? 대단하세요." 결국 다 털어놓았고, 대화는 그 이야기로 두 시간을 갔다. 이상하게, 즐거웠다.'],
  C:['여섯 번째 잎','"오늘 오는 길에 하나씩 주웠어요." 현성 씨가 눈을 동그랗게 뜨더니 지갑에서 코팅된 네잎클로버 하나를 꺼냈다. "저는 이거 하나 찾는 데 3년 걸렸는데." 그가 내 클로버 옆에 나란히 놓았다. "여섯 장이네요. 우리 오늘 운이 좋은가 봐요." 그러고 보니 그의 셔츠 등 쪽이 살짝 축축했다. 그도 빨래가 안 말라 드라이기를 썼다고 했다.',1],
  L:['식어 버린 녹차','"괜찮아요, 저도 방금 왔어요." 현성 씨는 웃었지만, 테이블 위 녹차는 이미 식어 있었다. 초밥은 맛있었고 대화도 나쁘지 않았다. 헤어질 때 그가 말했다. "다음엔… 제가 소연 씨 동네로 갈게요. 그럼 안 늦으시겠죠?" 다음이 있다는 말에, 집까지 걸어가는 내내 얼굴이 뜨거웠다. (실수와 힌트를 줄이면 7시 30분에 도착할 수 있어요)']},
 hiddenHint:'지각 엔딩은 실수와 힌트로 시간을 너무 많이 쓰면 나와요. 숨은 엔딩은 장마다 숨은 네잎클로버 다섯 장을 모두 모으면 열려요.'
});
window.S2T=(window.S2T||[]).concat([{no:1,id:'da',key:'da-v1',name:'7시 30분, 소개팅',genre:'감성·로맨스',gname:'감성·로맨스 · 코미디',lv:3,fear:1,act:'퍼즐형',mode:'스토리 중심',couple:1,chs:5,ends:4,secn:'네잎클로버',time:'약 45~60분',ac:'#ff8a6a',art:COVER,
 desc:'토요일 저녁 6시 30분, 7시 30분 소개팅까지 한 시간. 그런데 입을 블라우스가 아직 축축하다. 말리고, 화장하고, 양치하고, 달려라!',feat:'흩어진 단서 조각 맞추기 · 다이얼·색 버튼·번호키 자물쇠 · 멀티탭 전력 계산 · 고무 오리의 비밀 · 이동 수단 시간 계산 · 공사 중인 골목 길 찾기',rec:'설레는 이야기를 좋아하는 분, 둘이 같이 하는 커플',open:()=>()=>window.RM.da&&window.RM.da.open()}]);
window.__NPCF=Object.assign(window.__NPCF||{},{'구현성':1});
}
