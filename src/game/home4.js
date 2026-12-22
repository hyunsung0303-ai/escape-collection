Object.assign(ART,{
 cb:`<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice"><rect width="300" height="200" fill="#1c2a3c"/>${[[30,30],[80,60],[140,20],[220,50],[270,24],[250,90],[40,100]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="#fff"/>`).join('')}<path d="M70 120 150 56l80 64Z" fill="#e8f2fb"/><rect x="88" y="118" width="124" height="62" fill="#6a4128"/><rect x="138" y="140" width="24" height="40" fill="#2a1a10"/><rect x="100" y="130" width="22" height="16" fill="#ffd27a"/><rect x="178" y="130" width="22" height="16" fill="#ffd27a"/><rect x="190" y="66" width="12" height="26" fill="#4a2a18"/><path d="M0 176q150-26 300 0v24H0Z" fill="#e8f2fb"/></svg>`,
 sc:`<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice"><rect width="300" height="200" fill="#0c0e10"/><circle cx="240" cy="40" r="20" fill="#d8dcc8" opacity=".8"/><rect x="60" y="80" width="180" height="100" fill="#3a3a34"/><path d="M50 82 150 40l100 42Z" fill="#2a2a26"/>${[80,130,180].map(x=>`<rect x="${x}" y="100" width="34" height="34" fill="#141614"/>`).join('')}<rect x="186" y="106" width="22" height="22" fill="#5a1a1a" opacity=".7"/><circle cx="197" cy="114" r="5" fill="#e8e0d0" opacity=".85"/><rect x="138" y="140" width="24" height="40" fill="#141614"/><rect x="142" y="56" width="16" height="16" fill="#141614"/><path d="M0 182h300v18H0Z" fill="#1a1c18"/></svg>`,
 ob:`<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice"><rect width="300" height="200" fill="#04060e"/>${[...Array(26)].map((_,i)=>`<circle cx="${(i*67)%300}" cy="${(i*41)%200}" r="${i%3?1:1.8}" fill="#fff"/>`).join('')}<circle cx="60" cy="170" r="70" fill="#2a6ac8"/><path d="M10 150q30-10 40 10t50-6" stroke="#5ac87a" stroke-width="10" fill="none" opacity=".7"/><rect x="130" y="80" width="120" height="26" rx="13" fill="#c9d4e0"/><rect x="176" y="40" width="28" height="106" rx="6" fill="#9aa8b8"/><rect x="100" y="86" width="30" height="14" fill="#3a7ac8"/><rect x="250" y="86" width="30" height="14" fill="#3a7ac8"/><circle cx="190" cy="93" r="8" fill="#7ad3ff"/></svg>`,
 mo:`<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice"><rect width="300" height="200" fill="#ffd6e4"/><rect y="140" width="300" height="60" fill="#f4b8cc"/><circle cx="150" cy="80" r="46" fill="#fff"/><circle cx="150" cy="80" r="40" fill="#fff" stroke="#ff6e9a" stroke-width="4"/><path d="M150 80V52M150 80l20 8" stroke="#3a2030" stroke-width="5" stroke-linecap="round"/><circle cx="118" cy="36" r="12" fill="#ff6e9a"/><circle cx="182" cy="36" r="12" fill="#ff6e9a"/><g transform="translate(220 150)"><ellipse rx="30" ry="18" fill="#f29a3a"/><circle cx="-24" cy="-12" r="14" fill="#f29a3a"/><path d="M-34-22l2-12 8 8M-18-24l6-10 2 12" fill="#f29a3a"/><path d="M-30-12h4M-20-12h4" stroke="#3a2030" stroke-width="2"/></g><text x="60" y="176" font-size="22" font-family="Do Hyeon,sans-serif" fill="#c83a6a">8:41</text></svg>`});
const T=[
 {id:'mu',key:'mu-v1',name:'한밤의 박물관',genre:'판타지·모험',gname:'판타지·모험',lv:1,fear:1,act:'이동형',mode:'퍼즐 중심',couple:1,chs:5,ends:3,secn:'부엉이 도장',time:'약 25~40분',ac:'#ffb454',
  desc:'박물관에서 깜빡 잠든 사이 문이 잠겼다. 사라진 왕관의 보석을 찾아 밤의 전시실을 누빈다.',feat:'그림 문자 해독 · 공룡 뼈 맞추기 · 별자리 · 색 섞기 · 숨은 도장 모으기',rec:'방탈출이 처음인 분, 가족·연인과 함께',open:()=>window.MU_open},
 {id:'mo',key:'mo-v1',name:'월요일 8시 41분',genre:'코미디·일상',gname:'코미디·일상',lv:1,fear:1,act:'이동형',mode:'연출 중심',chs:5,ends:3,secn:'칭찬 스티커',time:'약 35~50분',ac:'#ff7eb6',
  desc:'알람을 못 듣고 눈뜬 월요일 8시 41분. 9시 발표까지 19분, 고양이 "김부장"은 오늘도 내 물건을 숨겼다.',feat:'냉장고 속 사원증 · 마을버스 노선 · 사라진 13층 버튼 · 복합기와의 사투 · 고양이와의 두뇌 싸움',rec:'가볍게 웃고 싶은 분, 짧게 한 판',open:()=>()=>window.RM.mo&&window.RM.mo.open()},
 {id:'lh',key:'lh-escape-v1',name:'등대지기의 방',genre:'감성·로맨스',gname:'감성·로맨스',lv:2,fear:1,act:'퍼즐형',mode:'스토리 중심',couple:1,chs:5,ends:3,time:'약 40~60분',ac:'#e3b65a',
  desc:'폭풍우 치는 밤, 낯선 등대지기의 방에서 깨어났다. 꺼진 불빛과 30년 전의 약속을 따라간다.',feat:'색·방향·숫자 자물쇠 · 빛 신호 · 오르골 멜로디 · 아이템 조합',rec:'잔잔하고 따뜻한 이야기를 좋아하는 분, 커플 데이트',open:()=>window.LH_open},
 {id:'sc',key:'sc-v1',name:'자정의 분교',genre:'공포·호러',gname:'공포·호러',lv:2,fear:4,act:'체험형',mode:'연출 중심',chs:5,ends:3,secn:'종이학',time:'약 35~55분',ac:'#e0584f',
  desc:'담력 시험으로 들어간 산골 폐교. 교실 문이 저절로 닫히고, 칠판에 분필 글씨가 써지기 시작한다. "출석을 불러 줘."',feat:'손전등으로 어둠 비추기 · 출석부 · 혼자 울리는 피아노 · 과학실 빛 섞기 · 도서관 청구 기호 · 교장실 금고 · 깜짝 연출 (끌 수 있어요)',rec:'오싹한 분위기를 즐기는 분 (깜짝 놀라는 장면 있어요)',open:()=>()=>window.RM.sc&&window.RM.sc.open()},
 {id:'p3',key:'p302-v1',name:'302호의 휴대폰',genre:'생존·탈출',gname:'생존·탈출 · 스릴러',lv:3,fear:3,act:'체험형',mode:'스토리 중심',chs:5,ends:3,time:'약 50~70분',ac:'#58d3c3',
  desc:'이사 온 첫날 밤, 붙박이장 틈에서 전 세입자의 휴대폰을 찾았다. 그녀는 3주 전 사라졌다.',feat:'방과 휴대폰 오가기 · 잠금 패턴 · 메신저·사진·녹음 뒤지기 · 배터리 관리 · 범인 추리',rec:'긴장감 있는 추리를 원하는 분 (귀신은 안 나와요)',open:()=>window.P3_open},
 {id:'ob',key:'ob-v1',name:'궤도 정거장 오르빗-7',genre:'SF·과학',gname:'SF·과학',lv:3,fear:2,act:'퍼즐형',mode:'퍼즐 중심',chs:5,ends:3,secn:'데이터 칩',time:'약 40~60분',ac:'#7ad3ff',
  desc:'동면 캡슐에서 깨어나니 정거장엔 아무도 없다. 남은 건 나, 그리고 이상하게 다정한 AI "하나"뿐.',feat:'이진수 전력 패널 · 공기 조성 · 별 지도 좌표 · 수경 재배 · 지구 교신 · 점화 순서 · AI와의 대화',rec:'논리 퍼즐을 좋아하는 분',open:()=>()=>window.RM.ob&&window.RM.ob.open()},
 {id:'cb',key:'cb-v1',name:'눈 덮인 산장',genre:'추리·미스터리',gname:'추리·미스터리',lv:4,fear:2,act:'퍼즐형',mode:'스토리 중심',couple:1,chs:5,ends:3,secn:'눈꽃 배지',time:'약 50~70분',ac:'#9ec5ea',
  desc:'폭설로 고립된 산장에서 교수 한 명이 사라졌다. 진술의 거짓을 찾고, 마지막엔 범인을 직접 지목한다.',feat:'단서 수집 · 추리 수첩 · 알리바이 대조 · 주방 약장 · 관리실 기록 · 범인 지목 (틀리면 다른 엔딩)',rec:'꼼꼼한 추리파, 둘이 머리 맞대고 싶은 커플',open:()=>()=>window.RM.cb&&window.RM.cb.open()}];
/* ===== v9 홈: 시즌 선택 + 게임 앱 스타일 ===== */
const SK='esc-season';let SEA=(()=>{try{return +localStorage.getItem(SK)||1}catch(e){return 1}})();
/* 시즌 2 테마는 window.S2T 배열에 {no:1~7, id, key, name, ... open} 으로 등록하면 자동으로 열림 */
const T2L=()=>[1,2,3,4,5,6,7].map(n=>(window.S2T||[]).find(t=>t.no===n)||{id:'s2_'+n,soon:1,no:n});const ALL=()=>T.concat(T2L().filter(t=>!t.soon));
const SEASONS={1:{tag:'SEASON 1',title:'일곱 개의 문',sub:'류소연의 첫 번째 이야기',ac:'#e3b65a'},2:{tag:'SEASON 2',title:'새로운 일곱 개의 문',sub:'새 시나리오로 곧 찾아와요',ac:'#9a8cff'}};
const GEN=['전체','추리·미스터리','공포·호러','판타지·모험','생존·탈출','감성·로맨스','SF·과학','코미디·일상'],LV=['전체','입문','보통','어려움','극악'],
 FE=['전체','없음','약함','보통','강함'],AT=['전체','퍼즐형','이동형','체험형'],MD=['전체','퍼즐 중심','스토리 중심','연출 중심'];
const F={fg:0,fd:0,fe:0,fa:0,fm:0,cp:0};let more=0;
const dots=(n,m=4)=>`<span class="dots">${Array.from({length:m},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</span>`;
function st(t){const s=t.key&&rd(t.key);if(!s||!s.started&&!(s.cleared||[]).length)return null;return s}
const row=(k,L)=>L.map((g,i)=>`<button data-f="${k}:${i}" class="${i===F[k]?'on':''}">${g}</button>`).join('');
const nF=()=>['fd','fe','fa','fm','cp'].filter(k=>F[k]).length;
function chips(){
 $('fg').innerHTML=row('fg',GEN);
 $('fd').innerHTML=row('fd',LV);$('fe').innerHTML=row('fe',FE);$('fa').innerHTML=row('fa',AT);$('fm').innerHTML=row('fm',MD);
 $('fcp').innerHTML=`<button data-f="cp:0" class="${F.cp?'':'on'}">전체</button><button data-f="cp:1" class="${F.cp?'on':''}">♥ 커플 추천만</button>`;
 $('fmore').hidden=!more;const n=nF();$('fmb').innerHTML=`<svg viewBox="0 0 24 24"><path d="M4 6h16M7 12h10M10 18h4"/></svg>${more?'접기':'필터'}${n?`<b>${n}</b>`:''}`;$('fmb').classList.toggle('on',more||n>0)}
function seas(){
 $('seas').innerHTML=[1,2].map(n=>`<button data-sea="${n}" class="${SEA===n?'on':''}"><small>${SEASONS[n].tag}</small><b>${n===1?'일곱 개의 문':T2L().some(t=>!t.soon)?'새 테마 NEW':'곧 공개'}</b></button>`).join('')+`<i class="sbar" style="transform:translateX(${(SEA-1)*100}%)"></i>`}
function hero(){
 const S=SEASONS[SEA];$('home').style.setProperty('--sac',S.ac);
 if(SEA===2){const op=T2L().filter(t=>!t.soon).length;
  $('hero').innerHTML=`<div class="hero s2"><div class="hbg"></div><div class="hin"><small>${S.tag}</small><h2>${S.title}</h2><p>${op?`${op}개 테마 공개 중`:S.sub}</p><div class="hstat"><span><b>${op}</b>/7 공개</span><span>주인공 <b>류소연</b> 계속</span></div></div>${faceTag()}</div>`;return}
 const fr=window.ACH?ACH.frags().length:0,cl=T.filter(t=>{const s=st(t);return s&&(s.cleared||[]).length>=t.chs}).length;
 const go=T.find(t=>{const s=st(t);return s&&s.started&&!s.done&&(s.cleared||[]).length<t.chs})||T.find(t=>!st(t));
 const bg=window.__AIPH&&window.__AIPH.lh;
 $('hero').innerHTML=`<div class="hero"><div class="hbg"${bg?` style="background-image:url(${bg})"`:''}></div><div class="hin"><small>${S.tag}</small><h2>${S.title}</h2><p>${S.sub}</p>
  <div class="hstat"><span><b>${cl}</b>/7 클리어</span><span>기억 조각 <b>${fr}</b>/7</span></div>
  ${go?`<button class="hgo" data-th="${go.id}"><span>${st(go)?'이어서 하기':'여기서 시작'}</span><b>${go.name}</b><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button>`:'<div class="hgo dn">모든 테마 클리어! 에필로그를 확인해 보세요</div>'}</div>${faceTag()}</div>`}
const faceTag=()=>window.__SOY&&window.__SOY.b?`<img class="hface" src="${window.__SOY.h||window.__SOY.b}" alt="">`:'';
function card(t){const s=st(t),c=s?(s.cleared||[]).length:0,dn=c>=t.chs;
 return `<button class="tc" data-th="${t.id}" style="--ac:${t.ac}"><span class="tca">${t.art||ART[t.id]||''}</span><span class="tcg">${t.gname.split(' · ')[0]}</span>${dn?'<span class="tcd">✓ 클리어</span>':s&&s.started?'<span class="tcd go">이어서</span>':''}
  <span class="tcb"><b class="f-${t.id}">${t.name}</b><span class="tcm">${dots(t.lv)}<em>${LV[t.lv]}</em><em>· ${t.time.replace('약 ','')}</em></span><span class="tcp"><i style="width:${c*100/t.chs}%"></i></span></span></button>`}
function list(){
 seas();hero();$('hf').hidden=SEA!==1;
 if(SEA===2){$('hl').innerHTML=T2L().map(t=>t.soon?`<div class="tc soon"><span class="tca"><span class="lk"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></span><span class="no">${String(t.no).padStart(2,'0')}</span></span><span class="tcb"><b>??? </b><span class="tcm"><em>시나리오 준비 중</em></span></span></div>`:card(t)).join('')+`<div class="hnote">시즌 2 테마는 새 시나리오가 나오는 대로 하나씩 열려요.<br>시즌 1 기록과 업적은 그대로 남아요.</div>`;$('hcount').textContent='';return}
 const L=T.filter(t=>(!F.fg||t.genre===GEN[F.fg])&&(!F.fd||t.lv===F.fd)&&(!F.fe||t.fear===F.fe)&&(!F.fa||t.act===AT[F.fa])&&(!F.fm||t.mode===MD[F.fm])&&(!F.cp||t.couple));
 $('hl').innerHTML=L.length?L.map(card).join(''):'<div class="hempty">조건에 맞는 테마가 없어요.<br>필터를 바꿔 보세요.</div>';
 if(!Object.values(F).some(Boolean)){const fr=window.ACH?ACH.frags().length:0,op=fr>=7,es=rd('ep-v1');
  $('hl').insertAdjacentHTML('beforeend',`<button class="tc ep${op?'':' lk'}" data-ep="1" style="--ac:#f1d48a"><span class="tca">${EPART}</span><span class="tcg">${op?'에필로그':'잠김'}</span><span class="tcb"><b class="f-lh">${op?'열쇠 수집가의 방':'??? 마지막 방'}</b><span class="tcm"><em>${op?(es&&(es.endings||[]).length?'탈출 완료 ✓':'일곱 개의 문을 지나온 당신에게만'):'모든 테마의 숨은 엔딩을 찾으면 열려요'}</em></span><span class="tcp"><i style="width:${fr*100/7}%"></i></span><span class="tcm"><em>기억 조각 ${fr}/7</em></span></span></button>`)}
 $('hcount').textContent=`${L.length}개`}
const EPART=`<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice"><rect width="300" height="200" fill="#14110c"/>${[...Array(12)].map((_,i)=>`<g transform="translate(${30+(i%6)*48} ${30+(i/6|0)*70}) rotate(${(i*37)%40-20})"><circle r="9" fill="none" stroke="#c9a45a" stroke-width="4"/><path d="M0 9v34m0-10h8m-8 8h6" stroke="#c9a45a" stroke-width="4"/></g>`).join('')}<circle cx="150" cy="104" r="46" fill="#f1d48a22"/><g transform="translate(150 104)"><circle cy="-18" r="16" fill="none" stroke="#f6e2a6" stroke-width="6"/><path d="M0-2v44m0-14h12m-12 10h9" stroke="#f6e2a6" stroke-width="6" stroke-linecap="round"/></g></svg>`;
function sheet(id){const t=ALL().find(x=>x.id===id);if(!t)return;const s=st(t);
 const sc=s&&(s.stamps||s.sec);
 const mine=s?`진행 <b>${(s.cleared||[]).length}/${t.chs}장</b> · 엔딩 <b>${(s.endings||[]).length}/${t.ends}</b>${s.best&&Object.keys(s.best).length?` · 누적 기록 <b>${fmt(Object.values(s.best).reduce((x,y)=>x+y,0))}</b>`:''}${sc&&t.secn?` · ${t.secn} <b>${Object.keys(sc).length}/${t.chs}</b>`:''}`:'아직 플레이 기록이 없어요.';
 $('hsc').style.setProperty('--ac',t.ac);
 $('hsc').innerHTML=`<div class="hsart">${t.art||ART[t.id]||''}<button class="hsx" data-hsx aria-label="닫기">✕</button></div><div class="hsb">
  <span class="tg"><span class="gtag">${t.gname}</span>${t.couple?'<span class="ctag">♥ 커플 추천</span>':''}</span><h2 class="f-${t.id}">${t.name}</h2><p>${t.desc}</p>
  <dl class="ig"><dt>장르</dt><dd>${t.genre}</dd><dt>난이도</dt><dd>${dots(t.lv)} ${LV[t.lv]}</dd><dt>공포도</dt><dd>${dots(t.fear)} ${FE[t.fear]}</dd><dt>활동성</dt><dd>${t.act}</dd><dt>진행 방식</dt><dd>${t.mode}</dd><dt>구성</dt><dd>${t.chs}장 · 엔딩 ${t.ends}개 (숨은 엔딩 1개)</dd><dt>예상 시간</dt><dd>${t.time}</dd><dt>특징</dt><dd>${t.feat}</dd><dt>추천</dt><dd>${t.rec}</dd></dl>
  <div class="mine">${mine}</div>
  <div class="dlab">플레이 난이도 <span style="font-weight:400;opacity:.7">· 안내와 힌트가 달라져요</span></div>${window.diffRow(t.id)}
  <button class="pbig" data-play="${t.id}">${s&&s.started?'이어서 하기':'플레이'}</button></div>`;
 $('hs').classList.add('on')}
const closeSheet=()=>$('hs').classList.remove('on');
const hideAll=()=>{['p3','mu'].forEach(k=>$(k).hidden=true);document.querySelectorAll('.rm').forEach(x=>x.hidden=true)};
function play(id){const t=ALL().find(x=>x.id===id);closeSheet();$('home').hidden=true;hideAll();const f=t.open();f&&f()}
$('home').addEventListener('click',e=>{if(e.target.closest('.tc.soon')){const n=e.target.closest('.tc.soon');n.classList.remove('shk');void n.offsetWidth;n.classList.add('shk');window.vib&&window.vib('bad');return}const b=e.target.closest('button,#hs');if(!b)return;const d=b.dataset;
 if(d.sea){SEA=+d.sea;try{localStorage.setItem(SK,SEA)}catch(e){}list();$('hbody').scrollTo({top:0,behavior:'smooth'})}else if(d.f!=null){const[k,v]=d.f.split(':');F[k]=+v;chips();list()}else if(b.id==='fmb'){more=!more;chips()}
 else if(d.ep){if(window.ACH&&ACH.frags().length>=7&&window.RM.ep){closeSheet();$('home').hidden=true;hideAll();window.RM.ep.open()}else window.openDex&&window.openDex()}else if(b.id==='dexBtn'){window.openDex&&window.openDex()}else if(d.th){sheet(d.th)}else if(d.play){play(d.play)}else if(d.hsx!=null||b.id==='hs'&&e.target.id==='hs')closeSheet()});
addEventListener('keydown',e=>{if(window.THEME==='home'&&e.key==='Escape')closeSheet()});
window.goHome=()=>{window.THEME='home';hideAll();$('home').hidden=false;list()};
