// node brand/brand.js <나올폴더>  프로필, 배너, 워터마크, 미리보기를 만든다 (글꼴은 ~/.cache/shorts, 그림은 lib.js)
const fs=require('fs'),path=require('path'),{chromium}=require('playwright'),O=path.resolve(process.argv[2]);fs.mkdirSync(O,{recursive:true});
const C=process.env.HOME+'/.cache/shorts/node_modules/@fontsource/',font=(f,k)=>fs.readFileSync(C+k+'/400.css','utf8').replace(/font-family: '[^']+'/g,'font-family:'+f).replace(/\.\/files/g,'file://'+C+k+'/files');
const code=fs.readFileSync(path.join(__dirname,'../lib.js'),'utf8')+`
const pop=(s,x,y,z,c,a=0,w=.2)=>at(x,y,'<text text-anchor="middle" font-family="H" font-size="'+z+'" fill="'+c+'" stroke="#0b1228" stroke-width="'+z*w+'" stroke-linejoin="round" paint-order="stroke">'+s+'</text>',1,a);
const svg=(w,h,s)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+s+'</svg>';
const bg=(x,y,a,b)=>'<rect width="2600" height="1500" fill="'+a+'"/>'+burst(x,y,b,.3);
const prof=()=>svg(800,800,bg(400,430,'#e8392f','#ff6a4d')+face(400,535,1.24,1,0,0)+pop('억!',400,222,235,W,-5,.17));
const mark=()=>svg(300,300,at(150,150,face(0,0,1,1,0,0).replace(/<path d="M-250 420[^>]*><path[^>]*><path[^>]*>/,''),.6));
const ban=()=>svg(2560,1440,bg(1280,720,'#ff8a1f','#ffa23f')
 +[[180,210,110,1,-14],[520,350,80,0,10],[830,170,130,0,-8],[1240,320,90,1,8],[1560,180,100,0,-12],[1900,330,130,1,9],[2330,210,100,0,14]].map(a=>pop('억!',a[0],a[1],a[2],a[3]?Y:W,a[4])).join('')
 +'<rect y="906" width="2560" height="534" fill="#3b4256"/><rect y="906" width="2560" height="12" fill="#fff"/>'+[...Array(11).keys()].map(i=>rc(i*250+40,1040,140,22,'#ffe08a',8)).join('')+[[330,1260,120,0,-8],[860,1330,90,1,10],[1290,1250,130,0,-6],[1740,1340,90,1,8],[2210,1260,120,0,-10]].map(a=>pop(a[3]?'헉!':'억!',a[0],a[1],a[2],a[3]?W:Y,a[4])).join('')
 +dog(215,800,.55,.03,1,1)+guy(2290,685,.36,8,.05,1)+pop('멍!',150,600,80,W,-10)+pop('으악!',2110,620,80,W,8)
 +face(880,692,.52,1,0,0)+pop('억소리',1400,738,190,Y,-2,.15)+rc(1095,778,610,84,'#0b1228',42)+tx('이럴 땐 어떡하지? 30초면 끝!',1400,836,47,W));
const see=()=>svg(1080,1260,rc(0,0,1080,1260,'#0f0f0f')+'<svg x="40" y="40" width="1000" height="274" viewBox="662.5 551 1235 338" preserveAspectRatio="xMidYMid slice">'+ban().replace(/^<svg[^>]*>|<\\/svg>$/g,'')+'</svg>'
 +'<clipPath id="c"><circle cx="150" cy="450" r="100"/></clipPath><g clip-path="url(#c)"><g transform="translate(50 350) scale(.25)">'+prof()+'</g></g>'+big('억소리',290,435,64,W,'start')+tx('@eoksori_kr',290,492,34,'#aaa','start')
 +tx('PC 배너에 보이는 부분',40,690,34,'#aaa','start')+'<svg x="40" y="715" width="1000" height="165" viewBox="0 508.5 2560 423">'+ban().replace(/^<svg[^>]*>|<\\/svg>$/g,'')+'</svg>'
 +tx('댓글에 작게 보일 때',40,980,34,'#aaa','start')+[96,64,40].map((z,i)=>'<clipPath id="d'+i+'"><circle cx="'+(100+i*130)+'" cy="1070" r="'+z/2+'"/></clipPath><g clip-path="url(#d'+i+')"><g transform="translate('+(100+i*130-z/2)+' '+(1070-z/2)+') scale('+z/800+')">'+prof()+'</g></g>').join(''));
`;
(async()=>{const b=await chromium.launch(),g=await b.newPage();fs.writeFileSync(O+'/p.html','<!DOCTYPE html><meta charset=utf8><style>'+font('H','black-han-sans')+font('J','do-hyeon')+'body{margin:0;background:transparent}svg{display:block;font-family:J}</style><div id=r></div><script>'+code.replace(/<\/script>/g,'')+'</script>');
await g.goto('file://'+O+'/p.html');await g.evaluate(()=>Promise.all([document.fonts.load('50px H','억소리헉멍으악!@eoksori_kr'),document.fonts.load('50px J','이럴 땐 어떡하지? 30초면 끝!휴대폰배너에보이는부분PC댓글작게때@eoksori_kr')]));
for(const [f,n,w,h] of [['prof','억소리_프로필',800,800],['ban','억소리_배너',2560,1440],['mark','억소리_워터마크',300,300],['see','미리보기',1080,1260]]){await g.setViewportSize({width:w,height:h});await g.evaluate(f=>{document.getElementById('r').innerHTML=eval(f+'()')},f);await g.screenshot({path:`${O}/${n}.png`,omitBackground:f=='mark'})}
await b.close();fs.unlinkSync(O+'/p.html')})();
