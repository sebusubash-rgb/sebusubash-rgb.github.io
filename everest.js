// © 2026 Subash Hamal. All rights reserved, see LICENSE.txt
// Everest: real elevation (SRTM) with a Sentinel-2 satellite photo on top, plus the South Col route.
// Everest is the origin. x runs to the viewer's right, z towards the viewer, both in km.
async function makeEverest(gl,{weak,phone,still,CAM}){
  const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t;
  const load=src=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=src});
  const pixels=(img,s)=>{const c=document.createElement('canvas');c.width=c.height=s;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,s,s);return x.getImageData(0,0,s,s).data};
  const T=window.TERRAIN,KM=T.km,EX=T.ex,U0=.5,V0=.56,BASE=1.87; // Everest is the origin; units are km
  const [hi,wide,near,...maps]=await Promise.all([T.h,T.wide,T.near,T.nx,T.nz,T.hor,T.ao].map(load));

  // heights
  const HS=hi.width,hp=pixels(hi,HS),H=new Float32Array(HS*HS);
  for(let i=0;i<H.length;i++)H[i]=(hp[i*4]*16+(hp[i*4+1]>>4))/4095*9;
  const height=(x,z)=>{
    const u=clamp((x/KM+U0)*HS-.5,0,HS-1.01),v=clamp((z/KM+V0)*HS-.5,0,HS-1.01),i=u|0,j=v|0,a=u-i,b=v-j,k=j*HS+i;
    return mix(mix(H[k],H[k+1],a),mix(H[k+HS],H[k+HS+1],a),b)};

  // surface maps packed in one texture: direction x, direction z, light angle, hollows
  const TS=weak?1024:2048,data=new Uint8Array(TS*TS*4);
  maps.forEach((m,c)=>{const p=pixels(m,TS);for(let i=0;i<TS*TS;i++)data[i*4+c]=p[i*4]});
  const tex=new THREE.DataTexture(data,TS,TS,THREE.RGBAFormat);
  tex.generateMipmaps=true;tex.minFilter=THREE.LinearMipmapLinearFilter;tex.magFilter=THREE.LinearFilter;
  tex.anisotropy=Math.min(weak?4:8,gl.capabilities.getMaxAnisotropy());tex.needsUpdate=true;

  const photo=i=>{const x=new THREE.Texture(i);x.flipY=false;x.minFilter=THREE.LinearMipmapLinearFilter;x.anisotropy=tex.anisotropy;x.needsUpdate=true;return x};

  // A fan of points spreading from the viewer, so detail goes where it is seen.
  const EYE=[CAM[0],CAM[2]+3],cols=phone?321:weak?401:617,rows=phone?288:weak?360:440,half=phone?.72:.86;
  const pos=new Float32Array(cols*rows*3);
  for(let j=0,p=0;j<rows;j++){
    const d=2.5*Math.pow(46/2.5,j/(rows-1));
    for(let i=0;i<cols;i++){
      const a=mix(-half,half,i/(cols-1)),x=EYE[0]+Math.sin(a)*d,z=EYE[1]-Math.cos(a)*d;
      pos[p++]=x;pos[p++]=height(x,z);pos[p++]=z;
    }}
  const geo=new THREE.BufferGeometry;geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const U={map:{value:tex},wide:{value:photo(wide)},near:{value:photo(near)},rise:{value:0},lines:{value:0},body:{value:0},sun:{value:-.1},sunC:{value:new THREE.Vector3},skyC:{value:new THREE.Vector3},hz1:{value:new THREE.Vector3},hz2:{value:new THREE.Vector3},mist:{value:new THREE.Vector3},warm:{value:0},time:{value:0},reveal:{value:0}};
  const mat=new THREE.ShaderMaterial({uniforms:U,transparent:true,side:THREE.DoubleSide,extensions:{derivatives:true},
  vertexShader:`
    uniform float rise;varying vec3 w;varying float alt;varying float r;
    void main(){
      alt=position.y;r=length(position.xz);
      float k=clamp(rise*1.9-r*.035,0.,1.);k=k*k*(3.-2.*k);
      w=vec3(position.x,(position.y-${BASE.toFixed(3)})*${EX.toFixed(3)}*k,position.z);
      gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
    }`,
  fragmentShader:`
    uniform sampler2D map,wide,near;uniform float lines,body,sun,warm,time,reveal;uniform vec3 sunC,skyC,hz1,hz2,mist;
    varying vec3 w;varying float alt;varying float r;
    float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
    float fbm(vec2 p){return noise(p)*.55+noise(p*2.1+7.)*.3+noise(p*4.3+3.)*.15;}
    void main(){
      vec2 uv=w.xz/${KM.toFixed(4)}+vec2(${U0},${V0});
      if(uv.x<.004||uv.x>.996||uv.y<.004||uv.y>.996)discard;
      vec4 m=texture2D(map,uv);
      vec3 n;n.xz=m.xy*2.-1.;n.y=sqrt(max(.02,1.-dot(n.xz,n.xz)));n=normalize(n);
      // ground: the satellite photo, sharper close to the summit
      vec3 c=texture2D(wide,uv).rgb;
      vec2 q0=(w.xz-vec2(-9.,-6.))/18.;vec2 b=min(q0,1.-q0);
      c=mix(c,texture2D(near,q0).rgb,smoothstep(0.,.06,min(b.x,b.y)));
      c=max(c,vec3(.17,.165,.17));
      float g=dot(c,vec3(.33));c=mix(vec3(g),c,mix(1.25,.6,smoothstep(.6,.8,g))); // clean white snow, richer rock
      c=pow(c,vec3(2.7))*1.55;c=c/(1.+c*.12);
      // fine grain, so close ground doesn't look blurred
      float gr=noise(w.xz*38.+alt*30.)*.6+noise(w.xz*90.-alt*50.)*.4;c*=.84+.32*gr;
      float cl=1.-smoothstep(2.5,12.,distance(cameraPosition,w)),rk=1.-smoothstep(.25,.8,dot(c,vec3(.33)));
      vec2 rp=w.xz*vec2(46.,46.)+alt*vec2(60.,-44.);float cr=abs(noise(rp)-.5)*2.,cs=abs(noise(rp*2.7+4.)-.5)*2.,ct=noise(rp*6.3);
      c*=mix(1.,mix(.86+.26*ct,.42+.75*cr*.6+.75*cs*.5+.35*ct,rk),cl); // cracks in the rock and wind marks in the snow, only close by
      n=normalize(n+vec3(noise(w.xz*24.+alt*20.)-.5,0.,noise(w.zx*24.-alt*20.)-.5)*.4);
      n=normalize(n+vec3(cr-.5,0.,cs-.5)*cl*mix(.25,.75,rk));
      // golden light: each point lights up when the sun clears the ridge in front of it
      float gate=m.z*1.1-.1;
      float lit=smoothstep(-.012,.03,sun-gate);
      float e=max(sun,.02)+.10;
      vec3 L=normalize(vec3(.64*cos(e),sin(e),.768*cos(e)));
      float nl=max(dot(n,L),0.);
      float ao=mix(.35,1.15,m.w);
      vec3 col=c*(skyC*ao*(.55+.45*n.y)+sunC*lit*nl*1.05+vec3(.20,.12,.09)*warm*ao*max(0.,n.x*.4+.3));
      col=1.-exp(-col*1.42);col=pow(col,vec3(1./2.2));
      // haze: thicker with distance and in the valleys, matched to the sky behind
      float d=distance(cameraPosition,w);
      vec3 hz=mix(hz1,hz2,smoothstep(-6.,14.,w.x));
      float f=1.-exp(-max(d-14.,0.)*.016);
      col=mix(col,hz,clamp(f,0.,.82));
      float roll=fbm(w.xz*.42+vec2(time*.018,time*.007))*1.5+fbm(w.xz*1.3-vec2(time*.03,0.))*.5;
      float v=smoothstep(5.0,4.3,alt-roll*.45+.1)*smoothstep(1.,6.,d);
      col=mix(col,mist,v*.94);
      // map contours every 200 m
      float q=alt/.2,fw=fwidth(q),l=1.-smoothstep(.6,1.6,abs(fract(q-.5)-.5)/max(fw,1e-4));
      l*=1.-smoothstep(.35,.9,fw);
      float big=1.-smoothstep(1.,2.2,abs(fract(q*.2-.5)-.5)/max(fw*.2,1e-4));
      float ink=max(l*.55,big*.95)*lines;
      float edge=1.-smoothstep(reveal-5.,reveal,r);
      float front=exp(-pow((r-reveal+3.)*.6,2.))*lines;
      col=mix(col,vec3(.98,.80,.68),clamp(ink+front*l*.4,0.,1.));
      float a=max(body,ink)*edge;
      if(a<.004)discard;
      gl_FragColor=vec4(col,a);
    }`});
  const scene=new THREE.Scene;
  // pieces from left to right and near to far, so only the ones in view are drawn
  {const n=8,bands=4,per=(cols-1)/n,v=new THREE.Vector3;for(let k=0;k<n;k++)for(let z=0;z<bands;z++){const a=k*per,r0=Math.floor(z*(rows-1)/bands),r1=Math.floor((z+1)*(rows-1)/bands),ix=new Uint32Array(per*(r1-r0)*6),g=new THREE.BufferGeometry,b=new THREE.Box3;let q=0;g.setAttribute('position',geo.attributes.position);
    for(let j=r0;j<=r1;j++)for(let i=a;i<=a+per;i++){const o=j*cols+i;v.set(pos[o*3],0,pos[o*3+2]);b.expandByPoint(v);v.y=(pos[o*3+1]-BASE)*EX;b.expandByPoint(v);if(i<a+per&&j<r1){ix.set([o,o+1,o+cols,o+1,o+cols+1,o+cols],q);q+=6}}
    g.setIndex(new THREE.BufferAttribute(ix,1));g.boundingSphere=b.getBoundingSphere(new THREE.Sphere);const m=new THREE.Mesh(g,mat);m.renderOrder=-bands+z;scene.add(m)}}
  const cam=new THREE.PerspectiveCamera(38,1,.5,90),look=new THREE.Vector3,v2=new THREE.Vector3,from=new THREE.Vector3;

  // The trail: x, z points in km from the summit. Base Camp, Khumbu Icefall, Western Cwm, Lhotse Face, South Col, summit.
  const PATH=[[-2.62,6.4],[-2.54,6.32],[-2.46,6.24],[-2.37,6.15],[-2.29,6.07],[-2.21,5.98],[-2.13,5.9],[-2.05,5.81],[-1.99,5.71],[-1.91,5.62],[-1.83,5.53],[-1.74,5.45],[-1.66,5.37],[-1.58,5.28],[-1.49,5.2],[-1.41,5.12],[-1.33,5.03],[-1.25,4.95],[-1.16,4.87],[-1.06,4.81],[-0.95,4.76],[-0.84,4.72],[-0.73,4.67],[-0.62,4.62],[-0.51,4.58],[-0.4,4.54],[-0.31,4.46],[-0.25,4.36],[-0.18,4.26],[-0.12,4.16],[-0.07,4.06],[-0.02,3.95],[0.04,3.85],[0.09,3.74],[0.13,3.63],[0.17,3.52],[0.21,3.41],[0.26,3.3],[0.31,3.19],[0.37,3.09],[0.42,2.98],[0.47,2.88],[0.53,2.77],[0.58,2.67],[0.63,2.56],[0.68,2.46],[0.74,2.35],[0.79,2.24],[0.84,2.14],[0.9,2.03],[0.96,1.93],[1.03,1.84],[1.11,1.75],[1.2,1.68],[1.29,1.61],[1.38,1.52],[1.45,1.42],[1.5,1.32],[1.56,1.22],[1.64,1.13],[1.73,1.06],[1.84,1.02],[1.96,1.01],[2.08,1.0],[2.1,0.89],[2.08,0.77],[2.02,0.67],[1.96,0.58],[1.9,0.47],[1.85,0.37],[1.81,0.25],[1.8,0.14],[1.78,0.02],[1.74,-0.09],[1.64,-0.13],[1.52,-0.14],[1.4,-0.14],[1.28,-0.14],[1.17,-0.15],[1.06,-0.19],[0.96,-0.26],[0.85,-0.29],[0.73,-0.27],[0.63,-0.21],[0.54,-0.14],[0.44,-0.08],[0.34,-0.01],[0.23,0.03],[0.12,0.01],[0.0,0.0]];
  const curve=new THREE.CatmullRomCurve3(PATH.map(([x,z])=>new THREE.Vector3(x,0,z)));
  const N=phone?500:900,way=curve.getSpacedPoints(N).map((p,i,a)=>{
    const f=i/N,n=curve.getTangentAt(f),b=Math.sin(f*Math.PI*17)*.05*Math.min(1,f*8,(1-f)*5); // small zigzags
    const x=p.x-n.z*b;let z=p.z+n.x*b;
    // the last part follows the crest of the south-east ridge, where you can see it
    if(f>.84&&i<N){const k=Math.min(1,(f-.84)/.03)*Math.min(1,(1-f)/.02);let best=z,h=-9;for(let q=-.12;q<=.3;q+=.03){const y=height(x,z+q);if(y>h){h=y;best=z+q}}z+=(best+.05-z)*k}
    return new THREE.Vector3(x,(height(x,z)-BASE)*EX,z)});
  way[N].copy(new THREE.Vector3(way[N].x,(height(way[N].x,way[N].z)-BASE)*EX,way[N].z));
  const alt=[];way.forEach((p,i)=>alt.push(Math.max(i?alt[i-1]:0,(p.y/EX+BASE)*1000)));way.forEach((p,i)=>p.y+=HIGH.lift(i/N)); // in the icefall you walk on top of the ice, not on the rock below
  const at=f=>{const q=clamp(f)*N,i=Math.min(N-1,q|0);return new THREE.Vector3().lerpVectors(way[i],way[i+1],q-i)};
  const tp=[],tn=[],ts=[],ti=[];
  way.forEach((p,i)=>{const a=way[Math.max(0,i-1)],b=way[Math.min(N,i+1)];
    for(const s of[-1,1]){tp.push(p.x,p.y+.035,p.z);tn.push(b.x-a.x,b.y-a.y,b.z-a.z);ts.push(i/N,s)}
    if(i<N){const k=i*2;ti.push(k,k+1,k+2,k+1,k+3,k+2)}});
  const tg=new THREE.BufferGeometry;tg.setAttribute('position',new THREE.Float32BufferAttribute(tp,3));
  tg.setAttribute('dir',new THREE.Float32BufferAttribute(tn,3));tg.setAttribute('side',new THREE.Float32BufferAttribute(ts,2));tg.setIndex(ti);
  const TU={size:{value:new THREE.Vector2(1,1)},wide:{value:2.4},shown:{value:0},walked:{value:0}};
  // behind the walker: footprints in the snow. Ahead: a thin fixed rope.
  const trail=new THREE.Mesh(tg,new THREE.ShaderMaterial({uniforms:Object.assign(TU,{px:{value:1},gaps:{value:typeof HIGH==='undefined'?[9,9,9,9]:HIGH.CRACKS},steps:{value:420},night:{value:0}}),transparent:true,depthWrite:false,side:THREE.DoubleSide,
  vertexShader:`attribute vec3 dir;attribute vec2 side;uniform vec2 size;uniform float px;varying float f,e,dep;
    void main(){f=side.x;e=side.y;
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+normalize(dir)*.05,1.);
      vec2 d=normalize((b.xy/b.w-a.xy/a.w)*size+1e-5);dep=a.w;
      a.xy+=vec2(-d.y,d.x)*side.y*px/size*a.w;a.z-=.0016*a.w;gl_Position=a;}`,
  fragmentShader:`uniform float shown,walked,px,steps,night,gaps[4];varying float f,e,dep;
    void main(){if(f>shown)discard;
      float q=f*steps,c=fract(q),left=step(fract(q*.5),.5)*2.-1.;
      vec2 k=vec2((c-.5)/.34,(e*left-.5)/.36);float foot=1.-smoothstep(.6,1.1,dot(k,k));for(int i=0;i<4;i++)if(abs(f-gaps[i])<.0085)foot=0.;
      float rope=1.-smoothstep(1.,2.1,abs(e)*px);
      float w=1.-smoothstep(walked-.0015,walked,f);
      float a=mix(rope*.95,foot*.82,w);if(a<.02)discard;
      vec3 snow=mix(vec3(.20,.29,.43),vec3(.03,.06,.13),night),line=mix(vec3(.85,.24,.10),vec3(.95,.42,.2),night);
      gl_FragColor=vec4(mix(line,snow,w),a);}`}));
  trail.frustumCulled=false;trail.renderOrder=2;scene.add(trail);
  // snow blowing off the summit
  const PU={time:U.time,show:{value:0},tint:{value:new THREE.Vector3(1,1,1)}},plume=new THREE.Mesh(new THREE.PlaneGeometry(4.2,1.5),new THREE.ShaderMaterial({uniforms:PU,transparent:true,depthWrite:false,side:THREE.DoubleSide,
  vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform float time,show;uniform vec3 tint;varying vec2 q;
    float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){
      vec2 p=vec2(q.x*5.-time*.55,q.y*4.);
      float s=n(p)*.5+n(p*2.3+4.)*.3+n(p*5.1-time*.3)*.2;
      float mid=.36+q.x*.20+(n(vec2(q.x*2.5-time*.35,2.))-.5)*.34*q.x,w=.035+q.x*.26;
      float a=exp(-pow((q.y-mid)/w,2.))*smoothstep(0.,.05,q.x)*pow(1.-q.x,1.3)*smoothstep(.22,.72,s+.22*(1.-q.x));
      a*=smoothstep(0.,.1,q.y)*smoothstep(1.,.85,q.y);
      gl_FragColor=vec4(tint,a*show*.8);
    }`}));
  plume.position.set(2.1,way[N].y+.2,-.25);plume.rotation.y=.12;plume.renderOrder=1;scene.add(plume);


  // how far along the route each height is reached
  const altAt=f=>{const q=clamp(f)*N,i=Math.min(N-1,q|0);return alt[i]+(alt[i+1]-alt[i])*(q-i)};
  const byHeight=m=>{if(m<=alt[0])return 0;for(let i=1;i<=N;i++)if(alt[i]>=m)return(i-1+(m-alt[i-1])/Math.max(1e-6,alt[i]-alt[i-1]))/N;return 1};
  const ground=(x,z)=>(height(x,z)-BASE)*EX;

  // the flag of Nepal, planted on the summit
  const fc=document.createElement('canvas');fc.width=200;fc.height=250;const g=fc.getContext('2d');
  const shape=o=>{g.beginPath();g.moveTo(o,o*1.4);g.lineTo(196-o*2.6,122-o*.2);g.lineTo(78+o*.6,122-o*.2);g.lineTo(188-o*2.4,246-o);g.lineTo(o,246-o);g.closePath()};
  g.fillStyle='#17399b';shape(2);g.fill();g.fillStyle='#dc143c';shape(11);g.fill();g.fillStyle='#fff';
  const star=(x,y,r,q,n)=>{g.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n,k=i%2?q:r;g.lineTo(x+Math.sin(a)*k,y-Math.cos(a)*k)}g.fill()};
  star(56,186,27,17,12);g.beginPath();g.arc(56,76,22,0,Math.PI);g.arc(56,68,22.5,Math.PI*.93,Math.PI*.07,true);g.fill();star(56,79,12,8,8);
  const FU={map:{value:new THREE.CanvasTexture(fc)},time:U.time,show:{value:0},light:{value:1}};
  const flag=new THREE.Mesh(new THREE.PlaneGeometry(.4,.5,14,1),new THREE.ShaderMaterial({uniforms:FU,transparent:true,side:THREE.DoubleSide,
    vertexShader:'varying vec2 q;varying float k;uniform float time;void main(){q=uv;vec3 p=position;k=cos(p.x*17.-time*6.)*uv.x;p.z+=sin(p.x*17.-time*6.)*.035*uv.x;p.y-=uv.x*.03;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
    fragmentShader:'uniform sampler2D map;uniform float show,light;varying vec2 q;varying float k;void main(){vec4 c=texture2D(map,q);if(c.a<.4)discard;gl_FragColor=vec4(c.rgb*(.9+.16*k)*light,c.a*show);}'}));
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(.011,.011,.92,6),new THREE.MeshBasicMaterial({color:0xd9d4cc,transparent:true}));
  const top=way[N];pole.position.set(top.x,top.y+.42,top.z);flag.position.set(top.x+.21,top.y+.62,top.z);scene.add(pole,flag);
  return {scene,cam,U,TU,PU,FU,pole,at,byHeight,altAt,ground,top};
}
