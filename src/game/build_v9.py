# ===== v9: 시즌 선택 + 게임 앱 스타일 홈 =====
R('''<div class="hh"><div class="hhr"><small>방탈출 컬렉션</small><button class="ib" id="dexBtn" aria-label="도감" style="font-size:18px">🏆</button><button class="ib" id="sndBtn" aria-label="소리 설정"></button></div><h1>오늘 밤, 어디서 탈출할까요?</h1><div id="sndPop"></div></div>''',
'''<div class="hh"><div class="hhr"><div class="hlogo"><i><svg viewBox="0 0 24 24"><circle cx="8" cy="12" r="4"/><path d="M12 12h9m-3 0v3m-3-3v2"/></svg></i><span>방탈출 컬렉션</span></div><button class="ib" id="dexBtn" aria-label="도감"><svg viewBox="0 0 24 24"><path d="M7 4h10v4a5 5 0 0 1-10 0V4zM7 6H4v1a3 3 0 0 0 3 3m10-4h3v1a3 3 0 0 1-3 3M12 13v4m-4 3h8l-1-3H9z"/></svg></button><button class="ib" id="sndBtn" aria-label="소리 설정"></button></div><div id="sndPop"></div>
    <div class="seas" id="seas" role="tablist"></div></div>
    <div id="hbody"><div id="hero"></div>''')
R('''    <div class="hf">
      <div class="frow"><span>장르</span><div class="fchips" id="fg"></div></div>
      <div class="frow"><span>난이도</span><div class="fchips" id="fd"></div></div>
      <div id="fmore" hidden><div class="frow"><span>공포도</span><div class="fchips" id="fe"></div></div><div class="frow"><span>활동성</span><div class="fchips" id="fa"></div></div><div class="frow"><span>진행</span><div class="fchips" id="fm"></div></div></div>
      <div class="fbar"><span id="hcount"></span><button id="fmb"></button></div>
    </div>
    <div class="hl" id="hl"></div>''',
'''    <div class="hf" id="hf">
      <div class="fbar"><div class="fchips" id="fg"></div><button id="fmb" aria-label="필터"></button></div>
      <div id="fmore" hidden><div class="frow"><span>난이도</span><div class="fchips" id="fd"></div></div><div class="frow"><span>공포도</span><div class="fchips" id="fe"></div></div><div class="frow"><span>활동성</span><div class="fchips" id="fa"></div></div><div class="frow"><span>진행</span><div class="fchips" id="fm"></div></div><div class="frow"><span>커플</span><div class="fchips" id="fcp"></div></div></div>
      <div class="hsec"><b>테마</b><span id="hcount"></span></div>
    </div>
    <div class="hl" id="hl"></div></div>''')
CSS9='''
/* ===== home v9 (game app) ===== */
#home{--sac:#e3b65a;background:#07090c;transition:background .4s}
#home::before{content:"";position:absolute;inset:0 0 auto;height:420px;background:radial-gradient(90% 100% at 50% 0,color-mix(in srgb,var(--sac) 22%,transparent),transparent 70%);pointer-events:none;transition:background .4s}
.hh{position:relative;z-index:2;padding:max(14px,env(safe-area-inset-top)) 16px 10px;background:linear-gradient(#07090cf2,#07090ccc 75%,#07090c00);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.hhr{gap:8px}.hlogo{flex:1;display:flex;align-items:center;gap:9px;font:700 17px "Noto Sans KR",sans-serif;letter-spacing:-.3px}
.hlogo i{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:var(--sac);color:#101418;transition:background .4s}
.hlogo svg,.ib svg,#fmb svg,.hgo svg,.tc .lk svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.hh .ib{width:40px;height:40px;background:#ffffff0d;border:1px solid #ffffff12;color:#e8e4dc}
.seas{position:relative;display:grid;grid-template-columns:1fr 1fr;margin-top:12px;padding:4px;border-radius:16px;background:#ffffff0a;border:1px solid #ffffff10}
.seas button{position:relative;z-index:1;border:0;background:none;color:#8d97a0;padding:8px 4px;display:flex;flex-direction:column;align-items:center;gap:1px;font:inherit;cursor:pointer;transition:color .25s}
.seas small{font:800 11px/1.2 "Noto Sans KR",sans-serif;letter-spacing:1.4px}.seas b{font:600 13px/1.3 "Noto Sans KR",sans-serif}
.seas button.on,.seas button.on small{color:#101418}.seas button.on small{opacity:.6}
.seas .sbar{position:absolute;left:4px;top:4px;bottom:4px;width:calc(50% - 4px);border-radius:12px;background:var(--sac);box-shadow:0 4px 18px color-mix(in srgb,var(--sac) 45%,transparent);transition:transform .32s cubic-bezier(.3,1.3,.5,1),background .4s}
#hbody{position:relative;z-index:1;flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding-bottom:max(22px,env(safe-area-inset-bottom))}
#hero{padding:6px 16px 4px}
.hero{position:relative;overflow:hidden;border-radius:24px;min-height:190px;display:flex;align-items:flex-end;background:#11161b;border:1px solid #ffffff14;animation:hin .45s both}
.hero .hbg{position:absolute;inset:0;background:#1a2228 center/cover}
.hero .hbg::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#0000 10%,#07090ce6 78%)}
.hero.s2 .hbg{background:radial-gradient(60% 80% at 80% 10%,#9a8cff66,transparent),radial-gradient(50% 70% at 10% 90%,#ff7eb644,transparent),#120f22}
.hin{position:relative;padding:18px;flex:1;min-width:0}
.hin small{font:800 11px "Noto Sans KR",sans-serif;letter-spacing:2px;color:var(--sac)}
.hin h2{margin:2px 0 0;font:700 25px/1.2 "Gowun Batang",serif}.hin p{margin:4px 0 0;font-size:13px;color:#c7ccd0}
.hstat{display:flex;gap:14px;margin-top:10px;font-size:12px;color:#aab3ba}.hstat b{color:#fff;font-size:14px}
.hgo{margin-top:14px;width:100%;display:flex;align-items:center;gap:8px;padding:12px 14px;border-radius:14px;border:0;background:var(--sac);color:#101418;font:inherit;text-align:left;cursor:pointer;box-shadow:0 6px 22px color-mix(in srgb,var(--sac) 35%,transparent)}
.hgo span{font:700 12px "Noto Sans KR",sans-serif;opacity:.75;flex:none}.hgo b{flex:1;font:700 15px "Noto Sans KR",sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hgo:active{scale:.98}.hgo.dn{background:#ffffff10;color:#f1d48a;box-shadow:none;font-size:13px;display:block}
.hface{position:absolute;right:14px;top:14px;width:52px;height:52px;border-radius:50%;object-fit:cover;border:2px solid var(--sac);box-shadow:0 4px 14px #0008}
.hf{padding:14px 16px 0;display:grid;gap:10px}.hf[hidden]{display:none}
.fbar{display:flex;align-items:center;gap:8px;margin:0}.fbar .fchips{flex:1}
.fchips button{height:34px;padding:0 14px;border-radius:17px;border:1px solid #ffffff1a;background:#ffffff08;color:#c9d0d6;transition:background .2s,color .2s}
.fchips button.on{background:#f1ece2;color:#101418;border-color:#f1ece2}
#fmb{flex:none;height:34px;padding:0 12px;border-radius:17px;border:1px solid #ffffff1a;background:#ffffff08;color:#c9d0d6;display:flex;align-items:center;gap:5px;font:600 13px "Noto Sans KR",sans-serif;cursor:pointer}
#fmb.on{border-color:var(--sac);color:var(--sac)}#fmb b{color:#101418;background:var(--sac);border-radius:8px;padding:0 6px;font-size:11px;margin:0}
#fmore{padding:12px;border-radius:18px;background:#ffffff07;border:1px solid #ffffff10;animation:hin .25s}
.hsec{display:flex;align-items:baseline;gap:8px;margin-top:6px}.hsec b{font:700 18px "Noto Sans KR",sans-serif}.hsec span{font-size:12px;color:#8d97a0}
.hl{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;padding:12px 16px 4px;overflow:visible;flex:none}
.tc{position:relative;display:flex;flex-direction:column;padding:0;border-radius:20px;overflow:hidden;border:1px solid #ffffff12;background:#10151a;color:#f1ece2;text-align:left;font:inherit;cursor:pointer;animation:hin .4s both;transition:transform .15s}
.tc:nth-child(2){animation-delay:.04s}.tc:nth-child(3){animation-delay:.08s}.tc:nth-child(4){animation-delay:.12s}.tc:nth-child(5){animation-delay:.16s}.tc:nth-child(6){animation-delay:.2s}.tc:nth-child(n+7){animation-delay:.24s}
.tc:active{transform:scale(.97)}
.tca{position:relative;display:block;aspect-ratio:4/5;overflow:hidden;background:#1a1f24}
.tca>svg,.tca>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.tca::after{content:"";position:absolute;inset:45% 0 0;background:linear-gradient(#0000,#10151a)}
.tcg{position:absolute;left:10px;top:10px;font:700 10.5px "Noto Sans KR",sans-serif;padding:3px 8px;border-radius:8px;background:#000a;color:var(--ac);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.tcd{position:absolute;right:10px;top:10px;font:700 10.5px "Noto Sans KR",sans-serif;padding:3px 8px;border-radius:8px;background:var(--ac);color:#101418}.tcd.go{background:#fff;color:#101418}
.tcb{position:relative;margin-top:-34px;padding:0 12px 12px;display:flex;flex-direction:column;gap:6px;flex:1}
.tcb>b{font-size:16.5px;line-height:1.25;font-weight:700;min-height:2.5em;display:flex;align-items:flex-end;text-shadow:0 2px 8px #000}
.tcm{display:flex;align-items:center;gap:5px;flex-wrap:wrap;font-size:11.5px;color:#9aa6b0}.tcm em{font-style:normal}
.tcm .dots i{width:6px;height:6px}
.tcp{display:block;height:4px;border-radius:2px;background:#ffffff12;overflow:hidden}.tcp i{display:block;height:100%;background:var(--ac);border-radius:2px}
.tc.ep{grid-column:1/-1;flex-direction:row}.tc.ep .tca{width:38%;aspect-ratio:auto;min-height:150px;flex:none}.tc.ep .tca::after{inset:0 0 0 40%;background:linear-gradient(90deg,#0000,#10151a)}
.tc.ep .tcb{margin:0;padding:14px 14px 14px 4px;justify-content:center}.tc.ep .tcb>b{min-height:0}.tc.ep.lk .tca{filter:grayscale(1) brightness(.45)}
.tc.soon{cursor:default;border-style:dashed;border-color:#ffffff1c;background:#0d1014}
.tc.soon .tca{background:repeating-linear-gradient(135deg,#ffffff05 0 10px,#0000 10px 20px),#0f1318}.tc.soon .tca::after{display:none}
.tc.soon .lk{position:absolute;inset:0;display:grid;place-items:center;color:#5a6470}.tc.soon .lk svg{width:34px;height:34px}
.tc.soon .no{position:absolute;left:12px;bottom:10px;font:800 30px "Noto Sans KR",sans-serif;color:#ffffff14}
.tc.soon .tcb{margin:0;padding-top:10px}.tc.soon .tcb>b{min-height:0;color:#6a747e;text-shadow:none}
.tc.shk{animation:shk .35s}
.hnote{grid-column:1/-1;margin-top:6px;text-align:center;color:#7a848e;font-size:12.5px;line-height:1.6;padding:10px}
.hempty{grid-column:1/-1}
#da .rkp button{white-space:nowrap;font-size:15px;letter-spacing:-.3px;padding:0 2px}#da .rmsg{max-height:4.7em;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}#da .rmsg::-webkit-scrollbar{display:none}#da .rmsg.lng{font-size:14px;line-height:1.5}
@keyframes hin{from{opacity:0;transform:translateY(10px)}}
@keyframes shk{20%,60%{transform:translateX(-5px)}40%,80%{transform:translateX(5px)}}
@media (prefers-reduced-motion:reduce){.tc,.hero,#fmore{animation:none}.seas .sbar{transition:none}}
'''
i=s.index('</style>');s=s[:i]+CSS9+s[i:]
