// © 2026 Subash Hamal. All rights reserved, see LICENSE.txt
// The valley below Everest: river, terraces, forest, village, bridge and base camp.
// Everything here is drawn by code. p is the distance up the valley; z = -p. One unit is roughly 3 metres.
function makeValley({weak,phone}){
  const {sin,cos,abs,max,min,exp,floor,PI}=Math,V=(x,y,z)=>new THREE.Vector3(x,y,z);
  const sm=(x,a,b)=>{x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)},mx=(a,b,t)=>a+(b-a)*t;
  let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},rr=(a,b)=>a+(b-a)*rnd();
  const hash=(x,y)=>{const s=sin(x*127.1+y*311.7)*43758.5453;return s-floor(s)};
  const noise=(x,y)=>{const i=floor(x),j=floor(y);let a=x-i,b=y-j;a=a*a*(3-2*a);b=b*b*(3-2*b);return mx(mx(hash(i,j),hash(i+1,j),a),mx(hash(i,j+1),hash(i+1,j+1),a),b)};
  const fbm=(x,y)=>noise(x,y)*.55+noise(x*2.1+7,y*2.1)*.3+noise(x*4.3,y*4.3+3)*.15;
  const lin=h=>new THREE.Color(h).convertSRGBToLinear();

  // --- shape of the land
  const rx=p=>5*sin(p*.045+.5)+2.4*sin(p*.11);
  const fy=p=>p*.03+4*sm(p,55,125);
  const bridgeP=50,campP=116,teaP=27;
  const wide=p=>2.7*(1-.72*sm(p,62,108));
  const ground=(x,p)=>{
    const d=x-rx(p),a=abs(d),w=wide(p);
    let s=max(0,a-8-3*noise(p*.07,d>0?2:9)-5*sm(p,95,112)*(1-sm(p,124,140)));
    let h=s*.27+Math.pow(s,1.45)*.052;
    h*=(.36+.64*sm(p,46,112))*(1-.35*sm(p,90,170));
    h+=(1-abs(fbm(x*.055,p*.055)*2-1))*min(1,s/9)*7*(.4+.6*sm(p,40,100))*(1-.3*sm(p,110,170));
    if(d>0){ // rice terraces on the sunny side
      const t=sm(p,2,10)*(1-sm(p,44,54))*sm(s,.5,3)*(1-sm(h,13,19));
      if(t>0){const q=1.15,k=h/q,f=k-floor(k);h=mx(h,(floor(k)+sm(f,.72,1))*q,t)}
    }
    h+=(fbm(x*.35,p*.35)-.5)*mx(.5,1.5,sm(p,80,112))*min(1,max(0,a-w)/3);
    h-=(1.5*exp(-Math.pow(a/w,4))+.5*exp(-Math.pow(a/(w*1.7),4)))*(1-sm(p,92,106));
    // gorge under the bridge
    h-=1.6*exp(-Math.pow((p-bridgeP)/9,2))*exp(-Math.pow(a/4.6,6));
    return fy(p)+h;
  };
  const tx=p=>rx(p)+mx(5.6,-5.6,sm(p,bridgeP-1,bridgeP+1)); // the footpath changes bank at the bridge

  // --- shared look: haze that matches the sky, and a soft edge far away
  const S={haze:{value:V(.8,.85,.9)},all:{value:1},time:{value:0},far:{value:1},near:{value:0},air:{value:1},
    // only the Kathmandu valley switches these on: haze that lies low over the ground and shines towards the sun, and shade baked from the real houses around you
    mist3:{value:new THREE.Vector4(0,.02,0,.5)},eye3:{value:new THREE.Vector3}/* where the camera is: the light materials of phones are not told by three.js */,shadeAt:{value:new THREE.Vector4(0,0,1,0)},shadeY:{value:new THREE.Vector3(0,1,0)},shadeT:{value:null}};
  const patch=(m,extra)=>{m.transparent=true;const own=JSON.stringify(extra||'');m.customProgramCacheKey=()=>own; // different paint needs a different program
    m.onBeforeCompile=sh=>{LOOK.dress(m,sh,extra);
    Object.assign(sh.uniforms,{haze:S.haze,vis:S.all,time:S.time,far:S.far,near:S.near,thick:S.air,mist3:S.mist3,eye3:S.eye3,shadeAt:S.shadeAt,shadeY:S.shadeY,shadeT:S.shadeT,sunTo:LOOK.U.sunD});
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying float dep;varying vec3 wp;uniform float time;'+(extra?.head||''))
      .replace('#include <begin_vertex>','#include <begin_vertex>\n'+(extra?.move||''))
      .replace('#include <project_vertex>',`#include <project_vertex>
        dep=-mvPosition.z;vec4 w4=vec4(transformed,1.);
        #ifdef USE_INSTANCING
        w4=instanceMatrix*w4;
        #endif
        wp=(modelMatrix*w4).xyz;`);
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
      varying float dep;varying vec3 wp;uniform vec3 haze;uniform float vis,far,near,thick;uniform vec4 mist3,shadeAt;uniform vec3 eye3;uniform vec3 shadeY;uniform sampler2D shadeT;uniform vec3 sunTo;
      vec4 shadeMap(vec3 q){vec2 u=(q.xz-shadeAt.xy)*shadeAt.z,e=min(u,1.-u);return texture2D(shadeT,u)*vec4(vec2(smoothstep(0.,.08,min(e.x,e.y))),1.,1.);}
      float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
      float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`)
      .replace('#include <color_fragment>','#include <color_fragment>\n'+(extra?.ground?extra.cut||'':extra?.paint||''))
      .replace('vec3 outgoingLight =','if(shadeAt.w>0.){vec4 o_=shadeMap(wp);float h_=max(0.,wp.y-shadeY.x-o_.b*shadeY.y),a_=(1.-.72*o_.g*exp(-h_*.12))*(1.-.70*smoothstep(.03,.5,o_.r)*exp(-h_*.9));a_=mix(1.,a_,shadeAt.w);reflectedLight.indirectDiffuse*=pow(vec3(a_),vec3(.92,1.02,1.12));reflectedLight.directDiffuse*=mix(1.,a_,.55);reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.56,.24)*(o_.a*o_.a*exp(-h_*.30)*shadeY.z);}\nvec3 outgoingLight =')
      .replace('#include <fog_fragment>',`float hf=1.-exp(-max(dep*min(far,1.)-14.,0.)*.0165*thick);vec3 hz_=haze;
        if(mist3.x>0.){vec3 v_=wp-eye3;float l_=length(v_),g_=v_.y*mist3.y;hf=1.-exp(-mist3.x*l_*exp(-max(0.,eye3.y-mist3.z)*mist3.y)*(abs(g_)<.001?1.:(1.-exp(-g_))/g_));hz_=haze+vec3(.16,.08,-.03)*mist3.w*pow(max(dot(v_/l_,normalize(sunTo)),0.),5.);}
        gl_FragColor.rgb=mix(gl_FragColor.rgb,hz_,clamp(hf,0.,.93));
        gl_FragColor.a*=(1.-smoothstep(82.,118.,dep*far))*vis;`);
  };return m};
  // branches between the camera and the walker open up, so they never fill the picture
  const thin={paint:'if(near>0.&&fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))>smoothstep(near*.55,near,dep))discard;'};
  const scene=new THREE.Scene;

  // --- land
  const cols=weak?110:190,rows=weak?250:430,P0=-14,P1=215;
  const pos=[],col=[],idx=[],C={grass:lin('#5f7f34'),moss:lin('#3f5f2c'),gold:lin('#b59a45'),mud:lin('#7a6242'),path:lin('#c2a577'),rock:lin('#7d766c'),dry:lin('#8c7a4e'),snow:lin('#cdd5de'),sand:lin('#a79e8e')},c=new THREE.Color;
  const paintLand=(x,p,y)=>{
      const d=x-rx(p),a=abs(d),e=.5,sl=Math.hypot(ground(x+e,p)-ground(x-e,p),ground(x,p+e)-ground(x,p-e))/(2*e),n=fbm(x*.16,p*.16);
      c.copy(C.moss).lerp(C.grass,sm(n,.3,.62));
      const h=y-fy(p),ter=d>0?sm(p,4,10)*(1-sm(p,44,54))*sm(h,.8,2)*(1-sm(h,13,18)):0;
      if(ter>0){const k=floor(h/1.15);c.lerp(hash(k,3)>.45?C.gold:C.grass,ter*.85);c.lerp(C.mud,ter*sm(sl,.6,1.4)*.7)}
      c.lerp(C.dry,sm(p+n*24,62,88)*.85);
      c.lerp(C.rock,max(sm(sl,.95,1.7)*(1-ter),sm(p+n*26,86,108)*.9));
      c.lerp(C.sand,(1-sm(a,wide(p)*1.0,wide(p)*1.9))*.8);
      c.lerp(C.path,(1-sm(abs(x-tx(p)),.35,.85))*(1-sm(p,118,124))*(abs(p-bridgeP)<4?0:.95));
      c.lerp(C.snow,sm(p+n*34+max(0,h)*.7,104,126)*(1-sm(sl,1.1,2)*.6));
      return c};
  for(let j=0;j<rows;j++){
    const p=P0+(P1-P0)*Math.pow(j/(rows-1),1.25);
    for(let i=0;i<cols;i++){
      const u=i/(cols-1)*2-1,x=rx(p)+Math.sign(u)*Math.pow(abs(u),1.7)*62,y=ground(x,p);
      pos.push(x,y,-p);
      paintLand(x,p,y);
      col.push(c.r,c.g,c.b);
      if(i<cols-1&&j<rows-1){const k=j*cols+i;idx.push(k,k+1,k+cols,k+1,k+cols+1,k+cols)}
    }}
  // the height of the land as it is drawn, so feet stand on it and not in it
  const drawn=(x,p)=>{const v=Math.pow(max(0,(p-P0)/(P1-P0)),1/1.25)*(rows-1),j=min(rows-2,floor(v)),line=j=>{const q=P0+(P1-P0)*Math.pow(j/(rows-1),1.25),d=(x-rx(q))/62,a=min(cols-1.001,max(0,(Math.sign(d)*Math.pow(abs(d),1/1.7)+1)/2*(cols-1))),i=floor(a),k=(j*cols+i)*3,t=(x-pos[k])/(pos[k+3]-pos[k]);return pos[k+1]+(pos[k+4]-pos[k+1])*t},p0=P0+(P1-P0)*Math.pow(j/(rows-1),1.25),p1=P0+(P1-P0)*Math.pow((j+1)/(rows-1),1.25),t=(p-p0)/(p1-p0);return line(j)*(1-t)+line(j+1)*t};
  const lg=new THREE.BufferGeometry;lg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));lg.setAttribute('color',new THREE.Float32BufferAttribute(col,3));lg.setIndex(idx);lg.computeVertexNormals();
  const land=new THREE.Mesh(lg,patch(new THREE.MeshLambertMaterial({vertexColors:true}),{ground:true}));
  land.renderOrder=-1;land.receiveShadow=true;land.castShadow=true;scene.add(...LOOK.strips(land,cols,rows,weak?8:12));

  // --- building blocks
  const bake=(list)=>{const P=[],N=[],Q=[],X=[];
    for(const [g0_,m,color] of list){let g0=g0_===ball&&LOOK.kind(color,ball,'valley')===LOOK.K.leaf&&Math.hypot(m.elements[0],m.elements[1],m.elements[2])>.4?LOOK.leafy(1):g0_;LOOK.tag(X,X.length,g0,m,color,'valley');let g=g0.index?g0.toNonIndexed():g0.clone();g.applyMatrix4(m);const k=color.isColor?color:lin(color),a=g.attributes;P.push(...a.position.array);N.push(...a.normal.array);
      for(let i=0;i<a.position.count;i++)Q.push(k.r,k.g,k.b)}
    const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(Q,3));g.setAttribute('tx',new THREE.Float32BufferAttribute(X,4));return g};
  const M=(x,y,z,ry=0,sx=1,sy=1,sz=1,rx_=0,rz=0)=>new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx_,ry,rz)),V(sx,sy,sz));
  const box=new THREE.BoxGeometry(1,1,1),cyl=new THREE.CylinderGeometry(.5,.5,1,weak?8:14),cone=new THREE.ConeGeometry(1,1,weak?8:14),fir=(()=>{const g=new THREE.ConeGeometry(1,1,weak?10:14,1,true),a=g.attributes.position;for(let i=0;i<a.count;i++)if(a.getY(i)<0){const k=i%2?.74:1.12;a.setXYZ(i,a.getX(i)*k,a.getY(i)-(i%2?-.1:.12),a.getZ(i)*k)}g.computeVertexNormals();return g})(),ball=new THREE.IcosahedronGeometry(1,weak?1:3);LOOK.hint(box,'box');LOOK.hint(cyl,'cyl');LOOK.hint(cone,'cone');LOOK.hint(ball,'ball');
  const gable=(()=>{const g=new THREE.BufferGeometry,a=[-.5,0,.5],q=[[-.5,0,.5],[.5,0,.5],[.5,1,0],[-.5,0,.5],[.5,1,0],[-.5,1,0],[.5,0,-.5],[-.5,0,-.5],[-.5,1,0],[.5,0,-.5],[-.5,1,0],[.5,1,0],[-.5,0,-.5],[-.5,0,.5],[-.5,1,0],[.5,0,.5],[.5,0,-.5],[.5,1,0]];g.setAttribute('position',new THREE.Float32BufferAttribute(q.flat(),3));g.computeVertexNormals();return LOOK.hint(g,'roof')})();
  const obs=[],solid=[],lit=[],lamps=[],BULB=['#ff5a4a','#ffc93c','#4ade80','#5aa9ff','#ff7bd0'].map(lin),FLAME=lin('#ffb347');
  const lamp=(v,size,c)=>lamps.push([v,size,c||FLAME]);
  const put=(g,base,m,c,list=solid)=>list.push([g,base.clone().multiply(m),c]);

  function house(x,p,ry,w,d,h,wall,roof,tall){
    const b=M(x,min(ground(x-1,p),ground(x+1,p),ground(x,p+1),ground(x,p-1))+.05,-p,ry);
    put(box,b,M(0,h*.2,0,0,w+.12,h*.6,d+.12),'#8d8377');put(box,b,M(0,h*.5,0,0,w,h,d),wall);
    put(gable,b,M(0,h,0,0,w+.7,h*.55,d+.9),roof);
    const n=max(2,Math.round(w/1.1));
    for(let k=0;k<n;k++)for(let f=0;f<(tall?2:1);f++){const wx=(k-(n-1)/2)*w/n,wy=tall?h*(.3+f*.42):h*.55;
      if(!f&&k===n>>1){put(box,b,M(wx,h*.24,d/2+.07,0,.42,h*(tall?.4:.62),.08),'#5b3a22');continue}
      put(box,b,M(wx,wy,d/2+.03,0,.52,.56,.08),'#2f6b72');put(box,b,M(wx,wy,d/2+.06,0,.36,.4,.08),'#ffd48a',lit);if(!f||tall)for(const q of[-.16,.16])lamp(V(wx+q,wy-.3,d/2+.16).applyMatrix4(b),.16)}
    // Tihar: strings of coloured bulbs under the eaves
    const nb=Math.round(w/.3);for(let k=0;k<=nb;k++)lamp(V((k/nb-.5)*(w+.6),h-.04-.1*abs(sin(k*PI/4)),d/2+.47).applyMatrix4(b),.13,BULB[k%5]);
    obs.push([x,p,Math.max(w,d)*.56]);return b}

  // village on both banks, tea house with a porch
  const W=['#efe6d6','#e9dcc6','#d9c7ab','#f2ece0'],Rf=['#3d6f8e','#486b4d','#8a4b34','#5b6670','#3d6f8e'];
  for(const [o,p,r,w] of [[11.5,9,-.9,2.6],[14.8,13,-1.2,2.2],[10.4,16,-.7,2.4],[15,20,-1,2.8],[-10,12,.9,2.4],[-12.6,18,1.1,2.6],[-10.2,31,.8,2.2],[14.6,33,-1.1,2.3],[11,38,-.9,2.5],[-13.4,36,1,2.2]])
    house(rx(p)+o,p,r,w,1.9,1.55,W[floor(rnd()*4)],Rf[floor(rnd()*5)]);
  const tX=rx(teaP)+9.4,tea=house(tX,teaP,-.95,4.4,2.6,2.7,'#f4eadb','#a63f2b',true);
  put(box,tea,M(0,1.28,1.9,0,4.4,.1,1.3),'#7a4f2e');for(const k of[-2,-.7,.7,2])put(cyl,tea,M(k,.64,2.45,0,.13,1.3,.13),'#7a4f2e');
  // two carved wooden benches out front, a low table with milk tea, and a stool
  const yard=(x,z,ry=0)=>{const q=V(x,0,z).applyMatrix4(tea);return M(q.x,ground(q.x,-q.z),q.z,-.95+ry)};
  const WOOD='#6b3f22',EDGE='#8a5a34',DARK='#47270f';
  const bench=(b,w)=>{put(box,b,M(0,.235,0,0,w,.05,.36),EDGE);put(box,b,M(0,.19,.15,0,w,.06,.03),WOOD);put(box,b,M(0,.275,.01,0,w-.16,.035,.31),'#a92f22');for(let k=0;k<w/.2-1;k++)put(box,b,M(-w/2+.17+k*.2,.295,.01,PI/4,.075,.006,.075),k%2?'#e8b53a':'#23676a');
    for(const s of[-1,1]){put(box,b,M(s*(w/2-.03),.21,.0,0,.07,.42,.34),WOOD);put(box,b,M(s*(w/2-.03),.43,.02,0,.09,.05,.38),EDGE);put(ball,b,M(s*(w/2-.03),.45,.2,0,.055,.055,.055),DARK);put(box,b,M(s*(w/2-.03),.5,-.17,0,.08,.92,.07),WOOD);put(ball,b,M(s*(w/2-.03),1,-.17,0,.05,.07,.05),EDGE)}
    put(box,b,M(0,.42,-.17,0,w,.05,.05),EDGE);put(box,b,M(0,.86,-.17,0,w,.09,.06),EDGE); // the back is a lattice, like the old windows
    for(let k=0,n=Math.round(w/.16);k<=n;k++)for(const s of[-1,1])put(box,b,M((k/n-.5)*(w-.16),.64,-.17+s*.008,0,.022,.52,.018,0,s*.55),s>0?WOOD:DARK);
    for(let k=0;k<5;k++)put(ball,b,M((k-2)*.13,.9+.05*(2-abs(k-2)),-.17,0,.07,.05,.035),EDGE)};
  const seat=yard(-1.35,3.25),pal=yard(1.65,3.25,-.35),table=yard(-1.25,3.98);bench(seat,1.9);bench(pal,1.3);
  put(box,table,M(0,.27,0,0,.95,.05,.42),EDGE);put(box,table,M(0,.22,0,0,.86,.06,.34),WOOD);for(const a of[-.38,.38])for(const c of[-.14,.14])put(box,table,M(a,.11,c,0,.06,.22,.06),DARK);
  for(const a of[-.24,.1]){put(cyl,table,M(a,.345,-.06,0,.085,.1,.085),'#c98f5e');put(cyl,table,M(a,.4,-.06,0,.088,.015,.088),'#f3dcc0');put(cyl,table,M(a,.299,-.06,0,.14,.01,.14),'#e6e0d2')}
  put(ball,table,M(.36,.38,.04,0,.1,.09,.1),'#b9bdc1');put(cyl,table,M(.36,.48,.04,0,.05,.04,.05),'#8a8f94');put(cone,table,M(.24,.41,.04,0,.03,.12,.03,0,1),'#b9bdc1');put(cyl,table,M(-.08,.31,.1,0,.2,.02,.2),'#e6e0d2');for(let k=0;k<4;k++)put(ball,table,M(-.08+.05*cos(k*1.6),.335,.1+.05*sin(k*1.6),0,.035,.02,.035),'#d9a55c');
  put(box,tea,M(1.5,3.7,-.4,0,.5,1.2,.5),'#8d8377');
  // marigold garlands along the porch, and lamps on its edge
  for(let k=0;k<=44;k++){const t=k/44;put(ball,tea,M((t-.5)*4.3,1.24-.26*abs(sin(t*PI*4)),2.56,0,.075,.075,.075),k%4?'#f08a1d':'#f6c12c');if(k%4===2)lamp(V((t-.5)*4.2,1.42,2.45).applyMatrix4(tea),.17)}
  // the visitors' board, with paper notes pinned to it
  const bd=tea.clone().multiply(M(-3.9,0,2.5,.12));bd.elements[13]=ground(bd.elements[12],-bd.elements[14])-.05;
  for(const k of[-.92,.92])put(cyl,bd,M(k,.95,0,0,.12,1.95,.12),'#5b3a22');put(box,bd,M(0,1.25,0,0,1.8,1.15,.08),'#9a6b3f');for(const k of[.66,1.84])put(box,bd,M(0,k,.03,0,1.94,.09,.12),'#6d4526');put(gable,bd,M(0,1.93,0,0,2.3,.32,.6),'#a63f2b');
  [[-.6,1.5],[-.1,1.52],[.45,1.48],[-.42,1.02],[.12,1],[.64,.98]].forEach(([x,y],k)=>{put(box,bd,M(x,y,.06,0,.36,.32,.02,0,[.1,-.08,.05,-.12,.07,-.05][k]),['#fff6d8','#ffe08a','#f7c9c0','#cfe6d2','#fffaf0','#cfe0f2'][k]);put(ball,bd,M(x,y+.12,.08,0,.03,.03,.03),'#c93a2e')});
  const boardAt=V(0,1.3,.1).applyMatrix4(bd);for(let k=0;k<7;k++)lamp(V((k/6-.5)*1.9,1.95,.34).applyMatrix4(bd),.13,BULB[k%5]);
  // chorten: white dome with a gold spire
  const chorten=(x,p,s)=>{const b=M(x,ground(x,p)-.1,-p,.3,s,s,s);put(box,b,M(0,.3,0,0,2,.7,2),'#e9e3d8');put(box,b,M(0,.8,0,0,1.5,.5,1.5),'#f3eee4');put(ball,b,M(0,1.5,0,0,.8,.75,.8),'#f7f3ea');put(box,b,M(0,2.3,0,0,.5,.36,.5),'#d6a53a');put(cone,b,M(0,3,0,0,.28,1.2,.28),'#d6a53a')};
  chorten(rx(43)+6.6,42.4,.95);chorten(rx(80)-5.8,80,1.25);
  // tree houses on the far bank
  for(const [o,p,s] of[[-15.5,24,1.15],[-17,29,1]]){
    const x=rx(p)+o,b=M(x,ground(x,p)-.2,-p,.75,s,s,s);
    put(cyl,b,M(0,3.1,0,0,.95,6.6,.95),'#5d4128');put(cyl,b,M(0,3.2,0,0,3.9,.16,3.9),'#8a5a34');put(box,b,M(0,4.05,-.1,0,2,1.6,1.7),'#a87443');put(gable,b,M(0,4.85,-.1,0,2.8,1.1,2.6),'#4c5f35');
    put(box,b,M(-.45,4.1,.78,0,.5,.55,.08),'#ffd48a',lit);put(box,b,M(.45,3.85,.78,0,.5,1,.06),'#5b3a22');
    for(let k=0;k<9;k++)put(box,b,M(.45,.35+k*.34,1.72+.02*(9-k),0,.6,.07,.07),'#8a5a34');for(const q of[.17,.73])put(box,b,M(q,1.7,1.84,0,.07,3.3,.07,.05),'#8a5a34');
    for(let k=0;k<5;k++)put(ball,b,M(cos(k*1.3)*1.7,6+sin(k*2.2)*.5,sin(k*1.3)*1.5-.3,0,1.5,1.1,1.4),k%2?'#3f6b2f':'#4f7d36');
  }
  // base camp
  const cY=(x,p)=>ground(x,p),tents=[];
  for(const [o,p,r,k,s] of[[3.6,113,.4,'#e9912a',1.15],[6.8,116.5,-.5,'#e2b32c',1],[-3.8,115,.2,'#e9912a',1],[1,120,.1,'#d9542b',1.1],[-7,118.5,.9,'#e2b32c',1.05],[-1.9,110.5,.6,'#3f7fb0',.85],[8.6,112,1.1,'#d9542b',.9],[-6.4,111.5,-.3,'#e2b32c',.8]]){
    const x=rx(p)+o,b=M(x,cY(x,p)-.12,-p,r,s,s,s);put(new THREE.SphereGeometry(1.25,14,7,0,PI*2,0,PI/2),b,M(0,0,0,0,1.15,1,1),k);put(new THREE.CircleGeometry(.52,12),b,M(0,.5,1.2,0,.9,1,1,-.32),'#3a2a22');tents.push([x,p])}
  const pX=rx(campP)+1.6,pY=ground(pX,campP+1);put(cyl,M(pX,pY,-campP-1),M(0,2.4,0,0,.12,5,.12),'#cfc6b6');
  for(let k=0;k<14;k++)put(ball,M(pX,pY,-campP-1),M(rr(-.6,.6),rr(0,.5),rr(-.6,.6),0,.32,.26,.32),'#8d8780');

  // bridge
  const bA=V(rx(bridgeP)+7.6,0,-bridgeP),bB=V(rx(bridgeP)-7.6,0,-bridgeP);bA.y=ground(bA.x,bridgeP)+.5;bB.y=ground(bB.x,bridgeP)+.5;const by=max(bA.y,bB.y);bA.y=bB.y=by;
  const deck=t=>V(mx(bA.x,bB.x,t),by-1.5*4*t*(1-t),-bridgeP),I=new THREE.Matrix4;
  for(let k=0;k<46;k++){const a=deck(k/46),b=deck((k+1)/46),q=M((a.x+b.x)/2,(a.y+b.y)/2,a.z,0,.27,.09,1.25,0,Math.atan2(b.y-a.y,b.x-a.x));put(box,I,q,k%3?'#9a6d40':'#86592f');
    for(const s of[-.62,.62]){const len=a.distanceTo(b),h=1.05+.75*Math.pow(abs(k/23-1),2),mid=M((a.x+b.x)/2,(a.y+b.y)/2+h,a.z+s,0,len*1.05,.055,.055,0,Math.atan2(b.y-a.y,b.x-a.x));put(box,I,mid,'#5c5a58');if(k%2)put(box,I,M(a.x,a.y+h/2,a.z+s,0,.03,h,.03),'#77736e')}}
  for(const e of[bA,bB])for(const s of[-.7,.7]){put(box,I,M(e.x,e.y+.6,e.z+s,0,.34,3.4,.34),'#8d8377');put(box,I,M(e.x,e.y+2.35,e.z+s,0,.5,.16,.5),'#6d655c')}

  // the red panda's own tree, and the snow leopard's rock
  const pT={x:rx(33)+4.9,p:33},pTy=ground(pT.x,pT.p),tb=M(pT.x,pTy-.1,-pT.p,-.35);
  put(cyl,tb,M(0,2.3,0,0,.5,4.8,.5),'#5d4128');put(cyl,tb,M(-1,2.32,.1,0,.24,2.4,.24,0,PI/2-.08),'#5d4128');put(cyl,tb,M(.5,3.1,-.2,0,.2,1.7,.2,0,-1),'#5d4128');
  for(let k=0;k<8;k++)put(ball,tb,M(cos(k*2.1)*1.05+.25,4.7+sin(k*1.7)*.6,sin(k*2.1)*.9-.4,0,1,.8,.95),k%2?'#3f6b2f':'#4f7d36');
  const lR={x:rx(118)-5.2,p:121},lRy=ground(lR.x,lR.p);put(new THREE.DodecahedronGeometry(1,0),M(lR.x,lRy+.25,-lR.p,.5,1.75,.85,1.15),I,'#7d7872');put(new THREE.DodecahedronGeometry(1,0),M(lR.x-1.5,lRy+.2,-lR.p-.7,1,1.1,.7,.9),I,'#6d6862');

  const things=new THREE.Mesh(bake(solid),patch(new THREE.MeshLambertMaterial({vertexColors:true})));things.renderOrder=-4;things.castShadow=things.receiveShadow=true;scene.add(things);
  const glowM=patch(new THREE.MeshBasicMaterial({vertexColors:true})),glow=new THREE.Mesh(bake(lit),glowM);scene.add(glow);

  // prayer flags: blue, white, red, green, yellow, always in that order
  const FC=['#2f62b5','#f4f1ea','#c93a2e','#2f8a4a','#ecc02f'].map(lin),fp=[],fn=[],fc=[],fw=[],rope=[];
  const string=(a,b,sag,n,s=.42)=>{let q=a.clone();for(let k=0;k<n;k++){const t0=(k+.12)/n,t1=(k+.88)/n,f=t=>{const v=a.clone().lerp(b,t);v.y-=sag*4*t*(1-t);return v},A=f(t0),B=f(t1),k5=FC[k%5];
      const D=B.clone().sub(A).normalize().multiplyScalar(min(s,A.distanceTo(B))*.5),m=A.clone().add(B).multiplyScalar(.5),l=m.clone().sub(D),r=m.clone().add(D),h=V(0,-s*1.05,0),nn=D.clone().cross(h).normalize();
      for(const [v,w] of[[l,0],[r,0],[r.clone().add(h),1],[l,0],[r.clone().add(h),1],[l.clone().add(h),1]]){fp.push(v.x,v.y,v.z);fn.push(nn.x,abs(nn.y),nn.z);fc.push(k5.r,k5.g,k5.b);fw.push(w,k*1.7+a.x)}
      const e=f((k+1)/n);rope.push(q.x,q.y,q.z,e.x,e.y,e.z);q=e}};
  const up=(v,y)=>V(v.x,v.y+y,v.z);
  for(const s of[-.7,.7])string(up(bA,2.3).add(V(0,0,s)),up(bB,2.3).add(V(0,0,s)),1.05,weak?22:30,.46);
  string(V(tX-2,ground(tX,teaP)+3.9,-teaP+2),V(rx(teaP)+4.6,ground(rx(teaP)+5,teaP-6)+3,-teaP+7),.7,12);
  for(const [o,p] of[[7.4,111],[-7.6,112],[-3,121],[6.4,122],[.4,107.5]]){const x=rx(p)+o;string(V(pX,pY+4.8,-campP-1),V(x,ground(x,p)+.25,-p),.35,weak?12:17,.4)}
  {const p=80,x=rx(p)-5.8;string(V(x,ground(x,p)+4.3,-p),V(x-5,ground(x-5,p+3)+.8,-p-3),.4,9);string(V(x,ground(x,p)+4.3,-p),V(x+4.6,ground(x+4.6,p-3)+.8,-p+3),.4,9)}
  const fg=new THREE.BufferGeometry;for(const [k,a,n] of[['position',fp,3],['normal',fn,3],['color',fc,3],['fw',fw,2]])fg.setAttribute(k,new THREE.Float32BufferAttribute(a,n));
  const flags=new THREE.Mesh(fg,patch(new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide,emissive:0x0c0c0c}),{head:'attribute vec2 fw;',move:'transformed.z+=sin(time*4.5+fw.y)*.13*fw.x;transformed.x+=sin(time*3.1+fw.y*.7)*.07*fw.x;transformed.y+=abs(sin(time*2.6+fw.y))*.09*fw.x;'}));flags.frustumCulled=false;scene.add(flags);
  const rg=new THREE.BufferGeometry;rg.setAttribute('position',new THREE.Float32BufferAttribute(rope,3));scene.add(new THREE.LineSegments(rg,patch(new THREE.LineBasicMaterial({color:0x6b6156}))));

  // --- forest
  const pine=weak?LOOK.pine(7,5):LOOK.pine(),pine2=weak?pine:LOOK.pine(8,5); // the far ones are simpler
  const thin1=LOOK.crown(10),bud=LOOK.hint(new THREE.IcosahedronGeometry(1,1),'ball'),bush=bake([[cyl,M(0,.5,0,0,.2,1.1,.2),'#5a4029'],[ball,M(0,1.5,0,0,1.05,.85,1),'#33582c'],[ball,M(.6,1.25,.3,1,.6,.5,.6),'#3d6632'],...Array.from({length:13},(_,k)=>[bud,M(cos(k*2.4)*(.55+.4*((k%3)/2)),1.5+sin(k*1.7)*.62,sin(k*2.4)*(.55+.4*((k%3)/2)),0,.23,.2,.23),k%3?'#c8243c':'#e0566a'])]);
  // the same bush for far away, with fewer leaves
  const bush2=bake([[cyl,M(0,.5,0,0,.2,1.1,.2),'#5a4029'],[thin1,M(0,1.5,0,0,1.05,.85,1),'#33582c'],[thin1,M(.6,1.25,.3,1,.6,.5,.6),'#3d6632'],...Array.from({length:13},(_,k)=>[bud,M(cos(k*2.4)*(.55+.4*((k%3)/2)),1.5+sin(k*1.7)*.62,sin(k*2.4)*(.55+.4*((k%3)/2)),0,.23,.2,.23),k%3?'#c8243c':'#e0566a'])]);
  const stone=bake([[new THREE.DodecahedronGeometry(1,0),I,'#ffffff']]);
  const clear=(x,p,room=1.6)=>abs(x-tx(p))>room&&!solidNear(x,p),spots=[[tX,teaP,5],[rx(12.4)+8.5,12.4,3.6],[rx(9)+7,9,2.6],[pT.x,pT.p,2.4],[rx(50)+8.6,50,3.2],[rx(50)-8.6,50,3],[rx(21)+7,21,2.7],[rx(38)+7,37.8,2.9],[rx(46)+7,45.6,2.3],[rx(5)+7,5.4,2.4],[rx(24)-13.4,22,3],[rx(29)-14.8,27,3],[bd.elements[12],-bd.elements[14],1.6],...[[11.5,9],[14.8,13],[10.4,16],[15,20],[-10,12],[-12.6,18],[-10.2,31],[14.6,33],[11,38],[-13.4,36],[-15.5,24],[-17,29],[6.6,42.4]].map(([o,p])=>[rx(p)+o,p,2.9])];
  function solidNear(x,p){return spots.some(([a,b,r])=>(x-a)**2+(p-b)**2<r*r)}
  const plant=(g,n,make,tint)=>{const m=new THREE.InstancedMesh(g,patch(g===stone?(LOOK.rich?new THREE.MeshLambertMaterial({vertexColors:true}):new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:0})):new(g===pine||g===pine2?LOOK.Plain:THREE.MeshLambertMaterial)({vertexColors:true,side:g===pine||g===pine2?THREE.DoubleSide:THREE.FrontSide}),g===stone?undefined:thin),n),k=new THREE.Color;let i=0,tries=0;
    while(i<n&&tries++<n*40){const q=make();if(!q)continue;m.setMatrixAt(i,q);const [a,b,d]=tint();m.setColorAt(i,k.setRGB(a,b,d));const e=q.elements,s=Math.hypot(e[0],e[1],e[2]);if(g!==stone||s>.3)obs.push([e[12],-e[14],s*(g===pine||g===pine2?.34:g===bush?.75:.8),g===pine||g===pine2]);i++}
    m.count=i;m.castShadow=true;m.receiveShadow=g!==stone;m.frustumCulled=false;scene.add(...LOOK.split(m,g===pine||g===pine2?{cell:12,far:pine2,at:26,order:-3}:g===bush?{cell:16,far:bush2,at:24,order:-3}:{cell:24,order:-2}));return m};
  for(const[tree,n,near,far]of weak?[[pine,620,7.5,49.5]]:[[pine,760,7.5,19],[pine,940,17,49.5]])plant(tree,n,()=>{const p=rr(-12,92),sd=rnd()<.62?-1:1,d=sd*(near+Math.pow(rnd(),1.4)*(far-near)),x=rx(p)+d;
    if(rnd()<sm(p,56,92)*.93||abs(d)<wide(p)+3||!clear(x,p,2.7))return;
    const h=ground(x,p)-fy(p);if(d>0&&p>1&&p<53&&h>.9&&h<15&&rnd()<.95)return;
    const s=rr(.75,1.5)*mx(1,.6,sm(p,50,92));return M(x,ground(x,p)-.15,-p,rr(0,6),s*rr(.85,1.1),s,s)},()=>{const k=rr(.75,1.35);return[k*rr(.9,1.15),k,k*rr(.8,1)]});
  plant(bush,weak?60:130,()=>{const p=rr(-8,58),sd=rnd()<.5?-1:1,x=rx(p)+sd*rr(5,16);if(!clear(x,p)||abs(x-rx(p))<4.6)return;const s=rr(.6,1.15);return M(x,ground(x,p)-.1,-p,rr(0,6),s,s,s)},()=>{const k=rr(.85,1.15);return[k,k,k]});
  plant(stone,weak?220:480,()=>{const up_=rnd()<.6,p=up_?rr(78,135):rr(-10,95),sd=rnd()<.5?-1:1,x=rx(p)+sd*(up_?rr(1.5,22):wide(p)*rr(.55,1.6));if(up_&&[...tents,[lR.x,lR.p]].some(([a,b])=>(a-x)**2+(b-p)**2<5))return;const s=up_?rr(.15,.8):rr(.12,.45);return M(x,ground(x,p)+s*.1,-p,rr(0,6),s*rr(.8,1.5),s*.75,s,rr(0,3))},()=>{const k=rr(.16,.36);return[k,k*.97,k*.92]});

  // --- river
  const rp=[],ru=[],ri=[],rn=weak?150:260;for(let j=0;j<rn;j++){const p=-14+j/(rn-1)*118,w=wide(p)*1.15;for(let k=0;k<5;k++){const t=k/2-1;rp.push(rx(p)+t*w,fy(p)-.78-1.6*exp(-Math.pow((p-bridgeP)/9,2)),-p);ru.push(t,p);if(k<4&&j<rn-1){const q=j*5+k;ri.push(q,q+1,q+5,q+1,q+6,q+5)}}}
  const wg=new THREE.BufferGeometry;wg.setAttribute('position',new THREE.Float32BufferAttribute(rp,3));wg.setAttribute('uv',new THREE.Float32BufferAttribute(ru,2));wg.setIndex(ri);
  const RU={...LOOK.U,far:S.far,haze:S.haze,vis:S.all,time:S.time,light:{value:V(1,1,1)},sheen:{value:V(1,1,1)}};
  const river=new THREE.Mesh(wg,new THREE.ShaderMaterial({uniforms:RU,transparent:true,
    vertexShader:'varying vec2 q;varying float dep;varying vec3 wp;void main(){q=uv;wp=(modelMatrix*vec4(position,1.)).xyz;vec4 m=modelViewMatrix*vec4(position,1.);dep=-m.z;gl_Position=projectionMatrix*m;}',
    fragmentShader:`varying vec2 q;varying float dep;varying vec3 wp;uniform vec3 haze,light,sheen;uniform float time,vis,far;${LOOK.WATER}
      float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){
        vec2 p=vec2(q.x*2.6,q.y*.55+time*1.15);
        float a=n(p*vec2(1.6,1.))*.6+n(p*vec2(5.2,1.9)+3.)*.4,b=n(p*vec2(13.,3.4)-time*.4)*.6+n(p*vec2(29.,7.))*.4;
        vec3 e=normalize(cameraPosition-wp),nn=ripple(vec2(q.x*3.2,q.y*.8+time*1.5),time,1.6/(1.+dep*.05)+.15);float fr=.04+.96*pow(1.-max(dot(e,nn),0.),4.);vec3 c=mix(vec3(.10,.33,.38),vec3(.30,.60,.62),a);
        float foam=smoothstep(.62,.86,a*.62+b*.34+abs(q.x)*.16);
        c=mix(c*light,sqrt(envS)*.86,clamp(fr*.62,0.,.45));c+=sqrt(sunK)*spark(nn,e,220.)*.9;c=mix(c,vec3(.97)*max(light,vec3(.12)),foam*.85);
        float f=1.-exp(-max(dep*min(far,1.)-14.,0.)*.0165);c=mix(c,haze,clamp(f,0.,.93));
        gl_FragColor=vec4(c,(1.-smoothstep(.86,1.,abs(q.x)))*(1.-smoothstep(90.,102.,q.y))*(1.-smoothstep(82.,118.,dep*far))*vis);}`}));
  scene.add(river);

  // --- birds
  const bg=new THREE.BufferGeometry;bg.setAttribute('position',new THREE.Float32BufferAttribute([0,0,-.28,0,0,.2,.95,0,.1, 0,0,.2,0,0,-.28,-.95,0,.1],3));
  const BU={time:S.time,vis:S.all,ink:{value:V(.12,.14,.18)}},nb=weak?9:16,birds=new THREE.InstancedMesh(bg,new THREE.ShaderMaterial({uniforms:BU,transparent:true,side:THREE.DoubleSide,
    vertexShader:'uniform float time;void main(){vec3 p=position;float ph=instanceMatrix[3].x*.7+instanceMatrix[3].y;p.y+=abs(p.x)*(.15+.55*sin(time*7.+ph));gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);}',
    fragmentShader:'uniform vec3 ink;uniform float vis;void main(){gl_FragColor=vec4(ink,vis*.9);}'}),nb);birds.frustumCulled=false;scene.add(birds);
  const flock=Array.from({length:nb},(_,i)=>({r:rr(6,15),h:rr(5,12),s:rr(.12,.2)*(i%5?1:-1),o:i*.42+rr(0,.5),k:rr(.26,.44)}));

  // --- chimney smoke
  const sc=document.createElement('canvas');sc.width=sc.height=64;const sg=sc.getContext('2d'),gr=sg.createRadialGradient(32,32,2,32,32,31);gr.addColorStop(0,'#ffffffb0');gr.addColorStop(1,'#ffffff00');sg.fillStyle=gr;sg.fillRect(0,0,64,64);
  const steam=[];
  const st=new THREE.CanvasTexture(sc),chim=V(1.5,4.4,-.4).applyMatrix4(tea),puffs=(steam.push(...Array.from({length:4},()=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:st,transparent:true,depthWrite:false}));scene.add(s);return s})),0)||Array.from({length:7},()=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:st,transparent:true,depthWrite:false}));scene.add(s);return s});

  // --- a campfire at base camp, with people around it
  // Subash on the bench, a friend on the other one, and somebody who keeps the tea coming
  const host=makeWild(patch(new THREE.MeshLambertMaterial({vertexColors:true}))),sitter=(b,x,o)=>{const q=host.person(o),w=V(x,0,.02).applyMatrix4(b);q.o.scale.setScalar(1.06);q.o.position.set(w.x,w.y-.02+(o.sit?0:.02),w.z);q.o.rotation.y=-.95+(o.ry||0)+PI;q.y=q.o.position.y;q.o.traverse(m=>m.castShadow=true);scene.add(q.o);return q};
  const SUBASH=sitter(seat,-.5,{self:true,sit:true,cup:true,wave:true,daura:true,coat:'#efe6d3',legs:'#efe6d3'}),mate=sitter(pal,.2,{sit:true,cup:true,daura:true,vest:'#5b2b26',coat:'#e7d5b2',legs:'#e7d5b2',skin:'#8f5c3a',ry:-.35}),maker=sitter(yard(.05,2.55),0,{coat:'#8f2a4a',legs:'#5a2338',skirt:'#b3263a',hair:true,skin:'#b57a50',ry:-.6});
  const atTea=t=>{const k=SUBASH.rest?0:1;SUBASH.lift=(SUBASH.lift??1)+(k-(SUBASH.lift??1))*.06;SUBASH.a[0].rotation.set((1-SUBASH.lift)*(.85+sin(t*1.9)*.12),0,(-2.5-sin(t*6)*.32*(.55+.45*sin(t*.7)))*SUBASH.lift);SUBASH.head.rotation.y=sin(t*.45)*.3;SUBASH.o.position.y=SUBASH.y+sin(t*1.7)*.006;mate.head.rotation.y=.45+sin(t*.6)*.35;mate.head.rotation.x=sin(t*2.6)*.05;maker.head.rotation.y=sin(t*.38+1)*.6;maker.a[1].rotation.x=.5+sin(t*.9)*.2;
    steam.forEach((s,i)=>{const k=(t*.35+i/4)%1,q=V(i%2?-.24:.1,.42+k*.5,-.06+sin(k*6+i)*.03).applyMatrix4(table);s.position.copy(q);s.scale.setScalar(.09+k*.2);s.material.opacity=.38*sin(PI*k)*S.all.value})};
  const camper=makeWild(patch(new THREE.MeshLambertMaterial({vertexColors:true}))),fireX=rx(114.6)-.5,fireP=114.6,fireY=ground(fireX,fireP),crew=[];
  [[0,'#c43a24','#d9486a',1],[1.05,'#2f62b5','#e8b53a',0],[2.0,'#e8a12c','#3d7a52',1],[3.35,'#3d7a52','#d9486a',0],[4.42,'#e8a12c','#ead9b8',0],[5.4,'#d8d2c4','#c43a24',0],[2.72,'#7a4b9c','#ead9b8',1],[3.9,'#efe6d3','#ead9b8',0],[4.98,'#cdd6dc','#c43a24',0]].forEach(([a,coat,hat,cup],i)=>{const q=camper.person({coat,hat:i%2?hat:'#ead9b8',cup:!!cup,sit:i!==3,hair:i===3||i===1||i===6,apron:i===3,guitar:i===4,basuri:i===7,madal:i===8,skin:['#a8714b','#8f5c3a','#c08a62'][i%3]}),x=fireX+cos(a)*1.45,p=fireP-sin(a)*1.45;q.o.scale.setScalar(1.12);q.o.position.set(x,ground(x,p)-(i===3?.02:.17),-p);q.o.rotation.y=Math.atan2(x-fireX,-p+fireP);q.y=q.o.position.y;q.i=i;q.o.traverse(m=>m.castShadow=true);scene.add(q.o);crew.push(q);tents.push([x,p])});tents.push([fireX,fireP]);
  const logs=new THREE.Mesh(bake([...Array.from({length:6},(_,k)=>[cyl,M(cos(k*1.05)*.16,.1,sin(k*1.05)*.16,-k*1.05,.09,.52,.09,0,.95),'#4a2f1b']),...Array.from({length:10},(_,k)=>[ball,M(cos(k*.63)*.46,.03,sin(k*.63)*.46,k,.13,.1,.11),'#6d6862'])]),patch(new THREE.MeshLambertMaterial({vertexColors:true})));logs.position.set(fireX,fireY,-fireP);scene.add(logs);
  const flames=[['#ff4a17',.27,.42],['#ff9326',.19,.66],['#ffe07a',.1,.84]].map(([c,r,h],i)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,7),patch(new THREE.MeshBasicMaterial({color:lin(c)})));m.position.set(fireX,fireY+h/2+.06,-fireP);m.h=h;scene.add(m);return m});
  const burn=time=>{flames.forEach((m,i)=>{const k=1+.18*sin(time*(9+i*3)+i)+.12*sin(time*17+i*2);m.scale.set(1+.1*sin(time*7+i),k,1);m.position.y=fireY+m.h*k/2+.06;m.rotation.y=time*(1+i)});crew.forEach(q=>{q.head.rotation.y=sin(time*.5+q.i*1.9)*.55;q.head.rotation.x=-.08+sin(time*.8+q.i)*.08;if(q.i===3){q.a[1].rotation.z=2.5+sin(time*3)*.25*(sin(time*.3)>0?1:0)}if(q.i===4){const b=time*PI*2/.6;q.a[1].rotation.set(sin(b)*.13,0,sin(b)*.05);q.head.rotation.set(-.3+sin(b/2)*.06,.35+sin(time*.4)*.3,sin(b/2)*.05);q.o.position.y=q.y+abs(sin(b/2))*.006}
    // the flute: it breathes with the tune. The madal: each hand strikes when the drum really sounds (BAND, in app.js)
    if(q.i===7){const on=BAND.flute(time),s_=sin(time*1.7);q.a[0].rotation.set(0,0,0);q.a[1].rotation.set(0,0,0);q.head.rotation.set(-.02,-.2,-.07);q.o.rotation.z=s_*.025*on;q.o.position.y=q.y+sin(time*2.6)*.004*on}
    if(q.i===8){const[l,r]=BAND.hands(time);q.a[0].rotation.set(0,(1-l)*.45-.17,0);q.a[1].rotation.set(0,.17-(1-r)*.45,0);q.head.rotation.set(-.12+sin(time*PI/.6)*.07,.3+sin(time*.5)*.35,sin(time*PI/1.2)*.05);q.o.position.y=q.y+abs(sin(time*PI/.6))*.007}});fireLight.intensity=(LU.on.value*2.6+.25)*(1+.14*sin(time*11)+.09*sin(time*23))};

  // --- animals
  const wild=makeWild(patch(new THREE.MeshLambertMaterial({vertexColors:true}))),pan=wild.panda(),yk=wild.yak(),leo=wild.leopard();
  pan.o.position.copy(V(-1.25,2.42,.1).applyMatrix4(tb));pan.o.scale.setScalar(.8);pan.o.rotation.y=.35;
  leo.o.position.set(lR.x,lRy+.93,-lR.p);leo.o.scale.setScalar(1.15);leo.o.rotation.y=.95;yk.o.scale.setScalar(.95);
  for(const a of[pan,yk,leo]){a.o.traverse(m=>{m.castShadow=a!==yk;m.receiveShadow=true});scene.add(a.o)}
  const shade=new THREE.Mesh(new THREE.CircleGeometry(1,18),new THREE.MeshBasicMaterial({color:0x10140c,transparent:true,opacity:.3,depthWrite:false}));shade.rotation.x=-PI/2;shade.scale.set(.75,.95,1);shade.position.y=.07;yk.o.add(shade);
  // the animals of the river and the forest (beasts.js)
  const beasts=makeBeasts(wild).map((b,k)=>{const x=rx(b.p)+b.o,g=new THREE.Group,wet=abs(b.o)<wide(b.p)*1.05,base=wet?max(drawn(x,b.p),fy(b.p)-.95):drawn(x,b.p),big=b.scale;let y=base;
    if(b.rock){const m=new THREE.Mesh(bake([[ball,M(0,0,0,.4+k,b.rock*1.55,b.rock,b.rock*1.2),'#77736c'],[ball,M(.95*b.rock,-.28,.3,1.2,b.rock*.8,b.rock*.6,b.rock*.7),'#85807a']]),patch(new THREE.MeshLambertMaterial({vertexColors:true})));m.position.set(x,base,-b.p);m.castShadow=m.receiveShadow=true;scene.add(m);y=base+b.rock*.93}
    g.position.set(x,y,-b.p);scene.add(g);for(const[dx,dz,q,turn=0,low]of b.all){q.o.scale.multiplyScalar(big);const px=x+dx*big,pz=-b.p+dz*big,gy=wet||b.rock&&!low?0:drawn(px,-pz)-y;q.o.position.set(dx*big,gy,dz*big);q.o.rotation.y=b.turn+turn;q.o.traverse(m=>{m.castShadow=m.receiveShadow=true});q.o.userData.voice=b.id;g.add(q.o)}
    obs.push([x,b.p,b.rock?b.rock*1.7:.8]);return{id:b.id,o:g,tick:t=>{for(const q of b.all)q[2].tick(t)},p:b.p,size:big}});
  // it walks up the path a little, turns round, and comes back
  const walkYak=time=>{const T=46,q=(time/T)%1,out=q<.5,k=(q*2)%1,go=sm(k,.0,.08)*(1-sm(k,.86,.94)),f=sm(k,.02,.92),p=mx(59.5,70,out?f:1-f),x=tx(p)+.1,d=.4,turn=sm(k,.92,1);
    const face=Math.atan2(tx(p+d)-tx(p-d),-2*d);yk.o.position.set(x,ground(x,p)-.03,-p);yk.o.rotation.y=face+(out?0:PI)+turn*PI;yk.tick(time,go)};

  // --- porters on the trail, going up and coming down
  const busy=makePeople(makeWild(patch(new THREE.MeshLambertMaterial({vertexColors:true})))),onLand=(x,p)=>drawn(x,p)+.01,porters=[[8,45,.1,.55,0,'#8f2a20','#38434f'],[24,45.5,.7,-.42,1,'#2f62b5','#5b4a3c'],[54,108,.3,.3,2,'#3d7a52','#2b3a67'],[72,111,.5,-.35,0,'#c98a2a','#38434f']].slice(0,weak?2:4).map(([from,to,start,side,load,coat,legs],i)=>busy.walker({x:tx,floor:onLand,from,to,start,side,load,speed:.72+i*.05,person:{coat,legs,skin:['#8f5c3a','#a8714b'][i%2],hair:i%2===1},parent:scene}));
  const stall=busy.momo({m:yard(3.55,3.05,PI),parent:scene,puff:st});{const q=V(3.55,0,3.05).applyMatrix4(tea);obs.push([q.x,-q.z,.95])}

  // --- kites over the village, by day
  const kites=[],kc=['#d8371f','#f4c430','#2f62b5','#f4f1ea','#2f8a4a','#e0567a'],kl=[],kg=new THREE.BufferGeometry;
  [[9,12,.95],[-9,20,1.1],[13,27,1],[-4,33,1.2],[16,16,1.05],[6,24,.8],[7,66,1.2],[-9,74,1.3]].forEach(([o,p,s],i)=>{
    const g=new THREE.BufferGeometry,a=lin(kc[i%6]),b=lin(kc[(i+3)%6]);g.setAttribute('position',new THREE.Float32BufferAttribute([0,.62,0,-.6,0,.08,.6,0,.08, -.6,0,.08,0,-.62,0,.6,0,.08, -.16,-.56,0,.16,-.56,0,0,-.86,0],3));
    g.setAttribute('color',new THREE.Float32BufferAttribute([a,a,a,b,b,b,a,a,a].flatMap(c=>[c.r,c.g,c.b]),3));
    const m=new THREE.Mesh(g,patch(new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide})));m.scale.setScalar(s);scene.add(m);kites.push({m,o,p,h:7+((i*2.7)%4.6),i});kl.push(0,0,0,0,0,0)});
  kg.setAttribute('position',new THREE.Float32BufferAttribute(kl,3));const lines=new THREE.LineSegments(kg,patch(new THREE.LineBasicMaterial({color:0xf4f1ea,opacity:.35})));lines.frustumCulled=false;scene.add(lines);
  const fly=time=>{const a=kg.attributes.position;kites.forEach(({m,o,p,h,i})=>{const x=rx(p)+o+sin(time*.33+i*2)*2.2,y=fy(p)+h+sin(time*.52+i)*.9,z=-p+sin(time*.27+i*3)*1.2;m.position.set(x,y,z);m.rotation.set(-.25+sin(time*.9+i)*.15,sin(time*.4+i)*.35,sin(time*.8+i*1.7)*.4);
    a.setXYZ(i*2,x,y,z);const gx=rx(p)+o*1.05+3*(i%2?1:-1),gp=p+4;const kid=kids.find(c=>c.kite===i);kid?a.setXYZ(i*2+1,kid.hand.x,kid.hand.y,kid.hand.z):a.setXYZ(i*2+1,gx,ground(gx,gp)+.6,-gp)});a.needsUpdate=true};
  const kids=[[7.2,15,0,'#c93a2e','#2b3a67',0,0],[7.5,17.6,5,'#e8b53a','#38434f',1,0],[3.95,17.2,3,'#2f8a4a','#5b4a3c',0,.0]].slice(0,weak?2:3).map(([o,p,kite,coat,legs,hair,run])=>{const k=busy.kid({x:rx(p)+o,p,floor:onLand,sky:()=>kites[kite].m.position,run,person:{coat,legs,hair:true,skin:hair?'#a8714b':'#8f5c3a'},parent:scene});k.kite=kite;return k});
  let lastT=null;const FOLK={porters,kids,stall,you:null,tick(time,dt,day){for(const w of porters)w.tick(dt,FOLK.you);for(const k of kids){k.q.o.visible=day;if(day)k.tick(dt)}stall.tick(time,dt)}};

  // --- Tihar lamps: along the footpath, round the tree houses, over the bridge and at base camp
  for(let p=6;p<47;p+=1.35)for(const s of[-1,1]){const x=tx(p)+s*.95;lamp(V(x,ground(x,p)+.1,-p),.2)}
  for(const [o,p,s] of[[-15.5,24,1.15],[-17,29,1]])for(let k=0;k<14;k++){const a=k/14*2*PI,x=rx(p)+o;lamp(V(x+cos(a)*1.95*s,ground(x,p)-.2+3.36*s,-p+sin(a)*1.95*s),.15,k%2?0:BULB[k%5])}
  for(let k=1;k<46;k++)for(const s of[-.66,.66]){const d=deck(k/46);lamp(V(d.x,d.y+1.12+.75*Math.pow(abs(k/23-1),2),d.z+s),.13,BULB[k%5])}
  for(let k=0;k<9;k++){const a=k/9*2*PI;lamp(V(pX+cos(a)*1.05,ground(pX+cos(a)*1.05,campP+1-sin(a)*1.05)+.12,-campP-1+sin(a)*1.05),.17)}
  {const x=rx(43)+6.6;for(let k=0;k<10;k++)lamp(V(x-1+k*.22,ground(x,42.4)+.72,-41.35),.14)}
  lamp(V(fireX,fireY+.45,-fireP),1.15,lin('#ff7a22'));
  const lb=new THREE.BufferGeometry;lb.setAttribute('position',new THREE.Float32BufferAttribute(lamps.flatMap(([v])=>[v.x,v.y,v.z]),3));lb.setAttribute('ink',new THREE.Float32BufferAttribute(lamps.flatMap(([,s,c])=>[c.r,c.g,c.b,s]),4));
  const LU={time:S.time,vis:S.all,far:S.far,on:{value:0},tall:{value:800}},lampPts=new THREE.Points(lb,new THREE.ShaderMaterial({uniforms:LU,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:'attribute vec4 ink;uniform float time,tall,on;varying vec3 c;varying float dep;void main(){vec4 m=modelViewMatrix*vec4(position,1.);dep=-m.z;float k=position.x*7.+position.z*13.;c=ink.rgb*(.78+.22*sin(time*(3.+fract(k)*5.)+k*9.));gl_Position=projectionMatrix*m;gl_PointSize=clamp(ink.a*8.5*projectionMatrix[1][1]*tall*.5/dep,3.,90.);}',
    fragmentShader:'uniform float vis,on,far;varying vec3 c;varying float dep;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float core=1.-smoothstep(.10,.2,r),halo=pow(1.-r,2.6)*.55;vec3 k=pow(c,vec3(.4545));gl_FragColor=vec4(mix(k,vec3(1.,.97,.86),core*.75),(core+halo)*on*vis*(1.-smoothstep(82.,118.,dep*far)));}'}));
  lampPts.frustumCulled=false;scene.add(lampPts);
  const warm=new THREE.PointLight(0xffa648,0,17,1.6);warm.position.copy(V(0,1.7,3.6).applyMatrix4(tea));scene.add(warm);
  const fireLight=new THREE.PointLight(0xff8a34,0,15,1.5);fireLight.position.set(fireX,fireY+1.1,-fireP);scene.add(fireLight);lampPts.renderOrder=2;

  // --- light
  const sun=new THREE.DirectionalLight(0xffffff,1),hemi=new THREE.HemisphereLight(0xffffff,0x445533,1);scene.add(sun,sun.target,hemi);
  sun.castShadow=true;const R=weak?30:38;sun.shadow.mapSize.setScalar(LOOK.rich?4096:1024);Object.assign(sun.shadow.camera,{left:-R,right:R,top:R,bottom:-R,near:1,far:170});sun.shadow.bias=-.0012;sun.shadow.normalBias=.06;
  let shadeP=-99;
  const cam=new THREE.PerspectiveCamera(34,1,.3,170);

  // where the camera flies: over the river, a little ahead of the walker
  const camP=v=>mx(-8,campP-15,v);
  function pose(v,x,y,tall){
    const p=camP(v),open=1-sm(v,0,.13),near=(q,w)=>exp(-(((p-q)/w)**2)),t=near(teaP-15,6.5),b=near(bridgeP-19,7.5),c=sm(v,.93,1);
    const cx=mx(rx(p)*.55+rx(p+10)*.3,rx(p),.5)+t*(tall?1.6:1.8)+x*.9;
    const cy=max(fy(p)+6.2+open*4.4-t*(tall?1.6:2.3)-b*2.1-c*2-y*.4,ground(cx,p)+1.6);
    // the horizon sits a little below the middle, which leaves the upper half for Everest
    const L=V(rx(p+26)*.6,cy+(tall?.4:1.1)-open*(tall?.1:.1),-p-26),turn=(q,o,down,k)=>{const d=q-p;L.lerp(V(o,cy-down*d/15,-q),k)};
    if(t>.01)turn(teaP,tX-(tall?6:4.2),tall?2.5:.7,t*(tall?.92:.95));
    if(b>.01)turn(bridgeP,rx(bridgeP)-(tall?0:2),tall?1.6:.9,b*.95);
    if(c>0)turn(campP,rx(campP)-(tall?0:2.4),tall?1.2:.5,c);
    S.far.value=1+open*(tall?.25:.62);cam.position.set(cx,cy,-p);cam.lookAt(L);cam.updateMatrixWorld();
  }
  const m4=new THREE.Matrix4,qq=new THREE.Quaternion,eu=new THREE.Euler;
  function tick(time,v,follow){
    S.time.value=time;pan.tick(time);leo.tick(time);burn(time);atTea(time);walkYak(time);for(const b of beasts)b.tick(time);if(lines.visible)fly(time);FOLK.tick(time,lastT===null?0:max(0,time-lastT),lines.visible);lastT=time;const p=follow??camP(v);
    flock.forEach((f,i)=>{const a=f.o+time*f.s,q=min(p,30)+27+sin(f.o)*7;eu.set(0,-a+(f.s<0?PI:0),.25);m4.compose(V(rx(q)+cos(a)*f.r,fy(q)+f.h+sin(time*.5+i),-q+sin(a)*f.r*.7),qq.setFromEuler(eu),V(f.k,f.k,f.k));birds.setMatrixAt(i,m4)});birds.instanceMatrix.needsUpdate=true;
    puffs.forEach((s,i)=>{const k=(time*.11+i/7)%1;s.position.set(chim.x+k*1.6+sin(k*7+i)*.2,chim.y+k*3.6,chim.z);s.scale.setScalar(.5+k*1.9);s.material.opacity=.5*sin(PI*k)*S.all.value});
    if(abs(p-shadeP)>5){shadeP=p;const q=follow===undefined?p+24:p+4,o=V(rx(q),fy(q),-q);sun.target.position.copy(o);sun.position.copy(o).addScaledVector(dir,75);sun.target.updateMatrixWorld();return true}
    return false}
  const dir=V(.64,.6,.5).normalize();
  function light(k){
    LOOK.light(k,V(.66,k.vUp,.52));S.haze.value.fromArray(k.vHaze);sun.color.setRGB(...k.vSun);sun.intensity=k.vSunI;hemi.color.setRGB(...k.vSky);hemi.groundColor.setRGB(...k.vGround);hemi.intensity=k.vSkyI*(LOOK.rich?1.22:1);
    dir.set(.66,k.vUp,.52).normalize();shadeP=-99;RU.light.value.fromArray(k.vWater);RU.sheen.value.fromArray(k.vHaze);glowM.color.setScalar(mx(.32,1.6,k.glow));LU.on.value=sm(k.glow,.42,.95);lampPts.visible=LU.on.value>.01;warm.intensity=LU.on.value*2.2;const day=k.glow<.75;lines.visible=day;kites.forEach(q=>q.m.visible=day);BU.ink.value.setScalar(mx(.13,.02,k.glow));puffs.forEach(s=>s.material.color.setScalar(mx(1,.3,k.glow)))}
  return {scene,cam,S,pose,tick,light,tall:LU.tall,land:{folk:FOLK,paintLand,clear:(x,p)=>!solidNear(x,p),seat,pal,table,host:SUBASH,mate,maker,tents,fire:[fireX,fireP],leopard:leo,beasts,ground,drawn,rx,tx,fy,wide,deck,bridgeP,patch,tea,teaP,tX,board:bd,pT,obs,lin,flame:FLAME,yak:yk,panda:pan,houses:[[-15.5,24,1.15],[-17,29,1]].map(([o,p,s])=>{const x=rx(p)+o;return M(x,ground(x,p)-.2,-p,.75,s,s,s)}),mat:land.material,lampMat:lampPts.material},spots:{panda:[pan.o,.3,.5],yak:[yk.o,.8,1],leopard:[leo.o,.4,.9],...Object.fromEntries(beasts.map(b=>[b.id,[b.o,.45*b.size,.75*b.size]])),board:[{position:boardAt},0,1]},signs:{about:V(tX-2.6,ground(tX,teaP)+4.6,-teaP+2.2),photos:V(rx(bridgeP),by+2.6,-bridgeP),trails:V(pX,pY+5,-campP-1)}};
}
