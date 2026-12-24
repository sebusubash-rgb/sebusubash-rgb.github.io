// Animals to find on the climb. Built from simple shapes, about one unit long, facing +z.
// To add one: build it here, place it in valley.js, and give it a line in WILD (pages.js).
const SKINS=new Set(['#a8714b','#8f5c3a','#c08a62','#b57a50','#7d5638','#9a6a45','#6a2f22']);
function makeWild(material){
  const V=(x,y,z)=>new THREE.Vector3(x,y,z),{sin,cos,PI}=Math;
  const ball=new THREE.SphereGeometry(1,LOOK.weak?14:20,LOOK.weak?10:15),cone=new THREE.ConeGeometry(1,1,8),tube=new THREE.CylinderGeometry(1,.8,1,LOOK.weak?12:18),slim=new THREE.CylinderGeometry(1,.55,1,LOOK.weak?12:18);
  const at=(x,y,z,sx,sy=sx,sz=sx,rx=0,ry=0,rz=0)=>new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),V(sx,sy,sz));
  for(const[g,h]of[[ball,'ball'],[cone,'cone'],[tube,'cyl'],[slim,'cyl']])LOOK.hint(g,h);let made=null;
  // every body is many small shapes baked into one: written straight into typed arrays, because phones have to make dozens of them
  const flat=new WeakMap,open=g=>{let q=flat.get(g);if(!q){const n=g.index?g.toNonIndexed():g,a=n.attributes;flat.set(g,q={P:a.position.array,N:a.normal.array,C:a.color?.array,n:a.position.count})}return q},NM=new THREE.Matrix3;
  const mesh=list=>{let n=0;for(const q of list)n+=open(q[0]).n;const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3),X=new Float32Array(n*4),k=new THREE.Color;let o=0,xo=0;
    for(const[g,m,c]of list){xo=LOOK.tag(X,xo,g,m,c,made==='person'?(SKINS.has(c)?'skin':LOOK.K.cloth):made==='fur'?LOOK.K.fur:'kit');const q=open(g),A=q.P,B=q.N,e=m.elements,f=NM.getNormalMatrix(m).elements;if(q.C)C.set(q.C,o);else k.set(c).convertSRGBToLinear();
      for(let i=0,l=q.n*3;i<l;i+=3,o+=3){let x=A[i],y=A[i+1],z=A[i+2];P[o]=e[0]*x+e[4]*y+e[8]*z+e[12];P[o+1]=e[1]*x+e[5]*y+e[9]*z+e[13];P[o+2]=e[2]*x+e[6]*y+e[10]*z+e[14];x=B[i];y=B[i+1];z=B[i+2];const a=f[0]*x+f[3]*y+f[6]*z,b=f[1]*x+f[4]*y+f[7]*z,d=f[2]*x+f[5]*y+f[8]*z,r=1/(Math.sqrt(a*a+b*b+d*d)||1);N[o]=a*r;N[o+1]=b*r;N[o+2]=d*r;if(!q.C){C[o]=k.r;C[o+1]=k.g;C[o+2]=k.b}}}
    const g=new THREE.BufferGeometry;[['position',P],['normal',N],['color',C]].forEach(([n,a])=>g.setAttribute(n,new THREE.BufferAttribute(a,3)));g.setAttribute('tx',new THREE.BufferAttribute(X,4));return new THREE.Mesh(g,material)};
  const joint=(parent,x,y,z,list)=>{const m=mesh(list);m.position.set(x,y,z);parent.add(m);return m};
  const both=f=>[-1,1].flatMap(f);

  function panda(){
    const R='#b8481c',D='#2b1712',W='#fbf1e4',o=new THREE.Group;
    o.add(mesh([[ball,at(0,.36,0,.33,.32,.5),R],[ball,at(0,.24,.05,.28,.2,.42),D],...both(s=>[[ball,at(s*.22,.13,.34,.1,.2,.12),D],[ball,at(s*.24,.13,-.28,.12,.18,.15),D]])]));
    const head=joint(o,0,.62,.48,[[ball,at(0,0,0,.34,.29,.28),R],[ball,at(0,-.09,.22,.13,.1,.12),W],[ball,at(0,-.05,.34,.045,.035,.03),D],
      ...both(s=>[[ball,at(s*.2,-.07,.15,.12,.11,.11),W],[ball,at(s*.13,.13,.22,.065,.04,.04),W],[ball,at(s*.125,.03,.262,.04,.045,.03),'#120a08'],[ball,at(s*.17,-.06,.24,.035,.09,.03,0,0,s*.4),'#8a3212'],[cone,at(s*.27,.27,-.02,.13,.24,.07,0,0,-s*.5),W],[cone,at(s*.265,.255,.03,.08,.16,.05,0,0,-s*.5),D]])]);
    const tail=joint(o,0,.36,-.42,Array.from({length:9},(_,i)=>[ball,at(sin(i*.22)*.12*i/3,-.04*i+.004*i*i,-i*.115,.15-.004*Math.abs(i-4),.15,.1),i===8?D:i%2?'#e3a56c':R]));
    return{o,tick(t){head.rotation.y=sin(t*.5)*.5;head.rotation.z=sin(t*.9)*.12;tail.rotation.y=sin(t*1.3)*.3}}}

  function yak(){
    const K='#33261f',L='#4a382d',H='#e4d9c2',o=new THREE.Group;
    const hair=Array.from({length:34},(_,i)=>{const a=i/34*2*PI;return[cone,at(cos(a)*.5,.78,sin(a)*.86,.15,.62+.12*sin(i*5),.15,PI),i%3?K:L]});
    o.add(mesh([[ball,at(0,1.12,0,.56,.5,.98),K],[ball,at(0,1.42,.42,.42,.36,.46),L],...hair,
      [ball,at(0,1.17,-.12,.6,.53,.42),'#a92f22'],[ball,at(0,1.17,.2,.6,.52,.06),'#e8b53a'],[ball,at(0,1.17,-.44,.555,.49,.05),'#e8b53a'],[ball,at(0,1.17,-.12,.615,.54,.07),'#2f62b5']]));
    const legs=[[-.3,.55],[.3,.55],[-.3,-.55],[.3,-.55]].map(([x,z])=>joint(o,x,.72,z,[[tube,at(0,-.34,0,.13,.68,.13),K],[ball,at(0,-.66,.03,.13,.07,.15),'#17110e']]));
    const horn=s=>Array.from({length:8},(_,i)=>{const a=i/7*2;return[ball,at(s*(.2+.34*sin(a)),.2+.36*(1-cos(a))*.8,.02+.05*i/7,.075-.0075*i),i>5?'#8a7f6c':H]});
    const head=joint(o,0,1.12,1,[[ball,at(0,.02,.02,.27,.3,.32),K],[ball,at(0,-.14,.3,.17,.16,.2),'#b9a994'],[ball,at(0,.28,.05,.2,.13,.18),L],...horn(-1),...horn(1),
      ...both(s=>[[ball,at(s*.2,.05,.22,.035),'#0c0806'],[ball,at(s*.07,-.12,.48,.025),'#1a110d'],[ball,at(s*.33,.08,-.02,.13,.06,.08,0,0,-s*.4),K],[cone,at(s*.3,-.08,-.02,.06,.24,.06,PI),'#c93a2e']]),[ball,at(0,-.38,.02,.09),'#d6a53a'],[ball,at(0,-.28,-.05,.22,.05,.2),'#c93a2e']]);
    const tail=joint(o,0,1.2,-.94,[[tube,at(0,-.2,-.05,.04,.4,.04),K],[ball,at(0,-.52,-.06,.13,.26,.13),L]]);
    return{o,tick(t,go){legs.forEach((l,i)=>l.rotation.x=go*sin(t*3.2+(i%3?PI:0))*.42);head.rotation.x=.14+sin(t*.8)*.1*(2-go);head.rotation.y=sin(t*.37)*.22;tail.rotation.z=sin(t*1.7)*.35}}}

  function leopard(){
    const G='#c9c4b8',W='#f1ede4',D='#3b3734',o=new THREE.Group,spots=[];
    for(let i=0;i<44;i++){const v=1-(i+.5)/44*1.15,a=i*2.4,r=Math.sqrt(1-v*v);spots.push([ball,at(cos(a)*r*.36,.38+v*.31,sin(a)*r*.86,.055,.035,.065),D])}
    o.add(mesh([[ball,at(0,.38,0,.36,.31,.86),G],[ball,at(0,.27,0,.33,.24,.8),W],...spots,...both(s=>[[ball,at(s*.22,.12,.86,.1,.1,.36),G],[ball,at(s*.22,.09,1.16,.12,.08,.13),W],[ball,at(s*.33,.24,-.5,.16,.24,.32),G],[ball,at(s*.38,.08,-.26,.1,.08,.24),W],[ball,at(s*.46,.3,-.5,.03,.05,.06),D],[ball,at(s*.45,.22,-.36,.03,.04,.05),D]])]));
    const head=joint(o,0,.72,.84,[[ball,at(0,0,0,.27,.24,.25),G],[ball,at(0,-.08,.19,.14,.1,.12),W],[ball,at(0,-.03,.3,.04,.03,.03),'#6b4a44'],...both(s=>[[ball,at(s*.2,.2,-.03,.085,.08,.05),G],[ball,at(s*.2,.2,0,.05,.05,.04),D],[ball,at(s*.105,.045,.215,.042,.036,.03),'#b9d3c4'],[ball,at(s*.105,.045,.24,.017,.028,.015),'#0b0b0b'],[ball,at(s*.06,.17,.16,.025,.03,.03),D],[ball,at(s*.15,.14,.14,.025,.025,.03),D]])]);
    const tail=joint(o,.1,.3,-.8,Array.from({length:15},(_,i)=>[ball,at(.5*sin(i*.17)*i/7,-.1-.012*i+(i>9?(i-9)*.05:0),-i*.085,.1,.1,.08),i%3===2||i===14?D:G]));
    return{o,tick(t){head.rotation.y=sin(t*.45)*.55;head.rotation.x=sin(t*.31)*.08;tail.rotation.y=sin(t*1.1)*.28}}}

  // the snow leopard that walks: for people who want to be one. Looks towards +z
  function prowler(){const G='#c9c4b8',W='#f1ede4',D='#3b3734',o=new THREE.Group,spots=[];for(let i=0;i<46;i++){const v=1-(i+.5)/46*1.2,a=i*2.4,r=Math.sqrt(1-v*v);spots.push([ball,at(cos(a)*r*.205,.6+v*.2,sin(a)*r*.52,.035,.022,.042),D])}
    const body=joint(o,0,0,0,[[ball,at(0,.6,0,.2,.2,.52),G],[ball,at(0,.53,0,.18,.16,.48),W],[ball,at(0,.64,.32,.19,.2,.22),G],...spots]);
    const hips=new THREE.Group;o.add(hips);hips.position.y=.52;const legs=[[-.11,.32,0],[.11,.32,.12],[.11,-.34,.5],[-.11,-.34,.62]].map(([x,z,k])=>{const fore=z>0,A=.235,B=.225,hip=joint(hips,x,0,z,[[ball,at(0,.03,0,fore?.075:.088,fore?.11:.14,fore?.1:.135),G],[tube,at(0,-A/2,0,fore?.062:.07,A,fore?.07:.082),G],[ball,at(x>0?.058:-.058,-.03,0,.02,.036,.036),D],[ball,at(x>0?.05:-.05,-.15,.02,.018,.03,.03),D]]),knee=joint(hip,0,-A,0,[[ball,at(0,0,0,.052,.055,.06),G],[tube,at(0,-B/2,0,.05,B,.054),G],[ball,at(x>0?.04:-.04,-.07,0,.016,.026,.026),D]]),foot=joint(knee,0,-B,0,[[ball,at(0,-.015,.035,.062,.043,.095),W]]);return{hip,knee,foot,a:A,b:B,ank:.058,faces:1,bend:fore?-1:1,at:k,side:x,z,g:0}}),q={legs,size:1.36,tall:.52,ph:0,sink:0,hips};
    const head=joint(o,0,.82,.5,[[ball,at(0,0,0,.165,.15,.155),G],[ball,at(0,-.05,.12,.09,.065,.08),W],[ball,at(0,-.02,.19,.026,.02,.02),'#6b4a44'],...both(s=>[[ball,at(s*.12,.12,-.02,.05,.05,.03),G],[ball,at(s*.065,.03,.135,.026,.022,.018),'#b9d3c4'],[ball,at(s*.065,.03,.151,.011,.018,.01),'#0b0b0b'],[ball,at(s*.04,.11,.1,.016,.018,.018),D],[ball,at(s*.09,.09,.08,.016,.016,.018),D]])]);
    const tail=joint(o,0,.66,-.5,Array.from({length:13},(_,i)=>[ball,at(0,-.022*i+.0052*i*i*(i>4?1:.3),-i*.06,.06,.06,.055),i%3===2||i===12?D:G]));
    return{o,head,step(t,go,up,m={}){const g=m.ground,{w}=stride(q,t,go,{...m,ground:null}),c=Math.max(-.6,Math.min(.6,m.climb||0));body.position.y=hips.position.y-.52;head.position.y=.82+body.position.y;tail.position.y=.66+body.position.y;o.rotateX(-Math.atan(c)*.8);body.rotation.x=sin(w+.6)*.07*go;head.rotation.y=(1-go)*sin(t*.6)*.5;head.rotation.x=.06+sin(t*.4)*.05;tail.rotation.y=sin(t*(1.5+go*2))*.35;tail.rotation.x=.1*go}}}
  function yeti(walk){
    const W='#eef3f8',S='#cfdbe8',F='#7f93a8',o=new THREE.Group,fur=[];
    for(let i=0;i<60;i++){const v=.75-(i+.5)/60*1.5,a=i*2.4,r=Math.sqrt(1-v*v);fur.push([cone,at(cos(a)*r*.56,1.2+v*.74,sin(a)*r*.46,.15,.42,.13,PI-.25*sin(a),0,-.25*cos(a)),i%3?W:S])}
    o.add(mesh([[ball,at(0,1.2,0,.6,.78,.5),W],...fur,...(walk?[]:both(s=>[[ball,at(s*.28,.36,0,.24,.42,.26),W],[ball,at(s*.3,.08,.14,.23,.1,.34),F]]))]));const hips=new THREE.Group;o.add(hips);hips.position.y=.72;const legs=walk?both(s=>{const A=.34,B=.27,hip=joint(hips,s*.27,0,0,[[ball,at(0,-.1,0,.24,.3,.26),W],[cone,at(s*.1,-.26,-.04,.13,.3,.14,PI),S]]),knee=joint(hip,0,-A,0,[[ball,at(0,-.02,0,.18,.17,.19),W],[ball,at(0,-.13,0,.165,.18,.175),W],[cone,at(s*.04,-.2,-.06,.12,.22,.12,PI),S]]),foot=joint(knee,0,-B,0,[[ball,at(0,-.03,.09,.2,.09,.29),F],[ball,at(0,.02,-.02,.15,.1,.15),W]]);return[{hip,knee,foot,a:A,b:B,ank:.11,faces:1,bend:1,at:s<0?0:.5,side:s*.27,g:0}]}):[],q={legs,size:1.9,tall:.72,ph:0,sink:0,hips};
    const head=joint(o,0,2.05,.08,[[ball,at(0,0,0,.42,.44,.38),W],[ball,at(0,-.05,.2,.29,.27,.22),F],[ball,at(0,-.2,.36,.16,.07,.08),'#5f7288'],...both(s=>[[ball,at(s*.12,.03,.4,.062),'#fff7c9'],[ball,at(s*.12,.03,.455,.028),'#10202e'],[ball,at(s*.07,-.17,.435,.022,.045,.02),'#ffffff']]),...Array.from({length:7},(_,i)=>[cone,at((i-3)*.1,.42-Math.abs(i-3)*.035,0,.09,.3,.09,0,0,-(i-3)*.2),i%2?S:W])]);
    const arm=s=>joint(o,s*.55,1.62,0,[[ball,at(s*.07,-.2,0,.19,.32,.2),W],[cone,at(s*.12,-.36,-.04,.17,.34,.17,PI),S]]),fore=(j,s)=>joint(j,s*.1,-.44,0,[[ball,at(0,-.2,0,.17,.3,.175),W],[cone,at(s*.02,-.3,.04,.18,.36,.17,PI),S],[ball,at(s*.02,-.53,.06,.16,.18,.13),F]]),L=arm(-1),R=arm(1),l=fore(L,-1),r=fore(R,1);l.rotation.x=r.rotation.x=-.25;
    return{o,step(t,go,up,m={}){const{run,w}=stride(q,t,go,m),c=Math.cos(w)*go;L.rotation.set(c*.6+go*.1,0,-.16);R.rotation.set(-c*.6+go*.1,0,.16);l.rotation.x=-.25-go*(.35+run*.5)+c*.2;r.rotation.x=-.25-go*(.35+run*.5)-c*.2;const dy=hips.position.y-.72;o.position.y+=dy;hips.position.y-=dy;for(const g of legs)g.dy=0;head.rotation.z=c*.06;head.rotation.y=(1-go)*sin(t*.7)*.35},tick(t){L.rotation.z=-.12+sin(t*.8)*.05;R.rotation.z=2.55+sin(t*4.4)*.3;head.rotation.z=sin(t*1.1)*.14;o.scale.y=o.scale.x*(1+sin(t*1.6)*.012)}}}
  // a person in a warm jacket and a Dhaka topi, about one unit tall, facing -z. sit: knees up, for the campfire
  const dress=(sit,K='#efe6d3',D='#2b2f38')=>{const box=new THREE.BoxGeometry(1,1,1);return[
    ...(sit?[[box,at(0,.385,-.1,.26,.09,.26),K]]:[[tube,at(0,.32,0,.165,.24,.135,PI),K]]),[tube,at(0,.445,0,.148,.055,.118),'#f7f1e3'],
    [ball,at(0,.57,.012,.152,.19,.104),D],...both(s=>[[ball,at(s*.088,.575,-.03,.068,.165,.092,0,s*.1),D]]),
    [box,at(.012,.6,-.108,.018,.25,.012,0,0,.5),'#cbbd9f'],...[[-.045,.665,-.098],[.05,.655,-.1],[-.04,.5,-.114],[.06,.49,-.114]].flatMap(([x,y,z])=>[[ball,at(x,y,z,.011,.01,.008),'#8f2a20'],[box,at(x-.008,y-.026,z-.002,.008,.05,.006,0,0,-.25),'#8f2a20'],[box,at(x+.01,y-.024,z-.002,.008,.046,.006,0,0,.3),'#8f2a20']]),[ball,at(0,.735,-.01,.085,.035,.075),K]]};
  // Dhaka topi: a brimless cap of woven cloth, round at the base, 3 to 4 inches high, higher on one side, with a dent pressed into the top
  const topis={},topi=ground=>topis[ground]??=(()=>{const U=64,R=17,S=12,P=[],C=[],K=c=>new THREE.Color(c).convertSRGBToLinear(),dark=ground==='#1d1b20',g0=K(ground),red=K(dark?'#d8a63a':'#a81f24'),ink=K(dark?'#c93a2e':'#1c1a22'),sun=K('#dd8a1c'),leaf=K(dark?'#f1e6cf':'#2f6b4a');
    const rim=a=>.096+.036*Math.max(0,cos(a-2.6))-.01*Math.max(0,cos(a+.5)); // the high side is at the front, a bit to the right
    const pt=(i,j)=>{const a=i/U*2*PI,sx=sin(a),cz=cos(a);if(j<=S){const v=j/S,r=1+.035*sin(v*PI)-.1*v*v;return[sx*.104*r,v*rim(a),cz*.117*r]}
      const q=1-(j-S)/(R-S),r=.9*q,x=sx*.104*r,z=cz*.117*r,crease=Math.exp(-((x+.012)*(x+.012))/.0007);return[x,rim(a)*q+.106*(1-q)-(1-q*q)*.004-crease*.03*(1-Math.pow(q,3)),z]};
    const dye=(i,j)=>{if(j===0)return ink;if(j===1)return red;if(j===2)return i%2?sun:g0;if(j>=S)return j===S?red:(j+(i>>2))%4?g0:red;const d=Math.abs((i%8)-3.5)-.5,r=Math.abs(j-7),s=d+r;if(s<1)return sun;if(s<2)return ink;if(s<3.5)return red;return s>6?leaf:s>5?ink:s>4?g0:g0};
    for(let j=0;j<R;j++)for(let i=0;i<U;i++){const a=pt(i,j),b=pt(i+1,j),c=pt(i+1,j+1),d=pt(i,j+1),k=dye(i,j);for(const v of[a,b,c,a,c,d]){P.push(...v);C.push(k.r,k.g,k.b)}}
    const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();const n=g.attributes.normal;for(let k=0;k<P.length/3;k++){const cell=k/6|0,j=cell/U|0;if(j<S){const L=Math.hypot(P[k*3],P[k*3+2]*.8);n.setXYZ(k,P[k*3]/L,.12,P[k*3+2]*.8/L)}}g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.toNonIndexed=()=>g.clone();return g})();
  // ---- walking: every leg has a hip, a knee and an ankle. The ankle is told where to go and the joints follow, so a foot that is down stays where it is.
  // faces: -1 looks towards -z, 1 towards +z. bend: which way the knee points
  const bends=(m,list)=>list.map(([g,k,c])=>[g,m.clone().multiply(k),c]),turn=(x,y,z,rx=0,rz=0)=>at(x,y,z,1,1,1,rx,0,rz);
  const reach=(L,f,h,pitch)=>{const{a,b,faces:d,bend:k}=L,l=Math.min(a+b-.0006,Math.max(Math.hypot(f,h),Math.abs(a-b)+.02)),ac=x=>Math.acos(Math.min(1,Math.max(-1,x))),hip=Math.atan2(f,h)+k*ac((a*a+l*l-b*b)/(2*a*l)),knee=-k*(PI-ac((a*a+b*b-l*l)/(2*a*b)));L.hip.rotation.x=-d*hip;L.knee.rotation.x=-d*knee;L.foot.rotation.x=d*pitch+d*(hip+knee)};
  // q: {legs,size,tall,ph,sink}. o: v speed, dt, ground(f,side) height of the floor under a foot, air in a jump, down called when a foot lands
  function stride(q,t,go,o={}){
    const S=q.size,v=(o.v??2.1*S)/S,d=.24+.6*Math.exp(-v*.72),A=Math.min(.225,.13+.03*v)*S*Math.min(1,go*1.4),was=q.ph;q.ph=o.dt===undefined?t*1.43:q.ph+v*d/(2*(.13+.03*Math.min(v,3.1)))*o.dt*(go>.03?1:0);
    const dt=o.dt??.016,run=Math.min(1,Math.max(0,(v-.9)/2)),lift=(.045+.085*run)*S*go;let low=0,high=0;const feet=[];
    for(const L of q.legs){const u=((q.ph+L.at)%1+1)%1,uw=((was+L.at)%1+1)%1;let f,h=0,pitch=0;
      if(u<d){const k=u/d;f=A-2*A*k;pitch=k>.6?(k-.6)/.4*.6:k<.2?-.22*(1-k/.2):0}else{const k=(u-d)/(1-d),e=k*k*(3-2*k);f=-A+2*A*e+sin(k*PI)*.02*S;h=sin(Math.pow(k,.8)*PI)*lift;pitch=k<.45?.6+run*.5*sin(k/.45*PI):.6*(1-(k-.45)/.4)*(k<.85)-.22*Math.max(0,(k-.7)/.3)}
      pitch*=go;if(o.air){const e=L.at?.1:-.07;f=e*S;h=(L.at?.13:.05)*S;pitch=.35}
      const down=u<d&&!o.air,G=o.ground?Math.max(-.3*S,Math.min(.34*S,down||o.air?o.ground(f,L.side):Math.max(o.ground(f,L.side),o.ground(f+.11*S,L.side)))):0;
      L.g=o.air?0:down&&u<uw?G:L.g+(G-L.g)*Math.min(1,dt*(down?30:16));if(down&&u<uw&&go>.3)o.down?.(L);if(down){low=Math.min(low,L.g);high=Math.max(high,L.g)}feet.push([L,f,h+L.g+Math.max(0,pitch)*.055*S,pitch])}
    const want=low*.55;q.sink+=(want-q.sink)*Math.min(1,dt*12);const drop=(.004+go*(.012+.012*run))*S-q.sink,bob=(o.air?0:Math.abs(sin((q.ph*2+.15)*PI))*(.014+.018*run)*S*go),y=q.tall-drop+bob;
    q.hips.position.y=y;for(const[L,f,h,pitch]of feet)reach(L,f,y-L.ank-h+(L.dy||0),pitch);return{run,climb:high-low,w:q.ph*2*PI}}

  const limb=(a,b,r,c)=>{const p=V(...a),q=V(...b),d=q.clone().sub(p);return[tube,new THREE.Matrix4().compose(p.add(q).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize()),V(r,d.length(),r)),c]};
  // a guitar across the knees, the neck to the player's left
  const GUITAR=(()=>{const w=new THREE.Matrix4().compose(V(.07,.475,-.185),new THREE.Quaternion().setFromEuler(new THREE.Euler(-.12,0,-.26)),V(1,1,1)),L=[[tube,at(.055,0,0,.125,.075,.125,PI/2),'#b9702c'],[tube,at(-.075,0,0,.095,.075,.095,PI/2),'#b9702c'],[tube,at(.055,0,-.004,.117,.075,.117,PI/2),'#e0a052'],[tube,at(-.075,0,-.004,.088,.075,.088,PI/2),'#e0a052'],[tube,at(-.045,0,-.008,.036,.072,.036,PI/2),'#22150e'],[new THREE.BoxGeometry(1,1,1),at(.09,0,-.045,.016,.075,.012),'#3a2416'],[new THREE.BoxGeometry(1,1,1),at(-.3,0,-.036,.34,.032,.022),'#4a2c1a'],[new THREE.BoxGeometry(1,1,1),at(-.5,0,-.033,.085,.05,.018),'#2c1a10'],...[-1.5,-.5,.5,1.5].map(i=>[new THREE.BoxGeometry(1,1,1),at(-.19,i*.0075,-.05,.56,.0016,.0016),'#f4f1ea']),...[-1,1].flatMap(s=>[0,1,2].map(i=>[ball,at(-.475-i*.022,s*.032,-.033,.007),'#d9d4cc']))];return L.map(([g,m,c])=>[g,w.clone().multiply(m),c])})();
  let nth=0;
  // walk: real joints everywhere, for the ones that go somewhere. Everybody else stands or sits in a pose, which draws faster
  // what people wear in the hills: men a daura suruwal with a waistcoat and a topi, women a cholo, a long skirt, a patuka round the waist,
  // a necklace of green beads and a plait with a red ribbon. Monks (coat and legs in one colour), hikers with a pack and plain:true stay as they are
  const KURTA=['#efe6d3','#ddd3bf','#cdd6dc','#e7d5b2','#c4b69e','#f4f0e6'],VESTS=['#2b2f38','#5b2b26','#24405c','#3b4a33','#4b3a2b','#33304a'],SKIRTS=['#8f1f2c','#23594f','#5a2a63','#24417a','#a3402a','#6d1f45'];let folks=0;
  const wear=o=>{if(o.plain||o.daura||o.skirt||o.pack||o.ride||o.sit==='floor'||(o.coat&&o.coat===o.legs))return o;const n=folks++;return o.hair&&!o.load?{...o,skirt:SKIRTS[n%6],legs:SKIRTS[n%6],plait:true}:{...o,daura:true,coat:KURTA[n*5%6],legs:KURTA[n*5%6],vest:VESTS[n%6]}};
  const person=(o={})=>body_(wear(o));
  function body_({vest,plait=false,apron=false,guitar=false,coat='#c43a24',legs='#38434f',skin='#a8714b',hat='#ead9b8',pack=false,sit=false,cup=false,wave=false,hair=false,daura=false,skirt=null,ride=false,walk=false,load=null}={}){const o=new THREE.Group,box=new THREE.BoxGeometry(1,1,1),HIP=.38,TH=.17,SH=.16,UP=.138;
    const trunk=[[ball,at(0,.56,0,.145,.2,.105),coat],[tube,at(0,.42,0,.13,.12,.1),coat],[ball,at(0,.72,0,daura?.125:.11,daura?.035:.05,.085),coat],...(daura?dress(sit,coat,vest):[]),...(plait?[[ball,at(0,.722,-.02,.094,.022,.078),'#2f8a4a'],[ball,at(0,.7,-.092,.016,.02,.01),'#e8b53a'],[box,at(-.01,.6,-.104,.05,.3,.014,.06,0,.62),'#e8b53a']]:[]),...(apron?['#c93a2e','#e8b53a','#2f62b5','#2f8a4a','#f1e6cf','#8a3fa0','#c93a2e'].map((c,i)=>[box,at(0,.43-i*.046,-.142-i*.0035,.2,.044,.014,-.07),c]):[]),...(guitar?GUITAR:[]),...(skirt?[...(sit?[[ball,at(0,.375,-.1,.185,.105,.2),skirt],[tube,at(0,.17,-.25,.15,.36,.085,.12+PI),skirt]]:[[tube,at(0,.265,0,.185,.43,.165,PI),skirt]]),[tube,at(0,.47,0,.15,.05,.12),'#e8b53a']]:[]),...(sit?[]:[[ball,at(0,.385,0,.122,.07,.092),legs]]),...(pack?[[box,at(0,.6,.145,.23,.3,.13),'#23676a'],[box,at(0,.5,.22,.17,.14,.05),'#1b5053'],[tube,at(0,.79,.15,.055,.27,.055,0,0,PI/2),'#e2b340'],[box,at(-.085,.6,-.02,.03,.3,.2),'#1b5053'],[box,at(.085,.6,-.02,.03,.3,.2),'#1b5053']]:[]),...(load||[])];
    const boot=daura?'#4a2f1b':'#5a3b22',K=daura?.07:.064,F=daura?.042:.05;
    const thigh=s=>[[ball,at(0,-.008,0,K+.004,.07,K+.006),legs],[tube,at(0,-TH/2,0,K,TH,K+.004),legs]],shin=[[ball,at(0,0,0,K*.82,K*.84,K*.86),legs],[daura?slim:tube,at(0,-SH/2+.008,0,K*.81,SH-.012,K*.85),legs],...(daura?[]:[[tube,at(0,-SH+.024,0,K*.78,.03,K*.82),legs]])],foot=[[ball,at(0,-.004,.002,F*.86,.038,F*.95),boot],[ball,at(0,-.018,-.03,F*.98,.03,.086),boot],[box,at(0,-.042,-.026,F*1.72,.014,.15),'#2a1c12']];
    // daura suruwal: a long crossed tunic with ties, a cloth round the waist and a dark waistcoat
    const seated=s=>bends(turn(s*.065,HIP,0),sit==='floor'?[[tube,at(s*.1,-.03,-.1,.062,.27,.062,PI/2,0,s*.75),legs],[tube,at(s*.02,-.05,-.21,.052,.3,.052,0,s*.25,PI/2),legs],[ball,at(-s*.12,-.05,-.22,.07,.04,.05),'#8f5c3a']]:[[tube,at(s*.02,.02,-.13,.06+(daura?.012:0),.28,.06+(daura?.012:0),PI/2-.25),legs],[ball,at(s*.03,.035,-.265,.056,.05,.056),legs],[daura?slim:tube,at(s*.03,-.1,-.27,.052+(daura?.008:0),.28,.052+(daura?.008:0)),legs],[ball,at(s*.03,-.24,-.3,.055,.045,.09),'#4a2f1b']]);
    const upper=s=>[[ball,at(0,-.012,0,.052,.05,.055),coat],[tube,at(s*.004,-.075,0,.047,.14,.05),coat]],lower=s=>[[ball,at(0,0,0,.041,.041,.043),coat],[tube,at(0,-.058,0,.041,.12,.043),coat],[ball,at(0,-.142,-.003,.027,.042,.034),skin],[ball,at(-s*.018,-.13,-.026,.011,.024,.013,.35),skin]];
    const seatArm=s=>ride?[[ball,at(0,0,0,.054,.056,.056),coat],[tube,at(s*.008,-.05,-.135,.036,.29,.04,-PI/2+.36),coat],[ball,at(s*.012,-.1,-.285,.038),skin]]:[[ball,at(0,-.012,0,.052,.05,.055),coat],[tube,at(0,-.09,-.02,.044,.22,.046,.2),coat],[tube,at(-s*.04,-.2,-.12,.04,.22,.04,1.35,0,s*.3),coat],[ball,at(-s*.07,-.21,-.23,.036),skin],...(cup&&s>0?[[tube,at(-.09,-.17,-.27,.034,.08,.034),'#c98f5e'],[tube,at(-.09,-.125,-.27,.036,.014,.036),'#f3dcc0']]:[])];
    const face=[[tube,at(0,-.03,0,.042,.07,.044),skin],[ball,at(0,.085,0,.09,.112,.097),skin],[ball,at(0,.1,.024,.097,.1,.09),'#17120f'],[ball,at(0,.068,-.097,.012,.018,.016),skin],[box,at(0,.033,-.0905,.03,.005,.008),'#6a2f22'],...both(s=>[[ball,at(s*.034,.093,-.0885,.0145,.0105,.007),'#f7f2ea'],[ball,at(s*.033,.092,-.0955,.0085,.0095,.005),'#1a0f0a'],[box,at(s*.035,.114,-.091,.028,.006,.012,0,0,s*-.04),'#17120f'],[ball,at(s*.092,.075,.004,.014,.026,.018),skin],[box,at(s*.02,.0365,-.088,.015,.005,.008,0,0,s*.55),'#6a2f22']]),
      ...(plait?[...[0,1,2,3,4].map(i=>[ball,at(0,.02-i*.062,.112+(i<2?i*.012:.012),.033-i*.003,.042,.03),'#17120f']),[ball,at(0,-.29,.122,.03,.032,.028),'#c93a2e'],[ball,at(0,.142,-.092,.009,.009,.005),'#c8202f']]:[]),
      ...(hair?[[ball,at(0,.15,.012,.108,.085,.108),'#17120f'],[ball,at(0,.17,-.05,.09,.05,.06),'#17120f']]:[[topi(hat),at(.004,.128,.006,1,1,1,.05,0,.09),hat]])];
    if(!walk){const n=nth++,easy=n%2?1:-1; // standing: the weight on one leg, elbows a little bent, now and then a hand on the hip
      const stand=s=>{const free=s===easy,x=free?.13:.0,k=free?-.26:-.02,z=s*(free?.07:.015),m=turn(s*.062,HIP,0,x,z),kn=m.clone().multiply(turn(0,-TH,0,k)),ft=kn.clone().multiply(turn(0,-SH,0,-x-k,-z));return[...bends(m,thigh(s)),...bends(kn,shin),...bends(ft,foot)]};
      o.add(mesh([...trunk,...both(sit?seated:stand)]));
      // the guitar player: the left hand holds the neck, the right one strums
      const arm=s=>{if(guitar){o.add(mesh([[ball,at(s*.148,.69,0,.054,.055,.056),coat],limb([s*.148,.69,0],s<0?[-.25,.53,-.07]:[.215,.545,-.05],.045,coat),...(s<0?[limb([-.25,.53,-.07],[-.262,.575,-.2],.038,coat),[ball,at(-.258,.582,-.215,.032,.036,.036),skin]]:[])]));const j=joint(o,.215,.545,-.05,s<0?[]:[limb([0,0,0],[-.135,-.045,-.155],.037,coat),[ball,at(-.145,-.05,-.17,.032,.03,.036),skin]]);j.rotation.order='XYZ';return j}if(sit&&!(wave&&s<0))return joint(o,s*.148,.7,0,seatArm(s));const hip=!sit&&!wave&&!skirt&&n%5===2&&s===easy,j=joint(o,s*.148,.7,0,[...upper(s),...bends(at(0,-UP,0,1,1,1,hip?.1:.32,0,hip?-s*1.75:0),lower(s))]);j.rotation.set(hip?-.35:.02,0,s*(hip?.72:.07));return j};
      const a=[arm(-1),arm(1)],head=joint(o,0,.78,0,face);return{o,a,head,step(){}}}
    const hips=new THREE.Group,body=joint(hips,0,0,0,bends(turn(0,-HIP,0),trunk));o.add(hips);hips.position.y=HIP;
    const legsJ=both(s=>{const hip=joint(hips,s*.062,0,0,thigh(s)),knee=joint(hip,0,-TH,0,shin),ft=joint(knee,0,-SH,0,foot);return[{hip,knee,foot:ft,a:TH,b:SH,ank:.05,faces:-1,bend:1,at:s<0?0:.5,side:s*.062,g:0}]});
    const a=[],e=[];for(const s of[-1,1]){const j=joint(body,s*.148,.7-HIP,0,upper(s));a.push(j);e.push(joint(j,0,-UP,0,lower(s)))}
    const head=joint(body,0,.78-HIP,0,face),q={legs:legsJ,size:1,tall:HIP,ph:0,sink:0,hips};let lean=0;
    const me={o,a,e,head,body,q,step(t,go,up,m={}){const{run,w}=stride(q,t,go,m),c=Math.cos(w),s=sin(w),up_=m.climb||0,dt=m.dt??.016;lean+=((-(.03+.13*run)-Math.max(-.12,Math.min(.17,up_*.2)))*go-lean)*Math.min(1,dt*8);const idle=1-go;
      body.rotation.set(lean,c*.13*go*(load?.35:1),sin(w)*.025*go);body.position.x=sin(t*.7)*.006*idle;hips.rotation.y=-c*.07*go;head.rotation.set(-lean*.7+sin(t*.9)*.03*idle,-c*.08*go+idle*sin(t*.6)*.25,0);
      if(m.hands){m.hands(me);return}const swing=(.42+.3*run)*go,flex=.16+go*(.18+run*1.05);
      if(m.air){a[0].rotation.set(.5,0,-.75);a[1].rotation.set(-.3,0,.75);e[0].rotation.x=.7;e[1].rotation.x=.7;return}
      a[0].rotation.set(-c*swing+idle*.03,0,-.07-.05*run*go);a[1].rotation.set(c*swing+idle*.03,0,.07+.05*run*go);e[0].rotation.set(flex-c*.22*go,0,.12*run*go);e[1].rotation.set(flex+c*.22*go,0,-.12*run*go)}};return me}

  // the danphe, Nepal's national bird
  function danphe(){const o=new THREE.Group,B='#1f3f9e',P='#4a2f8f',GN='#1f8f6a',CU='#c06a2c',RS='#b5622a';
    o.add(mesh([[ball,at(0,.02,0,.15,.15,.27),P],[ball,at(0,.07,.02,.14,.12,.22),B],[ball,at(0,-.05,.04,.13,.12,.22),'#17151f'],[ball,at(0,.09,-.17,.09,.06,.1),'#f4f1ea'],[ball,at(0,.1,.2,.105,.1,.13),CU],[ball,at(0,.17,.27,.08,.1,.08),GN],...both(s=>[[tube,at(s*.05,-.18,.02,.012,.14,.012),'#8a7a5a']]),...Array.from({length:5},(_,i)=>[ball,at((i-2)*.045,.03,-.36,.035,.014,.17,0,(i-2)*-.16),i%2?RS:'#cf7a38'])]));
    const head=joint(o,0,.27,.31,[[ball,at(0,.03,.02,.07,.07,.08),GN],[ball,at(0,.0,.02,.06,.05,.06),'#2fb58a'],[cone,at(0,.01,.12,.022,.08,.022,PI/2+.2),'#3a352c'],...both(s=>[[ball,at(s*.055,.045,.045,.03,.026,.025),'#2f7fd6'],[ball,at(s*.07,.05,.055,.012),'#0a0a0a']]),...Array.from({length:5},(_,i)=>[tube,at((i-2)*.012,.14,-.02-(i%2)*.015,.004,.12,.004,-.5+i*.07),GN]),...Array.from({length:5},(_,i)=>[ball,at((i-2)*.02,.2+(i%2)*.012,-.055-i*.006,.013,.022,.008),'#3fd0a0'])]);
    const wing=s=>joint(o,s*.11,.09,.04,[[ball,at(s*.17,0,0,.2,.022,.14),B],[ball,at(s*.15,.012,.05,.16,.02,.07),GN],...Array.from({length:6},(_,i)=>[ball,at(s*(.3+i*.045),-.004,-.06-.02*i+.02*(i>3),.11,.011,.045,0,s*(.5-.1*i)),i%2?P:'#22306f'])]),L=wing(-1),R=wing(1);
    return{o,head,step(t,go,up=0){const f=go>.02?sin(t*13)*(.55+up*.35)*Math.min(1,go*2):0,fold=1-Math.min(1,go*3);L.rotation.set(0,-fold*1.25,-f-.1*(1-fold)+fold*.25);R.rotation.set(0,fold*1.25,f+.1*(1-fold)-fold*.25);const k=1-fold*.35;L.scale.setScalar(k);R.scale.setScalar(k);head.rotation.x=sin(t*2.3)*.12*fold;head.rotation.y=sin(t*.9)*.6*fold}}}
  const as=(m,f)=>(...a)=>{const k=made;made=m;try{return f(...a)}finally{made=k}};
  return{person:as('person',person),prowler:as('fur',prowler),danphe:as('fur',danphe),panda:as('fur',panda),yak:as('fur',yak),leopard:as('fur',leopard),yeti:as('fur',yeti),kit:{furry:f=>{const k=made;made='fur';try{return f()}finally{made=k}},mesh,joint,ball,cone,tube,slim,at,both}};
}
