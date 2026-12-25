// © 2026 Subash Hamal. All rights reserved, see LICENSE.txt
// "Where I've been": the real globe with a dot on every hike in HIKES (pages.js) and a house on the two homes.
// globeMap(box,places) fills a box. From far away each land is one dot with a number, close up every place has its own. A land with a single place has no number, that place always shows, and so do the homes.
// It draws only while something moves. The pictures of the earth are the ones the flight uses.
function globeMap(box,places,start){
  const R=100,RAD=Math.PI/180,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,still=matchMedia('(prefers-reduced-motion:reduce)').matches,weak=typeof LOOK!=='undefined'&&LOOK.weak;
  const dir=(lon,lat)=>new THREE.Vector3(Math.cos(lat*RAD)*Math.cos(lon*RAD),Math.sin(lat*RAD),-Math.cos(lat*RAD)*Math.sin(lon*RAD));
  const LANDS=[['nepal','Nepal'],['alps','The Alps'],['sicily','Sicily']].map(([id,name])=>{const l=places.filter(p=>p.land===id&&!p.home),lons=l.map(p=>p.lon),lats=l.map(p=>p.lat);return{id,name,n:l.length,face:(l.find(p=>p.star)||l[0]).face,lon:(Math.min(...lons)+Math.max(...lons))/2,lat:(Math.min(...lats)+Math.max(...lats))/2,wide:(Math.max(...lons)-Math.min(...lons))*Math.cos(lats[0]*RAD),tall:Math.max(...lats)-Math.min(...lats)}});
  const pin=(o,href,cls,group)=>{const a=make('a',{className:'pin '+cls,href},make('img',{src:o.face,alt:'',width:56,height:56}),make('b',{textContent:group?`${o.name}, ${o.n} hikes`:o.home?`${o.name}, ${o.home}`:o.name}));box.append(a);return{a,o,group}};
  const pins=[...LANDS.filter(l=>l.n>1).map(l=>pin(l,'#trails','group',true)),...places.map(p=>pin(p,p.href,p.home?'house':p.sure===false?'unsure':'',false))];for(const p of pins)p.always=!!p.o.home||(!p.group&&LANDS.some(l=>l.n===1&&l.id===p.o.land));

  let gl=null;try{if(window.FLAT||!window.THREE)throw 0;gl=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})}catch{gl=null}
  if(!gl){ // no 3D here: the whole earth, flat, with one dot for each land. The list next to it has every place
    box.classList.add('flatmap');box.prepend(make('img',{className:'ground',src:'fly/earth-s.webp',alt:'The earth, seen from space'}));
    for(const p of pins){if(!p.group&&!p.always){p.a.remove();continue}if(p.o.home)p.a.classList.add('low');p.a.style.left=(p.o.lon+180)/3.6+'%';p.a.style.top=(90-p.o.lat)/1.8+'%';if(p.group)p.a.onclick=()=>{try{sessionStorage.setItem('land',p.o.id)}catch{}}}
    return{end(){},look(){},play(){}}}

  gl.outputEncoding=THREE.LinearEncoding;gl.setPixelRatio(Math.min(devicePixelRatio||1,weak?1.5:2));box.prepend(gl.domElement);gl.domElement.setAttribute('aria-hidden','true');
  const scene=new THREE.Scene,cam=new THREE.PerspectiveCamera(32,1,.1,4000),junk=[],eye={value:cam.position},near={value:0};let gone=false;
  const picture=src=>new Promise((ok,no)=>{const i=new Image;i.decoding='async';i.onload=()=>{if(gone)return no();const t=new THREE.Texture(i);t.anisotropy=Math.min(8,gl.capabilities.getMaxAnisotropy());t.needsUpdate=true;junk.push(t);ok(t)};i.onerror=no;i.src=src});
  const add=(g,m,order)=>{const o=new THREE.Mesh(g,m);o.renderOrder=order;junk.push(g,m);scene.add(o);return o};
  const flat='varying vec2 q;varying vec3 n;void main(){q=uv;n=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
  // the light always comes from a little to the side of the eye, so the places are never in the dark
  const light='uniform vec3 eye;float lit(vec3 n){vec3 e=normalize(eye),s=normalize(e+cross(vec3(0.,1.,0.),e)*-.75+vec3(0.,.35,0.));return smoothstep(-.15,.55,dot(n,s));}';
  function patch(D,map,lift,order,from){ // a sharper photo of one part of the earth, fading out at its edges
    const nx=40,ny=24,P=[],U=[],I=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){dir(mix(D.W,D.E,i/nx),mix(D.N,D.S,j/ny)).multiplyScalar(R+lift).toArray(P,P.length);U.push(i/nx,1-j/ny);if(i<nx&&j<ny){const a=j*(nx+1)+i;I.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}}
    const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);
    add(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{map:{value:map},near,from:{value:from}},vertexShader:flat,fragmentShader:'uniform sampler2D map;uniform float near,from;varying vec2 q;varying vec3 n;void main(){vec2 e=min(q,1.-q);float a=smoothstep(0.,.14,e.x)*smoothstep(0.,.18,e.y)*smoothstep(from,from+.3,near);if(a<.004)discard;gl_FragColor=vec4(texture2D(map,q).rgb,a);}'}),order)}

  // the eye: above lon and lat, `far` away from the ground
  const view={lon:48,lat:32,far:300},to={...view};let W=1,H=1,raf=0,last=0,seen=true,ready=false,trip=null,held=false,hot=null,pics=true;
  const T=Math.tan(16*RAD),whole=()=>R*1.12/Math.sin(Math.atan(T*Math.min(1,W/H)))-R;
  const over=l=>{const far=Math.max((l.wide*1.745*.5+.3)/(T*W/H)*(W<560?1.12:1.3),(l.tall*1.745*.5+.3)/T*1.25,l.n>1?0:1.7);return{lon:l.lon,lat:l.lat+far*T/1.745*(l.n<2?.48:W<560?.1:l.n>4?.34:.1),far}}; // a little north, so the photos have room above their dots
  const v=new THREE.Vector3,c=new THREE.Vector3;
  function draw(){
    c.copy(dir(view.lon,view.lat));cam.position.copy(c).multiplyScalar(R+view.far);cam.near=Math.min(40,view.far*.3);cam.far=R*2+view.far;cam.updateProjectionMatrix();cam.lookAt(0,0,0);cam.updateMatrixWorld();
    near.value=clamp(1-Math.log(view.far/4)/Math.log(40),0,1);gl.render(scene,cam);
    const close=view.far<34,on=[],rim=R/(R+view.far);box.classList.toggle('away',!close);box.classList.toggle('picked',!!hot);
    for(const p of pins){let ok=p.always||p.group!==close;const d=p.d??=dir(p.o.lon,p.o.lat);ok&&=d.dot(c)>rim+.004;if(ok){v.copy(d).multiplyScalar(R).project(cam);const x=(v.x+1)/2*W,y=(1-v.y)/2*H;ok=x>-10&&x<W+10&&y>20&&y<H+10;if(ok)on.push({p,x,y,w:p.w,h:pics&&!(p.o.home&&!close)&&!(hot&&p!==hot)?p.group?92:p.o.home?66:86:28})}p.a.style.visibility=ok?'':'hidden'}
    // photos that would cover each other stand on a longer pole
    on.sort((a,b)=>b.y-a.y);const put=[];for(const o of on){let up=16;for(let n=0;n<9;n++){const hit=put.find(q=>Math.abs(q.x-o.x)<(q.w+o.w)/2+4&&o.y-up>q.y-q.up-q.h-4&&o.y-up-o.h<q.y-q.up+4);if(!hit)break;up=o.y-(hit.y-hit.up)+hit.h+5}
      o.up=Math.max(16,Math.min(up,Math.max(16,o.y-o.h-4)));const half=o.w/2+4,x=o.x;o.x=clamp(o.x,Math.min(half,W/2),Math.max(W-half,W/2));
      const by=put.find(q=>Math.abs(q.x-o.x)<(q.w+o.w)/2+4&&o.y-o.up>q.y-q.up-q.h&&o.y-o.up-o.h<q.y-q.up);if(by)o.x=clamp(o.x+(o.x<by.x?-1:1)*((by.w+o.w)/2+5-Math.abs(by.x-o.x)),half,W-half);
      put.push(o);const s=o.p.a.style;s.transform=`translate(${x.toFixed(1)}px,${o.y.toFixed(1)}px)`;s.setProperty('--up',o.up.toFixed(1)+'px');s.setProperty('--side',(o.x-x).toFixed(1)+'px');s.zIndex=Math.round(o.y)+(o.p===hot?2000:0)}}
  const turn=d=>((d+540)%360+360)%360-180; // the short way round
  function loop(now){raf=0;if(gone||!seen||!ready)return;const dt=Math.min(.05,(now-last)/1000||.016);last=now;let go=0;
    if(trip){const t=trip;t.k=Math.min(1,t.k+dt/t.time);const e=t.k*t.k*(3-2*t.k),m=e*e*(3-2*e);view.lon=t.a.lon+turn(t.b.lon-t.a.lon)*m;view.lat=mix(t.a.lat,t.b.lat,m);view.far=Math.exp(mix(Math.log(t.a.far),Math.log(t.b.far),e)+t.hump*Math.sin(Math.PI*e));Object.assign(to,view);go=1;if(t.k>=1){trip=null;t.then?.()}}
    else{const k=1-Math.exp(-dt*(held?16:5));for(const q of['lon','lat','far']){const e=to[q]-view[q];view[q]+=e*k;go+=Math.abs(e)/view.far}}
    draw();if(go>.0004||held)wake()}
  const wake=()=>{if(!raf&&seen&&ready&&!gone)raf=requestAnimationFrame(loop)};
  function travel(b,then){const a={...view},wide=Math.acos(clamp(dir(a.lon,a.lat).dot(dir(b.lon,b.lat)),-1,1))*R,top=Math.max(a.far,b.far,Math.min(260,wide*1.7)),hump=Math.max(0,Math.log(top)-Math.log(Math.sqrt(a.far*b.far)));
    if(still){Object.assign(view,b);Object.assign(to,b);trip=null;if(ready)draw();then?.();return}
    trip={a,b,k:0,hump,then,time:clamp(1+hump*.45+Math.abs(Math.log(a.far/b.far))*.35,1.1,3.2)};last=performance.now();wake()}
  const mark=id=>{hot=null;for(const p of pins){const is=!p.group&&p.o.id===id;p.a.classList.toggle('here',is);if(is)hot=p}};
  const look=(id,then)=>{const p=places.find(q=>q.id===id);if(!p)return;const l=LANDS.find(q=>q.id===p.land),o=over(l);mark(id);if(l.n<2&&!p.home)travel(o,then);else if(p.home&&p.land==='alps')travel({lon:p.lon,lat:p.lat-.5,far:o.far*1.5},then);else travel({lon:mix(l.lon,p.lon,.5),lat:mix(l.lat,p.lat,.5)+.04,far:o.far*.8},then)};
  const all=()=>{mark(null);travel({lon:48,lat:32,far:whole()})};
  const size=()=>{W=box.clientWidth;H=box.clientHeight;if(!W||!H)return;gl.setSize(W,H,false);cam.aspect=W/H;for(const p of pins){const q=p.a.lastChild;p.w=Math.max(q.offsetWidth,64)}pics=!matchMedia('(max-width:700px)').matches;if(view.far>34&&!trip)to.far=view.far=whole();if(ready)draw()};

  // drag to turn; on a phone, up and down still scrolls the page and two fingers zoom
  const el=gl.domElement,touch=new Map;let gap=0;const zoom=f=>{stop();trip=null;to.far=clamp(to.far*f,1.6,whole()*1.1);wake()};
  el.onpointerdown=e=>{stop();trip=null;Object.assign(to,view);touch.set(e.pointerId,[e.clientX,e.clientY]);gap=0;held=true;try{el.setPointerCapture(e.pointerId)}catch{}last=performance.now();wake()};
  el.onpointermove=e=>{const was=touch.get(e.pointerId);if(!was)return;const dx=e.clientX-was[0],dy=e.clientY-was[1];touch.set(e.pointerId,[e.clientX,e.clientY]);
    if(touch.size>1){const[a,b]=[...touch.values()],g=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap)to.far=clamp(to.far*gap/g,1.6,whole()*1.1);gap=g}
    else{const deg=view.far*T*2/H/R/RAD*(view.far>60?.75:1);to.lon-=dx*deg/Math.max(.3,Math.cos(view.lat*RAD));if(e.pointerType==='mouse'||view.far<34)to.lat=clamp(to.lat+dy*deg,-80,80)}wake()};
  el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{touch.delete(e.pointerId);gap=0;held=touch.size>0};
  el.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();zoom(Math.exp(e.deltaY*.01))},{passive:false});
  for(const p of pins)if(p.group)p.a.onclick=e=>{e.preventDefault();stop();mark(null);travel(over(p.o))};
  const key=(t,l,f)=>{const b=make('button',{type:'button',textContent:t,onclick:f});b.setAttribute('aria-label',l);return b};
  box.append(make('div',{className:'mapkeys'},key('+','Closer',()=>zoom(.6)),key('−','Further away',()=>zoom(1.7)),key('⤢','The whole earth',()=>{stop();all()})));

  // all trips in the order they happened
  const says=make('p',{className:'says'});says.setAttribute('role','status');box.append(says);let playing=0,done=null;
  function stop(){if(!playing)return;clearTimeout(playing);playing=0;says.textContent='';done?.();done=null}
  function play(end){stop();done=end;let i=0;const list=places.filter(p=>p.when);playing=1;const next=()=>{if(!playing||gone)return;const p=list[i++];if(!p){stop();all();return}says.replaceChildren(make('b',{textContent:p.name}),make('span',{textContent:p.when}));look(p.id,()=>{if(playing)playing=setTimeout(next,1500)})};next()}

  const ro=new ResizeObserver(size);ro.observe(box);const io=new IntersectionObserver(([e])=>{seen=e.isIntersecting;last=performance.now();if(seen)wake()});io.observe(box);
  (async()=>{
    const [earth,cloudy]=await Promise.all([picture(weak?'fly/earth-s.webp':'fly/earth.webp'),picture('fly/clouds.webp')]);
    add(new THREE.SphereGeometry(R,192,120),new THREE.ShaderMaterial({uniforms:{map:{value:earth},eye},vertexShader:flat,fragmentShader:light+'uniform sampler2D map;varying vec2 q;varying vec3 n;void main(){vec3 c=pow(texture2D(map,q).rgb,vec3(.78))*1.15;float l=lit(n),r=1.-max(dot(n,normalize(eye-n*100.)),0.);c*=mix(.12,1.,l);c+=vec3(.28,.52,.95)*pow(r,2.6)*(.2+.8*l);gl_FragColor=vec4(c,1.);}'}),0);
    add(new THREE.SphereGeometry(R*1.006,96,60),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{map:{value:cloudy},eye,near},vertexShader:flat,fragmentShader:light+'uniform sampler2D map;uniform float near;varying vec2 q;varying vec3 n;void main(){gl_FragColor=vec4(vec3(mix(.15,1.,lit(n))),texture2D(map,q).r*.6*(1.-smoothstep(.02,.3,near)));}'}),4);
    add(new THREE.SphereGeometry(R*1.035,96,64),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.BackSide,blending:THREE.AdditiveBlending,vertexShader:'varying vec3 n,v;void main(){vec4 m=modelViewMatrix*vec4(position,1.);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;n=normalize(normalMatrix*normalize(position));}',fragmentShader:'varying vec3 n,v;void main(){float a=pow(clamp(-dot(n,v)*3.4,0.,1.),2.2);gl_FragColor=vec4(vec3(.3,.58,1.)*a*.9,1.);}'}),5);
    let k=7;const rnd=()=>(k=k*16807%2147483647)/2147483647,S=[];for(let i=0;i<900;i++){const z=rnd()*2-1,a=rnd()*6.283,q=Math.sqrt(1-z*z);S.push(q*Math.cos(a)*(R+60),z*(R+60),q*Math.sin(a)*(R+60))}
    const sg=new THREE.BufferGeometry;sg.setAttribute('position',new THREE.Float32BufferAttribute(S,3));const sm=new THREE.PointsMaterial({color:0xfff6e4,size:1.6,sizeAttenuation:false,transparent:true,opacity:.8});junk.push(sg,sm);scene.add(new THREE.Points(sg,sm));
    size();ready=true;box.classList.add('ready');if(still)Object.assign(view,to);else{view.lon=-20;view.far=whole()*1.25;travel({lon:48,lat:32,far:whole()})}draw();last=performance.now();wake();if(start)look(start);
    // the sharper photos for close up come afterwards
    const later=async(D,src,lift,order,from)=>{const t=await picture(src);patch(D,t,lift,order,from);wake()};
    await Promise.all([later({W:5.8,E:16.3,S:44.7,N:49.6},weak?'fly/alps-s.webp':'fly/alps.webp',.012,1,.1),
      load('alpsdata.js').then(()=>later(ALPSDATA,weak?ALPSDATA.lite:ALPSDATA.img,.02,2,.45)),load('sicilydata.js').then(()=>later(SICILYDATA,weak?SICILYDATA.lite:SICILYDATA.img,.012,1,.3)),load('nepalphoto.js').then(()=>later(NEPALPHOTO,weak?NEPALPHOTO.lite:NEPALPHOTO.img,.012,1,.1))].map(p=>p.catch(()=>{})));
  })().catch(()=>{if(!gone){box.querySelector('.wait-map').textContent='The globe did not load. All places are in the list.'}});
  box.MAP={view,to,draw,pins,travel,over,LANDS,get trip(){return trip}};
  return{look:id=>{if(!playing)look(id)},play,stop,end(){gone=true;stop();cancelAnimationFrame(raf);ro.disconnect();io.disconnect();for(const j of junk)j.dispose();gl.dispose();gl.forceContextLoss()}}}
