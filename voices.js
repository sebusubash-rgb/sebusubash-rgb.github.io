// © 2026 Subash Hamal. All rights reserved, see LICENSE.txt
// Animal calls: real recordings (folder calls/), heard from where the animal stands. walk.js loads this file once the sound is on.
// Every animal made in wild.js, beasts.js, durbar.js or walk.js carries its name in userData.voice and is found by itself (userData.bell: it wears a bell). Animals drawn in one go
// (herds, street dogs, birds) come from the place: w.voices=[{kind:'cow',at:()=>[x,p]}]. at() may give null while the animal is hidden, or [x,p,height].
// The rule for all sound here: only near the source, nothing on pages, nothing after a walk or when the window is left.
window.CALLS=(()=>{
  // n: how many recordings. vol: how loud beside it. gap: seconds of silence between two calls. far: where it can no longer be heard, in steps of about a metre.
  // day / night: only then. herd: how many of them may call at the same time
  const KINDS={
    danphe:{n:3,vol:.55,gap:[7,18],far:34,day:1},
    langur:{n:3,vol:.5,gap:[8,20],far:32,day:1},
    macaque:{n:4,vol:.42,gap:[7,18],far:26,day:1,herd:2},
    yak:{n:3,vol:.6,gap:[8,20],far:24},
    bells:{n:2,vol:.3,gap:[1.5,5],far:22,herd:2},
    chital:{n:3,vol:.45,gap:[12,30],far:34},
    sambar:{n:2,vol:.5,gap:[20,45],far:45},
    otter:{n:3,vol:.4,gap:[8,20],far:22},
    peafowl:{n:2,vol:.5,gap:[12,30],far:50,day:1},
    junglefowl:{n:2,vol:.4,gap:[14,35],far:40,day:1},
    hornbill:{n:2,vol:.5,gap:[10,26],far:45,day:1},
    kingfisher:{n:2,vol:.4,gap:[9,22],far:32,day:1},
    shelduck:{n:2,vol:.4,gap:[10,24],far:40,day:1},
    egret:{n:1,vol:.35,gap:[12,30],far:20,day:1},
    parakeet:{n:3,vol:.38,gap:[6,16],far:30,day:1,herd:2},
    lapwing:{n:2,vol:.42,gap:[9,24],far:36},
    owlet:{n:2,vol:.4,gap:[10,26],far:30,night:1},
    nightjar:{n:1,vol:.35,gap:[4,12],far:34,night:1},
    crow:{n:4,vol:.45,gap:[7,18],far:36,day:1},
    pigeon:{n:2,vol:.4,gap:[4,12],far:14,day:1},
    boar:{n:2,vol:.5,gap:[14,34],far:24},
    dog:{n:3,vol:.5,gap:[14,40],far:34},
    cow:{n:3,vol:.5,gap:[16,45],far:32},
    goat:{n:3,vol:.42,gap:[8,22],far:24,herd:2},
    horse:{n:2,vol:.42,gap:[18,45],far:32},
    bear:{n:3,vol:.5,gap:[14,34],far:28},
    elephant:{n:1,vol:.55,gap:[20,50],far:60}
  };
  const SAME={buffalo:'cow',calf:'cow',hen:'junglefowl'},W=window.WORLD,{min,max,hypot,sin,cos,random}=Math,buf={},asked={},on=new Set,pos=new THREE.Vector3;
  let list=[],rest={},count=0,scanAt=0,room=null,here=null,out=null,guard=0;
  const kindOf=k=>KINDS[k]?k:SAME[k]&&KINDS[SAME[k]]?SAME[k]:null,rand=(a,b)=>a+random()*(b-a);
  const quiet=()=>{const a=W.audio;return!a||a.off||a.A.state!=='running'||W.indoors()||!document.body.classList.contains('walking')};

  function load(k){if(asked[k])return;asked[k]=1;buf[k]=[];for(let i=1;i<=KINDS[k].n;i++)fetch('calls/'+k+(KINDS[k].n>1?'-'+i:'')+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(d=>W.audio.A.decodeAudioData(d)).then(b=>buf[k].push(b)).catch(()=>{})}
  function stop(fast){for(const s of on){const t=W.audio.A.currentTime;s.g.gain.cancelScheduledValues(t);s.g.gain.setTargetAtTime(0,t,fast?.02:.06);try{s.q.stop(t+.3)}catch{}}on.clear()}

  // who is here. Objects can walk, so their place is read again every frame while they call
  function scan(w,scene){
    const old=new Map(list.map(a=>[a.key,a])),now=[];
    const add=(key,kind,at)=>{const k=kindOf(kind);if(!k)return;const a=old.get(key)||{key,next:rand(1,KINDS[k].gap[1]*.7)};a.kind=k;a.at=at;now.push(a)};
    scene?.traverseVisible(o=>{const v=o.userData.voice;if(!v)return;const at=()=>{for(let q=o;q;q=q.parent)if(!q.visible)return null;o.getWorldPosition(pos);return[pos.x,-pos.z,pos.y]};add(o,v,at);if(o.userData.bell)add(o.uuid,'bells',at)});
    for(const v of w?.voices||[])add(v.key||v,v.kind,v.at);
    if(w?.birdsAt)add(w.birdsAt,'pigeon',()=>w.birdsAt());
    list=now}

  // distance and direction. Close by it is full, then it falls off and is gone at far
  function hearIt(a,you,size){const q=a.at();if(!q||q[0]===undefined||Number.isNaN(q[0]))return null;const K=KINDS[a.kind],dx=(q[0]-you.x)/size,dp=(q[1]-you.p)/size,dy=q[2]===undefined?0:(q[2]-you.y)/size,d=hypot(dx,dp,dy);if(!Number.isFinite(d+you.yaw))return null
    if(d>K.far)return{d,g:0};const f=1-d/K.far;return{d,g:K.vol*f*f*(3-2*f)/(1+d/K.far*3),side:dx*cos(you.yaw)-dp*sin(you.yaw),front:dx*sin(you.yaw)+dp*cos(you.yaw),dy,f}}
  function place(s,h,first){const t=s.t=W.audio.A.currentTime,m=(p,v)=>first?p.setValueAtTime(v,t):p.setTargetAtTime(v,t,.06),n=max(1,hypot(h.side,h.front,h.dy));
    m(s.g.gain,h.g);m(s.low.frequency,900+15000*h.f*h.f);const x=h.side/n,y=h.dy/n,z=-h.front/n;if(s.pan.positionX){m(s.pan.positionX,x);m(s.pan.positionY,y);m(s.pan.positionZ,z)}else s.pan.setPosition(x,y,z)}
  function call(a,h){const l=buf[a.kind];if(!l?.length)return false;const{A}=W.audio,K=KINDS[a.kind];if(!out){out=A.createGain();out.connect(W.audio.out)}
    let i=random()*l.length|0;if(l.length>1&&i===a.last)i=(i+1)%l.length;a.last=i;
    const q=A.createBufferSource(),low=A.createBiquadFilter(),g=A.createGain(),pan=A.createPanner(),s={a,q,low,g,pan};pan.panningModel=W.phone?'equalpower':'HRTF';pan.distanceModel='linear';pan.rolloffFactor=0;low.type='lowpass';
    q.buffer=l[i];q.playbackRate.value=a.pitch??=rand(.96,1.04);q.connect(low).connect(g).connect(pan).connect(out);place(s,h,true);q.onended=()=>on.delete(s);q.start();on.add(s);count++;
    clearInterval(guard);guard=setInterval(()=>{if(!on.size)return clearInterval(guard);if(quiet()||W.audio.A.currentTime-[...on][0].t>.6)stop()},120); // the walk may stop drawing while a call is still going
    a.next=q.buffer.duration+rand(...K.gap);rest[a.kind]=q.buffer.duration*(K.herd>1?.5:1)+K.gap[0]*rand(.35,.9)*(K.herd>1?.6:1); // a herd takes turns, it does not shout all at once
    return true}

  return{KINDS,get rest(){return rest},get count(){return count},get list(){return list},get playing(){return[...on].map(s=>({kind:s.a.kind,gain:s.g.gain.value,x:s.pan.positionX?.value,z:s.pan.positionZ?.value}))},buf,scan,stop,
    tick(dt,you,w,scene,size=1){
      if(quiet()){if(on.size)stop();return}
      if(room!==you.area){room=you.area;stop();list=[];rest={};scanAt=0}
      here={you,size};if((scanAt-=dt)<0){scanAt=1.6;scan(w,you.area==='room'?null:scene)}
      const dark=W.stars>.5,busy={};for(const k in rest)rest[k]-=dt;for(const s of on)busy[s.a.kind]=(busy[s.a.kind]||0)+1;
      for(const a of list){const K=KINDS[a.kind];if(K.day&&dark||K.night&&!dark)continue;const h=hearIt(a,you,size);a.d=h?h.d:1e9;if(!h)continue;if(h.d<K.far*1.8)load(a.kind);if(!h.g)continue;
        a.next-=dt;if(a.next>0||rest[a.kind]>0)continue;if(on.size>=(W.phone?3:5)||(busy[a.kind]||0)>=(K.herd||1)){a.next=rand(.8,3);continue}
        if(call(a,h))busy[a.kind]=(busy[a.kind]||0)+1;else a.next=1}
      for(const s of on){const h=hearIt(s.a,you,size);place(s,h?.g?h:{g:0,side:s.pan.positionX?.value||0,front:1,dy:0,f:0})}},
    // somebody touched something: the animal next to them answers
    greet(){if(!here||quiet())return;let b=null;for(const a of list)if(a.d<4&&(!b||a.d<b.d)&&![...on].some(s=>s.a===a))b=a;if(b){const h=hearIt(b,here.you,here.size);if(h?.g)call(b,h)}}}
})();
