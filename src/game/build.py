import os,sys
D='/tmp/claude-0/s/541884487660/scratchpad/'
s=open(D+'before-rm.html').read()
def R(a,b,n=1):
    global s
    c=s.count(a);assert c==n,('MISS',a[:90],c);s=s.replace(a,b)
R('.card .row .btn{flex:1}','.card .row .btn{flex:1 1 auto;min-width:fit-content;white-space:normal;line-height:1.3;padding:8px 14px}')

# ===== v5: meta layer hooks =====
R('<button class="ib" id="sndBtn" aria-label="소리 설정"></button>','<button class="ib" id="dexBtn" aria-label="도감" style="font-size:18px">🏆</button><button class="ib" id="sndBtn" aria-label="소리 설정"></button>')
R("""<p class="big">${fmt(S.t)}</p><p class="sub">5장 기록 · 난이도 ${window.DNAME('lh')} · 힌트 ${S.hints}개</p>""","""${window.legacyEnd?window.legacyEnd('lh',k==='C'):''}<p class="big">${fmt(S.t)}</p><p class="sub">5장 기록 · 난이도 ${window.DNAME('lh')} · 힌트 ${S.hints}개</p>${window.shareBtn?window.shareBtn({th:'lh',name:'등대지기의 방',end:E[0],hidden:k==='C',t:Object.values(S.best).reduce((a,b)=>a+b,0),hints:S.hints,diff:window.DNAME('lh'),sec:'-',ends:S.endings.length+'/3',color:'#e3b65a',color2:'#f6e2a6',bg:'#1c2232',bg2:'#07090c',font:'"Gowun Batang",serif'}):''}""")
R("""<p class="big">${fmt(P.t)}</p><p class="sub">5장 기록 · 난이도 ${window.DNAME('p3')} · 힌트 ${P.hints}개</p>""","""${window.legacyEnd?window.legacyEnd('p3',k==='C'):''}<p class="big">${fmt(P.t)}</p><p class="sub">5장 기록 · 난이도 ${window.DNAME('p3')} · 힌트 ${P.hints}개</p>${window.shareBtn?window.shareBtn({th:'p3',name:'302호의 휴대폰',end:E[0],hidden:k==='C',t:Object.values(P.best).reduce((a,b)=>a+b,0),hints:P.hints,diff:window.DNAME('p3'),sec:'-',ends:P.endings.length+'/3',color:'#58d3c3',color2:'#c8f4ee',bg:'#10201e',bg2:'#050a0a',font:'"IBM Plex Sans KR",sans-serif'}):''}""")
R("""<p class="big">${fmt(M.t)}</p><p class="sub">5장 기록 · 난이도 ${window.DNAME('mu')} · 힌트 ${M.hints}개</p>""","""${window.legacyEnd?window.legacyEnd('mu',k==='C'):''}<p class="big">${fmt(M.t)}</p><p class="sub">5장 기록 · 난이도 ${window.DNAME('mu')} · 힌트 ${M.hints}개</p>${window.shareBtn?window.shareBtn({th:'mu',name:'한밤의 박물관',end:E[0],hidden:k==='C',t:Object.values(M.best).reduce((a,b)=>a+b,0),hints:M.hints,diff:window.DNAME('mu'),sec:Object.keys(M.stamps).length+'/5',ends:M.endings.length+'/3',color:'#ffb454',color2:'#ffe2b8',bg:'#241a2c',bg2:'#0a070e',font:'Jua,sans-serif'}):''}""")

R('family=Jua&','family=Jua&family=Do+Hyeon&family=Song+Myung&')
# filters markup
R('''      <div class="frow"><span>난이도</span><div class="fchips" id="fd"></div></div>''','''      <div class="frow"><span>난이도</span><div class="fchips" id="fd"></div></div>
      <div id="fmore" hidden><div class="frow"><span>공포도</span><div class="fchips" id="fe"></div></div><div class="frow"><span>활동성</span><div class="fchips" id="fa"></div></div><div class="frow"><span>진행</span><div class="fchips" id="fm"></div></div></div>
      <div class="fbar"><span id="hcount"></span><button id="fmb"></button></div>''')
R('/* ===== home v2 ===== */','''/* ===== home v2 ===== */
#fmore{display:grid;gap:8px}#fmore[hidden]{display:none}
.fbar{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#9aa6b0;margin-top:-2px}
#fmb{border:0;background:none;color:#c9d0d6;font:600 12.5px "Noto Sans KR",sans-serif;padding:4px 0}#fmb b{color:#101418;background:#f1ece2;border-radius:8px;padding:0 6px;margin-left:2px}
.tg{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.ctag{font-size:11px;font-weight:600;padding:1px 8px;border-radius:10px;background:#ff7eb620;color:#ff9fc4}
.f-cb{font-family:"Gowun Batang",serif;font-weight:700}.f-sc{font-family:"Song Myung",serif;font-weight:400}.f-ob{font-family:"IBM Plex Sans KR","Noto Sans KR",sans-serif;font-weight:700}.f-mo{font-family:"Do Hyeon","Noto Sans KR",sans-serif;font-weight:400}
.ti .lvl{font-size:12px}''')
R('.frow>span{flex:none;width:36px;','.frow>span{flex:none;width:40px;')
# difficulty generic
R("window.DIFF=Object.assign({lh:1,p3:1,mu:1},rd(DK)||{});","window.DIFF=Object.assign({lh:1,p3:1,mu:1,cb:1,sc:1,ob:1,mo:1,ep:1},rd(DK)||{});")
R("window.diffRow=th=>`<div class=\"seg\">${DN.map((n,i)=>`<button data-diff=\"${th}:${i}\" class=\"${window.DIFF[th]===i?'on':''}\">${n}</button>`).join('')}</div><div class=\"segd\" data-thd=\"${th}\">${DDESC[th][window.DIFF[th]]}</div>`;",
  "const DDG=['반짝임 표시 · 목표 안내 · 힌트 무제한','목표 안내 · 힌트 무제한','안내 없음 · 힌트는 장마다 2개까지'];const DDS=th=>DDESC[th]||DDG;\nwindow.diffRow=th=>`<div class=\"seg\">${DN.map((n,i)=>`<button data-diff=\"${th}:${i}\" class=\"${window.DIFF[th]===i?'on':''}\">${n}</button>`).join('')}</div><div class=\"segd\" data-thd=\"${th}\">${DDS(th)[window.DIFF[th]]}</div>`;")
R("d.textContent=DDESC[th][i]","d.textContent=DDS(th)[i]")
R("Object.entries(SV).forEach(([th,el])=>el&&new MutationObserver(()=>{if(window.DIFF[th]===0&&!el.querySelector('.spk'))spk(el,th)}).observe(el,{childList:true}));",
  "const obs=(th,el)=>el&&new MutationObserver(()=>{if(window.DIFF[th]===0&&!el.querySelector('.spk'))spk(el,th)}).observe(el,{childList:true});Object.entries(SV).forEach(([th,el])=>obs(th,el));\nwindow.SPKREG=(th,el)=>{SV[th]=el;obs(th,el)};")
# home list code
i=s.index('const T=[');j=s.index('chips();list();',i)
s=s[:i]+open(D+'home4.js').read()+s[j:]
# lighthouse doc click guard
R("if(e.target.closest('#p3,#mu'))return;","if(e.target.closest('#p3,#mu,.rm'))return;")
# BGM tracks
if os.path.exists(D+'bgm_new.py'):exec(open(D+'bgm_new.py').read())
exec(open(D+'build_v6.py').read())
exec(open(D+'build_v7.py').read())
exec(open(D+'build_v8.py').read())
exec(open(D+'build_v9.py').read())
exec(open(D+'build_v10.py').read())
# scripts
add=open(D+'meta.js').read()+'\n'+open(D+'calc.js').read()+'\n'+open(D+'rm_engine.js').read()+'\n'+open(D+'need.js').read()
for t in ['cb','sc','ob','mo','ep','da','yw','hg']:
    p=D+'th_'+t+'.js'
    if os.path.exists(p):add+='\n'+open(p).read()
add+='\n'+open(D+'soy.js').read()
i=s.rindex('</body>');s=s[:i]+'<script>\n'+add+'\n</script>\n'+s[i:]
open('/home/user/escape/index.html','w').write(s);print('ok')
