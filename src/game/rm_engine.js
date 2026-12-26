{
/* ================= 공용 방탈출 엔진 (산장·분교·정거장·월요일) ================= */
const CSS=`
.rm[hidden]{display:none!important}
.rm{position:absolute;inset:0;z-index:15;display:grid;grid-template-rows:minmax(0,1fr) auto;background:#000;color:var(--ink)}
.rm .rstage{position:relative;overflow:hidden;background:var(--bg2);touch-action:pan-y}
.rm .rscene{position:absolute;inset:0;width:100%;height:100%;display:block;overflow:visible}
.rm .rscene .h{cursor:pointer}.rm .rscene.sl{animation:inL .32s ease-out}.rm .rscene.sr{animation:inR .32s ease-out}
.rm .rscene .spk{fill:var(--m2)}
.rm .vg{position:absolute;inset:0;pointer-events:none;background:linear-gradient(#000b,transparent 18%,transparent 66%,#000c)}
.rm .hud{position:absolute;top:0;left:0;right:0;display:flex;align-items:center;gap:8px;padding:12px 12px 0;z-index:3}
.rm .rtt{flex:1;display:flex;flex-direction:column;line-height:1.15;text-shadow:0 1px 8px #000;min-width:0}
.rm .rtt span{font-size:11px;font-weight:600;color:var(--m);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rm .rtt b{font:var(--fw) clamp(17px,5.4vw,22px) var(--ff);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rm .pill{background:color-mix(in srgb,var(--bg1) 80%,transparent)}.rm .pill svg.i{color:var(--m)}
.rm .ib{background:color-mix(in srgb,var(--bg1) 72%,transparent)}
.rm .ib.gold{background:linear-gradient(160deg,var(--m2),var(--m));color:var(--on);box-shadow:0 4px 14px color-mix(in srgb,var(--m) 30%,transparent)}
.rm .nav{background:color-mix(in srgb,var(--bg1) 70%,transparent)}
.rm .comp{position:absolute;top:58px;left:50%;translate:-50% 0;z-index:2;width:max-content;max-width:calc(100% - 16px)}
.rm .rtabs{display:flex;gap:2px;padding:3px;border-radius:17px;background:color-mix(in srgb,var(--bg1) 82%,transparent);border:1px solid #ffffff1c;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.rm .rtabs button{white-space:nowrap;height:32px;padding:0 11px;border:0;border-radius:14px;background:none;color:var(--ink);opacity:.85;font:var(--fw) 14px var(--ff)}
.rm .rtabs button.on{background:var(--m);color:var(--on);opacity:1}
.rm .rdlg{position:absolute;left:12px;right:12px;bottom:12px;z-index:3;display:flex;flex-wrap:wrap;row-gap:6px;align-items:flex-end;gap:10px;padding:12px 14px 12px 16px;border-radius:18px;background:color-mix(in srgb,var(--bg1) 84%,transparent);border:1px solid color-mix(in srgb,var(--m) 30%,transparent);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);min-height:62px}
.rm .rdlg::before{content:"";position:absolute;left:-1px;top:16px;width:3px;height:22px;border-radius:2px;background:var(--m)}
.rm .rgoal{flex-basis:100%;display:flex;gap:7px;align-items:center;font-size:13px;font-weight:600;color:var(--m2)}
.rm .rgoal:empty{display:none}
.rm .rgoal::before{content:"목표";flex:none;font-size:11px;padding:1px 8px;border-radius:8px;background:color-mix(in srgb,var(--m) 22%,transparent);color:var(--m)}
.rm .rmsg{flex:1;font-size:15px;line-height:1.55;align-self:center}
.rm .rlook{display:none;flex:none;align-items:center;gap:6px;height:36px;padding:0 12px;border-radius:18px;border:1px solid var(--m);background:transparent;color:var(--m2);font-size:13px;font-weight:600}
.rm .ptray{background:linear-gradient(var(--bg1),var(--bg2));border-top:1px solid color-mix(in srgb,var(--m) 30%,transparent);padding:8px 12px max(12px,env(safe-area-inset-bottom))}
.rm .rsel{min-height:20px;font-size:12px;opacity:.75;text-align:center;margin-bottom:6px}.rm .rsel b{color:var(--m2)}
.rm .rinv{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px}
.rm .slot{background:radial-gradient(circle at 50% 35%,color-mix(in srgb,var(--bg1) 60%,#444),var(--bg2))}.rm .slot:empty{background:var(--bg2)}
.rm .slot.sel{border-color:var(--m2);box-shadow:0 0 0 1px var(--m),0 8px 18px color-mix(in srgb,var(--m) 30%,transparent)}
.rm .card{background:linear-gradient(var(--bg1),var(--bg2));border-color:color-mix(in srgb,var(--m) 30%,transparent);color:var(--ink)}
.rm .card h2,.rm .card h3{color:var(--m2);font-family:var(--ff);font-weight:var(--fw)}
.rm .card b{color:var(--m2)}
.rm .btn{background:linear-gradient(160deg,var(--m2),var(--m));color:var(--on);box-shadow:0 6px 16px color-mix(in srgb,var(--m) 25%,transparent)}
.rm .btn.lt{background:transparent;color:var(--ink);border:1px solid #ffffff2a;box-shadow:none}
.rm .seg button.on{color:var(--m2)}
.rm .intro .tag{color:var(--m);border-color:color-mix(in srgb,var(--m) 40%,transparent)}.rm .intro .big{color:var(--m2)}
.rm .intro svg{filter:drop-shadow(0 0 24px color-mix(in srgb,var(--m) 35%,transparent))}
.rm .intro h2{font-family:var(--ff)}.rm .howto b{color:var(--m2)}
.rm .rget{position:absolute;left:50%;top:40%;translate:-50% -50%;display:none;flex-direction:column;align-items:center;gap:8px;z-index:16;pointer-events:none}
.rm .rget.on{display:flex;animation:pop .35s cubic-bezier(.3,1.4,.6,1)}
.rm .rget .orb{width:112px;height:112px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle,color-mix(in srgb,var(--m2) 35%,transparent),transparent 70%)}
.rm .rget .orb div{width:84px;height:84px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 50% 35%,color-mix(in srgb,var(--bg1) 60%,#444),var(--bg2));border:1px solid var(--m);box-shadow:0 0 30px color-mix(in srgb,var(--m) 40%,transparent)}
.rm .rget svg{width:58px;height:58px}.rm .rget small{color:var(--m);font-weight:600;font-size:12px}.rm .rget span{font:var(--fw) 20px var(--ff);text-shadow:0 2px 10px #000}
.rm .rscare{position:absolute;inset:0;z-index:20;display:none;place-items:center;background:#000;pointer-events:none}
.rm .rscare.on{display:grid;animation:scr .9s steps(1) forwards}.rm .rscare svg{width:86%;max-width:360px;animation:scz .9s ease-out}
@keyframes scr{0%{opacity:1}12%{opacity:.2}18%{opacity:1}80%{opacity:1}100%{opacity:0}}@keyframes scz{from{scale:1.5}to{scale:1}}
.rm .rshake{animation:sh .35s}
.rm .rgauge{position:absolute;right:6px;top:-32px;padding:3px 11px;border-radius:12px;background:color-mix(in srgb,var(--bg1) 90%,transparent);border:1px solid color-mix(in srgb,var(--m) 45%,transparent);color:var(--m2);font-size:12.5px;font-weight:700}.rm .rgauge[hidden]{display:none}
.rm .rpen{position:absolute;top:96px;right:14px;z-index:6;padding:5px 11px;border-radius:12px;background:#b0283ae6;color:#fff;font-weight:700;font-size:13px;pointer-events:none;animation:rpn 1.6s ease-out forwards}@keyframes rpn{0%{opacity:0;transform:translateY(6px)}15%,70%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-10px)}}
.rkd{font:600 26px ui-monospace,monospace;text-align:center;letter-spacing:4px;padding:10px;margin:6px 0;border-radius:12px;background:#0007;color:var(--m2);min-height:56px}
.rkp{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.rkp.c4{grid-template-columns:repeat(4,1fr)}.rkp button{height:48px;border-radius:14px;border:0;background:#ffffff14;color:var(--ink);font-size:19px}
.rkp button.wide{grid-column:span 2;font-size:15px}
.rls{display:grid;gap:8px;margin:8px 0}.rls.g2{grid-template-columns:1fr 1fr}.rls button{display:flex;align-items:center;gap:10px;min-height:50px;padding:6px 14px;border-radius:14px;border:1px solid #ffffff22;background:#ffffff0d;color:var(--ink);font:var(--fw) 16px var(--ff);text-align:left}
.rls button.on{border-color:var(--m);background:color-mix(in srgb,var(--m) 14%,transparent)}.rls i{flex:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:#ffffff14;font-style:normal;font-size:14px;color:var(--m2)}
.rls button.on i{background:var(--m);color:var(--on)}
.rseqd{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;min-height:40px;margin:6px 0;padding:6px;border-radius:12px;background:#0006}
.rseqd span{min-width:34px;height:28px;padding:0 6px;border-radius:8px;display:grid;place-items:center;background:color-mix(in srgb,var(--m) 25%,transparent);color:var(--m2);font-weight:700;font-size:14px}
.rcy{display:flex;gap:7px;justify-content:center;flex-wrap:wrap;margin:10px 0}.rcy>div{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:12px;opacity:.95}
.rcy button{min-width:62px;padding:0 10px;height:60px;border-radius:14px;border:2px solid #ffffff30;background:#ffffff10;color:var(--ink);font:var(--fw) 17px var(--ff);text-shadow:0 1px 3px #0008}
.rpic{border-radius:14px;overflow:hidden;margin:6px 0}.rpic svg{display:block;width:100%}
.rnote{background:#f4ecd8;color:#2a2218;border-radius:12px;padding:12px 14px;margin:8px 0;font-size:14.5px;line-height:1.6;text-align:left}.rnote b{color:#7a2a14!important}
.rev{display:grid;gap:6px;margin:8px 0;text-align:left}.rev div{padding:8px 12px;border-radius:12px;background:#ffffff0b;border-left:3px solid var(--m);font-size:13.5px;line-height:1.45}.rev div.no{opacity:.4;border-left-color:#fff3}
.ropt{display:flex;align-items:center;gap:10px;margin:10px 0;padding:10px 12px;border-radius:14px;background:#ffffff0a;font-size:13.5px;text-align:left}.ropt span{flex:1}
.rm .intro .btn[data-end]{white-space:normal;line-height:1.35;padding:10px 14px}
.rm .ropt .btn{width:auto!important;flex:none;margin:0!important;min-height:38px}

.rm .rcuc{position:relative}
.rm .rnb{position:relative}.rm .rnb.new::after{content:"";position:absolute;top:5px;right:5px;width:9px;height:9px;border-radius:50%;background:#ff5a5a;box-shadow:0 0 0 2px var(--bg1)}
.rm .rtt .rpd{display:inline-flex;gap:3px;margin-left:6px;vertical-align:1px}.rm .rtt .rpd i{width:6px;height:6px;border-radius:50%;background:#ffffff3a}.rm .rtt .rpd i.c{background:var(--m)}.rm .rtt .rpd i.n{background:transparent;box-shadow:inset 0 0 0 1.5px var(--m2)}
.rm .pill.ta{box-shadow:inset 0 0 0 1px #ff9a8a88}.rm .pill.ta.low{background:#b0283acc;animation:tap 1s infinite}.rm .pill.ta.over{opacity:.6}
@keyframes tap{50%{opacity:.55}}
.rwh{display:flex;gap:8px;justify-content:center;margin:12px 0}.rwh>div{display:flex;flex-direction:column;align-items:center;gap:5px}
.rwh button{width:54px;height:36px;border-radius:10px;border:0;background:#ffffff16;color:var(--ink);font-size:14px}
.rwh b{width:54px;height:62px;border-radius:10px;display:grid;place-items:center;background:linear-gradient(#000a,#ffffff26 50%,#000a);border:1px solid #ffffff38;color:var(--m2)!important;font:700 30px ui-monospace,Menlo,monospace}
.rdir{display:grid;grid-template-columns:repeat(3,66px);grid-template-rows:repeat(3,58px);gap:6px;justify-content:center;margin:8px 0}
.rdir button{border-radius:14px;border:0;background:#ffffff16;color:var(--ink);font-size:26px}
.rdir .u{grid-area:1/2}.rdir .l{grid-area:2/1}.rdir .r{grid-area:2/3}.rdir .d{grid-area:3/2}.rdir .x{grid-area:3/3;font-size:14px}
.rdir .c{grid-area:2/2;display:grid;place-items:center;border-radius:50%;background:#0007;border:2px solid var(--m);font-size:22px}
.rsl{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;width:min(264px,100%);margin:10px auto 6px;padding:3px;border-radius:12px;background:#0009}
.rsl button{padding:0;border:0;border-radius:6px;overflow:hidden;background:none;aspect-ratio:1}.rsl button svg{display:block;width:100%;height:100%}.rsl button.e{visibility:hidden}
.rwr{display:grid;grid-template-columns:minmax(0,1fr) 64px minmax(0,1fr);margin:10px 0;align-items:start}.rwr .col{display:grid;gap:8px}
.rwr .col button{height:48px;border-radius:12px;border:2px solid #ffffff26;background:#ffffff0d;color:var(--ink);font:var(--fw) 14px var(--ff);padding:0 6px;line-height:1.2}
.rwr .col button.on{background:color-mix(in srgb,var(--m) 26%,transparent);box-shadow:0 0 0 2px var(--m2)}
.rwr svg{width:64px;display:block}
.rrub{position:relative;border-radius:14px;overflow:hidden;margin:8px 0;touch-action:none;user-select:none;-webkit-user-select:none}.rrub svg{display:block;width:100%}.rrub canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
.rro{display:flex;align-items:center;justify-content:center;gap:6px;margin:10px 0}.rro .g{display:grid;gap:3px;padding:3px;background:#0009;border-radius:10px}
.rro .g button{width:60px;height:60px;padding:0;border:0;border-radius:8px;background:#ffffff12}.rro .g button svg{display:block;width:100%;height:100%;transition:transform .15s}
.rro .lb{display:grid;gap:3px;font-size:11px;font-weight:700;color:var(--m2)}.rro .lb span{height:60px;display:grid;place-items:center;text-align:center;line-height:1.2}
.rht{display:grid;gap:8px;margin:8px 0;text-align:left}.rht div{padding:10px 12px;border-radius:12px;background:#ffffff0c;border-left:3px solid var(--m);font-size:14px;line-height:1.5}.rht small{display:block;font-size:11px;color:var(--m);font-weight:700;margin-bottom:2px}
.rnl{max-height:50vh;overflow:auto;display:grid;gap:6px;text-align:left;margin:8px 0}.rnl h4{margin:8px 0 0;font-size:12px;color:var(--m)}.rnl p{margin:0;padding:8px 10px;border-radius:10px;background:#ffffff0b;font-size:13.5px;line-height:1.5}
.rfly{position:fixed;z-index:60;width:60px;height:60px;margin:-30px 0 0 -30px;pointer-events:none;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle,color-mix(in srgb,var(--m2) 45%,transparent),transparent 70%)}.rfly svg{width:46px;height:46px}
.rm .slot.pulse{animation:slp .5s}@keyframes slp{40%{transform:scale(1.18);box-shadow:0 0 0 2px var(--m2),0 0 22px var(--m)}}
.rok{position:absolute;inset:0;display:grid;place-items:center;z-index:5;pointer-events:none;border-radius:inherit;background:color-mix(in srgb,var(--bg2) 55%,transparent)}
.rok i{position:relative;width:84px;height:84px;border-radius:50%;display:grid;place-items:center;background:var(--m);color:var(--on);font:900 44px sans-serif;font-style:normal;animation:pop .4s cubic-bezier(.3,1.5,.6,1)}
.rok i::after{content:"";position:absolute;inset:0;border-radius:50%;border:3px solid var(--m2);animation:okr .6s ease-out forwards}
@keyframes okr{to{transform:scale(2.2);opacity:0}}
.rm .rflash{position:absolute;inset:0;z-index:4;pointer-events:none;background:radial-gradient(circle at 50% 45%,color-mix(in srgb,var(--m2) 50%,transparent),transparent 65%);animation:fl .8s ease-out forwards}@keyframes fl{from{opacity:1}to{opacity:0}}
.rm .riris{position:absolute;inset:0;z-index:18;pointer-events:none;display:grid;place-items:center;background:var(--bg2);animation:iris 1.5s ease-in-out forwards}
.rm .riris div{text-align:center;animation:irt 1.5s ease forwards}.rm .riris small{display:block;color:var(--m);font-weight:700;font-size:13px;letter-spacing:2px;margin-bottom:4px}.rm .riris b{font:var(--fw) 30px var(--ff);color:var(--m2)}
@keyframes iris{0%,50%{clip-path:circle(150% at 50% 50%)}100%{clip-path:circle(0% at 50% 50%)}}
@keyframes irt{0%{opacity:0;transform:translateY(8px)}20%,60%{opacity:1;transform:none}85%,100%{opacity:0}}
.rm .rseg3{display:flex;gap:6px;flex:none}.rm .rseg3 button{min-height:36px;min-width:42px;padding:0 10px;border-radius:12px;border:1px solid #ffffff2e;background:transparent;color:var(--ink);font-size:13px;font-weight:600}.rm .rseg3 button.on{background:var(--m);color:var(--on);border-color:var(--m)}
.rm .rrole{display:inline-block;margin-left:6px;padding:0 6px;border-radius:7px;background:var(--m);color:var(--on);font-size:10px}
@media(max-width:379px){.rm .hud .pill{display:none}.rm .hud .pill.ta{display:inline-flex;padding:0 8px}.rm .hud .pill.ta svg{display:none}.rm .rtabs button{padding:0 8px;font-size:13px}}
`;
document.head.appendChild(document.createElement('style')).textContent=CSS;
const fmt=t=>String(t/60|0).padStart(2,'0')+':'+String(t%60|0).padStart(2,'0');
const RMQ=matchMedia('(prefers-reduced-motion: reduce)');
let AC;const ac=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC}catch(e){return null}};
function tone(fq,t0=0,d=.3,v=.12,type='triangle'){const g0=window.sfxGain?window.sfxGain():1;if(!g0)return;const a=ac();if(!a)return;const t=a.currentTime+t0,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=fq;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*g0,t+.015);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.05)}
function noise(d=.6,v=.5){const g0=window.sfxGain?window.sfxGain():1;if(!g0)return;const a=ac();if(!a)return;const b=a.createBuffer(1,a.sampleRate*d|0,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,1.5);
 const s=a.createBufferSource(),g=a.createGain();s.buffer=b;g.gain.value=v*g0;s.connect(g).connect(a.destination);s.start()}
const SFX={ok:()=>[523,659,784].forEach((f,i)=>tone(f,i*.09,.35,.1)),bad:()=>{tone(180,0,.18,.12,'square');tone(150,.16,.22,.1,'square')},get:()=>{tone(880,0,.12,.08);tone(1320,.07,.2,.07)},
 win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*.12,.6,.12)),scare:()=>{noise(.9,.55);tone(92,0,.9,.25,'sawtooth');tone(97,0,.9,.2,'sawtooth')}};
window.RM=window.RM||{};
const IC={clock:'<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>',hint:'<svg class="i" viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.8.6 1.1 1.4 1.1 2.2h5c0-.8.3-1.6 1.1-2.2A6 6 0 0 0 12 3Z"/></svg>',
 menu:'<svg class="i" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',l:'<svg class="i" viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg>',r:'<svg class="i" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg>',
 look:'<svg class="i" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg>',
 note:'<svg class="i" viewBox="0 0 24 24"><path d="M6 3h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M8 3v18M11 8h4M11 12h4"/></svg>'};
const TILE={I:'M50 0V100',L:'M50 0V50H100',T:'M50 0V100M50 50H100'};
const adj=e=>{const r=e/3|0,c=e%3,a=[];if(r>0)a.push(e-3);if(r<2)a.push(e+3);if(c>0)a.push(e-1);if(c<2)a.push(e+1);return a};
const CLUE=/[0-9]|「|"|“|=|→|:/;

window.ROOM=function(C){
 const id=C.id,KEY=C.key,NCH=Object.keys(C.ch).length;
 const R=document.createElement('div');R.className='rm';R.id=id;R.hidden=true;
 const c=C.c;R.style.cssText=`--m:${c.m};--m2:${c.m2};--bg1:${c.bg1};--bg2:${c.bg2};--ink:${c.ink||'#f4f0ea'};--on:${c.on||'#1a1206'};--ff:${C.font};--fw:${C.fw||700}`;
 R.innerHTML=`<div class="rstage"><svg class="rscene" viewBox="0 0 360 480" preserveAspectRatio="xMidYMid meet"></svg><div class="vg"></div>
 <header class="hud"><div class="rtt"></div><span class="pill">${IC.clock}<span class="rtime">00:00</span></span><button class="ib gold rhint" aria-label="힌트">${IC.hint}</button><button class="ib rnb" aria-label="단서 수첩">${IC.note}</button><button class="ib rmenu" aria-label="메뉴">${IC.menu}</button></header>
 <div class="comp"><div class="rtabs"></div></div>
 <button class="nav rprev" aria-label="이전 구역">${IC.l}</button><button class="nav rnext" aria-label="다음 구역">${IC.r}</button>
 <div class="rdlg"><div class="rgoal"></div><div class="rmsg">주변을 둘러보자.</div><button class="rlook">${IC.look}<span>살펴보기</span></button></div><div class="rscare"></div></div>
 <div class="ptray"><div class="rsel"></div><div class="rinv"></div></div>
 <div class="ov rcu"><div class="card rcuc"></div></div><div class="rget"></div>`;
 document.getElementById('app').appendChild(R);
 const q=s=>R.querySelector(s);
 const E={stage:q('.rstage'),scene:q('.rscene'),tt:q('.rtt'),time:q('.rtime'),hint:q('.rhint'),menu:q('.rmenu'),tabs:q('.rtabs'),prev:q('.rprev'),next:q('.rnext'),goal:q('.rgoal'),msg:q('.rmsg'),look:q('.rlook'),scare:q('.rscare'),sel:q('.rsel'),inv:q('.rinv'),cu:q('.rcu'),cuc:q('.rcuc'),get:q('.rget'),nb:q('.rnb'),pill:q('.pill')};
 const fresh=(ch=1,k={})=>({started:0,ch,v:0,inv:C.inv0?C.inv0(ch):[],sel:null,f:{},t:0,hints:0,done:0,cu:null,pz:{},endChoice:null,pick:null,
  vis:{},wr:{},lt:k.lt||{},sec:k.sec||{},cleared:k.cleared||[],best:k.best||{},endings:k.endings||[],opt:k.opt||{},notes:k.notes||[],run:k.run||{h:0,t:0,c:[]},taw:k.taw||[]});
 let S=fresh();
 const D=()=>{const d=window.DIFF&&window.DIFF[id];return d==null?1:d};
 const vib=k=>window.vib&&window.vib(k);
 const secN=()=>Object.keys(S.sec).length;
 const NE=Object.keys(C.ends).length;
 const TL=()=>[15,12,9,9][D()]*60;const HL=()=>[99,3,2,1][D()];const HMSG=()=>`<h3>힌트</h3><p>${window.DNAME(id)} 난이도에서는 장마다 힌트를 ${HL()}개까지 쓸 수 있어요.</p><p class="dim">메뉴에서 난이도를 바꿀 수 있어요.</p><div class="row"><button class="btn" data-close>알겠어요</button></div>`;
 const H_=()=>window.ACH;
 let inAct=0,pend=null,pendCard=null,wsel=null,lastTap=null;
 const ownL={};const own=k=>{let L=ownL[S.ch];if(!L){L=[];try{C.ch[S.ch].hot.forEach(h=>h({},A).forEach(x=>{if(!L.includes(x[0]))L.push(x[0])}))}catch(e){}ownL[S.ch]=L}
  const i=L.indexOf(k);if(i>=0)return i%2?'B':'A';let h=7;for(const ch of S.ch+':'+k)h=(h*31+ch.charCodeAt(0))>>>0;return h%2?'B':'A'};
 const other=()=>S.opt.coop==='A'?'B':'A';

 /* ---------- render ---------- */
 function drawScene(){const ch=C.ch[S.ch],f=S.f;
  let s=(C.defs||'')+C.base(ch,f,A)+ch.views[S.v](f,A);
  const sc=ch.sec,showSec=sc&&sc[0]===S.v&&!S.sec[S.ch]&&(!sc[3]||sc[3](f));
  if(showSec)s+=`<g opacity="${C.secret.op||1}">${C.secret.svg(sc[1],sc[2])}</g>`;
  if(ch.over)s+=ch.over(f,A);
  const hs=ch.hot[S.v](f,A).slice();if(showSec)hs.push(['secret',sc[1]-18,sc[2]-18,36,36]);
  s+=hs.map(([k,x,y,w,h])=>`<rect class="h" data-id="${k}" x="${x}" y="${y}" width="${w}" height="${h}" fill="#000" fill-opacity="0"/>`).join('');
  E.scene.innerHTML=s;
  E.tabs.innerHTML=ch.tabs.map((n,i)=>`<button data-w="${i}" class="${i===S.v?'on':''}">${n}</button>`).join('')}
 function draw(){const dots=NCH>1?`<i class="rpd">${Array.from({length:NCH},(_,i)=>`<i class="${i+1===S.ch?'n':S.cleared.includes(i+1)?'c':''}"></i>`).join('')}</i>`:'';
  E.tt.innerHTML=`<span>${S.ch}장 · ${C.secret.name} ${secN()}/${NCH}${dots}${S.opt.coop?`<i class="rrole">👫${S.opt.coop}</i>`:''}</span><b>${C.ch[S.ch].name}</b>`;if(C.sub){let g=E.stage.querySelector('.rgauge');if(!g){g=document.createElement('div');g.className='rgauge';E.stage.querySelector('.rdlg').appendChild(g)}g.textContent=C.sub(S).replace(/^ · /,'');g.hidden=!g.textContent}drawScene();drawInv();hud()}
 function hud(){if(S.opt.ta&&S.started){const r=TL()-S.t;E.time.textContent=r>=0?fmt(r):'+'+fmt(-r);E.pill.className='pill ta'+(r<0||S.taOver?' over':r<=60?' low':'')}else{E.time.textContent=fmt(S.t);E.pill.className='pill'}updGoal()}
 function goalTxt(){if(D()>=2||!S.started||S.done)return '';return C.ch[S.ch].goal(S.f,A)||''}
 function updGoal(){const t=goalTxt();if(E.goal.textContent!==t)E.goal.textContent=t}
 function drawInv(){let h='';for(let i=0;i<6;i++){const it=S.inv[i];h+=`<button class="slot${it&&it===S.sel?' sel':''}" data-i="${it||''}" aria-label="${it?C.item[it][0]:'빈 칸'}">${it?C.icon[it]:''}</button>`}
  E.inv.innerHTML=h;E.look.style.display=S.sel?'inline-flex':'none';
  E.sel.innerHTML=S.sel?`<b>${C.item[S.sel][0]}</b> · ${C.item[S.sel][1]}`:S.inv.length?'물건은 맞는 곳을 탭하면 알아서 써요 · 물건을 누르면 살펴볼 수 있어요':''}
 let tw;
 function msg(t){if(inAct)pend=t;save();updGoal();clearInterval(tw);E.msg.dataset.t=t;if(RMQ.matches){E.msg.textContent=t;return}let i=0;E.msg.textContent='';tw=setInterval(()=>{E.msg.textContent=t.slice(0,i+=2);if(i>=t.length)clearInterval(tw)},22)}
 let gt;function give(k){if(!S.inv.includes(k))S.inv.push(k);vib('get');SFX.get();E.get.innerHTML=`<div class="orb"><div>${C.icon[k]}</div></div><small>획득</small><span>${C.item[k][0]}</span>`;E.get.classList.remove('on');void E.get.offsetWidth;E.get.classList.add('on');clearTimeout(gt);drawInv();
  if(RMQ.matches){gt=setTimeout(()=>E.get.classList.remove('on'),1400);return}
  gt=setTimeout(()=>{const o=E.get.querySelector('.orb');const a=o?o.getBoundingClientRect():null;E.get.classList.remove('on');const sl=E.inv.children[S.inv.indexOf(k)];if(!a||!sl||R.hidden)return;const b=sl.getBoundingClientRect();
   const f=document.createElement('div');f.className='rfly';f.innerHTML=C.icon[k];f.style.left=(a.left+a.width/2)+'px';f.style.top=(a.top+a.height/2)+'px';R.appendChild(f);
   const an=f.animate([{transform:'translate(0,0) scale(1.2)'},{transform:`translate(${b.left+b.width/2-a.left-a.width/2}px,${b.top+b.height/2-a.top-a.height/2}px) scale(.7)`}],{duration:480,easing:'cubic-bezier(.5,-.2,.6,1)'});
   an.onfinish=()=>{f.remove();const s2=E.inv.children[S.inv.indexOf(k)];if(s2){s2.classList.remove('pulse');void s2.offsetWidth;s2.classList.add('pulse')}}},760)}
 function take(k){S.inv=S.inv.filter(x=>x!==k);if(S.sel===k)S.sel=null}
 const has=k=>S.inv.includes(k);
 function scare(svg,t){if(t)msg(t);if(S.opt.noscare){vib('bad');return}E.scare.innerHTML=svg||C.scareSvg||'';E.scare.classList.remove('on');void E.scare.offsetWidth;E.scare.classList.add('on');SFX.scare();window.vib&&window.vib('door');H_()&&H_().cnt('scare');setTimeout(()=>E.scare.classList.remove('on'),950)}
 const A={msg,give,take,has,scare,tone,sfx:SFX,vib,get S(){return S},pz:k=>{wsel=null;if(!gate(k))return;if(window.__RMLOG)window.__RMLOG.push(['p',S.ch,k]);openPZ(k)},ach:(k,n)=>H_()&&(n?H_().cnt(k,n):H_().hit(k)),card:h=>card(h),go:w=>go(w),D,redraw:()=>{drawScene();drawInv();updGoal()}};

 /* ---------- actions ---------- */
 function act(k){if(S.done||!S.started)return;
  if(k==='secret'){S.sec[S.ch]=1;msg(C.secret.found(secN(),NCH));vib('ok');SFX.get();draw();save();return}
  S.vis=S.vis||{};S.vis[k]=1;const inv0=S.inv.join();inAct=1;pend=null;pendCard=null;
  try{C.ch[S.ch].act(k,S.f,A)}finally{inAct=0}
  const plain=S.inv.join()===inv0,hide=S.opt.coop&&plain&&own(k)!==S.opt.coop;
  if(pendCard){if(hide)card(`<h3>📱 파트너의 단서</h3><p>이 단서는 <b>파트너(${other()})</b> 화면에만 보여요.<br>무엇이 보이는지 물어보세요!</p>${close}`);else note(pendCard)}
  else if(pend&&CLUE.test(pend)){if(hide)msg(`📱 이 단서는 파트너(${other()}) 화면에만 보여요. 무엇이 보이는지 물어보세요!`);else if(plain)note(pend)}
  if(window.__RMLOG)window.__RMLOG.push(['a',S.ch,k,S.notes.length]);
  check();drawScene();drawInv();save()}
 function note(t){t=t.replace(/<button[\s\S]*?<\/button>/g,'').replace(/<br\s*\/?>/g,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();if(t.length<6)return;
  if(S.notes.some(n=>n.t===t))return;S.notes.push({c:S.ch,t:t.slice(0,280)});E.nb.classList.add('new');H_()&&H_().cnt('notes')}
 function account(){const ch=S.ch,r=S.run;if(!r.c.includes(ch)){r.c.push(ch);r.h+=S.hints;r.t+=S.t}
  const ta=!!(S.opt.ta&&!S.taOver&&S.t<=TL());S.lastTA=ta;if(ta&&!S.taw.includes(ch))S.taw.push(ch);
  const H=H_();if(!H)return;if(S.t<180)H.hit('speed');if(ta)H.hit('ta1');if(ta&&S.taw.length>=NCH)H.hit('taall');if(S.opt.coop)H.hit('coop');
  if(ch===NCH){if(r.c.length>=NCH&&r.h===0)H.hit('nohint');if(D()>=2)H.hit('hard');if(D()===3)H.hit('calc5')}}
 function check(){const ch=C.ch[S.ch];if(!S.done&&ch.win(S.f,A))win()}
 function win(){S.done=1;account();save();vib('clear');SFX.win();setTimeout(ending,1300)}
 function invTap(it){if(!it){S.sel=null;drawInv();return}S.sel=S.sel===it?null:it;drawInv();save()}
 function lookItem(){const it=S.sel;if(!it)return;const h=C.look&&C.look(it,S.f,A);
  card(h||`<h3>${C.item[it][0]}</h3><div style="width:110px;margin:0 auto 10px">${C.icon[it]}</div><p>${C.item[it][1]}</p><div class="row"><button class="btn lt" data-close>닫기</button></div>`)}

 /* ---------- puzzles ---------- */
 const close='<div class="row"><button class="btn lt" data-close>닫기</button></div>';
 function mix(){const n=[14,32,60,80][D()];let t=[0,1,2,3,4,5,6,7,8],e=8,pv=-1;
  for(let i=0;i<n||t.every((v,j)=>v===j);i++){const nb=adj(e).filter(x=>x!==pv),j=nb[Math.random()*nb.length|0];[t[e],t[j]]=[t[j],t[e]];pv=e;e=j}return t}
 function pzInit(P){return P.type==='cyc'?P.ans.map(()=>0):P.type==='wheel'?(P.init||P.ans.map(()=>0)).slice():P.type==='wire'?P.ans.map(()=>-1):P.type==='rot'?P.tiles.map(t=>t.r0||0):P.type==='slide'?mix():[]}
 function pzHTML(k){const P=C.ch[S.ch].pz[k],b=S.pz[k]||(S.pz[k]=pzInit(P));
  let h=`<h3>${P.title}</h3>${P.desc?`<p>${P.desc}</p>`:''}${P.show?P.show(S.f,A):''}`;
  if(P.type==='pad'){const keys=P.keys||[1,2,3,4,5,6,7,8,9,'지움',0];const L=P.ans.length;
   h+=`<div class="rkd">${b.concat(Array(L).fill('_')).slice(0,L).join(' ')}</div><div class="rkp${P.c4?' c4':''}">${keys.map(n=>`<button data-k="${n}" class="${n==='지움'&&!P.c4?'':''}">${n}</button>`).join('')}</div>`}
  if(P.type==='seq'){if(P.rep)h+=`<div class="rseqd">${b.map(i=>`<span>${P.opts[i]}</span>`).join('')||'<span style="background:none;opacity:.5">…</span>'}</div><div class="rkp${P.c4?' c4':''}">${P.opts.map((o,i)=>`<button data-q="${i}" style="${P.col?`background:${P.col[i]};color:#111`:''}">${o}</button>`).join('')}<button data-qc="1" class="wide">지우기</button></div>`;
   else h+=`<div class="rls${P.g2?' g2':''}">${P.opts.map((o,i)=>{const n=b.indexOf(i);return `<button data-q="${i}" class="${n>=0?'on':''}"><i>${n>=0?n+1:''}</i>${o}</button>`}).join('')}</div>`}
  if(P.type==='cyc')h+=`<div class="rcy">${P.ans.map((_,i)=>`<div><button data-c="${i}" style="${P.col?`background:${P.col[b[i]]}`:''}">${P.opts[b[i]]}</button>${P.lab?P.lab[i]:''}</div>`).join('')}</div><div class="row"><button class="btn" data-ck="1">확인</button></div>`;
  if(P.type==='set')h+=`<div class="rls${P.g2?' g2':''}">${P.opts.map((o,i)=>`<button data-s="${i}" class="${b.includes(i)?'on':''}"><i>${b.includes(i)?'✓':''}</i>${o}</button>`).join('')}</div><div class="row"><button class="btn" data-ck="1">확인${P.cnt?` (${b.length}/${P.ans.length})`:''}</button></div>`;
  if(P.type==='wheel')h+=`<div class="rwh">${P.ans.map((_,i)=>`<div><button data-wu="${i}" aria-label="올리기">▲</button><b>${P.chars[b[i]]}</b><button data-wd="${i}" aria-label="내리기">▼</button></div>`).join('')}</div><div class="row"><button class="btn" data-ck="1">${P.btn||'열기'}</button></div>`;
  if(P.type==='dir'){const AR={U:'↑',D:'↓',L:'←',R:'→'};h+=`<div class="rkd">${b.map(x=>AR[x]).concat(Array(P.ans.length-b.length).fill('·')).join(' ')}</div><div class="rdir"><button class="u" data-k="U" aria-label="위">↑</button><button class="l" data-k="L" aria-label="왼쪽">←</button><span class="c">${P.icon||'🔒'}</span><button class="r" data-k="R" aria-label="오른쪽">→</button><button class="d" data-k="D" aria-label="아래">↓</button><button class="x" data-k="지움">지움</button></div>`}
  if(P.type==='slide'){const im=P.img(S.f,A);h+=`<div class="rsl">${b.map((v,i)=>v===8?'<button class="e" disabled></button>':`<button data-t="${i}" aria-label="조각"><svg viewBox="${v%3*100} ${(v/3|0)*100} 100 100">${im}</svg></button>`).join('')}</div><p class="dim" style="text-align:center;margin:0">빈칸 옆 조각을 탭해서 밀어요 · 완성 그림 ▾</p><div style="width:84px;margin:6px auto 0"><svg viewBox="0 0 300 300" style="display:block;width:100%;border-radius:8px;opacity:.85">${im}</svg></div>`}
  if(P.type==='wire'){const n=P.L.length,Ht=n*56-8,col=P.col||['#ff6a5a','#5aa8ff','#ffd25a','#7ae89a'];
   h+=`<div class="rwr"><div class="col">${P.L.map((x,i)=>`<button data-wl="${i}" class="${wsel===i?'on':''}" style="border-color:${col[i]}">${x}</button>`).join('')}</div><svg viewBox="0 0 64 ${Ht}" height="${Ht}">${P.L.map((_,i)=>`<circle cx="3" cy="${24+i*56}" r="4" fill="${col[i]}"/><circle cx="61" cy="${24+i*56}" r="4" fill="#ffffff66"/>`).join('')}${b.map((j,i)=>j<0?'':`<path d="M3 ${24+i*56}C32 ${24+i*56} 32 ${24+j*56} 61 ${24+j*56}" stroke="${col[i]}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}</svg><div class="col">${P.R.map((x,j)=>`<button data-wr="${j}">${x}</button>`).join('')}</div></div><p class="dim" style="text-align:center">왼쪽 선을 고른 다음, 이을 단자를 탭하세요</p>`}
  if(P.type==='rub')h+=`<div class="rrub"><svg viewBox="0 0 300 200">${P.img(S.f,A)}</svg><canvas width="300" height="200"></canvas></div><p class="dim" style="text-align:center">${P.tip||'손가락으로 문질러 보세요'}</p>`;
  if(P.type==='rot'){h+=`<div class="rro">${P.left?`<div class="lb">${P.left.map(x=>`<span>${x}</span>`).join('')}</div>`:''}<div class="g" style="grid-template-columns:repeat(${P.cols},60px)">${P.tiles.map((t,i)=>`<button data-r="${i}" aria-label="파이프 돌리기"><svg viewBox="0 0 100 100" style="transform:rotate(${b[i]*90}deg)"><path d="${TILE[t.t]}" style="stroke:var(--m2)" stroke-width="18" stroke-linecap="round" fill="none"/><circle cx="50" cy="50" r="12" style="fill:var(--m)"/></svg></button>`).join('')}</div>${P.right?`<div class="lb">${P.right.map(x=>`<span>${x}</span>`).join('')}</div>`:''}</div><p class="dim" style="text-align:center">파이프를 탭하면 90°씩 돌아가요</p>`}
  return h+close}
 const LK={};
 function pen(kind,P){const d=D(),sec=kind==='hint'?[0,60,60,90][d]:[10,30,30,45][d];if(sec){S.t+=sec;hud()}
  let mn=0;if(C.late&&d>0){mn=kind==='hint'?2:(P&&P.pen)||1;S.lt=S.lt||{};S.lt[S.ch]=(S.lt[S.ch]||0)+mn}
  const t=mn?(C.lateTxt?C.lateTxt(mn):`+${mn}분 지체`):sec?`+${sec}초`:'';if(!t)return;const x=document.createElement('div');x.className='rpen';x.textContent=(kind==='hint'?'💡 ':'⏱ ')+t;E.stage.appendChild(x);setTimeout(()=>x.remove(),1600);if(C.sub)draw()}
 function gate(k){const P=C.ch[S.ch].pz[k];if(!P)return 1;const now=Date.now();
  if(LK[k]&&LK[k]>now){msg(`${P.lockMsg||'잠금장치가 잠시 잠겼다.'} ${Math.ceil((LK[k]-now)/1000)}초 뒤에 다시 해 보자.`);vib('bad');return 0}
  const N=(window.NEED&&window.NEED[id]&&window.NEED[id][k])||P.req;
  if(N&&!(typeof N==='function'?N(S.f,A,S.vis||{}):N.every(x=>(S.vis||{})[x]))){msg(P.needMsg||'아직 무엇을 넣어야 할지 모르겠다. 단서부터 찾아보자.');vib('bad');return 0}
  return 1}
 function openPZ(k){S.cu='pz:'+k;E.cuc.innerHTML=pzHTML(k);E.cu.classList.add('on');const P=C.ch[S.ch].pz[k];if(P.type==='rub')initRub(k,P)}
 function initRub(k,P){const cv=E.cuc.querySelector('.rrub canvas');if(!cv)return;const x=cv.getContext('2d');x.fillStyle=P.fog||'#cfd6dc';x.fillRect(0,0,300,200);
  if(P.fogArt)P.fogArt(x);let down=0,n=0,done=0;
  const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*300/r.width,(e.clientY-r.top)*200/r.height]};
  const rub=e=>{if(!down||done)return;e.preventDefault();const[a,c]=pt(e);x.globalCompositeOperation='destination-out';x.beginPath();x.arc(a,c,24,0,7);x.fill();
   if(++n%5===0){const d=x.getImageData(0,0,300,200).data;let cl=0,tot=0;for(let i=3;i<d.length;i+=4*29){tot++;if(d[i]<60)cl++}if(cl/tot>(P.need||.55)){done=1;x.clearRect(0,0,300,200);pzOK(k)}}};
  cv.onpointerdown=e=>{down=1;try{cv.setPointerCapture(e.pointerId)}catch(_){}rub(e)};cv.onpointermove=rub;cv.onpointerup=cv.onpointercancel=()=>down=0}
 function flash(){if(RMQ.matches)return;const d=document.createElement('div');d.className='rflash';E.stage.appendChild(d);setTimeout(()=>d.remove(),850)}
 function pzOK(k){const P=C.ch[S.ch].pz[k];vib('ok');SFX.ok();delete S.pz[k];wsel=null;if(!RMQ.matches)E.cuc.insertAdjacentHTML('beforeend','<div class="rok"><i>✓</i></div>');
  setTimeout(()=>{closeCU();inAct=1;pend=null;pendCard=null;try{P.ok(S.f,A)}finally{inAct=0}if(P.type==='rub'&&pend)note(pend);flash();check();drawScene();drawInv();save()},520)}
 function pzCheck(k){const P=C.ch[S.ch].pz[k],b=S.pz[k];let ok;
  if(P.type==='set')ok=b.length===P.ans.length&&P.ans.every(i=>b.includes(i));else if(P.type==='wheel')ok=b.map(i=>P.chars[i]).join('')===P.ans.join('');else ok=b.join()===P.ans.join();
  S.wr=S.wr||{};if(ok){S.wr[k]=0;return pzOK(k)}
  pen('bad',P);S.wr[k]=(S.wr[k]||0)+1;if(S.wr[k]>=3&&D()>=1){S.wr[k]=0;LK[k]=Date.now()+20000;shake();vib('bad');SFX.bad();S.pz[k]=P.type==='cyc'||P.type==='wheel'?b:P.type==='wire'?P.ans.map(()=>-1):[];setTimeout(()=>{closeCU();msg((P.lockMsg||'잠금장치가 잠시 잠겼다.')+' 3번 연속으로 틀려서 20초 동안 열 수 없다.')},380);return}
  shake();vib('bad');SFX.bad();msg(P.bad||'틀렸다. 다시 생각해 보자.');S.pz[k]=P.type==='cyc'||P.type==='wheel'?b:P.type==='wire'?P.ans.map(()=>-1):[];setTimeout(()=>S.cu==='pz:'+k&&openPZ(k),380)}
 function card(h){if(inAct)pendCard=h;S.cu='card';E.cuc.innerHTML=h;E.cu.classList.add('on')}
 function closeCU(){S.cu=null;E.cu.classList.remove('on');draw();save()}
 const shake=()=>{E.cuc.classList.remove('rshake');void E.cuc.offsetWidth;E.cuc.classList.add('rshake')};
 E.cu.addEventListener('click',e=>{const t=e.target.closest('button');
  if((e.target===E.cu&&S.started&&!S.done)||t?.hasAttribute('data-close'))return closeCU();
  if(!t)return;const d=t.dataset;
  const k=S.cu&&S.cu.startsWith('pz:')?S.cu.slice(3):null,P=k&&C.ch[S.ch].pz[k];
  if(P){const b=S.pz[k];if(!b)return;
   if(d.wu!=null||d.wd!=null){const i=+(d.wu!=null?d.wu:d.wd),L=P.chars.length;b[i]=(b[i]+(d.wu!=null?1:L-1))%L;tone(660,0,.05,.05,'square');openPZ(k);return}
   if(d.t!=null){const i=+d.t,e=b.indexOf(8);if(adj(e).includes(i)){[b[e],b[i]]=[b[i],b[e]];tone(320+i*30,0,.08,.06,'sine')}openPZ(k);if(b.every((v,j)=>v===j))pzOK(k);return}
   if(d.wl!=null){wsel=+d.wl;tone(520,0,.06,.05);openPZ(k);return}
   if(d.wr!=null){if(wsel==null)return;const j=+d.wr;b.forEach((x,i)=>{if(x===j)b[i]=-1});b[wsel]=j;wsel=null;tone(780,0,.08,.06);openPZ(k);if(b.every(x=>x>=0))pzCheck(k);return}
   if(d.r!=null){const i=+d.r;b[i]=(b[i]+1)%4;tone(400,0,.05,.05,'square');openPZ(k);if(P.tiles.every((t,j)=>!t.a||t.a.includes(b[j])))pzOK(k);return}
   if(d.k!=null){if(d.k==='지움')S.pz[k]=[];else if(b.length<P.ans.length)b.push(P.num===false?d.k:(isNaN(+d.k)?d.k:+d.k));openPZ(k);if(S.pz[k].length===P.ans.length)pzCheck(k);return}
   if(d.q!=null){const i=+d.q;if(P.tone)tone(P.tone[i],0,.5,.14,'sine');if(P.rep){b.push(i)}else{if(b.includes(i))S.pz[k]=b.filter(x=>x!==i);else b.push(i)}openPZ(k);if(S.pz[k].length===P.ans.length)pzCheck(k);return}
   if(d.qc){S.pz[k]=[];openPZ(k);return}
   if(d.c!=null){const i=+d.c;b[i]=(b[i]+1)%P.opts.length;openPZ(k);return}
   if(d.s!=null){const i=+d.s;S.pz[k]=b.includes(i)?b.filter(x=>x!==i):b.concat(i);openPZ(k);return}
   if(d.ck){pzCheck(k);return}}
  if(d.hnext!=null){nextHint();return}
  if(d.coop!=null){S.opt.coop=d.coop||0;t.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===t));save();draw();return}
  if(d.ta!=null){S.opt.ta=+d.ta;t.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===t));save();hud();return}
  if(d.share!=null){shareRec();return}
  if(d.end){S.endChoice=d.end;S.pick=d.pick||null;S.done=1;finalEnding();return}
  if(d.retry!=null){S.done=0;S.endChoice=null;choice();return}
  if(d.go){startChapter(+d.go);return}
  if(d.scare!=null){S.opt.noscare=!S.opt.noscare;save();t.textContent=S.opt.noscare?'꺼짐':'켜짐';t.classList.toggle('lt',!!S.opt.noscare);return}
  if(d.home!=null){closeCU();window.goHome();return}
  if(C.cardClick)C.cardClick(d,t,A)});

 /* ---------- flow ---------- */
 const optRows=()=>`<div class="ropt"><span>👫 2인 협동<br><small style="opacity:.7">두 사람이 각자 폰으로 열고 A·B를 나눠 고르면 단서가 반씩 보여요</small></span><div class="rseg3">${[['','끔'],['A','A'],['B','B']].map(([v,n])=>`<button data-coop="${v}" class="${(S.opt.coop||'')===v?'on':''}">${n}</button>`).join('')}</div></div>
 <div class="ropt"><span>⏱ 타임어택<br><small style="opacity:.7">장마다 ${TL()/60}분 제한 (난이도에 따라 달라요) · 성공하면 배지</small></span><div class="rseg3">${[[0,'끔'],[1,'켬']].map(([v,n])=>`<button data-ta="${v}" class="${(S.opt.ta?1:0)===v?'on':''}">${n}</button>`).join('')}</div></div>`;
 const scareOpt=()=>C.scareSvg?`<div class="ropt"><span>깜짝 놀라는 연출<br><small style="opacity:.7">끄면 화면·소리 없이 진동만 짧게 울려요</small></span><button class="btn${S.opt.noscare?' lt':''}" data-scare style="min-height:38px;padding:0 14px">${S.opt.noscare?'꺼짐':'켜짐'}</button></div>`:'';
 function intro(){const I=C.ch[S.ch].intro,cont=S.started&&!S.done;
  card(`<div class="intro">${C.art}<div class="tag">${NCH>1?S.ch+'장':'에필로그'}</div><h2>${C.ch[S.ch].name}</h2><p>${I[0]}</p>
  ${S.ch===1&&C.howto?`<ul class="howto">${C.howto.map(x=>`<li>${x}</li>`).join('')}<li>${C.late?C.lateHow||'<b>틀리거나 힌트를 쓰면 약속 시간이 줄어요.</b> 7시 30분을 넘기면…':'<b>틀리면 기록 시간이 늘어요.</b> 3번 연속 틀리면 20초 잠겨요.'}</li></ul>`:''}${C.warn&&S.ch===1?`<p class="sub">${C.warn}</p>`:''}${scareOpt()}${optRows()}<div class="dlab">난이도</div>${window.diffRow(id)}
  ${cont?`<button class="btn" data-close>이어서 하기</button><button class="btn lt" data-go="${S.ch}">이 장 처음부터</button>`:`<button class="btn" data-go="${S.ch}">시작하기</button>`}<button class="btn lt" data-home>홈으로</button></div>`)}
 function startChapter(ch){S=fresh(ch,S);if(ch===1){S.run={h:0,t:0,c:[]};S.lt={}}S.lt[ch]=0;S.started=1;S.cu=null;E.cu.classList.remove('on');draw();msg(C.ch[ch].intro[1]);save();
  if(!RMQ.matches){const d=document.createElement('div');d.className='riris';d.innerHTML=`<div><small>${NCH>1?ch+'장':'에필로그'}</small><b>${C.ch[ch].name}</b></div>`;E.stage.appendChild(d);setTimeout(()=>d.remove(),1550)}}
 function ending(){const ch=S.ch;if(window.CALC&&window.CALC.need(id,S)){window.CALC.gate(id,ch,S,ending);return}if(ch===NCH)return choice();const En=C.ch[ch].end;
  if(!S.cleared.includes(ch))S.cleared.push(ch);const b=S.best[ch];if(b==null||S.t<b)S.best[ch]=S.t;save();
  card(`<div class="intro">${C.art}<div class="tag">${ch}장 클리어</div><h2>${En[0]}</h2><p>${En[1]}</p><p class="big">${fmt(S.t)}</p><p class="sub">클리어 시간 · 난이도 ${window.DNAME(id)} · 힌트 ${S.hints}개 · ${C.secret.name} ${secN()}/${NCH}</p>
  ${S.lastTA?`<p class="sub" style="color:var(--m2);font-weight:700">⏱ 타임어택 성공! (${TL()/60}분 안에 탈출)</p>`:S.opt.ta?'<p class="sub">⏱ 타임어택 실패 — 이 장을 다시 해서 도전해 보세요</p>':''}${S.sec[ch]?'':`<p class="sub">이 장의 ${C.secret.name}을(를) 놓쳤어요.</p>`}<button class="btn" data-go="${ch+1}">다음 장: ${C.ch[ch+1].name}</button><button class="btn lt" data-go="${ch}">이 장 다시 하기</button></div>`)}
 function choice(){const L=C.choices(S,secN()>=NCH);
  card(`<div class="intro">${C.art}<div class="tag">${C.choiceTag||'마지막 선택'}</div><h2>${C.choiceTitle}</h2><p>${C.choiceText}</p>${L.map(x=>`<button class="btn${x.lt?' lt':''}" data-end="${x.e}" ${x.pick?`data-pick="${x.pick}"`:''}>${x.label}</button>`).join('')}</div>`)}
 const runT=()=>S.run.c.length>=NCH?S.run.t:S.t;
 function shareRec(){const En=C.ends[S.endChoice];if(!En||!window.SHARE)return;window.SHARE({th:id,name:C.name,end:En[0],hidden:!!En[2],t:runT(),hints:S.run.c.length>=NCH?S.run.h:S.hints,diff:window.DNAME(id),sec:secN()+'/'+NCH,ends:S.endings.length+'/'+NE,ta:S.taw.length>=NCH,coop:!!S.opt.coop,color:c.m,color2:c.m2,bg:c.bg1,bg2:c.bg2,font:C.font})}
 function finalEnding(){let k=S.endChoice;if(C.resolve)k=S.endChoice=C.resolve(k,S,secN()>=NCH);const En=C.ends[k];
  if(!S.endings.includes(k))S.endings.push(k);if(!S.cleared.includes(NCH))S.cleared.push(NCH);const b=S.best[NCH];if(b==null||S.t<b)S.best[NCH]=S.t;save();vib('end');SFX.win();
  const txt=typeof En[1]==='function'?En[1](S):En[1];setTimeout(()=>H_()&&H_().scan(),0);
  card(`<div class="intro">${C.art}<div class="tag">${En[2]?'숨은 엔딩':'엔딩'} · ${S.endings.length}/${NE} 발견</div><h2>${En[0]}</h2><p>${txt}</p>
  <p class="sub" style="margin-top:12px">${Object.keys(C.ends).map(x=>S.endings.includes(x)?`<b>${C.ends[x][0]}</b>`:'???').join(' · ')}</p>${S.endings.length<NE?`<p class="sub">${C.hiddenHint}</p>`:''}
  ${En[2]&&window.fragLine?window.fragLine(id):''}
  <p class="big">${fmt(runT())}</p><p class="sub">${S.run.c.length>=NCH?'전체':NCH+'장'} 기록 · 난이도 ${window.DNAME(id)} · 힌트 ${S.run.c.length>=NCH?S.run.h:S.hints}개${S.lastTA?' · ⏱ 타임어택 성공':''}</p>
  <button class="btn" data-share>📸 기록 카드 만들기</button>${S.endings.length<NE?'<button class="btn lt" data-retry>다른 선택 해보기</button>':'<p class="sub">모든 엔딩을 찾았어요!</p>'}<button class="btn lt" data-go="1">1장부터 다시 하기</button><button class="btn lt" data-home>홈으로</button></div>`)}

 /* ---------- input ---------- */
 E.scene.addEventListener('click',e=>{const h=e.target.closest('.h');if(!h)return;const r=E.stage.getBoundingClientRect(),d=document.createElement('div');d.className='rip';d.style.left=(e.clientX-r.left)+'px';d.style.top=(e.clientY-r.top)+'px';d.style.borderColor='var(--m2)';E.stage.appendChild(d);setTimeout(()=>d.remove(),550);act(h.dataset.id)});
 E.inv.addEventListener('click',e=>{const b=e.target.closest('.slot');if(b)invTap(b.dataset.i)});
 E.look.onclick=lookItem;
 q('.rdlg').addEventListener('click',e=>{if(e.target.closest('.rlook'))return;clearInterval(tw);E.msg.textContent=E.msg.dataset.t||''});
 const go=w=>{const n=C.ch[S.ch].tabs.length;w=(w+n)%n;if(w===S.v)return;const d=(w-S.v+n)%n===n-1?-1:1;S.v=w;drawScene();E.scene.classList.remove('sl','sr');void E.scene.getBoundingClientRect();E.scene.classList.add(d>0?'sr':'sl');save();C.ch[S.ch].onView&&C.ch[S.ch].onView(w,S.f,A)};
 E.tabs.onclick=e=>{const b=e.target.closest('[data-w]');if(b)go(+b.dataset.w)};
 E.prev.onclick=()=>go(S.v-1);E.next.onclick=()=>go(S.v+1);
 addEventListener('keydown',e=>{if(window.THEME!==id||S.cu)return;if(e.key==='ArrowLeft')go(S.v-1);if(e.key==='ArrowRight')go(S.v+1)});
 let sx=null;E.stage.addEventListener('pointerdown',e=>sx=e.clientX);E.stage.addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>60)go(S.v+(e.clientX<sx?1:-1));sx=null});
 E.hint.onclick=()=>{if(S.done||!S.started)return;const lim=D()>=1,T0=tiers();if(S.ht&&S.ht.H===T0.H&&S.ht.n>0){showHint(T0);return}if(lim&&S.hints>=HL()){card(HMSG());return}
  const T=tiers();if(!S.ht||S.ht.H!==T.H)S.ht={H:T.H,n:0};if(S.ht.n===0){S.ht.n=1;S.hints++;pen('hint')}showHint(T);save()};
 function tiers(){const ch=C.ch[S.ch],H=ch.hint(S.f,A),tabs=ch.tabs.slice().sort((a,b)=>b.length-a.length);
  const tab=tabs.find(t=>H.includes(t+' 탭')||H.includes(t+'의 ')||H.includes(t+'에서'))||tabs.find(t=>t.length>=2&&H.includes(t));
  const g=(ch.goal(S.f,A)||'').replace(/✓/g,'').replace(/\s*·\s*$/,'').trim();
  const t1=tab?`「${tab}」 쪽에 실마리가 있어요. 아직 안 본 곳이 없는지 살펴보세요.`:g?`지금 할 일: ${g}. 아직 탭해 보지 않은 곳을 찾아보세요.`:'아직 탭해 보지 않은 곳을 찾아보세요.';
  const cut=H.search(/: | — /);let m;
  if(cut>4)m=H.slice(0,cut)+(H[cut]===':'?': ':' — ')+'… (여기서부터는 직접 찾아보세요)';
  else m=H.replace(/(^|[^A-Za-z])(\d[\d.,]*\d|\d)(?![A-Za-z])/g,(x,a,n)=>a+'●'.repeat(Math.min(n.replace(/\D/g,'').length||1,6))).replace(/[←→↑↓](\s*[←→↑↓])+/g,x=>x.replace(/[←→↑↓]/g,'●'));
  const L=[t1];if(m!==H)L.push(m);L.push(H);return{H,L}}
 function showHint(T){const n=S.ht.n,L=T.L,lab=L.length===3?['1단계 · 어디를 볼까','2단계 · 어떻게 풀까','3단계 · 정답']:['1단계 · 어디를 볼까','2단계 · 정답'],lim=D()>=1;
  card(`<h3>힌트</h3><div class="rht">${L.slice(0,n).map((x,i)=>`<div><small>${lab[i]}</small>${x}</div>`).join('')}</div><p class="dim">사용한 힌트 ${S.hints}개${lim?` · 남은 힌트 ${Math.max(0,HL()-S.hints)}개`:''}</p><div class="row">${n<L.length?`<button class="btn lt" data-hnext>${lab[n]} 보기</button>`:''}<button class="btn" data-close>알겠어요</button></div>`)}
 function nextHint(){if(D()>=1&&S.hints>=HL()){card(HMSG());return}
  const T=tiers();if(!S.ht||S.ht.H!==T.H)S.ht={H:T.H,n:0};S.ht.n=Math.min(T.L.length,S.ht.n+1);S.hints++;pen('hint');showHint(T);save()}
 E.nb.onclick=()=>{if(!S.started)return;E.nb.classList.remove('new');const by={};S.notes.forEach(n=>(by[n.c]=by[n.c]||[]).push(n.t));
  const ks=Object.keys(by).map(Number).sort((a,b)=>(b===S.ch)-(a===S.ch)||b-a);
  card(`<h3>📒 단서 수첩</h3><p class="dim">탭해서 본 숫자 · 쪽지 · 단서가 자동으로 적혀요.</p><div class="rnl">${ks.length?ks.map(c=>`<h4>${c}장 · ${C.ch[c].name}</h4>${by[c].slice().reverse().map(t=>`<p>${t}</p>`).join('')}`).join(''):'<p>아직 적어 둔 단서가 없어요. 이곳저곳 탭해 보세요.</p>'}</div>${close}`)};
 E.menu.onclick=()=>{const other=Array.from({length:NCH},(_,i)=>i+1).filter(x=>x!==S.ch&&(x===1||S.cleared.includes(x-1)));
  card(`<h3>메뉴</h3><p>진행 상황은 자동으로 저장돼요. ${C.secret.name} ${secN()}/${NCH}</p>${Object.keys(S.best).length?`<p class="dim">최고 기록 · ${Object.entries(S.best).map(([x,t])=>`${x}장 ${fmt(t)}`).join(' · ')}</p>`:''}<div class="dlab">난이도</div>${window.diffRow(id)}${scareOpt()}${optRows()}${window.soundRow?window.soundRow():''}
  <div class="row">${S.done?'':'<button class="btn" data-close>계속하기</button>'}<button class="btn lt" data-go="${S.ch}">${S.ch}장 처음부터</button>${other.map(x=>`<button class="btn lt" data-go="${x}">${x}장: ${C.ch[x].name}</button>`).join('')}<button class="btn lt" data-home>홈으로</button></div>`)};
 setInterval(()=>{if(window.THEME!==id||!S.started||S.done||document.hidden||S.cu==='card')return;S.t++;hud();if(S.t%5===0)save();
  if(S.opt.ta&&!S.taOver&&S.t>TL()){S.taOver=1;save();vib('bad');SFX.bad();card(`<div class="intro"><div class="tag">타임어택</div><h2>⏰ 시간 초과!</h2><p>제한 시간 ${TL()/60}분이 지났어요. 계속 풀 수는 있지만 이번 장은 타임어택 배지를 받을 수 없어요.</p><button class="btn" data-close>계속 풀기</button><button class="btn lt" data-go="${S.ch}">이 장 처음부터 다시 도전</button></div>`)}},1000);

 /* ---------- save / open ---------- */
 function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
 try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)S=Object.assign(fresh(s.ch||1),s,{cu:null})}catch(e){}
 window.SPKREG&&window.SPKREG(id,E.scene);
 const od=window.onDiff;window.onDiff=th=>{od&&od(th);if(th===id)updGoal()};
 window.RM[id]={open(){window.THEME=id;document.querySelectorAll('.rm').forEach(x=>x.hidden=x!==R);R.hidden=false;draw();if(!S.started)intro();else if(S.done){S.ch===NCH&&S.endChoice?finalEnding():ending()}else msg('주변을 둘러보자.')},
  hide(){R.hidden=true},get S(){return S},act,go,pz:openPZ,A,C,dbg:{tiers:()=>tiers(),own}};
};
}
