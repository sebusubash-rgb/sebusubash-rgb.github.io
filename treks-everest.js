// © 2026 Subash Hamal. All rights reserved, see LICENSE.txt
// The way to Everest in three long walks: Lukla to Namche, Namche to Tengboche, Tengboche to base camp. The engine is trek.js, treks.js explains the keys.
// The trail, the bridges, the heights, the stupas, the walls around the fields and the place and size of every house come from maps. How they look, the people, the animals and the small prayer stones are guesses.
// Pasang, who talks to you on the way, is made up.
{
const kh=(w,T)=>{
  const{box,cyl,cone,ball,kin,weak}=T,{sin,cos,abs,min,max,PI,hypot,atan2,floor}=Math,K=1/1.7,c=w.cfg,D=w.D,Q={},hash=i=>{const s=sin(i*91.7+4.1)*43758.5453;return s-floor(s)};
  w.sunAt=[2.37,.8]; // the sun stands in the south, never over Everest
  // a point from the map that lies on the trail moves to its edge
  Q.beside=(x,p,d,far=9)=>{const t=w.onTrail(x,p),o=t?w.on(t.s):null;if(!t||t.d>=d)return[x,p,t?.s];const dx=x-o.x,dp=p-o.p,l=hypot(dx,dp);return l<.25?[...w.side(t.s,hash(x)<.5?d:-d),t.s]:[o.x+dx/l*d,o.p+dp/l*d,t.s]};
  // facing the trail: the angle for frames of the kit
  Q.to=(x,p)=>{const o=w.on(w.whole(x,p).s);return atan2(o.x-x,-(o.p-p))};
  // something made with the kit of the villages, in metres. It only exists while you are near
  Q.lot=(x,p,far,keep,fn)=>{if(keep)c.clear_.push([x,p,keep]);w.lot(x,p,weak?far*.6:far,function*(){const m=w.mini(),P=yield*KHUMBU.parts(T,m,(X,Y)=>w.land(X*K,Y*K)/K),g=fn(m,P,x/K,p/K);if(g?.next)yield*g;yield*P.finish();return yield*w.wrap(m)})};
  Q.thing=(x,p,label,o,r=2.4,h=1.8)=>w.things.push({at:[x,p],r,h,label,...(typeof o==='string'?{say:o}:Array.isArray(o)?{lines:o}:o)});
  // ---------- holy things on their real spots. You pass them so that they are on your right
  Q.holy=()=>{const seen=[],near=(x,p,d)=>seen.some(q=>hypot(q[0]-x,q[1]-p)<d);
    for(const[x0,p0,r]of D.holy.stupa){const big=r>3.4,R=r/K/2.2,s=min(1.7,max(.6,r/K/2.33)),[x,p]=Q.beside(x0,p0,big?r+1.2:s*2.33*K+.9);seen.push([x,p]);Q.lot(x,p,150,r+1.5,(m,P,X,Y)=>big?P.stupa(X,Y,R,Q.to(x,p),{flags:6}):P.chorten(X,Y,s,Q.to(x,p)))}
    D.pois.forEach(([x0,p0,k,name,s],i)=>{const wheel=/Wheel/.test(name);if(k==='viewpoint'||k==='monument'||k==='shelter'||/Church|Alpinists/.test(name)||near(x0,p0,7))return;
      if(k==='drinking_water'){const[x,p]=Q.beside(x0,p0,2.1);seen.push([x,p]);return Q.lot(x,p,60,1,(m,P,X,Y)=>{const M=P.spot(X,Y,Q.to(x,p));P.bx(M,0,.35,0,1.5,1.3,.7,'#8f887c',P.N.rubble);P.bx(M,0,1.02,0,1.7,.1,.9,'#c9c2b4',P.N.stone);P.thing(M,P.CYL(P.N.tin),0,.72,.5,.06,.06,.5,'#8a9299');P.thing(M,P.CYL(P.N.paint),.5,.18,.75,.42,.42,.42,'#2f62b5')})}
      const way=wheel?1.15*K+1.1:/Stupa|Temple|Expedition/.test(name)||k==='memorial'?2.9:0;
      if(way){const[x,p]=Q.beside(x0,p0,way);seen.push([x,p]);Q.lot(x,p,120,2.2,(m,P,X,Y)=>{if(wheel||/temple/.test(name))P.wheelHouse(X,Y,Q.to(x,p),{s:/temple/.test(name)?1.35:1});else P.chorten(X,Y,k==='memorial'||/Stone|Exped/.test(name)?.62:.95,Q.to(x,p),{stone:k==='memorial'||/Stone/.test(name)})});if(wheel)Q.thing(x,p,'Turn the prayer wheel',{act:()=>(T.W.note(523,1.8,.1,[1,2.76,5.4]),'Always clockwise. Every turn sends the prayers once around.')});return}
      // the small ones: a painted rock, a wall of carved stones, or a little chorten of stone
      const z=hash(i+s),d=z<.45?2.7:2.2,[x,p]=Q.beside(x0,p0,d);seen.push([x,p]);const a=w.along(s,6);
      Q.lot(x,p,90,2.4,(m,P,X,Y)=>{if(z<.45)P.boulder(X,Y,1.35+1.1*hash(i),i);else if(z<.8){const l=2.6+2.6*hash(i+3);P.mani([[X-sin(a)*l,Y-cos(a)*l],[X+sin(a)*l,Y+cos(a)*l]],{w:1.1,H:1.2})}else P.chorten(X,Y,.6,Q.to(x,p),{stone:true})})})};
  // ---------- walls of loose stone around the fields. A gap where the trail goes through
  Q.walls=(more=[])=>{const seg=(l,close,H)=>{const L=[];for(let i=0;i<l.length;i+=2)L.push([l[i],l[i+1]]);if(close&&L.length>2)L.push(L[0]);let run=[],len=0;const flush=()=>{if(run.length>1){const R=run,q=R[R.length>>1];Q.lot(q[0],q[1],weak?70:110,0,(m,P)=>{for(let i=1;i<R.length;i++){const a=R[i-1],b=R[i],l=hypot(b[0]-a[0],b[1]-a[1])/K,x=(a[0]+b[0])/2,p=(a[1]+b[1])/2,t=w.onTrail(x,p);if(t&&t.d<2.1||l<.2)continue;const M=P.spot(x/K,p/K,atan2(b[1]-a[1],b[0]-a[0])),z=(w.land(...b)-w.land(...a))/K/2,h=H*(.85+.3*hash(i+x)),f=.32,e=l/2+.06,q=(u,v,y)=>{const o=M.at(u*e,v*f*(y>0?.8:1));return[o[0],o[1],M.h+u*z+y]};for(const s of[1,-1])P.S.quad(q(-s,s,-.5),q(s,s,-.5),q(s,s,h),q(-s,s,h),'#8b857a',P.N.rubble);P.S.quad(q(-1,1,h),q(1,1,h),q(1,-1,h),q(-1,-1,h),'#958f83',P.N.rubble);for(const s of[1,-1])P.S.quad(q(s,s,-.5),q(s,-s,-.5),q(s,-s,h),q(s,s,h),'#857f74',P.N.rubble);m.round(x,p,.42,w.land(x,p)+h*K)}})}run=[];len=0};
      for(let i=1;i<L.length;i++){const[a,b]=[L[i-1],L[i]],d=hypot(b[0]-a[0],b[1]-a[1]),n=max(1,Math.round(d/1.5));for(let k=i>1?1:0;k<=n;k++){run.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n]);if(run.length>26){const e=run[run.length-1];flush();run=[e]}}}flush()};
    for(const l of D.holy.wall)seg(l,false,1.15);for(const l of D.holy.field)seg(l,true,.85);for(const l of more)seg(l,false,.85)};
  // where the map has no fields but people have potatoes: a patchwork of small fields that share their walls, on flat ground, not where a house or a path is. This is a guess
  Q.fields=(s0,s1,reach,U=15,V=11)=>{const o=w.on(s0),e=w.on(s1),a=atan2(e.x-o.x,e.p-o.p),L=hypot(e.x-o.x,e.p-o.p),out=[],C=new Map,near=(q,x,p,m)=>{const dx=x-q[0],dp=p-q[1],c_=cos(q[4]),s_=sin(q[4]);return max(abs(dx*c_+dp*s_)-q[2]/2,abs(-dx*s_+dp*c_)-q[3]/2)<m},H=D.houses.filter(q=>hypot(q[0]-(o.x+e.x)/2,q[1]-(o.p+e.p)/2)<L/2+reach+30);
    const corner=(i,j)=>{const k=i*997+j;if(!C.has(k)){const u=(i+.5*(hash(k)-.5))*U,v=(j+.5*(hash(k+.5)-.5))*V;C.set(k,[o.x+sin(a)*u+cos(a)*v,o.p+cos(a)*u-sin(a)*v])}return C.get(k)},ok=(x,p,m)=>!H.some(q=>near(q,x,p,m)),good=new Set,n=floor(reach/V);
    for(let i=0;i*U<L;i++)for(let j=-n;j<n;j++){if(hash(i*7.3+j*3.1)<.14)continue;const A=[corner(i,j),corner(i+1,j),corner(i+1,j+1),corner(i,j+1)],y=A.map(q=>w.land(...q));if(max(...y)-min(...y)>6.5)continue;const M=[(A[0][0]+A[2][0])/2,(A[0][1]+A[2][1])/2];if(ok(...M,2.5)&&w.onWay(...M)>3&&w.whole(...M).d>4&&A.every(q=>ok(...q,.5)))good.add(i*997+j)}
    for(const k of good){const j=((k+498)%997+997)%997-498,i=(k-j)/997;for(const[A,B,other]of[[corner(i,j),corner(i+1,j),k-1],[corner(i,j),corner(i,j+1),k-997],[corner(i+1,j),corner(i+1,j+1),k+997],[corner(i,j+1),corner(i+1,j+1),k+1]]){if(good.has(other)&&other<k)continue;out.push([...A,...B])}}
    return out};
  // ---------- a gate across the trail, white with a painted belt
  Q.gate=(s,o={})=>{const q=w.on(s);Q.lot(q.x,q.p,170,3,(m,P,X,Y)=>{if(o.name)for(const e of[0,PI]){const y=w.yAt(s),a=PI-w.along(s,3)+e;w.kit.board(m,w.kit.local(m,q.x,y,q.p,a),0,((o.H||3.1)+.42)*K,((o.d||2.4)/2+.36)*K,2.7,.36,o.name,'#8f2a20','#f3e2a8')}P.gate(X,Y,PI-w.along(s,3),{h:w.yAt(s)/K,w:2.7,d:2.4,H:3.1,...o});for(const e of[-1,1]){const a=w.side(s-1,e*2.6),b=w.side(s-7,e*4.2);m.string([a[0],w.land(...a)+2.2,a[1]],[b[0],w.land(...b)+.4,b[1]],.2,8,.2)}})};
  // a board beside the trail with a few lines
  Q.board=(s,o,text,bg='#2a5a8c',W_=2.2,H_=.5,h=1.25)=>{const[x,p]=w.side(s,o);c.clear_.push([x,p,1.1]);w.lot(x,p,weak?45:80,function*(){const m=w.mini(),y=w.land(x,p),e=w.kit.local(m,x,y,p,-w.along(s,3)+(o>0?.6:-.6)*-1);for(const u of[-1,1])e(w.kit.POLE,u*W_*.4,h*.5,0,.09,h,.09,'#5d4632');w.kit.board(m,e,0,h,.05,W_,H_,text,bg);m.round(x,p,.4,y+1.6);return yield*w.wrap(m)})};
  // flags across the trail, on two poles
  Q.flags=(s,h=2.6,o=2.3)=>{const q=w.on(s);w.lot(q.x,q.p,weak?60:100,function*(){const m=w.mini(),a=w.side(s,o),b=w.side(s+1.5,-o);for(const e of[a,b]){const y=w.land(...e);m.add(cyl,e[0],y+h/2,e[1],.08,h,.08,'#6d5a48');m.round(e[0],e[1],.12,y+2)}m.string([a[0],w.land(...a)+h,a[1]],[b[0],w.land(...b)+h,b[1]],.3,12,.24);return yield*w.wrap(m)})};
  // a table in the sun with two people and a teapot
  Q.tea=(s,o,lines,k='#c93a2e')=>{const[x,p]=w.side(s,o),a=w.along(s,3);c.clear_.push([x,p,2.4]);w.lot(x,p,weak?45:75,function*(){const m=w.mini(),y=w.land(x,p),e=w.kit.local(m,x,y,p,-a),W_=w.kit.WOOD;e(W_,0,.44,0,1.05,.05,.5,'#8a6a45');for(const u of[-.42,.42])e(W_,u,.21,0,.06,.44,.42,'#6d5a48');for(const f of[-.48,.48]){e(W_,0,.27,f,1.05,.04,.2,'#7f6346');for(const u of[-.4,.4])e(W_,u,.13,f,.05,.27,.16,'#6d5a48')}e(w.kit.as(ball,9),0,.55,0,.16,.18,.16,'#b8bec2');for(const u of[-.3,.28])e(w.kit.as(cyl,14),u,.5,.1,.07,.08,.07,'#f1ede4');e(w.kit.POLE,0,.8,0,.05,1.6,.05,'#e6dccb');e(w.kit.as(cone,10),0,1.62,0,1.8,.4,1.8,k);m.round(x,p,.62,y+.9);
      for(const[i,f]of[-.48,.48].entries()){const[X,P_]=e.to(i?.2:-.18,f);m.person(X,P_,(f>0?0:PI)+a,{sit:true,soft:true,...(i?{plain:true,pack:false,coat:['#2f62b5','#e08a1a','#3d7a52'][floor(hash(s)*3)]}:{hair:hash(s+1)<.5})})}yield;return yield*w.wrap(m)});Q.thing(x,p,'Drink a tea',lines,2.4,1.5)};
  // ---------- a night in a lodge: the light goes, the stars come, and it is morning
  const EV=window.EVEREST??={day:1,slept:2840};
  // the nearest free spot beside the trail, and the direction in which you can see the farthest from there
  const HS=D.houses,wall=(x,p)=>{let m=99;for(const q of HS){const dx=x-q[0],dp=p-q[1];if(abs(dx)+abs(dp)>60)continue;const C=cos(q[4]),S=sin(q[4]);m=min(m,max(abs(dx*C+dp*S)-q[2]/2,abs(-dx*S+dp*C)-q[3]/2))}return m};
  Q.open=(s,o)=>{for(let k=0;k<40;k++){const S=s+(k%2?1:-1)*(k+1>>1)*4,q=w.side(S,k%4<2?o:-o);if(wall(...q)<4)continue;let best=-1,yaw=0;for(let i=0;i<16;i++){const a=i*PI/8,y=w.land(...q);let l=0;for(const d of[-6,-3])if(wall(q[0]+sin(a)*d,q[1]+cos(a)*d)<1)l=-60;for(let d=4;d<72;d+=4)for(const e of[-.35,0,.35]){const X=q[0]+sin(a+e)*d,P=q[1]+cos(a+e)*d;if(wall(X,P)<.5||w.raw(X,P)>y+1+d*.16)break;l+=1/3}if(l>best){best=l;yaw=a}}return[...q,yaw]}return[...w.side(s,o),w.along(s,3)]};
  Q.sleep=(s,o,where,text)=>{const[x,p,look]=Q.open(s,o);Q.thing(x,p,'Stay for the night',{ride:you=>{const yaw=look,y=w.floor(x,p),m=Math.round(w.metres(w.yAt(s)));let was=-1;return{t:0,dur:15,lens:56,seat:true,text:`Night ${EV.day} in ${where}, ${m.toLocaleString('en')} m. Garlic soup, and to bed at eight.`,step(k){you.x=x;you.p=p;you.y=y;you.face=yaw;you.yaw=yaw+.35*sin(k*PI);you.tilt=.1+.16*sin(k*PI);you.go=0;const n=floor(k*70);if(n===was)return;was=n;T.W.dusk?.(...(k<.18?['day','gold',k/.18]:k<.36?['gold','night',(k-.18)/.18]:k<.68?['night','night',0]:k<.84?['night','gold',(k-.68)/.16]:['gold','day',(k-.84)/.16]))},end(){T.W.dusk?.();const up=m-EV.slept;EV.day++;EV.slept=m;return[x,p,yaw,(up>650?`You slept ${up} m higher than last night. That is too much at once, and your head says so. Rest here a day and drink a lot. `:'Good morning. Tibetan bread, two eggs, and boots on. ')+(text||'')]}}}},2.2,1.8)};
  // a view with a name: flags, a flat stone to sit on, and what you see
  Q.view=(s,o,label,text,to)=>{const[x,p]=w.side(s,o);c.clear_.push([x,p,1.6]);w.lot(x,p,weak?45:80,function*(){const m=w.mini(),y=w.land(x,p),e=w.kit.local(m,x,y,p,Q.to(x,p));e(w.kit.STONE,0,.12,0,1.6,.5,.6,'#8d857a');e(w.kit.SLAB,0,.4,0,1.75,.08,.72,'#a8a195');m.round(x,p,.55,y+.5);return yield*w.wrap(m)});Q.thing(x,p,label,to?{act(you){you.yaw=atan2((to[0]-D.lon)*D.lo-you.x,(to[1]-D.lat)*D.la-you.p);you.tilt=to[2]??.12;return text}}:text,2.6,1.4)};
  // ---------- a train of yaks that comes towards you or overtakes you
  Q.train=(n,bell='Yaks. Stand on the side of the mountain, never on the side of the river.')=>{const bag=['#d9cfb8','#c9b48a','#2f62b5','#c93a2e'],kit=w.kit,CL=kit.as(ball,10),BX=kit.CLOTH,list=[];for(let i=0;i<n;i++){const y=kin.yak(),l=T.bake([...[-1,1].flatMap(s=>[[CL,T.mat4(s*.62,1.12,-.02,.42,.72,.95),bag[(i+(s>0))%4]],[BX,T.mat4(s*.6,1.35,-.02,.3,.1,.9),'#5b4028']]),[CL,T.mat4(0,1.72,-.02,.7,.34,.85),bag[(i+2)%4]],[BX,T.mat4(0,1.6,0,1.1,.05,.07),'#3a2417'],[BX,T.mat4(0,1.6,-.25,1.1,.05,.07),'#3a2417']],T.stuff);y.o.userData.bell=1;y.o.add(l);y.o.scale.setScalar(.6);y.o.traverse(m=>{m.castShadow=true});y.o.visible=false;w.scene.add(y.o);list.push({y,r:[0,-9999,.5,0],h:null,f:0})}
    const man=kin.person({walk:true,coat:'#8f2a20',hat:'#26313a'});man.o.scale.setScalar(1.03);man.o.visible=false;w.scene.add(man.o);const boss={h:null,f:0},GAP=1.75;let s=-9e3,dir=-1,go=1,wait=0,told=0,rest=6;
    const put=(q,o,S_,k)=>{const a=w.on(S_),want=w.along(S_,2)+(dir<0?PI:0),e=want-q.f;q.f=q.h===null?want:q.f+atan2(sin(e),cos(e))*min(1,k*3);const[x,p]=w.side(S_,.28*dir),y=w.foot(x,p);q.h=q.h===null||abs(y-q.h)>1?y:q.h+(y-q.h)*min(1,k*8);o.visible=true;o.position.set(x,q.h-.02,-p);if(q.r){q.r[0]=x;q.r[1]=p;q.r[3]=q.h+1.2;const u=w.foot(x+sin(q.f)*.55,p+cos(q.f)*.55)-w.foot(x-sin(q.f)*.55,p-cos(q.f)*.55);o.rotation.set(-Math.atan(u/1.1)*.8,PI-q.f,0,'YXZ')}else o.rotation.set(0,PI-q.f+PI,0)};
    return(t,dt,you,here)=>{dt=min(dt||0,.1);const mid=s-dir*n*GAP/2,off=abs(mid-here.s)>(weak?75:105)||s<4||s>w.LEN-4;
      if(off){for(const q of list){q.y.o.visible=false;q.r[1]=-9999;q.h=null}man.o.visible=false;boss.h=null;rest-=dt;if(rest>0||you.ride)return;rest=25;const up=here.go>=0?1:-1,S0=here.s+up*(weak?52:78);if(S0<30||S0>w.LEN-30)return;dir=-up;s=S0;return}
      if(!w.rounds.includes(list[0].r))w.rounds.push(...list.map(q=>q.r));
      const close=list.some(q=>hypot(you.x-q.r[0],you.p-q.r[1])<1.35);if(close)wait=.7;wait-=dt;go+=((wait>0?0:1)-go)*min(1,dt*4);s+=dir*.8*go*dt;if(told<2&&abs(s-here.s)<14&&!here.auto){told+=told?0:1;if(told===1){told=2;w.say?.(bell,'Pasang')}}
      list.forEach((q,i)=>{put(q,q.y.o,s-dir*i*GAP,dt);q.y.tick(t*1.1+i,go)});put(boss,man.o,s-dir*(n*GAP-.3),dt);man.step(t,go,0,{v:.9*go,dt,climb:0,ground:()=>0})}};
  // ---------- a helicopter that follows the valley now and then, high above the trail
  Q.heli=()=>{const o=PLACES.more.heli(T);let s=-1,d=1,rest=weak?40:22,A=null;o.visible=false;o.scale.multiplyScalar(1.15);w.scene.add(o);return(t,dt,you,here)=>{if(s<0){rest-=dt;if(rest>0)return;d=here.go>=0?-1:1;s=here.s-d*300;if(s<0||s>w.LEN){d=-d;s=here.s-d*300}if(s<0||s>w.LEN){rest=20;return}A=null;o.visible=true}
      s+=d*26*dt;if(s<0||s>w.LEN||abs(s-here.s)>420){s=-1;o.visible=false;rest=70;return}const q=w.on(s),a=w.along(s,60)+(d<0?PI:0),side=26;A=A===null?a:A+atan2(sin(a-A),cos(a-A))*min(1,dt*1.2);const x=q.x+cos(a)*side,p=q.p-sin(a)*side,y=max(w.yAt(s),w.raw(x,p))+34;o.y_=o.y_===undefined||abs(o.y_-y)>60?y:o.y_+(y-o.y_)*min(1,dt*.8);o.position.set(x,o.y_,-p);o.rotation.set(.07,-A,0,'YXZ')}};
  // two danphe on the slope, the national bird
  Q.danphe=(s,o)=>{const[x,p]=w.side(s,o);w.lot(x,p,60,function*(){const m=w.mini();for(const i of[0,1]){const d=kin.danphe();d.o.scale.setScalar(1.5);const X=x+i*1.1,P_=p+i*.7;d.o.position.set(X,w.land(X,P_)+.24,-P_);d.o.rotation.y=i*2+s;m.scene.add(d.o)}return yield*w.wrap(m)});Q.thing(x,p,'Look, a danphe','The national bird of Nepal, nine colours in the sun. When it is scared it runs downhill and sails away.',4,1)};
  Q.K=K;Q.EV=EV;return Q};
const TICKS=new WeakMap,tick=(w,t,dt,you)=>{for(const f of TICKS.get(w)||[])f(t,dt||0,you,w.here)};
const LODGE=(q,m,pick,rnd)=>q[2]*q[3]<7?'shed':rnd()<.22?'white':'lodge';
const P_='Pasang',weakN=T=>T.weak?2:3;

// ==================================================================== Lukla to Namche
TREK.add('walklukla',{file:'luk',needs:['khumbu.js'],name:'Lukla to Namche',line:'The first two days of the way to Everest: 17 km, 21 bridges, and the big climb at the end.',map:'luklatown',dirt:'#94866c',doors:{luklatown:['Lukla',15],namche:['Namche',-14]},sea:2400,treeline:4050,houses:LODGE,
  tone:{rock:'#857b6e'},rock:[.72,.7,.66],end:'Namche. Go through the gate, your bed is up there somewhere.',
  notes:[
    {at:['Lukla',14],who:P_,text:'Namaste! I am Pasang, I walk with you. Lukla is higher than the first night. So today we go down, that is a good start.'},
    {at:['Lukla',420],who:P_,text:'Here everybody says Nepali flat. A little bit up, a little bit down.'},
    {at:['Cheplung',-60],who:P_,text:'A stupa. Walk around it so that it is on your right side. The same with every wall of prayer stones.'},
    {at:['Cheplung',330],who:P_,text:'On the stones it says Om Mani Padme Hum, again and again. Somebody carved every letter by hand.'},
    {at:['Cheplung',1400],who:P_,text:'If yaks come onto a bridge, wait. They do not turn around for anybody.'},
    {at:['Phakding',-30],who:P_,text:'Phakding, by the river. Many people sleep here the first night, lower than Lukla.'},
    {at:['Phakding',1300],who:P_,text:'The river is the Dudh Koshi, the milk river. It is really that white, it comes from the glaciers.'},
    {at:['Benkar',40],who:P_,text:'Everything up here came on somebody\'s back. The door, the window, the gas, your chocolate.'},
    {at:['Monjo',160],who:P_,text:'Behind this gate the national park begins, Sagarmatha. That is our name for Everest. Permit out, please.'},
    {at:['Hillary Bridge',-230],who:P_,text:'Look up. That is our bridge. The old one hangs below it.'},
    {at:['Hillary Bridge',90],who:P_,text:'Now it goes up, 500 metres, to Namche. Bistarai, bistarai. If you can talk, the speed is right.'},
    {at:['Namche',-1300],who:P_,text:'Stop. Between the trees, far back. That is Everest, the first time.'},
    {at:['Namche',-420],who:P_,text:'You smell that? Wood smoke and cinnamon rolls. Namche is close.'}],
  *build(w,T){const Q=kh(w,T),S=(n,m=0)=>w.S([n,m]),D=w.D;Q.holy();yield;Q.walls();yield;
    const a=w.on(2);w.things.push({at:[a.x,a.p],r:2.4,h:2,label:'Back into Lukla',enter:'luklatown'});const e=w.on(w.LEN-2);w.things.push({at:[e.x,e.p],r:2.8,h:2,label:'Go into Namche',enter:'namche'});
    Q.gate(1.5,{w:3.4,d:3,H:4,name:'Pasang Lhamu Gate'});Q.gate(S('Monjo',190),{H:3.4,w:3});Q.board(S('Monjo',168),2.4,'Sagarmatha National Park','#3a5a34',2.6,.46);Q.gate(w.LEN-7,{});
    for(const[n,m]of[['Lukla',600],['Phakding',-260],['Benkar',-120],['Hillary Bridge',-16],['Hillary Bridge',130],['Namche',-1290]])Q.flags(S(n,m));
    Q.tea(S('Cheplung',70),3.4,['Milk tea, 100 rupees. Tomorrow it costs more, because it has to walk further.','She fills it up again before you can say no.']);
    Q.tea(S('Phakding',60),-3.3,['Black tea, hot lemon, masala tea. You take the masala.','The two at the table compare their blisters.'],'#2f62b5');
    Q.tea(S('Monjo',-90),3.3,['The last tea before the park. It tastes of smoke, and it is good.','A porter puts his basket on his stick and rests for one minute. Exactly one.'],'#3d7a52');
    Q.sleep(S('Phakding',24),2.6,'Phakding','Today is the long day, up to Namche.');Q.sleep(S('Monjo',30),-2.6,'Monjo','Only the bridge and the big climb are left.');
    Q.view(S('Namche',-1280),2.2,'Sit down and look for Everest','Behind the long wall of Nuptse and Lhotse, the dark top with the white flag of wind. That is it.',[86.9253,27.9881,.12]);
    // the old bridge, lower down. Today people jump from it on a rubber rope
    {const A=[(86.71859-D.lon)*D.lo,(27.79008-D.lat)*D.la],B=[(86.71918-D.lon)*D.lo,(27.79004-D.lat)*D.la],m0=[(A[0]+B[0])/2,(A[1]+B[1])/2],y0=w.yAt(S('Hillary Bridge'))-19,l=Math.hypot(B[0]-A[0],B[1]-A[1]),u=[(B[0]-A[0])/l,(B[1]-A[1])/l],r=Math.atan2(u[0],u[1]);
      w.lot(m0[0],m0[1],260,function*(){const m=w.mini(),n=40,L=l+10,at=t=>[m0[0]+u[0]*(t-.5)*L,y0-4*t*(1-t)*2.2,m0[1]+u[1]*(t-.5)*L];for(let i=0;i<n;i++){const[x,y,p]=at((i+.5)/n);m.add(T.box,x,y,p,.8,.06,L/n*.8,i%5?'#7a6a55':'#6a5a48',-r)}for(const s of[-1,1]){const a=at(0),b=at(1),o=[Math.cos(r)*s*.45,-Math.sin(r)*s*.45];m.string([a[0]+o[0],a[1]+.9,a[2]+o[1]],[b[0]+o[0],b[1]+.9,b[2]+o[1]],2,46,.22)}return yield*w.wrap(m)});
      const q=w.on(S('Hillary Bridge',-62));Q.thing(q.x,q.p,'Look down at the old bridge',['The old bridge hangs below you. Nobody has to use it any more, so today people jump from it on a rubber rope.','You hold on to the cable. The bridge moves when somebody walks, and somebody always walks.'],2.2,1.4)}
    Q.danphe(S('Namche',-640),6);
    TICKS.set(w,[Q.train(weakN(T)),Q.heli()])},tick});

// ==================================================================== Namche to Tengboche
TREK.add('walknamche',{file:'nam',needs:['khumbu.js'],name:'Namche to Tengboche',line:'9.4 km high above the river, with Everest and Ama Dablam in front of you.',map:'namche',dirt:'#968a72',doors:{namche:['Namche',250],tengboche:['Tengboche',-10]},sea:2900,treeline:4080,houses:LODGE,
  tone:{rock:'#857b6e'},rock:[.72,.7,.66],end:'Tengboche. The gate of the monastery is right there.',
  notes:[
    {at:['Namche',14],who:P_,text:'You slept two nights in Namche? Good. Your blood needs the time, not your legs.'},
    {at:['Namche',700],who:P_,text:'Now it is easy for a while. The trail stays high and the mountains come closer with every corner.'},
    {at:['Namche',1500],who:P_,text:'From left to right: Taboche, then Everest behind the long wall of Nuptse, then Lhotse. And the beautiful one, that is Ama Dablam.'},
    {at:['Namche',2600],who:P_,text:'Slowly around the corner here. A danphe likes this place, the bird from our school books.'},
    {at:['Kyangjuma',-40],who:P_,text:'Kyangjuma. A few lodges, and one of the best terraces for looking at Ama Dablam.'},
    {at:['Kyangjuma',700],who:P_,text:'And now we give all the height back. Down to the river, 300 metres. Do not think about it.'},
    {at:['Phunki Tenga',-30],who:P_,text:'The bridge at Phunki Tenga, the lowest point of today. Here the water turns the prayer wheels, day and night.'},
    {at:['Phunki Tenga',160],who:P_,text:'From here to Tengboche it goes up 550 metres, through the forest. In spring the rhododendron flowers here, all red.'},
    {at:['Phunki Tenga',1100],who:P_,text:'Half. Drink something. No, drink more.'},
    {at:['Tengboche',-160],who:P_,text:'When you hear the long horns, you are there.'}],
  *build(w,T){const Q=kh(w,T),S=(n,m=0)=>w.S([n,m]);Q.holy();yield;Q.walls();yield;
    const a=w.on(2);w.things.push({at:[a.x,a.p],r:2.4,h:2,label:'Back into Namche',enter:'namche'});{const n=w.on(S('Namche',238));w.things.push({at:[n.x,n.p],r:2.2,h:2,label:'Back into Namche',enter:'namche'})}const e=w.on(w.LEN-2);w.things.push({at:[e.x,e.p],r:2.8,h:2,label:'Go to the monastery',enter:'tengboche'});
    Q.gate(w.LEN-15,{});for(const[n,m]of[['Namche',340],['Namche',1700],['Kyangjuma',-160],['Phunki Tenga',-150],['Phunki Tenga',120],['Tengboche',-300]])Q.flags(S(n,m));
    Q.tea(S('Kyangjuma',55),3.4,['Milk tea with this view. Ama Dablam does not get cold, the tea does.','Two trekkers argue which one is Everest. Both point at Lhotse.']);
    Q.tea(S('Phunki Tenga',-70),-3.4,['Lemon ginger. The water in your cup was ice yesterday.','The porter drinks his tea standing. He still has the whole hill in front of him.'],'#2f62b5');
    Q.sleep(S('Kyangjuma',26),2.6,'Kyangjuma','The bridge is down there, and after it comes the forest.');
    Q.view(S('Namche',1560),2.4,'Sit down and look at Everest','The dark top in the back is Everest, 8,849 m. Lhotse beside it looks higher from here, because it stands closer.',[86.9253,27.9881,.06]);
    Q.view(S('Kyangjuma',-90),2.4,'Sit down and look at Ama Dablam','6,812 m. The name means the mother and her necklace. The long ridges are her arms.',[86.8604,27.8621,.12]);
    // where the water turns the prayers
    {const s=S('Phunki Tenga',64);for(const[i,o]of[[0,2.9],[9,3],[18,2.9]]){const[x,p]=w.side(s+i/1.7,o);Q.lot(x,p,110,1.6,(m,K_,X,Y)=>{K_.wheelHouse(X,Y,Q.to(x,p),{s:.9,v:1.6})})}const[x,p]=w.side(s+5,2.2);Q.thing(x,p,'Watch the water wheels','A little stream runs under the houses and turns the wheels. They pray all night, also when nobody is here.',4,1.5)}
    Q.danphe(S('Namche',2660),5);Q.danphe(S('Phunki Tenga',1500),-5);
    TICKS.set(w,[Q.train(weakN(T)),Q.heli()])},tick});

// ==================================================================== Tengboche to base camp
TREK.add('walkebc',{file:'ebc',needs:['khumbu.js'],name:'Tengboche to Base Camp',line:'26 km past the last trees, the last fields and the last village, onto the glacier.',map:'tengboche',dirt:'#928b7d',doors:{tengboche:['Tengboche',9],ebc:['Base Camp',-14]},sea:3300,treeline:4060,bushline:4350,dry:[3300,3900],houses:LODGE,
  tone:{rock:'#7f7a72'},rock:[.6,.58,.55],end:'Everest base camp. You walked here. Go on to the tents.',
  notes:[
    {at:['Tengboche',14],who:P_,text:'First down through the wood of Deboche. Birch, juniper and rhododendron, the last real forest.'},
    {at:['Pangboche',-420],who:P_,text:'Look back. The monastery sits on its hill, and the clouds come up the valley behind it.'},
    {at:['Pangboche',-30],who:P_,text:'Pangboche. Up there is one of the oldest monasteries of the Khumbu. They kept a hand of the yeti. Somebody stole it, and then it was only from a man.'},
    {at:['Pangboche',900],who:P_,text:'No more trees now. From here on it is grass, stones and wind.'},
    {at:['Dingboche',-700],who:P_,text:'Two rivers meet here. We take the right valley, to Dingboche.'},
    {at:['Dingboche',-60],who:P_,text:'The stone walls keep the wind away from the potatoes and the barley. Higher than this, almost nothing grows.'},
    {at:['Dingboche',40],who:P_,text:'We stay two nights here. Climb high, sleep low. That is the whole secret.'},
    {at:['Dingboche',700],who:P_,text:'A wide valley, only yaks and wind. Down there on the left is Pheriche, with the clinic for people with altitude sickness.'},
    {at:['Thukla',-30],who:P_,text:'Thukla. Eat something here. The next hour goes only up.'},
    {at:['Thukla',850],who:P_,text:'Take your hat off here, if the wind lets you.'},
    {at:['Thukla',1110],who:P_,text:'Now you see Pumori in front. Behind it is Tibet.'},
    {at:['Lobuche',-30],who:P_,text:'Lobuche. Tonight your water freezes in the bottle, so take it into the sleeping bag.'},
    {at:['Lobuche',900],who:P_,text:'On the right, under all the stones, that is ice. The Khumbu glacier. It moves, very slowly.'},
    {at:['Gorakshep',-250],who:P_,text:'Up and down over old stones. Gorakshep is behind the last hill. It is always behind the last hill.'},
    {at:['Gorakshep',-10],who:P_,text:'Gorakshep, 5,164 metres. The last beds before Everest. The black hill behind it is Kala Patthar.'},
    {at:['Gorakshep',900],who:P_,text:'You can already see the tents, small yellow points on the ice.'},
    {at:['Base Camp',-250],who:P_,text:'You did it on your own feet. Slowly now, the last hundred metres are for looking.'}],
  *build(w,T){const Q=kh(w,T),D=w.D,S=(n,m=0)=>w.S([n,m]),{hypot,cos,sin,PI,atan2}=Math,weak=T.weak;Q.holy();yield;Q.walls([...Q.fields(S('Pangboche',-200),S('Pangboche',460),75),...Q.fields(S('Dingboche',-620),S('Dingboche',300),88)]);yield;
    const a=w.on(2);w.things.push({at:[a.x,a.p],r:2.4,h:2,label:'Back to Tengboche',enter:'tengboche'});const e=w.on(w.LEN-2);w.things.push({at:[e.x,e.p],r:2.8,h:2,label:'Go to the tents',enter:'ebc'});{const g=w.on(S('Gorakshep',30));w.things.push({at:[g.x,g.p],r:2.6,h:2,label:'Look at Gorakshep and Kala Patthar',enter:'ebc'})}
    Q.gate(S('Pangboche',-330));for(const[n,m]of[['Tengboche',500],['Pangboche',-60],['Pangboche',1500],['Dingboche',-240],['Thukla',60],['Lobuche',-80],['Lobuche',2400],['Gorakshep',-120],['Gorakshep',1500],['Base Camp',-120]])Q.flags(S(n,m));
    Q.tea(S('Pangboche',70),3.4,['Butter tea, salty and fat. The second cup is better than the first.','The grandmother laughs at your sunburn.']);Q.tea(S('Dingboche',80),-3.4,['Hot chocolate and apple pie, at 4,400 metres. Somebody carried those apples.','Everybody at the table talks about their head and about the weather.'],'#e8b53a');Q.tea(S('Thukla',-40),3.3,['Garlic soup. Everybody says it helps against the altitude. It helps against hunger.','Hot lemon for the climb.'],'#2f62b5');
    Q.sleep(S('Pangboche',30),2.7,'Pangboche','Today you leave the trees behind.');Q.sleep(S('Dingboche',30),2.7,'Dingboche','Stay a second night if you want. Nobody in a hurry ever saw more.');Q.sleep(S('Lobuche',20),2.7,'Lobuche','Today is the big day: Gorakshep, and then base camp.');Q.sleep(S('Gorakshep',-14),2.7,'Gorakshep','The coldest room of the whole trip, and the best morning.');
    Q.view(S('Pangboche',1150),2.4,'Sit down under Ama Dablam','6,812 m. From here you see the hanging glacier, the dablam, the box of jewels around her neck.',[86.8604,27.8621,.2]);Q.view(S('Lobuche',2550),2.4,'Sit down and look at Nuptse','A wall of ice and stone, almost 8,000 m high at its top. Everest hides behind it.',[86.887,27.9674,.25]);
    // ---------- the pass above Thukla: small towers of stone for people who did not come back. No names here, and nothing to play
    {const[mx,mp]=[-311.8,854.6],M=[],o=w.on(w.whole(mx,mp).s);let i=0;for(let n=0;n<900&&M.length<(weak?34:58);n++){const f=n*2.39996,r=3+1.55*Math.sqrt(n)*1.5,x=mx+cos(f)*r*1.25,p=mp+sin(f)*r,t=w.onTrail(x,p);if(r>46||t&&t.d<3||M.some(q=>hypot(q[0]-x,q[1]-p)<3.6)||Math.abs(w.land(x+1,p)-w.land(x-1,p))+Math.abs(w.land(x,p+1)-w.land(x,p-1))>1.2)continue;M.push([x,p,i++])}
      for(let g=0;g<M.length;g+=8){const L=M.slice(g,g+8),q=L[0];Q.lot(q[0],q[1],150,0,function*(m,P){for(const[x,p,n]of L){const s=.34+.34*((n*37%11)/11),X=x*1.7,Y=p*1.7,r=n*.7;if(n%3===0)P.chorten(X,Y,s*1.1,r,{stone:n%2===0});else{const F=P.spot(X,Y,r),N=P.N;P.bx(F,0,.1,0,2.4*s,1.6*s,2.4*s,'#8d867a',N.rubble);P.bx(F,0,1.25*s,0,1.8*s,1.1*s,1.8*s,'#989184',N.rubble);P.bx(F,0,2.1*s,0,1.15*s,.8*s,1.15*s,'#8a8276',N.rubble);P.bx(F,0,1.25*s,.92*s,.7*s,.5*s,.05,'#3a3c40',N.stone);m.round(x,p,1.1*s*Q.K,w.land(x,p)+1.6)}yield}})}
      for(const q of M)w.cfg.clear_.push([q[0],q[1],1]);
      Q.lot(mx,mp,150,0,m=>{for(let k=0;k<9;k++){const A=M[(k*5)%M.length],B=M[(k*5+3)%M.length];if(!A||!B||hypot(A[0]-B[0],A[1]-B[1])>26)continue;m.string([A[0],w.land(A[0],A[1])+1.5,A[1]],[B[0],w.land(B[0],B[1])+1.4,B[1]],.5,16,.22)}});
      const v=w.side(o.s,2.2);Q.thing(v[0],v[1],'Stand still for a moment',['More than fifty towers of stone, for people who died on Everest. Most of them were Sherpas.','The flags are loud up here. Nobody talks much.'],4,1.5)}
    // cairns that show the way over the old ice
    for(let s=S('Lobuche',900),i=0;s<w.LEN-40;s+=(weak?95:62)+i%3*14,i++){const[x,p]=w.side(s,(i%2?1:-1)*(1.9+.5*(i%3)));w.lot(x,p,weak?50:90,function*(){const m=w.mini(),y=w.land(x,p),q=w.kit.local(m,x,y,p,i);let h=0;for(let k=0;k<5+i%3;k++){const r=.62-.085*k,t=.17-.012*k;q(w.kit.as(T.ball,4),.04*Math.sin(k*2+i),h+t*.5,.03*cos(k*3),r,t*1.25,r*.85,['#8d8a84','#a09c94','#77746e'][k%3],{ry:k});h+=t*.92}m.round(x,p,.3,y+1);return yield*w.wrap(m)})}
    TICKS.set(w,[Q.train(weakN(T),'Yaks. Go to the side of the mountain and let them pass. They know the way better than we do.'),Q.heli()])},tick});
}
