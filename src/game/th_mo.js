{
const X=()=>window.DIFF&&window.DIFF.mo===3;
/* ================= 월요일 8시 41분 (코미디·일상) ================= */
const T=(x,y,s,t,c='#3a2030',a='middle',f='Do Hyeon,Noto Sans KR,sans-serif')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}" fill="${c}" font-family="${f}" font-weight="400">${t}</text>`;
const room=(w,fl)=>`<rect x="-300" y="-500" width="960" height="884" fill="${w}"/>${[...Array(30)].map((_,i)=>`<circle cx="${-280+(i*53)%940}" cy="${-40+(i*97)%420}" r="3" fill="#ffffff66"/>`).join('')}<rect x="-300" y="370" width="960" height="14" fill="#ffffff88"/><rect x="-300" y="384" width="960" height="600" fill="${fl}"/>${[-200,-100,0,100,200,300,400,500].map(x=>`<line x1="${x}" x2="${x+(x-180)*.5}" y1="384" y2="700" stroke="#00000014" stroke-width="3"/>`).join('')}`;
const cat=(x,y,s=1,sleep=0)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="36" ry="20" fill="#f29a3a"/><path d="M-20-4q10-6 20 0M2-8q10-6 20 0" stroke="#d97a1a" stroke-width="3" fill="none"/><path d="M30 6q20 4 22-14" stroke="#f29a3a" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="-30" cy="-12" r="17" fill="#f29a3a"/><path d="M-44-22l2-14 10 8M-24-26l8-12 2 14" fill="#f29a3a"/>${sleep?'<path d="M-38-12q4 3 8 0M-26-12q4 3 8 0" stroke="#3a2030" stroke-width="2" fill="none"/>'+T(-4,-34,12,'zZ','#7a5a8a'):'<circle cx="-35" cy="-13" r="2.6" fill="#3a2030"/><circle cx="-24" cy="-13" r="2.6" fill="#3a2030"/>'}<path d="M-31-6q1 2 3 0" stroke="#3a2030" stroke-width="1.5" fill="none"/><rect x="-44" y="-2" width="26" height="5" rx="2" fill="#4a7ac8"/><circle cx="-31" cy="5" r="3.4" fill="#ffd25a"/></g>`;
const star=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="13" fill="#ff7eb6" stroke="#fff" stroke-width="2"/><path d="M0-8l2.4 5 5.6.6-4.2 3.8 1.2 5.6L0 4.2-5 7l1.2-5.6L-8-2.4l5.6-.6Z" fill="#fff"/></g>`;
const ICON={
 churu:`<svg viewBox="0 0 40 40"><path d="M14 4h12l-2 32h-8Z" fill="#ffd25a"/><path d="M14 4h12v6H14Z" fill="#ff7eb6"/><text x="20" y="24" text-anchor="middle" font-size="6" fill="#7a3a1a" font-family="sans-serif" transform="rotate(-90 20 22)">츄르</text></svg>`,
 phone:`<svg viewBox="0 0 40 40"><rect x="11" y="4" width="18" height="32" rx="4" fill="#3a2030"/><rect x="13" y="8" width="14" height="22" rx="2" fill="#ffc2dc"/><circle cx="20" cy="33" r="1.6" fill="#ffc2dc"/><path d="M16 14h8M16 18h6" stroke="#ff7eb6" stroke-width="1.6"/></svg>`,
 id:`<svg viewBox="0 0 40 40"><path d="M20 2v8" stroke="#4a7ac8" stroke-width="3"/><rect x="8" y="9" width="24" height="28" rx="3" fill="#fff" stroke="#4a7ac8" stroke-width="2"/><circle cx="20" cy="19" r="5" fill="#f2c4a0"/><path d="M13 30q7-8 14 0" fill="#7a96c8"/><rect x="12" y="32" width="16" height="3" fill="#4a7ac8"/></svg>`,
 coffee:`<svg viewBox="0 0 40 40"><path d="M11 10h18l-3 26H14Z" fill="#ffffffcc" stroke="#ccc"/><path d="M12 16h16l-2 18H14Z" fill="#5a3a22"/><rect x="9" y="7" width="22" height="5" rx="2" fill="#fff" stroke="#ccc"/><path d="M22 2l-2 8" stroke="#ff7eb6" stroke-width="2.4"/>${[[16,20],[22,24],[18,28]].map(([x,y])=>`<rect x="${x}" y="${y}" width="4" height="4" fill="#e8f4ff" opacity=".8"/>`).join('')}</svg>`,
 tcard:`<svg viewBox="0 0 40 40"><rect x="6" y="11" width="28" height="18" rx="3" fill="#3a8a5a"/><circle cx="14" cy="20" r="4" fill="#ffd25a"/><path d="M21 17h9M21 22h6" stroke="#fff" stroke-width="2"/></svg>`,
 a4:`<svg viewBox="0 0 40 40"><rect x="9" y="8" width="22" height="26" fill="#fff" stroke="#aab"/><rect x="7" y="10" width="22" height="26" fill="#fff" stroke="#aab"/><text x="18" y="26" text-anchor="middle" font-size="8" fill="#7a8aaa" font-family="sans-serif">A4</text></svg>`,
 bat:`<svg viewBox="0 0 40 40"><rect x="8" y="14" width="22" height="12" rx="2" fill="#3a3a3a"/><rect x="8" y="14" width="8" height="12" fill="#d8b25a"/><rect x="30" y="17" width="3" height="6" fill="#999"/><text x="22" y="23" text-anchor="middle" font-size="6" fill="#fff" font-family="sans-serif">AA</text></svg>`};
const ITEM={churu:['츄르','김부장이 영혼을 파는 간식.'],phone:['휴대폰','부재중 전화 7통. 전부 팀장님.'],id:['사원증','왜인지 차갑다. 냉장고에서 나왔으니까.'],coffee:['아이스 아메리카노','얼음 가득. 뇌물로 최고.'],bat:['AA 건전지','벽시계에서 뺀 건전지.'],tcard:['교통카드','잔액 0원. 텅 빈 카드처럼 내 마음도 텅 비었다.'],a4:['A4 용지','한 묶음. 복합기의 밥.']};
const ART=`<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#ffd6e4"/><circle cx="60" cy="56" r="34" fill="#fff" stroke="#ff7eb6" stroke-width="4"/><path d="M60 56V34M60 56l16 6" stroke="#3a2030" stroke-width="4" stroke-linecap="round"/><circle cx="34" cy="26" r="10" fill="#ff7eb6"/><circle cx="86" cy="26" r="10" fill="#ff7eb6"/>${cat(78,98,.55)}</svg>`;
const clk=(A,t)=>`<span style="font-family:Do Hyeon;color:#ff7eb6">${t}</span>`;
window.ROOM({id:'mo',key:'mo-v1',name:'월요일 8시 41분',font:'"Do Hyeon","Noto Sans KR",sans-serif',fw:400,
 c:{m:'#ff7eb6',m2:'#ffc2dc',bg1:'#2c1a28',bg2:'#170d15',ink:'#fff4f8',on:'#3a0a22'},
 base:ch=>room(ch.w,ch.fl),art:ART,inv0:ch=>ch===2?['phone','tcard']:[],icon:ICON,item:ITEM,
 secret:{name:'칭찬 스티커',svg:(x,y)=>star(x,y,1.1),found:(n,N)=>`"참 잘했어요" 칭찬 스티커 발견! 어릴 때 모으던 그거다. (${n}/${N})`},
 howto:['위쪽 <b>탭</b>으로 이곳저곳 뛰어다녀요','수상한 곳을 <b>탭</b>해요 (대부분 고양이 짓)','주운 물건은 <b>맞는 곳을 탭하면 알아서</b> 써요','장마다 숨은 <b>칭찬 스티커</b>가 있어요'],
 ch:{
 1:{name:'원룸 (8:41)',tabs:['침대','책상','주방','현관'],w:'#fde2ea',fl:'#e8c8b0',sec:[2,300,362],
  intro:['눈을 뜨니 8시 41분. 알람은 왜 안 울렸지? 오늘은 신입 사원 류소연, 인생 첫 발표가 있는 월요일이다. 휴대폰도, 사원증도 안 보인다. 침대 위 고양이 "김부장"이 수상할 만큼 평온하다.','휴대폰이랑 사원증 챙겨서 나가자. 19분 남았다!'],
  end:['8시 46분, 탈출','현관문을 박차고 나왔다. 계단을 두 칸씩 뛰어 내려가는데, 등 뒤 가방이 묘하게 묵직하다. 기분 탓이겠지. 이제 버스 정류장으로!'],
  views:[
   f=>`<rect x="30" y="250" width="270" height="110" rx="14" fill="#a0c4f0"/><rect x="24" y="190" width="30" height="180" rx="8" fill="#c89a7a"/><rect x="40" y="236" width="262" height="40" rx="14" fill="#fff"/><path d="M90 262q60-24 120 0t92 0v40H80Z" fill="#ffb0cc"/><rect x="60" y="224" width="70" height="26" rx="12" fill="#fff"/>
    ${f.catMoved?cat(260,396,1):cat(170,250,1.1,1)}${f.phone?'':'<rect x="168" y="262" width="22" height="12" rx="3" fill="#3a2030"/>'}<rect x="304" y="260" width="40" height="70" rx="6" fill="#c89a7a"/><rect x="310" y="228" width="28" height="32" rx="4" fill="#fff"/>${T(324,250,11,'8:41','#ff3a6a')}`,
   f=>`<rect x="30" y="250" width="300" height="14" fill="#c89a7a"/><path d="M46 264v110M314 264v110" stroke="#a07a5a" stroke-width="10"/><rect x="190" y="190" width="100" height="60" rx="6" fill="#4a4a5a"/><rect x="196" y="196" width="88" height="44" fill="#a0d8f0"/>${T(240,224,10,'zzz…','#3a6a8a')}
    <rect x="44" y="110" width="110" height="110" fill="#fff" stroke="#ff7eb6" stroke-width="3"/>${T(99,130,13,'3월','#ff3a6a')}${[...Array(28)].map((_,i)=>`<rect x="${52+(i%7)*14}" y="${138+(i/7|0)*18}" width="12" height="14" fill="${i===26?'#ffc2dc':'#f6eef2'}"/>`).join('')}${T(141,203,12,'♥','#ff3a6a')}
    <rect x="160" y="140" width="40" height="40" fill="#fff59a" transform="rotate(6 180 160)"/>${T(180,158,7,'현관 비번','#3a2030')}${T(180,170,7,'= 내 생일 거꾸로','#3a2030')}`,
   f=>`<rect x="40" y="110" width="110" height="260" rx="10" fill="#f4f4f8" stroke="#ccd" stroke-width="3"/><path d="M40 210h110" stroke="#ccd" stroke-width="3"/><rect x="134" y="140" width="6" height="40" rx="3" fill="#aab"/><rect x="134" y="240" width="6" height="50" rx="3" fill="#aab"/>${f.fridge?'':''}<rect x="54" y="120" width="40" height="30" fill="#ffd6e4"/>${T(74,140,8,'월요일 싫어','#ff3a6a')}
    <rect x="180" y="120" width="150" height="70" rx="6" fill="#c89a7a"/><path d="M255 120v70" stroke="#a07a5a" stroke-width="3"/><circle cx="245" cy="160" r="4" fill="#fff"/><circle cx="265" cy="160" r="4" fill="#fff"/><rect x="180" y="250" width="150" height="120" fill="#e0d0c0"/><rect x="176" y="244" width="158" height="10" fill="#fff"/><ellipse cx="225" cy="244" rx="26" ry="8" fill="#aab"/>`,
   f=>`<rect x="110" y="112" width="140" height="272" rx="6" fill="#00000022"/><rect x="118" y="120" width="124" height="264" rx="4" fill="${f.open?'#fff8d0':'#8a6a9a'}"/>${f.open?'<path d="M118 120l-24 10v254l24-4Z" fill="#7a5a8a"/>':'<circle cx="226" cy="250" r="7" fill="#ffd25a"/>'}<rect x="262" y="200" width="56" height="80" rx="8" fill="#3a2030"/><rect x="270" y="210" width="40" height="16" rx="3" fill="#9ae8c8"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<circle cx="${278+c*12}" cy="${240+r*12}" r="4" fill="#ffc2dc"/>`).join('')).join('')}
    <ellipse cx="80" cy="378" rx="22" ry="8" fill="#3a3a3a"/><ellipse cx="104" cy="380" rx="22" ry="8" fill="#ff7eb6"/>`
  ],
  hot:[f=>[['cat',120,220,110,70],['clock',300,224,48,40],['bed',30,236,90,130]],f=>[['cal',44,110,110,110],['post',160,140,44,44],['pc',190,190,100,60]],f=>[['fridge',40,110,110,260],['cup',180,120,150,70],['sink',180,240,150,130]],f=>[['door',118,120,124,264],['lock',262,200,56,80],['shoes',56,366,76,26]]],
  act(k,f,A){switch(k){
   case 'cat':if(f.catMoved){A.ach('cat',1);return A.msg(['김부장: (츄르를 맛있게 먹는 중) 냠냠.','김부장을 쓰다듬었다. 골골골골…','김부장이 배를 보여 준다. 함정이다.','김부장: "냐." (지각해도 난 모른다는 표정)'][(f.pet=(f.pet||0)+1)%4])}if(A.has('churu')){A.take('churu');f.catMoved=1;A.msg('츄르 봉지를 찢는 소리에 김부장이 번개처럼 튀어 내려왔다. 그 아래에… 휴대폰!')}else A.msg('김부장이 뭔가를 깔고 자고 있다. 밀어도 꿈쩍 안 한다. 30년 다닌 부장님 같은 무게감.');break;
   case 'bed':if(f.catMoved&&!f.phone){f.phone=1;A.give('phone');A.msg('휴대폰 확보! 부재중 7통. 팀장님: "9시 13층 대회의실이다~ ^^" 웃는 이모티콘이 제일 무섭다.')}else A.msg('이불 속은 따뜻하다. 5분만… 아니야!');break;
   case 'clock':A.msg('알람 시계. 건전지 뚜껑이 열려 있고 김부장 털이 붙어 있다. 범인은 정해져 있다.');break;
   case 'cal':f.cal=1;A.msg(X()?'달력 3월. 날짜 숫자가 커피에 번져 하나도 안 보인다. 1일은 맨 첫 칸. 하트 칸에 "♥ 내 생일"만 또렷하다. 하트는 몇째 줄 몇째 칸이지?':'달력 3월. 27일에 하트와 함께 "♥ 내 생일". 0327.');break;
   case 'post':f.post=1;A.msg(X()?'포스트잇: "현관 비번 = 내 생일(월일 네 자리)을 거꾸로 읽은 수. 확인용: 네 숫자를 다 더하면 12." 어제의 나, 왜 이렇게 꼬아 놨어.':'포스트잇: "현관 비번 = 내 생일 거꾸로 (월일)". 어제의 나, 고마워.');break;
   case 'pc':A.msg('노트북이 잠자기 모드. 발표 파일은 회사 노트북에 있다. 다행이다.');break;
   case 'fridge':if(f.id)return A.msg('냉장고엔 맥주 두 캔과 김치. 평화롭다.');f.id=1;A.give('id');A.msg('냉장고 문을 열자… 사원증이 계란 칸에 고이 누워 있다. 어제 회식에서 대체 무슨 일이.');break;
   case 'cup':if(f.ch)return A.msg('찬장엔 컵라면뿐.');f.ch=1;A.give('churu');A.msg('찬장에서 츄르 발견! 김부장 전용 비상식량.');break;
   case 'sink':A.msg('설거지가 산더미. 퇴근하고 하자. 퇴근할 수 있다면.');break;
   case 'shoes':A.msg('신발이 짝짝이다. 하나는 슬리퍼. …괜찮아, 아무도 안 봐.');break;
   case 'lock':case 'door':if(f.open)return A.msg(f.phone&&A.has('id')?'나가자!':'문은 열렸는데… '+(!f.phone?'휴대폰':'사원증')+' 없이 출근할 순 없다!');A.pz('door');break}},
  pz:{door:{type:'pad',title:'도어락',desc:'네 자리 비밀번호를 누르세요.',ans:[7,2,3,0],bad:'"삐빅. 비밀번호가 틀렸습니다." 김부장이 비웃는 것 같다.',ok(f,A){f.open=1;A.msg('띠리릭! 문이 열렸다.'+(f.phone&&A.has('id')?'':' 잠깐, 아직 챙길 게 있다.'))}}},
  win:(f,A)=>f.open&&f.phone&&A.has('id'),
  goal:(f,A)=>`휴대폰 ${f.phone?'✓':'찾기'} · 사원증 ${A.has('id')?'✓':'찾기'} · 현관문 ${f.open?'✓':'열기'}`,
  hint:(f,A)=>!f.ch?'주방 탭 찬장에서 츄르를 찾으세요.':!f.phone?'침대 탭에서 김부장을 탭(츄르) → 침대를 탭하세요.':!A.has('id')?'주방 탭 냉장고를 열어 보세요.':!f.open?(X()?'달력 하트는 넷째 줄 여섯째 칸 → 7×3+6 = 27일. 0327을 거꾸로 → 7230 (합 12 ✓).':'생일 3월 27일(0327)을 거꾸로 — 7230.'):'현관 탭의 문을 탭하세요.'},
 2:{name:'마을버스 (8:47)',tabs:['정류장','편의점','버스 안','횡단보도'],w:'#dff0fa',fl:'#b8bcc4',sec:[3,300,362],
  intro:['8시 47분, 버스 정류장. 회사까지 걸으면 20분, 버스면 5분. 그런데 교통카드를 찍어 보니 "잔액이 부족합니다." 노선도 세 개나 된다.','교통카드 충전하고, 맞는 버스 타고, 맞는 정류장에서 내리자!'],
  end:['8시 52분, 하차','"냥냥전자 앞입니다." 문이 열리자마자 전력 질주. 회사 로비 자동문이 이렇게 반가울 줄이야.'],
  views:[
   f=>`<rect x="20" y="150" width="14" height="230" fill="#7a8aa0"/><rect x="20" y="110" width="200" height="40" rx="6" fill="#3a8a5a"/>${T(120,137,15,'냥냥동 정류장','#fff')}
    <rect x="44" y="170" width="190" height="150" rx="6" fill="#fff" stroke="#3a8a5a" stroke-width="3"/>${T(139,190,12,'노선 안내','#3a8a5a')}${[['7','시장 → 역 → 학교','#4a7ac8'],['12','시장 → 공원 → 냥냥전자 앞','#e8603a'],['23','시장 → 공원 → 종점','#5aa85a']].map(([n,r,c],i)=>`<rect x="54" y="${204+i*36}" width="34" height="24" rx="6" fill="${c}"/>${T(71,221+i*36,13,n,'#fff')}${T(96,221+i*36,10,r,'#3a2030','start')}`).join('')}
    <rect x="252" y="200" width="90" height="70" rx="8" fill="#1a2a3a"/>${T(297,222,10,'도착 안내','#ffd25a')}${T(297,246,12,f.bus?'12번 도착':'곧 도착','#9ae8c8')}${T(297,262,8,'버튼을 눌러 탑승','#aab')}`,
   f=>`<rect x="30" y="230" width="300" height="140" rx="6" fill="#e8f0f8"/><rect x="40" y="130" width="120" height="100" fill="#fff" stroke="#ccd" stroke-width="3"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${48+c*38}" y="${138+r*30}" width="30" height="22" rx="3" fill="${['#ffd25a','#ff7eb6','#9ae8c8'][(r+c)%3]}"/>`).join('')).join('')}
    <rect x="190" y="200" width="140" height="80" rx="6" fill="#5a6a8a"/><rect x="200" y="210" width="50" height="34" rx="4" fill="#9ae8c8"/>${T(225,232,9,'POS','#3a2030')}<circle cx="300" cy="184" r="20" fill="#f2c4a0"/><path d="M280 180q20-26 40 0Z" fill="#3a8a5a"/>${T(300,214,8,'알바생','#fff')}
    <rect x="200" y="300" width="110" height="50" fill="#fff59a" transform="rotate(-3 255 325)"/>${T(255,318,9,'교통카드 충전','#3a2030')}${T(255,336,9,X()?'버스비 = ? (영수증 참고)':'버스비 1,450원','#3a2030')}`,
   f=>`<rect x="20" y="110" width="320" height="110" rx="10" fill="#cfe4f4"/>${[60,140,220,300].map(x=>`<path d="M${x} 110v110" stroke="#9aaabb" stroke-width="4"/>`).join('')}<rect x="20" y="230" width="320" height="16" fill="#e8603a"/>
    <rect x="40" y="260" width="70" height="100" rx="8" fill="#ffd25a"/><rect x="50" y="270" width="50" height="34" rx="4" fill="#1a2a3a"/>${T(75,292,9,f.paid?'삑!':'카드','#9ae8c8')}${T(75,340,9,'단말기')}
    <rect x="140" y="72" width="180" height="30" rx="6" fill="#1a1a1a"/>${T(230,93,12,f.bell?'다음: 냥냥전자 앞':'이번 정류장: 공원','#ff5a3a')}<rect x="250" y="270" width="44" height="60" rx="8" fill="#e8603a"/><circle cx="272" cy="292" r="12" fill="${f.bell?'#ffd25a':'#fff'}"/>${T(272,320,9,'하차벨','#fff')}`,
   f=>`<rect x="-300" y="300" width="960" height="84" fill="#5a5a66"/>${[0,1,2,3,4,5,6].map(i=>`<rect x="${10+i*50}" y="310" width="30" height="64" fill="#fff"/>`).join('')}<rect x="270" y="120" width="12" height="190" fill="#5a5a66"/><rect x="256" y="130" width="40" height="80" rx="6" fill="#222"/><circle cx="276" cy="152" r="12" fill="#ff3a3a"/><circle cx="276" cy="186" r="12" fill="#333"/>
    <rect x="40" y="140" width="160" height="70" rx="8" fill="#fff"/>${T(120,166,11,'냥냥전자 → 600m','#3a8a5a')}${T(120,190,9,'(걸으면 지각 확정)','#7a5a6a')}`
  ],
  hot:[f=>[['route',44,170,190,150],['arr',252,200,90,70]],f=>[['snack',40,130,120,100],['pos',190,160,150,120],['memo',200,300,110,50]],f=>[['reader',40,260,70,100],['bell',250,270,44,60],['led',140,72,180,30]],f=>[['sign',40,140,160,70],['light',256,130,40,80]]],
  act(k,f,A){switch(k){
   case 'route':f.route=1;A.msg('노선 안내: 7번 시장→역→학교 / 12번 시장→공원→냥냥전자 앞 / 23번 시장→공원→종점.');break;
   case 'arr':if(f.bus)return A.msg('12번 버스에 탔다. 버스 안 탭으로!');A.pz('bus');break;
   case 'snack':A.msg('삼각김밥이 유혹한다. 지금은 아니야. 발표 끝나고 보자.');break;
   case 'memo':A.msg(X()?'메모: "교통카드 충전 = 버스비만큼." 옆에 어제 영수증 두 장. 「버스 2번 + 삼각김밥 1개 = 4,100원」 「버스 1번 + 삼각김밥 2개 = 3,850원」 버스비가 얼마였더라?':'메모: "교통카드 충전 — 버스비 1,450원".');break;
   case 'pos':if(f.charge)return A.msg('알바생: "충전 완료됐어요~ 뛰세요!"');A.pz('charge');break;
   case 'reader':if(!f.bus)return A.msg('아직 버스에 안 탔다. 정류장에서 버스부터!');if(f.paid)return A.msg('이미 찍었다. 잔액 0원. 정확하다.');if(!f.charge){A.vib('bad');return A.msg('"삐빅. 잔액이 부족합니다." 기사님과 눈이 마주쳤다. 편의점에서 충전부터!')}f.paid=1;A.take('tcard');A.sfx.ok();A.msg('"삑! 감사합니다." 기사님이 고개를 끄덕였다.');break;
   case 'led':A.msg('전광판: "이번 정류장: 공원". 다음은 어디더라?');break;
   case 'bell':if(!f.paid)return A.msg(f.bus?'요금부터 내자. 기사님 눈빛이 따갑다.':'아직 버스에 안 탔다.');if(f.bell)return A.msg('벨을 눌렀다. 곧 내린다!');A.pz('bell');break;
   case 'sign':A.msg('"냥냥전자 → 600m (걸으면 지각 확정)". 버스를 타야 한다.');break;
   case 'light':A.msg('빨간불. 신호 대기 중인 비둘기와 눈이 마주쳤다.');break}},
  pz:{bus:{type:'pad',title:'몇 번 버스를 탈까?',desc:'회사(냥냥전자 앞)를 지나는 버스 번호를 누르세요.',ans:[1,2],bad:'버스에 올라탔는데… 노선이 다르다! 다음 정류장에서 내려 다시.',ok(f,A){f.bus=1;A.msg('12번 버스 탑승! 이제 요금을 찍자. (버스 안 탭)')}},
   charge:{type:'pad',title:'교통카드 충전',desc:'알바생: "얼마 충전해 드릴까요?" (원)',ans:[1,4,5,0],bad:'알바생: "그 금액은… 버스비랑 다르지 않아요?"',ok(f,A){f.charge=1;A.msg('1,450원 딱 충전! 통장 잔고도 딱 그만큼 줄었다.')}},
   bell:{type:'set',title:'하차벨',desc:'어느 정류장에서 내릴까요?',g2:1,opts:['시장','역','학교','공원','냥냥전자 앞','종점'],ans:[4],bad:'"종점입니다~" 이러면 지각이다. 다시!',ok(f,A){f.bell=1;A.msg('띵동! "다음 정류장은 냥냥전자 앞입니다."')}}},
  win:f=>f.paid&&f.bell,
  goal:f=>`카드 충전 ${f.charge?'✓':''} · 버스 타기 ${f.bus?'✓':''} · 요금 ${f.paid?'✓':''} · 하차벨 ${f.bell?'✓':''}`,
  hint:f=>!f.charge?(X()?'두 영수증을 더하면 버스 3번 + 김밥 3개 = 7,950원 → 버스 1 + 김밥 1 = 2,650원. 4,100원에서 빼면 버스 1번 = 1,450원.':'편의점 탭 계산대: 버스비 1,450원을 충전하세요.'):!f.bus?'정류장 노선도: 회사를 지나는 건 12번. 도착 안내를 탭하세요.':!f.paid?'버스 안 탭의 단말기를 탭하세요.':'하차벨을 누르고 "냥냥전자 앞"을 고르세요.'},
 3:{name:'회사 로비 (8:52)',tabs:['출입 게이트','경비실','카페','엘리베이터'],w:'#e4ecfa',fl:'#c8ccd8',sec:[2,64,350],
  intro:['8시 52분, 회사 로비에 골인! 출입 게이트에 사원증을 찍는데… "삐빅. 등록되지 않은 카드입니다." 자세히 보니 이건 헬스장 회원 카드다. 사원증 끈만 같았다.','경비 아저씨에게 부탁해 보자. 8분 남았다!'],
  end:['13층의 비밀','엘리베이터가 존재하지 않는 13층에서 띵 하고 열렸다. 시계는 8시 54분. 그리고 휴대폰이 울린다. 팀장님이다.'],
  views:[
   f=>`${[70,180,290].map(x=>`<rect x="${x-34}" y="250" width="68" height="120" rx="8" fill="#9aa6b8"/><rect x="${x-30}" y="232" width="60" height="22" rx="4" fill="#3a4050"/><circle cx="${x}" cy="243" r="6" fill="${f.gate?'#5ae89a':'#ff5a7a'}"/>`).join('')}${[125,235].map(x=>`<path d="M${x-20} 300h40" stroke="${f.gate?'#5ae89a':'#ff5a7a'}" stroke-width="6"/>`).join('')}<rect x="90" y="120" width="180" height="60" rx="8" fill="#fff"/>${T(180,148,15,'주식회사 냥냥전자','#3a4a7a')}${T(180,168,9,'Since 1999','#7a8aaa')}`,
   f=>`<rect x="40" y="220" width="280" height="150" rx="8" fill="#7a8aa8"/><rect x="40" y="120" width="280" height="100" fill="#cfe4f4" opacity=".6"/><path d="M40 120h280v100H40Z" fill="none" stroke="#7a8aa8" stroke-width="6"/>
    <g transform="translate(150 196)"><circle r="24" fill="#f2c4a0"/><path d="M-26-6q26-32 52 0Z" fill="#3a4a7a"/><rect x="-28" y="-12" width="56" height="8" fill="#2a3a6a"/>${f.coffee2?'<path d="M-10 8q10 8 20 0" stroke="#3a2030" stroke-width="2.4" fill="none"/><circle cx="-8" cy="-2" r="2.4" fill="#3a2030"/><circle cx="8" cy="-2" r="2.4" fill="#3a2030"/>':'<path d="M-12 0h8M4 0h8" stroke="#3a2030" stroke-width="2.4"/><path d="M-6 12h12" stroke="#3a2030" stroke-width="2.4"/>'+T(36,-20,12,'zZ','#7a5a8a')}</g>
    <rect x="236" y="236" width="40" height="40" fill="#fff59a" transform="rotate(-6 256 256)"/>${T(256,252,7,'13층 가는 법','#3a2030')}${T(256,264,7,X()?'붙이면 13 · 합 4':'1→3→열림','#3a2030')}${T(180,300,12,'경비실','#fff')}`,
   f=>`<rect x="30" y="240" width="200" height="130" rx="8" fill="#a07a5a"/><rect x="24" y="232" width="212" height="12" rx="4" fill="#c89a7a"/><rect x="60" y="180" width="60" height="52" rx="6" fill="#3a3a3a"/>${f.coffee?'':'<path d="M150 200h24l-3 32h-18Z" fill="#fff" stroke="#ccc"/><path d="M152 210h20l-2 20h-16Z" fill="#5a3a22"/>'}
    <rect x="250" y="110" width="90" height="130" rx="4" fill="#fff"/>${T(295,128,10,'이달의 사원','#ff3a6a')}<circle cx="295" cy="156" r="16" fill="#f2c4a0"/>${T(295,190,9,'영업팀 이대리','#3a2030')}<rect x="254" y="198" width="82" height="2" fill="#eee"/>${T(295,214,8,'대표이사','#7a8aaa')}${T(295,230,11,'나대표','#3a4a7a')}`,
   f=>`<rect x="100" y="112" width="160" height="272" rx="6" fill="#b8c0d0"/><path d="M180 112v272" stroke="#8a94a8" stroke-width="4"/><rect x="270" y="180" width="60" height="120" rx="8" fill="#3a4050"/>${['14','12','3','1'].map((n,i)=>`<circle cx="300" cy="${200+i*24}" r="9" fill="#ffd25a"/>${T(300,204+i*24,9,n,'#3a2030','middle','sans-serif')}`).join('')}${T(180,104,12,f.elev?'13F':'1F','#3a4a7a')}${T(300,316,8,'13층 버튼 없음','#ff3a6a')}`
  ],
  hot:[f=>[['gate',30,230,300,150],['sign',90,120,180,60]],f=>[['booth',40,120,280,100],['guard',120,168,64,60],['post',232,232,50,50]],f=>[['coffee',140,190,40,50],['poster',250,110,90,130],['mach',60,180,60,52]],f=>[['elev',100,112,160,272],['panel',270,180,60,120]]],
  act(k,f,A){switch(k){
   case 'gate':if(f.gate)return A.msg('게이트가 열려 있다. 엘리베이터로!');A.msg('사원증을 찍어 본다. "삐빅. 등록되지 않은 카드입니다." 이건 헬스장 카드다. 경비 아저씨에게 부탁해야 한다.');break;
   case 'sign':A.msg('「주식회사 냥냥전자」. 사훈: "고양이처럼 유연하게".');break;
   case 'guard':if(f.gate)return A.msg('경비 아저씨: "발표 잘해~ 파이팅!"');if(!f.coffee2){if(A.has('coffee')){A.take('coffee');f.coffee2=1;A.msg('아이스 아메리카노를 내밀자 경비 아저씨 눈이 번쩍. "오, 센스! 좋아, 퀴즈 하나만 맞히면 열어 주지."')}else A.msg('경비 아저씨가 꾸벅꾸벅 졸고 있다. 정신이 번쩍 들 만한 게 필요하다.')}else A.pz('quiz');break;
   case 'post':f.post=1;A.msg(X()?'포스트잇: "13층 가는 법: 버튼 두 개를 누른 뒤 열림. 두 숫자를 나란히 붙이면 13, 더하면 4. 작은 수부터." 13층은 원래 없는 층이라나.':'포스트잇: "13층 가는 법: 1 → 3 → 열림". 13층은 원래 없는 층이라 이렇게 간다고.');break;
   case 'booth':A.msg('경비실 유리창. 모니터에 CCTV 화면, 아니 고양이 동영상.');break;
   case 'coffee':if(f.coffee||f.coffee2)return A.msg('커피는 이미 샀다.');f.coffee=1;A.give('coffee');A.msg('키오스크에서 아이스 아메리카노 한 잔. "주문 번호 404번 손님~" 영원히 안 나올 것 같은 번호지만 바로 나왔다.');break;
   case 'mach':A.msg('커피 머신이 위잉 돌아간다.');break;
   case 'poster':f.pst=1;A.msg('포스터 "이달의 사원: 영업팀 이대리". 아래 작은 글씨: 대표이사 나대표.');break;
   case 'elev':case 'panel':if(!f.gate)return A.msg('게이트를 먼저 통과해야 한다.');if(f.elev)return A.msg('13층 도착!');A.pz('elev');break}},
  pz:{quiz:{type:'set',title:'경비 아저씨의 퀴즈',desc:'"우리 회사 대표이사님 성함은?" (하나 고르기)',opts:['이대리','나대표','김부장','박사장','최상무','정이사','한과장','오전무'],g2:1,ans:[1],bad:'"땡! 그분은 아니지~" 경비 아저씨가 껄껄 웃는다.',ok(f,A){f.gate=1;A.vib('ok');A.msg('"딩동댕! 들어가~" 게이트에 초록불이 들어왔다.')}},
   elev:{type:'seq',rep:1,c4:0,title:'엘리베이터 버튼',desc:'버튼을 누르세요.',opts:['1','3','12','14','열림','닫힘'],ans:[0,1,4],bad:'띵. 1층에 그대로다. 순서가 틀렸나?',ok(f,A){f.elev=1;A.msg('1, 3, 열림을 누르자 숫자판에 "13"이 떴다! 엘리베이터가 쭉 올라간다.')}}},
  win:f=>f.gate&&f.elev,
  goal:(f,A)=>!f.coffee2?'졸고 있는 경비 아저씨 깨우기':!f.gate?'경비 아저씨 퀴즈 맞히기':'엘리베이터로 13층 가기',
  hint:(f,A)=>!f.coffee&&!f.coffee2?'카페 탭에서 커피를 사세요.':!f.coffee2?'경비실 탭의 경비 아저씨를 탭해 커피를 드리세요.':!f.gate?'카페 포스터: 대표이사는 나대표예요.':(X()?'붙여서 13, 더해서 4가 되는 두 수는 1과 3. 1 → 3 → 열림.':'경비실 포스트잇대로 1 → 3 → 열림.')},
 4:{name:'13층 복도 (8:54)',tabs:['복합기','탕비실','게시판','회의실 앞'],w:'#eef0f6',fl:'#c4c8d4',sec:[2,64,350],
  intro:['8시 54분, 13층. 팀장님 문자가 온다. "발표 자료 출력해서 들고 와~ ^^" 몇 부인지는 안 써 있다. 복합기는 빨간불이다.','자료를 출력해서 회의실에 들고 가자!'],
  end:['따끈한 출력물','따끈한 자료를 품에 안고 회의실 문을 열었다. 8시 57분. 가방이 "냐아" 하고 울었다.'],
  views:[
   f=>`<rect x="80" y="180" width="200" height="190" rx="10" fill="#e4e6ee" stroke="#aab" stroke-width="3"/><rect x="100" y="150" width="160" height="34" rx="6" fill="#d0d4de"/><rect x="200" y="200" width="60" height="34" rx="4" fill="#2a3a4a"/>${T(230,222,10,f.print?'완료':f.jam?'대기':f.paper?'케이블!':'용지없음',f.print?'#9ae8c8':'#ff5a5a','middle','sans-serif')}<rect x="100" y="300" width="160" height="40" rx="4" fill="#c4c8d4"/>${T(180,326,9,'용지함')}${f.print?'<rect x="120" y="160" width="120" height="20" fill="#fff"/>':''}
    <rect x="290" y="200" width="60" height="70" fill="#fff59a" transform="rotate(4 320 235)"/>${T(320,216,8,'케이블 연결','#3a2030')}${T(320,232,7,'전원=제일 굵은 선','#3a2030')}${T(320,246,7,'랜=투명한 선','#3a2030')}${T(320,260,7,'USB=나머지','#3a2030')}`,
   f=>`<rect x="30" y="250" width="300" height="120" fill="#c89a7a"/><rect x="26" y="244" width="308" height="10" fill="#fff"/><rect x="50" y="110" width="120" height="110" rx="6" fill="#fff" stroke="#ccd" stroke-width="3"/>${T(110,134,10,'비품 캐비닛')}<path d="M110 120v100" stroke="#ccd" stroke-width="3"/>${f.a4?'':'<rect x="60" y="180" width="40" height="30" fill="#f4f4f8" stroke="#aab"/>'}
    <rect x="200" y="190" width="50" height="54" rx="6" fill="#3a3a3a"/><circle cx="225" cy="214" r="10" fill="#7a4a2a"/><rect x="270" y="200" width="44" height="44" rx="4" fill="#ffd25a"/>${T(292,226,8,'믹스커피','#7a3a1a')}`,
   f=>`<rect x="30" y="110" width="300" height="200" fill="#c8a07a" stroke="#8a6a4a" stroke-width="6"/>
    <rect x="50" y="130" width="120" height="90" fill="#fff" transform="rotate(-2 110 175)"/>${T(110,150,10,'회의실 예약')}${T(110,170,9,'9:00 대회의실','#3a2030')}${T(110,188,9,'신입 발표','#3a2030')}${T(110,206,11,X()?'참석: 투표자+나':'참석 10명','#ff3a6a')}
    <rect x="190" y="130" width="120" height="70" fill="#ffd6e4" transform="rotate(3 250 165)"/>${T(250,156,10,'분실물')}${T(250,176,9,'헬스장 카드 주인?','#3a2030')}
    <rect x="190" y="216" width="120" height="76" fill="#e8f4ff"/>${T(250,240,10,'고양이 출근','#3a4a7a')}${T(250,260,9,'찬반 투표 진행 중','#3a2030')}${T(250,280,9,X()?'찬 ✓✓✓✓✓✓✓ · 반 2':'찬 ✓✓✓✓✓✓✓','#3a8a5a')}`,
   f=>`<rect x="110" y="112" width="140" height="272" rx="6" fill="#00000022"/><rect x="118" y="120" width="124" height="264" rx="4" fill="#c8a07a"/><circle cx="226" cy="252" r="7" fill="#ffd25a"/><rect x="140" y="150" width="80" height="40" rx="4" fill="#fff"/>${T(180,176,12,'대회의실','#3a2030')}`
  ],
  hot:[f=>[['printer',80,150,200,220],['manual',290,196,60,76]],f=>[['cab',50,110,120,110],['mach',200,190,50,54],['mix',270,200,44,44]],f=>[['resv',50,126,120,96],['lost',190,126,120,78],['vote',190,216,120,76]],f=>[['door',118,120,124,264]]],
  act(k,f,A){switch(k){
   case 'printer':if(f.print)return A.msg('출력 완료! 따끈하다.');if(!f.paper){if(A.has('a4')){A.take('a4');f.paper=1;A.msg('용지함에 A4를 채웠다. 그런데 화면에 "케이블 연결 확인". 뒤를 보니 케이블 세 개가 전부 뽑혀 있고, 하나엔 이빨 자국이… 김부장?!')}else A.msg('복합기 화면: "용지 없음". 종이를 구해 와야 한다.');return}if(!f.jam)return A.pz('jam');A.pz('copies');break;
   case 'manual':A.msg('스티커: "케이블 연결 — 전원 = 제일 굵은 선 · 랜 = 투명한 선 · USB = 나머지 하나".');break;
   case 'cab':if(f.a4)return A.msg('캐비닛엔 볼펜과 스테이플러뿐.');f.a4=1;A.give('a4');A.msg('비품 캐비닛에서 A4 용지 한 묶음 확보!');break;
   case 'mach':A.msg('커피 머신. 지금 커피 마시면 발표 중에 손이 떨린다.');break;
   case 'mix':A.msg('믹스커피 한 박스. 부장님들의 생명수.');break;
   case 'resv':f.resv=1;A.msg(X()?'예약표: "9:00 대회의실 · 신입 발표 · 참석: 고양이 출근 투표에 표를 던진 사람 전원 + 발표자". 자료는 한 사람당 한 부.':'예약표: "9:00 대회의실 · 신입 발표 · 참석 10명".');break;
   case 'lost':A.msg('분실물: "헬스장 카드 주인?" …내 거다. 나중에 찾자.');break;
   case 'vote':A.msg(X()?'"고양이 출근 허용" 투표 결과: 찬성은 체크 표시, 반대 2표, 기권 없음. 회사가 점점 마음에 든다.':'"고양이 출근 허용" 찬성 7표. 회사가 점점 마음에 든다.');break;
   case 'door':A.msg(f.print?'자료를 들고 들어가자!':'빈손으로 들어갈 순 없다. 자료부터 출력하자.');break}},
  pz:{jam:{type:'wire',title:'뽑힌 케이블',desc:'케이블을 맞는 단자에 꽂으세요.',L:['굵은 검은 선','투명한 선','이빨 자국 선'],R:['USB','⚡ 전원','🌐 랜'],col:['#555c66','#9ad8ff','#ffb45a'],ans:[1,2,0],bad:'파직! 복합기가 "연결 오류"를 띄운다. 스티커를 다시 보자.',ok(f,A){f.jam=1;A.msg('딸깍, 딸깍, 딸깍. 초록불! 이제 몇 부 뽑지?')}},
   copies:{type:'pad',title:'출력 매수',desc:'몇 부 출력할까요?',ans:[1,0],bad:'"…그만큼은 필요 없을 텐데." 게시판의 예약표를 보자.',ok(f,A){f.print=1;A.sfx.ok();A.msg('위잉— 10부 출력 완료! 따끈하다.')}}},
  win:f=>f.print,
  goal:f=>!f.paper?'복합기에 용지 채우기':!f.jam?'걸린 종이 빼기':!f.print?'참석 인원만큼 출력하기':'',
  hint:f=>!f.a4&&!f.paper?'탕비실 탭의 비품 캐비닛에서 A4를 가져오세요.':!f.paper?'복합기를 탭해 용지를 채우세요.':!f.jam?'복합기 옆 스티커: 굵은 선 → 전원, 투명한 선 → 랜, 이빨 자국 선 → USB.':(X()?'투표 찬성 7 + 반대 2 + 발표자(나) 1 = 10부.':'게시판 예약표: 참석 10명 → 10을 입력.')},
 5:{name:'13층 회의실 (8:57)',tabs:['노트북','프로젝터','화이트보드','회의실 문'],w:'#f0f0f4',fl:'#b8bcc8',sec:[3,64,350],
  intro:['8시 57분. 대회의실에 아무도 없다. 회사 노트북은 잠겨 있고 프로젝터는 꺼져 있다. 그리고 내 가방이 꿈틀거린다.','3분 안에 발표 준비를 끝내자!'],end:['',''],
  views:[
   f=>`<rect x="20" y="260" width="320" height="14" fill="#8a6a5a"/><path d="M40 274v100M320 274v100" stroke="#6a4a3a" stroke-width="10"/><rect x="120" y="190" width="120" height="70" rx="6" fill="#4a4a5a"/><rect x="126" y="196" width="108" height="58" fill="${f.pc?'#ffd6e4':'#2a2a3a'}"/>${f.pc?T(180,230,12,'발표.pptx','#ff3a6a'):T(180,230,10,'🔒 비밀번호','#aab','middle','sans-serif')}
    <rect x="200" y="176" width="40" height="34" fill="#fff59a" transform="rotate(8 220 193)"/>${T(220,190,7,'비번 =','#3a2030')}${T(220,201,7,'김부장 생일','#3a2030')}
    ${f.bag?cat(80,240,.8):`<path d="M50 260q0-44 34-44t34 44Z" fill="#5a6a8a"/><path d="M70 220q14-16 28 0" stroke="#3a4a6a" stroke-width="4" fill="none"/>${T(84,212,12,'!','#ff3a6a')}`}`,
   f=>`<rect x="130" y="100" width="100" height="40" rx="8" fill="#e4e4ea"/><circle cx="160" cy="120" r="12" fill="${f.proj?'#ffe89a':'#3a3a4a'}"/>${f.proj?'<path d="M172 120 360 160V420L172 128Z" fill="#fff8c0" opacity=".25"/>':''}<rect x="140" y="250" width="80" height="30" rx="6" fill="#3a3a4a"/>${[0,1,2].map(i=>`<circle cx="${160+i*20}" cy="265" r="5" fill="#ff7eb6"/>`).join('')}${T(180,300,10,f.proj?'켜짐':'리모컨 · 건전지 없음','#3a2030')}`,
   f=>`<rect x="30" y="120" width="300" height="170" fill="#fff" stroke="#c8ccd8" stroke-width="8"/>${T(180,150,14,'월간 회의 안건','#3a4a7a')}${T(60,180,11,'1. 신입 발표 (9:00)','#3a2030','start')}${T(60,202,11,'2. 고양이 출근 허용 건','#3a2030','start')}${T(60,224,11,'3. 창립기념일 휴무 안내','#ff3a6a','start')}
    <circle cx="290" cy="90" r="22" fill="#fff" stroke="#3a4a7a" stroke-width="4"/>${f.bat?T(290,95,10,'멈춤','#ff3a6a'):'<path d="M290 90v-14M290 90l10 4" stroke="#3a2030" stroke-width="3"/>'}<rect x="40" y="290" width="280" height="10" fill="#c8ccd8"/>`,
   f=>`<rect x="110" y="112" width="140" height="272" rx="6" fill="#00000022"/><rect x="118" y="120" width="124" height="264" rx="4" fill="#c8a07a"/><circle cx="226" cy="252" r="7" fill="#ffd25a"/><rect x="140" y="150" width="80" height="40" rx="4" fill="#fff"/>${T(180,176,12,'대회의실','#3a2030')}${T(180,220,10,'똑똑… 발소리가 가까워진다','#7a5a6a')}`
  ],
  hot:[f=>[['bag',40,210,90,60],['pc',120,176,120,90]],f=>[['proj',130,100,100,40],['remote',140,250,80,30]],f=>[['board',30,120,300,170],['wclock',266,66,48,48]],f=>[['door',118,120,124,264]]],
  act(k,f,A){switch(k){
   case 'bag':{const tg=X()?'"김부장 · 2019년생 · 생일: 집사(나) 생일보다 딱 한 달 닷새 빠른 날"':'"김부장 · 2019. 02. 22. 생"';if(f.bag)return A.msg('김부장 목걸이 이름표: '+tg+'. 집사의 정성.');f.bag=1;A.msg('가방 지퍼를 열자 김부장이 쏙 고개를 내민다. "냐." …너 언제 탔어?! 목걸이 이름표: '+tg)}break;
   case 'pc':if(f.pc)return A.msg('발표 파일이 열려 있다. 준비 끝!');if(f.pc0)return A.pz('ppt');A.pz('pc');break;
   case 'proj':case 'remote':if(f.proj)return A.msg('프로젝터가 환하게 켜졌다.');if(A.has('bat')){A.take('bat');f.proj=1;A.vib('ok');A.sfx.ok();A.msg('리모컨에 건전지를 끼우고 딸깍! 프로젝터가 켜졌다.')}else A.msg('리모컨이 먹통이다. 뒤를 열어 보니 건전지가 없다.');break;
   case 'board':A.msg('안건 3번: "창립기념일 휴무 안내"… 언제지? 지금은 그럴 시간이 없다.');break;
   case 'wclock':if(f.bat)return A.msg('시계가 멈췄다. 시간이 멈춘 것 같아 마음이 편하다. (아님)');f.bat=1;A.give('bat');A.msg('벽시계 뒤에서 AA 건전지를 슬쩍 뺐다. 회사 비품이니까 괜찮아… 괜찮겠지?');break;
   case 'door':A.msg('복도에서 구두 소리가 또각또각 가까워진다. 서둘러!');break}},
  pz:{pc:{type:'pad',title:'회사 노트북',desc:'네 자리 비밀번호. (월·일)',ans:[0,2,2,2],bad:'"비밀번호가 틀렸습니다." 김부장이 키보드 위로 걸어간다.',show:f=>f.bag?'':'<p class="dim">포스트잇: "비번 = 김부장 생일". 김부장 생일이… 언제더라?</p>',ok(f,A){f.pc0=1;A.msg('잠금 해제! 그런데 김부장이 키보드를 밟고 지나가서 표지 슬라이드가 뒤죽박죽이다. 노트북을 다시 탭해 고치자.')}},
   ppt:{type:'slide',title:'뒤죽박죽 표지',desc:'김부장이 밟은 표지 슬라이드를 원래대로 맞추세요.',img:()=>`<rect width="300" height="300" fill="#fff"/><rect width="300" height="70" fill="#ff7eb6"/><text x="150" y="46" text-anchor="middle" font-size="26" fill="#fff" font-family="Do Hyeon,sans-serif">냥냥전자 신제품 발표</text><circle cx="150" cy="170" r="62" fill="#ffd6e4"/><g transform="translate(150 182) scale(1.5)"><ellipse rx="36" ry="20" fill="#f29a3a"/><circle cx="-30" cy="-12" r="17" fill="#f29a3a"/><path d="M-44-22l2-14 10 8M-24-26l8-12 2 14" fill="#f29a3a"/><circle cx="-35" cy="-13" r="2.6" fill="#3a2030"/><circle cx="-25" cy="-13" r="2.6" fill="#3a2030"/></g><text x="150" y="268" text-anchor="middle" font-size="18" fill="#3a2030" font-family="Do Hyeon,sans-serif">발표: 신입사원 · 9:00</text>`,ok(f,A){f.pc=1;A.msg('표지 복구 완료! "발표_최종_진짜최종.pptx" 준비 끝.')}}},
  win:f=>f.pc&&f.proj,
  goal:f=>`노트북 ${f.pc?'✓':f.pc0?'— 표지 고치기':'잠금 풀기'} · 프로젝터 켜기 ${f.proj?'✓':''}`,
  hint:f=>!f.bag?'노트북 탭에서 꿈틀거리는 가방을 탭하세요.':!f.pc0?(X()?'내 생일은 3월 27일(1장 달력). 한 달 빠르면 2월 27일, 닷새 더 빠르면 2월 22일 → 0222.':'김부장 생일 2월 22일 — 0222.'):!f.pc?'노트북을 다시 탭해 표지 그림 조각을 맞추세요. 빈칸 옆 조각만 움직여요.':!f.bat?'화이트보드 탭의 벽시계에서 건전지를 빼세요.':'프로젝터 탭의 리모컨을 탭하세요.'}
 },
 choiceTitle:'오전 9시 정각',choiceText:'노트북 연결 완료, 프로젝터 ON. 문손잡이가 돌아간다. 김부장이 노트북 쪽으로 슬금슬금 다가온다.',
 choices:(S,all)=>[{e:'A',label:'김부장을 가방에 넣고 발표를 시작한다'},{e:'B',label:'김부장이 키보드를 밟게 둔다',lt:1}].concat(all?[{e:'C',label:'칭찬 스티커 다섯 장을 노트북에 붙이고 숨을 고른다'}]:[]),
 ends:{A:['칼출근의 신','"…좋은 아침입니다!" 숨 하나 흐트러지지 않은 완벽한 발표. 팀장님이 박수를 쳤다. "오늘 왜 이렇게 완벽해?" 가방 속에서 "냐." 소리가 났지만, 다들 못 들은 척해 주었다.'],
  B:['김부장의 발표','김부장이 키보드를 꾹꾹 밟자 슬라이드가 전부 고양이 사진으로 바뀌었다. 정적. 그리고 대표님이 일어나 외쳤다. "이게 바로 우리 회사 사훈이다!" 김부장은 그날 명예 사원증을 받았다. 나보다 먼저 승진할 것 같다.'],
  C:['오늘은…','스티커를 붙이고 심호흡. 문이 열리고 팀장님이 고개를 내민다. 반바지에 슬리퍼 차림이다. "…너 오늘 왜 나왔어? 오늘 창립기념일이라 휴무잖아. 난 두고 간 우산 가지러 왔고." 화이트보드 안건 3번이 반짝였다. 김부장이 하품을 했다. 셋이서 회사 앞 국밥집에 갔다.',1]},
 hiddenHint:'숨은 엔딩은 칭찬 스티커 다섯 장을 모두 모으면 열려요.'
});
}
