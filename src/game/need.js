/* 단서를 먼저 봐야 자물쇠 입력창이 열린다 (시즌 1 엔진 테마) */
window.NEED=Object.assign(window.NEED||{},{
 mo:{door:['cal','post'],bus:['route'],bell:['route'],quiz:['poster'],jam:['printer'],copies:['resv'],pc:['bag']},
 cb:{bag:['clock','nb','memo'],photo:['palette'],cab:['cups','recipe'],office:['log','notice'],cellar:['rn','tube']},
 sc:{roll:['board'],fog:['photo'],call:['card'],safe:['diary']},
 ob:{power:['screen','hana'],air:['log'],valve:['trays'],light:['chart'],ant:['memo'],ign:['manual'],launch:['plaque']}
});
/* 시즌 1 이전 엔진 테마(박물관·등대·302호): 틀리면 시간 벌칙, 3번 연속 틀리면 20초 잠금, 힌트도 시간 소모 */
(()=>{const LK={},WR={};
 const toast=t=>{const x=document.createElement('div');x.className='open';x.textContent=t;x.style.cssText='position:fixed;top:calc(96px + env(safe-area-inset-top));right:14px;z-index:9000;padding:5px 11px;border-radius:12px;background:#b0283ae6;color:#fff;font:700 13px "Noto Sans KR",sans-serif;pointer-events:none;transition:opacity .4s';document.body.appendChild(x);setTimeout(()=>x.style.opacity=0,1200);setTimeout(()=>x.remove(),1700)};
 const d=th=>{const v=window.DIFF&&window.DIFF[th];return v==null?1:v};
 window.OLDPEN=(th,kind)=>{const sec=kind==='hint'?[0,60,60,90][d(th)]:[10,30,30,45][d(th)];if(sec)toast((kind==='hint'?'💡 +':'⏱ +')+sec+'초');return sec};
 window.OLDBAD=th=>{if(d(th)<1)return false;const now=Date.now();WR[th]=(WR[th]||[]).filter(t=>now-t<90000).concat(now);if(WR[th].length>=3){WR[th]=[];LK[th]=now+20000;return true}return false};
 window.OLDOK=th=>{WR[th]=[]};
 window.OLDLOCKED=th=>{const r=(LK[th]||0)-Date.now();return r>0?Math.ceil(r/1000):0};
})();
