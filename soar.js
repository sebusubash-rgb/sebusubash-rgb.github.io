// © 2026 Subash Hamal. All rights reserved, see LICENSE.txt
// Free flight over the real land: Nepal from Pokhara, or the Alps. Opened by #soar, #soar-alps, #soar-<hike id> and #soar-v_<3D place>.
// Flying low over a place or a hike lands there and opens it (#visit-..., #trail-...).
// REAL: heights (SRTM and others, AWS Terrain Tiles), ground photos (Sentinel-2), where every place, hike and summit is, the curve of the Earth.
// NOT REAL: mountains are 1.3 times taller, you are much faster than a real glider, thermals, clouds, birds and wind are invented.
// 1 unit = 1 km. x is east, z is south. The land comes in two layers: one rough far ground, and sharp tiles of 0.25 degrees around you
// (files in soar/, made by scripts-soar). Phones get smaller photos, fewer triangles and fewer tiles.
const SOAR=(()=>{
  const TALL=1.3,RAD=Math.PI/180,EARTH=12742,{sin,cos,abs,min,max,hypot,floor,sqrt,exp,PI,atan2}=Math,clamp=(x,a=0,b=1)=>max(a,min(b,x)),mix=(a,b,k)=>a+(b-a)*k,ease=(x,a,b)=>{const k=clamp((x-a)/(b-a));return k*k*(3-2*k)},near0=(a,k,dt)=>a*exp(-k*dt);
  const LAND={
    nepal:{key:'n',name:'Nepal',start:{lon:83.9486,lat:28.2439,up:.22,yaw:0,say:'You just ran off the hill of Sarangkot, above Pokhara.'},
      peaks:[['Annapurna I',83.8203,28.5956,8091],['Annapurna South',83.8061,28.5181,7219],['Machhapuchhre',83.9492,28.495,6993],['Annapurna II',84.1214,28.5353,7937],['Dhaulagiri',83.4875,28.6983,8167],['Manaslu',84.5597,28.5497,8163],['Langtang Lirung',85.517,28.2563,7227],['Shishapangma',85.7797,28.3525,8027],['Gauri Shankar',86.3361,27.965,7134],['Cho Oyu',86.6608,28.0942,8188],['Everest',86.925,27.9881,8849],['Lhotse',86.9333,27.9617,8516],['Makalu',87.0883,27.8892,8485],['Ama Dablam',86.8614,27.8614,6812]]},
    alps:{key:'a',name:'the Alps',start:{lon:11.318,lat:47.622,up:.35,yaw:PI,say:'You just ran off the Herzogstand. The lake below is the Walchensee.'},
      peaks:[['Zugspitze',10.9853,47.4211,2962],['Birkkarspitze',11.4375,47.4111,2749],['Hochvogel',10.4372,47.3803,2592],['Wendelstein',12.0122,47.7036,1838],['Benediktenwand',11.4653,47.6531,1800]]}};
  // ---------- files
  const got={},far={};
  window.SOARBLOCK=(id,photo,list)=>{for(const[i,j,n,b]of list)got[id[0]+'_'+i+'_'+j]={n,b,photo}}; // four tiles in one file, with one photo
  window.SOARFAR=(k,d)=>{far[k]=d};
  // heights are stored as small differences and packed: unpack them again
  async function unpack(b,nx,ny){const d=Uint8Array.from(atob(b),c=>c.charCodeAt(0)),z=new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()),N=nx*ny,h=new Uint16Array(N);
    for(let j=0,k=0;j<ny;j++)for(let i=0;i<nx;i++,k++){const v=z[k]|z[k+N]<<8,e=v&1?-(v+1)/2:v/2;h[k]=e+(i&&j?h[k-1]+h[k-nx]-h[k-nx-1]:i?h[k-1]:j?h[k-nx]:0)}return h}
  const image=async(src,cut)=>{const how={premultiplyAlpha:'none'};if(cut){const i=new Image;i.decoding='async';i.src=src;await i.decode();return createImageBitmap(i,...cut,how)}try{const r=await fetch(src);if(!r.ok)throw 0;return await createImageBitmap(await r.blob(),how)}catch{const i=new Image;i.decoding='async';i.src=src;await i.decode();try{return await createImageBitmap(i,how)}catch{return i}}};
  const css=()=>load['soar.css']??=new Promise(ok=>{const l=make('link',{rel:'stylesheet',href:'soar.css'});l.onload=l.onerror=ok;document.head.append(l)});
  let now=null,left=null; // the flight that is on, and where the last one ended

  // ---------- the two machines, in metres, nose along -z
  function part(o,g,c,x=0,y=0,z=0,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0){const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.rotation.set(rx,ry,rz);o.add(m);return m}
  const G=()=>({ball:new THREE.SphereGeometry(1,16,12),box:new THREE.BoxGeometry(1,1,1),tube:new THREE.CylinderGeometry(1,1,1,12)});
  function glider(){const o=new THREE.Group,wing=new THREE.Group,{ball,box,tube}=G();o.add(wing);
    // the wing: an arch of cells, open at the front, with a curved top
    const P=[],C=[],I=[],n=36,m=7,col=q=>{const a=abs(q);return new THREE.Color(a>.86?'#1f3f8f':a>.8?'#fbfaf5':a>.3&&a<.36?'#fbfaf5':a<.07?'#f4c430':'#d02a35')};
    for(const top of[1,0])for(let i=0;i<=n;i++){const q=i/n*2-1,a=q*1.02,ch=2.5*sqrt(max(.05,1-q*q*.86)),puff=1+.13*abs(sin(i*PI/1));for(let j=0;j<=m;j++){const u=j/m,th=(top?.34:-.06)*sin(PI*pow(u,.55))*ch/2.5*puff+(i%2?0:-.05*top),R=5.4+th;P.push(sin(a)*R,cos(a)*R-5.4+5.9,(u-.35)*ch);const c=col(q).multiplyScalar((top?1.08:.95)*(i%2?1:.9));C.push(c.r,c.g,c.b)}}
    const w=m+1,half=(n+1)*w;for(let s=0;s<2;s++)for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=s*half+i*w+j;I.push(a,a+1,a+w,a+w,a+1,a+w+1)}
    const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();wing.add(new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})));
    const L=[];for(let i=2;i<n;i+=4)for(const u of[.12,.62]){const q=i/n*2-1,a=q*1.02,ch=2.5*sqrt(1-q*q*.86);L.push(sin(a)*5.36,cos(a)*5.36+.5,(u-.35)*ch,sign(q)*.24,.42,-.02)}
    const lg=new THREE.BufferGeometry;lg.setAttribute('position',new THREE.Float32BufferAttribute(L,3));wing.add(new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0x2a2f36,transparent:true,opacity:.55})));
    // the pilot, sitting in the harness
    const p=new THREE.Group;o.add(p);part(p,ball,'#2b3a4c',0,-.12,.16,.27,.3,.42);part(p,ball,'#c8202f',0,.2,.02,.21,.3,.17);part(p,ball,'#c99873',0,.56,-.02,.115,.14,.12);part(p,ball,'#fbfaf5',0,.62,.02,.145,.13,.155);
    for(const s of[-1,1]){part(p,tube,'#c8202f',s*.24,.46,-.03,.045,.42,.045,0,0,-s*.32);part(p,ball,'#c99873',s*.31,.68,-.03,.055,.06,.055);part(p,tube,'#39434e',s*.1,-.2,-.38,.075,.62,.075,1.35);part(p,box,'#6b4a32',s*.1,-.17,-.74,.1,.2,.1)}
    return{o,far:21,up:7.6,step(t,s){wing.rotation.z=s.roll*.12+sin(t*.9)*.012;wing.rotation.x=sin(t*.7)*.014-s.dive*.05;p.rotation.z=-s.roll*.1+sin(t*.9+1)*.02;p.rotation.x=sin(t*.7+.6)*.025}}}
  const pow=Math.pow,sign=Math.sign;
  function drone(){const o=new THREE.Group,{ball,box,tube}=G(),W='#eef0ee',D='#262c33',R=[];part(o,ball,W,0,0,0,.34,.17,.5);part(o,box,D,0,.02,.36,.3,.1,.24);part(o,ball,D,0,-.14,-.4,.12,.12,.12);part(o,ball,'#4c86b8',0,-.14,-.5,.06,.06,.04);
    for(const x of[-1,1])for(const z of[-1,1]){part(o,tube,W,x*.42,.04,z*.36,.045,.72,.045,PI/2,0,0).rotation.set(PI/2,0,-x*z*.95+(z>0?0:0));part(o,tube,D,x*.72,.12,z*.6,.07,.18,.07);part(o,ball,z<0?'#ff5a4a':'#5ad27a',x*.72,-.01,z*.6,.045,.045,.045);
      const r=new THREE.Group;r.position.set(x*.72,.23,z*.6);o.add(r);part(r,box,D,0,0,0,.92,.012,.06);const c=new THREE.Mesh(new THREE.CircleGeometry(.46,28),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}));c.rotation.x=-PI/2;r.add(c);R.push([r,x*z])}
    return{o,far:4.6,up:1.25,step(t,s){for(const[r,d]of R)r.rotation.y=t*31*d;o.position.y=sin(t*1.7)*.05}}}

  // ---------- shaders
  const HEAD='uniform vec3 eye,sunD,sunC,ambC,fogC,fogS;uniform float haze;vec3 air(vec3 c,vec3 w){vec3 v=w-eye;float d=length(v);v/=d;float thin=exp(-max(0.,(w.y+eye.y)*.5-1.)*.16);float f=1.-exp(-d*haze*thin);float s=pow(max(dot(v,sunD),0.),5.);return mix(c,mix(fogC,fogS,s*.75),f);}';
  const BEND='uniform vec3 eye;vec3 bend(vec3 p){vec2 d=p.xz-eye.xz;p.y-=dot(d,d)/12742.;return p;}';
  const landVS=BEND+'attribute float sink;attribute vec3 nor;uniform vec4 box;varying vec2 q;varying vec3 w,n;void main(){vec3 p=position;q=(p.xz-box.xy)/box.zw;w=bend(p);w.y-=sink*3.;n=nor;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}';
  const landFS=rich=>HEAD+`uniform sampler2D map,grain;uniform float time,cover;varying vec2 q;varying vec3 w,n;
    void main(){vec3 c=texture2D(map,q).rgb;vec2 u=w.xz+w.y*vec2(.8,.6);vec3 m=normalize(n);float d=length(w-eye);
      float snow=smoothstep(.62,.85,min(c.r,min(c.g,c.b)));
      float near_=1.-smoothstep(1.5,11.,d);if(near_>.0){float g=texture2D(grain,u*2.3).r*.5+texture2D(grain,u*9.7).g*.5;${rich?'g=mix(g,texture2D(grain,u*37.).r,.45*(1.-smoothstep(.4,2.5,d)));':''}c*=1.+(g-.5)*near_*mix(1.05,.25,snow);}
      float l=max(dot(m,sunD),0.),flat_=max(sunD.y,.12);vec3 lit=ambC*(.72+.28*m.y)+sunC*mix(flat_,l,.8);
      ${rich?'float sh=texture2D(grain,w.xz*.012+vec2(time*.0016,0.)).b;lit*=1.-.26*cover*smoothstep(.52,.66,sh)*(1.-smoothstep(4.,7.5,w.y));':''}
      vec3 o=c*lit;
      float wet=smoothstep(.9985,.9998,m.y)*smoothstep(.02,.1,c.b-c.r)*(1.-smoothstep(.42,.6,c.b));
      if(wet>.01){vec3 v=normalize(w-eye);vec2 r=(texture2D(grain,w.xz*3.1+time*.013).rg-.5)*.07;vec3 k=normalize(vec3(r.x,1.,r.y));float f=pow(1.-max(-dot(v,k),0.),3.);o=mix(o,mix(ambC*.7,fogC,.6),wet*(.12+.6*f));o+=sunC*pow(max(dot(reflect(v,k),sunD),0.),180.)*wet*1.3;}
      gl_FragColor=vec4(air(o,w),1.);}`;
  const skyFS='uniform vec3 top,mid,low,fogC,fogS,sunD,sunC;uniform float stars,moon;varying vec3 v;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}void main(){vec3 d=normalize(v);float y=d.y;vec3 c=mix(fogC,low,smoothstep(-.01,.09,y));c=mix(c,mid,smoothstep(.05,.3,y));c=mix(c,top,smoothstep(.25,.85,y));float s=max(dot(d,sunD),0.);c=mix(c,fogS,pow(s,5.)*.75*(1.-smoothstep(.0,.35,y)));c+=sunC*(pow(s,24.)*.12+pow(s,300.)*.35)*(1.-stars*.7)+vec3(1.,.97,.88)*smoothstep(.99965,.9998,s)*(moon>.5?.85:1.6);if(stars>.3&&y>.02){vec3 g=floor(d*210.);float r=h(g);c+=vec3(.9,.93,1.)*step(.9976,r)*stars*smoothstep(.02,.2,y)*fract(r*917.)*(1.-smoothstep(.2,.5,length(fract(d*210.)-.5)));}gl_FragColor=vec4(c,1.);}';

  // ---------- the triangles of a tile, shared by all tiles of the same size. A curtain hangs from the edge, so no gap can show
  const IDX=new Map;
  function index(n,s){const key=n+'/'+s;let a=IDX.get(key);if(a)return a;const I=[],N=n*n;for(let j=0;j<n-1;j+=s)for(let i=0;i<n-1;i+=s){const k=j*n+i;I.push(k,k+s*n,k+s,k+s,k+s*n,k+s*n+s)}
    for(let e=0;e<4;e++)for(let i=0;i<n-1;i+=s){const top=q=>e===0?q:e===1?(n-1)*n+q:e===2?q*n:q*n+n-1,a=top(i),b=top(i+s),c=N+e*n+i,d=c+s;e===0||e===3?I.push(a,b,c,b,d,c):I.push(a,c,b,b,c,d)}
    a=new THREE.BufferAttribute(N+4*n>65535?new Uint32Array(I):new Uint16Array(I),1);IDX.set(key,a);return a}
  function surface(h,nx,ny,x0,z0,dx,dz,up,skirt){const N=nx*ny,X=N+(skirt?4*nx:0),P=new Float32Array(X*3),M=new Int8Array(X*4),kx=up/(2*dx),kz=up/(2*dz);
    for(let j=0,k=0;j<ny;j++)for(let i=0;i<nx;i++,k++){P[k*3]=x0+i*dx;P[k*3+1]=h[k]*up;P[k*3+2]=z0+j*dz;const a=(h[i?k-1:k]-h[i<nx-1?k+1:k])*kx*(i&&i<nx-1?1:2),b=(h[j?k-nx:k]-h[j<ny-1?k+nx:k])*kz*(j&&j<ny-1?1:2),l=127/sqrt(a*a+b*b+1);M[k*4]=a*l;M[k*4+1]=l;M[k*4+2]=b*l}
    if(skirt)for(let e=0;e<4;e++)for(let i=0;i<nx;i++){const k=e===0?i:e===1?(ny-1)*nx+i:e===2?i*nx:i*nx+nx-1,o=N+e*nx+i;P[o*3]=P[k*3];P[o*3+1]=P[k*3+1]-2.2;P[o*3+2]=P[k*3+2];for(let c=0;c<3;c++)M[o*4+c]=M[k*4+c]}
    const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('nor',new THREE.BufferAttribute(M,4,true));return g}

  async function rig(land){
    const S=LAND[land],weak=typeof LOOK!=='undefined'&&LOOK.weak,canvas=make('canvas',{}),gl=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});canvas.setAttribute('aria-hidden','true');
    gl.outputEncoding=THREE.LinearEncoding;gl.autoClear=false;gl.setPixelRatio(1);
    const k=S.key,junk=[],r={land,S,weak,gl,canvas,junk,q:1,tiles:new Map,busy:0,detail:1,cut:0};
    const texture=(i,mip=true)=>{const t=new THREE.Texture(i);t.flipY=false;t.anisotropy=min(weak?4:8,gl.capabilities.getMaxAnisotropy());t.generateMipmaps=mip;t.minFilter=mip?THREE.LinearMipmapLinearFilter:THREE.LinearFilter;t.needsUpdate=true;gl.initTexture(t);i.close?.();return t};r.texture=texture;
    const pic=image(`soar/far_${k}${weak?'_s':''}.webp`);await load(`soar/far_${k}.js`);const D=far[k],F=r.F=D,mid=[(D.W+D.E)/2,(D.S+D.N)/2],kx=r.kx=111.32*cos(mid[1]*RAD),kz=r.kz=110.9;
    r.X=lon=>(lon-mid[0])*kx;r.Z=lat=>-(lat-mid[1])*kz;r.lon=x=>x/kx+mid[0];r.lat=z=>mid[1]-z/kz;
    const h=D.un??=await unpack(D.h,D.nx,D.ny),up=D.step/1000*TALL,dx=(D.E-D.W)*kx/(D.nx-1),dz=(D.N-D.S)*kz/(D.ny-1),x0=r.X(D.W),z0=r.Z(D.N);
    // a small picture of noise: grain on the ground, cloud shadows, ripples
    const Q=128,nb=new Uint8Array(Q*Q*4);let s=5;const rnd=r.rnd=()=>(s=s*16807%2147483647)/2147483647,layer=(o,list)=>{for(const[c,a]of list){const v=Float32Array.from({length:c*c},rnd);for(let y=0,p=0;y<Q;y++)for(let x=0;x<Q;x++,p++){const u=x/Q*c,w=y/Q*c,i=floor(u),j=floor(w),f=u-i,g=w-j,F=f*f*(3-2*f),H=g*g*(3-2*g),V=(a,b)=>v[(b%c)*c+a%c];o[p]+=a*mix(mix(V(i,j),V(i+1,j),F),mix(V(i,j+1),V(i+1,j+1),F),H)}}return o};
    [[[16,.35],[32,.3],[64,.35]],[[32,.4],[64,.6]],[[4,.45],[8,.3],[16,.15],[32,.1]]].forEach((l,c)=>{const o=layer(new Float32Array(Q*Q),l);let a=9,b=-9;for(const v of o){a=min(a,v);b=max(b,v)}for(let i=0;i<Q*Q;i++)nb[i*4+c]=(o[i]-a)/(b-a)*255});for(let i=3;i<nb.length;i+=4)nb[i]=255;
    const grain=new THREE.DataTexture(nb,Q,Q,THREE.RGBAFormat);grain.wrapS=grain.wrapT=THREE.RepeatWrapping;grain.generateMipmaps=true;grain.minFilter=THREE.LinearMipmapLinearFilter;grain.magFilter=THREE.LinearFilter;grain.needsUpdate=true;junk.push(grain);
    const V3=()=>new THREE.Vector3,U=r.U={eye:{value:V3()},sunD:{value:V3()},sunC:{value:V3()},ambC:{value:V3()},fogC:{value:V3()},fogS:{value:V3()},haze:{value:.01},time:{value:0},cover:{value:1},grain:{value:grain}};
    const skin=(map,x,z,w,d)=>new THREE.ShaderMaterial({uniforms:{...U,map:{value:map},box:{value:new THREE.Vector4(x,z,w,d)}},vertexShader:landVS,fragmentShader:landFS(!weak)});
    const scene=r.scene=new THREE.Scene,cam=r.cam=new THREE.PerspectiveCamera(62,1,.02,520);
    // the rough ground, everywhere. Where a sharp tile lies on it, it is pushed out of sight (sink)
    const st=weak?2:1,nx=floor((D.nx-1)/st)+1,ny=floor((D.ny-1)/st)+1,hh=st===1?h:Uint16Array.from({length:nx*ny},(_,i)=>h[floor(i/nx)*st*D.nx+i%nx*st]);
    const fg=surface(hh,nx,ny,x0,z0,dx*st,dz*st,up,false),sink=r.sink=new Uint8Array(nx*ny);fg.setAttribute('sink',new THREE.BufferAttribute(sink,1));{const I=new Uint32Array((nx-1)*(ny-1)*6);for(let j=0,k=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=j*nx+i;I[k++]=a;I[k++]=a+nx;I[k++]=a+1;I[k++]=a+1;I[k++]=a+nx;I[k++]=a+nx+1}fg.setIndex(new THREE.BufferAttribute(I,1))}
    const ft=texture(await pic);junk.push(fg,ft);const fm=new THREE.Mesh(fg,skin(ft,x0,z0,(D.E-D.W)*kx,(D.N-D.S)*kz));fm.frustumCulled=false;fm.renderOrder=1;scene.add(fm);
    // a point of the rough ground goes down only when everything around it is covered by sharp tiles
    r.sinkBox=(a,b,c,d)=>{const W=dx*st*.4,H=dz*st*.4,on=(x,z)=>r.tiles.get(floor(tx(x))+'_'+floor(tz(z)))?.shown;for(let j=max(0,floor((b-z0)/(dz*st))-1);j<=min(ny-1,Math.ceil((d-z0)/(dz*st))+1);j++)for(let i=max(0,floor((a-x0)/(dx*st))-1);i<=min(nx-1,Math.ceil((c-x0)/(dx*st))+1);i++){const x=x0+i*dx*st,z=z0+j*dz*st;sink[j*nx+i]=on(x-W,z-H)&&on(x+W,z-H)&&on(x-W,z+H)&&on(x+W,z+H)?1:0}fg.attributes.sink.needsUpdate=true};
    const pickH=(h,nx,ny,u,v)=>{u=clamp(u,0,nx-1.001);v=clamp(v,0,ny-1.001);const i=floor(u),j=floor(v),f=u-i,g=v-j,k=j*nx+i;return mix(mix(h[k],h[k+1],f),mix(h[k+nx],h[k+nx+1],f),g)};
    const T=D.tiles,tx=x=>(r.lon(x)-T.W)*4,tz=z=>(T.N-r.lat(z))*4;r.has=new Map(T.has.map(([i,j,hd])=>[i+'_'+j,hd]));
    // real height of the ground in km (not the taller one that is drawn)
    r.ground=(x,z)=>{const u=tx(x),v=tz(z),i=floor(u),j=floor(v),t=r.tiles.get(i+'_'+j);return t?.h?pickH(t.h,t.n,t.n,(u-i)*(t.n-1),(v-j)*(t.n-1))*.002:pickH(h,D.nx,D.ny,(x-x0)/dx,(z-z0)/dz)*D.step/1000};
    // ---------- sharp tiles: fetched when you come near, thrown away behind you
    const tw=.25*kx,td=.25*kz,RANGE=weak?1.6:2.6;
    const fetch_=async(key,i,j)=>{const t={key,i,j};r.tiles.set(key,t);r.busy++;try{const id=k+'_'+key,hd=r.has.get(key)&&!weak,sharp=hd&&image(`soar/${id}_h.webp`).catch(()=>null);await load(`soar/${k}_${i>>1}_${j>>1}.js`);const{n,b,photo}=got[id],hs=await unpack(b,n,n),im=(await sharp)||await image(photo,[i%2*512,j%2*512,512,512]);if(r.dead||t.gone){im.close?.();return}
        const x=r.X(T.W+i*.25),z=r.Z(T.N-j*.25);await new Promise(q=>(r.jobs??=[]).push(q));if(r.dead||t.gone){im.close?.();return}
        // phones only need half of the height points
        t.step=1;let H=hs,n_=n;if(weak){t.step=n>129?4:2;n_=(n-1)/t.step+1;H=new Uint16Array(n_*n_);for(let a=0;a<n_;a++)for(let b=0;b<n_;b++)H[a*n_+b]=hs[a*t.step*n+b*t.step]}
        const g=surface(H,n_,n_,x,z,tw/(n_-1),td/(n_-1),.002*TALL,true);g.setAttribute('sink',new THREE.BufferAttribute(new Uint8Array(n_*n_+4*n_),1));g.setIndex(index(n_,1));t.map=texture(im);t.g=g;t.g_n=n_;t.m=new THREE.Mesh(g,skin(t.map,x,z,tw,td));let lo=9e9,hi=0;for(const q of H){lo=min(lo,q);hi=max(hi,q)}g.boundingSphere=new THREE.Sphere(new THREE.Vector3(x+tw/2,(lo+hi)*.001*TALL,z+td/2),hypot(tw,td,(hi-lo)*.002*TALL+4)/2+1);
        t.x=x+tw/2;t.z=z+td/2;scene.add(t.m);t.h=hs;t.n=n;t.shown=true;r.sinkBox(x,z,x+tw,z+td)}catch(e){t.bad=true}finally{r.busy--}};
    const throwAway=t=>{t.gone=true;r.tiles.delete(t.key);if(t.m){scene.remove(t.m);t.g.setIndex(null);t.g.dispose();t.map.dispose();t.m.material.dispose();r.sinkBox(t.x-tw/2,t.z-td/2,t.x+tw/2,t.z+td/2)}};
    r.stream=(x,z,ax=0,az=0)=>{ // ax, az: where you will be soon
      r.jobs?.shift()?.();const u=tx(x),v=tz(z),R=RANGE*r.detail,want=[];for(let j=floor(v-R);j<=v+R;j++)for(let i=floor(u-R);i<=u+R;i++){const key=i+'_'+j;if(!r.has.has(key))continue;const d=hypot(i+.5-u,(j+.5-v)*1.13);if(d>R+.5)continue;if(!r.tiles.has(key))want.push([hypot(i+.5-tx(x+ax),j+.5-tz(z+az))+d*.5,key,i,j])}
      for(const t of r.tiles.values()){const d=hypot(t.i+.5-u,(t.j+.5-v)*1.13);if(d>R+1.4&&!(t.bad&&d<4))throwAway(t);else if(t.m){const full=t.g_n-1,near_=d*25,need=(near_<16?256:near_<34?128:near_<60?64:32)*(weak?.5:r.detail>.8?1:.5);const s=max(1,min(16,2**Math.round(Math.log2(full/min(full,need)))));if(t.s!==s){t.s=s;t.g.setIndex(index(t.g_n,s))}}}
      want.sort((a,b)=>a[0]-b[0]);while(want.length&&r.busy<(weak?3:5)){const[,key,i,j]=want.shift();fetch_(key,i,j)}return want.length+r.busy};
    // sky
    const sky=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,depthTest:false,uniforms:{top:{value:V3()},mid:{value:V3()},low:{value:V3()},stars:{value:0},moon:{value:0},fogC:U.fogC,fogS:U.fogS,sunD:U.sunD,sunC:U.sunC},vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position*10.,1.);}',fragmentShader:skyFS}));sky.frustumCulled=false;sky.renderOrder=0;scene.add(sky);r.sky=sky;junk.push(sky.geometry);
    // places: a beam of light on each. Clouds, birds and rising air are drawn with one mesh each
    const spots=r.spots=[...VISITS.filter(v=>FLY.PLACES[v.id]&&v.id!=='nepal'&&v.id!=='square'&&v.id!=='ktm'&&land==='nepal').map(v=>({id:'v_'+v.id,name:v.name,line:v.line,lon:FLY.PLACES[v.id][1],lat:FLY.PLACES[v.id][2],visit:true})),...HIKES.filter(q=>q.lon&&q.land===land).map(q=>({id:q.id,name:q.name,line:q.when,lon:q.lon,lat:q.lat,hike:q}))].filter(q=>!(q.visit&&HIKES.some(z=>z.visit===q.id.slice(2)&&z.id!==q.id&&false)));
    // one place can be a hike and a 3D place: the light is shared, and landing asks nothing, it goes to the 3D place
    for(let i=spots.length-1;i>=0;i--){const q=spots[i],o=spots.find(z=>z!==q&&z.visit&&hypot((z.lon-q.lon)*kx,(z.lat-q.lat)*kz)<.4);if(q.hike&&o){o.hike=q.hike;spots.splice(i,1)}}
    for(const q of spots){q.x=r.X(q.lon);q.z=r.Z(q.lat)}r.peaks=S.peaks.map(([name,lon,lat,m])=>({name,m,x:r.X(lon),z:r.Z(lat),h:m/1000}));
    const beamG=new THREE.CylinderGeometry(1,1,1,16,1,true);beamG.translate(0,.5,0);junk.push(beamG);const beamM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{...U,hue:{value:new THREE.Vector3(1,.8,.35)}},vertexShader:BEND+'varying float y;varying vec3 n,v;uniform float time;void main(){y=position.y;vec4 w=modelMatrix*vec4(position,1.);w.xyz=bend(w.xyz);n=normalize(vec3(position.x,0.,position.z));v=normalize(eye-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:'uniform vec3 hue;uniform float time;varying float y;varying vec3 n,v;void main(){float e=pow(abs(dot(normalize(n),normalize(vec3(v.x,0.,v.z)))),1.6);float p=.75+.25*sin(y*9.-time*2.4);gl_FragColor=vec4(hue*e*p*pow(1.-y,1.4)*.85,1.);}'});
    for(const q of spots){q.beam=new THREE.Mesh(beamG,beamM);q.beam.renderOrder=6;q.beam.frustumCulled=false;scene.add(q.beam)}
    r.beamM=beamM;
    // soft round clouds
    const pc=make('canvas',{width:128,height:128}),pg=pc.getContext('2d');for(let i=0;i<30;i++){const a=rnd()*6.28,d=sqrt(rnd())*30,x=64+cos(a)*d*1.15,y=66+sin(a)*d*.7,z=14+rnd()*17,q=pg.createRadialGradient(x,y,0,x,y,z);q.addColorStop(0,'#ffffff4a');q.addColorStop(1,'#ffffff00');pg.fillStyle=q;pg.fillRect(0,0,128,128)}const puff=new THREE.CanvasTexture(pc);junk.push(puff);
    const NC=r.NC=weak?150:380,cg=new THREE.InstancedBufferGeometry,quad=new THREE.PlaneGeometry(1,1);cg.setIndex(quad.index);cg.setAttribute('position',quad.attributes.position);cg.setAttribute('uv',quad.attributes.uv);cg.setAttribute('at',new THREE.InstancedBufferAttribute(new Float32Array(NC*4),4));cg.setAttribute('tone',new THREE.InstancedBufferAttribute(new Float32Array(NC*2),2));cg.instanceCount=0;junk.push(cg);
    const cm=new THREE.Mesh(cg,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{...U,map:{value:puff}},vertexShader:BEND+'attribute vec4 at;attribute vec2 tone;varying vec2 q,t;varying vec3 w;void main(){q=uv;t=tone;w=bend(at.xyz);vec4 m=viewMatrix*vec4(w,1.);m.xy+=position.xy*vec2(1.35,1.)*at.w;gl_Position=projectionMatrix*m;}',fragmentShader:HEAD+'uniform sampler2D map;varying vec2 q,t;varying vec3 w;void main(){float a=texture2D(map,q).a*t.y;float d=length(w-eye);a*=smoothstep(.5,2.4,d);if(a<.01)discard;vec3 c=(ambC*.85+sunC*.62*mix(.55,1.05,clamp(t.x+(q.y-.5)*.7,0.,1.)))*.98;gl_FragColor=vec4(air(c,w),a);}'}));cm.frustumCulled=false;cm.renderOrder=5;scene.add(cm);r.cg=cg;
    // specks carried up by warm air, and birds that circle in it
    const NP=r.NP=weak?160:420,sg=new THREE.BufferGeometry;sg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(NP*3),3));sg.setAttribute('a',new THREE.BufferAttribute(new Float32Array(NP),1));junk.push(sg);const sm=new THREE.Points(sg,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{...U,px:{value:1}},vertexShader:BEND+'attribute float a;varying float o;uniform float px;void main(){vec3 w=bend(position);vec4 m=viewMatrix*vec4(w,1.);o=a*(1.-smoothstep(5.,9.,-m.z));gl_PointSize=clamp(px*.02/-m.z,1.5,7.);gl_Position=projectionMatrix*m;}',fragmentShader:'uniform vec3 ambC;varying float o;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.9,.55),o*smoothstep(.5,.2,d));}'}));sm.frustumCulled=false;sm.renderOrder=7;scene.add(sm);r.specks=sg;r.speckM=sm.material;
    const bird=new THREE.BufferGeometry;bird.setAttribute('position',new THREE.Float32BufferAttribute([0,0,-.35,0,0,.35,1,.12,.1, 0,0,-.35,-1,.12,.1,0,0,.35],3));junk.push(bird);const bm=new THREE.MeshBasicMaterial({color:0x2a2420,side:THREE.DoubleSide,fog:false});junk.push(bm);r.birds=Array.from({length:weak?6:12},()=>{const m=new THREE.Mesh(bird,bm);m.renderOrder=6;m.visible=false;scene.add(m);return m});
    // the glider and the drone, close to the eye, in their own small scene
    const near=r.near=new THREE.Scene;r.nearCam=new THREE.PerspectiveCamera(62,1,.3,120);r.craft={glider:glider(),drone:drone()};for(const c in r.craft)near.add(r.craft[c].o);r.sunL=new THREE.DirectionalLight(0xffffff,1);r.skyL=new THREE.HemisphereLight(0xffffff,0x667060,.7);near.add(r.sunL,r.sunL.target,r.skyL);
    r.end=()=>{r.dead=true;for(const q of r.jobs||[])q();for(const t of[...r.tiles.values()])throwAway(t);for(const j of junk)j.dispose();scene.traverse(o=>o.material?.dispose?.());near.traverse(o=>{o.geometry?.dispose();o.material?.dispose?.()});IDX.clear();gl.dispose();gl.forceContextLoss()};
    r.light=()=>{ // colours of the visitor's own sky, see SKIES in app.js
      const K=SKYNOW(),q=K.sky,n=a=>a.map(v=>v/255),h=K.mode==='auto'?K.hour:{day:10.6,gold:16.9,night:0}[K.mode],dark=q.stars>.5,az=dark?.7:clamp((h-12)*15,-82,82)*RAD,el=dark?.62:mix(.2,.72,clamp((q.sunE-.17)/.25)),set=(u,a,k=1)=>u.value.set(a[0]*k,a[1]*k,a[2]*k),m=dark?1.2:.79;
      // the sun is in the south at noon, in the east in the morning
      U.sunD.value.set(-sin(az)*cos(el),sin(el),cos(az)*cos(el)).normalize();set(U.sunC,q.vSun,q.vSunI*m);set(U.ambC,q.vSky,q.vSkyI*m);set(U.fogC,q.hz1);set(U.fogS,q.hz1.map((v,i)=>v*.35+q.vSun[i]*(dark?.3:.68)));const u=sky.material.uniforms;set(u.top,n(q.sky[0]));set(u.mid,n(q.sky[1]));set(u.low,n(q.sky[2]));u.stars.value=q.stars;u.moon.value=dark?1:0;U.haze.value=land==='alps'?.0105:.0068;
      r.sunL.position.copy(U.sunD.value).multiplyScalar(20);r.sunL.color.setRGB(...q.vSun);r.sunL.intensity=q.vSunI*.75;r.skyL.color.setRGB(...q.vSky);r.skyL.intensity=q.vSkyI;r.dark=dark;beamM.uniforms.hue.value.set(1,.78,.3).multiplyScalar(dark?.75:1.05)};
    r.light();return r}

  // ---------- rising air: one column in most squares of 8 km, on the sunny side of a hill. Invented, but always in the same spot
  const hash=(i,j,k)=>{const v=sin(i*127.1+j*311.7+k*74.7)*43758.5453;return v-floor(v)};
  function thermals(r){const all=new Map,C=8;return(x,z,R)=>{const out=[];for(let j=floor((z-R)/C);j<=(z+R)/C;j++)for(let i=floor((x-R)/C);i<=(x+R)/C;i++){const key=i+','+j;let t=all.get(key);if(t===undefined){t=null;if(hash(i,j,1)<.82){let best=-9;for(let q=0;q<5;q++){const a=(i+.12+.76*hash(i,j,q+2))*C,b=(j+.12+.76*hash(i,j,q+9))*C,g=r.ground(a,b),south=(r.ground(a,b-.6)-r.ground(a,b+.6))*2-max(0,g-3.6)*3;if(south>best){best=south;t={x:a,z:b,g,r:1.15+hash(i,j,20)*.6}}}if(t.g>2.9)t=null;else{t.top=t.g+1.5+hash(i,j,21)*.7;t.seed=hash(i,j,22)*100}}
      if(t||r.tiles.size)all.set(key,t)}if(t)out.push(t)}return out}}

  // ---------- one flight
  async function go(id,direct){ // direct: the address was opened straight away, so there is no page to go back to
    const land=id==='alps'||HIKES.some(h=>h.id===id&&h.land==='alps')?'alps':'nepal';stop();
    if(window.FLAT||!window.THREE||!window.DecompressionStream||matchMedia('(prefers-reduced-motion:reduce)').matches){location.replace('#world');return}
    const back=id==='back'&&left;if(id==='back'&&!left)id='';
    const box=make('div',{id:'soar'}),white=make('i',{className:'cloudwall'}),say=make('p',{className:'say',textContent:'Unfolding the wing'});say.setAttribute('role','status');white.style.opacity=1;box.setAttribute('role','application');box.setAttribute('aria-label','Free flight. Arrow keys steer, Shift goes faster, M opens the list of places, Escape leaves.');
    const me=now={box,raf:0,direct,land:back?left.land:land};window.HOLD=true;window.SOARING=true;box.append(white,say);css();document.body.append(box);document.body.classList.add('flying');
    const slow=setTimeout(()=>say.textContent='Still loading the mountains',6000);
    let r;try{await load('flight.js');r=await rig(me.land)}catch(e){console.error(e);if(now===me){stop();location.replace('#world')}return}finally{clearTimeout(slow)}
    if(now!==me)return r.end();me.rig=r;box.prepend(r.canvas);
    const{U,cam,scene,near,nearCam,gl,weak,spots,peaks,S}=r,near_=thermals(r),phone=matchMedia('(pointer:coarse)').matches,W=()=>window.WORLD;
    // where to start
    const home=spots.find(q=>q.id===id)||(id&&FLY.place(id)&&FLY.place(id).land===me.land&&id!=='alps'&&id!=='nepal'?{...FLY.place(id),x:r.X(FLY.place(id).lon),z:r.Z(FLY.place(id).lat)}:null),s0=S.start,p=me.p=back?{...left.p}:home?{x:home.x,z:home.z+.6,yaw:0,up:.55}:{x:r.X(s0.lon),z:r.Z(s0.lat),yaw:s0.yaw,up:s0.up};
    Object.assign(p,{roll:0,dive:0,v:.12,vy:.1,speed:0,cy:p.yaw,cr:0,cp:0});p.kind=me.kind=(back?left.kind:null)||(()=>{try{return localStorage.getItem('soar')}catch{}})()||'glider';if(!r.craft[p.kind])p.kind='glider';
    r.stream(p.x,p.z);{const t0=performance.now();const first=()=>{const t=r.tiles.get(floor((r.lon(p.x)-r.F.tiles.W)*4)+'_'+floor((r.F.tiles.N-r.lat(p.z))*4));return!t||t.m||t.bad};while(now===me&&(!first()||r.tiles.size-r.busy<(weak?3:5))&&performance.now()-t0<7000){r.stream(p.x,p.z);await new Promise(q=>setTimeout(q,16))}}
    if(now!==me)return;
    p.y=back?max(left.p.y,r.ground(p.x,p.z)+.5):r.ground(p.x,p.z)+(p.up||.4);let boost0=2.6; // the first seconds lift you, so nobody starts by hitting the hill
    let armed=null;if(home||back)armed=spots.find(q=>hypot(q.x-p.x,q.z-p.z)<1.5)||null;

    // ---------- buttons and words
    const icon=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`,btn=(c,html,label,fn)=>{const b=make('button',{type:'button',className:c,innerHTML:html,onclick:fn});if(label)b.setAttribute('aria-label',label);return b};
    const alt=make('b',{}),agl=make('span',{}),vario=make('i',{}),hud=make('div',{className:'gauge'},make('p',{},alt,make('small',{textContent:'above the sea'})),make('p',{},agl,make('small',{textContent:'above the ground'})),vario);
    const swap=btn('chip','','',()=>{p.kind=p.kind==='glider'?'drone':'glider';try{localStorage.setItem('soar',p.kind)}catch{}craft();hover=false;hint(p.kind==='drone'?'The drone does not sink. Steer up and down as you like.':'The paraglider always sinks a little. Circle over the birds and warm air lifts you.',5)});
    const go_=btn('chip main','','',()=>panel.hidden?open():shut());go_.innerHTML=icon('<path d="M12 21s-6.500-6-6.500-11a6.500 6.500 0 0 1 13 0c0 5-6.500 11-6.500 11z"/><circle cx="12" cy="10" r="2.300"/>')+'<span>Fly to a place</span>';
    const skyB=btn('chip small','','Change the sky',()=>{document.getElementById('skyBtn').click();r.light();skyB.innerHTML=icon(SKYNOW().icon);skyB.setAttribute('aria-label','Sky: '+SKYNOW().label+'. Change it')});skyB.innerHTML=icon(SKYNOW().icon);
    const out=btn('chip small exit',icon('<path d="M6 6l12 12M18 6L6 18"/>'),'Leave the flight',()=>quit());
    const fast=btn('hold','Faster','',null),stay=btn('hold','Hover','',()=>{hover=!hover;stay.setAttribute('aria-pressed',hover)}),lift=btn('hold go','Take off again','',()=>takeoff()),down=btn('hold go','','',()=>target&&landAt(target));lift.hidden=down.hidden=true;
    const panel=make('div',{className:'flyto',hidden:true}),names=make('div',{className:'names'});
    const stick=make('i',{className:'stick',hidden:true});box.append(names,hud,make('div',{className:'chips'},go_,swap,skyB,out),make('div',{className:'holds'},down,lift,stay,fast),stick,panel);
    const craft=()=>{for(const c in r.craft)r.craft[c].o.visible=c===p.kind;swap.textContent=p.kind==='glider'?'Use the drone':'Use the paraglider';stay.hidden=p.kind!=='drone'};
    let hover=false,target=null,hintUntil=0,text='';const hint=(t,s=4)=>{hintUntil=clock+s;if(t!==text){say.textContent=text=t}say.classList.add('on')};
    let clock=0,auto=null,landing=0,grounded=false,leaving=null,used=false;craft();
    const km=q=>hypot(q.x-p.x,q.z-p.z);
    function open(){const row=q=>{const d=km(q);return make('button',{type:'button',className:'hop',onclick:()=>{shut();flyTo(q)}},make('b',{textContent:q.name}),make('span',{textContent:d<1.5?'right here':Math.round(d)+' km'}))};
      const other=me.land==='nepal'?['The Alps','alps']:['Nepal','nepal'],near=[...spots].sort((a,b)=>km(a)-km(b)),everest=peaks.find(q=>q.name==='Everest');
      panel.replaceChildren(make('div',{className:'row'},make('h3',{textContent:'Fly to'}),btn('chip small',icon('<path d="M6 6l12 12M18 6L6 18"/>'),'Close the list',shut)),make('p',{textContent:'I steer until you are above it. Then you fly low over the light to land.'}),make('div',{className:'list'},...near.map(row),...(everest?[row({...everest,peak:true})]:[]),make('button',{type:'button',className:'hop away',onclick:()=>across(other[1])},make('b',{textContent:other[0]}),make('span',{textContent:'by plane'}))));panel.hidden=false;go_.setAttribute('aria-expanded',true);panel.querySelector('.hop').focus({preventScroll:true})}
    function shut(){panel.hidden=true;go_.setAttribute('aria-expanded',false)}
    // between Nepal and the Alps the big plane takes you, see flight.js
    function across(to){if(leaving)return;leaving='far';window.HERE=me.land==='nepal'?(nearest()?.id||'everest'):'alps';stop();FLY.go(to==='alps'?'alps':'v_pokhara',()=>{history.replaceState(null,'',to==='alps'?'#soar-alps':'#soar');return go(to==='alps'?'alps':'')})}
    const nearest=()=>spots.reduce((a,b)=>!a||km(b)<km(a)?b:a,null);
    function flyTo(q){if(leaving)return;if(grounded)takeoff();hover=false;stay.setAttribute('aria-pressed',false);armed=null;auto={q,s:0};hint('On the way to '+q.name+'. Steer yourself at any time.',5)}
    function takeoff(){grounded=false;lift.hidden=true;boost0=2.8;p.v=.15;fast.focus?.({preventScroll:true})}
    function landAt(q){if(leaving)return;leaving=q;me.t=0;auto=null;down.hidden=true;hint('Landing at '+q.name,9);W()?.note?.(523,1.4,.07,[1,1.5])}
    function quit(){if(leaving)return;keep();stop();me.direct||history.length<2?leave():history.back()}
    const keep=()=>{left={land:me.land,kind:p.kind,p:{x:p.x,y:p.y,z:p.z,yaw:p.yaw}}};me.keep=keep;

    // ---------- steering: mouse, finger or keys. sx is left and right, sy is down (1) and up (-1)
    const keys=new Set,KEY={ArrowLeft:'l',a:'l',A:'l',ArrowRight:'r',d:'r',D:'r',ArrowUp:'d',w:'d',W:'d',ArrowDown:'u',s:'u',S:'u',Shift:'f',' ':'f'};let mouse=null,finger=null,boost=false;
    const kd=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();panel.hidden?quit():shut();return}if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='m'||e.key==='M'){panel.hidden?open():shut();return}const k=KEY[e.key];if(!k||(e.key===' '&&e.target.tagName==='BUTTON')||!panel.hidden)return;e.preventDefault();e.stopPropagation();if(grounded){if(k==='f'||k==='u')takeoff();return}keys.add(k);if(k!=='f')auto=null;used=true},ku=e=>{const k=KEY[e.key];if(k)keys.delete(k)},blur=()=>{keys.clear();boost=false;finger=null;stick.hidden=true};
    addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);addEventListener('blur',blur);
    const cv=r.canvas;cv.onpointerdown=e=>{shut();if(grounded){takeoff();return}if(e.pointerType==='mouse'){auto=null;boost=true}else if(!finger){auto=null;finger={id:e.pointerId,x:e.clientX,y:e.clientY,sx:0,sy:0};stick.hidden=false;stick.style.transform=`translate(${e.clientX}px,${e.clientY}px)`}used=true;try{cv.setPointerCapture(e.pointerId)}catch{}};
    cv.onpointermove=e=>{if(e.pointerType==='mouse'){mouse=[e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1];return}if(finger?.id===e.pointerId){const R=min(90,innerWidth*.2);finger.sx=clamp((e.clientX-finger.x)/R,-1,1);finger.sy=clamp((e.clientY-finger.y)/R,-1,1);stick.style.setProperty('--x',finger.sx*34+'px');stick.style.setProperty('--y',finger.sy*34+'px')}};
    cv.onpointerup=cv.onpointercancel=e=>{if(e.pointerType==='mouse')boost=false;else if(finger?.id===e.pointerId){finger=null;stick.hidden=true;stick.style.setProperty('--x','0px');stick.style.setProperty('--y','0px')}};cv.onpointerleave=()=>mouse=null;
    fast.onpointerdown=e=>{e.preventDefault();boost=true;fast.classList.add('on')};fast.onpointerup=fast.onpointercancel=fast.onpointerleave=()=>{boost=false;fast.classList.remove('on')};fast.oncontextmenu=e=>e.preventDefault();fast.onkeydown=e=>{if(e.key===' '||e.key==='Enter')boost=true};fast.onkeyup=()=>boost=false;
    const dead=v=>abs(v)<.12?0:sign(v)*pow((abs(v)-.12)/.88,1.3),steer=()=>{if(keys.has('l')||keys.has('r')||keys.has('u')||keys.has('d'))return[(keys.has('r')?1:0)-(keys.has('l')?1:0),(keys.has('d')?1:0)-(keys.has('u')?1:0)];if(finger)return[finger.sx,finger.sy];if(mouse&&!phone)return[dead(mouse[0])*.95,dead(mouse[1])];return[0,0]};
    me.off=()=>{removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('blur',blur);removeEventListener('resize',size)};

    // ---------- names over places and summits. Only what is really in sight, and never two on top of each other
    const tags=[...spots.map(q=>({q,x:q.x,z:q.z,spot:true})),...peaks.map(q=>({q,x:q.x,z:q.z,h:q.h}))];
    for(const t of tags){t.el=t.spot?make('button',{type:'button',className:'tag',tabIndex:-1,onclick:()=>km(t.q)<3?landAt(t.q):flyTo(t.q)},make('b',{textContent:t.q.name}),t.km=make('span',{})):make('p',{className:'tag peak'},make('b',{textContent:t.q.name}),make('span',{textContent:t.q.m.toLocaleString('en-US')+' m'}));t.w=0;t.see=true;names.append(t.el)}
    const v=new THREE.Vector3,bent=(x,y,z)=>{const a=x-cam.position.x,b=z-cam.position.z;return v.set(x,y*TALL-(a*a+b*b)/EARTH,z)};
    let wide=1,tall=1,beat=0;
    function label(){const used_=[],L=[];for(const t of tags){const d=hypot(t.x-p.x,t.z-p.z);t.d=d;if(d>(t.spot?170:130)||(t.spot&&d<.15)){t.on=false;continue}const g=t.spot?r.ground(t.x,t.z)+min(1.1,.12+d*.022):t.h+.05;bent(t.x,g,t.z).project(cam);if(v.z>1||abs(v.x)>.97||v.y>.9||v.y<-.8){t.on=false;continue}t.sx=(v.x/2+.5)*wide;t.sy=(.5-v.y/2)*tall;t.gy=g;L.push(t)}
      L.sort((a,b)=>(a.spot?a.d*(a.d<60?.35:1.3):a.d)-(b.spot?b.d*(b.d<60?.35:1.3):b.d));let n=0,most=weak?7:12;const slot=beat%5;
      L.forEach((t,i)=>{if(i%5===slot||t.see===undefined){let see=true;const y0=p.y,cx=p.x,cz=p.z,N=26;for(let k=2;k<N-1&&see;k++){const q=k/N,a=mix(cx,t.x,q),b=mix(cz,t.z,q),d=t.d,drop=q*(1-q)*d*d/EARTH/TALL;if(r.ground(a,b)-mix(y0,t.gy,q)+drop>.12)see=false}t.see=see}
        if(!t.w)t.w=t.el.offsetWidth/2+5;t.on=t.see&&n<most&&!used_.some(u=>abs(u[0]-t.sx)<u[2]+t.w&&abs(u[1]-t.sy)<40);if(t.on){n++;used_.push([t.sx,t.sy,t.w])}});
      for(const t of tags){if(t.on!==t.was){t.was=t.on;t.el.classList.toggle('on',!!t.on)}if(t.on){t.el.style.transform=`translate(${clamp(t.sx,t.w,wide-t.w).toFixed(1)}px,${t.sy.toFixed(1)}px) translate(-50%,-100%)`;if(t.km){const s=t.d<10?t.d.toFixed(1):Math.round(t.d);if(s!==t.s){t.s=s;t.km.textContent=s+' km'}}}}}

    // ---------- clouds, birds and specks
    const TH=[];let thAt=-9;const CL=[];
    function weather(dt){if(clock-thAt>1.2){thAt=clock;TH.length=0;TH.push(...near_(p.x,p.z,weak?26:42));
        CL.length=0;for(const t of TH){const n=weak?5:9;for(let i=0;i<n;i++){const a=hash(t.seed,i,3)*6.28,d=hash(t.seed,i,4)*1.15*t.r*.9;CL.push([t.x+cos(a)*d*1.3,t.top+.15+hash(t.seed,i,5)*.5*(1.15-d/t.r*.6),t.z+sin(a)*d,1+hash(t.seed,i,6)*.9,.35+hash(t.seed,i,5)*.6,.8])}}
        // a few high wisps far away
        for(let i=0;i<(weak?16:46);i++){const a=hash(i,7,1)*6.28,d=60+hash(i,7,2)*70,cx=Math.round(p.x/40)*40,cz=Math.round(p.z/40)*40;CL.push([cx+cos(a)*d,6.8+hash(i,7,3)*2,cz+sin(a)*d,10+hash(i,7,4)*12,.8,.26])}
        for(const c of CL)c.d=hypot(c[0]-p.x,c[2]-p.z);CL.sort((a,b)=>b.d-a.d);if(CL.length>r.NC)CL.splice(0,CL.length-r.NC);const A=r.cg.attributes.at,B=r.cg.attributes.tone;CL.forEach((c,i)=>{A.setXYZW(i,c[0],c[1]*TALL,c[2],c[3]);B.setXY(i,c[4],c[5])});A.needsUpdate=B.needsUpdate=true;r.cg.instanceCount=CL.length;
        TH.sort((a,b)=>hypot(a.x-p.x,a.z-p.z)-hypot(b.x-p.x,b.z-p.z))}
      const n=min(4,TH.length),P=r.specks.attributes.position,A=r.specks.attributes.a,each=floor(r.NP/4);for(let k=0;k<4;k++)for(let i=0;i<each;i++){const o=k*each+i;if(k>=n){A.setX(o,0);continue}const t=TH[k],f=(hash(i,k,1)+clock*(.045+.03*hash(i,k,2)))%1,a=hash(i,k,3)*6.28+clock*.35+f*5,d=t.r*(.15+.75*sqrt(hash(i,k,4)));P.setXYZ(o,t.x+cos(a)*d,mix(t.g+.05,t.top,f)*TALL,t.z+sin(a)*d);A.setX(o,.85*sin(PI*f))}P.needsUpdate=A.needsUpdate=true;
      r.birds.forEach((m,i)=>{const t=TH[floor(i/3)];if(!t){m.visible=false;return}const a=clock*(.55+.1*(i%3))+i*2.1,d=t.r*(.35+.14*(i%3)),y=mix(t.g,t.top,.45+.14*(i%3)+.05*sin(clock*.2+i));m.visible=true;bent(t.x+cos(a)*d,y,t.z+sin(a)*d);m.position.copy(v);const s=.02*max(1,m.position.distanceTo(cam.position)*.32);m.scale.set(s*(.9+.1*sin(clock*2+i)),s*(1+.9*sin(clock*3.1+i*2)),s);m.rotation.set(0,-a,.45,'YXZ')})}

    // ---------- moving
    let beep=0,edge=0,lifted=0;
    function move(dt){
      const g=r.ground(p.x,p.z),h=p.y-g;let[sx,sy]=leaving||grounded?[0,0]:steer();const go=boost||keys.has('f');
      if(grounded){p.v=0;p.vy=0;p.roll=near0(p.roll,3,dt);p.dive=near0(p.dive,3,dt);p.y=g+.012;return}
      // autopilot
      if(auto){const q=auto.q,d=km(q),want=atan2(q.x-p.x,-(q.z-p.z)),turn=atan2(sin(want-p.yaw),cos(want-p.yaw)),stopAt=q.peak?6.5:3.8;auto.s+=dt;let high=0;for(let k=0;k<=6;k++){const a=min(d,max(3,p.v*4)*k/6);high=max(high,r.ground(p.x+sin(want)*a,p.z-cos(want)*a))}
        const aim=d<stopAt+3?max(high+.3,r.ground(q.x,q.z)+(q.peak?.5:.75)):high+.8,top=min(5.5,.35+auto.s*.7,max(.35,(d-stopAt)*.42));p.v+=(top*clamp(cos(turn)*1.4,.12,1)-p.v)*min(1,dt*1.6);p.yaw+=clamp(turn*1.6,-1.1,1.1)*dt;p.roll+=(clamp(turn*1.3,-.7,.7)-p.roll)*min(1,dt*3);p.vy+=(clamp((aim-p.y)*1.1,-1.6,1.9)-p.vy)*min(1,dt*2.4);p.dive=near0(p.dive,3,dt);
        if(d<stopAt){auto=null;hint(q.peak?q.name+', '+q.m.toLocaleString('en-US')+' m. It is all yours.':'That light is '+q.name+'. Fly low over it to land.',8)}}
      else{
        p.roll+=(sx*.85-p.roll)*min(1,dt*2.6);p.dive+=(sy-p.dive)*min(1,dt*2.8);p.yaw+=p.roll*.78*dt;
        // speed follows your height, so low flight feels slow and the high mountains are not hours away
        const base=clamp(.1+h*.17,.13,.62)*(leaving?0:1)*(hover?0:1),want=base*(go?3.1:1)*(1+p.dive*.35);p.v+=(want-p.v)*min(1,dt*(want>p.v?1.1:1.6));
        let up;if(p.kind==='drone')up=-p.dive*(hover?.28:.2+p.v*.55);else{up=-(.028+p.v*.075)-(p.dive>0?p.dive*p.v*.75:p.dive*p.v*.05);lifted=0;
          for(const t of TH){const d=hypot(t.x-p.x,t.z-p.z);if(d<t.r*1.25&&p.y<t.top)lifted=max(lifted,(1-ease(d,t.r*.55,t.r*1.25))*ease(t.top-p.y,0,.35))}
          // wind from the south rises where it meets a slope
          const slope=max(0,r.ground(p.x,p.z-.35)-r.ground(p.x,p.z+.35))/.7*(1-ease(h,.25,.8));up+=lifted*.21+min(.1,slope*.12)}
        if(boost0>0){boost0-=dt;up=max(up,.2*min(1,boost0+.3))}p.vy+=(up-p.vy)*min(1,dt*2.2)}
      if(leaving){me.t+=dt;const q=leaving;p.x+=(q.x-p.x)*min(1,dt*1.7);p.z+=(q.z-p.z)*min(1,dt*1.7);p.vy=0;p.y+=(r.ground(q.x,q.z)+.03-p.y)*min(1,dt*1.5);p.roll=near0(p.roll,3,dt);p.v=.1}
      else{p.x+=sin(p.yaw)*p.v*dt;p.z-=cos(p.yaw)*p.v*dt;p.y+=p.vy*dt}
      // the end of the map turns you around
      const T=r.F.tiles,ax=r.X(T.W),bx=r.X(T.W+T.ni*.25),az=r.Z(T.N),bz=r.Z(T.N-T.nj*.25),m=4;if(!auto&&(p.x<ax+m||p.x>bx-m||p.z<az+m||p.z>bz-m)){const a=atan2((ax+bx)/2-p.x,p.z-(az+bz)/2),t=atan2(sin(a-p.yaw),cos(a-p.yaw));p.yaw+=clamp(t,-1,1)*1.5*dt;if(clock>edge){edge=clock+8;hint('My map ends here. Turning you around.',4)}}p.x=clamp(p.x,ax+.5,bx-.5);p.z=clamp(p.z,az+.5,bz-.5);
      if(p.y>10.6)p.y=10.6;
      const g2=r.ground(p.x,p.z);if(!leaving){const soft=p.kind==='drone'||auto?.09:.03;if(p.y<g2+soft){p.y=g2+soft;p.vy=max(p.vy,0);if(p.kind==='glider'&&!auto&&boost0<=0){grounded=true;lift.hidden=false;hint('Soft landing. '+(phone?'Tap to take off again.':'Click or press Space to take off again.'),99)}}}
      // low over a light: you land
      const q=target=nearest(),d=q?km(q):99;if(armed&&(armed!==q||d>1.6||p.y-g2>.95))armed=null;const low=q&&!armed&&!auto&&!leaving&&boost0<=0&&d<.95&&p.y-g2<.42;
      if(low){landing+=dt;hint('Landing at '+q.name+'. Pull up to keep flying.',.6);if(landing>1.5)landAt(q)}else landing=max(0,landing-dt*2);const offer=q&&!leaving&&!auto&&d<9;if(offer){const t='Land at '+q.name;if(down.textContent!==t)down.textContent=t}down.hidden=!offer;
      if(grounded&&target&&d<1.2&&!armed)landAt(q);
      // the beeper every paraglider pilot carries
      if(p.kind==='glider'&&!auto&&!leaving&&p.vy>.03&&clock>beep){beep=clock+clamp(.55-p.vy*2,.16,.5);W()?.note?.(520+p.vy*2600,.11,.035,[1])}}

    // ---------- one picture
    const q3=new THREE.Vector3,eu=new THREE.Euler;let mood=0,frames=0;
    function draw(dt){clock+=dt;U.time.value=clock;move(dt);weather(dt);const far_=r.stream(p.x,p.z,sin(p.yaw)*p.v*5,-cos(p.yaw)*p.v*5);me.waiting=far_;
      const c=r.craft[p.kind],turn=atan2(sin(p.yaw-p.cy),cos(p.yaw-p.cy));p.cy+=turn*min(1,dt*3);p.cr+=(p.roll*.3-p.cr)*min(1,dt*3);p.cp+=((-.11-clamp(p.vy/(p.v+.12),-1,1)*-.16-p.dive*.17)-p.cp)*min(1,dt*2.5);
      const lift_=.012;cam.position.set(p.x,(p.y+lift_)*TALL,p.z);U.eye.value.copy(cam.position);eu.set(p.cp,-p.cy,-p.cr,'YXZ');cam.quaternion.setFromEuler(eu);cam.updateMatrixWorld();r.speckM.uniforms.px.value=gl.domElement.height;
      for(const q of spots){const d=km(q),g=r.ground(q.x,q.z);q.beam.position.set(q.x,g*TALL-.05,q.z);const w=clamp(d*.006,.045,.5);q.beam.scale.set(w,clamp(.5+d*.07,.7,5),w)}
      gl.clear();gl.render(scene,cam);
      // the machine hangs in front of the camera
      const o=c.o,dist=c.far*(cam.aspect<.8?1.45:1);nearCam.quaternion.copy(cam.quaternion);nearCam.position.set(0,0,0);q3.set(0,-c.up*(cam.aspect<.8?1.05:1),-dist).applyQuaternion(cam.quaternion);o.position.copy(q3);o.rotation.set(clamp(p.vy*.3-p.dive*.12,-.3,.3),-p.yaw,-p.roll*.75,'YXZ');const y=o.position.y;c.step(clock,p);if(p.kind==='drone')o.position.y=y+sin(clock*1.7)*.05;gl.clearDepth();gl.render(near,nearCam);
      const wash=leaving?ease(me.t,.7,1.5):1-ease(clock,.1,1.3);if(abs(wash-(me.wash??-1))>.004){me.wash=wash;white.style.opacity=wash;white.style.visibility=wash>.01?'':'hidden'}
      if(beat++%2===0)label();if(beat%6===1){const g=r.ground(p.x,p.z);alt.textContent=(Math.round(p.y*100)*10).toLocaleString('en-US')+' m';agl.textContent=(Math.round(max(0,p.y-g-.012)*100)*10).toLocaleString('en-US')+' m';vario.style.transform=`scaleY(${clamp(p.vy*(p.kind==='glider'?6:2),-1,1).toFixed(2)})`;vario.className=p.vy>0?'up':''}
      if(clock>hintUntil)say.classList.remove('on');if(beat%15===2)W()?.mood?.({wind:clamp(.16+p.v*.5+max(0,p.y-3)*.05,0,.85),birds:p.y-r.ground(p.x,p.z)<1&&p.y<3&&!r.dark?.35:0,night:r.dark&&p.y<3?.2:0,plane:p.kind==='drone'?.1:0});
      if(leaving&&me.t>1.55&&!me.gone){me.gone=true;arrive(leaving)}}
    async function arrive(q){keep();left.p.y+=.6;const to=q.visit?'#visit-'+q.id.slice(2):'#trail-'+q.id,till=async(f,ms)=>{const s=performance.now();while(performance.now()-s<ms&&!f())await new Promise(z=>setTimeout(z,40))};
      cancelAnimationFrame(me.raf);me.still=true;history.replaceState(null,'',to);window.SOARING=false;if(q.visit)window.HOLD=false;me.leaving=true;window.openPage();
      if(q.visit)await till(()=>document.body.classList.contains('walking'),12000);else await Promise.race([document.querySelector('#sheet .hero img')?.decode?.().catch(()=>{}),new Promise(z=>setTimeout(z,900))]);await new Promise(z=>setTimeout(z,150));if(now===me)stop()}

    const size=()=>{wide=innerWidth;tall=innerHeight;gl.setPixelRatio(min(devicePixelRatio||1,weak?1.25:1.75,sqrt((weak?.9e6:2.6e6)/(wide*tall)))*r.q);gl.setSize(wide,tall,false);const a=wide/tall;for(const c of[cam,nearCam]){c.aspect=a;c.fov=a<.8?74:60;c.updateProjectionMatrix()}for(const t of tags)t.w=0};size();addEventListener('resize',size);document.fonts?.ready.then(()=>{for(const t of tags)t.w=0});
    r.canvas.addEventListener('webglcontextlost',e=>{if(now!==me||leaving==='far')return;e.preventDefault();keep();stop();location.replace('#world')});
    me.draw=draw;me.size=size;me.api={p,r,flyTo,landAt,get target(){return target},get auto(){return auto},TH,spots,peaks,get grounded(){return grounded},get lifted(){return lifted},open,across};
    hint(back?'Back in the air.':home?'You took off from '+home.name+'.':S.start.say,4.5);setTimeout(()=>{if(now===me&&!used)hint(phone?'Drag a finger to steer.':'Move the mouse or use the arrow keys to steer.',6)},4600);setTimeout(()=>{if(now===me&&p.kind==='glider'&&!auto)hint('Birds circle where warm air rises. Circle with them to climb.',6)},12500);
    if(window.SOARHOLD)return;
    // slow computers get fewer pixels first, then less land
    let last=0,sum=0,n=0;const loop=t=>{if(now!==me||me.still)return;me.raf=requestAnimationFrame(loop);const ms=last?t-last:16;last=t;draw(min(.05,ms/1000));if(ms<250&&clock>1.5){sum+=ms;if(++n===24){const avg=sum/n;me.avg=avg;if(avg>23){if(r.q>.55){r.q=max(.55,r.q*.84);size()}else if(r.detail>.7)r.detail=.7}sum=n=0}}};me.raf=requestAnimationFrame(loop);
  }
  function stop(){const me=now;if(!me)return;now=null;cancelAnimationFrame(me.raf);me.off?.();window.SOARING=false;window.HOLD=false;window.WORLD?.mood?.(null);document.body.classList.remove('flying');me.box.classList.add('done');for(const e of me.box.querySelectorAll('button'))e.disabled=true;
    setTimeout(()=>{me.box.remove();me.rig?.end()},620);window.dispatchEvent(new Event('sheet'))}
  return{go,stop,get now(){return now},get left(){return left},get landing(){return !!now?.leaving}};
})();
