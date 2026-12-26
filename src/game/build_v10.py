# ===== v10: 무지성 클리어 방지 (시즌 1 이전 엔진 테마) =====
LKM='잠금장치가 잠시 잠겼다. 3번 연속으로 틀려서 20초 동안 열 수 없다.'
for th,V,cu in [('mu','M','mucuc'),('p3','P','p3cuc'),('lh','S','cuc')]:
    a="const shake=()=>{window.vib&&window.vib('bad');const c=$('%s');"%cu
    R(a,"const shake=()=>{%s.t+=window.OLDPEN?window.OLDPEN('%s','bad'):0;if(window.OLDBAD&&window.OLDBAD('%s'))setTimeout(()=>{closeCU();msg('%s')},420);window.vib&&window.vib('bad');const c=$('%s');"%(V,th,th,LKM,cu))
R("function openCU(k){M.cu=k;","function openCU(k){if(M.cu!==k&&window.OLDLOCKED&&window.OLDLOCKED('mu'))return msg(`잠금장치가 잠시 잠겼다. ${window.OLDLOCKED('mu')}초 뒤에 다시 해 보자.`);M.cu=k;")
R("function openCU(kind){","function openCU(kind){if(S.cu!==kind&&window.OLDLOCKED&&window.OLDLOCKED('lh'))return msg(`잠금장치가 잠시 잠겼다. ${window.OLDLOCKED('lh')}초 뒤에 다시 해 보자.`);")
# hints: 중 3 · 상 2 · 최상 1, 힌트마다 시간 추가
R("window.HLIM=th=>window.DIFF[th]===3?1:2;","window.HLIM=th=>[99,3,2,1][window.DIFF[th]==null?1:window.DIFF[th]];")
R("const lim=D()>=2;if(lim&&M.hints>=window.HLIM('mu'))","const lim=D()>=1;if(lim&&M.hints>=window.HLIM('mu'))")
R("M.hints++;","M.hints++;M.t+=window.OLDPEN?window.OLDPEN('mu','hint'):0;")
for th,V in [('lh','S'),('p3','P')]:
    R("const lim=window.DIFF.%s>=2;if(lim&&%s.hints>=window.HLIM('%s')){card(window.HMSG('%s'));return}%s.hints++;"%(th,V,th,th,V),
      "const lim=window.DIFF.%s>=1;if(lim&&%s.hints>=window.HLIM('%s')){card(window.HMSG('%s'));return}%s.hints++;%s.t+=window.OLDPEN?window.OLDPEN('%s','hint'):0;"%(th,V,th,th,V,V,th))
# p3: culprit — no free explanations, lock aware
R(" if(d.cul){if(d.cul==='mg'){"," if(d.cul&&window.OLDLOCKED&&window.OLDLOCKED('p3')){msg(`너무 성급했다. ${window.OLDLOCKED('p3')}초 동안 차분히 다시 생각하자.`);return}\n if(d.cul){if(d.cul==='mg'){")
R("else{shake();msg({n301:'11월 20일 녹음에서 301호는 문밖에서 서하를 걱정하고 있었다.',own:'11월 9일 녹음: 집주인은 한 달째 제주도에 있었다.',da:'다은에게는 마스터키가 없다. 그리고 다은은 서하를 찾고 있다.'}[d.cul])}}",
  "else{shake();msg('확신이 서지 않는다. 그 사람이라는 증거가 없다. 녹음과 기록을 다시 살펴보자.')}}")
# p3: breaker — 6 flips max, then everything trips
R("if(d.sw!=null){const i=+d.sw;P.brk[i]^=1;if(i<3)P.brk[i+1]^=1;openCU('brk');if(P.brk.every(x=>x)){",
  "if(d.sw!=null){const i=+d.sw;P.brk[i]^=1;if(i<3)P.brk[i+1]^=1;P.bf=(P.bf||0)+1;if(!P.brk.every(x=>x)&&P.bf>=6){P.bf=0;P.brk=P.brk.map(()=>0);shake();msg('퍽! 차단기를 너무 많이 건드려서 전부 내려갔다. 이번엔 생각하고 올리자.')}openCU('brk');if(P.brk.every(x=>x)){P.bf=0;")
import re as _re
_n0=s.count('힌트 무제한')
s=_re.sub(r"('[^',]*?힌트 무제한',)'([^',]*?)힌트 무제한'",lambda m:m.group(1)+"'"+m.group(2)+"힌트는 장마다 3개까지'",s)
assert s.count('힌트 무제한')==_n0//2,('DDESC',_n0,s.count('힌트 무제한'))
# BGM: 시즌 2 테마도 음악이 나오게 (소개팅=출근 곡, 영월=등대 곡)
R(" const T=TR[name];cur=null;syncUI();if(!T)return;"," const T=TR[name]||TR[{da:'mo',yw:'lh',hg:'cb'}[name]];cur=null;syncUI();if(!T)return;")
