// © 2026 Subash Hamal. All rights reserved, see LICENSE.txt
// How everything looks: surfaces (wood, brick, tin, cloth, leaves...), water, clouds, grass, soft corner shadows and glow.
// Strong computers get all of it. Phones and slow computers get the colours and patterns, without the expensive parts.
const LOOK=(()=>{
  const phone=matchMedia('(pointer:coarse)').matches||innerWidth<700,weak=phone||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4;
  const rich=!weak&&!!window.WebGL2RenderingContext,V=(x,y,z)=>new THREE.Vector3(x,y,z),{sin,cos,abs,max,min,PI,sqrt,floor}=Math;
  // one picture of noise, made here: soft clouds, distance to cell centres, fine grain, one random value per cell
  const grain=(()=>{const N=weak?256:512,d=new Uint8Array(N*N*4);let s=3;const rnd=()=>(s=s*16807%2147483647)/2147483647;
    const grid=n=>{const g=new Float32Array(n*n);for(let i=0;i<n*n;i++)g[i]=rnd();return(x,y)=>{x*=n;y*=n;const i=floor(x),j=floor(y);let a=x-i,b=y-j;a=a*a*(3-2*a);b=b*b*(3-2*b);const i0=i%n,i1=(i+1)%n,j0=j%n*n,j1=(j+1)%n*n;return(g[j0+i0]*(1-a)+g[j0+i1]*a)*(1-b)+(g[j1+i0]*(1-a)+g[j1+i1]*a)*b}};
    const o=[6,13,27,54,108].map(grid),f=[90,170].map(grid),C=20,cx=[],cy=[],id=[];for(let i=0;i<C*C;i++){cx.push(rnd());cy.push(rnd());id.push(rnd())}
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N,v=y/N,k=(y*N+x)*4;let r=0,a=.5;for(const q of o){r+=q(u,v)*a;a*=.5}
      const X=u*C,Y=v*C,i=floor(X),j=floor(Y);let b=9,w=0;for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const n=((j+q+C)%C)*C+(i+p+C)%C,e=(i+p+cx[n]-X)**2+(j+q+cy[n]-Y)**2;if(e<b){b=e;w=n}}
      d[k]=min(255,max(0,(r-.48)*1.7+.5)*255);d[k+1]=min(255,sqrt(b)*230);d[k+2]=(f[0](u,v)*.6+f[1](u,v)*.4)*255;d[k+3]=id[w]*255}
    const t=new THREE.DataTexture(d,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=weak?2:8;t.needsUpdate=true;return t})();
  const U={grain:{value:grain},envS:{value:V(.6,.7,.8)},envG:{value:V(.1,.1,.06)},sunD:{value:V(.6,.6,.5)},sunK:{value:V(1,1,1)},dark:{value:0},starMap:{value:null},starOn:{value:0}}; // starMap: the whole real sky as a round picture, nightsky.js

  const Plain=THREE.MeshLambertMaterial;
  if(rich)THREE.MeshLambertMaterial=function(o={}){return new THREE.MeshStandardMaterial({roughness:.94,metalness:0,...o})};

  // ---------- what is each part made of? Read from its shape and colour
  const K={none:1,wood:2,rubble:3,stone:4,brick:5,plaster:6,tile:7,tin:8,gold:9,cloth:10,skin:11,leaf:12,fur:13,paint:14,ice:15,bark:16,petal:17,card:18,needle:19};
  const GOLDS=new Set(['#d6a53a','#e0a92e','#c9922e','#c98f22','#d9a83c','#f0c860','#c9822e','#d09a24','#b07e24']),BARK=new Set(['#5d4128','#6b5642','#4d3623','#5a4029','#7a6550']),hsl={};
  function kind(hex,g,where){const h=g.hint;if(h==='leaf')return K.leaf;if(typeof hex!=='string')return K.none;if(where==='skin')return K.skin;const c=new THREE.Color(hex).getHSL(hsl),H=c.h*360,S=c.s,L=c.l;
    if(where===K.cloth||where===K.fur)return L<.075&&g.hint==='ball'?K.paint:where;
    if(!h)return S<.2?(where==='valley'?K.rubble:K.stone):K.cloth;if(BARK.has(hex)&&h==='cyl')return K.bark;if(GOLDS.has(hex))return K.gold;
    if(H>65&&H<165&&S>.14&&L<.55)return h==='ball'?K.leaf:h==='roof'?K.tin:h==='cone'?K.leaf:K.paint;
    if(h==='roof')return S>.24&&(H<26||H>350)?K.tile:H>170&&H<240?K.tin:S>.24&&H<45?K.tile:K.stone;
    if(H>185&&H<225&&L>.74&&S>.3)return K.ice;
    if(L>.84||(L>.68&&S<.62&&H>24&&H<60))return K.plaster;
    if(S<.2)return h==='ball'?K.stone:where==='valley'?K.rubble:K.stone;
    if(H>24&&H<56&&S>.75&&L>.4)return h==='ball'?K.petal:K.paint;
    if(H>7&&H<25&&S>.36&&L>.32&&L<.62)return h==='box'?K.brick:h==='cyl'?K.wood:K.tile;
    if(H>7&&H<44&&L<.62)return S<.24?K.stone:K.wood;
    return h==='cone'||h==='ball'?K.none:K.paint}
  const tint=(g,h)=>(g.hint=h,g),ax=V(0,0,0),bb=V(0,0,0),pv=V(0,0,0);
  // writes, for each corner of a part, where it sits on the part (in real size) and what it is made of
  function tag_(out,o,g0,m,hex,where,big=1){const k=g0.kind||kind(hex,g0,where),e=m.elements,a=g0.attributes.position,n0=g0.index,n=n0?n0.count:a.count,s=[Math.hypot(e[0],e[1],e[2]),Math.hypot(e[4],e[5],e[6]),Math.hypot(e[8],e[9],e[10])].map(q=>q*big),own=g0.attributes.tx;
    if(!g0.boundingBox)g0.computeBoundingBox();g0.boundingBox.getSize(bb);const f=(e[12]*3.17+e[13]*7.31+e[14]*5.77)%11,z=[bb.x*s[0],bb.y*s[1],bb.z*s[2]];let r=0;if(k===K.wood||k===K.bark)r=z[0]>=z[1]&&z[0]>=z[2]?1:z[1]>=z[2]?2:0;
    const A=a.array,I=n0?n0.array:null;if(own){const O=own.array;for(let i=0;i<n;i++){const j=(I?I[i]:i)*4;out[o++]=O[j];out[o++]=O[j+1];out[o++]=O[j+2];out[o++]=O[j+3]}return o}
    return fill(out,o,A,I,n,s[0],s[1],s[2],f,k===K.tile||k===K.tin?0:f,k,r)}
  // plain lists and typed arrays go separate ways: one function that sees both runs ten times slower
  function tag(out,o,...a){if(!Array.isArray(out))return tag_(out,o,...a);const g=a[0],t=new Float32Array((g.index?g.index.count:g.attributes.position.count)*4);tag_(t,0,...a);for(let i=0;i<t.length;i++)out[o++]=t[i];return o}
  // which way round the grain runs: the three numbers say which side goes where
  function fill(out,o,A,I,n,s0,s1,s2,f,fy,k,r){const a=r===1?1:0,b=r?2:1,c=r===1?0:r===2?1:2,sc=[s0,s1,s2],u=sc[a],v=sc[b],w=sc[c],F1=r?0:fy;for(let i=0;i<n;i++){const j=(I===null?i:I[i])*3;out[o]=A[j+a]*u+f;out[o+1]=A[j+b]*v+F1;out[o+2]=A[j+c]*w+f;out[o+3]=k;o+=4}return o}

  // ---------- leaves: a dark core with loose cards of leaves around it
  const lawns=[];let level=rich?2:0;
  let seed=9;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
  const build=()=>{const P=[],N=[],T=[],C=[];return{P,N,T,C,tri(a,b,c,n,t,k,both,shade=1){const put=(q,m,u)=>{P.push(q.x,q.y,q.z);N.push(m.x,m.y,m.z);T.push(...u,k);C.push(shade,shade,shade)};put(a,n[0],t[0]);put(b,n[1],t[1]);put(c,n[2],t[2]);if(both){put(a,n[0],t[0]);put(c,n[2],t[2]);put(b,n[1],t[1])}},
    done(col){const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('tx',new THREE.Float32BufferAttribute(T,4));if(col)g.setAttribute('color',new THREE.Float32BufferAttribute(C.map((c,i)=>c*col[i%3]),3));return g}}};
  const crown=(cards,R)=>{const b=build(),core=new THREE.IcosahedronGeometry(1,weak?1:2),a=core.attributes.position,off=rnd()*7;
    for(let i=0;i<a.count;i+=3){const v=[0,1,2].map(j=>{const q=V(0,0,0).fromBufferAttribute(a,i+j),k=.80+.17*sin(q.x*5+off)*cos(q.z*6+off)+.06*sin(q.y*9);return q.multiplyScalar(k)});b.tri(...v,v.map(q=>q.clone().normalize()),v.map(q=>[q.x*R+off,q.y*R+off,q.z*R]),K.leaf)}
    for(let i=0;i<cards;i++){const y=1-(i+.5)/cards*1.9,t=i*2.4+rnd()*.5,r=sqrt(max(0,1-y*y)),n=V(cos(t)*r,y,sin(t)*r),u=V(rnd()-.5,rnd()-.5,rnd()-.5).cross(n).normalize(),w=n.clone().cross(u).addScaledVector(n,.55*(rnd()-.35)).normalize(),s=.40+rnd()*.18,c=n.clone().multiplyScalar(.80+rnd()*.14),q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,f])=>c.clone().addScaledVector(u,e*s).addScaledVector(w,f*s)),uv=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,f])=>[e,f,rnd.k=i*.37]);
      const nn=q.map(v=>v.clone().normalize().lerp(n,.4).normalize());for(const[e,f,g]of[[0,1,2],[0,2,3]])b.tri(q[e],q[f],q[g],[nn[e],nn[f],nn[g]],[uv[e],uv[f],uv[g]],K.card,true)}
    return tint(b.done(),'leaf')};
  const crowns=[0,1,2].map(()=>crown(weak?12:26,1)),halves=crowns.map(g=>{const q=g.clone();q.scale(.5,.5,.5);return tint(q,'leaf')});let turn=0;
  const leafy=r=>{const g=(r<.75?halves:crowns)[turn++%3];return g};

  // a real-looking fir: whorls of drooping branches with needles
  function pine(rows=11,arms=6){const b=build(),t=new THREE.CylinderGeometry(.012,.15,4.1,6,1,true).toNonIndexed(),a=t.attributes;for(let i=0;i<a.position.count;i+=3)b.tri(...[0,1,2].map(j=>V(0,2.1,0).add(V(0,0,0).fromBufferAttribute(a.position,i+j))),[0,1,2].map(j=>V(0,0,0).fromBufferAttribute(a.normal,i+j)),[0,1,2].map(j=>[a.position.getX(i+j)*2,a.position.getZ(i+j)*2,a.position.getY(i+j)]),K.bark);const cut=b.P.length;
    for(let j=0;j<rows;j++){const k=j/(rows-1),y=.75+k*3.3,L=1.28*Math.pow(1-k,.8)+.16,n=max(4,Math.round(arms*(1-k*.4)));
      for(let i=0;i<n;i++){const an=i/n*2*PI+j*1.9+rnd()*.35,l=L*(.85+rnd()*.3),d=V(cos(an),0,sin(an)),s=V(-sin(an),0,cos(an)),w=.36*l+.15,rise=.16+k*.5,drop=.42*(1-k*.8),r0=V(0,y,0),mid=d.clone().multiplyScalar(l*.55).add(V(0,y+rise*.18*l,0)),end=d.clone().multiplyScalar(l).add(V(0,y-drop*l,0)),
          e=q=>q.clone(),up=V(d.x*.55,.85,d.z*.55).normalize(),dn=V(d.x*.9,.25,d.z*.9).normalize();
        for(const q of[-1,1]){const A=r0,B=mid,C=end,A1=e(A).addScaledVector(s,q*w*.35).add(V(0,-.05,0)),B1=e(B).addScaledVector(s,q*w).add(V(0,-.16*l,0)),C1=e(C).addScaledVector(s,q*w*.35).add(V(0,-.03,0)),r=i+j*.7,uv=(x,z)=>[x*l,q*z,l];
          for(const[p,m,u]of[[[A,B,B1],[dn,up,dn],[uv(0,0),uv(.55,0),uv(.55,1)]],[[A,B1,A1],[dn,dn,dn],[uv(0,0),uv(.55,1),uv(0,.35)]],[[B,C,C1],[up,dn,dn],[uv(.55,0),uv(1,0),uv(1,.35)]],[[B,C1,B1],[up,dn,dn],[uv(.55,0),uv(1,.35),uv(.55,1)]]])b.tri(...p,m,u,K.needle)}}}
    const g=b.done([.042,.118,.034]),c=g.attributes.color;const q=g.attributes.position;for(let i=0;i<cut/3;i++){const t=min(1,max(0,(q.getY(i)-.3)/1.6));c.setXYZ(i,.09-.07*t,.055-.02*t,.03-.02*t)}for(let i=cut/3;i<q.count;i++){const r=min(1,Math.hypot(q.getX(i),q.getZ(i))/(1.35*(1-q.getY(i)/5.2)+.1)),f=.42+.95*r;c.setXYZ(i,c.getX(i)*f*(1+.35*r),c.getY(i)*f,c.getZ(i)*f)}return g}

  // ---------- surfaces: the pattern, the bumps and the shine of each material
  const HEAD_V='attribute vec4 tx;varying vec4 tq;\n',MOVE_V='tq=tx;';
  const HEAD_F=`varying vec4 tq;uniform sampler2D grain;uniform vec3 envS,envG;
    vec4 G(vec2 p){return texture2D(grain,p);}
    vec2 face(vec3 p){vec3 a=abs(cross(dFdx(p),dFdy(p)));return a.y>=a.x&&a.y>=a.z?p.xz:a.x>a.z?p.zy:p.xy;}`;
  // c colour, hgt bump height, ro roughness, re mirror strength, sh soft edge light
  const PAINT=`int kd=int(tq.w+.5);
    if(kd>1&&kd<18){vec3 c=diffuseColor.rgb;vec2 f=face(tq.xyz);
    if(kd==2){float b=tq.x+tq.y*.83;vec4 a=G(vec2(tq.z*.09,b*.9)),e=G(vec2(tq.z*.35,b*4.3));float k=a.r*.6+e.b*.4;c*=.50+.95*k;c.r*=1.03;hgt=k*.022;ro=.78;}
    else if(kd==16){vec4 a=G(vec2(tq.x*.5+tq.y*.5,tq.z*.13));float k=smoothstep(.2,.8,a.r)*.7+(1.-a.g)*.3;c*=.45+1.0*k;hgt=k*.05;ro=1.;}
    else if(kd==3){vec4 a=G(f*.17+vec2(0.,G(f*.1).r*.05)),e=G(f*.9);float j=1.-smoothstep(.40,.66,a.g);c*=mix(.45,.72+.62*a.a,j)*(.8+.4*e.r);hgt=(j*.8+e.r*.25)*.045;ro=.95;}
    else if(kd==4){vec4 a=G(f*.06+.3),e=G(f*.55);vec2 q=f*vec2(1.15,2.3);q.x+=.5*mod(floor(q.y),2.);vec2 w=fwidth(q)*1.2+.012,r=abs(fract(q)-.5);float j=1.-(1.-smoothstep(.5-w.x-.02,.5-w.x*.3,r.x))*(1.-smoothstep(.5-w.y-.03,.5-w.y*.3,r.y));j*=1.-smoothstep(.10,.35,max(w.x,w.y));float st=smoothstep(.45,.85,a.r);c*=(.80+.34*e.r)*(1.-.30*j)*mix(1.,.72,st*.7);c.g*=1.+.03*st;hgt=e.r*.016+e.b*.006-j*.02;ro=.88;}
    else if(kd==5){vec2 q=f*vec2(3.1,7.6);q.x+=.5*mod(floor(q.y),2.);vec2 id=floor(q),r=fract(q),w=fwidth(q);float far=smoothstep(.25,.8,max(w.x,w.y));float m=smoothstep(.0,.06+w.x,min(r.x,1.-r.x))*smoothstep(.02,.14+w.y,min(r.y,1.-r.y));vec4 a=G(f*.07),e=G(f*1.3);float v=.72+.5*h2(id);v*=.82+.36*e.r;m=mix(m,.8,far);v=mix(v,.96,far);c=mix(c*.62+vec3(.045,.038,.03),c*v,m)*(.78+.42*a.r);hgt=m*.018*(1.-far)+e.b*.004;ro=.92;}
    else if(kd==6){vec4 a=G(f*.08),e=G(f*.7);c*=(.86+.2*a.r)*(.95+.10*e.r);c=mix(c,c*vec3(.80,.74,.64),smoothstep(.62,.95,a.r)*.55);hgt=e.r*.012+e.b*.004;ro=.93;}
    else if(kd==7){vec3 g=normalize(cross(dFdx(tq.xyz),dFdy(tq.xyz)));float sl=max(.25,sqrt(max(0.,1.-g.y*g.y)));float u=abs(g.x)>abs(g.z)?tq.z:tq.x;vec2 q=vec2(u*5.2,tq.y/sl*5.6);q.x+=.5*mod(floor(q.y),2.);vec2 r=fract(q),w=fwidth(q);float far=smoothstep(.3,.9,max(w.x,w.y));float cu=1.-pow(abs(r.x*2.-1.),2.);float v=(.62+.55*h2(floor(q)))*mix(1.12,.60,smoothstep(.72,1.,r.y))*(.72+.36*cu);float a=G(vec2(u,tq.y)*.12).r;c*=mix(v,.92,far)*(.74+.5*a);hgt=((1.-r.y)*.03+cu*.022)*(1.-far);ro=.82;}
    else if(kd==8){vec3 g=normalize(cross(dFdx(tq.xyz),dFdy(tq.xyz)));float u=abs(g.x)>abs(g.z)?tq.z:tq.x;float w=fwidth(u*7.),s=sin(u*44.)*(1.-smoothstep(.15,.5,w));vec4 a=G(vec2(u*.35,tq.y*.12)),e=G(vec2(u,tq.y)*.8);c*=(.86+.20*s)*(.86+.28*a.r);c=mix(c,vec3(.17,.065,.028),smoothstep(.60,.86,a.r*.65+e.r*.35)*.75);hgt=s*.012;ro=.5;re=.16;}
    else if(kd==9){float a=G(f*.25).r,e=G(f*2.).b;c*=(.55+.5*a)*vec3(1.,.84,.62);hgt=a*.012+e*.004;ro=.34;re=.62;}
    else if(kd==10){vec4 a=G(f*.55),e=G(f*4.5);float s=sin(f.x*330.)*sin(f.y*330.)*(1.-smoothstep(.1,.35,fwidth(f.x*60.)));c*=(.88+.22*a.r)*(.95+.09*e.b+.06*s);hgt=a.r*.022+e.b*.0015;ro=.96;sh=.55;}
    else if(kd==11){float a=G(f*1.4).r;c*=1.06+.13*a;c.r*=1.03;hgt=0.;ro=.55;sh=.45;}
    else if(kd==12){vec4 a=G(f*.85),e=G(f*1.5);float k=(1.-a.g)*.6+a.a*.4;c*=(.30+.62*k)*(.8+.4*e.r);hgt=(1.-a.g)*.04;ro=.8;sh=.4;}
    else if(kd==13){vec4 a=G(vec2((f.x+G(f*.8).r*.12)*3.4,f.y*.7)),e=G(f*.5);float k=a.r*.65+a.b*.35;c*=(.62+.72*k)*(.88+.24*e.r);hgt=k*.022;ro=1.;sh=.8;}
    else if(kd==14){float a=G(f*.12).r;c*=.90+.16*a;ro=.36;re=.13;}
    else if(kd==15){vec4 a=G(f*.13),e=G(f*.7);c*=mix(vec3(.55,.80,.98),vec3(1.04),smoothstep(.25,.8,a.r))*(.88+.2*e.r);hgt=a.r*.10+e.r*.02;ro=.35;re=.22;sh=.5;}
    else if(kd==17){vec4 a=G(f*1.1);c*=.62+.6*(1.-a.g);hgt=(1.-a.g)*.02;sh=.5;}
    diffuseColor.rgb=c;}
    else if(kd==18){ // a card of leaves: every cell of the noise is one leaf
      vec2 q=tq.xy*.155+tq.z*vec2(.31,.17);vec4 a=G(q*vec2(1.,.72));float r=length(tq.xy),w=min(fwidth(q.x)*14.,.5);if(a.g>mix(.56,.30,smoothstep(.45,1.05,r))+w*.25||r>1.02)discard;
      diffuseColor.rgb*=(.66+.75*a.a)*(1.12-.45*a.g);diffuseColor.r*=.85+.5*a.a;ro=.62;sh=.45;}
    else if(kd==19){ // a fir branch: a stem with needles on both sides
      float s=abs(tq.y),x=tq.x/tq.z,n=(tq.x+s*.16)*31.,w=fwidth(n),nd=abs(fract(n)-.5)*2.,e=.62+.38*G(vec2(tq.x*.9,tq.z)).r;
      if(s>.10&&(s>e||nd>mix(.66,1.1,smoothstep(.35,1.1,w))-s*.25*(1.-smoothstep(.35,1.1,w))))discard;
      diffuseColor.rgb*=mix(.72,1.35,s)*(.82+.36*fract(tq.z*7.7));ro=.85;sh=.3;}`;
  // open ground: grass, earth, rock and snow, told apart by colour and slope
  const GROUND=`{vec3 c=diffuseColor.rgb;vec3 g=normalize(cross(dFdx(wp),dFdy(wp)));
#ifdef STANDARD
 float gy=abs(dot(normalize(vNormal),(viewMatrix*vec4(0.,1.,0.,0.)).xyz));
#else
 float gy=abs(g.y);
#endif
 float st=smoothstep(.80,.55,gy);vec2 f=wp.xz;vec2 sd=abs(g.x)>abs(g.z)?wp.zy:wp.xy;
      vec4 a=G(f*.031),b=G(f*.17+.4),e=G(f*.83),s1=G(sd*vec2(.10,.23)),s2=G(sd*.6);float lum=dot(c,vec3(.3,.6,.1)),gr=smoothstep(.0,.06,c.g-max(c.r,c.b*1.4)),sn=smoothstep(.42,.62,lum)*(1.-gr);
      float near=1.-smoothstep(18.,60.,dep);
      vec3 grass=c*(.62+.42*a.r+.34*b.r)*(.74+.52*mix(.5,e.r,near));grass.r*=.86+.42*b.r;grass=mix(grass,grass*vec3(1.35,1.12,.62),smoothstep(.55,.85,a.r)*.5);
      vec3 soil=c*(.66+.30*b.r+.42*mix(.5,e.r,near));soil*=mix(1.,.72+.5*e.a,near*(1.-smoothstep(.25,.5,e.g)));
      vec3 rock=c*(.42+.62*s1.r+.42*mix(.5,s2.r,near));rock*=mix(1.,.74,smoothstep(.55,.62,s1.b));
      vec3 snow=c*mix(vec3(.80,.88,1.),vec3(1.05),smoothstep(.3,.75,b.r*.5+a.r*.5))*(.95+.08*e.b);
      vec3 o=mix(soil,grass,gr);o=mix(o,mix(rock,vec3(.10,.092,.082)*(.5+1.1*s1.r+.4*s2.r),gr*.55),st*(1.-.35*sn));o=mix(o,snow,sn*(1.-st*.8));diffuseColor.rgb=o;
      hgt+=mix(mix((b.r*.05+(1.-e.g)*.02+e.r*.03),e.r*.05+e.b*.015,gr),s1.r*.16+s2.r*.05,st)*mix(1.,.45,sn);ro=mix(.96,.6,sn);sh=max(sh,mix(.25,.15,sn));}`;
  const BUMP=`{float fd=1./(1.+dep*.055);vec3 vp=-vViewPosition,sx=dFdx(vp),sy=dFdy(vp);vec3 n0=normal;
      if(kd>=18)normal=normalize(vNormal);
      else if(hgt!=0.){vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec2 dh=vec2(dFdx(hgt),dFdy(hgt))*fd*1.25;vec3 gd=sign(dt)*(dh.x*r1+dh.y*r2);vec3 nn=normalize(abs(dt)*normal-gd);normal=normalize(mix(normal,nn,.85));}}`;
  const SHINE=`{vec3 v=normalize(vViewPosition),upv=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;float nv=clamp(dot(normal,v),0.,1.),fr=pow(1.-nv,4.);vec3 r=reflect(-v,normal);float t=dot(r,upv);
      vec3 env=mix(envG,envS,smoothstep(-.30,.42,t))*(.8+.5*smoothstep(.1,.9,t));
      if(kd==9){totalEmissiveRadiance+=env*env*diffuseColor.rgb*2.1;diffuseColor.rgb*=.66;}else totalEmissiveRadiance+=env*(re*(.35+.65*fr)+.035*fr);
      totalEmissiveRadiance+=mix(envG,envS,.5+.5*dot(normal,upv))*diffuseColor.rgb*sh*pow(1.-nv,2.5)*.7;}`;
  // joins one of three's own materials to all of the above. before: extra paint of the place itself
  function dress(m,sh,extra){const lit=m.isMeshStandardMaterial||m.isMeshLambertMaterial;if(!lit)return false;m.extensions={derivatives:true};const full=rich&&m.isMeshStandardMaterial;
    Object.assign(sh.uniforms,{grain:U.grain,envS:U.envS,envG:U.envG});
    sh.vertexShader=HEAD_V+sh.vertexShader.replace('#include <begin_vertex>',MOVE_V+'\n#include <begin_vertex>');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\n'+HEAD_F).replace('#include <color_fragment>',`float hgt=0.,ro=.94,re=0.,sh=.12;\n#include <color_fragment>\n`+PAINT+(extra?.ground?GROUND:''));
    sh.fragmentShader=sh.fragmentShader.replace('#include <tonemapping_fragment>','vec3 hi=gl_FragColor.rgb;float mh=max(hi.r,max(hi.g,hi.b));if(mh>.42)gl_FragColor.rgb=mix(hi*((.42+.58*(1.-exp(-(mh-.42)/.58*.92)))/mh),min(hi,vec3(1.)),.10);'); // bright parts bend instead of burning out
    if(full)sh.fragmentShader=sh.fragmentShader.replace('#include <roughnessmap_fragment>','float roughnessFactor=ro;').replace('#include <normal_fragment_maps>',BUMP).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+SHINE);
    return true}

  // ---------- water: ripples from two moving layers, the sky mirrored in it, and sparks of sun
  const WATER=`uniform sampler2D grain;uniform vec3 envS,sunD,sunK;
    vec3 ripple(vec2 p,float t,float k){vec2 e=vec2(.004,0.);vec2 a=p*.045+vec2(t*.006,t*.011),b=p*.13+vec2(-t*.017,t*.013),c=p*.37+vec2(t*.03,-t*.024);
      vec2 g=vec2(texture2D(grain,a+e.xy).r-texture2D(grain,a-e.xy).r,texture2D(grain,a+e.yx).r-texture2D(grain,a-e.yx).r)*1.1+vec2(texture2D(grain,b+e.xy).r-texture2D(grain,b-e.xy).r,texture2D(grain,b+e.yx).r-texture2D(grain,b-e.yx).r)*.8+vec2(texture2D(grain,c+e.xy).b-texture2D(grain,c-e.xy).b,texture2D(grain,c+e.yx).b-texture2D(grain,c-e.yx).b)*.25;return normalize(vec3(-g.x*k,1.,-g.y*k));}
    uniform sampler2D starMap;uniform float starOn;vec3 starsIn(vec3 r){return starOn>0.&&r.y>.12?texture2D(starMap,r.xz*vec2(1.,1.)/sqrt(1.+r.y)*.5+.5).rgb*starOn*smoothstep(.16,.36,r.y):vec3(0.);}
    float spark(vec3 n,vec3 e,float w){vec3 h=normalize(e+normalize(sunD));return pow(max(dot(n,h),0.),w);}`;

  // ---------- speed: nothing is drawn that the camera can't see, and far things use simpler shapes
  // Instanced things are cut into square pieces. Each piece knows how big it is, so three.js can skip it.
  // far: a simpler shape for pieces further than `at` from the camera.
  const pieces=[],wv=V(0,0,0);
  function split(m,{cell=14,far=null,at=26,order=0}={}){const list=new Map,M=new THREE.Matrix4,out=[];for(let i=0;i<m.count;i++){m.getMatrixAt(i,M);const e=M.elements,k=floor(e[12]/cell)+','+floor(e[14]/cell);(list.get(k)||list.set(k,[]).get(k)).push(i)}
    const shape=(g,s)=>{const q=new THREE.BufferGeometry;for(const k in g.attributes)q.setAttribute(k,g.attributes[k]);q.setIndex(g.index);q.hint=g.hint;q.boundingSphere=s;return q};if(!m.geometry.boundingSphere)m.geometry.computeBoundingSphere();const R=m.geometry.boundingSphere,reach=R.center.length()+R.radius;
    for(const ids of list.values()){const a=new Float32Array(ids.length*16),c=m.instanceColor?new Float32Array(ids.length*3):null,b=new THREE.Box3;ids.forEach((i,j)=>{for(let q=0;q<16;q++)a[j*16+q]=m.instanceMatrix.array[i*16+q];if(c)for(let q=0;q<3;q++)c[j*3+q]=m.instanceColor.array[i*3+q];const o=i*16,e=m.instanceMatrix.array,s=max(Math.hypot(e[o],e[o+1],e[o+2]),Math.hypot(e[o+4],e[o+5],e[o+6]),Math.hypot(e[o+8],e[o+9],e[o+10]))*reach;wv.set(e[o+12],e[o+13],e[o+14]);b.expandByPoint(wv.clone().addScalar(s));b.expandByPoint(wv.clone().addScalar(-s))});
      const sph=b.getBoundingSphere(new THREE.Sphere),im=new THREE.InstancedBufferAttribute(a,16),ic=c&&new THREE.InstancedBufferAttribute(c,3),make=g=>{const q=new THREE.InstancedMesh(shape(g,sph),m.material,0);q.count=ids.length;q.instanceMatrix=im;q.instanceColor=ic;q.castShadow=m.castShadow;q.receiveShadow=m.receiveShadow;if(m.customDepthMaterial)q.customDepthMaterial=m.customDepthMaterial;return q},near=make(m.geometry),low=far&&make(far);if(low)low.visible=false;out.push(near,...(low?[low]:[]));pieces.push({near,low,at,order,c:sph.center,r:sph.radius,scene:null})}
    return out}
  // a place that is taken down
  const forget=scene=>{const top=o=>{while(o.parent)o=o.parent;return o};for(let i=pieces.length;i--;)if(top(pieces[i].near)===scene)pieces.splice(i,1);for(let i=lawns.length;i--;)if(top(lawns[i])===scene)lawns.splice(i,1)};
  // called before each picture: choose the simple or the detailed shape, and draw the near pieces first
  function lod(scene,cam){for(const q of pieces){if(!q.scene){let o=q.near;while(o.parent)o=o.parent;q.scene=o}if(q.scene!==scene)continue;const d=max(0,cam.position.distanceTo(q.c)-q.r);if(q.low){const f=q.low.visible?d>q.at-2:d>q.at;q.low.visible=f;q.near.visible=!f;q.low.renderOrder=q.order+d*.004}q.near.renderOrder=q.order+d*.004}}
  // one big ground, cut into strips along its rows
  function strips(mesh,cols,rows,n){const g=mesh.geometry,p=g.attributes.position,ix=g.index.array,per=(cols-1)*6,out=[];for(let k=0;k<n;k++){const a=floor(k*(rows-1)/n),b=floor((k+1)*(rows-1)/n),q=new THREE.BufferGeometry;for(const t in g.attributes)q.setAttribute(t,g.attributes[t]);q.setIndex(new THREE.BufferAttribute(ix.slice(a*per,b*per),1));const box=new THREE.Box3;for(let i=a*cols;i<(b+1)*cols;i++)box.expandByPoint(wv.fromBufferAttribute(p,i));q.boundingSphere=box.getBoundingSphere(new THREE.Sphere);const m=new THREE.Mesh(q,mesh.material);m.castShadow=mesh.castShadow;m.receiveShadow=mesh.receiveShadow;m.renderOrder=mesh.renderOrder;out.push(m)}return out}

  // ---------- grass that stays around you as you walk
  function grass(scene,material,{n=weak?1800:11000,R=weak?11:17,tall=1,at}){
    const b=[],nn=[],cc=[],B=weak?5:9;for(let k=0;k<B;k++){const a=k*2.4,r=.02+.12*((k*.618)%1),x=cos(a)*r,z=sin(a)*r,h=.13+.13*((k*.37)%1),lx=cos(a*1.7)*.07,lz=sin(a*1.7)*.07,w=.0068,sx=-sin(a)*w,sz=cos(a)*w,v=[[x-sx,0,z-sz,0],[x+sx,0,z+sz,0],[x+sx*.7+lx*.35,h*.6,z+sz*.7+lz*.35,.6],[x-sx*.7+lx*.35,h*.6,z-sz*.7+lz*.35,.6],[x+lx,h,z+lz,1]];for(const i of[0,1,2,0,2,3,3,2,4]){const q=v[i];b.push(q[0],q[1],q[2]);nn.push(lx*2,1,lz*2);const f=.55+.95*q[3];cc.push(f,f,f*.9)}}
    // the lawn is a sheet of C x C tiles; a tile that falls behind jumps to the front, and tiles behind you are not drawn
    const D=R*2,C=weak?4:7,L=D/C,per=Math.round(n/C/C),M=new THREE.Matrix4,Q=new THREE.Quaternion,up=V(0,1,0),S=V(0,0,0),P=V(0,0,0),c=new THREE.Color,attr=[['position',b],['normal',nn],['color',cc]].map(([k,a])=>[k,new THREE.Float32BufferAttribute(a,3)]),tiles=[];
    for(let i=0;i<C*C;i++){const g=new THREE.BufferGeometry;for(const[k,a]of attr)g.setAttribute(k,a);g.boundingSphere=new THREE.Sphere(V(0,0,0),L);const m=new THREE.InstancedMesh(g,material,per),A=new Float32Array(per*4);for(let q=0;q<per;q++){A[q*4]=(rnd()-.5)*L;A[q*4+1]=(rnd()-.5)*L;A[q*4+2]=rnd()*6.3;A[q*4+3]=.65+rnd()*.8}m.setColorAt(0,c);m.receiveShadow=true;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);if(level===1)m.count=per>>1;lawns.push(m);scene.add(m);tiles.push({m,A,a:(i%C+.5)*L,b:(floor(i/C)+.5)*L,x:1e9,p:1e9,g})}
    return{tick(x,p){for(const t of tiles){const u=t.a+D*Math.round((x-t.a)/D),v=t.b+D*Math.round((p-t.b)/D);if(u===t.x&&v===t.p)continue;t.x=u;t.p=v;let any=0,lo=1e9,hi=-1e9;for(let i=0;i<per;i++){const A=t.A,X=u+A[i*4],Z=v+A[i*4+1],q=at(X,Z);if(!q){t.m.setMatrixAt(i,M.makeScale(0,0,0));continue}any++;lo=min(lo,q[0]);hi=max(hi,q[0]);const s=A[i*4+3]*tall*(q[4]||1);t.m.setMatrixAt(i,M.compose(P.set(X,q[0]-.015,-Z),Q.setFromAxisAngle(up,A[i*4+2]),S.set(s,s*(.8+.5*(A[i*4+2]%1)),s)));const f=.8+.5*(A[i*4+3]-.65);t.m.setColorAt(i,c.setRGB(q[1]*f,q[2]*f,q[3]*f))}
      t.m.visible=any>0;if(!any)continue;t.g.boundingSphere.center.set(u,(lo+hi)/2,-v);t.g.boundingSphere.radius=Math.hypot(L*.71,(hi-lo)/2)+.7;t.m.instanceMatrix.needsUpdate=true;t.m.instanceColor.needsUpdate=true}}}}
  const SWAY={move:'float bend=position.y*position.y*6.;float gust=sin(time*1.7+instanceMatrix[3].x*.45+instanceMatrix[3].z*.3)+.5*sin(time*3.9+instanceMatrix[3].x*1.7);transformed.x+=bend*gust*.12;transformed.z+=bend*gust*.07;transformed*=smoothstep(.7,1.9,distance(cameraPosition.xz,instanceMatrix[3].xz));'};

  // ---------- clouds, drawn behind everything
  const tri=new THREE.BufferGeometry;tri.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));
  const quad=(u,f,o={})=>{const m=new THREE.Mesh(tri,new THREE.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 uv_;void main(){uv_=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 uv_;'+f,...o}));m.frustumCulled=false;const s=new THREE.Scene;s.add(m);return s},flatCam=new THREE.Camera;
  const CU={grain:U.grain,inv:{value:new THREE.Matrix4},eye:{value:V(0,0,0)},time:{value:0},lit:{value:V(1,1,1)},sha:{value:V(.6,.7,.8)},sunD:U.sunD,show:{value:0},glow:{value:0},dust:{value:new THREE.Vector4(0,0,0,0)}};
  const clouds=quad(CU,`uniform sampler2D grain;uniform mat4 inv;uniform vec3 eye,lit,sha,sunD;uniform float time,show,glow;uniform vec4 dust;
    float den(vec2 p){float a=texture2D(grain,p*.5+vec2(time*.0009,0.)).r,b=texture2D(grain,p*1.9-vec2(time*.0016,.3)).r,c=texture2D(grain,p*6.1+.2).r;return a*.62+b*.27+c*.13;}
    void main(){vec4 q=inv*vec4(uv_*2.-1.,1.,1.);vec3 d=normalize(q.xyz/q.w-eye);float y=d.y;float du=dust.a*(.30+.70*exp(-max(y,0.)*4.2));vec3 dc=dust.rgb+vec3(.16,.08,-.03)*pow(max(dot(d,normalize(sunD)),0.),5.)*glow;if(y<.005){gl_FragColor=vec4(dc*du,du);return;}
      vec2 p=d.xz/(y+.16)*.23;float n=den(p),k=smoothstep(.50,.74,n);vec2 sd=normalize(sunD).xz*.035;float n2=den(p+sd),li=clamp(.62+(n-n2)*3.2+(1.-k)*.35,0.,1.);
      vec3 c=mix(sha,lit,li);float a=k*.9*smoothstep(.015,.16,y)*show;float s=max(dot(d,normalize(sunD)),0.);float g=(pow(s,9.)*.22+pow(s,90.)*.35)*glow*show;
      vec4 o=vec4(c*a+lit*g*(1.-a*.5),max(a,min(1.,a+g*.6)));gl_FragColor=vec4(o.rgb*(1.-du)+dc*du,o.a*(1.-du)+du);}`,{transparent:true,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor});
  // a photographed sky, two pictures blended. Only the Kathmandu valley asks for it, anew in every frame. A picture goes half way round, so the clouds keep their shape
  const PU={a:{value:null},b:{value:null},k:{value:0},on:{value:0},tint:{value:new THREE.Color(1,1,1)},inv:CU.inv,eye:CU.eye,sunD:U.sunD,time:CU.time,dust:CU.dust},panoS=quad(PU,`uniform sampler2D a,b;uniform mat4 inv;uniform vec3 eye,sunD,tint;uniform float k,on,time;uniform vec4 dust;
    void main(){vec4 q=inv*vec4(uv_*2.-1.,1.,1.);vec3 d=normalize(q.xyz/q.w-eye);float y=max(d.y,0.),e=asin(min(y,1.))/1.5708;vec2 u=vec2((atan(d.x,-d.z)-atan(sunD.x,-sunD.z))/3.14159+.5,min(.01+e*1.02,.99));u.x+=time*.00012;
      vec3 c=mix(texture2D(a,u).rgb,texture2D(b,u).rgb,k);vec3 top=mix(vec3(.10,.30,.54),vec3(.27,.25,.47),k);c=mix(c,top,smoothstep(.55,.86,e));
      float s=max(dot(d,normalize(sunD)),0.);c=mix(c,vec3(dot(c,vec3(.3,.55,.15))),.22*k+.24*(1.-k)*smoothstep(.15,.6,e));c+=(vec3(1.,.93,.78)*(pow(s,10.)*.16+pow(s,120.)*.45))*(1.-c*.6);c*=tint;
      float du=dust.a*(.10+.80*exp(-y*9.));vec3 dc=dust.rgb+vec3(.16,.08,-.03)*pow(s,5.);c=mix(c,dc,du);gl_FragColor=vec4(c*on,on);}`,{transparent:true,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor});
  function pano(a,b,k,on,tint){PU.a.value=a;PU.b.value=b;PU.k.value=k;PU.on.value=on;if(tint)PU.tint.value.copy(tint)}
  function sky(gl,cam,time,show){const pa=PU.on.value;PU.on.value=0;if(pa>.01&&show>.01){CU.time.value=time;CU.eye.value.copy(cam.position);CU.inv.value.multiplyMatrices(cam.matrixWorld,cam.projectionMatrixInverse);if(pa<.99){const w=CU.dust.value.w;CU.show.value=show;gl.render(clouds,flatCam);CU.dust.value.w=w}PU.on.value=pa;gl.render(panoS,flatCam);PU.on.value=0;CU.dust.value.w=0;return}if(show<=.01)return;CU.time.value=time;CU.show.value=show;CU.eye.value.copy(cam.position);CU.inv.value.multiplyMatrices(cam.matrixWorld,cam.projectionMatrixInverse);gl.render(clouds,flatCam);CU.dust.value.w=0}

  // ---------- after the picture is drawn: soft shadows in corners, glow, and colour
  let rt=null,W=0,H=0;const small=[];
  const T={pic:{value:null},dep:{value:null},ao:{value:null},b1:{value:null},b2:{value:null},px:{value:new THREE.Vector2},pi:{value:new THREE.Matrix4},pr:{value:new THREE.Matrix4},k:{value:0},night:{value:0},film:{value:0},rush:{value:0},was:{value:new THREE.Matrix4},dir:{value:new THREE.Vector2},src:{value:null}};
  const aoS=quad(T,`uniform sampler2D dep;uniform mat4 pi,pr;uniform vec2 px;vec3 at(vec2 u){u=(floor(u/px+.25)+.5)*px;vec4 q=pi*vec4(vec3(u,texture2D(dep,u).x)*2.-1.,1.);return q.xyz/q.w;}
    void main(){float z=texture2D(dep,uv_).x;if(z>.99999){gl_FragColor=vec4(1.);return;}vec3 p=at(uv_);vec2 e=px;vec3 a=at(uv_+vec2(e.x,0.))-p,b=p-at(uv_-vec2(e.x,0.)),c=at(uv_+vec2(0.,e.y))-p,d=p-at(uv_-vec2(0.,e.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
      vec2 tl=mod(floor(gl_FragCoord.xy),4.);float an=mod(tl.x*5.+tl.y*11.+floor(tl.y*.5)*3.,16.)*.3927,o=0.,R=clamp(-p.z*.05,.28,1.3);
      for(int i=0;i<12;i++){float f=(float(i)+.5)/12.,t=an+float(i)*2.4;float r=R*f;vec2 u=uv_+vec2(cos(t),sin(t))*r*vec2(pr[0][0],pr[1][1])*.5/-p.z;vec3 q=at(u)-p;float l=length(q)+1e-4;o+=max(0.,dot(q,n)/l-.10)*smoothstep(R*2.2,R*.5,l);}
      float s=clamp(1.-o/12.*2.3,0.,1.);gl_FragColor=vec4(mix(s,1.,smoothstep(45.,95.,-p.z)),0.,0.,1.);}`);
  const brightS=quad(T,`uniform sampler2D pic;uniform vec2 px;uniform float night;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,i==0||i==2?-1.:1.);vec4 q=texture2D(pic,uv_+o*px*1.0);float l=max(q.r,max(q.g,q.b));c+=q.rgb*smoothstep(mix(.93,.74,night),1.02,l)/(1.+l);}gl_FragColor=vec4(c*.42,1.);}`);
  const blurS=quad(T,`uniform sampler2D src;uniform vec2 dir;void main(){vec3 c=texture2D(src,uv_).rgb*.2;c+=(texture2D(src,uv_+dir*1.4).rgb+texture2D(src,uv_-dir*1.4).rgb)*.23;c+=(texture2D(src,uv_+dir*3.3).rgb+texture2D(src,uv_-dir*3.3).rgb)*.12;c+=(texture2D(src,uv_+dir*5.2).rgb+texture2D(src,uv_-dir*5.2).rgb)*.05;gl_FragColor=vec4(c,1.);}`);
  const endS=quad(T,`uniform sampler2D pic,ao,b1,b2;uniform vec2 px;uniform float k,night,film,rush;uniform sampler2D dep;uniform mat4 was;void main(){vec4 q=texture2D(pic,uv_);float o=1.;
      if(rush>0.){float z=texture2D(dep,uv_).x;vec4 h=was*vec4(vec3(uv_,z)*2.-1.,1.);vec2 m=(uv_-(h.xy/h.w*.5+.5))*rush;m*=min(1.,.035/(length(m)+1e-5))*smoothstep(.955,.985,z);if(dot(m,m)>1e-7)for(int i=1;i<7;i++)q+=texture2D(pic,uv_-m*(float(i)/6.));else q*=7.;q/=7.;}if(k>0.){o=0.;for(int i=0;i<4;i++)for(int j=0;j<4;j++)o+=texture2D(ao,uv_+(vec2(float(i),float(j))-1.5)*px*2.).r;o=mix(1.,o/16.,k);}
      vec3 c=q.a>.002?q.rgb/q.a:vec3(0.);c*=mix(vec3(o),vec3(1.),vec3(.03,.0,.0)+smoothstep(.75,1.,dot(c,vec3(.33)))*.45);
      if(film>.5){ // the valley: clear daylight. Red brick and bright grass are held back a little, shadows stay grey, not blue
        vec3 f=clamp(c,0.,1.);f=mix(f,f*f*(3.-2.*f),.46);float m=dot(f,vec3(.25,.65,.1)),rd=smoothstep(.06,.34,f.r-max(f.g,f.b)),gd=smoothstep(.04,.26,f.g-max(f.r,f.b)),bd=smoothstep(.10,.40,f.b-f.r);f=max(vec3(0.),mix(vec3(m),f,1.20-.38*rd-.44*gd-.16*bd));c=f*mix(vec3(1.02,1.,.985),vec3(1.035,1.005,.965),smoothstep(.1,.7,m))*1.08;}
      else{c=mix(c,c*c*(3.-2.*c),.24);float l=dot(c,vec3(.25,.65,.1));c=max(vec3(0.),mix(vec3(l),c,1.13));c*=mix(vec3(.97,.99,1.04),vec3(1.03,1.0,.965),smoothstep(.15,.75,l));}
      vec2 v=uv_-.5;c*=1.-dot(v,v)*.30;vec3 b=(texture2D(b1,uv_).rgb*.55+texture2D(b2,uv_).rgb*.75)*mix(.30,1.15,night);
      gl_FragColor=vec4(min(vec3(1.),c)*q.a+b*(1.-c*q.a*.6),min(1.,q.a+max(b.r,max(b.g,b.b))*(1.-q.a)*.7));}`,{transparent:true,blending:THREE.NoBlending});
  const target=(w,h)=>{const t=new THREE.WebGLRenderTarget(w,h,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false});return t};
  // the light way for the big city: no four-fold smoothing, no glow and no soft corners, which cost an Intel laptop half of every picture. One pass smooths the edges and gives the colours of the valley
  const liteS=quad(T,`uniform sampler2D pic;uniform vec2 px;void main(){vec4 q=texture2D(pic,uv_);vec3 L=vec3(.3,.59,.11);float nw=dot(texture2D(pic,uv_+vec2(-1.,-1.)*px).rgb,L),ne=dot(texture2D(pic,uv_+vec2(1.,-1.)*px).rgb,L),sw=dot(texture2D(pic,uv_+vec2(-1.,1.)*px).rgb,L),se=dot(texture2D(pic,uv_+px).rgb,L),l0=dot(q.rgb,L),lo=min(l0,min(min(nw,ne),min(sw,se))),hi=max(l0,max(max(nw,ne),max(sw,se)));
      if(hi-lo>max(.03,hi*.09)){vec2 d=vec2(-((nw+ne)-(sw+se)),(nw+sw)-(ne+se));d=clamp(d/(min(abs(d.x),abs(d.y))+max((nw+ne+sw+se)*.03125,.0078)),-8.,8.)*px;vec4 a=.5*(texture2D(pic,uv_-d/6.)+texture2D(pic,uv_+d/6.)),b=a*.5+.25*(texture2D(pic,uv_-d*.5)+texture2D(pic,uv_+d*.5));float l=dot(b.rgb,L);q=l<lo||l>hi?a:b;}
      vec3 c=q.a>.002?q.rgb/q.a:vec3(0.),f=clamp(c,0.,1.);f=mix(f,f*f*(3.-2.*f),.46);float m=dot(f,vec3(.25,.65,.1)),rd=smoothstep(.06,.34,f.r-max(f.g,f.b)),gd=smoothstep(.04,.26,f.g-max(f.r,f.b)),bd=smoothstep(.10,.40,f.b-f.r);f=max(vec3(0.),mix(vec3(m),f,1.20-.38*rd-.44*gd-.16*bd));c=f*mix(vec3(1.02,1.,.985),vec3(1.035,1.005,.965),smoothstep(.1,.7,m))*1.08;vec2 v=uv_-.5;c*=1.-dot(v,v)*.30;gl_FragColor=vec4(min(vec3(1.),c)*q.a,q.a);}`,{transparent:true,blending:THREE.NoBlending});
  let lite=false,liteNow=false,rl=null;
  const v2=new THREE.Vector2;
  // The smoothed picture is copied once per frame. Copying its depth and stencil along costs an Intel laptop 80 ms, so only what is used goes: the depth for the soft corners, and nothing else without them
  function thrift(x){if(x.thrift||!x.blitFramebuffer)return;x.thrift=true;const copy=x.blitFramebuffer;x.blitFramebuffer=function(...a){a[8]&=level>1?~x.STENCIL_BUFFER_BIT:x.COLOR_BUFFER_BIT;return copy.apply(x,a)}}
  function begin(gl){if(clear_&&!T.film.value){clear_=false;document.body.classList.remove('valley')}T.film.value=T.rush.value=0;liteNow=lite;lite=false;if(!level)return;gl.getDrawingBufferSize(v2);const w=v2.x,h=v2.y;if(liteNow){if(!rl||rl.width!==w||rl.height!==h){rl?.dispose();rl=new THREE.WebGLRenderTarget(w,h,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,stencilBuffer:true/* 24 bits of depth, without it only 16 and streets flicker */});rl.texture.encoding=THREE.sRGBEncoding}gl.setRenderTarget(rl);return}if(!rt||w!==W||h!==H){rt?.depthTexture.dispose();rt?.dispose();small.forEach(t=>t.dispose());W=w;H=h;rt=new THREE.WebGLMultisampleRenderTarget(w,h,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,stencilBuffer:true});rt.samples=4;rt.depthTexture=new THREE.DepthTexture(w,h,THREE.UnsignedInt248Type,undefined,undefined,undefined,undefined,undefined,undefined,THREE.DepthStencilFormat);rt.texture.encoding=THREE.sRGBEncoding;const d=(k)=>[max(2,w/k|0),max(2,h/k|0)];small.splice(0,9,target(...d(2)),target(...d(4)),target(...d(4)),target(...d(12)),target(...d(12)))}thrift(gl.getContext());gl.setRenderTarget(rt)}
  function end(gl,cam,k){if(level&&liteNow){T.pic.value=rl.texture;T.px.value.set(1/rl.width,1/rl.height);gl.setRenderTarget(null);gl.render(liteS,flatCam);return}if(!level||!rt)return;const[a,b,c,d,e]=small,go=(s,t)=>{gl.setRenderTarget(t);gl.render(s,flatCam)},auto=gl.shadowMap.needsUpdate;T.pic.value=rt.texture;T.dep.value=rt.depthTexture;T.px.value.set(1/W,1/H);T.k.value=level>1&&cam?k:0;
    if(T.k.value>0){T.pr.value.copy(cam.projectionMatrix);T.pi.value.copy(cam.projectionMatrixInverse);go(aoS,a);T.ao.value=a.texture}
    T.px.value.set(1.5/W,1.5/H);go(brightS,b);T.px.value.set(1/W,1/H);const blur=(s,t,x,y)=>{T.src.value=s.texture;T.dir.value.set(x/t.width,y/t.height);go(blurS,t)};blur(b,c,1,0);blur(c,b,0,1);blur(b,d,1,0);blur(d,e,0,1);T.b1.value=b.texture;T.b2.value=e.texture;gl.setRenderTarget(null);gl.render(endS,flatCam);T.b1.value=T.b2.value=T.src.value=T.ao.value=null}
  // when a computer can't keep up: first the soft corners go, then half of the grass
  const slower=()=>{if(level<2)return false;level=1;for(const m of lawns)m.count=m.count>>1;return true};

  function light(k,dir){const sq=a=>a.map(x=>x*x);U.envS.value.fromArray(sq(k.vHaze)).lerp(ax.fromArray(sq(k.vSky)),.4);U.envG.value.fromArray(sq(k.vGround)).multiplyScalar(.5+.3*k.vSunI);if(dir)U.sunD.value.copy(dir);U.sunK.value.fromArray(k.vSun).multiplyScalar(k.vSunI);T.night.value=k.stars;
    const n=k.stars;CU.lit.value.fromArray(k.vSun).lerp(ax.set(1,1,1),.55).multiplyScalar(1-.66*n);CU.sha.value.fromArray(k.vHaze).multiply(ax.set(.80,.85,.94));CU.glow.value=1-.8*n}
  // only the Kathmandu valley asks for these: a film look, the haze along the horizon, and blur while you drive or fly
  const fmP=new THREE.Matrix4,fmV=new THREE.Matrix4,fmC=V(0,0,0);let fmOn=false;
  let clear_=false;
  function film(k,cam,haze,dust,rush){if(!clear_){clear_=true;document.body.classList.add('valley')}T.film.value=k;CU.dust.value.set(haze.x,haze.y,haze.z,dust);fmV.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);const ok=fmOn&&fmC.distanceTo(cam.position)<4;T.rush.value=ok&&level>1?rush:0;if(rush)T.was.value.copy(fmV).invert().premultiply(fmP);fmP.copy(fmV);fmC.copy(cam.position);fmOn=true}
  return{film,split,forget,lod,strips,crown:n=>{const g=crown(n,1);return g},Plain,rich,weak,U,K,tag,hint:tint,kind,leafy,pine,dress,WATER,grass,SWAY,sky,pano,begin,end,slower,light,set lite(v){lite=v},get lite(){return liteNow},get level(){return level},set level(v){level=v}}})();
