// © 2026 Subash Hamal. All rights reserved, see LICENSE.txt
// The flights: a plane between Nepal and the Alps, a helicopter for short hops inside each of them.
// FLY.go('alps') starts one from wherever the visitor is (HERE, see pages.js). It draws a real satellite globe with the 3D pieces of
// Nepal and the Alps standing on it, then opens the right page. Every hike with lon and lat, and every 3D place in PLACES, can be flown to.
// All pictures and shaders are made ready before take-off (FLY.ready), so nothing has to load while the camera moves.
const FLY=(()=>{
  const R=100,KM=R/6371,RAD=Math.PI/180,V=(x,y,z)=>new THREE.Vector3(x,y,z),clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,ease=(x,a,b)=>{const k=clamp((x-a)/(b-a));return k*k*k*(k*(k*6-15)+10)};
  const dir=(lon,lat)=>V(Math.cos(lat*RAD)*Math.cos(lon*RAD),Math.sin(lat*RAD),-Math.cos(lat*RAD)*Math.sin(lon*RAD));
  const EVEREST={id:'everest',name:'Everest',land:'nepal',lon:86.925,lat:27.988,d:215},ALPS={id:'alps',name:'The Alps',land:'alps',lon:11.23,lat:47.51,d:175};
  // the 3D places you can walk around in, where they really are
  const PLACES={nepal:['Kathmandu',85.32,27.71],square:['Old temple square',85.38,27.68],swayambhu:['Swayambhu',85.290,27.715],pashupati:['Pashupatinath',85.3487,27.7105],pokhara:['Pokhara',83.955,28.21],lumbini:['Lumbini',83.276,27.469],chitwan:['Chitwan',84.4925,27.575],narayani:['Narayani',84.1595,27.564],tilicho:['Tilicho',83.855,28.683],gosaikunda:['Gosaikunda',85.4155,28.0833],ktm:['Kathmandu streets',85.3135,27.7015],basantapur:['Basantapur',85.307,27.7043],patan:['Patan',85.325,27.673],bhaktapur:['Bhaktapur',85.428,27.672],namche:['Namche Bazaar',86.7103,27.8043],luklatown:['Lukla',86.731,27.687],tengboche:['Tengboche',86.7641,27.836],gaun:['Naya Gaun',84.69,28.04],ebc:['Everest Base Camp',86.8497,28.0]};
  const place=id=>{if(id==='alps')return ALPS;if(!id||id==='nepal'||id==='everest')return EVEREST;if(id.startsWith('v_')){const p=PLACES[id.slice(2)];if(p)return{id,name:p[0],land:'nepal',lon:p[1],lat:p[2],d:150}}
    const h=HIKES.find(h=>h.id===id&&h.lon);return h?{id,name:h.name,land:h.land,lon:h.lon,lat:h.lat,d:h.land==='alps'?70:150}:null};
  // what lies below on the way, by how much of the way is done. These are the places the straight line really crosses
  const BELOW=[[0,'the Himalaya'],[.05,'the high plateau of Tibet'],[.14,'the Karakoram'],[.24,'the Pamir mountains'],[.33,'the Kyzylkum desert'],[.49,'the north of the Caspian Sea'],[.6,'the steppe near the Volga'],[.67,'the river Don'],[.73,'the river Dnipro'],[.83,'the Carpathians'],[.92,'the Danube'],[.98,'the Alps']];
  // pictures are unpacked away from the main thread, so nothing on the screen stops
  const image=async src=>{const how={imageOrientation:'flipY',premultiplyAlpha:'none'};
    try{const r=await fetch(src);if(!r.ok)throw 0;const i=await createImageBitmap(await r.blob(),how);i.flipped=true;return i}
    catch{const i=new Image;i.decoding='async';i.src=src;await i.decode();try{const b=await createImageBitmap(i,how);b.flipped=true;return b}catch{return i}}}; // some places do not allow fetch: then the ordinary way
  const breath=()=>new Promise(r=>setTimeout(r,8)); // let the page draw between two heavy steps
  const ROUND={W:5.8,E:16.3,S:44.7,N:49.6}; // the whole Alps from above, flat, under the 3D piece
  let now=null;

  // ---------- the two machines, built from simple parts, nose along -z
  function part(o,g,c,x=0,y=0,z=0,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0){const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.rotation.set(rx,ry,rz);o.add(m);return m}
  const flatShape=(pts,t)=>{const s=new THREE.Shape;pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));return new THREE.ExtrudeGeometry(s,{depth:t,bevelEnabled:false})};
  function jet(){const o=new THREE.Group,W='#fbfaf5',RED='#c8202f',BLUE='#1f3f8f',ball=new THREE.SphereGeometry(1,24,16),tube=new THREE.CylinderGeometry(1,1,1,24),cone=new THREE.CylinderGeometry(.22,1,1,24);
    part(o,tube,W,0,0,-.05,.13,1.25,.13,Math.PI/2);part(o,ball,W,0,0,-.675,.13,.13,.24);part(o,cone,W,0,.035,.83,.13,.52,.13,-Math.PI/2+.07);
    part(o,ball,'#22303c',0,.05,-.79,.075,.05,.09);for(const s of[-1,1])part(o,new THREE.BoxGeometry(1,1,1),'#33485c',s*.124,.035,-.05,.014,.03,1.12);
    const wing=flatShape([[0,-.22],[.98,.34],[.98,.44],[0,.2]],.022),tail=flatShape([[0,-.1],[.36,.14],[.36,.21],[0,.12]],.016),fin=flatShape([[0,0],[.34,.3],[.34,.42],[0,.33]],.02);
    for(const s of[-1,1]){part(o,wing,'#eceae4',s*.08,-.05,-.04,s,1,1,Math.PI/2,0,s*.07);part(o,tail,'#eceae4',s*.03,.06,.86,s,1,1,Math.PI/2);part(o,tube,BLUE,s*.36,-.12,-.08,.058,.2,.058,Math.PI/2);part(o,ball,'#d9dde0',s*.36,-.12,-.18,.058,.058,.04);part(o,new THREE.BoxGeometry(1,1,1),RED,s*1.045,.025,.35,.05,.03,.11)}
    part(o,fin,RED,-.01,.09,.68,1,1,1,Math.PI/2,-Math.PI/2,0).rotation.set(0,-Math.PI/2,0);o.children[o.children.length-1].geometry=flatShape([[0,0],[.3,.34],[.42,.34],[.36,0]],.02);
    o.traverse(m=>{if(m.material)m.material.side=THREE.DoubleSide});return{o,step(){}}}
  function heli(){const o=new THREE.Group,RED='#c8202f',W='#fbfaf5',D='#222a31',ball=new THREE.SphereGeometry(1,24,16),tube=new THREE.CylinderGeometry(1,1,1,16),box=new THREE.BoxGeometry(1,1,1),cone=new THREE.CylinderGeometry(.4,1,1,16);
    part(o,ball,RED,0,0,-.18,.27,.27,.46);part(o,ball,'#2b4155',0,.05,-.33,.235,.2,.34);part(o,box,W,0,-.09,-.14,.545,.05,.5);part(o,cone,RED,0,.08,.55,.13,.95,.13,-Math.PI/2);part(o,box,RED,0,.25,1.03,.03,.36,.16,-.35);part(o,box,W,0,.12,.95,.42,.02,.12);
    part(o,tube,D,0,.3,-.1,.035,.2,.035);for(const s of[-1,1]){part(o,tube,D,s*.23,-.4,-.12,.02,.95,.02,Math.PI/2);for(const z of[-.36,.1])part(o,tube,D,s*.19,-.3,z,.016,.24,.016,0,0,s*.4)}
    const rotor=new THREE.Group;rotor.position.set(0,.41,-.1);o.add(rotor);for(const a of[0,1])part(rotor,box,D,0,0,0,2.1,.015,.075,0,a*Math.PI/2);const disc=new THREE.Mesh(new THREE.CircleGeometry(1.05,40),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.2,side:THREE.DoubleSide,depthWrite:false}));disc.rotation.x=-Math.PI/2;rotor.add(disc);
    const small=new THREE.Group;small.position.set(.05,.3,1.07);o.add(small);part(small,box,D,0,0,0,.012,.34,.035);part(small,box,D,0,0,0,.012,.035,.34);
    return{o,step(t){rotor.rotation.y=t*23;small.rotation.x=t*31}}}

  // ---------- one piece of real land on the globe
  function land(D,tall,weak,img,U){D={nx:97,ny:49,step:0,...D};
    const raw=D.h?Uint8Array.from(atob(D.h),c=>c.charCodeAt(0)):null,hs=raw?new Uint16Array(raw.buffer):new Uint16Array(D.nx*D.ny),up=m=>m/1000*KM*tall,s=weak&&raw?2:1,nx=Math.floor((D.nx-1)/s)+1,ny=Math.floor((D.ny-1)/s)+1,P=new Float32Array(nx*ny*3),T=new Float32Array(nx*ny*2),I=new Uint32Array((nx-1)*(ny-1)*6);
    const edge=(u,v)=>clamp(Math.min(u,1-u)/.1)*clamp(Math.min(v,1-v)/.14);
    for(let j=0,k=0;j<ny;j++)for(let i=0;i<nx;i++,k++){const u=i*s/(D.nx-1),v=j*s/(D.ny-1),p=dir(mix(D.W,D.E,u),mix(D.N,D.S,v)).multiplyScalar(R+.004+up(hs[j*s*D.nx+i*s]*D.step)*edge(u,v));p.toArray(P,k*3);T[k*2]=u;T[k*2+1]=1-v}
    for(let j=0,k=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=j*nx+i;I[k++]=a;I[k++]=a+nx;I[k++]=a+1;I[k++]=a+1;I[k++]=a+nx;I[k++]=a+nx+1}
    const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('uv',new THREE.BufferAttribute(T,2));g.setIndex(new THREE.BufferAttribute(I,1));
    const show={value:1},m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,uniforms:{map:{value:img},show,...U},vertexShader:'varying vec2 q;varying vec3 w;void main(){q=uv;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:'uniform sampler2D map;uniform float show,haze;uniform vec3 eye;varying vec2 q;varying vec3 w;void main(){vec2 e=min(q,1.-q);float a=smoothstep(.0,.13,e.x)*smoothstep(.0,.18,e.y)*show;if(a<.004)discard;vec3 c=texture2D(map,q).rgb;float d=length(w-eye);c=mix(c,vec3(.74,.84,.92),haze*(1.-exp(-d*.07))*.75);gl_FragColor=vec4(c,a);}'}));
    const at=(lon,lat)=>{const u=(lon-D.W)/(D.E-D.W),v=(D.N-lat)/(D.N-D.S);if(u<0||v<0||u>1||v>1)return 0;return up(hs[Math.round(v*(D.ny-1))*D.nx+Math.round(u*(D.nx-1))]*D.step)*edge(u,v)};
    return{m,show,at}}

  // ---------- everything that is the same on every flight: made once, kept for the next one
  let rig=null,making=null;
  async function build(){
    const weak=typeof LOOK!=='undefined'&&LOOK.weak,canvas=make('canvas',{}),gl=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});canvas.setAttribute('aria-hidden','true');
    gl.outputEncoding=THREE.LinearEncoding;gl.autoClear=false;const junk=[],r={weak,canvas,gl,junk,q:1,lands:{}};
    const texture=i=>{const t=new THREE.Texture(i);t.flipY=!i.flipped;t.needsUpdate=true;t.anisotropy=Math.min(8,gl.capabilities.getMaxAnisotropy());t.minFilter=THREE.LinearMipmapLinearFilter;junk.push(t);gl.initTexture(t);i.close?.();return t};r.texture=texture;
    const [earth,cloudy]=await Promise.all([image(weak?'fly/earth-s.webp':'fly/earth.webp'),image('fly/clouds.webp')]);
    const scene=r.scene=new THREE.Scene,cam=r.cam=new THREE.PerspectiveCamera(32,1,.1,4000),U=r.U={haze:{value:0},eye:{value:cam.position}};
    // the globe, its clouds, the thin blue air around it, and the stars
    await breath();const sun=dir(62,20),flat_='varying vec2 q;varying vec3 n;void main(){q=uv;n=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
    const globe=new THREE.Mesh(new THREE.SphereGeometry(R,256,160),new THREE.ShaderMaterial({uniforms:{map:{value:texture(earth)},sun:{value:sun},...U},vertexShader:flat_,
      fragmentShader:'uniform sampler2D map;uniform vec3 sun,eye;uniform float haze;varying vec2 q;varying vec3 n;void main(){vec3 c=pow(texture2D(map,q).rgb,vec3(.78))*1.12;vec3 v=normalize(eye-n*100.);float l=smoothstep(-.12,.5,dot(n,sun)),r=1.-max(dot(n,v),0.);c*=mix(.05,1.,l);c+=vec3(.28,.52,.95)*pow(r,2.6)*(.15+.85*l)*(1.-haze);float d=length(n*100.-eye);c=mix(c,vec3(.74,.84,.92),haze*(1.-exp(-d*.07))*.75);gl_FragColor=vec4(c,1.);}'}));
    await breath();const cover=r.cover={value:1},clouds=r.clouds=new THREE.Mesh(new THREE.SphereGeometry(R*1.006,128,80),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{map:{value:texture(cloudy)},sun:{value:sun},cover},vertexShader:flat_,fragmentShader:'uniform sampler2D map;uniform vec3 sun;uniform float cover;varying vec2 q;varying vec3 n;void main(){float l=smoothstep(-.12,.5,dot(n,sun));gl_FragColor=vec4(vec3(mix(.08,1.,l)),texture2D(map,q).r*.85*cover);}'}));
    const glow=r.glow={value:1},air=r.air=new THREE.Mesh(new THREE.SphereGeometry(R*1.035,96,64),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.BackSide,blending:THREE.AdditiveBlending,uniforms:{glow},vertexShader:'varying vec3 n,v;void main(){n=normalize(position);vec4 m=modelViewMatrix*vec4(position,1.);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;n=normalize(normalMatrix*n);}',fragmentShader:'uniform float glow;varying vec3 n,v;void main(){float a=pow(clamp(-dot(n,v)*3.4,0.,1.),2.2);gl_FragColor=vec4(vec3(.3,.58,1.)*a*.9*glow,1.);}'}));
    let k=7;const rnd=()=>(k=k*16807%2147483647)/2147483647,S=[];for(let i=0;i<1400;i++){const z=rnd()*2-1,a=rnd()*6.283,q=Math.sqrt(1-z*z);S.push(q*Math.cos(a)*2500,z*2500,q*Math.sin(a)*2500)}
    const sg=new THREE.BufferGeometry;sg.setAttribute('position',new THREE.Float32BufferAttribute(S,3));const stars=r.stars=new THREE.Points(sg,new THREE.PointsMaterial({color:0xfff6e4,size:2,sizeAttenuation:false,transparent:true}));
    clouds.renderOrder=3;air.renderOrder=4;scene.add(stars,globe,clouds,air,new THREE.HemisphereLight(0xffffff,0x8fa3b5,.75));const lamp=r.lamp=new THREE.DirectionalLight(0xfff4e0,.75);scene.add(lamp,lamp.target);
    // the line of the flight; its shape is filled in at every start
    const n=r.n=240,LI=[],LS=[],LQ=[];for(let i=0;i<=n;i++){for(const s of[-1,1]){LS.push(s);LQ.push(i/n)}if(i<n)LI.push(i*2,i*2+1,i*2+2,i*2+2,i*2+1,i*2+3)}
    const lg=r.lg=new THREE.BufferGeometry;lg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*6+6),3));lg.setAttribute('dir',new THREE.BufferAttribute(new Float32Array(n*6+6),3));lg.setAttribute('side',new THREE.Float32BufferAttribute(LS,1));lg.setAttribute('q',new THREE.Float32BufferAttribute(LQ,1));lg.setIndex(LI);
    const done=r.done={value:0},line=new THREE.Mesh(lg,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{done,eye:U.eye},vertexShader:'attribute vec3 dir;attribute float side,q;uniform vec3 eye;uniform float done;varying float k,s;void main(){k=q;s=side;vec3 v=eye-position;vec3 p=position+normalize(cross(dir,v))*side*length(v)*(q<=done?.0032:.0018);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',fragmentShader:'uniform float done;varying float k,s;void main(){if(k>done){if(fract(k*60.)>.5)discard;gl_FragColor=vec4(1.,.98,.92,.75);}else gl_FragColor=vec4(1.,.8,.25,1.);}'}));line.renderOrder=5;line.frustumCulled=false;scene.add(line);
    r.craft=[jet(),heli()];r.pass=[jet(),heli()];for(const c of r.craft){c.o.traverse(m=>m.renderOrder=6);scene.add(c.o)}
    // the scene close to the eye: the machine passing the summit, and the clouds you fly through
    const near=r.near=new THREE.Scene;r.nearCam=new THREE.PerspectiveCamera(42,1,.1,400);near.add(r.pass[0].o,r.pass[1].o,new THREE.HemisphereLight(0xffffff,0x9fb4c8,.8));{const l=new THREE.DirectionalLight(0xffedd0,.8);l.position.set(-4,6,5);near.add(l)}
    r.puffs=[];const puff=[0,1].map(()=>{const c=make('canvas',{width:256,height:256}),g=c.getContext('2d');for(let i=0;i<34;i++){const a=rnd()*6.28,d=Math.sqrt(rnd())*62,x=128+Math.cos(a)*d*1.2,y=128+Math.sin(a)*d*.7,z=26+rnd()*38,q=g.createRadialGradient(x,y,0,x,y,z);q.addColorStop(0,'#ffffff44');q.addColorStop(1,'#ffffff00');g.fillStyle=q;g.fillRect(0,0,256,256)}const t=new THREE.CanvasTexture(c);junk.push(t);gl.initTexture(t);return t});
    for(let i=0;i<22;i++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:puff[i%2],transparent:true,depthWrite:false,depthTest:false,rotation:rnd()*6}));const a=rnd()*6.28;m.home=[Math.cos(a)*(1.2+rnd()*4.6),Math.sin(a)*(.8+rnd()*3),rnd()];m.scale.setScalar(5+rnd()*5);m.renderOrder=9;near.add(m);r.puffs.push(m)}
    junk.push(globe.geometry,clouds.geometry,air.geometry,sg,lg);return r}
  // a piece of land joins the globe when a flight needs it
  async function ground_(r,id){if(r.lands[id])return;await load(id==='alps'?'alpsdata.js':'nepalphoto.js');const D=id==='alps'?window.ALPSDATA:window.NEPALPHOTO;
    if(id==='alps'){const w=await image(r.weak?'fly/alps-s.webp':'fly/alps.webp');await breath();const a=r.around=land(ROUND,1,r.weak,r.texture(w),r.U);a.m.renderOrder=1;a.m.visible=false;r.scene.add(a.m)}
    const i=await image(r.weak?D.lite:D.img);await breath();const t=r.texture(i);await breath();const l=land(D,id==='alps'?1.9:2.7,r.weak,t,r.U);l.m.renderOrder=2;r.scene.add(l.m);await breath();r.lands[id]=l}
  // draw everything once, very small, so the graphics card has it all before the camera moves
  async function warm(r){r.gl.setPixelRatio(1);r.gl.setSize(32,32,false);r.cam.position.set(0,60,260);r.cam.lookAt(0,0,0);r.cam.updateMatrixWorld();
    for(const[s,c]of[[r.scene,r.cam],[r.near,r.nearCam]]){const kids=s.children.filter(o=>!o.isLight),was=kids.map(o=>o.visible),cull=[];s.traverse(o=>{cull.push([o,o.frustumCulled]);o.frustumCulled=false});
      for(const o of kids){for(const k of kids)k.visible=k===o;r.gl.render(s,c);await breath()}kids.forEach((o,i)=>o.visible=was[i]);for(const[o,f]of cull)o.frustumCulled=f}r.gl.clear()}
  async function ready(...ids){if(window.FLAT||!window.THREE)return null;for(;;){if(making){await making.catch(()=>{});continue}if(rig&&ids.every(i=>rig.lands[i]))return rig;
    making=(async()=>{const r=rig||await build();for(const i of ids)await ground_(r,i);await breath();await warm(r);rig=r})();try{await making}finally{making=null}}}
  const drop=()=>{const r=rig;if(!r)return;rig=null;for(const l of[...Object.values(r.lands),r.around].filter(Boolean))l.m.geometry.dispose();for(const j of r.junk)j.dispose();r.gl.dispose();r.gl.forceContextLoss()};

  let then=null; // what to open after landing, instead of the page of the place
  async function go(id,after){
    const top=!!window.WORLD&&document.getElementById('sheet').hidden&&!WORLD.taken()&&scrollY>(document.getElementById('open').offsetHeight-innerHeight)*.8;
    stop();then=after||null;const B=place(id);if(!B)return end(id);let A=place(top?'everest':window.HERE)||EVEREST;if(id==='nepal'&&A.id==='everest')A=ALPS;if(id==='alps'&&A.land==='alps')A=EVEREST;
    const a=dir(A.lon,A.lat),b=dir(B.lon,B.lat),W=Math.acos(clamp(a.dot(b),-1,1)),KMS=W*6371,far=A.land!==B.land;
    if(window.FLAT||!flights.on||matchMedia('(prefers-reduced-motion:reduce)').matches||!window.THREE||KMS<9)return end(id);
    // the screen over everything, with a ticket
    const box=make('div',{id:'fly',className:top?'glass':''}),white=make('i',{className:'cloudwall'}),count=make('b',{textContent:'0'}),below=make('p',{className:'below',textContent:'Boarding'}),names=[A,B].map(q=>make('b',{className:'spot',textContent:q.name}));
    below.setAttribute('role','status');const skip=make('button',{type:'button',className:'go',textContent:'Skip the flight',onclick:()=>arrive()});
    box.setAttribute('role','dialog');box.setAttribute('aria-label',`Flying from ${A.name} to ${B.name}`);
    box.append(...names,white,make('div',{className:'ticket'},make('p',{},make('small',{textContent:'From'}),make('strong',{textContent:A.name})),make('span',{textContent:'→'}),make('p',{},make('small',{textContent:'To'}),make('strong',{textContent:B.name})),make('p',{className:'km'},count,' km')),make('div',{className:'under'},below,skip));
    document.body.append(box);window.FLYING=true;document.body.classList.add('flying');skip.focus({preventScroll:true});
    const me=now={box,held:window.HOLD,raf:0},esc=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();cancel()}};addEventListener('keydown',esc,true);me.esc=esc;
    let r;try{r=await ready(...new Set([A.land,B.land]))}catch(e){console.error(e);return now===me&&arrive()}
    if(now!==me||!r)return;const{gl,scene,cam,near,nearCam,U,weak,puffs}=r;box.prepend(r.canvas);me.rig=r;window.HOLD=true; // the page below stands still, so the flight gets the whole graphics card
    const craft=r.craft[far?0:1],pass=r.pass[far?0:1];for(const l of[r.craft,r.pass])l.forEach((c,i)=>c.o.visible=i===(far?0:1));for(const l in r.lands)r.lands[l].m.visible=false;

    // the way: the shortest line over the globe, lifted in the middle
    const g0=r.lands[A.land].at(A.lon,A.lat),g1=r.lands[B.land].at(B.lon,B.lat),arc=W*R*(far?.055:.13);
    const ground=q=>a.clone().multiplyScalar(Math.sin((1-q)*W)/Math.sin(W)).addScaledVector(b,Math.sin(q*W)/Math.sin(W)).normalize(),way=q=>ground(q).multiplyScalar(R+mix(g0,g1,q)+.03+arc*Math.sin(Math.PI*clamp(q)));
    {const P=r.lg.attributes.position,D=r.lg.attributes.dir,n=r.n;for(let i=0;i<=n;i++){const q=i/n,p=way(q),t=way(Math.min(1,q+.002)).sub(way(Math.max(0,q-.002))).normalize();for(const s of[0,1]){P.setXYZ(i*2+s,p.x,p.y,p.z);D.setXYZ(i*2+s,t.x,t.y,t.z)}}P.needsUpdate=D.needsUpdate=true}
    let wide=1,tallS=1,half=[0,0];const size=()=>{wide=innerWidth;tallS=innerHeight;gl.setPixelRatio(Math.min(devicePixelRatio||1,weak?1.25:1.75,Math.sqrt((weak?1.1e6:2.6e6)/(wide*tallS)))*r.q);gl.setSize(wide,tallS,false);cam.aspect=nearCam.aspect=wide/tallS;nearCam.updateProjectionMatrix();half=names.map(l=>l.offsetWidth/2+8)};size();addEventListener('resize',size);me.size=size;
    const intro=top?3:0,LONG=far?12:Math.min(8,5+KMS/70),fit=km=>{const t=Math.tan(16*RAD);return Math.max(km*.94/(t*cam.aspect),km*.62/t)*KM/2},v=V(),x_=V(),y_=V(),z_=V(),m4=new THREE.Matrix4,sky_=new THREE.Color;
    const E0=a.clone().multiplyScalar(R+g0),E1=b.clone().multiplyScalar(R+g1);
    const label=(i,p,show)=>{const el=names[i];v.copy(cam.position).sub(p).normalize();const front=v.dot(i?b:a)>.02;v.copy(p).project(cam);const ok=show>.02&&front&&v.z<1&&Math.abs(v.x)<1.05&&Math.abs(v.y)<1.05;el.style.opacity=ok?show:0;if(ok)el.style.transform=`translate(${clamp((v.x/2+.5)*wide,half[i],wide-half[i]).toFixed(1)}px,${((.5-v.y/2)*tallS).toFixed(1)}px) translate(-50%,${far?-150:60}%)`};
    let said='',km=-1,wall=-1,beat=0;const tell=t=>{if(t!==said)below.textContent=said=t},wash=o=>{o=Math.round(o*200)/200;if(o!==wall){wall=o;white.style.opacity=o;white.style.visibility=o?'':'hidden'}};
    // clouds rush past the eye: p is how far through them you are
    const rush=(p,thick)=>{for(const m of puffs){const q=(m.home[2]+p*1.7)%1;m.position.set(m.home[0],m.home[1],-26+q*25.4);m.material.opacity=thick*Math.min(1,q*2.4)*Math.min(1,(1-q)*5);m.visible=m.material.opacity>.01}};
    const over=far?'':A.land==='alps'?'the Alps':'the hills and valleys of Nepal';

    function frame(t){ // t: seconds since the start
      if(t<intro){const k=t/intro;gl.setClearColor(0,0);gl.clear();const q=ease(k,0,1);
        nearCam.position.set(0,0,0);nearCam.lookAt(0,0,-1);pass.o.visible=true;pass.o.position.set(mix(-5.2,2.6,q)*Math.min(1,cam.aspect*.75),mix(-1.9,1.7,Math.pow(k,1.3)),mix(-3.2,-26,Math.pow(k,1.7)));pass.o.rotation.set(.16,-.42+k*.12,-.3+.24*k,'YXZ');pass.step(t);rush(k,ease(k,.42,.85));gl.render(near,nearCam);
        wash(ease(k,.7,.98));tell(far?'Up and away':'Up and over the ridge');return true}
      if(!me.out){me.out=true;box.className='';pass.o.visible=false}
      const u=clamp((t-intro)/LONG),p=ease(u,.08,far?.9:.88),bell=ease(u,0,far?.46:.47)*(1-ease(u,far?.54:.53,1)),D0=fit(A.d),D1=fit(B.d),DM=Math.max(far?Math.max(305,305*Math.min(1.35,1.15/cam.aspect)):fit(Math.max(120,KMS*2.1)),D0*1.05,D1*1.05),D=Math.exp(mix(mix(Math.log(D0),Math.log(D1),ease(u,.2,.8)),Math.log(DM),bell));
      const f=ground(p),base=R+mix(g0,g1,p)*.7,el=mix(far?.86:.7,far?1.18:.92,bell),az=far?(b.x<a.x?.18:-.18)*Math.sin(Math.PI*u):.5*Math.sin(Math.PI*u),north=V(0,1,0).addScaledVector(f,-f.y).normalize(),east=north.clone().cross(f).normalize();
      const focus=f.clone().multiplyScalar(base);if(far)focus.lerp(ground(.5).multiplyScalar(R*.65),bell*bell*bell*.45);
      cam.position.copy(focus).addScaledVector(f,Math.sin(el)*D).addScaledVector(north,-Math.cos(el)*Math.cos(az)*D).addScaledVector(east,Math.cos(el)*Math.sin(az)*D);cam.up.copy(f);cam.near=D*.04;cam.far=D+3200;cam.updateProjectionMatrix();cam.lookAt(focus);cam.updateMatrixWorld();
      U.haze.value=1-clamp(Math.log(D/8)/Math.log(12));const N=r.lands.nepal,L=r.lands.alps;if(N&&(far||A.land==='nepal')){N.show.value=1-ease(D,40,190);N.m.visible=N.show.value>.01}if(L&&(far||A.land==='alps')){L.show.value=1-ease(D,20,90);L.m.visible=L.show.value>.01}if(r.around){r.around.show.value=L.m.visible||far?1-ease(D,60,220):0;r.around.m.visible=r.around.show.value>.01&&(far||A.land==='alps')}
      r.cover.value=ease(D,14,60);r.clouds.visible=r.cover.value>.01;r.clouds.rotation.y=t*.0015;r.glow.value=ease(D,30,160);r.air.visible=r.glow.value>.01;r.stars.material.opacity=ease(D,40,180);r.stars.visible=D>40;
      const sky=ease(D,6,80);gl.setClearColor(sky_.setRGB(mix(.62,.012,sky),mix(.78,.02,sky),mix(.92,.055,sky)),1);gl.clear();
      // the machine sits on the line and looks where it is going
      const at=way(p),q1=clamp(p,.004,.996),t1=way(Math.min(1,q1+.003)),t0=way(Math.max(0,q1-.003));z_.copy(t0).sub(t1).normalize();y_.copy(at).normalize();x_.crossVectors(y_,z_).normalize();y_.crossVectors(z_,x_);m4.makeBasis(x_,y_,z_);craft.o.quaternion.setFromRotationMatrix(m4);
      const big=cam.position.distanceTo(at)*(far?.038:.034)*(cam.aspect<.8?1.35:1);craft.o.scale.setScalar(big);craft.o.position.copy(at).addScaledVector(f,big*(far?.35:.75));craft.step(t);r.lamp.position.copy(cam.position);r.lamp.target.position.copy(focus);
      r.done.value=p;gl.render(scene,cam);
      const s=t-intro,late=(1-u)*LONG,thick=Math.max(1-ease(s,.5,1.7),1-ease(late,.15,1.1));if(thick>.01){rush(s<3?s*.33:1-late*.33,thick);gl.clearDepth();gl.render(near,nearCam)}
      wash(Math.max(1-ease(s,.05,1),1-ease(late,.02,.75)));
      label(0,E0,far?ease(D,12,40):1-ease(u,.75,.9));label(1,E1,far?ease(D,12,40):ease(u,.15,.3));
      if(beat++%4===0||u>=1){const n=Math.round(KMS*p);if(n!==km)count.textContent=(km=n).toLocaleString('en-US');const w=A.land==='nepal'?p:1-p;tell('Below you: '+(over||(p<.015?A.name:p>.985?B.name:([...BELOW].reverse().find(q=>q[0]<=w+.001)||BELOW[0])[1])).replace(/^The /,'the '))}
      if(beat%12===1)window.WORLD?.mood?.(far?{plane:.55*Math.sin(Math.PI*clamp(u,.05,.95))+.1,wind:.25}:{plane:.45,wind:.35});return u<1}
    me.frame=frame;me.total=intro+LONG;if(window.FLYHOLD)return;
    if(top)document.getElementById('view').animate([{transform:'none'},{transform:'scale(1.3) translate(-4%,5%)'}],{duration:intro*1000,easing:'cubic-bezier(.5,0,.8,.6)',fill:'forwards'}).id='takeoff';
    // slow computers get fewer pixels, never fewer pictures a second
    let last=0,t=0,avg=1/60,sum=0,n=0;const loop=q=>{if(now!==me)return;me.raf=requestAnimationFrame(loop);if(!last){last=q;frame(0);return}const ms=q-last;last=q;avg+=(Math.min(.05,ms/1000)-avg)*.25;t+=avg;
      if(ms<200){sum+=ms;if(++n===14){if(sum/n>21&&r.q>.5){r.q=Math.max(.5,r.q*.8);size()}sum=n=0}}
      if(frame(t)===false)arrive()};me.raf=requestAnimationFrame(loop);

    function arrive(){if(now!==me)return;cancelAnimationFrame(me.raf);if(me.landed)return;me.landed=true;white.style.opacity=1;white.style.visibility='';end(id)}
    function cancel(){if(now!==me)return;stop();history.length>1?history.back():end(id)}
  }
  function stop(on){const me=now;if(!me)return;now=null;window.FLYING=false;cancelAnimationFrame(me.raf);removeEventListener('keydown',me.esc,true);if(me.size)removeEventListener('resize',me.size);if(!on){window.HOLD=me.held;window.WORLD?.mood?.(null)}
    document.getElementById('view').getAnimations().forEach(a=>a.id==='takeoff'&&a.cancel());if(!on)document.body.classList.remove('flying');me.box.classList.add('done');setTimeout(()=>{me.box.remove();if(rig?.weak&&!now)drop()},700);window.dispatchEvent(new Event('sheet'))}
  // open the page the flight goes to under the clouds, wait until it is really there, then let the clouds go.
  // The flight itself does not stay in the browser's history
  async function end(id){if(then){const me=now,next=then;then=null;window.FLYING=false;const up=next();await Promise.race([up,new Promise(r=>setTimeout(r,15000))]);if(me&&now===me)stop(true);return}const me=now,till=async(f,ms)=>{const s=performance.now();while(performance.now()-s<ms&&!f())await new Promise(r=>setTimeout(r,40))},visit=id.startsWith('v_'),home=id==='nepal'||id==='everest';
    const to=home?location.pathname+location.search:id==='alps'?'#trails':visit?'#visit-'+id.slice(2):'#trail-'+id;if(id==='alps')try{sessionStorage.setItem('land','alps')}catch{}
    try{history.replaceState(null,'',to)}catch{location.hash=home?'climb':to.slice(1)}window.FLYING=false;if(visit)window.HOLD=me?me.held:window.HOLD;if(home)window.climbTo?.(8849,true);window.openPage();
    if(!me)return;if(visit)await till(()=>document.body.classList.contains('walking'),7000);else if(id==='alps')await till(()=>document.querySelector('.atlas.ready'),2500);else if(!home)await Promise.race([document.querySelector('#sheet .hero img')?.decode?.().catch(()=>{}),new Promise(r=>setTimeout(r,900))]);
    await new Promise(r=>setTimeout(r,120));if(now===me)stop()}
  return{go,stop,ready,place,PLACES,get now(){return now},get rig(){return rig}};
})();
