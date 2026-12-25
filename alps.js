// © 2026 Subash Hamal. All rights reserved, see LICENSE.txt
// The maps on the trails page: a piece of the Alps, Nepal, or Sicily, as a small 3D model with a round photo standing on every hike.
// alpsMap(box,{land:'alps',focus:'schrecksee'}) fills a box. Without focus it shows all hikes there. It draws only while something moves.
// A hike without lon and lat has no pin.
function alpsMap(box,{focus=null,land='alps'}={}){
  const big=land==='nepal',D={nepal:window.NEPALPHOTO,alps:window.ALPSDATA,sicily:window.SICILYDATA}[land],isle=land==='sicily',mid=[(D.W+D.E)/2,(D.S+D.N)/2],kx=111.32*Math.cos(mid[1]*Math.PI/180),ky=111.2,TALL=big?5:1.9;
  const X=lon=>(lon-mid[0])*kx,Z=lat=>-(lat-mid[1])*ky,w=(D.E-D.W)*kx,d=(D.N-D.S)*ky,still=matchMedia('(prefers-reduced-motion:reduce)').matches,weak=typeof LOOK!=='undefined'&&LOOK.weak;
  const raw=Uint8Array.from(atob(D.h),c=>c.charCodeAt(0)),hs=new Uint16Array(raw.buffer),alt=m=>Math.max(0,m-(big?60:isle?0:450))/1000*TALL;
  const at=(lon,lat)=>{const i=Math.round((lon-D.W)/(D.E-D.W)*(D.nx-1)),j=Math.round((D.N-lat)/(D.N-D.S)*(D.ny-1));return alt(hs[j*D.nx+i]*D.step)};
  const pins=HIKES.filter(h=>h.land===land&&h.lon).map(h=>{const a=make('a',{className:'pin'+(h.id===focus?' here':''),href:'#trail-'+h.id},make('img',{src:h.dir+h.face+'-s.webp',alt:'',width:56,height:56}),make('b',{textContent:h.name}));
    if(h.id===focus){a.setAttribute('aria-current','true')}box.append(a);return{a,h,x:X(h.lon),y:at(h.lon,h.lat),z:Z(h.lat)}});
  let gl=null;
  try{if(!window.WebGLRenderingContext)throw 0;gl=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})}catch{gl=null}
  if(!gl){ // no 3D here: the photo from straight above, with the same pins
    box.classList.add('flatmap');box.prepend(make('img',{className:'ground',src:D.lite,alt:(big?'Nepal':isle?'Catania and Etna':'The Alps between the Allgäu and the Inn')+', seen from space'}));box.style.aspectRatio=w/d;
    for(const p of pins){p.a.style.left=(p.x/w+.5)*100+'%';p.a.style.top=(p.z/d+.5)*100+'%'}return()=>{}}
  gl.outputEncoding=THREE.LinearEncoding;gl.setPixelRatio(Math.min(devicePixelRatio||1,weak?1.5:2));box.prepend(gl.domElement);gl.domElement.setAttribute('aria-hidden','true');
  const scene=new THREE.Scene,cam=new THREE.PerspectiveCamera(32,1,big?8:1,big?5000:900),junk=[];
  // the ground
  const s=weak?2:1,nx=Math.floor((D.nx-1)/s)+1,ny=Math.floor((D.ny-1)/s)+1,P=new Float32Array(nx*ny*3),U=new Float32Array(nx*ny*2),I=new Uint32Array((nx-1)*(ny-1)*6);
  for(let j=0,k=0;j<ny;j++)for(let i=0;i<nx;i++,k++){const u=i*s/(D.nx-1),v=j*s/(D.ny-1);P[k*3]=(u-.5)*w;P[k*3+1]=alt(hs[j*s*D.nx+i*s]*D.step);P[k*3+2]=(v-.5)*d;U[k*2]=u;U[k*2+1]=1-v}
  for(let j=0,k=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=j*nx+i;I[k++]=a;I[k++]=a+nx;I[k++]=a+1;I[k++]=a+1;I[k++]=a+nx;I[k++]=a+nx+1}
  const ground=new THREE.BufferGeometry;ground.setAttribute('position',new THREE.BufferAttribute(P,3));ground.setAttribute('uv',new THREE.BufferAttribute(U,2));ground.setIndex(new THREE.BufferAttribute(I,1));
  const night=document.documentElement.hasAttribute('data-night'),tex=new THREE.Texture,mat=new THREE.MeshBasicMaterial({map:tex,color:night?0xaab4cc:0xffffff});tex.anisotropy=gl.capabilities.getMaxAnisotropy();
  scene.add(new THREE.Mesh(ground,mat));junk.push(ground,mat,tex);
  // the cut edge, in layers of rock
  const V=[],C=[],J=[],low=big?-20:-3.2,top=new THREE.Color(night?0x5b5348:0x8d7c66),bot=new THREE.Color(night?0x2b2723:0x4b4137);
  const edge=(list)=>{for(let q=0;q<list.length;q++){const k=list[q]*3,b=V.length/3;V.push(P[k],P[k+1],P[k+2],P[k],low,P[k+2]);C.push(top.r,top.g,top.b,bot.r,bot.g,bot.b);if(q)J.push(b-2,b-1,b,b,b-1,b+1)}};
  const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));edge(seq(nx,i=>(ny-1)*nx+i));edge(seq(nx,i=>nx-1-i));edge(seq(ny,j=>(ny-1-j)*nx+nx-1));edge(seq(ny,j=>j*nx));
  const side=new THREE.BufferGeometry;side.setAttribute('position',new THREE.Float32BufferAttribute(V,3));side.setAttribute('color',new THREE.Float32BufferAttribute(C,3));side.setIndex(J);const sm=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide});scene.add(new THREE.Mesh(side,sm));junk.push(side,sm);

  // the camera walks around a point
  const me=pins.find(p=>p.h.id===focus),view={x:0,y:0,z:0,az:0,el:.72,r:120};let to={...view},W=1,H=1,raf=0,last=0,seen=true,ready=false,held=false,gone=false;
  const fit=()=>{const t=Math.tan(16*Math.PI/180),a=W/H;return Math.max(w*.47/(t*a)+d*(a<1.2?.12:.27),d*.5/t)};
  const home=()=>{const far=fit();Object.assign(to,me?{x:me.x,y:me.y*.8,z:me.z,az:me.h.az||0,el:big?.62:isle?.4:.5,r:(W<560?34:30)*(big?8:isle?1.7:1)}:{x:0,y:0,z:(W<560?-4:-3)*(big?7:1),az:0,el:W<560?1.02:.86,r:far});if(!ready||still)Object.assign(view,to,me&&!still?{x:0,y:0,z:0,az:0,el:.85,r:far}:{r:still?to.r:to.r*1.12})};
  const v=new THREE.Vector3;
  function draw(){const c=Math.cos(view.el);cam.position.set(view.x+Math.sin(view.az)*c*view.r,view.y+Math.sin(view.el)*view.r,view.z+Math.cos(view.az)*c*view.r);cam.lookAt(view.x,view.y,view.z);cam.updateMatrixWorld();gl.render(scene,cam);
    const on=[];for(const p of pins){v.set(p.x,p.y,p.z).project(cam);const x=(v.x+1)/2*W,y=(1-v.y)/2*H,ok=v.z<1&&x>-20&&x<W+20&&y>30&&y<H+20;p.a.style.visibility=ok?'':'hidden';if(ok)on.push({p,x,y,z:v.z,w:p.w})}
    // photos that would cover each other stand on a longer pole
    on.sort((a,b)=>b.y-a.y);const put=[];for(const o of on){let up=16;for(let n=0;n<8;n++){const hit=put.find(q=>Math.abs(q.x-o.x)<(q.w+o.w)/2+4&&Math.abs((q.y-q.up)-(o.y-up))<o.p.h2+4);if(!hit)break;up=o.y-(hit.y-hit.up)+o.p.h2+5}o.up=Math.max(16,Math.min(up,Math.max(16,o.y-o.p.h2-4)));const half=o.w/2+4,ax=o.x;let shift=Math.max(half-o.x,Math.min(0,W-half-o.x));o.x+=shift;
      const near=put.find(q=>Math.abs(q.x-o.x)<(q.w+o.w)/2+4&&Math.abs((q.y-q.up)-(o.y-o.up))<o.p.h2);if(near){const move=(o.x<near.x?-1:1)*((near.w+o.w)/2+5-Math.abs(near.x-o.x));const nx=Math.max(half,Math.min(W-half,o.x+move));shift+=nx-o.x;o.x=nx}o.ax=ax;put.push(o);o.p.a.style.transform=`translate(${o.ax.toFixed(1)}px,${o.y.toFixed(1)}px)`;o.p.a.style.setProperty('--up',o.up.toFixed(1)+'px');o.p.a.style.setProperty('--side',shift.toFixed(1)+'px');o.p.a.style.zIndex=Math.round(o.y)+(o.p.h.id===focus?2000:0)}}
  const size=()=>{W=box.clientWidth;H=box.clientHeight;if(!W||!H)return;gl.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();for(const p of pins){const q=p.a.lastChild;p.w=Math.max(q.offsetWidth,p.a.firstChild.offsetWidth);p.h2=q.offsetHeight+(p.a.firstChild.offsetHeight?p.a.firstChild.offsetHeight-6:2)}home();if(ready){Object.assign(view,to);draw()}};
  const loop=now=>{raf=0;if(gone||!seen)return;const dt=Math.min(.05,(now-last)/1000||.016);last=now;const k=1-Math.exp(-dt*(held?14:2.6));let go=0;for(const q in view){const e=to[q]-view[q];view[q]+=e*k;go+=Math.abs(e)*(q==='az'||q==='el'?60:1)}
    draw();if(go>(big?.3:.05)||held)wake()};
  const wake=()=>{if(!raf&&seen&&ready&&!gone)raf=requestAnimationFrame(loop)};
  const zoom=f=>{const far=fit();to.r=Math.max(big?110:16,Math.min(far*1.1,to.r*f));if(to.r>far*.8&&!me){to.x=to.y=to.z=0}wake()};
  // drag to turn; on a phone, up and down still scrolls the page
  let px=0,py=0;const c=gl.domElement;
  c.onpointerdown=e=>{held=true;px=e.clientX;py=e.clientY;c.setPointerCapture(e.pointerId);last=performance.now();wake()};
  c.onpointermove=e=>{if(!held)return;to.az-=(e.clientX-px)*.006;if(e.pointerType==='mouse')to.el=Math.max(.25,Math.min(1.45,to.el+(e.clientY-py)*.005));px=e.clientX;py=e.clientY;wake()};
  c.onpointerup=c.onpointercancel=c.onlostpointercapture=()=>{held=false};
  const key=(t,l,f)=>{const b=make('button',{type:'button',textContent:t,onclick:f});b.setAttribute('aria-label',l);return b};
  box.append(make('div',{className:'mapkeys'},key('+','Closer',()=>zoom(.72)),key('−','Further away',()=>zoom(1.4)),key('↺','Turn left',()=>{to.az-=.5;wake()}),key('↻','Turn right',()=>{to.az+=.5;wake()})));
  const ro=new ResizeObserver(size);ro.observe(box);const io=new IntersectionObserver(([e])=>{seen=e.isIntersecting;last=performance.now();if(seen)wake()});io.observe(box);
  const im=new Image;im.onload=()=>{if(gone)return;tex.image=im;tex.needsUpdate=true;tex.minFilter=THREE.LinearMipmapLinearFilter;size();ready=true;box.classList.add('ready');draw();last=performance.now();wake()};im.src=weak?D.lite:D.img;
  box.MAP={view,to,draw,pins};
  return()=>{gone=true;cancelAnimationFrame(raf);ro.disconnect();io.disconnect();for(const j of junk)j.dispose();gl.dispose();gl.forceContextLoss()}}
