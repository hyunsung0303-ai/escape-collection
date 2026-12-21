(()=>{try{const d=JSON.parse(localStorage.getItem('esc-diff')||'{}');d.lh=3;d.p3=3;d.mu=3;localStorage.setItem('esc-diff',JSON.stringify(d))}catch(e){}
window.__seal=0;let busy=0;
setInterval(async()=>{if(busy)return;const ov=document.getElementById('calcOv');if(!ov||!ov.classList.contains('on')||!ov.querySelector('.ck')||!window.CALC)return;busy=1;
 const c=CALC._cur();const a=CALC._peek(c.th,c.ch)[c.step];for(const ch of String(a)){ov.querySelector(`[data-ck="${ch}"]`).click()}ov.querySelector('[data-ck="ok"]').click();window.__seal++;
 setTimeout(()=>busy=0,600)},250)})();
