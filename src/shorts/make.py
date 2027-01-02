"""쇼츠 한 편 만들기.  $SHORTS_WORK/py/bin/python make.py ep/파일.js [--draft]
--draft: 음성과 견본 화면(sheet.jpg)만. 없으면 완성 mp4 + 견본 + 받아쓰기 검사까지. 결과는 $SHORTS_WORK/out/<이름>/"""
import sys,os,json,re,subprocess as sp,shutil,hashlib,numpy as np,soundfile as sf
HERE=os.path.dirname(os.path.abspath(__file__));WORK=os.environ.get('SHORTS_WORK',os.path.expanduser('~/.cache/shorts'))
ep=os.path.abspath(sys.argv[1]);draft='--draft' in sys.argv;name=os.path.splitext(os.path.basename(ep))[0];O=f'{WORK}/out/{name}'
for d in ('f','t','v'): os.makedirs(f'{O}/{d}',exist_ok=True)
for d in ('t','f'):
    for x in os.listdir(f'{O}/{d}'): os.remove(f'{O}/{d}/{x}')
run=lambda c,**k:sp.run(c,check=True,stdin=sp.DEVNULL,**k)
E=json.loads(run(['node','-e',"const fs=require('fs'),vm=require('vm');const c=vm.createContext({window:{},document:{}});vm.runInContext(fs.readFileSync(process.argv[1],'utf8')+';'+fs.readFileSync(process.argv[2],'utf8')+';this.X=JSON.stringify(EP)',c);console.log(c.X)",f'{HERE}/lib.js',ep],capture_output=True,text=True).stdout)
# 1. 음성: 억소리 고정 목소리 F1, 속도 1.12
VOICE,SPEED='F1',1.12;R=48000;clips=[];tts=None
for l in E['lines']:
    f=f"{O}/v/{hashlib.md5((VOICE+str(SPEED)+l['say']).encode()).hexdigest()[:10]}.wav"
    if not os.path.exists(f):
        if not tts:
            from supertonic import TTS;tts=TTS(auto_download=True);st=tts.get_voice_style(VOICE)
        w,_=tts.synthesize(l['say'],voice_style=st,lang='ko',speed=SPEED,total_steps=12);w=np.asarray(w).squeeze();k=np.where(abs(w)>.012)[0];w=w[max(0,k[0]-800):k[-1]+2500]
        n=int(len(w)*R/tts.sample_rate);w=np.interp(np.arange(n)*tts.sample_rate/R,np.arange(len(w)),w);sf.write(f,w,R)
    clips.append(sf.read(f)[0])
TM=[];t=0
for i,w in enumerate(clips):
    s=t+(.05 if i==0 else .12);e=s+len(w)/R;b=e+E['lines'][i].get('hold',.15)+(.35 if i==len(clips)-1 else 0);b=round(b*30)/30
    TM.append(dict(a=t,s=s,e=e,b=b));t=b
N=round(t*30);print('길이 %.1f초'%t,'장면',[round(x['b']-x['a'],1) for x in TM])
if t>45: print('경고: 45초 초과, 대사를 줄이세요')
font=lambda fam,pk:re.sub(r"font-family: '[^']+'",f"font-family:{fam}",open(f'{WORK}/node_modules/@fontsource/{pk}/400.css').read()).replace('./files',f'file://{WORK}/node_modules/@fontsource/{pk}/files')
open(f'{O}/page.html','w').write('<!DOCTYPE html><meta charset=utf8><style>'+font('H','black-han-sans')+font('J','do-hyeon')+'body{margin:0}svg{display:block;font-family:J}</style><div id=r></div><script>'+open(f'{HERE}/lib.js').read()+'\n'+open(f'{HERE}/map.js').read()+f'\nconst TM={json.dumps(TM)};\n'+open(ep).read()+'</script>')
sheet=lambda src,out,vf:run(['ffmpeg','-y','-loglevel','error',*src,'-vf',vf,'-frames:v','1',out])
def shots(ts,out):
    run(['node',f'{HERE}/cap.js',O,str(N),','.join('%.2f'%x for x in ts)],env=dict(os.environ,NODE_PATH=os.environ.get('NODE_PATH') or run(['npm','root','-g'],capture_output=True,text=True).stdout.strip()))
    n=len(os.listdir(f'{O}/t'));sheet(['-pattern_type','glob','-i',f'{O}/t/*.jpg'],out,f'scale=360:-1,tile=7x{-(-n//7)}')
ts=[x['a']+(x['b']-x['a'])*k for x in TM for k in (.3,.9)]
if draft: shots(ts,f'{O}/sheet.jpg');print('견본',f'{O}/sheet.jpg');sys.exit()
# 2. 음악과 효과음
a=np.zeros(N*R//30);rng=np.random.default_rng(1);T=t;tr={'경쾌':0,'긴장':-3,'포근':4}[E.get('mood','경쾌')];bpm={'경쾌':120,'긴장':126,'포근':104}[E.get('mood','경쾌')];q=60/bpm
def add(t,s,g):
    i=int(max(0,t)*R)
    if i<len(a): s=s[:len(a)-i];a[i:i+len(s)]+=s*g
def tone(f,d,k,h=(1,0,.25)):
    t=np.arange(int(d*R))/R;return sum(v*np.sin(2*np.pi*f*(n+1)*t) for n,v in enumerate(h))*np.exp(-t*k)*np.minimum(1,t/.003)
def sweep(f0,f1,d):
    t=np.arange(int(d*R))/R;f=f0+(f1-f0)*t/d;return np.sin(2*np.pi*np.cumsum(f)/R)*np.sin(np.pi*t/d)
def noise(d,k):
    t=np.arange(int(d*R))/R;return rng.normal(size=len(t))*np.exp(-t*k)
def thud(t,g=.5): add(t,sweep(170,60,.18),g);add(t,noise(.05,90),g*.25)
m=lambda n:440*2**((n-69)/12);ch=[(45,[57,60,64]),(41,[57,60,65]),(48,[55,60,64]),(43,[55,59,62])]
if E.get('mood')=='포근': ch=[(48,[60,64,67]),(45,[60,64,69]),(41,[60,65,69]),(43,[59,62,67])]
for b in range(int(T/(4*q))+1):
    ba,c=ch[b%4];z=b*4*q
    for i,o in enumerate((0,0,12,0,0,12,0,12)): add(z+i*q/2,tone(m(ba-12+o+tr),.24,9,(1,.6,.35,.2)),.17)
    for i in (0,2): thud(z+i*q,.42)
    for i in (1,3): add(z+i*q,noise(.12,38),.09)
    for i in range(8): add(z+i*q/2,noise(.03,150),.03)
    for i,o in ((0,0),(1.5,1),(3,2)): add(z+i*q,tone(m(c[o]+12+tr),.5,7,(1,.2,.1)),.09)
bgm=a.copy();a[:]=0
FX={'thud':lambda t:thud(t,.6),'pop':lambda t:add(t,sweep(420,900,.09),.35),'coin':lambda t:(add(t,tone(1976,.12,30,(1,.3)),.25),add(t+.06,tone(2637,.4,12,(1,.3)),.25)),
 'tick':lambda t:add(t,tone(2400,.04,90),.3),'count':lambda t:[add(t+k*.045,tone(500+k*25,.05,70),.16) for k in range(22)],'boom':lambda t:(thud(t,.9),add(t,noise(.9,5),.3)),
 'bad':lambda t:(add(t,tone(220,.25,8,(1,.5,.4)),.3),add(t+.2,tone(165,.5,6,(1,.5,.4)),.35)),'win':lambda t:[add(t+i*.07,tone(m(n),.8,5),.22) for i,n in enumerate((69,72,76,81,84))],'bell':lambda t:add(t,tone(330,2.2,1.8,(1,.6,.3,.25)),.45),
 'bark':lambda t:[add(t+d,(sweep(620,210,.13)+.55*sweep(1240,430,.13)+.3*sweep(1900,700,.13)),.5) or add(t+d,noise(.1,38),.22) for d in (0,.2)],
 'meow':lambda t:(add(t,sweep(520,980,.18)+.4*sweep(1040,1960,.18),.3),add(t+.16,sweep(980,480,.34)+.4*sweep(1960,960,.34),.3))}
for x in TM[1:]: add(x['a']-.12,sweep(300,1400,.25),.18);thud(x['a'],.4)
for i,u,k in E.get('sfx',[]): FX[k](TM[i]['a']+(u if u>=0 else TM[i]['b']-TM[i]['a']+u))
sfx=a.copy();vo=np.zeros(len(a))
for x,w in zip(TM,clips):
    i=int(x['s']*R);w=w/np.sqrt((w[abs(w)>.02]**2).mean())*.17;w=w[:len(a)-i];vo[i:i+len(w)]+=w
env=np.convolve(np.abs(vo),np.ones(9600)/9600,'same')>.01;duck=np.convolve(np.where(env,.3,.75),np.ones(7200)/7200,'same')
norm=lambda x,r:x/max(1e-9,np.sqrt((x**2).mean()))*r
mx=np.tanh((vo+norm(bgm,.07)*duck+norm(sfx,.042)*(.6+.4*(duck>.6)))*1.3);sf.write(f'{O}/a.wav',mx/abs(mx).max()*.9,R)
# 3. 화면과 합치기
shots(ts,f'{O}/sheet.jpg');NP=run(['npm','root','-g'],capture_output=True,text=True).stdout.strip()
run(['node',f'{HERE}/cap.js',O,str(N)],env=dict(os.environ,NODE_PATH=os.environ.get('NODE_PATH') or NP));assert len(os.listdir(f'{O}/f'))==N,'프레임 수가 모자람'
mp4=f"{O}/{E['file']}.mp4"
run(['ffmpeg','-y','-loglevel','error','-framerate','30','-i',f'{O}/f/%04d.jpg','-i',f'{O}/a.wav','-af','loudnorm=I=-14:TP=-1.5','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','18','-preset','fast','-c:a','aac','-b:a','192k','-ar','48000','-t',str(N/30),'-movflags','+faststart',mp4])
# 4. 검사
print(run(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,duration','-of','compact',mp4],capture_output=True,text=True).stdout)
run(['ffmpeg','-y','-loglevel','error','-i',mp4,'-ac','1','-ar','16000',f'{O}/chk.wav'])
from faster_whisper import WhisperModel
print('--- 받아쓰기(대사와 비교)')
for s in WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4).transcribe(sf.read(f'{O}/chk.wav',dtype='float32')[0],language='ko',beam_size=3)[0]: print('%.1f'%s.start,s.text)
open(f'{O}/올리기.txt','w').write(f"[제목]\n{E['title']}\n\n[설명]\n{E['desc']}\n내레이션은 AI 음성입니다.\n\n{E['tags']}\n\n[고정 댓글]\n{E['pin']}\n")
print('완성',mp4)
