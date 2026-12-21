{
const X=()=>window.DIFF&&window.DIFF.cb===3;
/* ================= 눈 덮인 산장 (추리·미스터리) ================= */
const wood=(w,fl)=>`<rect x="-300" y="-500" width="960" height="884" fill="${w}"/>${[...Array(22)].map((_,i)=>`<line x1="-300" x2="660" y1="${-60+i*22}" y2="${-60+i*22}" stroke="#00000026" stroke-width="2"/>`).join('')}<rect x="-300" y="384" width="960" height="600" fill="${fl}"/>${[-260,-180,-100,-20,60,140,220,300,380,460,540,620].map(x=>`<line x1="${x}" x2="${x+(x-180)*.4}" y1="384" y2="700" stroke="#00000030"/>`).join('')}`;
const lamp=(x,y,r=150)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#cbl)"/>`;
const T=(x,y,s,t,c='#3a2618',a='middle',w=400)=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}" fill="${c}" font-family="Gowun Batang,serif" font-weight="${w===700?700:400}">${t}</text>`;
const flake=(x,y,s=1,c='#dff0ff')=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="${c}" stroke-width="2.4" stroke-linecap="round">${[0,60,120].map(a=>`<path d="M0-11V11" transform="rotate(${a})"/><path d="M-4-8 0-5 4-8M-4 8 0 5 4 8" transform="rotate(${a})" fill="none"/>`).join('')}</g>`;
const ICON={
 note:`<svg viewBox="0 0 40 40"><rect x="9" y="6" width="22" height="28" rx="2" fill="#7a4a2a"/><rect x="12" y="9" width="17" height="22" fill="#f4ecd8"/><path d="M15 14h11M15 18h11M15 22h7" stroke="#7a4a2a" stroke-width="1.6"/><circle cx="25" cy="25" r="4" fill="none" stroke="#2a4a6a" stroke-width="1.8"/><path d="M28 28l3 3" stroke="#2a4a6a" stroke-width="2"/></svg>`,
 key:`<svg viewBox="0 0 40 40"><circle cx="13" cy="20" r="7" fill="none" stroke="#d8b25a" stroke-width="3.4"/><path d="M20 20h15M30 20v6M34 20v4" stroke="#d8b25a" stroke-width="3.4"/><rect x="5" y="27" width="12" height="7" rx="2" fill="#7a4a2a"/><text x="11" y="33" text-anchor="middle" font-size="6" fill="#fff">207</text></svg>`,
 hk:`<svg viewBox="0 0 40 40"><path d="M8 10h24v22H8Z" fill="#f4f0ea"/><path d="M8 10l24 22" stroke="#e4dcd0"/><path d="M14 18q4-4 7 1t7 2" stroke="#c8323a" stroke-width="3.4" fill="none" stroke-linecap="round"/><text x="27" y="30" font-size="7" fill="#2a4a6a" font-family="serif">M</text></svg>`,
 plan:`<svg viewBox="0 0 40 40"><rect x="6" y="8" width="28" height="24" fill="#cfe0f0"/><path d="M10 26V14h10v12M20 18h10v8" stroke="#2a4a7a" stroke-width="1.6" fill="none"/><rect x="20" y="16" width="12" height="12" fill="none" stroke="#c8323a" stroke-width="2" stroke-dasharray="3 2"/></svg>`,
 skey:`<svg viewBox="0 0 40 40"><circle cx="12" cy="14" r="7" fill="none" stroke="#d8b25a" stroke-width="3.6"/><path d="M17 19 33 35M27 29l4-4M31 33l3-3" stroke="#d8b25a" stroke-width="3.6"/></svg>`,
 ckey:`<svg viewBox="0 0 40 40"><circle cx="12" cy="14" r="7" fill="none" stroke="#9aa6b0" stroke-width="3.6"/><path d="M17 19 33 35M27 29l4-4M31 33l3-3" stroke="#9aa6b0" stroke-width="3.6"/></svg>`
};
const ITEM={note:['추리 수첩','모은 단서와 진술이 적혀 있다. 살펴보기로 펼쳐 보자.'],key:['여분 열쇠','207호 열쇠고리가 달린 여분 열쇠.'],hk:['붉은 손수건','붉은 물감이 묻은 손수건. 구석에 M 이니셜.'],
 plan:['설계도 사본','산장 설계도. 2층 증축 부분에 빨간 펜으로 "허가 없음"이라고 적혀 있다.'],ckey:['주방 열쇠','사슴 박제 뿔에 걸려 있던 낡은 열쇠. 꼬리표에 "주방".'],skey:['창고 열쇠','관리실에서 챙긴 지하 창고 열쇠.']};
const EV=[
 [1,'ck','탁상시계가 11시 40분에 멈춰 있었다 — 그 시각에 몸싸움이 있었다.'],
 [1,'win','창밖 눈 위에 발자국이 없다 — 범인은 아직 산장 안에 있다.'],
 [1,'cup','깨진 찻잔에서 쌉쌀한 약 냄새가 났다 — 교수는 무언가를 마셨다.'],
 [1,'hk','침대 밑에 붉은 물감 묻은 손수건(M 이니셜)이 떨어져 있었다.'],
 [1,'memo','쪽지: "11시 반, 라운지에서 그림 보여 드릴게요 — M"'],
 [2,'st','진술 — 주인 오 씨: "11시부터 12시까지 주방에서 빵 반죽." 등산가 강 씨: "11시 반쯤 바에서 혼자 한잔." 화가 민 씨: "11시에 방에 들어가 바로 잤어요."'],
 [2,'rc','바 영수증: 23:35 위스키 한 잔 — 강. 강 씨의 말과 맞는다.'],
 [2,'ph','사진 23:38 — 이젤을 들고 복도를 걷는 민 씨. 사진 23:50 — 불 꺼진 텅 빈 주방.'],
 [2,'dough','주방 반죽 통의 발효 타이머: "반죽 시작 00:10".'],
 [2,'pal','민 씨의 팔레트엔 파랑과 하양뿐. 메모: "빨강 다 씀. 3일 전."'],
 [3,'set','주방 찻잔 세트 — 받침 넷에 잔 셋. 207호에서 깨진 찻잔과 같은 무늬.'],
 [3,'apron','오 씨 앞치마 주머니에 약 냄새 나는 찻잎 부스러기.'],
 [3,'pill','찬장 속 숨긴 수면제 — 라벨에 "설화장 주방 상비약".'],
 [4,'sketch','민 씨 스케치북: "23:30부터 45분까지 라운지에서 교수님을 기다렸지만 안 오셨다. 창피해서 잤다고 거짓말."'],
 [4,'log','강 씨 등산 일지: "23:35 바, 23:50 취침" — 영수증과 일치.'],
 [4,'mk','관리실 기록: 마스터키 23:36 207호, 23:52 지하 창고. 마스터키는 주인만 가진다.'],
 [5,'tube','새 빨간 물감 튜브. 산 아래 문구점 영수증, 구매자 서명 "오".'],
 [5,'rn','찢긴 교수의 메모: "설화장 증축부 무허가 — 월요일 군청에 알릴 것."'],
 [5,'prof','깨어난 교수: "누가 차를 가져다줬는데… 산장 앞치마를 두르고 있었어…"']];
const evOn=(S,k,ch)=>ch<S.ch||S.f[k];
const ART=`<svg viewBox="0 0 120 120"><path d="M14 64 60 26l46 38Z" fill="#e8f2fb"/><rect x="24" y="62" width="72" height="44" fill="#6a4128"/><rect x="50" y="78" width="20" height="28" fill="#2a1a10"/><rect x="30" y="70" width="14" height="12" fill="#ffd27a"/><rect x="76" y="70" width="14" height="12" fill="#ffd27a"/><rect x="80" y="34" width="8" height="18" fill="#4a2a18"/>${flake(20,20,.7)}${flake(100,16,.5)}${flake(104,96,.6)}<path d="M0 106q60-10 120 0v14H0Z" fill="#e8f2fb"/></svg>`;
const ST=[['오 씨','산장 주인','"11시부터 12시까지 주방에서 내일 아침 빵 반죽을 했어요. 한 번도 안 나왔죠."'],['강 씨','등산가','"11시 반쯤 바에서 혼자 위스키 한 잔 했소. 그 뒤엔 바로 방으로."'],['민 씨','화가','"11시에 방에 들어가서 바로 잤어요. 아무것도 못 봤어요."']];
const PHOTO=[['23:50','불 꺼진 텅 빈 주방','#2a2a30'],['23:05','바에 앉은 강 씨','#5a3a22'],['23:38','이젤을 든 민 씨, 복도','#3a4a5a'],['23:20','창밖 눈보라','#8aa6c0']];
const ph=(i,x,y,w=70)=>{const p=PHOTO[i];return `<g transform="translate(${x} ${y})"><rect width="${w}" height="${w*1.15}" fill="#f4f0ea"/><rect x="5" y="5" width="${w-10}" height="${w*.78}" fill="${p[2]}"/>${i===1?'<rect x="20" y="36" width="8" height="18" fill="#b08040"/><circle cx="44" cy="30" r="7" fill="#d9a77a"/><path d="M36 58q8-20 16 0" fill="#3a5a3a"/>':i===2?'<circle cx="30" cy="26" r="7" fill="#d9a77a"/><path d="M22 58q8-24 16 0" fill="#7a3a5a"/><path d="M44 18 54 58M50 30h10" stroke="#c9a06a" stroke-width="3"/>':i===3?'<g fill="#fff">'+[[14,14],[30,30],[50,20],[22,44],[46,48],[58,36]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="2"/>`).join('')+'</g>':'<rect x="10" y="40" width="50" height="16" fill="#444"/><circle cx="50" cy="20" r="5" fill="#555"/>'}${T(w/2,w*1.08,9,X()?['자정 10분 전','밤 11:05','1,418분','자정 40분 전'][i]:p[0],'#333')}</g>`};

window.ROOM({id:'cb',key:'cb-v1',name:'눈 덮인 산장',font:'"Gowun Batang",serif',fw:700,
 c:{m:'#9ec5ea',m2:'#d6ebff',bg1:'#1a2230',bg2:'#0e131c',ink:'#eef3f8',on:'#0c1a2a'},
 defs:`<defs><radialGradient id="cbl"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".42"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></radialGradient></defs>`,
 base:(ch)=>wood(ch.w,ch.fl),art:ART,inv0:()=>['note'],
 icon:ICON,item:ITEM,
 secret:{name:'눈꽃 배지',svg:(x,y)=>`<circle cx="${x}" cy="${y}" r="13" fill="#2a4a6a" stroke="#d6ebff" stroke-width="2"/>${flake(x,y,.8)}`,found:(n,N)=>`숨어 있던 눈꽃 배지를 찾았다! 이전 손님들이 남긴 탐정 놀이의 흔적이다. (${n}/${N})`},
 howto:['위쪽 <b>탭</b>으로 방 안을 둘러봐요','수상한 곳을 <b>탭</b>해 단서를 모아요','<b>추리 수첩</b>을 누르고 살펴보기로 단서를 정리해요','장마다 숨은 <b>눈꽃 배지</b>가 있어요'],
 warn:'마지막엔 범인을 직접 지목해요. 단서를 꼼꼼히 모으세요.',
 look(it,f,A){if(it!=='note')return null;const S=A.S;
  return `<h3>추리 수첩</h3><div class="rev">${EV.map(([ch,k,t])=>`<div class="${evOn(S,k,ch)?'':'no'}">${evOn(S,k,ch)?t:'아직 모르는 단서'}</div>`).join('')}</div><div class="row"><button class="btn lt" data-close>닫기</button></div>`},
 ch:{
 1:{name:'207호',tabs:['침대','책상','창문','문'],w:'#5a3a26',fl:'#3a2618',sec:[2,318,352],
  intro:['폭설로 길이 끊긴 산장 「설화장」. 나, 류소연은 208호에 묵고 있었다. 새벽, 옆방 207호에서 쿵 소리가 났다. 달려가 보니 한 교수는 없고 방은 엉망이었다. 그 순간 등 뒤에서 문이 쾅 닫히고 철컥, 잠기는 소리가 났다.','누군가 나를 이 방에 가뒀다. 단서부터 모으자.'],
  end:['갇힌 방의 단서','여분 열쇠로 문을 열고 나왔다. 복도 끝 라운지에서 산장 주인 오 씨, 등산가 강 씨, 화가 민 씨가 웅성거린다. 이 중에 범인이 있다.'],
  views:[
   f=>lamp(250,120)+`<rect x="40" y="250" width="250" height="110" rx="10" fill="#8a5a3a"/><rect x="36" y="200" width="30" height="170" rx="6" fill="#6a4128"/><rect x="50" y="240" width="236" height="40" rx="12" fill="#e8e0d4"/><path d="M90 258q60-30 120 6t76-4v50H80Z" fill="#7a96b8"/><path d="M100 280q40 10 80-6" stroke="#5a7698" stroke-width="3" fill="none"/>
    <rect x="62" y="222" width="70" height="30" rx="12" fill="#f4f0ea"/>${f.hk?'':`<path d="M200 372q10-6 22 0" stroke="#c8323a" stroke-width="5" stroke-linecap="round"/><circle cx="214" cy="370" r="10" fill="#c8323a" opacity=".25"/>`}<rect x="40" y="360" width="250" height="14" fill="#1a0e08" opacity=".7"/>
    <rect x="300" y="250" width="44" height="120" rx="4" fill="#6a4128"/><circle cx="322" cy="290" r="3" fill="#d8b25a"/><circle cx="322" cy="330" r="3" fill="#d8b25a"/>`,
   f=>lamp(110,130)+`<rect x="30" y="250" width="300" height="16" fill="#7a4a2a"/><path d="M44 266v118M316 266v118" stroke="#5a3420" stroke-width="10"/><path d="M90 250l-8-30h40l-8 30Z" fill="#d8b25a"/><circle cx="102" cy="196" r="26" fill="#ffd27a" opacity=".5"/>
    ${f.ck?`<g transform="rotate(80 170 236)"><rect x="150" y="214" width="40" height="38" rx="6" fill="#4a2a18"/><circle cx="170" cy="233" r="14" fill="#f4f0ea"/><path d="M170 233v-10M170 233l-8 -5" stroke="#222" stroke-width="2"/></g>`:`<g transform="rotate(80 170 236)"><rect x="150" y="214" width="40" height="38" rx="6" fill="#4a2a18"/><circle cx="170" cy="233" r="14" fill="#f4f0ea"/></g>`}
    <rect x="200" y="200" width="90" height="50" rx="6" fill="#3a5a4a"/><rect x="236" y="194" width="18" height="8" rx="3" fill="#2a4a3a"/><rect x="224" y="220" width="42" height="14" rx="3" fill="#1a2a20"/><text x="245" y="231" text-anchor="middle" font-size="9" fill="#9ec5ea" font-family="monospace">${f.bag?'OPEN':'_ _ _'}</text>
    <rect x="120" y="232" width="34" height="18" fill="#f4ecd8" transform="rotate(-8 137 241)"/>${f.memo?'':`<rect x="52" y="238" width="30" height="12" fill="#fffbe0" transform="rotate(6 67 244)"/>`}`,
   f=>`<rect x="60" y="96" width="240" height="220" fill="#cfe2f3"/><rect x="60" y="250" width="240" height="66" fill="#f4f8fc"/>${[[90,130],[140,170],[210,120],[260,160],[120,220],[230,210],[180,140]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#fff"/>`).join('')}<path d="M80 250q40-30 70-6t70-12 80 10" fill="#e3eef8"/>
    <rect x="52" y="88" width="256" height="236" fill="none" stroke="#6a4128" stroke-width="14"/><path d="M180 88v236M52 206h256" stroke="#6a4128" stroke-width="8"/><rect x="40" y="320" width="280" height="14" fill="#7a4a2a"/>
    ${f.cup?'':`<path d="M150 372l10-12 8 8 6-14 10 16" stroke="#d6ebff" stroke-width="2" fill="none"/><ellipse cx="168" cy="376" rx="26" ry="6" fill="#8a6a3a" opacity=".55"/>`}${f.cup?`<ellipse cx="168" cy="376" rx="26" ry="6" fill="#8a6a3a" opacity=".3"/>`:''}`,
   f=>lamp(180,90,170)+`<rect x="112" y="112" width="136" height="272" rx="6" fill="#00000055"/><rect x="120" y="120" width="120" height="264" rx="4" fill="${f.open?'#140c08':'#7a4a2a'}"/>${f.open?'<path d="M120 120h20v264h-20Z" fill="#9a6a4a"/>':'<rect x="134" y="140" width="92" height="96" rx="4" fill="none" stroke="#5a3420" stroke-width="4"/><rect x="134" y="256" width="92" height="100" rx="4" fill="none" stroke="#5a3420" stroke-width="4"/><circle cx="222" cy="252" r="7" fill="#d8b25a"/><rect x="216" y="262" width="12" height="18" rx="3" fill="#2a1a10"/>'}
    <rect x="262" y="150" width="70" height="92" rx="4" fill="#f4ecd8"/>${T(297,170,11,'설화장','#3a2618','middle',700)}${T(297,190,16,'207호','#7a2a14','middle',700)}${T(297,210,8,'이용 안내','#5a4a3a')}<path d="M272 220h50M272 228h40" stroke="#bba"/>
    <rect x="30" y="180" width="60" height="70" rx="4" fill="#5a3420"/>${[0,1,2].map(i=>`<circle cx="${44+i*16}" cy="196" r="3" fill="#d8b25a"/><path d="M${44+i*16} 199v14" stroke="#aaa" stroke-width="2"/>`).join('')}${T(60,240,8,'열쇠걸이','#f4ecd8')}`
  ],
  hot:[f=>[['bed',40,200,250,170],['under',150,350,120,40],['closet',300,250,44,120]],f=>[['clock',140,200,70,70],['bag',196,190,100,64],['nb',112,222,50,36],['memo',44,226,46,30],['lamp',80,180,50,70]],f=>[['window',52,88,256,236],['cup',130,350,80,40]],f=>[['door',120,120,120,264],['plate',262,150,70,92],['hooks',30,180,60,70]]],
  act(k,f,A){switch(k){
   case 'bed':A.msg('이불이 반쯤 바닥에 끌려 있다. 누군가 급히 교수를 일으켜 데려간 것 같다.');break;
   case 'under':if(f.hk)return A.msg('침대 밑엔 먼지뿐.');f.hk=1;A.give('hk');A.msg('침대 밑에 붉은 물감이 묻은 손수건! 구석에 M이라는 이니셜이 수놓여 있다.');break;
   case 'closet':A.msg('옷장 안엔 교수의 두꺼운 외투가 그대로 걸려 있다. 이 날씨에 외투 없이 밖으로 나갔을 리 없다.');break;
   case 'clock':f.ck=1;A.msg('넘어진 탁상시계. 바늘이 11시 40분에서 멈춰 있다. 그때 무슨 일이 있었던 걸까.');break;
   case 'nb':f.nbk=1;A.msg(X()?'교수의 손수첩: "자꾸 잊어버리니 수수께끼로 적어 둔다 — 가방 비밀번호는 세 자리. 내 방 번호와 같은 숫자 세 개로 되어 있고, 내 방 번호보다 정확히 495 크다."':'교수의 손수첩: "자꾸 잊어버리니 적어 둔다 — 가방 비밀번호는 내 방 번호를 거꾸로."');break;
   case 'memo':if(f.memo)return A.msg('쪽지는 수첩에 옮겨 적었다.');f.memo=1;A.msg('책상 위 쪽지: "11시 반, 라운지에서 그림 보여 드릴게요 — M"');break;
   case 'lamp':A.msg('스탠드 불빛이 따뜻하다. 갓에 손자국 같은 건 없다.');break;
   case 'bag':if(f.bag)return A.msg('열린 여행 가방. 옷가지뿐이다.');A.pz('bag');break;
   case 'window':f.win=1;A.msg('창문은 안에서 걸쇠가 걸려 있다. 창틀과 바깥 눈 위에 발자국 하나 없다. 아무도 창문으로 나가지 않았다.');break;
   case 'cup':if(f.cup)return A.msg('깨진 찻잔 조각.');f.cup=1;A.msg('깨진 찻잔. 바닥에 남은 차에서 쌉쌀한 약 냄새가 난다. 교수는 이걸 마시고 쓰러진 걸까?');break;
   case 'plate':A.msg('「설화장 207호 이용 안내 — 체크아웃은 11시, 벽난로 불은 직원에게.」 이 방은 207호다.');break;
   case 'hooks':A.msg('열쇠걸이가 비어 있다. 원래 걸려 있던 여분 열쇠를 누군가 치운 것 같다.');break;
   case 'door':if(f.open)return A.msg('문이 열려 있다. 라운지 쪽에서 사람들 목소리가 들린다.');if(A.has('key')){A.take('key');f.open=1;A.vib('ok');A.sfx.ok();A.msg('여분 열쇠로 문을 열었다! '+(cnt(f)<5?`하지만 나가기 전에 이 방의 단서를 모두 모으자. (${cnt(f)}/5)`:''))}else A.msg('밖에서 잠겼다. 손잡이를 아무리 돌려도 꿈쩍 않는다. 열쇠가 필요하다.');break}},
  pz:{bag:{type:'wheel',chars:'0123456789',title:'여행 가방 다이얼 자물쇠',desc:'▲▼로 숫자 바퀴를 돌려 세 자리를 맞추세요.',ans:['7','0','2'],bad:'철컥, 안 열린다.',ok(f,A){f.bag=1;A.give('key');A.give('plan');A.msg('가방이 열렸다! 안에서 여분 열쇠와 산장 설계도 사본이 나왔다. 증축 부분에 빨간 펜으로 "허가 없음".')}}},
  win:f=>f.open&&cnt(f)>=5,
  goal:(f,A)=>!f.open?(A.has('key')?'여분 열쇠로 문 열기':`단서 모으기 (${cnt(f)}/5) · 방을 빠져나갈 열쇠 찾기`):`남은 단서 모으기 (${cnt(f)}/5)`,
  hint:(f,A)=>!f.bag?(f.nbk?(X()?'2·0·7로 만들 수 있는 세 자리 중 207 + 495 = 702가 있어요.':'가방 비밀번호는 방 번호(207)를 거꾸로 — 702예요.'):'책상 탭의 수첩을 읽어 보세요. 방 번호는 문 탭 안내문에 있어요.'):!f.open?'문 탭에서 문을 탭하면 열쇠를 써요.':`아직 못 본 단서: ${[['ck','책상의 시계'],['memo','책상의 쪽지'],['hk','침대 밑'],['win','창문'],['cup','창문 아래 깨진 찻잔']].filter(x=>!f[x[0]]).map(x=>x[1]).join(', ')}`},
 2:{name:'라운지',tabs:['벽난로','사진 벽','바','방명록'],w:'#4a2e1e',fl:'#2e1c12',sec:[3,58,330],
  intro:['라운지엔 세 사람이 있다. 산장 주인 오 씨가 말한다. "경찰은 눈이 그쳐야 올 수 있대요. 그때까지 아무도 못 나갑니다." 교수는 아직 찾지 못했다.','세 사람의 진술을 모으고, 거짓말을 찾아내자.'],
  end:['사슴 뿔의 열쇠','주방 문이 삐걱 열린다. 오 씨의 얼굴이 하얗게 질렸다.'],
  views:[
   f=>lamp(180,250,190)+`<path d="M100 384V210h160v174Z" fill="#6a6a70"/><path d="M90 210h180v-16H90Z" fill="#7a4a2a"/><path d="M130 384V270q50-40 100 0v114Z" fill="#140a06"/><path d="M150 380q10-50 30-60 4 30 20 10 16 30 10 50Z" fill="#ff8a3a"/><path d="M164 380q8-30 18-34 4 20 14 6 6 20 2 28Z" fill="#ffd27a"/>
    <g transform="translate(180 128)"><ellipse rx="22" ry="26" fill="#7a5a3a"/><path d="M-14-20q-30-30-20-60M-14-20q-40-10-40-36M14-20q30-30 20-60M14-20q40-10 40-36" stroke="#d8c8a8" stroke-width="5" fill="none" stroke-linecap="round"/>${f.ckey?'':'<circle cx="-34" cy="-60" r="5" fill="none" stroke="#9aa6b0" stroke-width="3"/><path d="M-34-55v12" stroke="#9aa6b0" stroke-width="3"/>'}<circle cx="-8" cy="-4" r="3" fill="#111"/><circle cx="8" cy="-4" r="3" fill="#111"/></g>
    <path d="M300 384l12-110M330 384l-12-110M296 300h40" stroke="#a07a4a" stroke-width="5"/><rect x="286" y="236" width="64" height="50" fill="#f4f0ea"/><path d="M290 270q14-20 28-6t28-8v26h-56Z" fill="#7a9ac0"/><rect x="40" y="326" width="56" height="10" rx="5" fill="#d8c8a8"/>${['#e8eef6','#7a9ac0','#2a4a7a','#f4ecd8'].map((c,i)=>`<circle cx="${52+i*12}" cy="320" r="5" fill="${c}"/>`).join('')}`,
   f=>lamp(180,120,200)+`<rect x="30" y="110" width="300" height="200" fill="#b08a5a" stroke="#6a4128" stroke-width="6"/>${[0,1,2,3].map(i=>`<g transform="rotate(${[-6,4,-3,7][i]} ${80+i*68} 190)">${ph(i,48+i*68,150,62)}</g>`).join('')}${[0,1,2,3].map(i=>`<circle cx="${79+i*68}" cy="152" r="4" fill="#c8323a"/>`).join('')}${T(180,296,12,f.ph?'뒷면: 사·슴·뿔·에':'시간 순서대로 걸면 좋은 일이 생겨요 ♪','#3a2618')}`,
   f=>lamp(120,110,170)+`<rect x="20" y="280" width="200" height="104" fill="#5a3420"/><rect x="14" y="270" width="212" height="14" rx="4" fill="#8a5a3a"/>${[40,70,100,130,160,190].map((x,i)=>`<rect x="${x}" y="${170+i%2*8}" width="14" height="${44-i%2*8}" rx="3" fill="${['#2a5a3a','#7a2a2a','#c9a06a','#3a3a6a','#8a6a2a','#5a2a4a'][i]}"/>`).join('')}<rect x="30" y="216" width="190" height="8" fill="#6a4128"/>
    ${f.rc?'':'<rect x="150" y="258" width="22" height="14" fill="#f4f0ea" transform="rotate(-10 161 265)"/>'}
    <rect x="236" y="150" width="108" height="110" fill="#1a1008"/><rect x="242" y="156" width="96" height="98" fill="#3a2a1a"/><ellipse cx="290" cy="234" rx="32" ry="12" fill="#c9c0b0"/><ellipse cx="290" cy="228" rx="26" ry="10" fill="#f4e8d0"/><rect x="306" y="190" width="24" height="18" rx="3" fill="#2a2a30"/><text x="318" y="203" text-anchor="middle" font-size="8" fill="#7aff9a" font-family="monospace">⏱</text>${T(290,148,10,'주방 창구','#f4ecd8')}
    <rect x="230" y="300" width="110" height="84" rx="4" fill="${f.cel?'#140a06':'#5a3a26'}" stroke="#3a2010" stroke-width="4"/>${T(285,330,10,'주방','#f4ecd8','middle',700)}${f.cel?'':'<rect x="278" y="342" width="14" height="18" rx="3" fill="#9aa6b0"/>'}`,
   f=>lamp(180,140,180)+`<rect x="80" y="250" width="200" height="20" fill="#7a4a2a"/><path d="M100 270v114M260 270v114" stroke="#5a3420" stroke-width="10"/><path d="M110 250l70-10 70 10-70 6Z" fill="#f4ecd8"/><path d="M180 240v16" stroke="#7a4a2a" stroke-width="2"/>${[0,1,2].map(i=>`<path d="M${120+i*14} ${246-i}h40" stroke="#998" stroke-width="1.2"/>`).join('')}
    <rect x="200" y="206" width="60" height="40" fill="#f4f0ea" transform="rotate(8 230 226)"/>${T(232,228,8,'진술서','#7a2a14','middle',700)}<rect x="40" y="130" width="90" height="80" rx="4" fill="#f4ecd8"/>${T(85,150,10,'방명록 규칙','#3a2618','middle',700)}${T(85,170,8,'체크인 시 서명','#5a4a3a')}${T(85,184,8,'분실물은 주인에게','#5a4a3a')}
    <rect x="40" y="310" width="40" height="60" rx="6" fill="#7a96b8"/><rect x="36" y="304" width="48" height="10" rx="4" fill="#5a7698"/>`
  ],
  hot:[f=>[['deer',130,60,100,100],['fire',100,200,160,184],['easel',284,230,70,150],['palette',36,300,64,40]],f=>[['photos',30,110,300,200]],f=>[['bottles',30,160,190,60],['rc',140,250,44,30],['dough',236,150,108,110],['cellar',230,300,110,84],['bar',20,270,120,40]],f=>[['book',100,236,160,30],['st',196,196,70,56],['rules',40,130,90,80],['umb',36,300,50,70]]],
  act(k,f,A){switch(k){
   case 'deer':if(f.ckey)return A.msg('사슴 박제. 뿔이 텅 비었다.');if(f.ph){f.ckey=1;A.give('ckey');A.msg('사진 뒷면대로 사슴 뿔을 살펴보니… 낡은 열쇠가 걸려 있다! 이 자리를 아는 건 산장 사람뿐일 텐데.')}else A.msg('벽난로 위 사슴 박제. 뿔이 웅장하다. 뿔 끝에 뭔가 반짝인 것 같기도 하고…');break;
   case 'fire':A.msg('장작이 타닥타닥 탄다. 손님들은 다들 불 근처에 모여 있다. 오 씨는 자꾸 주방 쪽을 힐끔거린다.');break;
   case 'easel':A.msg('민 씨의 이젤. 눈 덮인 산을 파랗게 그린 그림이 걸려 있다. 빨간색은 한 군데도 없다.');break;
   case 'palette':f.pal=1;A.msg('민 씨의 팔레트. 파랑과 하양뿐이다. 빨간 칸은 바싹 말라 비어 있고, 옆에 메모: "빨강 다 씀. 3일 전."');break;
   case 'photos':if(f.ph)return A.card(`<h3>사진 벽</h3><div class="rnote">23:05 바에 앉은 강 씨 → 23:20 창밖 눈보라 → <b>23:38 이젤을 든 민 씨, 복도</b> → <b>23:50 불 꺼진 텅 빈 주방</b><br>뒷면 글자: 사 · 슴 · 뿔 · 에</div><div class="row"><button class="btn lt" data-close>닫기</button></div>`);A.pz('photo');break;
   case 'bottles':A.msg('선반 가득 술병. 위스키 한 병만 뚜껑이 열려 있다.');break;
   case 'rc':if(f.rc)return A.msg('영수증은 수첩에 옮겨 적었다.');f.rc=1;A.msg('바 영수증: "23:35 위스키 1잔 — 강". 강 씨 말과 맞는다.');break;
   case 'bar':A.msg('바 의자 하나가 아직 따뜻하다… 는 건 기분 탓이겠지.');break;
   case 'dough':f.dough=1;A.msg('주방 창구 너머 반죽 통. 발효 타이머 화면에 "반죽 시작 00:10 / 완료 02:10". 11시부터 반죽했다던 오 씨의 말과 다르다.');break;
   case 'cellar':if(f.cel)return A.msg('주방 문이 열려 있다.');if(A.has('ckey')){A.take('ckey');f.cel=1;A.vib('ok');A.sfx.ok();A.msg('주방 열쇠가 맞는다! 문이 열렸다.'+(cnt2(f)<5?` 들어가기 전에 라운지 단서도 모두 챙기자. (${cnt2(f)}/5)`:''))}else A.msg('바 옆 주방 문. "손님 출입 금지". 잠겨 있다. 열쇠는 산장 사람만 아는 곳에 있을 것이다.');break;
   case 'book':A.msg('방명록. 이번 주 손님은 한 교수(207호), 강 씨(203호), 민 씨(205호), 그리고 나(208호).');break;
   case 'st':f.st=1;A.card(`<h3>진술서</h3><div class="rev">${ST.map(s=>`<div><b>${s[0]}</b> · ${s[1]}<br>${s[2]}</div>`).join('')}</div><p class="dim">추리 수첩에 옮겨 적었다.</p><div class="row"><button class="btn lt" data-close>닫기</button></div>`);break;
   case 'rules':A.msg('「분실물은 주인에게 맡겨 주세요. 주방 열쇠는 주인만 관리합니다.」');break;
   case 'umb':A.msg('우산꽂이. 장화 세 켤레, 전부 바싹 말라 있다. 오늘 밤 밖에 나간 사람은 없다.');break}},
  pz:{photo:{type:'seq',title:'사진 벽',desc:'사진 아래 시각을 보고, 이른 시각부터 차례로 탭하세요.',show:()=>`<div class="rpic"><svg viewBox="0 0 300 100">${[0,1,2,3].map(i=>ph(i,8+i*74,6,66)).join('')}</svg></div>`,
   opts:PHOTO.map(p=>p[1]),ans:[1,3,2,0],bad:'순서가 틀렸다. 사진 아래 시각을 다시 보자.',ok(f,A){f.ph=1;A.msg('사진을 시간 순서로 걸자 뒷면 글자가 이어진다: "사 · 슴 · 뿔 · 에". 그리고 23:50 사진 속 주방은 텅 비어 있다!')}}},
  win:f=>f.cel&&cnt2(f)>=5,
  goal:(f,A)=>!f.ph?`진술과 증거 모으기 (${cnt2(f)}/5) · 사진 벽을 시간 순서로`:!f.cel?(A.has('ckey')?'주방 열쇠로 주방 문 열기':'사진 뒷면이 가리키는 곳 찾기'):`남은 단서 모으기 (${cnt2(f)}/5)`,
  hint:(f,A)=>!f.ph?(X()?'하루 1,418분째 = 23시 38분. 이른 순서: 밤 11:05(강 씨) → 자정 40분 전(눈보라) → 1,418분(민 씨) → 자정 10분 전(주방).':'사진 벽에서 시각이 이른 순서로: 23:05 강 씨 → 23:20 눈보라 → 23:38 민 씨 → 23:50 주방.'):!f.ckey?'벽난로 탭의 사슴 박제 뿔을 탭하세요.':!f.cel?'바 탭 오른쪽 아래 주방 문을 탭하세요.':`아직 못 본 단서: ${[['st','방명록 탭 진술서'],['rc','바 탭 영수증'],['dough','바 탭 주방 창구'],['pal','벽난로 탭 팔레트'],['ph','사진 벽']].filter(x=>!f[x[0]]).map(x=>x[1]).join(', ')}`},
 3:{name:'주방',tabs:['조리대','찬장','오븐','뒷문'],w:'#5a4a3a',fl:'#3a2e24',sec:[2,306,352],
  intro:['사슴 뿔 열쇠로 연 문 너머는 주방이었다. 오 씨가 "주방은 손님 출입 금지예요!" 하고 외쳤지만 이미 늦었다.','오 씨의 주방. 11시부터 여기서 반죽했다는 말이 사실인지 보자.'],
  end:['오 씨의 주방','찻잔도, 약병도, 앞치마도 이 주방에서 나왔다. 뒷계단을 오르면 2층 객실 복도. 다른 손님들의 방과 굳게 잠긴 관리실이 있다.'],
  views:[
   f=>lamp(180,110,190)+`<rect x="20" y="260" width="320" height="16" fill="#c9b8a0"/><rect x="20" y="276" width="320" height="108" fill="#7a5a3a"/>${[60,140,220,300].map(x=>`<circle cx="${x}" cy="330" r="5" fill="#d8b25a"/>`).join('')}
    <rect x="40" y="240" width="110" height="20" rx="4" fill="#8a6a4a"/>${[0,1,2].map(i=>`<path d="M${54+i*30} 240h20l-3 -18h-14Z" fill="#f4f0ea" stroke="#2a4a7a" stroke-width="1.5"/><path d="M${57+i*30} 230h14" stroke="#2a4a7a" stroke-width="1.5"/>`).join('')}<ellipse cx="144" cy="242" rx="10" ry="3" fill="#f4f0ea" stroke="#2a4a7a" stroke-width="1.5"/>
    <rect x="190" y="150" width="80" height="96" rx="4" fill="#f4ecd8"/>${T(230,168,10,'아침 빵 레시피','#3a2618','middle',700)}${T(230,188,9,'밀가루 5컵','#5a4a3a')}${T(230,203,9,'물 2컵','#5a4a3a')}${T(230,218,9,'소금 1스푼','#5a4a3a')}${T(230,233,9,'효모 3스푼','#5a4a3a')}
    <path d="M300 140v20" stroke="#6a4128" stroke-width="3"/>${f.apron?'':'<path d="M286 160h28l6 80h-40Z" fill="#e8e0d0"/><rect x="290" y="196" width="20" height="16" fill="#c9b8a0"/>'}`,
   f=>lamp(180,100,180)+`<rect x="50" y="110" width="260" height="250" rx="6" fill="#6a4a2e" stroke="#4a3020" stroke-width="5"/><path d="M180 110v250M50 235h260" stroke="#4a3020" stroke-width="5"/>${f.cab?'<rect x="54" y="114" width="122" height="117" fill="#2a1a10"/>'+(f.pill?'':'<rect x="96" y="160" width="20" height="34" rx="4" fill="#f4f0ea"/><rect x="96" y="156" width="20" height="8" rx="2" fill="#3a7ac8"/>'):''}
    <rect x="150" y="160" width="60" height="40" rx="6" fill="#2a2a30" stroke="#d8b25a" stroke-width="2"/>${T(180,184,9,f.cab?'OPEN':'_ _ _ _','#d8b25a')}<rect x="194" y="244" width="66" height="44" fill="#fffbe0" transform="rotate(4 227 266)"/>${T(227,262,8,'비번: 빵 레시피','#3a2618')}${T(227,276,8,'숫자 순서대로','#3a2618')}`,
   f=>lamp(180,160,170)+`<rect x="90" y="150" width="180" height="200" rx="10" fill="#3a3a40"/><rect x="110" y="200" width="140" height="100" rx="6" fill="#141418" stroke="#6a6a70" stroke-width="4"/><path d="M120 214h120M120 286h120" stroke="#2a2a30" stroke-width="3"/>${[120,160,200,240].map(x=>`<circle cx="${x}" cy="174" r="8" fill="#2a2a30" stroke="#8a8a90" stroke-width="2"/>`).join('')}${T(180,330,10,'온도 0℃ · 꺼짐','#9ec5ea')}
    <rect x="290" y="300" width="40" height="70" rx="6" fill="#c9b8a0"/><rect x="288" y="296" width="44" height="8" rx="3" fill="#a8987a"/>`,
   f=>lamp(180,90,170)+`<rect x="112" y="112" width="136" height="272" rx="6" fill="#00000055"/><rect x="120" y="120" width="120" height="264" rx="4" fill="${f.out?'#140c08':'#6a4128'}"/>${f.out?'<path d="M120 120h20v264h-20Z" fill="#8a5a3a"/>'+[0,1,2,3,4].map(i=>`<rect x="${150+i*14}" y="${360-i*40}" width="60" height="8" fill="#5a3420"/>`).join(''):'<rect x="120" y="240" width="120" height="14" fill="#3a2010"/>'}${T(180,108,10,'뒷계단 → 2층','#f4ecd8')}
    <rect x="270" y="150" width="70" height="80" fill="#cfe2f3"/><rect x="266" y="146" width="78" height="88" fill="none" stroke="#6a4128" stroke-width="6"/><path d="M270 210q30-14 70 0v20h-70Z" fill="#f4f8fc"/>`
  ],
  hot:[f=>[['cups',40,216,120,46],['recipe',190,150,80,96],['apron',280,150,46,96],['drawer',20,280,320,80]],f=>[['cab',50,110,260,250]],f=>[['oven',90,150,180,200],['flour',288,296,46,76]],f=>[['back',120,120,120,264],['kwin',266,146,78,88]]],
  act(k,f,A){switch(k){
   case 'cups':f.set=1;A.msg('파란 줄무늬 찻잔 세트. 받침은 넷인데 잔은 셋뿐이다. 207호에서 깨진 찻잔과 같은 무늬다!');break;
   case 'recipe':f.rcp=1;A.msg(X()?'「아침 빵 (4인분): 밀가루 10컵 · 물 4컵 · 소금 2스푼 · 효모 6스푼」 귀퉁이에 오 씨 글씨: "찬장 = 2인분 기준, 적힌 순서대로."':'「아침 빵: 밀가루 5컵 · 물 2컵 · 소금 1스푼 · 효모 3스푼」');break;
   case 'apron':if(f.apron)return A.msg('앞치마는 수첩에 적었다.');f.apron=1;A.msg('오 씨의 앞치마. 주머니에서 쌉쌀한 약 냄새가 나는 찻잎 부스러기가 나왔다.');break;
   case 'drawer':A.msg('서랍엔 국자, 거품기, 밀대. 밀대엔 반죽이 말라붙어 있지 않다.');break;
   case 'cab':if(f.pill)return A.msg('찬장엔 밀가루 포대와 잼뿐.');if(f.cab){f.pill=1;A.msg('찬장 안쪽 약병. 라벨: "설화장 주방 상비약 — 수면제". 반쯤 비어 있다.');break}A.pz('cab');break;
   case 'oven':A.msg('오븐이 차갑다. 11시부터 빵을 준비했다면 예열 정도는 했을 텐데.');break;
   case 'flour':A.msg('밀가루 포대. 손자국이 하나도 없다.');break;
   case 'kwin':A.msg('주방 창밖 눈밭에도 발자국이 없다.');break;
   case 'back':if(f.out)return A.msg('뒷계단이 2층으로 이어진다.');if(cntK(f)<3)return A.msg(`뒷계단 문. 올라가기 전에 주방 단서를 모두 챙기자. (${cntK(f)}/3)`);f.out=1;A.msg('빗장을 풀자 좁은 뒷계단이 나왔다.');break}},
  pz:{cab:{type:'pad',title:'찬장 자물쇠',desc:'네 자리 숫자를 맞추세요.',ans:[5,2,1,3],bad:'덜컥. 열리지 않는다.',ok(f,A){f.cab=1;A.msg('찬장이 열렸다. 안쪽 깊숙이 약병 하나가 숨겨져 있다.')}}},
  win:f=>f.out,
  goal:f=>!f.out?`주방 단서 모으기 (${cntK(f)}/3) · 뒷계단으로`:'',
  hint:f=>!f.set?'조리대 탭의 찻잔 세트를 보세요.':!f.apron?'조리대 탭 오른쪽 앞치마를 보세요.':!f.cab?(X()?'4인분 레시피를 반으로: 밀가루 5 · 물 2 · 소금 1 · 효모 3 → 5213.':'레시피 숫자 순서대로 — 찬장 비번은 5213이에요.'):!f.pill?'열린 찬장을 한 번 더 탭하세요.':'뒷문 탭의 문을 탭하세요.'},
 4:{name:'2층 복도',tabs:['민 씨 방','강 씨 방','관리실','계단'],w:'#4a3424',fl:'#2e2016',sec:[1,70,356],
  intro:['2층 객실 복도. 손님들은 모두 라운지에 있다. 민 씨와 강 씨의 방문이 살짝 열려 있고, 복도 끝엔 "관리실 — 관계자 외 출입 금지".','남의 방을 보는 건 미안하지만… 진실이 먼저다.'],
  end:['마스터키의 기록','23시 36분, 마스터키로 207호가 열렸다. 마스터키는 오 씨만 가지고 있다. 계단 아래 지하 창고에서 누군가 끙끙대는 소리가 들린다.'],
  views:[
   f=>lamp(180,120,180)+`<path d="M90 384l20-150M150 384l-20-150M86 300h64" stroke="#a07a4a" stroke-width="5"/><rect x="70" y="160" width="100" height="90" fill="#f4f0ea"/><circle cx="120" cy="196" r="20" fill="none" stroke="#7a9ac0" stroke-width="3"/><path d="M100 240q20-26 40 0" fill="none" stroke="#7a9ac0" stroke-width="3"/><path d="M104 188h10M126 188h10" stroke="#7a9ac0" stroke-width="2"/>
    <rect x="200" y="300" width="120" height="70" rx="6" fill="#8a6a4a"/><rect x="220" y="282" width="70" height="20" fill="#2a4a7a" transform="rotate(-6 255 292)"/>${T(255,296,8,'스케치북','#f4ecd8')}<rect x="220" y="130" width="90" height="120" fill="#cfe2f3" stroke="#6a4128" stroke-width="6"/>`,
   f=>lamp(180,120,180)+`<rect x="40" y="260" width="180" height="110" rx="10" fill="#5a7a5a"/><rect x="50" y="230" width="60" height="40" rx="12" fill="#f4f0ea"/><path d="M240 384V200q30-30 60 0v184Z" fill="#c86a3a"/><rect x="250" y="250" width="40" height="30" rx="4" fill="#a8502a"/><path d="M270 200v-30" stroke="#9aa6b0" stroke-width="4"/>
    <rect x="130" y="200" width="80" height="50" fill="#e8d8a8" transform="rotate(-4 170 225)"/>${T(170,222,8,'등산 일지','#3a2618')}`,
   f=>lamp(180,90,180)+(f.office?`<rect x="40" y="120" width="280" height="250" fill="#2a1a10"/><rect x="60" y="140" width="140" height="110" fill="#f4ecd8"/>${T(130,160,10,'마스터키 사용 기록','#3a2618','middle',700)}${T(130,182,9,'23:36 — 207호','#7a2a14')}${T(130,200,9,'23:52 — 지하 창고','#7a2a14')}${T(130,218,8,'00:05 — 주방','#5a4a3a')}
    <rect x="220" y="150" width="80" height="90" fill="#5a3420"/>${[0,1,2,3].map(i=>`<circle cx="${236+(i%2)*40}" cy="${170+(i>>1)*40}" r="3" fill="#d8b25a"/>`).join('')}${f.skey?'':'<circle cx="276" cy="210" r="6" fill="none" stroke="#9aa6b0" stroke-width="3"/><path d="M276 216v14" stroke="#9aa6b0" stroke-width="3"/>'}${T(260,256,8,'열쇠걸이','#f4ecd8')}`
    :`<rect x="112" y="112" width="136" height="272" rx="6" fill="#00000055"/><rect x="120" y="120" width="120" height="264" rx="4" fill="#5a3420"/><rect x="140" y="150" width="80" height="30" fill="#f4ecd8"/>${T(180,170,11,'관리실','#7a2a14','middle',700)}<rect x="258" y="220" width="54" height="70" rx="6" fill="#2a2a30" stroke="#d8b25a" stroke-width="2"/>${T(285,250,9,'비번','#d8b25a')}${T(285,270,9,'_ _ _ _','#d8b25a')}`),
   f=>lamp(180,100,180)+`${[0,1,2,3,4,5].map(i=>`<rect x="${120+i*18}" y="${384-i*28}" width="${130-i*18}" height="10" fill="#6a4128"/>`).join('')}<rect x="120" y="230" width="90" height="154" fill="${f.down?'#140c08':'#4a3020'}" opacity=".9"/>${T(165,300,10,f.down?'지하로':'지하 창고 🔒','#f4ecd8')}
    <rect x="30" y="130" width="80" height="100" rx="4" fill="#f4ecd8"/>${T(70,150,10,'설화장','#3a2618','middle',700)}${T(70,172,8,X()?'☎ 전화번호 3개':'☎ 033-555-0702','#7a2a14')}<path d="M40 186h60M40 196h50" stroke="#bba"/><rect x="250" y="140" width="84" height="70" fill="#fffbe0" transform="rotate(-3 292 175)"/>${T(292,162,8,'직원 공지','#3a2618','middle',700)}${T(292,180,8,'관리실 비번 =','#3a2618')}${T(292,194,8,'대표 전화 끝 4자리','#3a2618')}`
  ],
  hot:[f=>[['portrait',70,160,100,90],['sketch',200,276,120,94],['mwin',220,130,90,120]],f=>[['log',126,196,90,58],['pack',240,170,60,214],['rbed',40,230,180,140]],f=>f.office?[['board',60,140,140,110],['hooks',220,150,80,90]]:[['odoor',120,120,120,264],['opad',258,220,54,70]],f=>[['stairs',120,230,140,154],['poster',30,130,80,100],['notice',250,140,84,70]]],
  act(k,f,A){switch(k){
   case 'portrait':A.msg('그리다 만 초상화. 안경 쓴 얼굴… 한 교수다.');break;
   case 'sketch':f.sketch=1;A.msg('민 씨의 스케치북 마지막 장: "23:30 라운지에서 교수님 기다림. 45분까지 안 오심. 바람맞은 게 창피해서 그냥 잤다고 해 버렸다…"');break;
   case 'mwin':A.msg('창밖은 온통 하얗다.');break;
   case 'log':f.log=1;A.msg('강 씨의 등산 일지: "23:35 바에서 위스키 한 잔. 23:50 취침. 내일은 맑기를." 영수증과 시간이 딱 맞는다.');break;
   case 'pack':A.msg('커다란 등산 배낭. 로프와 아이젠. 산장 안에선 쓸 일이 없어 보인다.');break;
   case 'rbed':A.msg('강 씨 침대. 이불이 반듯하다. 일찍 자고 일찍 일어나는 사람인 듯.');break;
   case 'odoor':case 'opad':A.pz('office');break;
   case 'board':f.mk=1;A.msg('마스터키 사용 기록: "23:36 — 207호 / 23:52 — 지하 창고 / 00:05 — 주방". 마스터키는 주인만 가진다.');break;
   case 'hooks':if(f.skey)return A.msg('열쇠걸이.');f.skey=1;A.give('skey');A.msg('열쇠걸이에서 "지하 창고" 꼬리표가 달린 열쇠를 챙겼다.');break;
   case 'poster':A.msg(X()?'설화장 안내판. 전화번호가 셋이다. 예약 033-555-1418 · 대표 033-555-0702 · 매점 033-555-2356.':'설화장 안내판. 대표 전화 033-555-0702.');break;
   case 'notice':A.msg(X()?'직원 공지: "관리실 비번 = 안내판 전화번호 중, 끝 4자리가 9로 나누어떨어지는 것의 끝 4자리."':'직원 공지: "관리실 비번 = 대표 전화 끝 4자리".');break;
   case 'stairs':if(f.down)return A.msg('계단이 지하로 이어진다.');if(!A.has('skey'))return A.msg('지하 창고로 내려가는 문이 잠겨 있다.');if(cnt4(f)<3)return A.msg(`내려가기 전에 2층 단서를 모두 챙기자. (${cnt4(f)}/3)`);A.take('skey');f.down=1;A.vib('ok');A.sfx.ok();A.msg('창고 열쇠로 문을 열었다. 아래에서 신음 소리가 들린다.');break}},
  pz:{office:{type:'pad',title:'관리실 도어락',desc:'네 자리 숫자를 누르세요.',ans:[0,7,0,2],bad:'삐빅. 틀렸다.',ok(f,A){f.office=1;A.msg('관리실 문이 열렸다. 벽에 마스터키 사용 기록판, 그리고 열쇠걸이.')}}},
  win:f=>f.down,
  goal:(f,A)=>!f.office?`2층 단서 모으기 (${cnt4(f)}/3) · 관리실 열기`:!f.down?`2층 단서 (${cnt4(f)}/3) · 창고 열쇠로 계단 문 열기`:'',
  hint:(f,A)=>!f.sketch?'민 씨 방의 스케치북을 보세요.':!f.log?'강 씨 방의 등산 일지를 보세요.':!f.office?(X()?'각 자리 숫자의 합이 9의 배수면 9로 나누어떨어져요. 1+4+1+8 = 14 ✗, 0+7+0+2 = 9 ✓, 2+3+5+6 = 16 ✗ → 0702.':'계단 탭 안내판의 전화 끝 4자리 — 관리실 비번은 0702예요.'):!f.mk?'관리실의 기록판을 보세요.':!f.skey?'관리실 열쇠걸이를 탭하세요.':'계단 탭의 계단 문을 탭하세요.'},
 5:{name:'지하 창고',tabs:['선반','작업대','보일러','저장고'],w:'#3a3632',fl:'#24211e',sec:[2,64,360],
  intro:['차가운 계단을 내려가자 보일러가 웅웅 울린다. 안쪽 와인 저장고 문틈으로 누군가 끙끙대는 소리가 들린다.','지하 창고다. 교수를 찾고, 범인을 밝혀내자.'],end:['',''],
  views:[
   f=>lamp(180,100,190)+`${[150,230,310].map(y=>`<rect x="30" y="${y}" width="300" height="10" fill="#6a4128"/>`).join('')}<path d="M40 150v230M320 150v230" stroke="#5a3420" stroke-width="8"/>
    ${[50,90,130,170,210,250,290].map((x,i)=>`<rect x="${x}" y="124" width="26" height="26" rx="5" fill="${['#c8323a','#e8a030','#8a3a6a','#c8323a','#e8a030','#c8323a','#8a3a6a'][i]}" opacity=".85"/><rect x="${x-2}" y="120" width="30" height="6" rx="2" fill="#d8c8a8"/>`).join('')}
    ${[60,110,160,250,290].map(x=>`<rect x="${x}" y="200" width="24" height="30" rx="6" fill="#b08a5a"/>`).join('')}
    ${[70,140,210,270].map(x=>`<rect x="${x}" y="272" width="40" height="38" fill="#8a6a3a"/>`).join('')}`,
   f=>lamp(180,140,190)+`<rect x="30" y="260" width="300" height="18" fill="#7a5a3a"/><path d="M50 278v106M310 278v106" stroke="#4a3420" stroke-width="10"/>
    <rect x="130" y="130" width="100" height="80" fill="#c9a06a" stroke="#6a4128" stroke-width="6"/>${T(180,160,12,'설화장','#3a2618','middle',700)}${T(180,182,14,'1994','#7a2a14','middle',700)}${T(180,200,8,'개업 기념','#3a2618')}
    ${f.rn?'':'<rect x="60" y="240" width="56" height="22" fill="#f4ecd8" transform="rotate(-6 88 251)"/><path d="M66 246h40M66 252h30" stroke="#998" transform="rotate(-6 88 251)"/>'}
    ${f.tube?'':'<rect x="250" y="244" width="40" height="12" rx="4" fill="#c8323a"/><rect x="288" y="246" width="8" height="8" fill="#ddd"/>'}<path d="M150 258l50-6" stroke="#9aa6b0" stroke-width="5"/><circle cx="210" cy="254" r="6" fill="#6a6a70"/>`,
   f=>lamp(180,200,170)+`<rect x="110" y="120" width="140" height="264" rx="16" fill="#6a6a70"/><rect x="122" y="140" width="116" height="60" rx="8" fill="#4a4a50"/><circle cx="160" cy="170" r="18" fill="#f4f0ea"/><path d="M160 170l10-8" stroke="#c8323a" stroke-width="3"/><circle cx="210" cy="170" r="10" fill="#d8b25a"/>
    <path d="M250 160h60v-60M250 300h80" stroke="#8a8a90" stroke-width="12"/><rect x="146" y="240" width="68" height="40" rx="4" fill="#2a1408"/><path d="M156 276q8-24 14-16 6-14 12 0 6-10 12 4" fill="#ff8a3a"/>`,
   f=>lamp(180,90,180)+`<path d="M100 384V170q0-60 80-60t80 60v214Z" fill="${f.prof?'#140c08':'#5a3420'}" stroke="#3a2010" stroke-width="6"/>${f.prof?`<g transform="translate(180 330)"><ellipse rx="60" ry="14" fill="#3a2a1a"/><circle cx="-34" cy="-16" r="14" fill="#e0b090"/><path d="M-20-20h70v20h-70Z" fill="#4a5a7a"/></g>`:`<path d="M180 110v274" stroke="#3a2010" stroke-width="4"/>${[150,200,250,300].map(y=>`<path d="M104 ${y}h152" stroke="#3a2010" stroke-width="3"/>`).join('')}`}
    <rect x="262" y="210" width="68" height="76" rx="8" fill="#2a2a30" stroke="#9aa6b0" stroke-width="2"/>${[0,1,2,3].map(i=>`<circle cx="${276+i*14}" cy="246" r="5" fill="#9aa6b0"/>`).join('')}${T(296,276,8,'4자리','#9aa6b0')}
    <rect x="30" y="150" width="60" height="80" rx="4" fill="#f4ecd8"/>${T(60,172,9,'저장고','#3a2618','middle',700)}${T(60,190,8,'비밀번호는','#5a4a3a')}${T(60,204,8,'주인이 가장','#5a4a3a')}${T(60,218,8,'아끼는 해','#5a4a3a')}`
  ],
  hot:[f=>[['jars',50,190,280,46],['wine',40,116,290,40],['boxes',60,266,260,50]],f=>[['frame',130,130,100,80],['rn',56,232,66,34],['tube',244,236,56,24],['tools',140,244,80,20]],f=>[['boiler',110,120,140,264],['pipe',250,90,90,220]],f=>[['cdoor',100,110,160,274],['dial',262,210,68,76],['sign',30,150,60,80]]],
  act(k,f,A){switch(k){
   case 'jars':A.msg('잼 병들이 나란히 서 있다. 딸기, 블루베리, 사과.');break;
   case 'wine':A.msg('오래된 와인들. 라벨이 모두 "설화장 하우스 와인"이다.');break;
   case 'boxes':A.msg('상자에 "식재료", "장작", "비품". 하나는 테이프가 새로 붙어 있다.');break;
   case 'frame':if(f.yr)return A.msg(X()?'기념 액자: "설화장 개업 32주년 · 2026 겨울". 주인 오 씨가 젊은 시절 사진 속에서 활짝 웃고 있다.':'개업 기념 액자: "설화장 1994". 주인 오 씨가 젊은 시절 활짝 웃고 있다.');A.pz('dust');break;
   case 'rn':if(f.rn)return A.msg('메모는 수첩에 옮겨 적었다.');f.rn=1;A.msg('찢긴 교수의 메모: "설화장 증축부 무허가 — 월요일 군청에 알릴 것." 이 메모가 왜 창고에?');break;
   case 'tube':if(f.tube)return A.msg('빨간 물감 튜브.');f.tube=1;A.msg('새 빨간 물감 튜브! 함께 있는 영수증: 산 아래 문구점, 구매자 서명 "오". 손수건의 붉은 물감은 일부러 묻힌 걸까?');break;
   case 'tools':A.msg('공구들. 망치, 드라이버, 그리고 닳은 장갑.');break;
   case 'boiler':A.msg('보일러가 웅웅 돌아간다. 압력계는 정상.');break;
   case 'pipe':A.msg('뜨거운 배관. 손대지 말자.');break;
   case 'sign':A.msg('저장고 안내: "비밀번호는 주인이 가장 아끼는 해."');break;
   case 'dial':case 'cdoor':if(f.prof)return A.msg('저장고 안에서 교수가 정신을 차리는 중이다.');A.pz('cellar');break}},
  pz:{dust:{type:'rub',title:'먼지 낀 액자',desc:'두껍게 쌓인 먼지 아래 무언가 적혀 있다.',tip:'손가락으로 먼지를 닦아 보세요',fog:'#8a7a66',need:.5,
    fogArt:x=>{for(let i=0;i<300;i++){x.fillStyle=i%2?'#7a6a58':'#9a8a74';x.globalAlpha=.5;x.fillRect((i*53)%300,(i*31)%200,3,3)}x.globalAlpha=1;x.fillStyle='#5a4a3a';x.font='14px sans-serif';x.textAlign='center';x.fillText('(먼지가 수북하다)',150,104)},
    img:()=>`<rect width="300" height="200" fill="#3a2618"/><rect x="14" y="14" width="272" height="172" fill="#efe2c4" stroke="#c8a060" stroke-width="8"/><circle cx="110" cy="92" r="28" fill="#d8b896"/><path d="M70 160q40-50 80 0" fill="#6a4a3a"/><path d="M88 78q22-24 44 0" fill="#2a1a10"/><text x="210" y="86" text-anchor="middle" font-size="20" fill="#5a2a14" font-family="Gowun Batang,serif" font-weight="700">설화장</text><text x="210" y="130" text-anchor="middle" font-size="34" fill="#7a2a14" font-family="Gowun Batang,serif" font-weight="700">${X()?'32주년':'1994'}</text><text x="210" y="158" text-anchor="middle" font-size="12" fill="#5a4a3a" font-family="Gowun Batang,serif">${X()?'개업 · 2026 겨울':'개업 기념'}</text>`,
    ok(f,A){f.yr=1;A.msg(X()?'먼지를 닦아 내자 글씨가 드러났다. "설화장 개업 32주년 · 2026 겨울". 사진 속 오 씨는 지금보다 훨씬 젊다.':'먼지를 닦아 내자 글씨가 드러났다. "설화장 1994 · 개업 기념". 주인 오 씨가 젊은 시절 활짝 웃고 있다.')}},
   cellar:{type:'pad',title:'저장고 다이얼',desc:'네 자리 숫자를 맞추세요.',ans:[1,9,9,4],bad:'덜컹. 열리지 않는다.',ok(f,A){f.prof=1;A.msg('문이 열리자 와인 통에 기대 잠든 한 교수! 흔들어 깨우자 힘겹게 말한다. "누가… 차를 가져다줬는데… 산장 앞치마를 두르고 있었어…"')}}},
  win:f=>f.prof&&cnt3(f)>=3,
  goal:f=>!f.prof?`창고 단서 모으기 (${cnt3(f)}/3) · 저장고 열기`:`남은 단서 모으기 (${cnt3(f)}/3)`,
  hint:f=>!f.yr?'작업대 탭의 액자를 탭하고 먼지를 문질러 닦아 보세요. 주인이 아끼는 해가 적혀 있어요.':!f.prof?(X()?'2026년 겨울이 개업 32주년이면, 개업한 해는 2026 − 32 = 1994.':'저장고 탭 다이얼에 1994를 넣으세요.'):`아직 못 본 단서: ${[['yr','작업대의 액자'],['tube','작업대의 빨간 튜브'],['rn','작업대의 찢긴 메모']].filter(x=>!f[x[0]]).map(x=>x[1]).join(', ')}`}
 },
 choiceTag:'범인 지목',choiceTitle:'범인은 누구인가',choiceText:'라운지에 모두를 불러 모았다. 추리 수첩을 펼치고, 범인을 지목하자.',
 choices:()=>[['oh','A','산장 주인 오 씨'],['ryu','B','등산가 강 씨'],['min','B','화가 민 씨']].map(([p,e,l])=>({e,pick:p,label:l+'를 지목한다'})),
 resolve:(k,S,all)=>k==='A'&&all?'C':k,
 ends:{A:['진실의 아침','"반죽은 자정이 넘어서야 시작했죠. 그리고 23시 36분, 마스터키로 207호를 연 건 당신뿐이에요." 오 씨는 고개를 떨궜다. 무허가 증축이 알려지면 산장을 잃을까 봐, 수면제를 탄 차로 교수를 재우고 민 씨에게 누명을 씌우려 했다고. 눈이 그친 아침, 경찰이 도착했다.'],
  B:['눈 속의 미궁',S=>`${S.pick==='min'?'"저… 사실 11시 반에 교수님께 그림을 보여 드리러 갔어요. 거짓말해서 죄송해요." 민 씨는 울먹였다. 그녀의 빨강 물감은 3일 전에 다 떨어졌었다.':'"23시 35분 영수증이 있잖소." 강 씨는 어이없다는 듯 웃었다.'} 잘못된 지목에 라운지가 술렁이는 사이, 누군가 조용히 주방 뒷문으로 사라졌다. 진실은 눈 속에 묻혔다.`],
  C:['탐정의 자격','진범 오 씨가 자백하자, 기운을 차린 교수가 다섯 개의 눈꽃 배지를 보고 웃었다. "그 배지, 40년 전 이 산장의 탐정 클럽 배지라네. 나도 회원이었지." 교수는 오래된 회원 명부 맨 아래에 당신의 이름을 적어 주었다. 눈부신 아침이었다.',1]},
 hiddenHint:'숨은 엔딩은 다섯 장의 눈꽃 배지를 모두 모으고 진범을 맞히면 열려요.'
});
function cnt(f){return ['ck','memo','hk','win','cup'].filter(k=>f[k]).length}
function cnt2(f){return ['st','rc','dough','pal','ph'].filter(k=>f[k]).length}
function cnt3(f){return ['yr','tube','rn'].filter(k=>f[k]).length}
function cntK(f){return ['set','apron','pill'].filter(k=>f[k]).length}
function cnt4(f){return ['sketch','log','mk'].filter(k=>f[k]).length}
}
