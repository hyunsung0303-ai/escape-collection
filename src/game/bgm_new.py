R("const NAMES={home:'밤의 로비',lh:'등대의 자장가',p3:'302호의 새벽 3시',mu:'한밤의 산책'};",
  "const NAMES={home:'밤의 로비',lh:'등대의 자장가',p3:'302호의 새벽 3시',mu:'한밤의 산책',cb:'눈 내리는 라운지',sc:'빈 교실의 오르골',ob:'궤도의 자장가',mo:'월요병 행진곡',ep:'수집가의 왈츠'};")
R("""   if(i%2===1)NZ(b,t,.05,.018)}}
};""","""   if(i%2===1)NZ(b,t,.05,.018)}},
 cb:{bpm:84,div:1,len:48,wet:.42,
  C:[[57,60,64],[53,57,60],[48,52,55],[52,56,59]],
  M:[76,0,0, 74,72,71, 72,0,0, 69,0,0, 72,0,74, 76,0,72, 71,0,0, 68,0,0, 76,0,0, 77,76,74, 72,0,0, 69,71,72, 74,0,72, 71,0,68, 69,0,0, 0,0,0],
  setup(b){return loopNoise(b,'lowpass',900,.012,.3,.008)},
  step(i,t,b,sp){const bar=i/3|0,p=i%3,c=this.C[(bar>>1)%4];
   if(p===0)N(b,c[0]-12,t,sp*2.6,{v:.07,lp:700});else c.slice(1).forEach(m=>N(b,m,t,sp*.9,{type:'triangle',v:.018,lp:1600}));
   const m=this.M[i];if(m)N(b,m,t,sp*2.4,{v:.06,send:1});if(Math.random()<.18)NZ(b,t+Math.random()*sp,.03,.025,'bandpass',2400)}},
 sc:{bpm:58,div:2,len:32,wet:.65,
  M:[83,0,79,0,78,0,0,0, 76,0,78,0,79,0,0,0, 83,0,84,0,78,0,0,0, 77,0,0,76,0,0,0,0],
  setup(b){const s1=loopNoise(b,'bandpass',500,.02,.06,.016,3);const g=ac.createGain();g.gain.value=.03;const o=ac.createOscillator(),o2=ac.createOscillator();o.frequency.value=mtof(40);o2.frequency.value=mtof(46);o2.detune.value=12;o.connect(g);o2.connect(g);g.connect(b.dry);o.start();o2.start();
   return ()=>{s1();try{o.stop();o2.stop()}catch(e){}}},
  step(i,t,b,sp){const m=this.M[i];if(m){N(b,m,t,1.8,{type:'triangle',v:.045,send:1,det:-18+Math.random()*10});N(b,m+12,t+.01,.6,{v:.012,det:14})}
   if(i===0||i===16)N(b,52,t,sp*14,{type:'sine',v:.02,a:2,r:2,send:1,det:-25})}},
 ob:{bpm:92,div:4,len:64,wet:.5,
  C:[[48,52,55,59],[45,48,52,55],[41,45,48,52],[43,47,50,55]],
  setup(b){return loopNoise(b,'lowpass',300,.01,.05,.006)},
  step(i,t,b,sp){const bar=i>>4,p=i&15,c=this.C[bar];
   if(p===0){c.forEach(m=>N(b,m,t,sp*15,{type:'sawtooth',v:.008,a:1,r:1.2,lp:900,send:1}));N(b,c[0]-12,t,sp*15,{v:.05,a:.4,r:.8})}
   const ar=[0,1,2,3,2,1];N(b,c[ar[p%6]]+24,t,sp*1.6,{v:.022,send:1});if(p===8)N(b,c[3]+24,t,1.4,{type:'triangle',v:.03,send:1})}},
 mo:{bpm:126,div:2,len:32,wet:.18,
  BS:[48,0,55,0,57,0,55,0, 53,0,60,0,57,0,55,0, 48,0,55,0,57,0,59,0, 60,0,55,0,52,0,50,0],
  M:[72,74,76,0,79,0,76,0, 77,76,74,0,72,0,0,0, 72,74,76,0,79,0,81,79, 76,0,74,0,72,0,0,0],
  step(i,t,b,sp){const m=this.BS[i];if(m)N(b,m-12,t,.2,{type:'triangle',v:.16,lp:800});
   const n=this.M[i];if(n){N(b,n,t,.16,{type:'square',v:.018,lp:2600});N(b,n,t,.22,{v:.065})}
   if(i%2===1)NZ(b,t,.04,.02);if(i%8===4)NZ(b,t,.12,.05,'bandpass',1800);if(i%8===0)N(b,0,t,.15,{f:120,fEnd:50,v:.16})}},
 ep:{bpm:76,div:1,len:48,wet:.6,
  C:[[50,57,62],[47,54,59],[43,50,55],[45,52,57]],
  M:[74,0,0, 73,74,76, 78,0,0, 76,0,74, 71,0,0, 0,0,0, 67,0,69, 71,0,74, 73,0,0, 69,0,0, 74,0,0, 78,76,74, 79,0,0, 78,0,76, 74,0,0, 0,0,0],
  step(i,t,b,sp){const bar=i/3|0,p=i%3,c=this.C[(bar>>1)%4];
   if(p===0)N(b,c[0]-12,t,sp*2.6,{v:.07,lp:700});else c.slice(1).forEach(m=>N(b,m+12,t,sp*.7,{type:'triangle',v:.014,lp:2400}));
   const m=this.M[i];if(m){N(b,m+12,t,1.6,{type:'sine',v:.05,send:1});N(b,m+24,t+.005,.5,{v:.01})}}}
};""")
