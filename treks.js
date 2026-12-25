// The long walks. The engine is trek.js, the maps are trek-<file>.js (made by trek-scripts/bake.py) and treks/<file>-near.webp and -wide.webp.
// One TREK.add for each walk:
//   file     which map
//   name, line   for the menu. map: which spot of the big map you come out at. ride:'bike' puts you on a motorbike at the start
//   doors    {place id:[stop, metres after it]}: where you stand when you come here from that place. Put {enter:'<this id>'} in the things of that place, and the other way round in build()
//   photos   {at:[stop, metres after it], img, cap, r: width/height, near: true if the exact spot is a guess, v: a clip to play}
//   notes    {at, text, who}: said when you walk past
//   houses   which kind of house: town, lodge, mud, white, shed
//   build(w,T)   whatever is special here. w.lot(x,p,reach,function*(){const m=w.mini();...;return yield*w.wrap(m)}) makes something that only exists while you are near
//   mine     the weather Subash had. sea: height of the clouds in the valleys
// Only what Subash told or filmed is said as his. Everything that is guessed is marked in index.html and on the hike pages.
{
const parts=(w,T)=>{const{box,cyl,cone,ball,dome,frus,GOLD,mat4}=T,K=w.kit,{sin,cos,abs,PI,max,min}=Math,{as,local}=K,Q={};
  const at=(m,x,p,ry=0)=>local(m,x,w.land(x,p),p,ry);
  const WHITE='#e9e4d8',STONES=['#8d857a','#7b746a','#98907f'];
  // a white stupa with a painted base and a golden point
  Q.white=(m,x,p,s=1,ry=0,o={})=>{const q=at(m,x,p,ry),g=(G,u,v,f,a,b,c,k,e)=>q(G,u*s,v*s,f*s,a*s,b*s,c*s,k,e);g(K.STONE,0,-.2,0,2.7,.9,2.7,'#8a8276');g(K.PLASTER,0,.38,0,2.2,.3,2.2,WHITE);g(K.PLASTER,0,.78,0,1.7,.55,1.7,WHITE);if(o.gold!==false)for(const a of[0,PI/2,PI,-PI/2])for(const u of[-.45,.45])g(K.PAINT,sin(a)*.86+cos(a)*u,.78,cos(a)*.86-sin(a)*u,.5,.34,.03,'#c98f2e',{ry:-a});g(K.PLASTER,0,1.12,0,2,.12,2,WHITE);g(as(ball,6),0,1.65,0,1.5,1.25,1.5,WHITE);g(K.PLASTER,0,2.32,0,.5,.3,.5,WHITE);for(let i=0;i<9;i++)g(as(cyl,9),0,2.5+i*.11,0,.42-i*.035,.09,.42-i*.035,GOLD);g(as(ball,9),0,3.55,0,.16,.2,.16,GOLD);m.round(x,p,1.45*s,w.land(x,p)+3*s)};
  // stones laid one on the other, round and old, with grass on them
  Q.old=(m,x,p,s=1,square)=>{const q=at(m,x,p,.3);w.dice(Math.round(x*3+p));for(let i=0;i<7;i++){const r=(2.1-i*.17)*s*(i===0?1.3:1);q(square?K.STONE:as(cyl,3),0,(.1+i*.36)*s,0,r*(1+.03*(i%2)),.4*s,r,STONES[i%3],{ry:i*.4*(square?0:1)})}q(as(ball,3),0,2.62*s,0,1.1*s,.8*s,1.1*s,STONES[1]);q(as(ball,12),.2*s,2.9*s,.1*s,.8*s,.4*s,.7*s,'#5c7a3a');q(as(ball,12),.9*s,.5*s,.7*s,.7*s,.3*s,.6*s,'#5c7a3a');if(square)q(box,0,1.15*s,.82*s,.45*s,.5*s,.4*s,'#1d1a16');q(as(cone,3),0,3.15*s,0,.4*s,.6*s,.4*s,STONES[0]);m.round(x,p,1.25*s,w.land(x,p)+3*s)};
  Q.memorial=(m,x,p,ry=0)=>{const q=at(m,x,p,ry);q(K.STONE,0,.25,0,1.1,.7,.8,STONES[0]);q(K.STONE,0,.75,0,.85,.4,.6,STONES[2]);q(K.PAINT,0,.78,.31,.5,.28,.03,'#3a3a3c');q(as(ball,3),0,1.1,0,.6,.4,.5,STONES[1]);m.round(x,p,.55,w.land(x,p)+1.2)};
  // a small temple: a room, a door and a roof with a golden top
  Q.shrine=(m,x,p,ry=0,s=1,wall='#c9553a',roof='#a5352a')=>{const q=at(m,x,p,ry),g=(G,u,v,f,a,b,c,k,e)=>q(G,u*s,v*s,f*s,a*s,b*s,c*s,k,e);g(K.SLAB,0,-.1,0,2.4,.6,2.4,'#98907f');g(K.PLASTER,0,.85,0,1.5,1.3,1.5,wall);g(K.WOOD,0,.75,.77,.6,1.05,.05,'#4a2a17');g(K.PAINT,0,1.38,.77,.9,.12,.08,GOLD);g(frus(.35),0,1.85,0,2.3,.75,2.3,roof);g(frus(.1),0,2.45,0,.95,.6,.95,roof);g(as(ball,9),0,2.86,0,.2,.25,.2,GOLD);g(as(cone,9),0,3.1,0,.08,.4,.08,GOLD);m.round(x,p,1.05*s,w.land(x,p)+3*s)};
  Q.tent=(m,x,p,ry,k,s=1)=>{const q=at(m,x,p,ry),g=(G,u,v,f,a,b,c,h,e)=>q(G,u*s,v*s,f*s,a*s,b*s,c*s,h,e);for(const e of[-1,1])g(K.CLOTH,0,.58,e*.52,2.3,.04,1.5,k,{rx:e*.86});g(as(K.tri,10),1.12,.02,0,2.05,1.12,.05,k,{ry:PI/2});g(as(K.tri,10),-1.12,.02,0,2.05,1.12,.05,k,{ry:PI/2});g(box,1.16,.36,0,.03,.66,.46,'#2b2f33');for(const u of[-1,1])g(K.POLE,u*1.13,.6,0,.05,1.2,.05,'#c9c4b8');m.round(x,p,1.05*s,w.land(x,p)+1.1)};
  Q.shelter=(m,x,p,ry,roof='#3a7d6a')=>{const q=at(m,x,p,ry);for(const u of[-1,1])for(const f of[-1,1])q(K.POLE,u*1.2,.8,f*.85,.12,1.6,.12,'#5a4632');q(K.WOOD,0,.38,-.6,2.2,.08,.42,'#7a5a3c');q(frus(.12),0,1.95,0,3.1,.8,2.4,roof);m.round(x,p,.9,w.land(x,p)+1)};
  // a pole on each side and a line of flags across, or many lines from one pole
  Q.across=(m,s,h=2.4,o=2.1)=>{const a=w.side(s,o),b=w.side(s,-o),q=a.slice(),ya=w.land(...a),yb=w.land(...b);for(const[e,y]of[[a,ya],[b,yb]]){m.add(cyl,e[0],y+h/2,e[1],.08,h,.08,'#6d5a48');m.round(e[0],e[1],.12,y+2)}m.string([a[0],ya+h,a[1]],[b[0],yb+h,b[1]],.3,12,.26)};
  Q.star=(m,x,p,h,n,r,k=16,s=.26,from=0,to=2*PI)=>{const y=w.land(x,p);m.add(cyl,x,y+h/2,p,.1,h,.1,'#6d5a48');m.round(x,p,.15,y+3);for(let i=0;i<n;i++){const a=from+(to-from)*i/n,X=x+cos(a)*r,P=p+sin(a)*r;m.string([x,y+h-.1-(i%3)*.12,p],[X,w.land(X,P)+.25,P],.5,k,s)}};
  // everything the map has as a point beside the trail
  Q.map=()=>{for(const[x,p,k,name,s]of w.trek.pois){if(k==='viewpoint'&&name!=='Viewtower')continue;const t=w.onTrail(x,p),o=w.on(s);let X=x,P=p;if(t&&t.d<2.3){const dx=x-o.x,dp=p-o.p,l=Math.hypot(dx,dp)||1,g=l<.3?w.side(s,2.6):[o.x+dx/l*2.7,o.p+dp/l*2.7];X=g[0];P=g[1]}const ry=(()=>{const a=Math.atan2(o.x-X,-(o.p-P));return a})();w.cfg.clear_.push([X,P,2]);
      w.lot(X,P,90,function*(){const m=w.mini();if(name==='Viewtower'){const q=at(m,X,P,ry);for(const u of[-1,1])for(const f of[-1,1])q(K.PIPE,u*1.1,2.6,f*1.1,.16,5.4,.16,'#8a4a34');for(let i=1;i<4;i++){q(K.WOOD,0,i*1.6,0,2.6,.1,2.6,'#7a5a3c');for(const e of[-1,1]){q(K.PIPE,0,i*1.6+.5,e*1.25,2.6,.05,.05,'#8a4a34');q(K.PIPE,e*1.25,i*1.6+.5,0,.05,.05,2.6,'#8a4a34')}}q(frus(.1),0,6,0,3.2,.9,3.2,'#2f6fb0');m.round(X,P,1.3,w.land(X,P)+6)}
        else if(k==='shelter')Q.shelter(m,X,P,ry);else if(k==='memorial')Q.memorial(m,X,P,ry);else if(name==='Three Stone Stupas')for(const u of[-2.2,0,2.2])Q.old(m,...at(m,X,P,ry).to(u,-.6),.62,true);else if(/Ganesh|^Temple|Mandir$/.test(name)&&k!=='monument')Q.shrine(m,X,P,ry,.9);else if(k==='drinking_water'){const q=at(m,X,P,ry);q(K.STONE,0,.4,0,1,.9,.5,'#8d857a');q(K.PIPE,0,.62,.32,.05,.05,.3,'#8a8f92')}else Q.white(m,X,P,.62,ry,{gold:!/Small/.test(name)});
        return yield*w.wrap(m)})}};
  Q.at=at;Q.K=K;return Q};

// ==================================================================== Gosaikunda, August 2022
TREK.add('walkgosaikunda',{file:'gos',name:'The way to Gosaikunda',line:'The whole trail from Dhunche to the holy lake: 17 km, and 2,500 m up.',start:12,map:'gosaikunda',doors:{gosaikunda:['Gosaikunda',-14]},sea:2950,treeline:3950,
  houses:(q,m,pick,rnd)=>q[1]>0&&m<2230?'town':q[6]?'lodge':rnd()<.25?'shed':'lodge',
  tone:{rock:'#8a7a66'},end:'You made it. The lake is right in front of you: go on to the shore.',
  mine:{on:'My weather',off:'Clear sky',say:'This is how I had it. Rain, fog, and I had never done this before.',fog:9,rain:[[['Dhimsa',0],['Lauribinayak',0]]]},
  photos:[
    {at:['Dhunche',60],img:'gosaikunda-phone-55',cap:'A town on the road',r:1.33,near:'I took this somewhere on the way. The exact spot is a guess.'},
    {at:['Deurali',-2300],img:'gosaikunda-phone-15',cap:'A river in the forest',r:.75,near:true},
    {at:['Cholangpati',420],img:'gosaikunda-phone-48',cap:'Green hills and a long waterfall',r:.75,near:true},
    {at:['Gosaikunda',-900],img:'gosaikunda-phone-17',cap:'Waterfalls running down into a lake',r:1.33,near:true},
    {at:['Gosaikunda',-420],img:'gosaikunda-phone-18',cap:'A stone shrine on the hill',r:.75,near:true},
    {at:['Gosaikunda',-60],img:'gosaikunda-phone-28',cap:'The lake under the clouds',r:1.33}],
  notes:[
    {at:['Dhunche',14],who:'Subash',text:'The first bus from Machhapokhari left at 6. It goes to Dhunche, and here I started walking, alone, around 2 in the afternoon.'},
    {at:['Dhunche',900],who:'Subash',text:'It was the rainy season, so I had a plastic raincoat with me, and glucose and some snacks for the way.'},
    {at:['Dhimsa',4],who:'Subash',text:'I walked until 6 or 7 in the evening and stayed the night here in Dhimsa. I was exhausted. For a first-timer it was rough.'},
    {at:['Dhimsa',320],who:'Subash',text:'I wanted to start early, but it was raining, so I left near 7.'},
    {at:['Chandanbari',2],who:'Subash',text:'On the way back I slept here, at the Sherpa Hotel. For me it is the best of the best. Leave your bags here if you come back the same day. I did not do it, and I got sick.'},
    {at:['Chandanbari',1500],who:'Subash',text:'On the way down it got dark in this forest, it rained heavily and I got a fever. I reached Chandanbari around 8.'},
    {at:['Lauribinayak',6],who:'Subash',text:'Somewhere around here I ate rice and daal, for 500 rupees. I forgot the name of the hotel.'},
    {at:['Lauribinayak',1400],who:'Subash',text:'It was foggy and I was tired. Go slow, above all if it is your first time. Altitude sickness is real.'},
    {at:['Gosaikunda',-40],who:'Subash',text:'I reached Gosaikunda and stayed only 30 minutes, because I had to go back down.'}],
  *build(w,T){const Q=parts(w,T);Q.map();yield;const e=w.on(w.LEN-1.5);w.things.push({at:[e.x,e.p],r:2.6,h:2,label:'Go to the holy lake',enter:'gosaikunda'});
    for(const s of[['Deurali',12],['Lauribinayak',-60],['Lauribinayak',90],['Lauribinayak',1560],['Gosaikunda',-22]]){const z=w.S(s),o=w.on(z);w.lot(o.x,o.p,80,function*(){const m=w.mini();Q.across(m,z);Q.across(m,z+2.2,2.8);return yield*w.wrap(m)})}
    // the bus that came up from Kathmandu
    {const o=w.on(9),[x,p]=w.side(9,-3.7);w.lot(x,p,120,function*(){const m=w.mini(),b=T.bus();b.position.set(x,w.land(x,p),-p);b.rotation.y=Math.PI-w.along(9);m.scene.add(b);m.round(x,p,1.1,w.land(x,p)+2);return yield*w.wrap(m)});w.cfg.clear_.push([x,p,2.5])}}});

// ==================================================================== Ama Yangri, 26 January 2025
TREK.add('walkamayangri',{file:'ama',name:'The way up Ama Yangri',line:'From Tarkeghyang past the base camp to the golden tower: 3.9 km, and 1,200 m up.',map:'gosaikunda',sea:2650,dry:[2900,3300],treeline:3520,bushline:3680,start:8,people:7,
  houses:(q,m,pick,rnd)=>/Hotel|Lodge|Camp/.test(q[6]||'')?'lodge':rnd()<.2?'shed':'white',skip:q=>/Base Camp/.test(q[6]||'')&&false,
  tone:{grass:'#7d7840',rock:'#77694f'},end:'The top of Ama Yangri, 3,771 m. Walk around the tower and look at the mountains.',
  pads:[{x:0,p:0,r:4.6,soft:4,at:'stupa'}],
  finish:D=>[...D.spots.stupa,6.4],mine:{on:'Start at 4 a.m.',off:'Daylight',say:'We started around 4 in the morning, with lots of other people, because we wanted to see the sunrise.',sky:[[['Tarkeghyang',0],'night'],[['Ama Yangri',-620],'dawn'],[['Ama Yangri',-120],'gold']]},
  photos:[
    {at:['Ama Yangri',-420],img:'nepal-jan2025-phone-12',cap:'Before sunrise',r:.75,near:true},
    {at:['Ama Yangri',-350],img:'amayangri-wide-12',cap:'The first colour over the clouds',r:1.78,near:true},
    {at:['Ama Yangri',-285],img:'nepal-jan2025-phone-08',cap:'The sun comes up over the clouds',r:.75,near:true},
    {at:['Ama Yangri',-225],img:'amayangri-wide-08',cap:'Watching it rise',r:1.78,near:true},
    {at:['Ama Yangri',-170],img:'nepal-jan2025-phone-05',cap:'Morning light',r:.75,near:true},
    {at:['Ama Yangri',-120],img:'amayangri-a080-048',cap:'Clouds filling the valley',r:.75,near:true},
    {at:['Ama Yangri',-78],img:'amayangri-wide-04',cap:'Just below the top',r:1.78},
    {at:['Ama Yangri',-45],img:'amayangri-snap-154',cap:'Hundreds of strings of flags',r:.5625},
    {at:['Ama Yangri',-22],img:'nepal-jan2025-phone-02',cap:'Looking up at the tower',r:.75},
    {at:['Ama Yangri',-8],img:'amayangri-a075-127',cap:'The golden tower and the wind in the flags',r:.5625,v:'hikes/amayangri-a075-105-loop.mp4'}],
  notes:[
    {at:['Tarkeghyang',22],who:'Subash',text:'Stay here in Tarkeghyang, the village below the base camp. There are lots of hotels and they are way better than a tent.'},
    {at:['Tarkeghyang',900],who:'Subash',text:'We rode up here by motorbike. Do not do it in the dark. The road is steep and not paved, and the jungle at night was honestly terrifying.'},
    {at:['Base camp',4],who:'Subash',text:'We stayed one night in a tent here, 1,000 rupees with food. Then pack good warm clothes.'},
    {at:['Base camp',240],who:'Subash',text:'From here it was 1.5 to 2 hours of walking, up to the top.'},
    {at:['Ama Yangri',-200],who:'Subash',text:'We were lucky and got to see the sunrise.'}],
  *build(w,T){const Q=parts(w,T),{K}=Q,{box,cyl,cone,ball,frus,GOLD}=T,{sin,cos,PI}=Math;Q.map();yield;
    const[X,P]=w.spots.stupa,YB=()=>w.land(X,P),clear=w.cfg.clear_;clear.push([X,P,5]);
    // the golden tower, from the photos: a yellow house, and three smaller rooms with roofs on top of it
    w.lot(X,P,420,function*(){const m=w.mini(),e=w.on(w.LEN-6),a=Math.atan2(e.x-X,-(e.p-P)),q=K.local(m,X,YB(),P,a),RED='#8e2f28',YE='#d9b257',RU='#a03a2c',GR='#5d6b4a';
      q(K.STONE,0,-.5,0,6.6,1.5,6.6,'#8d857a');for(let i=0;i<4;i++)q(K.SLAB,0,.18-i*.17,3.3+i*.34,2.4,.2,.36,'#98907f');
      const lvl=(y,s,h,roof,over,k)=>{q(K.PLASTER,0,y+h/2,0,s,h,s,YE);q(K.PAINT,0,y+h-.12,0,s+.12,.24,s+.12,RED);for(let f=0;f<4;f++){const r=f*PI/2,u=(o,d)=>[cos(r)*o+sin(r)*d,-sin(r)*o+cos(r)*d];for(let i=0;i<Math.round(s*3);i++){const[A,B]=u((i+.5)/Math.round(s*3)*s-s/2,s/2+.08);q(box,A,y+h-.12,B,.13,.13,.04,['#2f62b5','#f4c430','#2f8a4a','#f4f1ea'][i%4],{ry:-r})}}
        q(K.PAINT,0,y+h+.04,0,s+over*2,.12,s+over*2,k||RU);q(frus(.62),0,y+h+roof/2+.08,0,s+over*1.9,roof,s+over*1.9,k||RU);for(const u of[-1,1])for(const f of[-1,1]){q(K.GOLD_,u*(s/2+over),y+h+.16,f*(s/2+over),.13,.2,.13,GOLD);q(as_(cone),u*(s/2+over),y+h+.36,f*(s/2+over),.1,.28,.1,GOLD)}},as_=g=>K.as(g,9);
      lvl(.25,3.7,1.75,.22,.62,GR);
      // the door with its painted frame, and the glass on both sides
      q(K.PAINT,0,1.05,1.9,1.15,1.55,.16,RED);q(K.PAINT,0,1.02,1.99,.92,1.35,.04,GOLD);q(box,0,.95,2.02,.66,1.15,.03,'#2a1a14');for(const s of[-1,1]){q(K.GOLD_,s*.72,1.0,2.12,.13,1.55,.13,GOLD);q(box,s*1.35,1,1.88,.62,1.05,.05,'#4a6478');q(K.PAINT,s*1.35,1,1.92,.05,1.05,.03,'#e8e2d2');q(K.PAINT,s*1.35,1.05,1.92,.62,.05,.03,'#e8e2d2')}q(K.PAINT,0,1.92,2.2,1.9,.12,.7,RED);
      for(const s of[-1,1])for(const f of[-1,1]){q(K.as(cyl,9),s*1.72,2.55,f*1.72,.24,.7,.24,GOLD);q(as_(cone),s*1.72,3,f*1.72,.3,.24,.3,GOLD)}
      const rail=(y,s)=>{for(const f of[0,PI/2])for(const e of[-1,1]){for(const h of[.12,.26,.4])q(K.PAINT,f?e*s/2:0,y+h,f?0:e*s/2,f?.05:s,.04,f?s:.05,RED);for(let i=0;i<=6;i++)q(K.PAINT,f?e*s/2:(i/6-.5)*s,y+.22,f?(i/6-.5)*s:e*s/2,.05,.44,.05,RED)}};
      rail(2.35,2.9);lvl(2.3,2.05,1.45,.36,.5);q(K.PAINT,0,3,1.05,.9,1.05,.05,'#2f62b5');q(K.GOLD_,0,2.95,1.1,.5,.75,.05,GOLD);for(const s of[-1,1])q(K.GOLD_,s*.62,3,1.1,.12,1.1,.12,GOLD);rail(4.2,1.75);lvl(4.15,1.45,1.05,.3,.42);for(let f=0;f<4;f++)q(K.PAINT,sin(f*PI/2)*.74,4.7,cos(f*PI/2)*.74,.7,.55,.04,'#2f62b5',{ry:-f*PI/2});rail(5.55,1.3);lvl(5.5,1.02,.8,.26,.36);
      q(as_(cyl),0,6.72,0,.95,.14,.95,GOLD);q(as_(ball),0,7.02,0,.95,.62,.95,GOLD);q(as_(cyl),0,7.36,0,.5,.2,.5,GOLD);for(let i=0;i<5;i++)q(as_(cyl),0,7.5+i*.1,0,.36-i*.06,.09,.36-i*.06,GOLD);q(as_(cone),0,8.15,0,.12,.5,.12,GOLD);
      m.block(X,P,2.2,2.2,YB()+7);return yield*w.wrap(m)});
    // thousands of prayer flags, from the tower down over the whole hill
    for(let k=0;k<4;k++)w.lot(X,P,150,function*(){const m=w.mini(),n=w.T.weak?9:22,y=YB();for(let i=0;i<n;i++){const a=(i+k/4)/n*2*PI+(k%2)*.1,t=w.on(w.LEN-9),b=Math.atan2(t.p-P,t.x-X);let d=a-b;d=Math.atan2(sin(d),cos(d));if(Math.abs(d)<.16)continue;const r0=2.6+k*3.2,r1=r0+7+k*2.6,A=[X+cos(a)*r0,P+sin(a)*r0],B=[X+cos(a+.12)*r1,P+sin(a+.12)*r1];m.string([A[0],Math.max(w.land(...A)+.5,k?0:y+2.2),A[1]],[B[0],w.land(...B)+.35,B[1]],.45,w.T.weak?14:26,.24);if(i%3===0){const C=[X+cos(a+.3)*r1,P+sin(a+.3)*r1];m.string([B[0],w.land(...B)+.7,B[1]],[C[0],w.land(...C)+.7,C[1]],.3,w.T.weak?12:20,.24)}if(i%5===4)yield}return yield*w.wrap(m)});
    for(const[a,r,h]of[[.7,7.5,3.4],[2.2,9,3.2],[3.9,8,3.6],[5.3,9.5,3.1]]){const x=X+cos(a)*r,p=P+sin(a)*r;clear.push([x,p,.6]);w.lot(x,p,150,function*(){const m=w.mini();Q.star(m,x,p,h,w.T.weak?5:9,9,w.T.weak?14:22,.25);m.string([x,w.land(x,p)+h,p],[X+cos(a)*2.4,YB()+2.1,P+sin(a)*2.4],.5,w.T.weak?14:22,.26);return yield*w.wrap(m)})}
    // the tents of the base camp
    const s0=w.S(['Base camp',0]),C=['#e08a1a','#2f62b5','#c93a2e','#3d7a52','#e8b53a','#e08a1a','#2f62b5'];for(let i=0;i<7;i++){const s=s0+5+i*3.1,sd=i%2?1:-1,[x,p]=w.side(s,sd*(3.3+(i%3)*1.4));clear.push([x,p,1.6]);w.lot(x,p,110,function*(){const m=w.mini();Q.tent(m,x,p,-w.along(s)+(sd>0?PI:0)+.2*i,C[i]);return yield*w.wrap(m)})}
    {const[x,p]=w.side(s0+9,-5.4);clear.push([x,p,1.4]);w.lot(x,p,60,function*(){const m=w.mini(),y=w.land(x,p);for(let i=0;i<8;i++)m.add(ball,x+cos(i*.785)*.5,y+.06,p+sin(i*.785)*.5,.24,.18,.24,'#6b6660');for(let i=0;i<4;i++)m.add(cyl,x,y+.16,p,.09,.8,.09,'#4a3524',i*.8,1.35);T.flame?.(m,x,y+.15,p,.5);m.person(x+1.1,p+.3,-1.2,{sit:true,plain:true,coat:'#2f62b5'});m.person(x-.8,p+.9,2.1,{sit:true,plain:true,coat:'#c93a2e',cup:true});return yield*w.wrap(m)})}
    w.things.push({at:()=>w.side(s0+9,-4),r:1.7,h:1.5,label:'Warm your hands',lines:['It is cold up here at night. The fire helps.','The top is another two kilometres.']},{at:()=>{const o=w.on(w.LEN-3);return[o.x,o.p]},r:2,h:1.8,label:'Look at the mountains',act(you){you.yaw=.1;you.tilt=.02;return'The white wall in the north is Langtang and Jugal Himal, right where the map has them.'}});
    for(const z of[['Tarkeghyang',40],['Base camp',-20],['Ama Yangri',-260]]){const s=w.S(z),o=w.on(s);w.lot(o.x,o.p,80,function*(){const m=w.mini();Q.across(m,s);return yield*w.wrap(m)})}}});

// ==================================================================== Sailung, 15 and 16 June 2025
TREK.add('walksailung',{file:'sai',name:'The road to Sailung',line:'By motorbike from the lake at Kharidhunga, then on foot over the hundred hills: 26 km.',ride:'bike',map:'valley',sea:2050,start:10,people:5,dry:[6000,6500],treeline:3300,paved:[[4,5]],
  houses:(q,m,pick,rnd)=>q.s<520||(q.s>3150&&q.s<3700)?'town':rnd()<.18?'shed':rnd()<.75?'mud':'white',
  tone:{grass:'#5d7a35',shrub:'#55693a'},trees:{kinds:m=>m>2900?[.35,.65]:[.5,.5]},end:'The top of Sailung, 3,146 m. A hundred hills, and prayer flags on every one of them.',
  mine:{on:'My weather',off:'Clear sky',say:'We started at 9, in the rain, and it took us 2 hours to Sailung. It was the most beautiful thing.',fog:6,rain:[[['Kharidhunga',0],['Kalapani',0]]]},
  photos:[
    {at:['Kharidhunga',45],img:'sailung-phone-150',cap:'By the lake at Kharidhunga, in the evening',r:.75},
    {at:['Kharidhunga',105],img:'sailung-e3-372',cap:'The last light on the lake',r:1.78},
    {at:['Kharidhunga',420],img:'sailung-phone-125',cap:'On an old motorbike',r:1.33,near:true},
    {at:['Kharidhunga',900],img:'sailung-e3-009',cap:'Three stone towers and prayer flags',r:1.78,near:'From the first day, around Kharidhunga. The exact spot is a guess.'},
    {at:['Kharidhunga',1700],img:'sailung-e3-041',cap:'Stone steps up to a small stupa',r:1.78,near:'From the first day, around Kharidhunga. The exact spot is a guess.'},
    {at:['Mude',2600],img:'sailung-e3-342',cap:'A stream in the forest',r:1.78,near:true},
    {at:['Dhunge',900],img:'sailung-phone-098',cap:'By the pond in the forest',r:.75,near:true},
    {at:['Kalapani',900],img:'sailung-e4-142',cap:'The path between the hills',r:1.78,near:true},
    {at:['Kalapani',1300],img:'sailung-phone-053',cap:'Arms open to the hills',r:.75,near:true},
    {at:['Kalapani',1700],img:'sailung-phone-102',cap:'Clouds coming over the forest',r:.75,near:true},
    {at:['Sailung top',-560],img:'sailung-phone-076',cap:'On the green hills',r:1.33,near:true},
    {at:['Sailung top',-330],img:'sailung-phone-038',cap:'A break in the grass',r:.75,near:true},
    {at:['Sailung top',-90],img:'sailung-e4-187',cap:'A white stupa in the fog',r:1.78},
    {at:['Sailung top',-45],img:'sailung-phone-008',cap:'Under the prayer flags',r:.75},
    {at:['Sailung top',-14],img:'sailung-phone-010',cap:'Sitting by the old stones',r:.75,v:'hikes/sailung-film-2.mp4'}],
  notes:[
    {at:['Kharidhunga',12],who:'Subash',text:'There is a beautiful small lake, and the hotel was good too. We left our bags here and slept in the hotel.'},
    {at:['Kharidhunga',650],who:'Subash',text:'We started at 9, in the rain. Take a proper raincoat and proper shoes if you go in the rainy season.'},
    {at:['Kalapani',30],who:'Subash',text:'We also saw the Mini Great Wall.'},
    {at:['Sailung village',10],who:'Subash',text:'It took us 2 hours by motorbike from Kharidhunga.'},
    {at:['Kalapani',1100],who:'Subash',text:'It was so, so beautiful, with the hills and the fog.'},
    {at:['Sailung top',-30],who:'Subash',text:'We ate daal bhat at Sailung and started back at 4. I was in Kathmandu at 9.'}],
  *build(w,T){const Q=parts(w,T),{K}=Q,{box,cyl,cone,ball,frus,GOLD}=T,{sin,cos,PI,hypot,atan2,round}=Math,clear=w.cfg.clear_;yield;
    // the lake with its yellow railing, the temple and the red roofs
    const L=w.trek.lakes[0],cx=L.reduce((a,q)=>a+q[0],0)/L.length,cp=L.reduce((a,q)=>a+q[1],0)/L.length,ring=[];for(let i=0;i<L.length;i++){const a=L[i],b=L[(i+1)%L.length],l=hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,round(l/1.6));for(let k=0;k<n;k++){const x=a[0]+(b[0]-a[0])*k/n,p=a[1]+(b[1]-a[1])*k/n,d=hypot(x-cx,p-cp)||1;ring.push([x+(x-cx)/d*1.3,p+(p-cp)/d*1.3])}}
    clear.push([cx,cp,Math.max(...L.map(q=>hypot(q[0]-cx,q[1]-cp)))+1.5]);
    w.lot(cx,cp,150,function*(){const m=w.mini();for(let i=0;i<ring.length;i++){const a=ring[i],b=ring[(i+1)%ring.length],ya=w.land(...a),yb=w.land(...b),l=hypot(b[0]-a[0],b[1]-a[1]);if(l>4)continue;m.add(K.PIPE,a[0],ya+.32,a[1],.06,.68,.06,'#e0b21e');for(const h of[.3,.62])m.add(box,(a[0]+b[0])/2,(ya+yb)/2+h,(a[1]+b[1])/2,hypot(l,yb-ya),.045,.045,'#e0b21e',atan2(b[1]-a[1],b[0]-a[0]),0,atan2(yb-ya,l));m.round(a[0],a[1],.12,ya+.8);if(i%30===29)yield}return yield*w.wrap(m)});
    {const[x,p]=w.spots.mandir,o=w.whole(x,p),e=w.on(o.s),ry=atan2(e.x-x,-(e.p-p));clear.push([x,p,3]);w.lot(x,p,150,function*(){const m=w.mini(),y=w.land(x,p),q=K.local(m,x,y,p,ry);q(K.SLAB,0,-.1,0,3.6,.7,3.6,'#a49d92');q(K.PLASTER,0,1.05,0,2,1.6,2,'#d9702e');q(K.WOOD,0,.95,1.02,.75,1.35,.06,'#5a2a1a');q(frus(.42),0,2.2,0,3.3,.8,3.3,'#b3342a');q(K.PLASTER,0,2.75,0,1.25,.6,1.25,'#d9702e');q(frus(.12),0,3.4,0,2.1,.85,2.1,'#b3342a');q(K.as(ball,9),0,3.95,0,.26,.3,.26,GOLD);q(K.as(cone,9),0,4.3,0,.1,.55,.1,GOLD);m.block(x,p,1.4,1.4,y+4);return yield*w.wrap(m)})}
    for(const f of[.12,.42,.71]){const[x0,p0]=ring[Math.floor(f*ring.length)],d=hypot(x0-cx,p0-cp),x=x0+(x0-cx)/d*2.6,p=p0+(p0-cp)/d*2.6;clear.push([x,p,2]);const t=w.onTrail(x,p);if(t&&t.d<3.4)continue;w.lot(x,p,120,function*(){const m=w.mini();Q.shelter(m,x,p,atan2(cx-x,-(cp-p)),'#b3342a');return yield*w.wrap(m)})}
    yield;// three stone towers and a stepped mound, as on the photos of the first day
    {const s=w.S(['Kharidhunga',915]),[x,p]=w.side(s,-6.5),a=w.along(s);for(let i=-1;i<2;i++){const X=x+sin(a)*i*3.4,P=p+cos(a)*i*3.4;clear.push([X,P,2]);w.lot(X,P,110,function*(){const m=w.mini();Q.old(m,X,P,.95+.12*i,true);return yield*w.wrap(m)})}w.lot(x,p,110,function*(){const m=w.mini(),A=[x+sin(a)*7,p+cos(a)*7],B=[x-sin(a)*7,p-cos(a)*7];for(const e of[A,B])m.add(cyl,e[0],w.land(...e)+1.9,e[1],.1,3.8,.1,'#6d5a48');m.string([A[0],w.land(...A)+3.7,A[1]],[B[0],w.land(...B)+3.7,B[1]],.6,26,.28);return yield*w.wrap(m)})}
    {const s=w.S(['Kharidhunga',1715]),[x,p]=w.side(s,-9);clear.push([x,p,7]);w.lot(x,p,140,function*(){const m=w.mini(),q=Q.at(m,x,p,-w.along(s)+PI/2);for(let i=0;i<9;i++)q(K.STONE,0,-.6+i*.32,0,10-i*.95,.34,7-i*.62,['#7b746a','#8d857a','#6f695f'][i%3]);m.round(x,p,4.2,w.land(x,p)+2);yield;const n=w.mini();n.floor=()=>w.land(x,p)+2.2;const y=w.land;Q.at;const g=K.local(m,x,w.land(x,p)+2.1,p,0);g(K.PLASTER,0,.25,0,1.3,.5,1.3,'#e9e4d8');g(K.as(ball,6),0,.85,0,1,.85,1,'#e9e4d8');g(K.as(cone,9),0,1.65,0,.3,.9,.3,GOLD);return yield*w.wrap(m)})}
    yield;// the Mini Great Wall: a wall with teeth on both sides of the path, and a small tower. How it looks is a guess
    {const a=w.S(['Kalapani',70]),b=w.S(['Kalapani',570]);for(let s=a;s<b;s+=17){const o=w.on(s+8);w.lot(o.x,o.p,150,function*(){const m=w.mini();for(const sd of[-1,1])for(let z=s;z<Math.min(b,s+17);z+=1.7){const[x,p]=w.side(z+.85,sd*1.75),r=-w.along(z+.85,1.5)+PI/2,q=K.local(m,x,w.land(x,p),p,r);q(K.SLAB,0,.28,0,1.78,1.15,.42,'#a09784');for(const u of[-.55,.35])q(K.SLAB,u,1.02,0,.5,.36,.42,'#978e7c');m.round(x,p,.42,w.land(x,p)+1.2)}return yield*w.wrap(m)})}
      for(const z of[a-1.5,b+1]){const o=w.on(z);w.lot(o.x,o.p,190,function*(){const m=w.mini(),q=K.local(m,o.x,w.land(o.x,o.p),o.p,-w.along(z));for(const s of[-1,1])q(K.SLAB,s*1.9,1.3,0,1.3,2.9,2.2,'#a09784');q(K.SLAB,0,2.55,0,5.1,.7,2.2,'#a09784');for(let i=0;i<7;i++)for(const f of[-1,1])q(K.SLAB,(i-3)*.75,3.05,f*.95,.42,.36,.3,'#978e7c');for(const s of[-1,1])m.round(...q.to(s*1.9,0),.85,q.y+2.4);return yield*w.wrap(m)})}
      const e=w.on((a+b)/2);w.things.push({at:[e.x,e.p],r:2.2,h:1.8,label:'Look at the Mini Great Wall',lines:['A wall like the big one in China, on a green ridge in Nepal. The plan was 950 metres, from Kalapani to Dafedhunga.','When it was in the news in June 2025, 500 metres of it were standing.']});
      const k=w.on(w.S(['Kalapani',20]));w.things.push({at:[k.x,k.p],r:2.4,h:1.6,label:'Leave the motorbike here',when:()=>!!w.riding_?.(),act(you){you.wheels=null;you.sp=0;return'From here it is better on foot.'}})}
    yield;// the top: old round stones, one white stupa, and flags everywhere
    const E=w.on(w.LEN-1),R=(a,r)=>[E.x+cos(a)*r,E.p+sin(a)*r],back=atan2(-cos(w.along(w.LEN-6)),-sin(w.along(w.LEN-6)));
    const S=[[back+2.2,6,1.25],[back+3.5,7.5,1.05],[back+4.6,6.5,.9]];for(const[a,r,s]of S){const[x,p]=R(a,r);clear.push([x,p,2.4]);w.lot(x,p,170,function*(){const m=w.mini();Q.old(m,x,p,s);return yield*w.wrap(m)})}
    const[sx,sp]=R(back+1.15,8.5);clear.push([sx,sp,2.6]);w.lot(sx,sp,200,function*(){const m=w.mini();Q.white(m,sx,sp,1.15,back);return yield*w.wrap(m)});
    for(const[a,r]of[[back+.7,5],[back+2.9,4.6],[back+4.1,9.5],[back+5.4,6]]){const[x,p]=R(a,r);clear.push([x,p,.5]);w.lot(x,p,140,function*(){const m=w.mini();Q.star(m,x,p,3.3,w.T.weak?4:7,8,w.T.weak?13:20,.3);return yield*w.wrap(m)})}
    for(const z of[['Dhunge',10],['Kalapani',640],['Sailung top',-240],['Sailung top',-150]]){const s=w.S(z),o=w.on(s);w.lot(o.x,o.p,90,function*(){const m=w.mini();Q.across(m,s,2.6,2.6);return yield*w.wrap(m)})}}});
}
