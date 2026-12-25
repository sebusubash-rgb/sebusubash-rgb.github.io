// © 2026 Subash Hamal. All rights reserved, see LICENSE.txt
// Above base camp: the Khumbu Icefall with ladders over the cracks, four camps, other climbers on the rope, and blowing snow.
// Everything stands on the real route (everest.js): g is how much of it is done, from 0 to 1.
// Move a camp: change its height in CAMPS. Add a ladder: add its place on the route to CRACKS.
const HIGH={lift:g=>{const e=(a,b)=>{const t=Math.min(1,Math.max(0,(g-a)/(b-a)));return t*t*(3-2*t)};return .05*e(.07,.092)*(1-e(.244,.264))},CRACKS:[.108,.146,.184,.216],
  // the share of the scroll (first number) that is needed to reach each part of the route (second number): slower through the icefall and the camps
  PACE:[[0,.063],[.27,.226],[.35,.285],[.5,.476],[.67,.721],[.81,.848],[1,1]],
  at(u){const P=HIGH.PACE;for(let i=1;i<P.length;i++)if(u<=P[i][0]){const[a,x]=P[i-1],[b,y]=P[i];return x+(y-x)*(u-a)/(b-a)}return 1},
  // how much oxygen each breath holds, compared to the sea: the air pressure West measured and modelled for Everest (253 mmHg at the top)
  air:m=>{const h=m/1000;return Math.exp(6.63268-.1112*h-.00149*h*h)/760}};

function makeHigh(E,{phone,weak}){
  const V=(x,y,z)=>new THREE.Vector3(x,y,z),{sin,cos,PI,abs,min,max}=Math,clamp=(x,a=0,b=1)=>min(b,max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ease=(t,a,b)=>{t=clamp((t-a)/(b-a));return t*t*(3-2*t)};
  let seed=41;const rnd=()=>(seed=seed*16807%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*rnd();
  const mat=new THREE.MeshLambertMaterial({vertexColors:true,transparent:true}),W=makeWild(mat),{mesh,ball,tube,at}=W.kit,S=phone?.29:.2,group=new THREE.Group;E.scene.add(group);
  const way=g=>{const p=E.at(g),q=E.at(min(1,g+.004)).sub(E.at(max(0,g-.004)));q.y=0;q.normalize();return{p,t:q,n:V(-q.z,0,q.x)}}; // a point, the way ahead, and to the side
  const stand=(g,side,ahead=0)=>{const w=way(g),x=w.p.x+w.n.x*side+w.t.x*ahead,z=w.p.z+w.n.z*side+w.t.z*ahead;return V(x,E.ground(x,z),z)};
  const G=E.byHeight,parts=[];

  const own=f=>f.setIndex([...Array(f.attributes.position.count).keys()]); // mesh() changes a geometry without an index in place
  // the icefall: a tongue of glacier, broken into leaning blocks with deep cracks between them. One surface, laid over the real ground
  const night={value:0},flat=new THREE.BoxGeometry(1,1,1);
  {const NA=weak?250:360,NB=weak?92:130,A0=.066,A1=.27,HALF=.46,pos=[],info=[],idx=[],hash=(i,j,k)=>{const q=sin(i*127.1+j*311.7+k*74.7)*43758.5453;return q-Math.floor(q)};
    // smooth line through the middle of the glacier; the route winds around it
    const mid=[];for(let i=0;i<=NA;i++){const g=mix(A0,A1,i/NA),c=V(0,0,0);for(let k=-6;k<=6;k++)c.add(E.at(g+k*.004));c.divideScalar(13);mid.push(c)}let run=0;
    // blocks: every point belongs to the nearest one. Gives its height, its tilt, and how far the next crack is
    const cells=(a,b,sa,sb,k)=>{const u=a/sa,v=b/sb,i0=Math.floor(u),j0=Math.floor(v);let d1=9,d2=9,I=0,J=0,U=0,W_=0;for(let i=i0-1;i<=i0+1;i++)for(let j=j0-1;j<=j0+1;j++){const x=i+.15+.7*hash(i,j,k),y=j+.15+.7*hash(i,j,k+1),d=Math.hypot(u-x,v-y);if(d<d1){d2=d1;d1=d;I=i;J=j;U=u-x;W_=v-y}else if(d<d2)d2=d}return{gap:d2-d1,h:hash(I,J,k+2),tilt:(hash(I,J,k+3)-.5)*U+(hash(I,J,k+4)-.5)*W_}};
    for(let i=0;i<=NA;i++){const g=mix(A0,A1,i/NA),c=mid[i],p=E.at(g),q=mid[min(NA,i+3)],o=mid[max(0,i-3)],t=V(q.x-o.x,0,q.z-o.z).normalize(),n=V(-t.z,0,t.x),b0=(p.x-c.x)*n.x+(p.z-c.z)*n.z;if(i)run+=Math.hypot(c.x-mid[i-1].x,c.z-mid[i-1].z);
      const ends=ease(g,A0,.1)*(1-ease(g,.238,A1)),L=HIGH.lift(g);
      for(let j=0;j<=NB;j++){const f=j/NB*2-1,b=(Math.sign(f)*Math.pow(abs(f),1.25))*HALF,x=c.x+n.x*b,z=c.z+n.z*b,y=E.ground(x,z),off=b-b0,wa=run+sin(b*17)*.018+sin(b*41+run*9)*.006,wb=b+sin(run*13)*.02;
        const big=cells(wa,wb,.088,.135,3),small=cells(wa+.3,wb,.045,.062,11),side=(1-ease(abs(b),.27,HALF))*(1-ease(y-(p.y-L),.10,.2))*(1-ease(p.y-L-y,.16,.3)),wild=ease(abs(off),.045,off>0?.24:.16)*(off>0?.5:1);
        const edge=side*ends;
        // towers stand far from the path, the way between them is packed snow
        let h=wild*ease(edge,.05,.8)*(.012+.14*Math.pow(big.h,1.6)+big.tilt*.085+(small.h-.5)*.02+small.tilt*.016),crack=wild*ease(edge,.05,.6)*max(1-ease(big.gap,.02,.13),.3*(1-ease(small.gap,.01,.1)));
        for(const[k,C]of HIGH.CRACKS.entries()){const pc=E.at(C),tc=E.at(C+.004).sub(E.at(C-.004)).setY(0).normalize(),da=(x-pc.x)*tc.x+(z-pc.z)*tc.z,db=(x-pc.x)*-tc.z+(z-pc.z)*tc.x,e=da+sin(db*23+k*2)*.012+sin(db*61+k)*.005-db*(k%2?.16:-.16),half=.05*(1-ease(abs(db),.16,.31));if(half>.004)crack=max(crack,1-ease(abs(e),half*.72,half))}
        h=h*(1-crack)-crack*(L+.0);const top=y+L+h;pos.push(x,mix(y-.02,max(top,y+.004),ease(edge,0,.7)),z);info.push(crack,min(1,big.h*wild),edge)}}
    for(let i=0;i<NA;i++)for(let j=0;j<NB;j++){const a=i*(NB+1)+j,b=a+NB+1;idx.push(a,a+1,b,a+1,b+1,b)}
    const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('info',new THREE.Float32BufferAttribute(info,3));g.setIndex(idx);g.computeVertexNormals();
    const U=E.U,T=window.TERRAIN,ice=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,side:THREE.DoubleSide,extensions:{derivatives:true},uniforms:{map:U.map,sun:U.sun,sunC:U.sunC,skyC:U.skyC,warm:U.warm},
      vertexShader:'attribute vec3 info;varying vec3 w,k,sm;void main(){w=position;k=info;sm=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:`uniform sampler2D map;uniform float sun,warm;uniform vec3 sunC,skyC;varying vec3 w,k,sm;
        float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
        float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
        void main(){
          vec3 fn=normalize(cross(dFdx(w),dFdy(w)));if(dot(fn,cameraPosition-w)<0.)fn=-fn;vec3 sn=normalize(sm);if(sn.y<0.)sn=-sn;
          vec3 n=normalize(mix(sn,fn,.4)+vec3(noise(w.xz*150.)-.5,0.,noise(w.zx*150.+7.)-.5)*.22);
          float steep=1.-smoothstep(.22,.62,n.y),deep=smoothstep(.25,.95,k.x),lay=noise(vec2(w.y*170.+noise(w.xz*30.)*2.,w.x*9.));
          vec3 snow=vec3(1.5,1.5,1.52)*(.9+.2*noise(w.xz*60.)),ice=mix(vec3(.42,.80,1.02),vec3(.72,1.05,1.22),lay)*(.82+.3*lay);
          vec3 c=mix(snow,ice,clamp(steep*.75+smoothstep(.1,.5,k.x)*.6,0.,1.));
          c=mix(c,vec3(.05,.20,.36),deep*.72);c=mix(c,vec3(.006,.02,.045),smoothstep(.8,1.,k.x)*.9);
          float gate=texture2D(map,w.xz/${T.km.toFixed(4)}+vec2(.5,.56)).z*1.1-.1,lit=smoothstep(-.012,.03,sun-gate),e=max(sun,.02)+.10;
          vec3 L=normalize(vec3(.64*cos(e),sin(e),.768*cos(e)));float ao=mix(1.05,.3,deep);
          vec3 col=c*(skyC*ao*(.5+.5*n.y)*1.12+sunC*max(dot(n,L),0.)*(.22+.78*lit)*(1.-deep*.75)*.92+vec3(.10,.07,.06)*warm*ao);
          col+=vec3(.02,.09,.13)*steep*(1.-deep)*dot(skyC+sunC*.3,vec3(.5)); // light that comes through the ice
          col=1.-exp(-col*1.42);col=pow(col,vec3(1./2.2));gl_FragColor=vec4(col,smoothstep(.0,.55,k.z+(noise(w.xz*40.)-.5)*.25));}`}));ice.renderOrder=-.5;group.add(ice)}
  // the ladders: two rails, steps, and an orange rope on each side to hold on to
  const deck=[];const rod=(a,b,r,c)=>{const d=b.clone().sub(a),m=new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize()),V(r,d.length(),r));parts.push([tube,m,c])};
  HIGH.CRACKS.forEach((c,i)=>{const L=.0098,a=E.at(c-L),b=E.at(c+L),n=way(c).n;a.y+=.012;b.y+=.012;
    const w=S*.13;for(const s of[-1,1]){const o=n.clone().multiplyScalar(w*s);rod(a.clone().add(o),b.clone().add(o),S*.018,'#c9d0d6');const u=n.clone().multiplyScalar(w*2.6*s).setY(S*.42);rod(a.clone().add(u),b.clone().add(u).add(V(0,-.004,0)),S*.012,'#e8632a');for(const e of[a,b])rod(e.clone().add(u).setY(e.y-.02),e.clone().add(u).setY(e.y+u.y+.012),S*.016,'#5b6670')}
    for(let k=0;k<=9;k++){const p=a.clone().lerp(b,k/9);rod(p.clone().addScaledVector(n,-w),p.clone().addScaledVector(n,w),S*.014,'#dfe4e8')}deck.push({c,a,b,L})});

  // the camps. Heights: about 6,000, 6,400 and 7,200 m, and the South Col at 7,906 m
  const CAMPS=[[6060,4,.012],[6420,7,.016],[7200,3,.008],[7906,6,.012]],HUES=['#f08a1d','#f3bd23','#e2541f','#f08a1d','#f7cf4a','#2f7fc1','#e2541f'],glow=[],dome=(()=>{const g=new THREE.SphereGeometry(1,6,3,0,PI*2,0,PI/2).toNonIndexed();g.computeVertexNormals();return own(g)})(),door=new THREE.CircleGeometry(1,3,PI/2);
  CAMPS.forEach(([m,n],c)=>{const g=G(m);for(let i=0;i<n;i++){const row=i%2,s=(c===2?.1+.05*row:.13+.13*row)*(c===2||i%3?1:-1)*(phone?1.2:1),q=stand(g,s,(i-(n-1)/2)*S*.62),r=S*rr(.36,.44),y=rr(-.5,.5),hue=HUES[(i+c)%7];
      parts.push([dome,at(q.x,q.y-r*.06,q.z,r,r*.92,r*1.2,0,y),hue],[dome,at(q.x,q.y-r*.05,q.z,r*1.16,r*.2,r*1.36,0,y+.5),'#e9f1f6'],[dome,at(q.x,q.y+r*.42,q.z,r*.62,r*.47,r*.74,0,y),'#fff3d6'],[door,at(q.x+sin(y)*r*.97,q.y+r*.24,q.z+cos(y)*r*.97,r*.36,r*.42,1,-.55,y),'#5b3a22']);glow.push([q.x,q.y+r*.4,q.z,1,.62,.25,2.7])}
    if(c===3)for(let i=0;i<9;i++){const q=stand(g,-.09-rnd()*.08,rr(-.1,.1));parts.push([tube,at(q.x,q.y+.007,q.z,.007,.036,.007,PI/2,rr(0,3)),i%3?'#e8a12c':'#d94a2b'])} // oxygen bottles
    if(c<2){const q=stand(g,.02,S*2.1),top=q.clone().setY(q.y+S*1.7);rod(q,top,S*.02,'#8a7458');for(const e of[-1,1]){const f=stand(g,.02+e*S*2,S*(2.1+e*.6)),K=9;for(let k=1;k<K;k++){const p=top.clone().lerp(f,k/K);p.y-=sin(k/K*PI)*S*.16;parts.push([flat,at(p.x,p.y,p.z,S*.13,S*.11,.002,0,atan(f,top)),['#2f62b5','#f2efe6','#c93a2e','#2f8a4a','#f0c22e'][k%5]])}}}});
  function atan(a,b){return Math.atan2(-(a.z-b.z),a.x-b.x)}
  // cut the still things into pieces along the route, so only the ones in view are drawn
  const cut=[[],[],[],[]];for(const p of parts){const y=p[1].elements[13];cut[y<5.75?0:y<6.7?1:y<7.7?2:3].push(p)}for(const l of cut)if(l.length)group.add(mesh(l));

  // the other climbers: [where they start, up or down, colours]. They keep walking, and step aside for you
  const CO=['#d8362a','#f08a1d','#2f62b5','#f3bd23','#2f8a4a','#8a3fa0','#e2541f','#1f7f8a'],SPAN=[[.082,.262,3,1],[.1,.275,2,-1],[.33,.62,3,1],[.665,.835,5,1],[.862,.965,5,1],[.87,.96,1,-1]],folk=[];
  for(const[a,b,n,v]of SPAN)for(let i=0;i<(weak?Math.ceil(n*.6):n);i++){const k=folk.length,o=W.person({coat:CO[k%8],hat:CO[(k*3+1)%8],legs:k%2?'#22262e':'#a8322a',pack:true,walk:true});o.o.scale.setScalar(S);group.add(o.o);folk.push({o,a,b,v,g:v>0?a+(b-a)*.35+i*.0125*(phone?1.35:1):b-(b-a)*.3-i*.0125*(phone?1.35:1),k})}
  // little lights: a lamp on every head and warm tents, only after dark
  const far=[];for(let i=0;i<16;i++)far.push(.875+i*.0068+(i%3)*.0012);const n=folk.length+1+glow.length+far.length,lp=new Float32Array(n*3),lc=new Float32Array(n*3),ls=new Float32Array(n);
  glow.forEach((q,i)=>{const j=folk.length+1+i;lp.set(q.slice(0,3),j*3);lc.set(q.slice(3,6),j*3);ls[j]=q[6]});far.forEach((g,i)=>{const j=folk.length+1+glow.length+i,p=E.at(g);lp.set([p.x,p.y+S*.8,p.z],j*3);lc.set([1,.93,.74],j*3);ls[j]=.8});for(let i=0;i<=folk.length;i++){lc.set([1,.95,.8],i*3);ls[i]=1.5}
  const lg=new THREE.BufferGeometry;lg.setAttribute('position',new THREE.BufferAttribute(lp,3));lg.setAttribute('tint',new THREE.BufferAttribute(lc,3));lg.setAttribute('big',new THREE.BufferAttribute(ls,1));
  const LU={tall:{value:800},night},lights=new THREE.Points(lg,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:LU,vertexShader:`attribute vec3 tint;attribute float big;uniform float tall;varying vec3 c;void main(){c=tint;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_Position.z-=.002*gl_Position.w;gl_PointSize=min(tall*.1,tall*${phone?'.17':'.23'}*big/-m.z);}`,
    fragmentShader:'uniform float night;varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=exp(-d*d*5.)*.62+exp(-d*d*70.);gl_FragColor=vec4(c,a*night*smoothstep(1.,.7,d));}'}));lights.frustumCulled=false;lights.renderOrder=6;group.add(lights);
  // snow in the wind, in a box that travels with you
  const N=weak?160:420,sp=new Float32Array(N*3);for(let i=0;i<N*3;i++)sp[i]=rnd();const sg=new THREE.BufferGeometry;sg.setAttribute('position',new THREE.BufferAttribute(sp,3));
  const SU={time:{value:0},mid:{value:V(0,0,0)},wind:{value:0},night,tall:LU.tall},snow=new THREE.Points(sg,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:SU,vertexShader:'uniform float time,tall;uniform vec3 mid;varying float a;void main(){vec3 q=position;q.x=fract(q.x+time*(.10+.12*position.z));q.y=fract(q.y-time*.035+sin(time*.8+position.x*20.)*.02);vec3 p=mid+(q-.5)*vec3(6.,3.4,5.);vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(tall*.012/-m.z,1.,9.);vec3 e=min(q,1.-q)*6.;a=min(1.,min(e.x,min(e.y,e.z)))*smoothstep(.6,1.6,-m.z);}',
    fragmentShader:'uniform float wind,night;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(mix(1.,.6,night)),a*wind*.8*smoothstep(1.,.3,d));}'}));snow.frustumCulled=false;snow.renderOrder=7;group.add(snow);

  const v=V(0,0,0);let last=null;
  return{S,group,
    // lift: the walker stands on the ladder and not in the crack. sway: how much it wobbles, for the camera
    ladder(g,p,t){for(const d of deck){const q=(g-d.c)/d.L;if(abs(q)<1.12){const k=1-ease(abs(q),.86,1.12);p.y=mix(p.y,mix(d.a.y,d.b.y,clamp(q*.5+.5))+.004,k);const s=sin(t*3.1)*.6+sin(t*5.3)*.4;return{on:k,sway:s*k*(1-abs(q)*.5),i:deck.indexOf(d)}}}return null},
    tick(t,g,alt,stars,walker,tall,show){group.visible=show;if(!show)return;const dt=last===null?0:clamp(t-last,0,.1);last=t;night.value=stars;LU.tall.value=tall;mat.color.setScalar(mix(1,.5,stars));
      const P=lg.attributes.position;folk.forEach((f,i)=>{f.g+=f.v*dt*.0011;if(f.g>f.b)f.g=f.a;if(f.g<f.a)f.g=f.b;const o=f.o.o,near=abs(f.g-g);o.visible=near<.2;P.setXYZ(i,0,-99,0);if(!o.visible)return;
        const w=way(f.g),aside=.075*(phone?1.4:1)*(1-ease(near,.004,.017));v.copy(w.p).addScaledVector(w.n,aside);v.y=aside>.002?E.ground(v.x,v.z)+HIGH.lift(f.g):v.y;for(const d of deck)if(abs(f.g-d.c)<d.L)v.y=max(v.y,mix(d.a.y,d.b.y,(f.g-d.c)/d.L*.5+.5)+.004);
        o.position.copy(v);o.position.y-=.003;o.rotation.y=Math.atan2(-w.t.x*f.v,-w.t.z*f.v);const slow=sin(t*.21+f.k*1.7)>-.5?1:0;f.go=(f.go??1)+(slow-(f.go??1))*min(1,dt*3);f.ph=(f.ph??f.k)+dt*f.go*.55;f.o.step(f.ph,f.go*.75);if(stars>.3)P.setXYZ(i,v.x-0,v.y+S*.93,v.z)});
      if(stars>.3&&walker.visible)P.setXYZ(folk.length,walker.position.x,walker.position.y+walker.scale.y*.93,walker.position.z);else P.setXYZ(folk.length,0,-99,0);P.needsUpdate=true;lights.visible=stars>.3;
      const p=walker.position;SU.time.value=t;SU.mid.value.set(p.x,p.y+.3,p.z+1.4);SU.wind.value=ease(alt,5900,7600);snow.visible=SU.wind.value>.02}}
}
