// © 2026 Subash Hamal. All rights reserved, see LICENSE.txt
// People who are busy: porters on the trail, kids with kites, and somebody making momo.
// kin is what makeWild() gives back. Everything here is built facing -z, like the other people.
function makePeople(kin){
  const{sin,cos,PI,abs,min,max,hypot,atan2}=Math,{mesh,joint,at,ball,cone,tube,slim}=kin.kit,box=new THREE.BoxGeometry(1,1,1),clamp=(x,a=0,b=1)=>min(b,max(a,x)),V=(x,y,z)=>new THREE.Vector3(x,y,z);LOOK.hint(box,'box');
  const both=f=>[-1,1].flatMap(f),turnTo=(a,b,k)=>{const t=b-a;return a+atan2(sin(t),cos(t))*k};

  // what a porter carries: a doko, the woven basket, held by a namlo, a strap over the forehead
  const W='#b98a4e',D='#8a6232',LOADS=[
    [[box,at(0,.95,.2,.34,.2,.26,0,.2),'#d8b27a'],[box,at(0,.95,.2,.35,.03,.27,0,.2),'#c93a2e'],[box,at(.02,1.12,.2,.28,.15,.24,0,-.15),'#c9a068'],[tube,at(-.05,1.25,.2,.07,.3,.07,0,0,PI/2),'#2f62b5']],
    [[ball,at(-.05,.93,.2,.17,.13,.15),'#e9e2d2'],[ball,at(.08,1.05,.21,.16,.12,.14),'#d9cfb8'],[ball,at(-.02,1.16,.19,.14,.09,.13),'#efe9dc'],[tube,at(.17,.93,.12,.035,.2,.035),'#3d7a52']],
    [[tube,at(-.08,.99,.2,.09,.3,.09),'#c93a2e'],[ball,at(-.08,1.15,.2,.088,.05,.088),'#c93a2e'],[tube,at(-.08,1.2,.2,.035,.05,.035),'#8d8d8d'],[box,at(.1,.97,.2,.16,.24,.22,0,.1),'#f0c23c'],[box,at(.1,.97,.2,.165,.05,.225,0,.1),'#c93a2e']]];
  const doko=i=>[[slim,at(0,.72,.215,.215,.42,.185),W],...[.54,.6,.66,.72,.78,.84,.9].map((y,k)=>{const f=.55+.45*(y-.51)/.42;return[tube,at(0,y,.215,.215*f+.007,.02,.185*f+.007),k%2?D:'#cfa468']}),[tube,at(0,.93,.215,.226,.03,.196),D],...Array.from({length:16},(_,k)=>{const a=k/16*2*PI;return[box,at(cos(a)*.172,.72,.215+sin(a)*.148,.012,.42,.012,sin(a)*.2,0,-cos(a)*.23),k%2?D:'#cfa468']}),
    ...both(s=>[[box,at(s*.125,.89,.085,.012,.034,.2,.12,s*.2),'#d8c49a']]),...LOADS[i%3]];
  const band=[[tube,at(0,.145,-.004,.1,.03,.105),'#d8c49a']];
  // path: [[x,p],...] or a function p => x. floor gives the height. Goes to the end, rests, comes back
  function walker({x,floor,from,to,speed=.8,start=0,person={},load=null,scale=1.05,parent,side=0}){
    const q=kin.person({walk:true,...person,load:load===null?null:doko(load)});q.o.userData.man={...person,load:load===null?null:doko(load)};if(load!==null){q.head.add(mesh(band));const s=joint(q.e[1],0,-.145,-.01,[[tube,at(0,-.12,0,.012,.62,.014),'#7a5232'],[box,at(0,.19,0,.03,.022,.13),'#6d4526']]);q.stick=s}
    q.o.scale.setScalar(scale);q.o.traverse(m=>{m.castShadow=true});parent.add(q.o);const p0=from+(to-from)*start;
    const w={q,p:p0,x:0,y:null,dir:1,rest:0,go:1,face:0,t:start*9,hold:0,climb:0};
    const hands=load===null?null:me=>{const c=cos(q.q.ph*2*PI)*w.go;me.a[0].rotation.set(1.0,0,.12);me.e[0].rotation.set(1.75,0,.35);me.a[1].rotation.set(.62+c*.2,0,.1);me.e[1].rotation.set(.75-c*.12,0,0);q.stick.rotation.x=-(me.body.rotation.x+me.a[1].rotation.x+me.e[1].rotation.x)-.06};
    w.tick=(dt,you)=>{dt=min(dt,.1);w.t+=dt;const near=you&&hypot(you.x-w.x,you.p-w.p)<1.5&&abs((you.y??w.y)-w.y)<1.5;if(near)w.hold=.6;w.hold-=dt;w.rest-=dt;const stop=w.hold>0||w.rest>0;w.go+=((stop?0:1)-w.go)*min(1,dt*6);
      if(!stop){w.p+=w.dir*speed*w.go*dt;if((w.p-from)*(w.p-to)>0){w.p=clamp(w.p,min(from,to),max(from,to));w.dir*=-1;w.rest=4}}
      const X=p=>x(p)+side,d=.12,dx=X(w.p+d)-X(w.p-d),want=near?atan2(you.x-w.x,you.p-w.p):atan2(dx*w.dir,2*d*w.dir);w.x=X(w.p);w.face=turnTo(w.face,want,min(1,dt*(near?4:3.2)));const f=floor(w.x,w.p);w.y=w.y===null?f:w.y+(f-w.y)*min(1,dt*10);if(abs(f-w.y)>.5)w.y=f;
      const fx=sin(w.face),fp=cos(w.face),H=(a,b)=>floor(w.x+(fx*a+fp*b)*scale,w.p+(fp*a-fx*b)*scale);w.climb+=(clamp((H(.3,0)-H(-.3,0))/(.6*scale),-1,1)*w.go-w.climb)*min(1,dt*6);
      q.o.position.set(w.x,w.y,-w.p);q.o.rotation.set(0,-w.face,0);q.step(w.t,w.go,0,{v:speed/scale*1.15,dt,climb:w.climb,ground:(a,b)=>(H(a,b)-w.y)/scale,hands})};
    w.tick(0);w.face=atan2((x(w.p+.1)-x(w.p-.1)),.2);return w}

  // a kid with a lattai, the spool, in one hand and the string in the other. sky() says where the kite is
  function kid({x,p,floor,sky,person={},run=0,parent,scale=.68}){
    const q=kin.person({walk:true,plain:true,...person});q.head.scale.setScalar(1.18);const spool=joint(q.e[0],0,-.15,-.03,[[tube,at(0,0,0,.055,.16,.055,0,0,PI/2),'#f4f1ea'],...both(s=>[[tube,at(s*.085,0,0,.075,.014,.075,0,0,PI/2),'#c93a2e'],[tube,at(s*.15,0,0,.013,.13,.013,0,0,PI/2),'#8a5a34']])]);
    q.o.scale.setScalar(scale);q.o.traverse(m=>{m.castShadow=true});parent.add(q.o);const hand=V(0,0,0),k={q,x,p,hand,t:x*3+p,cheer:0,face:0,y:floor(x,p)};
    k.tick=dt=>{dt=min(dt,.1);k.t+=dt;k.cheer=max(0,k.cheer-dt);const s=sky(),t=k.t,tug=sin(t*2.6)*(.5+.5*sin(t*.7)),beat=sin(t*.35),go=run?clamp(abs(beat)*3-1.2):0,ox=k.x;
      if(run){k.x=x+cos(k.a=(k.a||0)+dt*go*1.5/run)*run;k.p=p+sin(k.a)*run}
      const want=go>.2?atan2(-sin(k.a),cos(k.a)):atan2(s.x-k.x,-s.z-k.p);k.face=turnTo(k.face,want,min(1,dt*5));k.y+=(floor(k.x,k.p)-k.y)*min(1,dt*12);const hop=k.cheer>0?abs(sin(t*9))*.13:0;q.o.position.set(k.x,k.y+hop,-k.p);q.o.rotation.set(0,-k.face,0);
      q.step(t,go,0,{v:1.5/scale,dt,hands:me=>{const up=k.cheer>0?1:0;me.a[0].rotation.set(.75+tug*.12,0,.18);me.e[0].rotation.set(1.05,0,.3);me.a[1].rotation.set(1.75+tug*.42+up*.9,0,-.1);me.e[1].rotation.set(.55-tug*.4,0,-.1);me.head.rotation.set(go>.3?.25:.52,sin(t*.8)*.12,0)}});
      q.o.updateMatrixWorld(true);parent.worldToLocal(hand.set(0,-.15,-.03).applyMatrix4(q.e[1].matrixWorld))};
    k.tick(0);return k}

  // a small momo stall: steamer on a stove, a tray of fresh ones, and somebody who never stops folding
  function momo({m,parent,person={},puff,tent='#c93a2e'}){
    const g=new THREE.Group;g.applyMatrix4(m);parent.add(g);const T='#8a5a34',DK='#5b3a22',ST='#c3c7ca',DO='#f7efdc',list=[
      [box,at(0,.47,0,1.7,.05,.62),T],...both(s=>[[box,at(s*.78,.23,.24,.06,.46,.06),DK],[box,at(s*.78,.23,-.24,.06,.46,.06),DK]]),[box,at(0,.33,-.295,1.66,.24,.02),'#23676a'],...[-3,-2,-1,0,1,2,3].map(i=>[box,at(i*.23,.33,-.31,.1,.1,.012,0,0,PI/4),i%2?'#e8b53a':'#f4f1ea']),
      ...both(s=>[[tube,at(s*.92,.85,.36,.025,1.7,.025),DK],[tube,at(s*.92,.76,-.42,.025,1.52,.025),DK]]),...Array.from({length:8},(_,i)=>[box,at((i-3.5)*.26,1.62,-.03,.262,.025,1.06,-.2),i%2?'#fffaf0':tent]),...Array.from({length:8},(_,i)=>[ball,at((i-3.5)*.26,1.5,-.55,.13,.09,.02),i%2?'#fffaf0':tent]),
      [box,at(-.52,.56,0,.44,.13,.44),'#9a5a3a'],[box,at(-.52,.555,-.225,.2,.08,.02),'#1b1310'], // clay stove
      ...[0,1,2].flatMap(i=>[[tube,at(-.52,.69+i*.12,0,.2,.11,.2,PI),ST],[tube,at(-.52,.745+i*.12,0,.212,.016,.212),'#8f9498']]),
      [tube,at(.14,.505,-.05,.23,.02,.23),'#b9bdc1'],...Array.from({length:16},(_,i)=>{const r=i<5?.075:.165,a=i<5?i/5*2*PI:(i-5)/11*2*PI;return[ball,at(.14+cos(a)*r,.53,-.05+sin(a)*r,.034,.028,.034),DO]}),...Array.from({length:16},(_,i)=>{const r=i<5?.075:.165,a=i<5?i/5*2*PI:(i-5)/11*2*PI;return[ball,at(.14+cos(a)*r,.557,-.05+sin(a)*r,.011,.012,.011),'#e6d6b4']}),
      ...[0,1].flatMap(i=>[[tube,at(.56,.51,-.16+i*.25,.115,.022,.115),'#e9e2d2'],[tube,at(.56,.535,-.16+i*.25,.035,.05,.035),'#c93a2e'],[ball,at(.56,.558,-.16+i*.25,.03,.008,.03),'#e0531f'],...Array.from({length:6},(_,k)=>[ball,at(.56+cos(k*1.05)*.074,.535,-.16+i*.25+sin(k*1.05)*.074,.03,.025,.03),DO])]),
      [box,at(0,1.36,-.5,.8,.2,.03),'#fffaf0']];
    const base=mesh(list);base.castShadow=base.receiveShadow=true;g.add(base);const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.fillStyle='#fffaf0';x.fillRect(0,0,256,64);x.fillStyle='#b3261e';x.font='700 46px Khand, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('म:म  MOMO',128,35);const tex=new THREE.CanvasTexture(c);const board=new THREE.Mesh(new THREE.PlaneGeometry(.78,.19),new THREE.MeshBasicMaterial({map:tex}));board.position.set(0,1.36,-.518);board.rotation.y=PI;g.add(board);
    const lid=joint(g,-.52,1.0,0,[[ball,at(0,0,0,.205,.085,.205),ST],[tube,at(0,.095,0,.022,.04,.022),'#2b2f36']]),glow=joint(g,-.52,.555,-.23,[[ball,at(0,0,0,.08,.03,.012),'#ff8a34']]);lid.castShadow=true;
    const q=kin.person({walk:true,hair:true,coat:'#2f7a6a',legs:'#5a2338',skirt:'#7a2a4a',skin:'#b57a50',...person});q.body.add(mesh([[box,at(0,.09,-.108,.2,.34,.012,-.05),'#f4f1ea'],[box,at(0,.24,-.1,.13,.06,.012),'#f4f1ea']]));q.o.position.set(-.02,.0,.62);q.o.traverse(o=>o.castShadow=true);g.add(q.o);
    const one=joint(q.e[1],-.05,-.17,-.03,[[ball,at(0,0,0,.032,.028,.032),DO]]);let steam=[];if(puff)for(let i=0;i<6;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:puff,transparent:true,depthWrite:false}));g.add(s);steam.push(s)}
    const w={g,q,serve:0,at:V(0,0,-1).applyMatrix4(m),tick(t,dt){dt=min(dt,.1);w.serve=max(0,w.serve-dt);const c=w.serve>0?clamp(sin((1-w.serve/3)*PI)*1.6):clamp(sin(((t%11)/11)*PI*5-PI*4)*(t%11>8.8?1.5:0)),f=1-c; // now and then the lid comes up to look
        q.step(t,0,0,{dt,hands:me=>{const k=sin(t*7)*f;me.body.rotation.y+=c*.55;me.body.rotation.x-=.09;me.a[0].rotation.set(.72+k*.05+c*.75,0,.22-c*.35);me.e[0].rotation.set(1.05-c*.55,0,.42*f);me.a[1].rotation.set(.72-k*.05,0,-.22);me.e[1].rotation.set(1.05+k*.1,0,-.42);me.head.rotation.set(-.38+c*.1+sin(t*.4)*.12,c*.4+(sin(t*.23)>.7?-.5:0),0)}});
        lid.position.set(-.52-c*.02,1+c*.24,c*.06);lid.rotation.z=c*.35;glow.scale.setScalar(1+.18*sin(t*13));steam.forEach((s,i)=>{const k=(t*(.32+.2*c)+i/6)%1;s.position.set(-.52+sin(k*5+i)*.06+(i%2?.12:-.1)*(1-c),1.02+k*(.55+c*.5),sin(i*2+k*3)*.05);s.scale.setScalar((.12+k*.34)*(1+c*.7));s.material.opacity=(.3+.35*c)*sin(PI*k)})}};
    w.tick(0,.016);return w}
  return{walker,kid,momo}}
