"""억소리 채널의 공개 숫자 기록.  python3 channel.py [--dry]
유튜브 공식 채널 피드(최근 15편)를 읽어 channel.csv에 쌓고, 직전 기록 이후 변화를 보여 준다.
영상별 페이지는 자동 접속을 막으니 열지 않는다. 계속 시청함(이탈률)은 공개되지 않아 사용자가 보내 줘야 한다."""
import sys,os,csv,re,time,urllib.request,datetime as dt,xml.etree.ElementTree as ET
K=dt.timezone(dt.timedelta(hours=9));now=dt.datetime.now(K);F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'channel.csv')
def get(u): return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0','Accept-Language':'ko'}),timeout=30).read()
N={'a':'http://www.w3.org/2005/Atom','m':'http://search.yahoo.com/mrss/','y':'http://www.youtube.com/xml/schemas/2015'}
def feed():
    for k in range(4):
        try: return ET.fromstring(get('https://www.youtube.com/feeds/videos.xml?channel_id=UCvV_27ZvvgixLWjCRPsOAgg')).findall('a:entry',N)
        except Exception as e: err=e;time.sleep(4*k+2)
    print('피드를 읽지 못함:',err,'-> 채널 화면의 어림수(천 단위 반올림)를 쓴다');return []
V=[]
for e in feed():
    c=e.find('.//m:community',N)
    V.append((e.find('y:videoId',N).text,e.find('a:title',N).text,dt.datetime.fromisoformat(e.find('a:published',N).text).astimezone(K),int(c.find('m:statistics',N).get('views')),int(c.find('m:starRating',N).get('count'))))
if not V:
    h=get('https://www.youtube.com/@eoksori_kr/shorts').decode('utf8','replace')
    for t,n,u,i in re.findall(r'"accessibilityText":"([^"]*?), 조회수 ([\d.,]+)([천만]?)회[^"]*".{0,900}?"videoId":"([\w-]{11})"',h,re.S): V.append((i,t,None,round(float(n.replace(',',''))*{'':1,'천':1000,'만':10000}[u]),None))
if not V: sys.exit('채널을 읽지 못했어요')
old={}
if os.path.exists(F):
    for r in csv.DictReader(open(F)): old[r['id']]=r
try: s=re.search(r'구독자 ([\d.,]+[천만]?)명',get('https://www.youtube.com/@eoksori_kr').decode('utf8','replace'));s=s[1]+'명' if s else '읽지 못함'
except Exception: s='읽지 못함'
print(now.strftime('%Y-%m-%d %H:%M'),'구독자',s);rows=[]
for i,t,pub,v,l in V:
    o=old.get(i);d=f"{v-int(o['views']):+d} ({o['at'][5:]} 이후)" if o else '첫 기록'
    print(f"{v:>7}회{'' if pub else '쯤'} {d} |",f"좋아요 {l} ({100*l/max(v,1):.1f}%) | {pub:%m-%d %H:%M} 게시, {(now-pub).total_seconds()/3600:.0f}시간 |" if pub else '어림수 |',t)
    rows.append([now.strftime('%Y-%m-%d %H:%M'),i,pub.strftime('%Y-%m-%d %H:%M') if pub else '',v,'' if l is None else l,t])
if '--dry' not in sys.argv:
    n=not os.path.exists(F);w=csv.writer(open(F,'a',newline=''))
    if n: w.writerow(['at','id','pub','views','likes','title'])
    w.writerows(rows)
