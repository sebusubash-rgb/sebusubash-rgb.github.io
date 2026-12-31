// © 2026 Subash Hamal. All rights reserved, see LICENSE.txt
// The helicopter of the Kathmandu valley: the machine itself, how it flies, and how it finds a place to land.
// REAL: the ground, the houses and the distances under it. NOT REAL: it is far faster than a real one, and it needs no fuel.
// walk.js owns the keys, the thumbs, the camera and the picture. Everything here is in the measure of the valley: x east, p north, y up.
window.HELI=(()=>{
  const{sin,cos,abs,min,max,hypot,atan2,PI,exp}=Math,clamp=(x,a=0,b=1)=>max(a,min(b,x)),mix=(a,b,k)=>a+(b-a)*k,ease=(x,a,b)=>{const k=clamp((x-a)/(b-a));return k*k*(3-2*k)};
  const SLOW=22,FAST=260,ROOF=340,GAP=2.4; // speed over the roofs and high up, the highest it climbs, and how far it stays from what is below
  // ---------- the machine. It looks towards +z, like the motorbike
  let rotor,small,disc,lamps;
  function model(){const T=PLACES.kit,{V,box,cyl,ball,bake,stuff}=T,o=new THREE.Group,put=l=>(g,x,y,z,a,h,c,col,rx=0,ry=0,rz=0)=>l.push([g,new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),V(a,h,c)),col]),R='#c8202f',W='#fbfaf5',D='#222a31',G='#22384a';
    const l=[],b=put(l);b(ball,0,1.16,.2,1.42,1.42,2.5,R);b(ball,0,1.24,.72,1.26,1.12,1.72,G);b(box,0,1.72,.1,.86,.34,1.5,R);b(box,0,.74,.1,1.2,.12,2,W);b(box,0,1.16,-.3,1.44,.12,1,W);b(cyl,0,1.42,-2,.3,2.9,.3,R,PI/2+.03);b(cyl,0,1.4,-1.2,.44,1.1,.44,W,PI/2);b(box,0,1.92,-3.36,.08,1,.5,R,.38);b(box,0,1.44,-3,.08,.12,.3,W);b(box,0,1.46,-2.9,1.2,.06,.34,W);b(cyl,0,2.02,.1,.14,.4,.14,D);
    for(const s of[-1,1]){b(cyl,s*.72,.1,.2,.075,2.9,.075,D,PI/2);b(cyl,s*.72,.2,1.72,.07,.36,.07,D,.75);for(const z of[-.6,.85])b(cyl,s*.56,.42,z,.06,.72,.06,D,0,0,s*.42);b(box,s*.7,1.2,-.05,.04,.62,.62,G);b(box,s*.725,1.02,-.5,.02,.05,.22,D)}
    b(ball,0,.62,1.3,.2,.16,.2,'#fff6d0');o.add(bake(l,stuff));
    rotor=new THREE.Group;rotor.position.set(0,2.2,.1);{const q=[],c=put(q);for(const a of[0,PI/2]){c(box,0,0,0,6.2,.035,.2,D,0,a);c(box,cos(a)*2.9,.004,-sin(a)*2.9,.36,.036,.205,'#f4c430',0,a)}c(ball,0,.03,0,.36,.16,.36,D);rotor.add(bake(q,stuff))}o.add(rotor);
    small=new THREE.Group;small.position.set(.12,1.94,-3.42);{const q=[],c=put(q);for(const a of[0,PI/2])c(box,0,0,0,.03,1.15,.1,D,a);small.add(bake(q,stuff))}o.add(small);
    disc=new THREE.Mesh(new THREE.CircleGeometry(3.1,40),new THREE.MeshBasicMaterial({color:0x28313a,transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide}));disc.rotation.x=-PI/2;disc.position.set(0,2.22,.1);disc.renderOrder=4;o.add(disc);
    lamps=[['#ff3b2f',-.72,1.02,.1],['#38e07a',.72,1.02,.1],['#ffffff',0,2.44,-3.55]].map(([c,x,y,z])=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.055,8,6),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);o.add(m);return m});return o}

  // ---------- what is under it
  const w=()=>CITY.w,woods=(x,p)=>{const c=w().city;return!CITY.coreAt(x,p)&&c.wood(x,p,c.use(x,p))};
  const tree=(x,p,r)=>{const C=CITY.CELL,l=CITY.cells.get(CITY.ck(Math.floor(x/C),Math.floor(p/C)))?.stems;if(l)for(const t of l)if(hypot(t[0]-x,t[1]-p)<r+t[2])return true;return false};
  function roof(x,p){const q=w();const g=CITY.H0(x,p);let h=max(g+(woods(x,p)?5.5:0),q.tops(x,p));const l=CITY.lotAt(x,p,.5);if(l&&l.H)h=max(h,CITY.H0(x,p)+l.H+.6);const c=CITY.coverAt?.(x,p,.5);if(c)h=max(h,c.top+.6);for(const[a,b,r,top]of q.rounds)if(r>.5&&top>h&&hypot(x-a,p-b)<r+.8)h=top;const a=CITY.coreAt(x,p);if(a){const s=PLACES.has(a.id)&&PLACES.get(a.id);if(s&&s.joined&&s.tops)h=max(h,a.oy+s.tops(x-a.ox,p-a.op));else h=max(h,a.oy+7)}return h}
  // enough free and level ground for the skids and the blades
  const ring=r=>{const l=[[0,0]];for(let i=0;i<8;i++)l.push([cos(i*PI/4)*r,sin(i*PI/4)*r]);return l},TIGHT=ring(1.9),WIDE=ring(4.2);
  function clear(x,p,RING=TIGHT){if(!CITY.reach(x,p)||!CITY.tileAt(x,p)?.ready||CITY.shrine?.(x,p))return false;const a=CITY.coreAt(x,p);if(a){const s=PLACES.has(a.id)&&PLACES.get(a.id);if(!s||!s.joined)return false;for(const[u,v]of RING)if(!s.inside(x+u-a.ox,p+v-a.op)||s.hit(x+u-a.ox,s.floor(x+u-a.ox,p+v-a.op)+1,p+v-a.op))return false}
    if(!a&&!(RING===TIGHT&&CITY.roadAt(x,p,-.4))&&(woods(x,p)||tree(x,p,RING===WIDE?3.6:2.2)))return false;
    const y=CITY.feet('ktm',x,p);for(const[u,v]of RING){const X=x+u,P=p+v;if(CITY.houseAt(X,P,.25)>=0||CITY.lotAt(X,P,.25)||CITY.coverAt?.(X,P,.25)||abs(CITY.feet('ktm',X,P)-y)>.75)return false;if(!a&&!CITY.dry(X,P))return false}
    for(const[a,b,r]of w().rounds)if(hypot(x-a,p-b)<r+2)return false;return true}
  function find(x,p,far=170){return find_(x,p,far*.6,WIDE)||find_(x,p,far,TIGHT)}
  function find_(x,p,far,RING){if(clear(x,p,RING)&&!CITY.roadAt(x,p,1.6))return[x,p];let road=null;for(let r=2;r<far;r+=r<40?2:5)for(let i=0,n=max(8,Math.round(r*.9));i<n;i++){const a=i/n*PI*2+r,X=x+cos(a)*r,P=p+sin(a)*r;if(!clear(X,P,RING))continue;if(!CITY.roadAt(X,P,1.6))return[X,P];road??=[X,P];if(r>(road.r??=r)+30)return road}return road}

  // ---------- one step of flying, by the same rules as the danphe. It flies where you look: look up and it climbs, look down and it
  // dives. mx turns the look, my is forward, lift is straight up or down. Hands off, and it stays at the height it has
  const LEVEL=-.2,wrap=a=>atan2(sin(a),cos(a)); // the look that counts as straight ahead
  const S={v:0,vy:0,turn:0,spin:0,lean:0,nose:0,land:null,told:0};
  let left=null;
  function leave(you){const o=CITY.org(you.area),x=you.x+o.ox,p=you.p+o.op;left={x,p,y:you.y+o.oy,face:you.face,round:[x,p,1.15,you.y+o.oy+2.6]};w().rounds.push(left.round)}
  const near=(you,r=3.6)=>{if(!left)return false;const o=CITY.org(you.area);return hypot(left.x-o.ox-you.x,left.p-o.op-you.p)<r};
  function clean(){if(!left)return;const l=w()?.rounds,i=l?l.indexOf(left.round):-1;if(i>=0)l.splice(i,1);left=null}
  // back in: you sit where it stands
  function enter(you){if(!left)return;const o=CITY.org(you.area),f=left.face;you.x=left.x-o.ox;you.p=left.p-o.op;you.y=left.y-o.oy;you.face=you.yaw=f}
  function wait(m,you){if(!left||!CITY.w)return false;const o=CITY.org(you.area);m.position.set(left.x-o.ox,left.y-o.oy,-(left.p-o.op));m.rotation.set(0,PI-left.face,0,'YXZ');disc.material.opacity=0;return true}
  function board(you){clean();Object.assign(S,{v:0,vy:0,turn:0,spin:.25,lean:0,nose:0,land:null});you.air=0}
  // a tap on Land: look for the nearest free spot and go there by itself
  function land(you,held){const k=min(1.1,S.v/60),x=you.x+sin(you.face)*S.v*k,p=you.p+cos(you.face)*S.v*k,s=(held&&find_(x,p,70,TIGHT))||find(x,p)||find(you.x,you.p,560);if(!s){S.told=5;WALK.say('No free ground down there. Fly on to a field, a square or a wide road.');return}S.land={x:s[0],p:s[1],look:0,n:0,held}}
  function step(dt,you,mx,my,lift){dt=min(dt,.06);let v0=S.v;
    if(!you.air){S.spin=mix(S.spin,.25,min(1,dt*1.2));S.v=S.vy=0;S.turn=mix(S.turn,0,min(1,dt*6));you.yaw+=mx*1.6*dt;if(lift>0||my>.2){S.up=(S.up||0)+dt;S.spin=mix(S.spin,1,min(1,dt*5));if(S.up>.45){if(you.area!=='ktm')WALK.shift('ktm');you.air=1;S.up=0;S.free=1.5;S.vy=3}}else S.up=0;pose(dt,you,0);return}
    S.spin=mix(S.spin,1,min(1,dt*3));S.free=max(0,(S.free||0)-dt);
    S.told=max(0,S.told-dt);if(S.land&&(abs(mx)>.15||abs(my)>.15||lift>0||(S.land.held&&!lift&&you.y-CITY.H0(you.x,you.p)>1.5)))S.land=null;
    const here=CITY.H0(you.x,you.p),agl=max(0,you.y-here),top=mix(SLOW,FAST,ease(agl,6,105));let want=my>=0?top*my:9*my,rise=lift*(lift>0?mix(11,34,ease(agl,4,120)):mix(9,36,ease(agl,6,130))),down=lift<0;
    // up and down come from where you look, as far as you really fly forward
    if(!S.land&&my>.1&&S.v>2){const e=you.tilt-LEVEL,k=abs(e)<.05?0:e-.05*Math.sign(e);rise+=clamp(sin(k*1.5)*S.v,-60,60)}
    // the ground comes up towards you: go up with it, no more than it does
    if(S.v>20&&!S.land&&!down&&agl<70){const t=.7,up=(CITY.H0(you.x+sin(you.face)*S.v*t,you.p+cos(you.face)*S.v*t)-here)/t;if(up>2)rise=max(rise,min(up,S.v*.75))}
    // down is held and there are roofs below: it slides over to the nearest free spot and lands there
    if(down&&!S.land&&!S.told&&abs(S.v)<9&&abs(my)<.15&&you.y<roof(you.x,you.p)+GAP+12&&!clear(you.x,you.p)){S.told=.5;land(you,true)}
    // close by, the trees and poles are there too: is the spot still free?
    if(S.land&&(S.land.look-=dt)<0&&hypot(S.land.x-you.x,S.land.p-you.p)<60){const L=S.land;L.look=.5;if(!clear(L.x,L.p)&&L.n++<6){const s=(L.held&&find_(L.x,L.p,60,TIGHT))||find(L.x,L.p,120);if(s){L.x=s[0];L.p=s[1]}}}
    if(S.land){const L=S.land,dx=L.x-you.x,dp=L.p-you.p,d=hypot(dx,dp),floor=CITY.feet('ktm',L.x,L.p),a=atan2(dx,dp)-you.face,e=atan2(sin(a),cos(a));
      if(d>.12){const k=min(d*1.1,min(75,top)),s=min(1,dt*2.4);if(d>7)mx=clamp(e*1.6,-1,1);else mx=0;want=max(0,cos(e))*k;S.sx=k*dx/d;S.sp=k*dp/d;if(d<14){S.v*=exp(-dt*4);want=0;you.x+=dx*min(1,dt*1.7);you.p+=dp*min(1,dt*1.7)}}else{you.x=L.x;you.p=L.p;S.v=0;want=0}
      const goal=d>14?max(roof(you.x,you.p)+GAP+3,min(you.y,floor+max(16,d*.7))):d>1.2?max(floor+5,roof(you.x,you.p)+GAP):floor;rise=clamp((goal-you.y)*1.3,-(3+agl*.8),12);if(goal===floor)rise=min(rise,-1.1);down=goal===floor}
    // it speeds up and slows down softly, and turns wider when it is fast
    const rate=want>S.v?max(12,top*.42):max(18,S.v*1.15);S.v+=clamp(want-S.v,-rate*dt,rate*dt);const quick=mix(1.7,.75,clamp(S.v/160));
    if(S.land){S.turn=mix(S.turn,mx,min(1,dt*3.6));you.yaw+=wrap(you.face-you.yaw)*min(1,dt*2)}else{you.yaw+=mx*quick*dt;const e=wrap(you.yaw-you.face);S.turn=mix(S.turn,abs(my)>.1||abs(mx)>.1||abs(S.v)>4?clamp(e*2.8,-1.25,1.25):0,min(1,dt*6))}you.face+=S.turn*quick*dt;
    const fx=sin(you.face),fp=cos(you.face);let x=you.x+fx*S.v*dt,p=you.p+fp*S.v*dt;
    // over the houses and the hills: it looks ahead and climbs in time
    let need=-99,push=0;const mine=roof(x,p);for(const t of[0,.12,.3,.55,.9,1.4]){if(t&&abs(S.v)<2)break;const h=roof(x+fx*S.v*t,p+fp*S.v*t)+GAP;need=max(need,h);if(h>you.y)push=max(push,(h-you.y)/max(t,.16))}
    const free=down&&abs(S.v)<3&&(!!S.land||clear(x,p));if(!free&&push)rise=max(rise,min(push*1.15,30+S.v*.6));
    if(S.free&&!down)rise=max(rise,5);S.vy=mix(S.vy,rise,min(1,dt*(push?7:5.5)));
    if(mine+.5>you.y&&!free){const was=roof(you.x,you.p);if(mine>was+.6){x=you.x;p=you.p;S.v*=exp(-dt*9)}}
    const B=CITY.w.box;x=clamp(x,B[0],B[1]);p=clamp(p,B[2],B[3]);you.x=x;you.p=p;you.y+=S.vy*dt;
    const ground=CITY.feet('ktm',x,p),low=free?ground:mine+.7;if(you.y<low){you.y=free?low:min(low,you.y+dt*(22+S.v*.4));S.vy=max(0,S.vy)}
    const high=CITY.H0(x,p)+ROOF;if(you.y>high){you.y=mix(you.y,high,min(1,dt*3));S.vy=min(0,S.vy)}
    if(free&&you.y<=ground+.03){you.y=ground;you.air=0;S.land=null;S.v=S.vy=0;WALK.landed?.()}
    pose(dt,you,(S.v-v0)/max(dt,.001))}
  const pose=(dt,you,a)=>{const f=clamp(S.v/90,-.2,1);S.nose=mix(S.nose,clamp(f*.2+a*.0032-clamp(S.vy/60,-.3,.3)*f,-.3,.4),min(1,dt*3));S.lean=mix(S.lean,S.turn*(.12+.42*clamp(S.v/70)),min(1,dt*3));you.sp=S.v;you.go=clamp(S.v/FAST)};
  // the picture: o is the machine, t the clock
  let ang=0;function show(o,you,t,dt){ang+=dt*(4+S.spin*30);rotor.rotation.y=ang;small.rotation.x=ang*1.7;disc.material.opacity=.2*clamp((S.spin-.3)*1.6);lamps[2].visible=t%1.1<.12;const k=you.air?1:0;o.position.set(you.x,you.y+k*sin(t*1.3)*.05,-you.p);o.rotation.set(S.nose,PI-you.face,S.lean,'YXZ')}
  // the words at the bottom: how high, and what is below
  function label(you){if(!you.air)return null;const m=Math.round((you.y-CITY.H0(you.x,you.p))*1.7/5)*5;let b='',bd=230;for(const s of CITY.sights){const d=hypot(s.x-you.x,s.p-you.p);if(d<bd){bd=d;b=s.name}}if(!b)for(const s of CITY.stops()){const a=s.at||[s.x,s.p],d=hypot(a[0]-you.x,a[1]-you.p);if(d<max(bd,520)&&d<(label.d??1e9)){label.d=d;b=s.name}}label.d=1e9;return`${m} m up${b?', near '+b:''}`}
  return{model,leave,near,enter,wait,clean,board,land,step,show,label,clear,find,roof,S}})();
