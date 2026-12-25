// © 2026 Subash Hamal. All rights reserved, see LICENSE.txt
// Wild animals along the river: danphe, otters, langurs, a musk deer and a black bear. Built from simple shapes, facing +z.
// To move one, change its place in the list at the bottom: o is how far from the middle of the river, p how far up the valley.
function makeBeasts(kin){
  const{mesh,joint,ball,cone,tube,slim,at,both,furry}=kin.kit,{sin,cos,PI,max,min,abs}=Math,range=n=>Array.from({length:n},(_,i)=>i),nod=(t,a,b,k)=>{const q=((t+k)%(a+b));return q<a?0:sin((q-a)/b*PI)}; // still for a seconds, then a movement of b seconds

  function danphe(hen){const C=hen?{b:'#6b4a33',n:'#8a6444',h:'#7d5a40',w:'#59402e',t:'#7a5238',r:'#c9b79c'}:{b:'#263f9c',n:'#c4692a',h:'#178a68',w:'#3a2f8a',t:'#b8602a',r:'#f1eee6'},o=new THREE.Group;
    o.add(mesh([[ball,at(0,.27,-.02,.125,.125,.2),C.b],[ball,at(0,.23,.03,.115,.11,.17),hen?'#7a5a42':'#15141d'],[ball,at(0,.33,-.13,.08,.05,.09),C.r],...both(s=>[[ball,at(s*.1,.29,-.04,.045,.085,.17),C.w],[ball,at(s*.105,.31,.02,.035,.05,.09),hen?C.n:'#1f8f86'],[tube,at(s*.05,.09,.02,.011,.16,.011),'#8a7a5a'],[ball,at(s*.05,.012,.045,.025,.01,.045),'#8a7a5a']]),...range(7).map(i=>[ball,at((i-3)*.03,.25+abs(i-3)*-.004,-.29,.026,.01,.13,-.12,(i-3)*-.13),i%2?C.t:C.w])]));
    const head=joint(o,0,.34,.12,[[ball,at(0,.05,.02,.07,.09,.07),C.n],[ball,at(0,.13,.045,.055,.06,.055),C.h],[ball,at(0,.165,.07,.045,.042,.05),C.h],[cone,at(0,.158,.13,.014,.055,.014,PI/2+.25),'#4a4238'],...both(s=>[[ball,at(s*.03,.17,.093,.02,.016,.016),hen?'#8fb4c8':'#2f8fe0'],[ball,at(s*.038,.174,.102,.007),'#0a0a0a']]),...(hen?[[cone,at(0,.21,.03,.02,.05,.02,-.6),C.h]]:range(6).flatMap(i=>{const a=(i-2.5)*.17;return[[tube,at(a*.12,.235,.035-(i%2)*.012,.0035,.085,.0035,-.35,0,-a),'#2fae86'],[ball,at(a*.12+sin(a)*.05,.285,.02-(i%2)*.012,.011,.015,.006),'#45d6b0']]}))]);
    return{o,tick(t,k=0){const p=nod(t,4,2.4,k*3);head.rotation.x=p*(1.25+sin(t*11)*.18);head.position.y=.34-p*.05;head.rotation.y=(1-p)*sin(t*.8+k)*.7}}}

  function otter(k=0){const D='#5b3f2c',L='#d9c4a4',o=new THREE.Group;
    o.add(mesh([...range(6).map(i=>[ball,at(0,.13+.018*sin(i*.7),-.26+i*.1,.1-.004*abs(i-3),.095,.095),D]),[ball,at(0,.1,.16,.08,.07,.12),L],...range(9).map(i=>[ball,at(sin(i*.35+k)*.05,.1-i*.006,-.34-i*.05,.055-i*.005,.045-i*.004,.05),D]),...both(s=>[[ball,at(s*.09,.05,.2,.035,.045,.055),D],[ball,at(s*.1,.02,.25,.04,.015,.045),'#3d2a1d'],[ball,at(s*.1,.05,-.2,.045,.05,.07),D],[ball,at(s*.12,.02,-.15,.045,.015,.06),'#3d2a1d']])]));
    const head=joint(o,0,.2,.28,[[ball,at(0,-.02,-.02,.075,.1,.09),D],[ball,at(0,.06,.03,.085,.07,.085),D],[ball,at(0,.035,.1,.055,.042,.045),L],[ball,at(0,.055,.14,.02,.016,.014),'#1a110d'],...both(s=>[[ball,at(s*.038,.085,.1,.012),'#0b0807'],[ball,at(s*.068,.1,.0,.02,.018,.014),D],...range(3).map(i=>[box_,at(s*.075,.03+i*.006,.11,.05,.002,.002,0,s*(-.2+i*.2)),'#efe6d3'])])]);
    return{o,tick(t){const u=nod(t,3,3,k*2.2);head.position.y=.2+u*.05;head.rotation.x=-u*.35;head.rotation.y=sin(t*.7+k)*.6}}}

  // a grey langur, sitting: silver fur, black face with a pale ruff, and a tail longer than the body
  function langur(k=0,s_=1){const G='#b8b2a4',P='#e6dfcc',B='#1c1a1b',o=new THREE.Group;
    o.add(mesh([[ball,at(0,.3,0,.15,.25,.14,.12),G],[ball,at(0,.29,.07,.105,.19,.085),P],[ball,at(0,.47,.02,.12,.09,.1),G],...both(s=>[[ball,at(s*.12,.16,.08,.07,.085,.16,-.35,s*.25),G],[tube,at(s*.15,.12,.2,.03,.22,.035,.15),G],[ball,at(s*.15,.02,.24,.035,.02,.07),B],[tube,at(s*.15,.38,.07,.034,.2,.036,-.45,0,s*.12),G],[tube,at(s*.155,.25,.15,.028,.16,.03,-.5),G],[ball,at(s*.15,.175,.2,.028,.035,.03),B]])]));
    const tail=joint(o,0,.1,-.13,range(15).map(i=>[ball,at(sin(i*.2+k)*.04*i/6,-.03-.0*i+.05*sin(i*.26),-i*.055,.03-.0007*i,.028,.04),i>12?P:G]));
    const head=joint(o,0,.57,.04,[[ball,at(0,.04,0,.095,.1,.09),G],...range(11).map(i=>{const a=i/11*2*PI;return[ball,at(cos(a)*.085,.045+sin(a)*.085,.035,.036,.036,.03),P]}),[ball,at(0,.04,.06,.062,.07,.045),B],[ball,at(0,.012,.095,.04,.03,.028),B],...both(s=>[[ball,at(s*.024,.062,.1,.012,.01,.008),'#c98a3a'],[ball,at(s*.024,.062,.107,.005),'#050505'],[ball,at(s*.095,.055,.0,.022,.028,.012),B]]),[ball,at(0,.125,.05,.05,.022,.03),P]]);
    o.scale.setScalar(s_);return{o,tick(t){head.rotation.y=sin(t*.55+k*2.1)*.75;head.rotation.x=nod(t,5,2,k*2.7)*.4;tail.rotation.y=sin(t*.9+k)*.22}}}

  // a male Himalayan musk deer: no antlers, big ears, and two long teeth
  function musk(){const F='#7c614a',D='#57412f',P='#d8c8ae',o=new THREE.Group;
    o.add(mesh([[ball,at(0,.6,-.14,.155,.17,.24),F],[ball,at(0,.56,.12,.135,.145,.22),F],[ball,at(0,.49,.02,.11,.08,.26),P],[ball,at(0,.69,-.33,.035,.05,.03),D],...range(16).map(i=>[ball,at(cos(i*2.4)*.12,.66+.05*sin(i*1.7),-.34+i*.034,.018,.011,.022),'#a58a6b']),...both(s=>[[ball,at(s*.1,.5,-.24,.07,.15,.11),F],[tube,at(s*.095,.33,-.3,.026,.2,.03,.35),F],[tube,at(s*.095,.12,-.28,.019,.25,.022,-.18),D],[cone,at(s*.095,.02,-.25,.024,.05,.03),'#1c1512'],[ball,at(s*.08,.44,.22,.05,.12,.06),F],[tube,at(s*.075,.24,.23,.021,.24,.024),F],[tube,at(s*.075,.08,.24,.017,.18,.019),D],[cone,at(s*.075,.015,.25,.022,.045,.028),'#1c1512']])]));
    const neck=joint(o,0,.64,.24,[[slim,at(0,.1,.06,.075,.3,.085,.55+PI),F],[ball,at(0,.05,.09,.05,.12,.05,.5),P]]),head=joint(neck,0,.24,.13,[[ball,at(0,.02,.02,.062,.066,.085),F],[ball,at(0,-.005,.11,.038,.036,.07),F],[ball,at(0,.0,.172,.022,.018,.014),'#15100d'],...both(s=>[[ball,at(s*.052,.035,.055,.013,.014,.014),'#0d0a08'],[ball,at(s*.075,.12,-.03,.028,.075,.016,-.2,0,-s*.45),F],[ball,at(s*.077,.12,-.02,.017,.055,.01,-.2,0,-s*.45),P],[cone,at(s*.024,-.06,.125,.007,.085,.007,PI-.12),'#fbf6ea']])]);
    return{o,tick(t){const q=(t%17)/17,d=q<.5?min(1,q*9):max(0,1-(q-.5)*9);neck.rotation.x=d*1.75;head.rotation.x=-d*.55+(d>.95?sin(t*5)*.05:0);head.rotation.y=(1-d)*sin(t*.9)*.6}}}

  // a Himalayan black bear with the pale V on its chest, fishing
  function bear(){const B='#211d1f',M='#8a6a4c',P='#efe3c6',o=new THREE.Group;
    o.add(mesh([[ball,at(0,.62,-.2,.34,.35,.44),B],[ball,at(0,.62,.24,.31,.33,.36),B],[ball,at(0,.86,.2,.22,.14,.24),B],[ball,at(0,.66,-.62,.06,.05,.05),B],...both(s=>[[ball,at(s*.2,.36,-.4,.15,.3,.17),B],[ball,at(s*.2,.08,-.36,.12,.08,.17),B],[ball,at(s*.075,.56,.56,.03,.13,.045,-.15,0,-s*.6),P]])]));
    const paw=s=>joint(o,s*.19,.5,.38,[[ball,at(0,-.16,0,.115,.26,.125),B],[ball,at(0,-.41,.05,.11,.075,.15),B],...range(4).map(i=>[cone,at((i-1.5)*.045,-.43,.2,.01,.05,.01,PI/2),'#cfc6b2'])]),L=paw(-1),R=paw(1);
    const head=joint(o,0,.78,.52,[[ball,at(0,-.06,-.04,.2,.2,.2),B],[ball,at(0,.05,.12,.2,.19,.2),B],[ball,at(0,.0,.31,.105,.09,.13),M],[ball,at(0,.035,.43,.04,.03,.025),'#0b0809'],...both(s=>[[ball,at(s*.165,.22,.05,.085,.085,.045),B],[ball,at(s*.165,.22,.08,.05,.05,.03),'#4a3b34'],[ball,at(s*.085,.1,.295,.02),'#0a0706'],[ball,at(s*.08,.108,.311,.006),'#ffffff']])]);
    return{o,tick(t){const h=nod(t,4,3.2,0);head.rotation.x=.25+h*.35;head.rotation.y=sin(t*.5)*.45*(1-h);R.rotation.x=-h*(1.1+sin(t*9)*.25);L.rotation.x=0}}}
  const box_=new THREE.BoxGeometry(1,1,1);

  // who lives where
  return furry(()=>[
    {id:'otter',o:-.9,p:21,rock:.62,turn:.35,scale:1.35,all:[[0,0,otter(0)],[.42,-.12,otter(1.7),-.9]]},
    {id:'danphe',o:3.95,p:33.5,turn:-.5,scale:1.75,all:[[0,0,danphe()],[-.75,.35,danphe(true),1.2]]},
    {id:'langur',o:-3.7,p:43,rock:.85,turn:.15,scale:1.5,all:[[0,0,langur(0)],[.42,.02,langur(1.4,.62),-.35],[-1,-.5,langur(2.6,.9),.7,true]]},
    {id:'musk',o:3,p:64,turn:-1.5,scale:1.35,all:[[0,0,musk()]]},
    {id:'bear',o:1.35,p:71,turn:-.5,scale:1.25,all:[[0,0,bear()]]}])}
