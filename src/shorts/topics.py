"""오늘 급상승 쇼츠 목록. 사용: python3 topics.py [며칠치=2] — 정치·드라마 클립은 뒤로 빼고 시간당 조회수 순으로 보여준다"""
import json,sys,urllib.request,datetime as dt
KST=dt.timezone(dt.timedelta(hours=9));now=dt.datetime.now(KST);seen={}
for d in range(int(sys.argv[1]) if len(sys.argv)>1 else 2):
    day=(now-dt.timedelta(days=d)).date()
    try:
        r=urllib.request.Request(f'https://www.shortstrend.co.kr/api/youtube/videos?sortBy=trend_score&sortOrder=desc&date={day}',headers={'User-Agent':'Mozilla/5.0'})
        for v in json.load(urllib.request.urlopen(r,timeout=25)): seen[v['video_id']]=v
    except Exception as e: print(day,'실패',e)
BAD='이재명 윤석열 민주당 국민의힘 대통령 탄핵 조희대 MBC 시국 정치 좌파 우파 넷플릭스 드라마 천천히강렬하게 예능 아이돌 kpop'.split()
bad=lambda v:v['category_name']=='뉴스' or any(b in v['title']+' '.join(v['hashtags']) for b in BAD)
print('기준',now.strftime('%m-%d %H:%M KST'),len(seen),'편')
for name,f in (('쓸 만한 후보',lambda v:not bad(v)),('정치·클립(화제 파악용)',bad)):
    print('\n##',name)
    for v in sorted(filter(f,seen.values()),key=lambda v:-v['views_per_hour'])[:45 if f is not bad else 20]:
        t=dt.datetime.fromisoformat(v['published_at']).astimezone(KST)
        print(t.strftime('%m-%d %H시'),v['duration'],f"{v['view_count']/1e4:.0f}만 ({v['views_per_hour']/1e4:.1f}만/h) 댓글{v['comment_count']}",v['channel_title'][:14],'|',v['title'][:70])
