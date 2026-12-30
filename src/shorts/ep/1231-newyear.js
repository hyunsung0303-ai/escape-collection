const pin=(x,y,a,b,u,c=Y,dy=-1)=>{const k=back(p(u,0,.3));return `<circle cx="${x}" cy="${y}" r="${14+30*((u*1.2)%1)}" fill="none" stroke="${c}" stroke-width="5" opacity="${1-(u*1.2)%1}"/><circle cx="${x}" cy="${y}" r="15" fill="${c}" stroke="${W}" stroke-width="5"/>`+at(x,y+dy*110,`${rc(-215,-74,430,148,DEEP,26,`stroke="${c}" stroke-width="6"`)}${big(a,0,-12,54,W)}${big(b,0,50,52,c)}`,k)};
const EP={file:'새해_26시간',mood:'경쾌',bg:'#0d1838',src:'시차 기준: timeanddate.com, 지도 색은 단순화',
title:'오늘 저녁 7시, 벌써 새해인 나라가 있다',
desc:'한국 시간 12월 31일 저녁 7시, 키리바시의 라인 제도(키리티마티섬)가 세계에서 가장 먼저 2027년을 맞습니다.\n지구 전체가 새해가 되기까지는 26시간이 걸립니다.\n자료: timeanddate.com',
tags:'#새해 #카운트다운 #2027년',pin:'올해 카운트다운은 누구랑 하세요? 👇',
lines:[{say:'오늘 저녁 일곱 시! 벌써 새해가 되는 나라가 있습니다.',show:'오늘 저녁_7시! 벌써 새해가 되는 나라가 있습니다.'},
{say:'태평양의 섬나라, 키리바시. 한국보다 다섯 시간이나 먼저 이천이십칠 년을 맞습니다.',show:'태평양의 섬나라, 키리바시. 한국보다 5시간이나 먼저 2027년을 맞습니다.'},
{say:'저녁 여덟 시엔 뉴질랜드, 밤 열 시엔 시드니가 새해입니다.',show:'저녁 8시엔 뉴질랜드, 밤 10시엔 시드니가 새해입니다.'},
{say:'한국에 종이 울리는 순간, 뉴욕은 아직 십이월 삼십일일 아침 열 시.',show:'한국에 종이 울리는 순간, 뉴욕은 아직 12월_31일 아침_10시.'},
{say:'지구 전체가 새해가 되는 데 걸리는 시간은, 무려 스물여섯 시간!',show:'지구 전체가 새해가 되는 데 걸리는 시간은, 무려 26시간!'},
{say:'마지막은 무인도인 베이커섬. 그때 한국은 이미 일월 일일 밤 아홉 시입니다.',show:'마지막은 무인도인 베이커섬. 그때 한국은 이미 1월_1일 밤_9시입니다.'},
{say:'여러분은 올해 마지막 순간을 누구와 보내시나요?',show:'여러분은 올해 마지막 순간을 누구와 보내시나요?'}],
sfx:[[0,.15,'boom'],[0,1.1,'boom'],[1,.6,'pop'],[1,2.9,'win'],[2,.5,'pop'],[2,2.5,'pop'],[3,.3,'bell'],[3,2.4,'bad'],[4,.4,'count'],[4,-1.4,'boom'],[5,.6,'pop'],[5,-2.2,'coin'],[6,.3,'boom'],[6,1.4,'boom']],
draw(i,u,D,t){let s='';const fw=()=>firework(230,420,(u-.15)%1.7,Y)+firework(850,520,(u-.7+1.7)%1.7,R)+firework(560,300,(u-1.1+1.7)%1.7,G,280);
if(i==0){s+=stars()+fw();const m=Math.min(60,u*50),X=540,Yc=900;let c=`<circle r="250" fill="${W}"/><circle r="250" fill="none" stroke="${Y}" stroke-width="24"/>`;for(let k=0;k<12;k++)c+=`<rect x="-7" y="-225" width="14" height="${k%3?26:44}" fill="${NAVY}" transform="rotate(${k*30})"/>`;
 c+=`<rect x="-11" y="-130" width="22" height="145" rx="11" fill="${NAVY}" transform="rotate(${180+30*m/60})"/><rect x="-7" y="-200" width="14" height="215" rx="7" fill="${R}" transform="rotate(${m*6})"/><circle r="20" fill="${NAVY}"/>`;
 return s+at(X,Yc,c,1+.02*Math.sin(u*20)*p(u,1.2,.1))+at(540,400,big('오늘 저녁 7시',0,0,158,Y),1+.03*Math.sin(u*7))+big('벌써 새해?!',540,565,140,W)}
if(i==1){const k=io(p(u,0,1.1)),z=mix(3,11,k),cx=mix(180,195,k),cy=mix(10,4,k);s+=world(cx,cy,z,540,900);const q=geo(202.6,1.9,cx,cy,z,540,900);if(u>.6)s+=pin(q[0],q[1],'키리바시','한국 저녁 7시',u-.6);const kr=geo(127,37,cx,cy,z,540,900);
 s+=shade()+head([['세계에서 가장 먼저',92,W,340],['한국보다 5시간 빨리',108,Y,480]],u);if(u>2.8)s+=firework(q[0],q[1]-60,(u-2.8)%1.4,Y,200)+firework(q[0]+180,q[1]+120,(u-3.3)%1.4,R,150);return s}
if(i==2){const cx=165,cy=-18,z=11,g=mix(178,148,io(p(u,2,1)));s+=world(cx,cy,z,540,880,u>.4?[g-(u<2?10:0),185]:null);const a=geo(174.8,-37,cx,cy,z,540,880),b=geo(151.2,-33.9,cx,cy,z,540,880);if(u>.5)s+=pin(a[0],a[1],'뉴질랜드','한국 저녁 8시',u-.5,Y,1);if(u>2.4)s+=pin(b[0],b[1],'시드니','한국 밤 10시',u-2.4,Y,-1);return s+shade()+head([['새해가 서쪽으로',100,W,340],['번져 갑니다',120,Y,480]],u)}
if(i==3){const hf=(y,c,a,b,b2,k,col)=>op(k,rc(60,y,960,370,c,44)+big(a,540,y+105,84,col)+big(b,540,y+260,150,col)+tx(b2,540,y+330,50,col));const sh=u<.8?Math.sin(u*60)*8*(1-u/.8):0;return stars()+`<g transform="translate(${sh} 0)">`+hf(440,Y,'서울','0시 0분','2027년 1월 1일',p(u,.05,.15),NAVY)+'</g>'+hf(860,'#27407c','뉴욕','오전 10시','아직 2026년 12월 31일',p(u,2.1,.2),W)+firework(180,380,u-.2,R)+firework(900,360,u-.6,Y)+head([['같은 순간인데',100,W,350]],u)}
if(i==4){const k=io(p(u,.3,2.6)),w=360*k;s+=world(210,15,3,540,900,[210+180-w+0,390]);const n=Math.round(26*io(p(u,.4,2.8)));return s+head([['지구 전체가 새해까지',94,W,340]],u)+at(540,610,big(n+'시간',0,0,260,Y),1+(u>3.2?.12*(1-p(u,3.2,.3)):0))}
if(i==5){const cx=180,cy=12,z=6.6;s+=world(cx,cy,z,540,900,[0,400]);const q=geo(183.5,.2,cx,cy,z,540,900),k=geo(127.5,36.5,cx,cy,z,540,900);if(u>.5)s+=pin(q[0],q[1],'베이커섬','이제야 0시',u-.5,R,1);if(u>2.8)s+=pin(k[0]+60,k[1],'한국','1월 1일 밤 9시',u-2.8,'#fff',-1);return s+shade()+head([['지구에서 마지막 새해',100,W,340],['사람이 안 사는 섬',100,R,475]],u)}
return stars()+fw()+at(540,760,big('2027',0,0,380,Y),back(p(u,.05,.4))*(1+.02*Math.sin(u*8)))+head([['누구랑 맞이하세요?',118,W,960]],u,.4)+tx('댓글로 알려주세요',540,1060,62,SKY)}};
