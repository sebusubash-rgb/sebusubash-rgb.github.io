// © 2026 Subash Hamal. All rights reserved, see LICENSE.txt
// The three places you reach by riding there: the Herzogstand (cable car), Mittenwald (train) and the road into Sauraha (jeep).
// The engine is trek.js, the maps are trek-her.js, trek-mit.js and trek-sau.js. How you ride is in rides.js. Everything here is what stands still:
// stations, pylons, ropes, rails, houses, the church, the waterfall and the cross. What is guessed is said in index.html.
{
const{sin,cos,abs,PI,max,min,hypot,atan2,round,floor,sqrt}=Math,mix=(a,b,t)=>a+(b-a)*t;
const GREET=['Say Grüß Gott',['Grüß Gott!','Servus! Schöner Tag heute.','Griaß di. It is not far any more.','Hallo! Take enough water with you.']];
// spruce in the shade, beech and maple in the valley
const WOODS=m=>m>1450?[.94,.06]:m>1100?[.8,.2]:[.68,.32];
// a house of the Alps: white below, wood above, a wide flat roof and flowers on the balcony. Place, size and direction are from the map, the look is not
const alpine=(m,q,v,w)=>{
  const K=w.kit,[x,p,L0,B0,A,fl,name,kind]=q,shed=/shed|garage|service|farm_aux|barn|construction|carport|toilets/.test(kind||'')||L0*B0<7,open=kind==='roof'||kind==='shelter'||kind==='carport';let l=max(1.3,L0),b=max(1.1,B0),a=A;
  if(q.f_===undefined){const t=w.whole(x,p),o=w.on(t.s),d=t.d<60?[o.x-x,o.p-p]:[w.raw(x-4,p)-w.raw(x+4,p),w.raw(x,p-4)-w.raw(x,p+4)];if(d[0]*sin(a)-d[1]*cos(a)<0)a+=PI;q.f_=a;q.nr=t.d;q.s=t.s}a=q.f_;
  w.dice(round(x*7+p*13));const rr=w.rr,pick=w.pick,rnd=w.rnd,near=v===2;let lo=1e9,hi=-1e9;for(const[u,f]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5],[0,0]]){const y=w.land(x+cos(a)*u*l+sin(a)*f*b,p+sin(a)*u*l-cos(a)*f*b);lo=min(lo,y);hi=max(hi,y)}
  const y=mix(lo,hi,.7)+.05,e=K.local(m,x,y,p,a),ROOF=pick(['#7a4233','#8a4c38','#6d4034','#5c4a42']),WOOD=pick(['#6b4629','#5a3a22','#7a5230']),floors=shed?1:kind==='train_station'?2:min(4,fl||(l*b>90?3:l*b>26?pick([2,2,3]):2)),FH=1.55,H=open?1.7:floors*FH*(shed?.9:1);
  // the roof: low, and wide over the walls
  const roof=(L,B,y0,over)=>{const half=B/2+over,rise=half*.42,len=hypot(half,rise),an=atan2(rise,half);for(const s of[-1,1])e(K.TILE,0,y0+rise/2,s*half/2,L+over*2,.1,len+.06,ROOF,{rx:s*an});e(K.TILE,0,y0+rise+.04,0,L+over*2,.1,.22,ROOF);return rise};
  if(open){for(const s of[-1,1])for(const f of[-1,1])e(K.POLE,s*(l/2-.15),H/2,f*(b/2-.12),.12,H,.12,'#5b6166');const r=max(.12,min(.5,b*.12));for(const s of[-1,1])e(K.TIN,0,H+r/2,s*b/4,l,.06,b/2+.05,'#7d8488',{rx:s*atan2(r,b/2)});q.hit=null;return true}
  e(K.STONE,0,-(y-lo+.4)/2+.03,0,l+.1,y-lo+.4,b+.1,'#8f8a80');
  const wood=shed||rnd()<.62,white=pick(['#f1ece0','#efe6d2','#f3efe8','#ecdcc0','#f2e3cf']),Hw=shed?0:wood&&floors>1?(floors-1)*FH:H;
  if(Hw)e(K.PLASTER,0,Hw/2,0,l,Hw,b,white);if(Hw<H)e(K.WOOD,0,(Hw+H)/2,0,l+.04,H-Hw,b+.04,WOOD);
  const over=shed?.3:min(.95,.35+b*.07),rise=roof(l,b,H,over),half=b/2+over;for(const s of[-1,1])e(K.as(K.tri,wood?2:6),s*(l/2-.1),H,0,b,rise*(b/2)/half,.2,wood?WOOD:white,{ry:PI/2});
  if(shed){e(K.WOOD,0,.6,b/2+.04,min(1.3,l*.6),1.15,.05,'#4a3320')}
  else{const n=max(1,min(9,floor(l/1.55))),z=max(1,min(7,floor(b/1.6))),SH=pick(['#3f5b3a','#6b3b26','#35506b','#5d4630']),door=floor(n/2),paint=rnd()<.34;
    const side=(k,c,d,off,first)=>{for(let i=0;i<floors;i++)for(let j=0;j<c;j++){const u=(j-(c-1)/2)*d/c,yy=i*FH+FH*.55,g=(G,U,V,F,A_,B_,C_,kk,o={})=>k===0?e(G,U,V,off+F,A_,B_,C_,kk,o):k===1?e(G,-U,V,-off-F,A_,B_,C_,kk,o):k===2?e(G,off+F,V,U,C_,B_,A_,kk,o):e(G,-off-F,V,U,C_,B_,A_,kk,o);
        if(first&&!i&&j===door){g(K.WOOD,u,.68,.03,.74,1.32,.07,'#54361f');g(K.PAINT,u,1.42,.03,1,.12,.1,'#d9cfba');continue}
        const lit=rnd()<.3;g(K.PAINT,u,yy,.02,.68,.86,.05,'#fbf8f0');g(K.kitbox,u,yy,.045,.54,.72,.04,lit?'#ffdf9a':'#33424c',{lit});if(near||k<1){for(const s of[-1,1])g(K.WOOD,u+s*.49,yy,.03,.27,.84,.05,SH);if(near)g(K.PAINT,u,yy,.07,.04,.72,.02,'#fbf8f0')}
        if(near&&paint&&i*FH<Hw-.2&&k<1){g(K.PAINT,u,yy+.56,.02,.86,.13,.03,'#c08a3e');g(K.PAINT,u,yy+.68,.02,.5,.11,.03,'#a8543a')}
        if(near&&i&&(j+i)%2===0&&i*FH<Hw){g(K.WOOD,u,yy-.52,.12,.72,.12,.16,'#6b4629');g(K.as(K.kitbox,12),u,yy-.4,.13,.7,.16,.18,pick(['#c8324a','#d8415a','#e06a8a']))}}};
    side(0,n,l,b/2,true);if(near||q.nr<70)side(1,n,l,b/2);side(2,z,b,l/2);if(near)side(3,z,b,l/2);
    // the balcony, all along the front, below the wood
    if(floors>1&&l>3){const yb=(floors-1)*FH+.02,d=min(over-.12,.62);if(d>.25){e(K.WOOD,0,yb,b/2+d/2,l+.1,.09,d,WOOD);e(K.WOOD,0,yb+.62,b/2+d,l+.1,.08,.09,WOOD);e(K.WOOD,0,yb+.3,b/2+d,l+.1,.42,.04,WOOD);if(q.nr<90)for(let i=0;i<round(l/.75);i++)e(K.as(K.kitbox,12),(i+.5)*.75-l/2+.0,yb+.68,b/2+d+.03,.62,.2,.22,i%3?'#d23a55':'#e88aa2')}}
    if(rnd()<.8)e(K.PLASTER,l*.22,H+rise*.95,-b*.12,.42,.9,.42,'#d9d2c4')}
  if(name&&q.nr<45&&near&&!/church/.test(kind||''))K.board(m,e,0,min(H-.2,FH*.99),b/2+.08,min(l*.7,4),.42,name,'#f3ead2','#3a2a1c');
  // the walls stop you, only not where the map lets the way touch the house
  let ok=true;if(q.nr<34){const C=cos(a),S=sin(a);for(let s=q.s-40-l*2;s<q.s+40+l*2;s+=.5){const o=w.on(s),dx=o.x-x,dp=o.p-p;if(abs(dx*C+dp*S)<l/2+.8&&abs(dx*S-dp*C)<b/2+.8)ok=false}}
  q.hit=ok?[cos(a),sin(a),l/2+.24,b/2+.24,y+H+1]:null;return true};
const prep=(w,T)=>{w.kit.kitbox=T.box};

// ==================================================================== Herzogstand, with the cable car
const HER={file:'her',name:'Herzogstand',line:'The cable car up, then along the slope to the summit cross.',start:15,map:'alps',board:'#e9b920',hello:GREET,people:7,treeline:1690,bushline:1760,
  line:{free:5.2},trees:{kinds:WOODS},tone:{grass:'#5f7d38',shrub:'#3f5a30',forest:'#2f4124',rock:'#9a948a'},bush:(m,e,f)=>m>1450?[f*.62,f*.86,f*.55]:[f*1.02,f,f*.75],
  end:'The Herzogstand, 1,731 m. One lake on each side, and the ridge goes on to the Heimgarten.',
  pads:[{x:161.5,p:164.5,r:7.5,soft:5},{x:147.6,p:-516,r:10,soft:8}],
  skip:q=>hypot(q[0]-147.4,q[1]+515.3)<2||q[7]==='transportation'||hypot(q[0]+187.97,q[1]-600.3)<9,
  photos:[
    {at:['Cable car',330],img:'herzogstand-2299-11',cap:'The Walchensee behind the hills',r:1.78,near:true},
    {at:['Herzogstandhaus',520],img:'herzogstand-2282-07',cap:'Paths over the green hills',r:1.78,near:true},
    {at:['Herzogstandhaus',900],img:'herzogstand-2285-59',cap:'Where the mountains stop',r:1.78,near:true,v:'hikes/herzogstand-2285-loop.mp4'},
    {at:['Herzogstand',-150],img:'herzogstand-2290-60',cap:'Straight down to the flat land',r:1.78,near:true},
    {at:['Herzogstand',-75],img:'herzogstand-2298-13',cap:'The Kochelsee from the ridge',r:1.78,near:true,v:'hikes/herzogstand-2298-loop.mp4'},
    {at:['Herzogstand',-16],img:'herzogstand-2299-57',cap:'The cross',r:1.78,near:true}],
  notes:[
    {at:['Cable car',40],text:'The cable car climbs almost 800 metres in about four minutes. It opened in 1994 in this form, with two cabins.'},
    {at:['Herzogstandhaus',-30],text:'The Herzogstandhaus. King Ludwig II of Bavaria had a house up here too, the Königshaus next to it.'},
    {at:['Herzogstandhaus',700],text:'Dwarf pine now. It keeps growing where the trees give up.'}],
  house(m,q,v){return alpine(m,q,v,HER.w)},
  *build(w,T){HER.w=w;prep(w,T);const K=w.kit,{box,cyl,ball,mat4,V,lin}=T,L=w.line,clear=w.cfg.clear_,[tx,tp]=w.spots.tal,[bx,bp]=w.spots.berg;
    // ---------- the rope. It hangs from station to pylon to pylon to station
    const S0=2.5,S3=L.len-4.4,near_=(x,p)=>{let b=[1e9,0];for(let s=0;s<L.len;s+=2){const q=L.on(s),d=hypot(q.x-x,q.p-p);if(d<b[0])b=[d,s]}return b[1]},pys=w.trek.lines.slice(1,3).map(([x,p],i)=>({x,p,s:near_(x,p),h:[16.5,14.1][i]})),HANG=3.55,yT=w.land(tx,tp)+1.1,yB=w.land(bx,bp)+.3;
    const sup=[[S0-4,yT+HANG+.02],...pys.map(q=>[q.s,w.land(q.x,q.p)+q.h]),[S3+5,yB+HANG+.5]];w.cable={S0,S3,HANG,yT,yB,pys,gauge:2.3};
    const rope=w.rope=s=>{let i=0;while(i<sup.length-2&&s>sup[i+1][0])i++;const a=sup[i],b=sup[i+1],t=(s-a[0])/(b[0]-a[0]);return mix(a[1],b[1],t)-4*(b[0]-a[0])*.02*t*(1-t)*(i===1?1:.45)};
    const cr=s=>{const q=L.on(s),o=[cos(q.a),-sin(q.a)];return[q.x,q.p,o[0],o[1],q.a]};w.across=(s,o)=>{const[x,p,a,b]=cr(s);return[x+a*o,p+b*o]};
    {const pos=[];for(const o of[-2.52,-2.08,2.08,2.52,-2.3,2.3])for(let s=sup[0][0];s<sup[3][0]-.1;s+=6){for(const z of[s,min(sup[3][0],s+6)]){const[x,p]=w.across(max(0,min(L.len,z)),o);pos.push(x,rope(z)-(abs(abs(o)-2.3)<.01?.5:0),-(p+(z<0?z:0)))}}
      const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));const l=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x20262a,transparent:true,opacity:.78}));l.frustumCulled=false;w.scene.add(l)}
    // ---------- two pylons of steel
    for(const q of pys){clear.push([q.x,q.p,4]);w.lot(q.x,q.p,900,function*(){const m=w.mini(),y=w.land(q.x,q.p),e=K.local(m,q.x,y,q.p,-L.on(q.s).a),h=q.h,G='#8e979b',n=round(h/1.9),r=t=>mix(1.5,.62,t);for(const s of[-1,1])for(const f of[-1,1]){e(K.STONE,s*1.5,-.4,f*1.5,.9,1.3,.9,'#9a958b');for(let i=0;i<n;i++){const a=r(i/n),b=r((i+1)/n),H=h/n;e(K.PIPE,s*(a+b)/2,(i+.5)*H,f*(a+b)/2,.17,H*1.03,.17,G,{rx:-f*atan2(b-a,H)*-1,rz:s*atan2(b-a,H)*-1})}}
        for(let i=0;i<n;i++){const a=r(i/n),b=r((i+1)/n),H=h/n,d=hypot(a+b,H),k=(i%2?1:-1)*atan2(a+b,H);for(const s of[-1,1]){e(K.PIPE,0,(i+.5)*H,s*(a+b)/2,.07,d,.07,G,{rz:k});e(K.PIPE,s*(a+b)/2,(i+.5)*H,0,.07,d,.07,G,{rx:k});e(K.PIPE,0,i*H,s*a,.07,a*2,.07,G,{rz:PI/2})}if(i%4===3)yield}
        e(K.PAINT,0,h-.45,0,6.4,.4,.6,G);for(const s of[-2.3,2.3]){e(K.PAINT,s,h-.18,0,.75,.2,2.8,'#6f787c');for(const o of[-.22,.22])for(let i=0;i<7;i++)e(K.as(cyl,14),s+o,h-.05,(i-3)*.4,.12,.09,.12,'#d9b32c',{rz:PI/2});for(const o of[-.8,.8]){e(K.PIPE,s+o,h+.1,0,.05,1,.05,G)}e(K.PAINT,s,h-.6,0,1.8,.05,2.6,'#5e676b')}
        e(K.PIPE,1.7,h/2,0,.05,h,.05,'#c9c4b8');m.round(q.x,q.p,1.9,y+h);return yield*w.wrap(m)})}
    yield;// ---------- the valley station: a hall, open on the side of the mountain. The real one is being built new, so this look is made up
    clear.push([tx-.8,tp-4,11]);w.lot(tx,tp,700,function*(v){const m=w.mini(),y=yT,e=K.local(m,tx,y,tp,PI-L.on(0).a),W_=5.2,A=-3.2,B=12.6,WD='#8a5f38',D=B-A,M=(A+B)/2;
        e(K.STONE,0,-1.05,M+.6,W_*2+1.2,2,D+2.4,'#a8a49a');e(K.SLAB,0,-.02,M,W_*2,.08,D,'#b9b5ab');for(const s of[-1,1]){e(K.WOOD,s*W_,3,M,.25,6,D,WD);for(let i=0;i<6;i++){e(K.WOOD,s*(W_+.16),3,A+(i+.5)*D/6,.12,6,.24,'#6b4527');e(T.box,s*(W_+.14),3.9,A+(i+.5)*D/6+D/12,.08,1.3,D/6-.6,'#3d5564',{lit:false})}}
        e(K.WOOD,0,3,B,W_*2,6,.25,WD);e(K.PAINT,0,1.15,B+.16,2.4,2.1,.08,'#2c4a4c');for(const s of[-1,1])for(const k of[1])e(K.SLAB,s*0,.35,A+.4,.9,.7,7.4,'#b9b5ab');for(const s of[-1,1])e(K.PAINT,s*4.35,.5,A+.05,.9,1,.08,'#e9b920');
        const rise=1.5,half=W_+1.1,an=atan2(rise,half);for(const s of[-1,1])e(K.TIN,s*half/2,6+rise/2,M,hypot(half,rise)+.05,.14,D+2,'#6f777b',{rz:-s*an});e(K.as(K.tri,2),0,6,B-.05,W_*2,rise*W_/half,.2,WD);
        e(K.PAINT,0,5.75,A-.16,W_*2+.3,.34,.1,'#e9b920');K.board(m,e,0,4.9,B+.1,6.4,.9,'Herzogstandbahn','#e9b920','#1d2420');for(const s of[-1,1])for(const o of[-.22,.22])e(K.PIPE,s*2.3+o,HANG+.02,A+3.5,.08,7,.08,'#3a4145',{rx:PI/2});e(K.PAINT,0,5.2,A+1,W_*2,.3,.3,'#6f787c');
        for(let i=0;i<4;i++)m.person(...e.to([-4.3,4.4,-4.1,3.9][i],A+[1.6,3,5,6.5][i]),i*1.7,{plain:true,hair:true,coat:['#2f62b5','#c93a2e','#3d7a52','#e08a1a'][i],pack:i%2===0,up:yT-w.floor(...e.to(0,0))});
        m.block(tx,tp-6,5.6,8,y+7);return yield*w.wrap(m)});
    // ---------- the station on top: open to the south, where the cabin comes in, and to the west, where the path starts
    clear.push([bx,bp,7]);w.lot(bx,bp,900,function*(v){const m=w.mini(),y=yB,e=K.local(m,bx,y,bp,PI-L.on(L.len).a),A=-6.4,B=5.6,W_=4.4,D=B-A,M=(A+B)/2,WD='#7d5431';
        e(K.STONE,0,-3.2,M+2.2,W_*2+.3,6,D-4.4,'#9d978b');e(K.SLAB,0,-.06,M+2.1,W_*2,.1,D-4.2,'#b9b5ab');e(K.SLAB,0,-.12,A+2.2,2.5,.22,4.4,'#b9b5ab');for(const s of[-1,1])e(K.STONE,s*W_,-3.1,A+.3,.7,6.4,.7,'#9d978b');e(K.WOOD,0,2.8,B,W_*2,5.6,.24,WD);
        // seen from the valley the hill is on the left, so -u is west here
        for(const s of[-1,1])for(let i=0;i<4;i++)e(K.WOOD,s*W_,2.8,A+.3+i*(D-.5)/3,.32,5.6,.32,'#5f3f25');const E_=e.to(1,0)[0]>bx?1:-1;e(K.WOOD,E_*W_,2.8,M+1,.2,5.6,D-3,WD);for(let i=0;i<3;i++)e(T.box,E_*(W_-.04),3.1,A+4+i*3,.3,1.5,1.9,'#46606e');e(K.PAINT,-E_*W_,4.7,M,.14,1.2,D-.4,WD);
        const rise=1.35,half=W_+1.2,an=atan2(rise,half);for(const s of[-1,1])e(K.TIN,s*half/2,5.6+rise/2,M,hypot(half,rise)+.05,.14,D+1.6,'#6f777b',{rz:-s*an});e(K.as(K.tri,2),0,5.6,B-.05,W_*2,rise*W_/half,.2,WD);
        for(const s of[-1,1])for(const o of[-.22,.22])e(K.PIPE,s*2.3+o,HANG+.3,A+4,.08,8,.08,'#3a4145',{rx:PI/2});e(K.PAINT,0,5,A+.4,W_*2,.3,.3,'#6f787c');e(K.PAINT,0,5.2,A-.15,W_*2+.2,.6,.12,'#e9b920');e(K.as(cyl,14),0,4.55,B-1.6,2.6,.24,2.6,'#8e979b');
        e(K.PAINT,0,.5,A+3.2,.1,1,5,'#e9b920');m.block(...e.to(0,B),W_,.4,y+6);m.block(...e.to(E_*W_,M+1),.4,D/2-1.4,y+6);return yield*w.wrap(m)});
    yield;// ---------- the summit: a tall plain cross of wood on stones
    const[px,pp]=w.spots.peak,E=w.on(w.LEN-1),a=atan2(px-E.x,pp-E.p),X=E.x+sin(a||0)*3.4,P=E.p+cos(a||0)*3.4;clear.push([X,P,2.4]);w.lot(X,P,500,function*(){const m=w.mini(),e=K.local(m,X,w.land(X,P),P,.9);w.dice(5);for(let i=0;i<22;i++){const r=w.rr(.2,1.5),b=w.rr(0,6.3),s=w.rr(.35,.8)*(1.5-r*.5);e(K.as(ball,3),cos(b)*r,.1+(1.5-r)*.3,sin(b)*r,s,s*.75,s,w.pick(['#a39c90','#8f887c','#b0a99c']))}
        e(K.WOOD,0,2.6,0,.27,5.2,.24,'#6d5138');e(K.WOOD,0,4.25,0,1.9,.25,.2,'#6d5138');for(const s of[-1,1])e(K.PIPE,s*.75,1.9,0,.03,4.1,.03,'#5b6063',{rz:s*.35});m.round(X,P,1.1,w.land(X,P)+5);return yield*w.wrap(m)});
    for(const[z,o]of[[-22,2.4],[-60,-2.2]]){const s=w.LEN+z,[x,p]=w.side(s,o);clear.push([x,p,1.3]);w.lot(x,p,80,function*(){const m=w.mini(),e=K.local(m,x,w.land(x,p),p,-w.along(s)+(o>0?-PI/2:PI/2));e(K.WOOD,0,.42,0,1.7,.08,.45,'#7a5a3c');e(K.WOOD,0,.75,-.24,1.7,.3,.06,'#7a5a3c');for(const q of[-.65,.65])e(K.STONE,q,.18,0,.18,.42,.36,'#8f8a80');m.round(x,p,.6,e.y+1);return yield*w.wrap(m)})}
    w.things.push({at:()=>{const o=w.on(w.LEN-3);return[o.x,o.p]},r:2,h:1.8,label:'Look over the edge',act(you){you.yaw=.35;you.tilt=-.12;return'The Kochelsee lies far down in the north, and behind it the flat land. Turn around for the Walchensee and the high Alps.'}},
      {at:()=>w.across(L.len-7.5,-4.8),r:2.6,h:1.8,label:'Ride the cable car again',act(){window.RIDES?.go?.('cable')??(location.hash='#ride-cable')}});
  }};
TREK.add('walkherzogstand',HER);

// ==================================================================== Mittenwald to the Lautersee, with the train
const MIT={file:'mit',name:'Mittenwald and the Lautersee',line:'By train into the town, past the painted church and the waterfall, to the lake.',start:46,map:'alps',board:'#e9b920',hello:GREET,people:8,treeline:1750,
  line:{flat:true,free:2.7,trees:3.2},trees:{kinds:WOODS},tone:{grass:'#668a3a',shrub:'#4f6d33',forest:'#33472a',rock:'#a09a90',town:'#8c8a83'},paved:[[0,2]],bush:(m,e,f)=>[f*1.02,f*1.05,f*.72],
  // the map's path stops a little before the shore: the last steps go down to the water
  finish(D){let x=0,p=0;for(let i=0;i<D.trail.length;i+=3){x+=D.trail[i]/10;p+=D.trail[i+1]/10}let b=[1e9];for(const q of D.lakes[0]){const d=hypot(q[0]-x,q[1]-p);if(d<b[0])b=[d,q]}const[d,q]=b;if(!D.shore){D.shore=1;const y0=D.up[D.up.length-1],y1=D.N.flat(...q)*17+3,n=max(1,round((d-2)/8));for(let i=1;i<=n;i++)D.up.push(mix(y0,y1,i/n))}return[...q,2.2]},
  end:'The Lautersee, 1,013 m. Green at the edge and blue in the middle.',
  skip:q=>q[6]==='St. Peter & Paul'||hypot(q[0]-295.4,q[1]+619.1)<2||hypot(q[0]-281.6,q[1]+629.3)<2,
  photos:[
    {at:['Church',-6],img:'mittenwald-2203-23',cap:'The painted church tower',r:1.78},
    {at:['Waterfall',-10],img:'mittenwald-2208-30',cap:'The waterfall in the Laintal',r:1.78,near:true},
    {at:['Lautersee',-330],img:'mittenwald-2245-34',cap:'The Karwendel over the meadow',r:1.78,near:true,v:'hikes/mittenwald-2245-loop.mp4'},
    {at:['Lautersee',-70],img:'mittenwald-2221-20',cap:'The boathouse on the Lautersee',r:1.78,near:true},
    {at:['Lautersee',-14],img:'mittenwald-2226-13',cap:'The Lautersee between the branches',r:1.78,near:true}],
  notes:[
    {at:['Station',60],text:'Mittenwald, 915 metres. The railway came in 1912.'},
    {at:['Church',10],text:'The church of St. Peter and Paul. The violin maker Matthias Klotz has his monument in front of it.'},
    {at:['Laintal',20],text:'Now the path follows the stream up the Laintal.'}],
  house(m,q,v){return alpine(m,q,v,MIT.w)},
  *build(w,T){MIT.w=w;prep(w,T);const K=w.kit,{box,cyl,cone,ball,frus}=T,L=w.line,clear=w.cfg.clear_,D=w.trek;
    const st=w.on(0);let stop=0,b=1e9;for(let s=L.len*.6;s<L.len;s+=1){const q=L.on(s),d=hypot(q.x-509.7,q.p+743.5);if(d<b){b=d;stop=s}}
    // where roads cross the rails. On the bridges they do not
    const X=[];for(const o of D.ways){if(o[0]<3)continue;let x=0,p=0,u=null;for(let i=1;i<o.length;i+=2){x+=o[i];p+=o[i+1];const e=[x/10,p/10];if(u&&hypot(e[0]-u[0],e[1]-u[1])<400){const n=max(1,floor(hypot(e[0]-u[0],e[1]-u[1])/3));for(const g of L.segs){const[ax,ap,bx,bp,,,sa,sb]=g,rx=bx-ax,rp=bp-ap,sx=e[0]-u[0],sp=e[1]-u[1],det=rx*sp-rp*sx;if(!det)continue;const t=((u[0]-ax)*sp-(u[1]-ap)*sx)/det,v=((u[0]-ax)*rp-(u[1]-ap)*rx)/det;if(t>=0&&t<=1&&v>=0&&v<=1)X.push({s:mix(sa,sb,t),a:atan2(sx,sp),w:o[0]===4?2.6:1.9})}}u=e}}
    X.sort((a,b)=>a.s-b.s);const BRI=D.lineb||[],cross=X.filter((q,i)=>!(i&&q.s-X[i-1].s<9)&&!BRI.some(b=>q.s>b[0]-3&&q.s<b[1]+3)&&q.s<stop-60);w.rail={stop,cross,bridges:BRI};
    const at=(s,o)=>{const q=L.on(s),a=(()=>{const e=L.on(s-3),f=L.on(s+3);return atan2(f.x-e.x,f.p-e.p)})();return[q.x+cos(a)*o,q.p-sin(a)*o,q.y,a]};w.railAt=at;
    // ---------- the rails, in pieces of 34
    const SM=T.lambert({}),GEO=(()=>{const g=new THREE.BoxGeometry(1,1,1),n=g.attributes.position.count,c=new Float32Array(n*3).fill(1),t=new Float32Array(n*4);g.setAttribute('color',new THREE.BufferAttribute(c,3));g.setAttribute('tx',new THREE.BufferAttribute(t,4));return g})(),PIECE=34;
    const ribbon=(list,k)=>{const pos=[],nor=[],col=[],tx=[],ix=[],c=T.lin(k);for(const[A,B]of list){const n=pos.length/3;A.forEach((a,i)=>{const b=B[i];pos.push(a[0],a[1],-a[2],b[0],b[1],-b[2]);for(let q=0;q<2;q++){nor.push(0,1,0);col.push(c.r,c.g,c.b);tx.push(0,0,0,0)}if(i)ix.push(n+i*2-2,n+i*2-1,n+i*2,n+i*2-1,n+i*2+1,n+i*2)})}const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setAttribute('tx',new THREE.Float32BufferAttribute(tx,4));g.setIndex(ix);return g},BED=T.lambert({side:THREE.DoubleSide});
    for(let a=0;a<L.len;a+=PIECE){const z=min(L.len,a+PIECE),m0=L.on((a+z)/2),o=w.lot(m0.x,m0.p,w.T.weak?260:430,function*(){const g=new THREE.Group,rows=(o,dy)=>{const r=[];for(let s=a;;s=min(z,s+2)){const[x,p,y]=at(s,o);r.push([x,y+dy,p]);if(s>=z)break}return r};
          const bed=(o1,y1,o2,y2)=>[rows(o1,y1),rows(o2,y2)];g.add(new THREE.Mesh(ribbon([bed(-1.7,-.42,-1.05,-.06),bed(-1.05,-.06,1.05,-.06),bed(1.05,-.06,1.7,-.42)],'#8b8379'),BED));yield;
          const R=[];for(const o of[-.42,.42]){R.push(bed(o-.045,.1,o+.045,.1),bed(o-.05,-.02,o-.045,.1),bed(o+.045,.1,o+.05,-.02))}g.add(new THREE.Mesh(ribbon(R,'#8f8983'),BED));const S=[];for(let s=a;s<z;s+=.62){const[x,p,y,r]=at(s,0);S.push([x,y-.035,p,1.42,-r,.09,.17,0,0,[.33,.3,.27]])}g.add(w.inst(GEO,SM,S));yield;
          g.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh)o.receiveShadow=true});return g});o.hx=o.hp=PIECE*.4}
    // masts and the wire above
    const M=[];for(let s=14;s<L.len-4;s+=33)M.push(s);M.forEach((s,i)=>{const[x,p,y,r]=at(s,2.25);clear.push([x,p,.8]);w.lot(x,p,w.T.weak?210:330,function*(){const m=w.mini(),e=K.local(m,x,y,p,-r);e(K.PIPE,0,1.9,0,.2,4.6,.2,'#7d868a');e(K.PIPE,-1.15,3.75,0,.07,2.4,.07,'#7d868a',{rz:PI/2-.12});e(K.PIPE,-1.1,3.5,0,.05,2.3,.05,'#7d868a',{rz:PI/2});e(K.PAINT,-.5,3.6,0,.14,.16,.14,'#6b3b26');m.round(x,p,.2,y+4);return yield*w.wrap(m)})});
    {const pos=[];for(let i=0;i<M.length-1;i++)for(let k=0;k<4;k++){const f=t=>{const[x,p,y]=at(mix(M[i],M[i+1],t),0);return[x,y,p,t]},A=f(k/4),B=f((k+1)/4);for(const q of[A,B])pos.push(q[0],q[1]+3.34,-q[2]);for(const q of[A,B])pos.push(q[0],q[1]+3.9-4*q[3]*(1-q[3])*.42,-q[2])}const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));const l=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x2a2f33,transparent:true,opacity:.55}));l.frustumCulled=false;w.scene.add(l)}
    yield;// ---------- bridges: a deck, two walls, and posts down to the ground
    for(const[s0,s1]of BRI){const m0=L.on((s0+s1)/2);w.lot(m0.x,m0.p,420,function*(){const m=w.mini();for(let s=s0-1.5;s<s1+1.5;s+=2){const[x,p,y,r]=at(s+1,0),e=K.local(m,x,y,p,-r);e(K.STONE,0,-.75,0,3.7,.7,2.1,'#9a9488');for(const q of[-1,1]){e(K.STONE,q*1.85,-.05,0,.24,.9,2.1,'#a39c90')}}const n=max(1,round((s1-s0)/11));for(let i=0;i<=n;i++){const[x,p,y,r]=at(mix(s0,s1,i/n),0),lo=w.land(x,p),h=y-lo;if(h<1.4)continue;const e=K.local(m,x,lo,p,-r);e(K.STONE,0,h/2-.7,0,3.2,h,1.1,'#948e82')}return yield*w.wrap(m)})}
    // ---------- level crossings with a red light, and the whistle board before them
    cross.forEach((c,i)=>{const q=L.on(c.s);w.lot(q.x,q.p,190,function*(){const m=w.mini(),[x,p,y,r]=at(c.s,0),e=K.local(m,x,y,p,-r);for(const u of[-1.35,-.0,1.35])e(K.WOOD,u,.03,0,u?.95:.68,.1,c.w*1.7,'#5f564b');for(const s of[-1,1]){const f=s*(c.w*.5+.9),u=s*2.5;e(K.PIPE,u,1.1,f,.1,2.4,.1,'#e8e4da');for(const z of[-1,1])e(K.PAINT,u,2.05,f+.04,1.05,.13,.05,'#f3f0e8',{rz:z*.62});e(K.PAINT,u,1.5,f+.05,.34,.34,.1,'#1d2420');e(T.ball,u,1.5,f+.12,.1,.1,.06,'#ff4030',{lit:true});e(K.PAINT,u-s*1.6,1,f*.0+s*(c.w*.5+.55)*0+f,3.1,.1,.08,'#e8e4da');for(let k=0;k<4;k++)e(K.PAINT,u-s*(.35+k*.75),1,f+.01,.34,.11,.09,'#c93a2e')}return yield*w.wrap(m)});
      const s=c.s-70;if(s>20){const[x,p,y,r]=at(s,1.9);w.lot(x,p,130,function*(){const m=w.mini(),e=K.local(m,x,y,p,PI-r);e(K.PIPE,0,.7,0,.08,1.7,.08,'#8f979b');K.board(m,e,0,1.55,.06,.75,.75,'P','#f3f0e8','#1d2420');return yield*w.wrap(m)})}});
    yield;// ---------- the platform, with the town's name
    {const sd=(()=>{const[x,p]=at(stop,3),[u,v]=at(stop,-3);return hypot(x-509.7,p+743.5)<hypot(u-509.7,v+743.5)?1:-1})();w.rail.side=sd;for(let s=stop-34;s<stop+34;s+=8.5){const[x,p,y,r]=at(s+4.25,sd*2.75);clear.push([x,p,3.4]);w.lot(x,p,260,function*(){const m=w.mini(),e=K.local(m,x,y,p,-r);e(K.SLAB,0,-.05,0,3.2,.72,8.6,'#a9a69d');e(K.PAINT,-sd*1.15,.32,0,.12,.02,8.6,'#f3f0e8');const k=round((s-stop+34)/8.5);if(k%4===2){for(const z of[-1.6,1.6])e(K.PIPE,sd*.7,1.3,z,.08,2,.08,'#5d666a');const n=K.local(m,...(q=>[q[0],y,q[1]])(e.to(sd*.68,0)),-r-sd*PI/2);K.board(m,n,0,1.95,.05,3.6,.72,'Mittenwald','#21409a','#ffffff')}if(k%4===0){e(K.WOOD,sd*.9,.72,0,.5,.08,2,'#7a5a3c');for(const z of[-.8,.8])e(K.PAINT,sd*.9,.5,z,.4,.4,.08,'#5d666a')}if(k===5)e(K.PAINT,-sd*1.3,.9,3.2,.06,.9,.5,'#e9b920');return yield*w.wrap(m)})}}
    yield;// ---------- St. Peter and Paul: rose and white, and the tower painted all the way up
    {const c=D.houses.find(q=>q[6]==='St. Peter & Paul'),l=c[2]-5.9,b=c[3];let[x,p]=c;const t=w.whole(x,p),e0=w.on(t.s),A=(()=>{let a=c[4];if((e0.x-x)*cos(a)+(e0.p-p)*sin(a)<0)a+=PI;return a})();x-=cos(A)*1.55;p-=sin(A)*1.55;clear.push([x,p,15]); // the tower belongs to the outline on the map

      w.lot(x,p,650,function*(v){const m=w.mini(),y=w.land(x,p)-.1,e=K.local(m,x,y,p,A),H=6.6,R='#eab9a4',WH='#f6efe2',RF='#7d4a39',GO='#d9a93c',bb=b<10?b-1.3:b*.74;e(K.STONE,0,-.6,0,l+.3,1.6,bb+.3,'#a39c90');e(K.PLASTER,0,H/2,0,l,H,bb,R);
        const half=bb/2+.5,rise=5.2,len=hypot(half,rise),an=atan2(rise,half);for(const s of[-1,1])e(K.TILE,0,H+rise/2,s*half/2,l+.7,.14,len+.05,RF,{rx:s*an});for(const s of[-1,1])e(K.as(K.tri,6),s*(l/2-.12),H,0,bb,rise*bb/2/half,.24,R,{ry:PI/2});
        for(const s of[-1,1]){e(K.PLASTER,0,H-.18,s*(bb/2+.06),l+.1,.36,.16,WH);for(let i=0;i<5;i++){const u=(i-2)*l/5.4;e(K.PLASTER,u,3.6,s*(bb/2+.03),1.55,3.3,.08,WH);e(K.as(cyl,6),u,5.2,s*(bb/2+.03),1.55,.09,1.55,WH,{rx:PI/2});e(T.box,u,3.5,s*(bb/2+.08),1,2.7,.05,'#3d4c58');e(cyl,u,4.85,s*(bb/2+.08),1,.05,1,'#3d4c58',{rx:PI/2});if(i<4)e(K.PLASTER,u+l/10.8,H/2,s*(bb/2+.05),.4,H,.12,WH)}}yield;
        // the tower
        const T_=4.6,u0=l/2+T_/2-.1,tw=(G,u,yy,f,a,b_,c_,k,o)=>e(G,u0+u,yy,f,a,b_,c_,k,o),HT=17;tw(K.STONE,0,-.5,0,T_+.4,1.8,T_+.4,'#a39c90');tw(K.PLASTER,0,HT/2,0,T_,HT,T_,'#efcdb2');
        for(let i=0;i<22;i++)for(const a of[-1,1])for(const f of[-1,1])tw(K.PAINT,a*(T_/2-.2),.5+i*.75,f*(T_/2-.2),(i%2?.62:.9),.66,(i%2?.9:.62),i%2?'#d9a650':'#e6bd70');
        for(let k=0;k<4;k++){const r=k*PI/2,g=(G,U,V,F,a,b_,c_,kk,o={})=>tw(G,cos(r)*U+sin(r)*F,V,-sin(r)*U+cos(r)*F,a,b_,c_,kk,{ry:-r,...o}),F=T_/2+.03;for(const yy of[5.3,10.6])g(K.PLASTER,0,yy,F,T_+.2,.32,.22,WH);
          // the paintings: a frame, a blue sky and a saint in a red coat. The figures are only hinted at
          for(const[yy,h,co]of[[2.9,3.4,'#a83a32'],[8,3.6,'#3f5f9a']]){g(K.PAINT,0,yy,F,2.5,h+.35,.05,GO);g(K.PAINT,0,yy,F+.03,2.2,h,.05,'#9fc0cf');g(K.PAINT,0,yy-h*.36,F+.05,2.2,h*.28,.05,'#b89a78');g(K.as(cone,14),0,yy-.1,F+.07,.62,h*.74,.07,co);g(K.PAINT,0,yy+.25,F+.08,.5,.9,.06,'#d8b25a');g(K.as(ball,14),0,yy+h*.33,F+.09,.26,.3,.06,'#e6bfa0');g(K.as(cyl,14),0,yy+h*.34,F+.06,.85,.03,.85,GO,{rx:PI/2})}
          g(K.PLASTER,0,13.1,F,1.7,2.9,.08,WH);g(T.box,0,12.9,F+.05,1.15,2.2,.05,'#2b2f33');for(let i=0;i<5;i++)g(K.WOOD,0,12+i*.42,F+.08,1.1,.12,.05,'#6b5038');g(K.as(cyl,14),0,15.5,F+.02,1.9,.09,1.9,'#22345c',{rx:PI/2});g(K.PAINT,.18,15.7,F+.1,.07,.75,.04,GO,{rz:-.4});g(K.PAINT,-.2,15.45,F+.1,.07,.5,.04,GO,{rz:1.2})}
        yield;tw(K.PLASTER,0,HT+.05,0,T_+.55,.4,T_+.55,WH);tw(K.as(ball,8),0,HT+1.35,0,T_*.62,1.7,T_*.62,'#6d7f6a');tw(K.as(cyl,6),0,HT+3.5,0,1.7,1.5,1.7,WH);tw(K.as(ball,8),0,HT+4.8,0,1.15,1.05,1.15,'#6d7f6a');tw(K.as(cone,8),0,HT+6.4,0,.35,2.2,.35,'#6d7f6a');tw(K.as(ball,9),0,HT+7.5,0,.24,.24,.24,GO);tw(K.GOLD_,0,HT+8.3,0,.09,1.2,.09,GO);tw(K.GOLD_,0,HT+8.45,0,.6,.09,.09,GO);
        m.block(...e.to(0,0),...(abs(cos(A))>.7?[l/2-.7,bb/2-.7]:[bb/2-.7,l/2-.7]),y+9);m.block(...e.to(u0,0),T_/2+.3,T_/2+.3,y+20);return yield*w.wrap(m)})}
    // the violin maker in front of the church
    {let[x,p]=[281.6,-629.3];const t=w.onTrail(x,p);if(t&&t.d<2.7){const o=w.on(t.s),d=hypot(x-o.x,p-o.p)||1;x=o.x+(x-o.x)/d*2.7;p=o.p+(p-o.p)/d*2.7}{clear.push([x,p,1.4]);w.lot(x,p,90,function*(){const m=w.mini(),o=w.on(w.whole(x,p).s),e=K.local(m,x,w.land(x,p),p,atan2(o.x-x,-(o.p-p))),B='#5b4a3a';e(K.STONE,0,.5,0,1.1,1.1,1.1,'#b3ab9d');e(K.as(cone,9),0,1.55,0,.36,1.1,.32,B);e(K.as(ball,9),0,1.95,0,.24,.3,.18,B);e(K.as(ball,9),0,2.32,0,.13,.16,.14,B);e(K.as(ball,9),.12,1.72,.24,.13,.2,.06,B);e(K.PIPE,.12,1.95,.24,.04,.4,.04,B);m.round(x,p,.65,e.y+2);return yield*w.wrap(m)})}}
    yield;// ---------- the waterfall: water from the rocks between the trees
    {const s=w.S(['Waterfall',0]),[x,p]=w.spots.fall,o=w.on(w.whole(x,p).s),d=atan2(o.x-x,-(o.p-p));clear.push([x,p,7]);w.fall=[x,p];
      const FALL=new THREE.ShaderMaterial({transparent:true,side:THREE.DoubleSide,uniforms:{time:T.Y.S.time,grain:LOOK.U.grain,haze:T.Y.S.haze},vertexShader:'varying vec2 q;varying float d;void main(){q=uv;vec4 e=modelViewMatrix*vec4(position,1.);d=-e.z;gl_Position=projectionMatrix*e;}',fragmentShader:'varying vec2 q;varying float d;uniform float time;uniform sampler2D grain;uniform vec3 haze;void main(){float a=texture2D(grain,vec2(q.x*.35,q.y*.5+time*.55)).r,b=texture2D(grain,vec2(q.x*.9+.3,q.y*1.1+time*.9)).r;float w=.55+.45*sin(q.y*9.+a*3.);float e=1.-smoothstep(.45,1.,abs(q.x*2.-1.)+.5*a*w);vec3 c=mix(vec3(.62,.74,.78),vec3(.97,.99,1.),smoothstep(.35,.75,a*.6+b*.6));gl_FragColor=vec4(mix(c,haze,min(.5,d*.002)),e*.93);}'});
      w.lot(x,p,170,function*(){const m=w.mini(),y=w.land(o.x,o.p)-.5,e=K.local(m,x,y,p,d);w.dice(41);for(let i=0;i<46;i++){const u=w.rr(-7,7),h=w.rr(0,1),s=w.rr(1.4,3.1);if(abs(u)<1.1&&h>.1)continue;e(K.as(ball,3),u,h*11.5*(1-abs(u)/13),-1.2-h*2.6-abs(u)*-.12,s,s*.9,s*.75,w.pick(['#8f8a80','#7f7a70','#a19b8f','#6f6d62']))}for(let i=0;i<20;i++){const u=w.rr(1.6,7)*(i%2?1:-1);e(K.as(ball,12),u,w.rr(1,11)*(1-abs(u)/14),-.5-w.rr(0,1.6),1.1,.7,.9,w.pick(['#4f7a35','#5f8a3f','#3f6a2e']))}
        const g=yield*w.wrap(m);for(const[y0,y1,z,W_]of[[7,12.6,-3,1.3],[2.2,7.4,-1.7,1.7],[-.4,2.6,-.3,2.3]]){const G=new THREE.PlaneGeometry(W_,y1-y0,1,1),M=new THREE.Mesh(G,FALL),[X_,P_]=e.to(0,z);M.position.set(X_,y+(y0+y1)/2,-P_);M.rotation.set(-.12,d,0,'YXZ');M.renderOrder=1;g.add(M)}return g})}
    // ---------- the wooden boathouse on the shore of the Lautersee
    {const Lk=D.lakes[0],e0=w.on(w.LEN-26);let b=[1e9];Lk.forEach((q,i)=>{const d=hypot(q[0]-e0.x,q[1]-e0.p),t=w.whole(...q).d;if(t>8&&d<b[0])b=[d,i]});const i=b[1],q=Lk[i],a=Lk[(i+1)%Lk.length],z=Lk[(i+Lk.length-1)%Lk.length],cx=Lk.reduce((s,q)=>s+q[0],0)/Lk.length,cp=Lk.reduce((s,q)=>s+q[1],0)/Lk.length;let n=atan2(a[1]-z[1],-(a[0]-z[0]));let nx=cos(n),np=sin(n);if((cx-q[0])*nx+(cp-q[1])*np<0){nx=-nx;np=-np}const x=q[0]+nx*2.2,p=q[1]+np*2.2;clear.push([x,p,3.4]);
      w.lot(x,p,300,function*(){const m=w.mini(),y=w.land(q[0]-nx*1.5,q[1]-np*1.5)+.15,e=K.local(m,x,y,p,atan2(nx,-np)),WD='#6b4a2f';for(const u of[-1,1])for(const f of[-1,0,1])e(K.POLE,u*1.6,-.7,f*2.1,.18,2.2,.18,'#4a3524');e(K.WOOD,0,.35,0,3.6,.12,4.8,'#7a5a3c');for(const u of[-1,1])e(K.WOOD,u*1.55,1.2,-.1,.1,1.7,4.1,WD);e(K.WOOD,0,1.2,-2.1,3.1,1.7,.1,WD);e(K.WOOD,0,1.75,1.95,3.1,.6,.1,WD);for(const s of[-1,1])e(K.WOOD,s*1.05,2.5,0,2.4,.1,5,'#54402f',{rz:-s*.52});for(const f of[-1.98,1.98])e(K.as(K.tri,2),0,2.02,f,3.1,.92,.1,WD);e(K.WOOD,0,.3,3.6,1.1,.1,3,'#8a6a48');return yield*w.wrap(m)})}
    w.things.push({at:()=>{const o=w.on(3);return[o.x,o.p]},r:2.4,h:1.8,label:'Take the train again',act(){location.hash='#ride-train'}},
      {at:()=>{const o=w.on(w.S(['Waterfall',0]));return[o.x,o.p]},r:2.4,h:1.8,label:'Listen to the waterfall',act(you){you.yaw=atan2(w.fall[0]-you.x,w.fall[1]-you.p);you.tilt=.08;return'The water drops about 40 metres down through the Laintal, a few steps at a time.'}},
      {at:()=>{const o=w.on(w.LEN-2.4);return[o.x,o.p]},r:2.4,h:1.8,label:'Put your hand in the water',lines:['Still cold, even in May.','Two ducks look at you and swim on.']})}};
TREK.add('walkmittenwald',MIT);

// ==================================================================== the road into Sauraha, the village beside the Chitwan park
const SAU={file:'sau',name:'Sauraha',line:'The road through the rice fields to Elephant Chowk.',start:1915,map:'valley',people:9,treeline:9000,bushline:9000,
  trees:{kinds:()=>[0,1],many:13,tint:(m,e,f)=>[f*(.95+.2*e),f*1.06,f*.7]},tone:{grass:'#6f8f3a',shrub:'#6d8038',forest:'#4a6a30',rock:'#93866f'},dirt:'#a08a62',grass:1.05,dry:[9000,9999],
  houses:(q,m,pick,rnd)=>q.near<16&&q.s>1500?'town':rnd()<.4?'mud':rnd()<.6?'white':'town',
  end:'This is Elephant Chowk, the middle of Sauraha. The jungle starts on the other side of the river.',
  *build(w,T){const K=w.kit,clear=w.cfg.clear_,E=w.on(w.LEN-1),{box,cyl,ball,cone}=T;yield;
    // the chowk: a round stone with an elephant. A guess, only the name is real
    const a=w.along(w.LEN-4),x=E.x+sin(a)*5.5+cos(a)*3.2,p=E.p+cos(a)*5.5-sin(a)*3.2;clear.push([x,p,3]);w.lot(x,p,220,function*(){const m=w.mini(),y=w.land(x,p),e=K.local(m,x,y,p,0);e(K.as(cyl,4),0,.2,0,4.2,.7,4.2,'#b3ab9d');e(K.as(cyl,4),0,.75,0,2.9,.5,2.9,'#c9c0ae');T.elephant(m,x,y+1,p,1.75,PI-a);m.round(x,p,2.2,y+3);return yield*w.wrap(m)});
    // rice fields along the first part of the road: low walls of earth and green rows
    const rice=w.T.weak?130:340;for(let s=30;s<w.LEN-420;s+=26)for(const sd of[-1,1]){const[X,P]=w.side(s,sd*15);if(w.trek.houses.some(q=>hypot(q[0]-X,q[1]-P)<11)||w.onWay(X,P)<9)continue;clear.push([X,P,10]);w.lot(X,P,170,function*(){const m=w.mini(),r=-w.along(s,8),y=w.land(X,P),e=K.local(m,X,y,P,r);w.dice(round(s*3+sd));const bund=(a,b)=>{const n=round(hypot(b[0]-a[0],b[1]-a[1])/2);for(let i=0;i<n;i++){const A=e.to(mix(a[0],b[0],i/n),mix(a[1],b[1],i/n)),B=e.to(mix(a[0],b[0],(i+1)/n),mix(a[1],b[1],(i+1)/n)),ya=w.land(...A),yb=w.land(...B),l=hypot(B[0]-A[0],B[1]-A[1]);m.add(K.as(ball,1),(A[0]+B[0])/2,(ya+yb)/2+.04,(A[1]+B[1])/2,l*.86,.3,.42,'#7d7748',atan2(B[1]-A[1],B[0]-A[0]),0,atan2(yb-ya,l))}};for(const q of[-1,1]){bund([q*9,-12],[q*9,12]);bund([-9,q*12],[9,q*12])}const g=yield*w.wrap(m),L=[];for(let i=0;i<rice;i++){const u=w.rr(-8.4,8.4),f=w.rr(-11.4,11.4),[a_,b_]=e.to(round(u/.7)*.7,f);L.push([a_,w.land(a_,b_)-.05,b_,w.rr(.9,1.4),w.rnd()*6,w.rr(.45,.75),w.rr(.9,1.4),0,0,[.66+w.rnd()*.2,.98,.4]])}g.add(w.inst(SAU.tuft??=(()=>{const l=[];for(let i=0;i<4;i++){const a=i*1.6;l.push([Object.assign(new THREE.ConeGeometry(1,1,3,1,true),{kind:12}),T.mat4(sin(a)*.16,.42,cos(a)*.16,.08,.9,.08,a,.24),'#8fb04a'])}return T.bake(l,T.stuff).geometry})(),SAU.green??=T.lambert({}),L));return g})}
    // poles with a wire along the road
    for(let s=20;s<w.LEN-10;s+=30){const[X,P]=w.side(s,-4.4),[X1,P1]=w.side(min(w.LEN-1,s+30),-4.4);clear.push([X,P,.5]);w.lot(X,P,140,function*(){const m=w.mini(),y=w.land(X,P);m.add(K.PIPE,X,y+2.2,P,.17,4.4,.17,'#a7a297');m.add(K.PAINT,X,y+4.1,P,1.1,.08,.08,'#6d6a62',-w.along(s));m.round(X,P,.18,y+3);const g=yield*w.wrap(m),pos=[],y1=w.land(X1,P1);for(const o of[-.4,.4])for(let k=0;k<6;k++)for(const t of[k/6,(k+1)/6])pos.push(mix(X,X1,t)+o,mix(y,y1,t)+4.15-t*(1-t)*2.2,-mix(P,P1,t));const G=new THREE.BufferGeometry;G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));const l=new THREE.LineSegments(G,new THREE.LineBasicMaterial({color:0x2a2f33,transparent:true,opacity:.6}));l.own=1;g.add(l);return g})}
    w.things.push({at:()=>[x,p],r:4.4,h:2.6,label:'Look at the elephant',lines:['Elephant Chowk. Every jeep, every bicycle and every guide comes past here.','From here it is a short walk down to the Rapti river.']},{at:()=>{const o=w.on(w.LEN-32);return[o.x,o.p]},r:2,h:1.8,label:'Ride the jeep again',act(){location.hash='#ride-jeep'}})}};
TREK.add('roadsauraha',SAU);
}
