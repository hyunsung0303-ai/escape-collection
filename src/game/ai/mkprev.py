import base64,re,sys
s=open('/home/user/escape/index.html').read()
b=base64.b64encode(open('/tmp/claude-0/s/541884487660/scratchpad/ai/bed70.webp','rb').read()).decode()
i=s.index("f=>`<rect x=\"30\" y=\"250\" width=\"270\" height=\"110\" rx=\"14\" fill=\"#a0c4f0\"/>")
j=s.index("f=>`<rect x=\"30\" y=\"250\" width=\"300\" height=\"14\"",i)
new=r'''f=>`<defs><radialGradient id="aiCm"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="aiCatM"><ellipse cx="203" cy="238" rx="74" ry="46" fill="url(#aiCm)"/></mask><linearGradient id="aiPh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3a44"/><stop offset=".5" stop-color="#111"/><stop offset="1" stop-color="#22222a"/></linearGradient></defs><image href="${window.__AIBED}" x="0" y="0" width="360" height="480" preserveAspectRatio="xMidYMid slice"/>
    ${f.catMoved?`<g mask="url(#aiCatM)"><image href="${window.__AIBED}" x="30" y="-70" width="360" height="480" preserveAspectRatio="xMidYMid slice"/></g>`:''}${f.catMoved&&!f.phone?`<g transform="rotate(-18 200 244)"><rect x="186" y="226" width="22" height="40" rx="4" fill="#00000040" transform="translate(3 3)"/><rect x="186" y="226" width="22" height="40" rx="4" fill="url(#aiPh)" stroke="#555" stroke-width=".8"/><rect x="188" y="229" width="18" height="34" rx="2.5" fill="#1d2b44"/><rect x="189" y="236" width="16" height="7" rx="1.5" fill="#ffffff30"/><rect x="189" y="245" width="16" height="7" rx="1.5" fill="#ffffff22"/><circle cx="203" cy="232" r="1.6" fill="#ff3a3a"/></g>`:''}`,
   '''
s=s[:i]+new+s[j:]
s=s.replace("[['cat',120,220,110,70],['clock',300,224,48,40],['bed',30,236,90,130]]","[['cat',150,205,105,65],['clock',212,130,44,40],['bed',0,205,140,140]]",1)
s=s.replace('<script>','<script>window.__AIBED="data:image/webp;base64,'+b+'";',1)
open(sys.argv[1],'w').write(s);print('ok',len(s))
# --- covers ---
s=open(sys.argv[1]).read()
lh=base64.b64encode(open('/tmp/claude-0/s/541884487660/scratchpad/ai/lh_cover.webp','rb').read()).decode()
s=s.replace('window.__AIBED=','window.__AIPH={lh:"data:image/webp;base64,'+lh+'"};window.__AIBED=',1)
i=s.index('const ART={"lh"');i=s.index('Object.assign(ART,{',i);i=s.index('</svg>`});',i)+len('</svg>`});')
s=s[:i]+';window.__AIPH.mo=window.__AIBED;for(const k in window.__AIPH)ART[k]=`<img src="${window.__AIPH[k]}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block">`;'+s[i:]
open(sys.argv[1],'w').write(s);print('covers ok',len(s))
# --- protagonist faces (if present) ---
import os
s=open(sys.argv[1]).read()
A='/tmp/claude-0/s/541884487660/scratchpad/ai/'
fs={k:A+'soy_'+k+'.webp' for k in 'bsh'}
if not os.path.exists(fs['b']) and len(sys.argv)>2: fs={'b':A+'test_face.webp'}
d={k:'data:image/webp;base64,'+base64.b64encode(open(v,'rb').read()).decode() for k,v in fs.items() if os.path.exists(v)}
if d:
    import json
    s=s.replace('window.__AIBED=','window.__SOY='+json.dumps(d)+';window.__AIBED=',1)
open(sys.argv[1],'w').write(s);print('faces',list(d))
