// © 2026 Subash Hamal. All rights reserved, see LICENSE.txt
{
const $=i=>document.getElementById(i),stage=$('stage'),name=$('name'),words=$('words'),canvas=$('view'),root=document.documentElement;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const phone=matchMedia('(pointer:coarse)').matches||innerWidth<700;
const weak=phone||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t;
const ease=(t,a,b)=>{t=clamp((t-a)/(b-a));return t*t*(3-2*t)};
const YETI=[.34,.5]; // where it stands, in km from the route
const LENGTH=8; // seconds of opening

// ---------- the climb: scroll is height
const LOW=2000,CAMP=5364,TOP=8849,PEAK_AT=.9; // the last tenth of the scroll is the view from the summit
const scrollFor=m=>(m-LOW)/(TOP-LOW)*PEAK_AT,LEAVE=scrollFor(CAMP)+.058; // base camp disappears in cloud just before LEAVE
// below base camp, scroll is height. On Everest you walk the real route at an even pace, and the counter shows the height you are at.
let ROUTE=null;const routeAt=s=>clamp((s-LEAVE)/(PEAK_AT-LEAVE));
const heightAt=s=>s<=scrollFor(CAMP)||!ROUTE?mix(LOW,TOP,clamp(s/PEAK_AT)):s>=PEAK_AT?TOP:Math.min(TOP,ROUTE(routeAt(s)));
const STOPS=[2600,3300,CAMP,TOP];
const FACTS=[[2080,'The river','Glacier water. Turn the sound on to hear it.'],[2860,'Lukla','The airstrip where most Everest treks begin.'],[3867,'Tengboche','The famous monastery sits at this height.'],[4150,'The last trees','From here up it is rock, ice and yaks.'],[4806,'Mont Blanc','You are now level with the top of the Alps.'],[5600,'Khumbu Icefall','Ladders over the cracks. The ice moves, so the way changes all the time.'],[5895,'Kilimanjaro','Higher than anywhere in Africa.'],[6060,'Camp 1','The first tents, just above the icefall.'],[6420,'Camp 2','A small village of tents in a valley of snow.'],[6961,'Aconcagua','Higher than anywhere outside Asia.'],[7200,'Camp 3','Tents cut into a wall of ice, the Lhotse Face.'],[7906,'Camp 4, South Col','The last tents before the summit.'],[8000,'','' ],[8230,'The death zone','Above 8,000 m the body cannot recover, even at rest.'],[8611,'K2','Higher than K2. Only Everest is left.']].filter(f=>f[1]);

// ---------- the sky: three moods, blended by the visitor's clock
const SKIES={
 pre:{sky:['#0d1a2e','#1f3653','#4a5f7c','#6d7a90'],sunC:[1.75,.5,.27],skyC:[.085,.13,.23],hz1:[.36,.43,.54],hz2:[.36,.43,.54],mist:[.38,.45,.56],warm:0,vHaze:[.38,.45,.56],vSun:[1,.6,.45],vSunI:.4,vSky:[.5,.6,.85],vGround:[.2,.24,.25],vSkyI:.5,vUp:.5,vWater:[.5,.6,.75],glow:.6,stars:.5,sunE:.17},
 // the first hour: cool blue above, pale gold low down. In the streets of Kathmandu the fog lies until it burns off
 dawn:{sky:['#33587f','#6e93b3','#b9c6cf','#ecd9c4'],sunC:[1.9,1.35,.9],skyC:[.27,.36,.5],hz1:[.74,.79,.84],hz2:[.90,.84,.78],mist:[.88,.87,.86],warm:.7,vHaze:[.86,.84,.81],vSun:[1,.82,.62],vSunI:1.1,vSky:[.72,.8,.96],vGround:[.4,.37,.32],vSkyI:.72,vUp:.42,vWater:[.92,.93,.93],glow:.2,stars:0,sunE:.16},
 day:{sky:['#1d5fa6','#4e92cf','#9cc8e6','#dcebf2'],sunC:[1.95,1.82,1.62],skyC:[.27,.37,.52],hz1:[.70,.81,.90],hz2:[.80,.87,.92],mist:[.86,.91,.94],warm:.5,vHaze:[.80,.88,.93],vSun:[1,.96,.87],vSunI:1.25,vSky:[.74,.86,1],vGround:[.42,.45,.30],vSkyI:.72,vUp:1.05,vWater:[1,1,1],glow:0,stars:0,sunE:.42},
 gold:{sky:['#1f4a7a','#4c7dab','#a9bdcb','#f3c6a6'],sunC:[2,1.2,.68],skyC:[.25,.35,.52],hz1:[.72,.76,.80],hz2:[.95,.80,.70],mist:[.90,.85,.81],warm:1,vHaze:[.90,.81,.74],vSun:[1,.72,.44],vSunI:1.45,vSky:[.66,.72,.95],vGround:[.42,.34,.26],vSkyI:.62,vUp:.55,vWater:[.95,.88,.84],glow:.5,stars:0,sunE:.17},
 night:{sky:['#050a16','#0b1630','#1a2c4d','#33486b'],sunC:[.30,.40,.62],skyC:[.045,.07,.135],hz1:[.12,.18,.29],hz2:[.14,.19,.30],mist:[.13,.19,.29],warm:0,vHaze:[.12,.175,.27],vSun:[.55,.70,1],vSunI:.42,vSky:[.35,.48,.85],vGround:[.10,.13,.18],vSkyI:.42,vUp:.95,vWater:[.22,.32,.46],glow:1,stars:1,sunE:.40}};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));for(const k in SKIES)SKIES[k].sky=SKIES[k].sky.map(hex);
const blend=(a,b,t)=>Array.isArray(a)?a.map((x,i)=>blend(x,b[i],t)):typeof a==='object'?Object.fromEntries(Object.keys(a).map(k=>[k,blend(a[k],b[k],t)])):mix(a,b,t);
const HOURS=[[0,'night'],[5,'night'],[6.2,'gold'],[7.4,'gold'],[9,'day'],[15.8,'day'],[17,'gold'],[18.4,'gold'],[19.7,'night'],[24,'night']];
const MODES=['auto','dawn','day','gold','night'],LABEL={auto:'Your time',dawn:'Morning',day:'Day',gold:'Golden hour',night:'Night'};
let kept=null,led=null,mode='auto';try{const m=localStorage.getItem('sky');if(MODES.includes(m))mode=m}catch{}
const clockHour=()=>{const d=new Date;return d.getHours()+d.getMinutes()/60};
const skyNow=()=>{if(mode!=='auto')return SKIES[mode];const h=clockHour();for(let i=1;i<HOURS.length;i++)if(h<=HOURS[i][0]){const[a,x]=HOURS[i-1],[b,y]=HOURS[i];return blend(SKIES[x],SKIES[y],(h-a)/(b-a))}return SKIES.night};
window.SKYNOW=()=>({sky:skyNow(),mode,hour:clockHour(),icon:ICON[mode],label:LABEL[mode]}); // for the free flight, soar.js
const css=c=>`rgb(${c.map(Math.round)})`;

function drawMoon(){ // tonight's real phase
  const c=$('moon'),g=c.getContext('2d'),R=100,ph=((Date.now()/864e5-10962.76)/29.530588)%1,lit=Math.cos(ph*2*Math.PI);
  g.clearRect(0,0,220,220);g.save();g.translate(110,110);g.fillStyle='#26334d';g.beginPath();g.arc(0,0,R,0,7);g.fill();
  if(ph>.5)g.scale(-1,1);g.beginPath();g.arc(0,0,R,-Math.PI/2,Math.PI/2);g.ellipse(0,0,Math.abs(lit)*R,R,0,Math.PI/2,-Math.PI/2,lit>0);g.closePath();g.fillStyle='#f3efe2';g.fill();g.clip();
  g.fillStyle='#d3cdbd';for(const[x,y,r]of[[-30,-34,24],[18,-46,15],[36,-4,20],[-12,12,14],[8,46,22],[-48,28,12],[60,34,9]]){g.beginPath();g.arc(x,y,r,0,7);g.fill()}g.restore();
}
function drawStars(){
  const c=$('stars'),r=Math.min(devicePixelRatio||1,2),W=c.width=stage.clientWidth*r,H=c.height=stage.clientHeight*r,g=c.getContext('2d');let s=11;const n=()=>(s=s*16807%2147483647)/2147483647;
  for(let i=0;i<(phone?170:380);i++){g.globalAlpha=.25+n()*.75;g.fillStyle=n()>.8?'#cfe0ff':'#fffaf0';g.beginPath();g.arc(n()*W,n()*n()*H*.75,(.4+n()*n()*1.3)*r,0,7);g.fill()}
}
function shootStar(){
  setTimeout(shootStar,3500+Math.random()*7000);
  if(still||document.hidden||look_.stars<.6||scrollNow>.99)return;
  const e=$('shoot'),W=stage.clientWidth,H=stage.clientHeight,x=Math.random()*W*.7,y=Math.random()*H*.22,a=14+Math.random()*22;
  e.animate([{transform:`translate(${x}px,${y}px) rotate(${a}deg) scaleX(.2)`,opacity:0},{opacity:1,offset:.25},{transform:`translate(${x+W*.32}px,${y+W*.32*Math.tan(a*Math.PI/180)}px) rotate(${a}deg)`,opacity:0}],{duration:900,easing:'ease-out'});
}
let look_=SKIES.pre,scrollNow=0;
const spot=()=>{ // sun by day, moon by night: low at the ends of its path, high in the middle
  const h=mode==='auto'?clockHour():{dawn:7,day:12,gold:17.8,night:0}[mode],n=(h+12)%24,d=clamp((h-5.6)/13),m=clamp((n-6.6)/11.6),tall=stage.clientWidth/stage.clientHeight<.8;
  return {sun:[(tall?.5:.512)+(d-.505)*.8,mix(tall?.20:.42,tall?.13:.17,Math.sin(d*Math.PI))],moon:[(tall?.72:.512)+(m-.466)*.5,mix(tall?.20:.40,tall?.14:.17,Math.sin(m*Math.PI))]}};
function paintSky(k){
  look_=k;const p='var(--peak,30svh)',[a,b,c,d]=k.sky.map(css);
  $('sky').style.background=`linear-gradient(${a},${b} ${p},${c} calc(${p} + 9svh),${d} calc(${p} + 20svh))`;
  $('stars').style.opacity=k.stars;const o=spot(),W=stage.clientWidth,H=stage.clientHeight,sunny=clamp(1-k.glow*1.2+k.warm*.6)*(k===SKIES.pre?0:1);
  $('sun').style.cssText=`transform:translate(${o.sun[0]*W}px,${o.sun[1]*H}px);opacity:${k.stars>.3?0:sunny}`;
  $('moon').style.cssText=`transform:translate(${o.moon[0]*W}px,${o.moon[1]*H}px);opacity:${clamp(k.stars*1.6-.6)}`;
}
function pageColours(){skyNow().stars>.5?root.dataset.night='':delete root.dataset.night}
const ICON={dawn:'<path d="M7 13a5 5 0 0 1 10 0M12 3.500V5.500M5.300 6.300l1.400 1.400M18.700 6.300l-1.400 1.400M2.500 13h2M19.500 13h2M4 17h16M7 21h10"/>',day:'<circle cx="12" cy="12" r="4.4"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"/>',gold:'<path d="M7 17a5 5 0 0 1 10 0M2.5 17h2M19.5 17h2M12 7.5V9.500M5.300 10.300l1.400 1.400M18.700 10.300l-1.400 1.400M2.500 21h19"/>',night:'<path d="M20 14.500A8.300 8.300 0 0 1 9.500 4a8.300 8.300 0 1 0 10.500 10.500z"/>',auto:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>'};
function skyButton(){$('skyBtn').querySelector('svg').innerHTML=ICON[mode];$('skyBtn').querySelector('span').textContent=LABEL[mode];$('skyBtn').setAttribute('aria-label','Sky: '+LABEL[mode]+'. Change it');$('skyBtn').title='Sky: '+LABEL[mode]}

// ---------- sound: real recordings (sounds.js), loaded when somebody turns the sound on. River and birds low down, only wind near the top
let audio=null;
const BEDS={river:14,birds:24,wind:12.8,fire:10,night:12,plane:3.8,street:6}; // these repeat without a seam after so many seconds
function sound(on){
  if(on&&!audio){
    const A=new(window.AudioContext||webkitAudioContext)({latencyHint:.06}),out=A.createGain();out.gain.value=0;out.connect(A.destination);audio={A,out,bed:{},buf:{},want:{},mood:null};
    for(const k in BEDS){const g=A.createGain();g.gain.value=0;g.connect(out);audio.bed[k]=g}
    const s=document.createElement('script');s.src='sounds.js';s.onerror=hiss;s.onload=()=>{for(const k in SOUNDS){const d=Uint8Array.from(atob(SOUNDS[k]),c=>c.charCodeAt(0)).buffer;A.decodeAudioData(d,b=>{audio.buf[k]=b;if(!BEDS[k])return;const q=A.createBufferSource();q.buffer=b;q.loop=true;q.loopStart=.2;q.loopEnd=.2+BEDS[k];q.connect(audio.bed[k]);q.start(0,.2+Math.random()*(BEDS[k]-.5))},()=>{})}SOUNDS={};
      // a busy street from far away: made here, engines as low noise and a soft hum
      {const n=A.sampleRate,b=A.createBuffer(1,n*6.4,n),d=b.getChannelData(0),J=n*6;let l=0,m=0;for(let i=0;i<d.length;i++){l+=(Math.random()*2-1-l)*.02;m+=(Math.random()*2-1-m)*.12;const t=i/n*Math.PI*2/6;d[i]=l*3.4*(.7+.3*Math.sin(t*2))+m*.16+.03*Math.sin(t*318+2*Math.sin(t*3))*(.5+.5*Math.sin(t))+.022*Math.sin(t*444+3*Math.sin(t*2))*(.5+.5*Math.cos(t*2))}for(let i=0;i<n*.4;i++){const k=i/(n*.4);d[i]=d[i]*k+d[J+i<d.length?J+i:i]*(1-k)}for(let i=0;i<n*.4&&J+i<d.length;i++)d[J+i]=d[i];const q=A.createBufferSource();q.buffer=b;q.loop=true;q.loopStart=.2;q.loopEnd=6.2;q.connect(audio.bed.street);q.start(0,.2)}};document.head.append(s);
  }
  if(!audio)return;audio.off=!on;away=asleep=false;missed=0;level();hear();
  $('soundBtn').setAttribute('aria-pressed',on);$('soundBtn').setAttribute('aria-label',on?'Turn sound off':'Turn sound on');
}
// if the recordings do not arrive: river and wind made from noise
function hiss(){const{A,bed}=audio,n=A.createBuffer(1,A.sampleRate*4,A.sampleRate),d=n.getChannelData(0);let b=0;for(let i=0;i<d.length;i++){b=(b+.02*(Math.random()*2-1))/1.02;d[i]=b*3.2}for(const[k,f,q]of[['river',900,.35],['wind',420,1.6]]){const s=A.createBufferSource(),l=A.createBiquadFilter();s.buffer=n;s.loop=true;l.type='bandpass';l.frequency.value=f;l.Q.value=q;s.connect(l).connect(bed[k]);s.start()}}
// how loud each one is. While somebody walks around, the walk sets it (WORLD.mood)
function hear(){if(!audio||audio.off)return;if(audio.tap&&indoors())audio.tap.gain.setTargetAtTime(0,audio.A.currentTime,.06);const c=document.body.classList;let q=indoors()?{}:['walking','viewing','flying'].some(k=>c.contains(k))?audio.mood:null;if(!q){const m=heightAt(scrollNow),low=1-ease(m,2300,4000),dark=look_.stars>.5;q={river:.4*low,birds:(1-ease(m,2900,4100))*(dark?0:.9),night:(1-ease(m,2900,4100))*(dark?.5:0),wind:mix(.06,1.1,ease(m,3600,8500))}}
  const t=audio.A.currentTime;for(const k in BEDS){const v=q[k]||0;if(Math.abs(v-(audio.want[k]??-1))<.004)continue;audio.bed[k].gain.setTargetAtTime(v,t,v<(audio.want[k]||0)?.22:.45);audio.want[k]=v}}
// one recording, once: bells, horns, steps. rate makes it higher or lower. Without the recording, other() makes the sound
function play(name,vol=.5,rate=1,other,at=0,len){if(!audio||audio.off)return;const b=audio.buf[name];if(!b)return other?.();const{A}=audio,q=A.createBufferSource(),g=A.createGain();q.buffer=b;q.playbackRate.value=rate;g.gain.value=vol;q.connect(g).connect(audio.out);len?q.start(0,at,len):q.start(0,at)}
// one breath, made from noise: in is higher and shorter, out is lower and longer
function breath(into,vol){if(!audio||audio.off||vol<.01)return;const{A}=audio,t=A.currentTime,L=into?.75:1;if(!audio.air){const n=audio.air=A.createBuffer(1,A.sampleRate*2,A.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  const q=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();q.buffer=audio.air;f.type='bandpass';f.Q.value=1.1;f.frequency.setValueAtTime(into?700:900,t);f.frequency.linearRampToValueAtTime(into?1500:420,t+L);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol*(into?.6:1),t+L*.35);g.gain.linearRampToValueAtTime(0,t+L);q.connect(f).connect(g).connect(audio.out);q.start(t,Math.random());q.stop(t+L+.02)}
// a plucked string: a short burst of noise that goes round and round and gets softer
function pluck(f,vol,to){if(!audio||audio.off)return;const{A}=audio,k=Math.round(f*4),all=audio.strings??={};let b=all[k];if(!b){const n=Math.round(A.sampleRate/f),L=Math.round(A.sampleRate*1.6),ring=new Float32Array(n);b=all[k]=A.createBuffer(1,L,A.sampleRate);const d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++)ring[i]=l=l*.55+(Math.random()*2-1)*.45;for(let i=0;i<L;i++){const j=i%n,v=ring[j];d[i]=v*Math.min(1,(L-i)/4000);ring[j]=(v+ring[(j+1)%n])*.4982}}
  const q=A.createBufferSource(),g=A.createGain();q.buffer=b;g.gain.value=vol;q.connect(g).connect(to||audio.out);q.start()}
// the guitar at the base camp fire: four chords, round and round
const SONG=[[98,146.8,196,246.9,293.7],[82.4,123.5,164.8,196,246.9],[130.8,164.8,196,261.6,329.6],[146.8,220,293.7,370,440]],PICK=[0,2,3,4,3,2,3,1];let songAt=-1;
// the band: guitar, basuri and madal, all on the guitar's beat (.3 s). A tune made up for this fire, not a real song
const TUNE=[[0,587.3,3],[3,493.9,1],[4,440,2],[6,493.9,2],[8,392,6],[16,493.9,2],[18,587.3,2],[20,659.3,3],[23,587.3,1],[24,493.9,6],[32,659.3,3],[35,784,1],[36,659.3,2],[38,587.3,2],[40,523.3,3],[43,493.9,1],[44,440,3],[48,493.9,2],[50,440,2],[52,587.3,6],[60,440,2],[62,493.9,2],
  [64,784,4],[68,659.3,2],[70,587.3,2],[72,659.3,2],[74,587.3,1],[75,493.9,1],[76,392,3],[80,493.9,3],[83,440,1],[84,392,2],[86,440,2],[88,329.6,6],[96,392,2],[98,440,2],[100,523.3,3],[103,493.9,1],[104,440,2],[106,392,5],[112,440,3],[115,493.9,1],[116,440,2],[118,369.99,2],[120,392,7]],ROUND=192; // two verses, then the flute rests for one
const BEAT_=[3,0,2,2,1,0,2,0],BEAT2=[3,0,2,1,0,1,2,2]; // madal: 1 the low head (left hand), 2 the high head (right hand), 3 both
const hitAt=n=>((n>>3)%4===3?BEAT2:BEAT_)[n%8];
const BAND=window.BAND={flute:t=>{const n=t/.3%ROUND;return TUNE.some(([a,,l])=>n>=a&&n<a+l)?1:.15},
  hands:t=>{const f=t/.3,n=Math.floor(f),k=f-n,h=b=>{const now=hitAt(n)&b,next=hitAt(n+1)&b;return Math.max(now?Math.max(0,1-k*2.2):0,next?Math.max(0,(k-.62)/.38):0)};return[h(1),h(2)]}};
// everything from the fire goes through one tap, so it can be closed at once
function fireTap(){const{A,out}=audio;if(!audio.tap){audio.tap=A.createGain();audio.tap.connect(out)}return audio.tap}
function drum(low,vol){const{A}=audio,t=A.currentTime,g=A.createGain(),o=A.createOscillator();o.frequency.setValueAtTime(low?168:330,t);o.frequency.exponentialRampToValueAtTime(low?92:296,t+(low?.11:.05));g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.003);g.gain.exponentialRampToValueAtTime(.0004,t+(low?.42:.17));o.connect(g).connect(fireTap());o.start(t);o.stop(t+.45);
  if(!low){const p=A.createOscillator(),h=A.createGain();p.frequency.value=612;h.gain.setValueAtTime(vol*.4,t);h.gain.exponentialRampToValueAtTime(.0004,t+.1);p.connect(h).connect(fireTap());p.start(t);p.stop(t+.12)}
  // the slap of the hand on the skin
  const n=audio.slap??=(()=>{const b=A.createBuffer(1,A.sampleRate*.05,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/d.length*6);return b})(),q=A.createBufferSource(),f=A.createBiquadFilter(),s=A.createGain();q.buffer=n;f.type='bandpass';f.frequency.value=low?420:1700;f.Q.value=.8;s.gain.value=vol*(low?.35:.6);q.connect(f).connect(s).connect(fireTap());q.start(t)}
function blow(f,len,vol,from){const{A}=audio,t=A.currentTime,end=t+len,g=A.createGain(),lp=A.createBiquadFilter(),vib=A.createOscillator(),depth=A.createGain();lp.type='lowpass';lp.frequency.value=2600;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.07);g.gain.setTargetAtTime(vol*.8,t+.1,.25);g.gain.setTargetAtTime(0,end-.08,.05);
  vib.frequency.value=5.1;depth.gain.setValueAtTime(0,t);depth.gain.linearRampToValueAtTime(len>.7?f*.0075:0,t+Math.min(.7,len*.8));vib.connect(depth);
  for(const[k,v]of[[1,1],[2,.16],[3,.06]]){const o=A.createOscillator(),h=A.createGain();o.frequency.setValueAtTime((from||f*.97)*k,t);o.frequency.exponentialRampToValueAtTime(f*k,t+(from?.09:.05));h.gain.value=v;depth.connect(o.frequency);o.connect(h).connect(g);o.start(t);o.stop(end+.3)}
  if(!audio.air){const n=audio.air=A.createBuffer(1,A.sampleRate*2,A.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  const q=A.createBufferSource(),b=A.createBiquadFilter(),h=A.createGain();q.buffer=audio.air;q.loop=true;b.type='bandpass';b.frequency.value=f*2;b.Q.value=1.6;h.gain.value=.11;q.connect(b).connect(h).connect(g);q.start(t,Math.random());q.stop(end+.3);vib.start(t);vib.stop(end+.3);g.connect(lp).connect(fireTap())}
// the squares on a festival day: big drums and cymbals for the dancers. A plain beat made up for this site
const DHIMAY=[3,0,1,2,1,0,2,2,3,0,1,1,2,0,2,0];let beatAt=-1;
function jatra(t,vol){const n=Math.floor(t/.21);if(!audio||audio.off)return;fireTap().gain.setTargetAtTime(vol<.02?0:1,audio.A.currentTime,.12);if(n===beatAt)return;beatAt=n;if(vol<.02)return;const h=DHIMAY[n%16];if(h&1)drum(true,vol*(n%8?.26:.36));if(h&2)drum(false,vol*.1);
  if(n%8===0||n%16===6){const{A}=audio,t=A.currentTime,q=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();if(!audio.air){const b=audio.air=A.createBuffer(1,A.sampleRate*2,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}q.buffer=audio.air;f.type='highpass';f.frequency.value=5200;g.gain.setValueAtTime(vol*.05,t);g.gain.exponentialRampToValueAtTime(.0003,t+.38);q.connect(f).connect(g).connect(fireTap());q.start(t,Math.random());q.stop(t+.4)}}
function guitar(t,vol,plain){const n=Math.floor(t/.3);if(!audio||audio.off)return;fireTap().gain.setTargetAtTime(vol<.02?0:1,audio.A.currentTime,.12);if(n===songAt)return;songAt=n;if(vol<.02)return;const c=SONG[(n>>4)%4],i=n%8,fire=fireTap();if(!plain){pluck(c[PICK[i]],vol*(i%4?.17:.25),fire);if(i===0)pluck(c[1],vol*.12,fire)}
  const h=hitAt(n);if(h&1)drum(true,vol*(i?.2:.27));if(h&2)drum(false,vol*(i===6?.12:.085));const k=TUNE.findIndex(q=>q[0]===n%ROUND);if(k>=0){const[a,f,l]=TUNE[k],b=TUNE[k-1];blow(f,l*.3-.03,vol*.105,b&&b[0]+b[2]===a?b[1]:0)}}
// one struck note, for bells, prayer wheels and games
function note(f,len=1.6,vol=.16,parts=[1,2,2.76,5.4],type='sine'){if(!audio||audio.off)return;const A=audio.A,t=A.currentTime;parts.forEach((k,i)=>{const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.value=f*k;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol/(i+1),t+.008);g.gain.exponentialRampToValueAtTime(.0003,t+len/(1+i*.5));o.connect(g).connect(audio.out);o.start(t);o.stop(t+len+.05)})}
$('soundBtn').onclick=()=>sound($('soundBtn').getAttribute('aria-pressed')!=='true');
// The world is only heard while somebody is in it. A page such as Trails or Photos lies over the valley and is quiet, and so is everything once this window is left or hidden
let away=false,asleep=false,missed=0,sleep=0;
const indoors=()=>{const c=document.body.classList;if(c.contains('flying')||c.contains('viewing'))return false;return!$('sheet').hidden||(!c.contains('walking')&&$('stage').getBoundingClientRect().bottom<innerHeight*.35)};
function level(){if(!audio)return;const on=!audio.off&&!away,A=audio.A;clearTimeout(sleep);if(on)A.resume();A.state==='running'||on?audio.out.gain.setTargetAtTime(on?.9:0,A.currentTime,on?.25:.08):0;if(!on)sleep=setTimeout(()=>{if(audio.off||away)A.suspend()},600)}
const left=v=>{if(v===away)return;away=v;level()};
document.addEventListener('visibilitychange',()=>{missed=0;left(document.hidden)});
addEventListener('pagehide',()=>left(true));addEventListener('blur',()=>setTimeout(()=>{if(!document.hasFocus())left(true)},150));
for(const e of['focus','pageshow','pointerdown','pointermove','wheel','keydown','touchstart'])addEventListener(e,()=>{if(away&&!document.hidden){missed=0;asleep=false;left(false)}},{passive:true});
document.documentElement.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!document.hasFocus())left(true)}); // heard again only because the mouse passed over it
// a frame that is taken off the screen gets no signal, it just stops being drawn
setInterval(()=>{if(!audio||audio.off)return;const there=()=>$('stage').offsetWidth>0;missed++;requestAnimationFrame(()=>{if(!there())return;missed=0;if(asleep){asleep=false;if(!document.hidden)left(false)}});if(missed>8&&!away){asleep=true;left(true)}hear()},250);

// ---------- when there is no climb: list the places under the picture
let dead=false,changeSky=()=>{const k=skyNow();paintSky(k);pageColours()};
function flat(){window.FLAT=true;document.body.classList.add('flat');$('open').style.height='100svh';$('list').append(...document.querySelectorAll('.card'));$('hint').firstChild.data='Scroll down ';document.querySelector('#end .row').hidden=true;$('signs').hidden=$('ruler').hidden=true}
function fallback(){
  if(dead)return;dead=true;flat();words.style.cssText=name.style.cssText='';stage.className='';canvas.style.display='none';
  if(scrollY>innerHeight*.5&&!document.body.classList.contains('reading'))scrollTo({top:0,behavior:'instant'}); // the climb is gone: show the still picture, not the empty page below it
  const w=stage.clientWidth,h=stage.clientHeight,k=Math.max(w/1600,h/1000),PX=0.509,PY=0.255;
  stage.style.setProperty('--px',(w-1600*k)/2+PX*1600*k+'px');stage.style.setProperty('--peak',(h-1000*k)/2+PY*1000*k+'px');$('poster').style.cssText='opacity:1;visibility:visible;filter:none;background:none;transition:none';
  mode='gold';skyButton();$('skyBtn').hidden=true;changeSky();
}

async function start(){
  const tallNow=innerWidth/innerHeight<.8;
  const [CAM,AIM]=window.TRY||(tallNow?[[-1.2,9.9,18.5],[-.1,6.2]]:[[-1,9.4,17.6],[-.15,6.75]]);
  const gl=new THREE.WebGLRenderer({canvas,alpha:true,antialias:!LOOK.rich,powerPreference:'high-performance'});
  gl.setClearColor(0,0);gl.autoClear=false;gl.outputEncoding=THREE.sRGBEncoding;gl.shadowMap.enabled=true;gl.shadowMap.type=THREE.PCFSoftShadowMap;gl.shadowMap.autoUpdate=false;
  // a short break between the big steps, so the page can paint and scroll while the mountains are made
  const breathe=()=>new Promise(r=>setTimeout(r,0));
  const E=await makeEverest(gl,{weak,phone,still,CAM});await breathe();const Y=makeValley({weak,phone});await breathe();
  const {cam,at,ground,top}=E,U=E.U,look=new THREE.Vector3,from=new THREE.Vector3,v=new THREE.Vector3,v2=new THREE.Vector3;
  // the yeti: high on the route, only after dark
  const yeti=makeWild(new THREE.MeshLambertMaterial({vertexColors:true})).yeti(),yg=E.byHeight(6900),yp=at(yg);yeti.o.scale.setScalar(.17);
  {const x=yp.x+(YETI[0]),z=yp.z+(YETI[1]);yeti.o.position.set(x,ground(x,z)-.03,z)}E.scene.add(yeti.o,new THREE.HemisphereLight(0xc9dcff,0x33415c,.75));const ym=new THREE.DirectionalLight(0xdfe9ff,.7);ym.position.set(3,6,5);E.scene.add(ym);
  // the same hiker as in the village
  const walker=makeWild(new THREE.MeshLambertMaterial({vertexColors:true,transparent:true})).person({self:true,pack:true,walk:true});E.scene.add(walker.o);
  await breathe();const high=makeHigh(E,{phone,weak});const G0=E.byHeight(CAMP);HIGH.PACE[0][1]=G0;const gAt=s=>HIGH.at(routeAt(s));let rung=null,rungs=-1;let step=0,lastG=-1,go=0;ROUTE=u=>Math.max(CAMP,E.altAt(HIGH.at(u)));

  let W=0,H=0,scale=(()=>{try{return Math.min(1,+sessionStorage.getItem('sharp')||1)}catch{return 1}})(),t=still?LENGTH:0,mx=0,my=0,sx=0,sy=0,clock=0,last=0,raf=0,seen=true,scroll=0,target=skyNow(),current=target,lastMix=-1;
  const B=scrollFor(CAMP),valleyAt=s=>clamp((heightAt(s)-LOW)/(CAMP-LOW));

  function light(k){
    current=k;for(const n of['sunC','skyC','hz1','hz2','mist'])U[n].value.fromArray(k[n]);U.warm.value=k.warm;
    E.PU.tint.value.set(1,.96,.93).multiplyScalar(mix(1,.42,k.stars));E.FU.light.value=mix(1,.5,k.stars);Y.light(k);
  }
  function pose(t,s,x,y){
    const tall=cam.aspect<.8,e=1-Math.pow(1-ease(t,.5,5.6),1.6),w=valleyAt(s);
    from.set(mix(5,CAM[0],e)+x*.8,mix(27,CAM[1],e)-y*.35,mix(15,CAM[2],e));look.set(mix(.5,AIM[0],e)+x*.15,mix(0,AIM[1],e),mix(1,0,e));
    // walk towards the mountain: it grows, and swings round a little as the valley bends
    from.lerp(v2.set(-1.7,7.7,9.7),Math.pow(w,.72));from.x-=Math.sin(w*Math.PI)*2.4;from.y=Math.max(from.y,ground(from.x,from.z)+.8);look.y+=w*.15;
    const c=ease(s,B+.04,B+.066);
    if(c>0){ // on Everest itself: follow the walker up the real route
      const g=gAt(s),p=at(g),o=[0,0,0],O=[[0,-.6,1.8,3.7],[.235,-.7,1.75,3.6],[.36,-1.3,2.9,5.6],[.476,-1.1,2.1,4.5],[.6,-1.6,2.8,5.6],[.715,-1.5,1.5,4.6],[.79,-2.2,1.4,5.8],[.848,-1.6,.85,4.6],[.93,-2.4,.6,6.6],[1,-1.7,-.5,6.4]];
      for(let i=1;i<O.length;i++)if(g<=O[i][0]){const k=ease(g,O[i-1][0],O[i][0]);for(let q=0;q<3;q++)o[q]=mix(O[i-1][q+1],O[i][q+1],k);break}
      const back=tall?1.25:1;v2.set(p.x+o[0]*back+x*.5,p.y+o[1]*back-y*.25,p.z+o[2]*back);v2.y=Math.max(v2.y,ground(v2.x,v2.z)+.55);const near=v2.distanceTo(p)/7.5;from.lerp(v2,c);
      v2.set(p.x-(tall?0:.75)*near,p.y-(tall?.95:.3)*near,p.z);look.lerp(v2,c);
      const u=ease(s,.905,.985); // the reward: come round behind the flag and look out over the Himalaya
      if(u>0){from.lerp(v2.set(top.x-(tall?2.2:1.75)+x*.12,top.y+.95-y*.08,top.z+(tall?1.5:1.2)),u);look.lerp(v2.set(top.x+2.2,top.y-(tall?.75:.42),top.z-1.5),u)}
    }
    cam.position.copy(from);cam.lookAt(look);if(tall){const k=Math.exp(-(((w-.1835)/.075)**2));cam.rotateX(-.12*k);cam.rotateY(-.09*k)} // on a phone the hill by the tea house would cover Everest, so it moves up and aside
    if(rung&&s<.9)cam.rotateZ(rung.sway*.022);cam.updateMatrixWorld();
  }
  function size(w=stage.clientWidth,h=stage.clientHeight,ratio){
    const cap=Math.sqrt((weak?1.15e6:2.1e6)/(w*h));
    gl.setPixelRatio(ratio||Math.max(.5,Math.min(devicePixelRatio,2,cap)*scale));gl.setSize(w,h,false);
    for(const c of[cam,Y.cam]){c.aspect=w/h;c.fov=c.aspect<.8?46:c.aspect<1.3?40:34;c.updateProjectionMatrix()}
    E.TU.size.value.set(w,h);E.TU.wide.value=phone?2:2.6;
    if(ratio)return;W=w;H=h;pose(LENGTH,0,0,0);v.copy(top).project(cam);stage.style.setProperty('--peak',(.5-v.y/2)*H+'px');stage.style.setProperty('--px',(v.x/2+.5)*W+'px');
    stage.style.setProperty('--big',H*100/845*1+'px');stage.style.setProperty('--small',H*20/845+'px');drawStars();
  }
  // draw both worlds: Everest behind, the valley in front
  function render(t,s,x,y,after,follow){
    rung=s>LEAVE&&s<PEAK_AT?high.ladder(gAt(s),v2.copy(at(gAt(s))),clock):null;const w=valleyAt(s),gone=ease(s,B+.034,B+.056),tall=cam.aspect<.8;
    pose(t,s,x,y);const g=gAt(s),onRoute=ease(s,B+.045,B+.055);
    E.TU.shown.value=still?0:onRoute*1.01;E.TU.walked.value=g;E.TU.night.value=current.stars;E.TU.px.value=phone?5:6.5;const u=ease(s,.905,.93);
    v.copy(at(g));const big=v.distanceTo(cam.position)*(phone?.05:.044)*cam.fov/34;v2.copy(at(Math.min(1,g+.006))).sub(at(Math.max(0,g-.006)));
    if(lastG>=0&&g!==lastG)go=1;else go*=.9;step+=(g-lastG)*(lastG<0?0:60);lastG=g;
    walker.o.visible=!still&&onRoute>.5&&u<1;walker.o.position.copy(v);walker.o.position.y-=.004;if(rung){high.ladder(g,walker.o.position,clock)}walker.o.rotation.y=Math.atan2(-v2.x,-v2.z);walker.o.scale.setScalar(big*(1-u));walker.o.rotation.z=rung?rung.sway*.13:0;high.tick(clock,g,E.altAt(g),current.stars,walker.o,gl.domElement.height,!still&&onRoute>.01&&!after);walker.step(step,Math.min(1,go));
    $('mist').style.opacity=still?0:ease(s,B+.028,B+.044)*(1-ease(s,B+.058,B+.082))*(tall?.86:1);$('mist').style.setProperty('--k',css(current.mist.map(q=>q*255)));$('mist').style.setProperty('--m',(s-B)*900+'px');
    E.FU.show.value=E.pole.material.opacity=ease(s,.80,.86);
    U.time.value=clock;U.reveal.value=ease(t,0,2.6)*62;E.PU.show.value=ease(t,4.6,7);U.lines.value=1-ease(t,2.8,5);U.body.value=ease(t,1.5,3.4);U.rise.value=clamp((t-1.3)/3.7);
    U.sun.value=mix(-.1,current.sunE,ease(t,3.6,LENGTH))+s*.08;
    Y.S.all.value=ease(t,3.6,5.8)*(1-ease(gone,.3,.85));Y.pose(w,x,y,tall);Y.scene.position.y=-gone*4-(1-ease(t,3.6,6.4))*3;
    yeti.o.visible=current.stars>.6&&onRoute>.5&&s<.9;if(yeti.o.visible){yeti.tick(clock);yeti.o.rotation.y=Math.atan2(cam.position.x-yeti.o.position.x,cam.position.z-yeti.o.position.z)*.8}
    Y.tall.value=gl.domElement.height;if(Y.tick(clock,w,follow))gl.shadowMap.needsUpdate=true;
    LOOK.begin(gl);const cloudy=after?1:ease(s,.004,.05)*(1-gone);
    if(after&&after()===false){LOOK.end(gl,Y.cam,1);return}
    gl.clear();LOOK.sky(gl,after?Y.cam:cam,clock,cloudy);gl.render(E.scene,cam);const vis=Y.S.all.value;
    if(vis>.002){gl.clearDepth();LOOK.lod(Y.scene,Y.cam);gl.render(Y.scene,Y.cam)}LOOK.end(gl,vis>.002?Y.cam:null,vis);
  }
  function setSky(day){if(Math.abs(day-lastMix)<.004&&lastMix>=0)return;lastMix=day;const k=day>=1?target:blend(SKIES.pre,target,day);light(k);paintSky(k)}

  const links=[...$('signs').children],cards=[...document.querySelectorAll('#stage .card')],spots=[Y.signs.about,Y.signs.photos,Y.signs.trails];
  // animals and the board: a button follows each one, so it works by mouse, touch and keyboard
  const hunt=[...Object.entries(Y.spots).map(([id,[o,up,size]])=>({id,o,up,size,cam:Y.cam})),{id:'yeti',o:yeti.o,up:.2,size:.36,cam}].map(q=>{const b=document.createElement('button');b.type='button';
    const w=WILD.find(x=>x.id===q.id);b.setAttribute('aria-label',w?'Something is hiding here':'Visitors\' board');b.title=w?'What is that?':'Visitors\' board';b.onclick=()=>w?found(w):location.hash='board';$('spots').append(b);return{...q,b}});
  function found(w){const first=!foundOn(w.id);if(first)try{localStorage.setItem('wild-'+w.id,today())}catch{}
    const n=WILD.filter(x=>foundOn(x.id)).length;toast(w,foundOn(w.id)||today(),first?'You found '+w.the+'!':w.The+' again',w.fact,first?`See your new stamp (${n} of ${WILD.length} found)`:'See your stamps')}
  function toast(w,date,title,text,link){const p=document.createElement('p'),h=document.createElement('b'),a=document.createElement('a');h.textContent=title;p.append(h,text);a.href='#passport';a.textContent=link;
    p.append(a);const box=$('found');box.replaceChildren(stamp(w,date,220),p);box.className='on';clearTimeout(toast.t);toast.t=setTimeout(()=>box.className='',9000)}
  const facts=FACTS.map(([m,a,b])=>{const p=document.createElement('p'),h=document.createElement('b');h.textContent=a;p.append(h,b);$('facts').append(p);return{m,p}});
  const altText=$('alt').firstChild;let shownAlt=0,stamped=false,warm=false;
  function draw(){
    const s=scroll;scrollNow=s;setSky(ease(t,3.4,LENGTH-.4));render(t,s,sx,sy);
    const n=ease(t,3.2,5.2),out=1-ease(s,.006,.045),m=heightAt(s);
    name.style.opacity=n*out;name.style.transform=`translate3d(${-sx*14}px,${(1-n)*H*.12-s*H*1.2}px,0)`;name.style.visibility=n*out<.01?'hidden':'';
    const wo=ease(t,6,7.4)*(1-ease(s,.002,.02));words.style.opacity=wo;words.style.visibility=wo<.01?'hidden':'';
    $('bar').style.opacity=ease(t,5.4,6.8);$('bar').className=s>.012?'solid':'';
    if(still)return;
    // the ruler on the right: heights slide past as you climb
    const busy=1-Math.max(...STOPS.slice(0,3).map(q=>ease(s,scrollFor(q)-.05,scrollFor(q)-.03)*(1-ease(s,scrollFor(q)+.022,scrollFor(q)+.036))));const r=ease(s,.008,.03)*(1-ease(s,.93,.97)),px=H/845;$('ruler').style.opacity=r;
    if(r>0){const rh=$('ruler').clientHeight,mm=Math.round(m);if(mm!==shownAlt){altText.textContent=mm.toLocaleString('en-US');shownAlt=mm}
      const off=rh/2+(m%100)*px;$('ticks').style.backgroundPosition=`right 0 top ${off}px,right 0 top ${off}px`;
      for(const f of facts){const y=rh/2-(f.m-m)*px,o=1-ease(Math.abs(y-rh*.5),rh*.30,rh*.46),near=ease(Math.abs(y-rh*.5),34,62);f.p.style.opacity=o*near*busy;f.p.style.transform=`translateY(${y}px) translateY(-50%)`}}
    const night=current.stars>.6;
    for(const q of hunt){const own=q.cam===Y.cam;let ok=own?Y.S.all.value>.6&&s>.012:yeti.o.visible;
      if(ok){v.copy(q.o.position);v.y+=q.up*(own?1:.5)+(own?Y.scene.position.y:0);const far=v.distanceTo(q.cam.position);v.project(q.cam);const x=(v.x/2+.5)*W,y=(.5-v.y/2)*H,d=q.size*H/(Math.tan(q.cam.fov*Math.PI/360)*far);ok=v.z<1&&d>13&&x>0&&x<W&&y>54&&y<H;
        if(ok){const r=Math.max(48,d*1.15);q.b.style.cssText=`width:${r}px;height:${r}px;transform:translate(${x-r/2}px,${y-r/2}px)`}}
      q.b.hidden=!ok}
    {const b=$('invite'),q=scrollFor(STOPS[0]),o=ease(s,q-.032,q-.014)*(1-ease(s,q+.016,q+.03));b.style.opacity=o;b.style.visibility=o<.02?'hidden':'';if(o>=.02){v.copy(Y.land.host.o.position);v.y+=1.35+Y.scene.position.y;v.project(Y.cam);const half=b.offsetWidth/2+8;b.style.transform=`translate(${clamp((v.x/2+.5)*W,half,W-half)}px,${Math.min((.5-v.y/2)*H,cards[0].offsetTop-14)}px) translate(-50%,-100%)`}}
    thin(s,m);
    // signs and cards
    const V=1-ease(s,B+.024,B+.04);
    links.forEach((a,i)=>{const q=scrollFor(STOPS[i]),o=ease(s,q-(i===2?.10:.066),q-(i===2?.07:.04))*(1-ease(s,q+.034,q+.055))*V;let ok=o>.01;
      if(ok){v.copy(spots[i]);v.y+=Y.scene.position.y;v.project(Y.cam);const x=clamp((v.x/2+.5)*W,a.offsetWidth/2+10,W-a.offsetWidth/2-10),y=clamp((.5-v.y/2)*H,96,H*.62);ok=v.z<1;a.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%) rotate(${[-3,2,-2][i]}deg)`}
      a.style.opacity=ok?o:0;a.style.visibility=ok?'':'hidden'});
    cards.forEach((c,i)=>{const q=i===3?.985:scrollFor(STOPS[i]),o=ease(s,q-.03,q-.012)*(i===3?1:1-ease(s,q+.018,q+.034));if(links[i])links[i].className=o>.5?'on':'';c.style.opacity=o;c.style.visibility=o<.01?'hidden':'visible';c.style.transform=`translateY(${(1-o)*24}px)`});
    if(s>(weak?.95:.88)&&!warm){warm=true;readyToFly('nepal','alps')}
    if(s>.95&&!stamped){stamped=true;try{if(!localStorage.getItem('summit'))localStorage.setItem('summit',today())}catch{}}
    hear();
  }

  // keep it smooth: lower the drawing resolution when frames come slowly, then stop idle movement
  // thin air: frost creeps in from the edges, you breathe faster, and a meter shows what is left of the oxygen
  let puff=0,was=0,said='',iced=false;
  function thin(s,m){const on=ease(s,LEAVE,LEAVE+.02),air=$('air'),o=on*(1-ease(s,.925,.95));air.style.opacity=o;air.style.visibility=o<.02?'hidden':'visible';
    const dt=clamp(clock-was,0,.1);was=clock;if(on<.01){$('frost').style.visibility='hidden';return}
    const hard=ease(m,5400,8600),part=Math.round(HIGH.air(m)*100),text=part+(m>7450?'b':'');
    if(text!==said){said=text;air.querySelector('b').textContent=part+'%';air.querySelector('i').style.transform=`scaleX(${part/100})`;air.querySelector('small').textContent=m>8000?'Death zone. Bottled oxygen on.':m>7450?'Bottled oxygen on.':'';air.classList.toggle('low',m>8000)}
    const cold=ease(m,6300,8700)*(1-.6*ease(s,.905,.95)),f=$('frost');if(!iced){iced=true;f.classList.add('ice')}f.style.visibility=cold>.01?'visible':'hidden';f.style.opacity=cold;
    const before=puff;puff=(puff+dt*mix(.24,.55,hard))%1;f.lastElementChild.style.opacity=(.5-.5*Math.cos(clamp((puff-.45)/.55)*Math.PI*2))*.8;
    const loud=on*mix(.05,.34,hard)*(1-.5*ease(s,.91,.96));if(puff<before)breath(true,loud);else if(before<.45&&puff>=.45)breath(false,loud);
    if(rung&&rung.on>.5&&Math.abs(scroll-read())>.0004){const k=Math.floor(gAt(s)*620);if(k!==rungs){rungs=k;note(1500+(k%3)*140,.22,.035,[1,2.7,4.2])}}
  }

  let slow=0,count=0,calm=still,before=0,useless=0;
  const sharp=k=>{scale=k;size();try{sessionStorage.setItem('sharp',scale)}catch{}};
  // too slow: first fewer effects, then fewer pixels. If fewer pixels don't make it faster, the sharp picture comes back
  function pace(ms){if(ms>250)return;slow+=ms;if(++count<(t<LENGTH?20:30))return;const avg=slow/count,was=before;slow=count=before=0;
    const city=LOOK.lite,least=city?.7:.5;if(!city&&avg>24&&LOOK.slower())return size();if(city&&useless)return;
    if(was&&avg>was*.88){useless=avg;return sharp(Math.min(1,scale/.78))}
    if(avg>(city?30:24)&&scale>least&&avg>useless*1.5){before=avg;return sharp(Math.max(least,scale*.78))}
    if(avg>60&&t>=LENGTH)calm=true}
  function loop(now){
    if(window.RESTING){raf=0;last=0;setTimeout(wake,30);return} // a 3D place is being built: leave it the whole computer
    raf=0;const ms=last?now-last:16;last=now;pace(ms);const dt=Math.min(ms,90)/1000;
    if(audio&&!audio.off&&!indoors()){const y=Y.land.folk.you,[fx,fp]=Y.land.fire,b=scrollFor(CAMP),f=takeover&&!y&&typeof FESTIVAL!=='undefined'&&FESTIVAL.heard;if(f&&clock-f.t<.4)f.kind==='drums'?jatra(clock,f.k):guitar(clock,f.k,true);else guitar(clock,takeover?y?Math.exp(-Math.hypot(y.x-fx,y.p-fp)/5):0:ease(scroll,b-.09,b-.01)*(1-ease(scroll,b+.03,b+.055)))}
    if(takeover){clock+=dt;t=LENGTH;takeover(dt);wake();return}
    if(t<LENGTH)t=Math.min(LENGTH,t+dt);if(!calm)clock+=dt;
    const k=1-Math.exp(-dt*3),idle=calm?0:1;sx+=((mx+Math.sin(clock*.23)*.3*idle)-sx)*k;sy+=((my+Math.sin(clock*.17)*.2*idle)-sy)*k;
    const goal=read(),gap=goal-scroll,most=(.075+Math.abs(gap)*1.6)*Math.min(dt,.05);scroll+=clamp(gap*(1-Math.exp(-dt*5)),-most,most); // glide: a big flick or a slow frame never throws you up the mountain
    if(Math.abs(goal-scroll)<.0002)scroll=goal;
    draw();if(t<LENGTH||!calm||scroll!==goal)wake();
  }
  // walking and games borrow the scene: they get called each frame instead of the climb
  let takeover=null;
  window.WORLD={get audio(){return audio},indoors,Y,E,gl,weak,phone,still,note,play,get real(){return !!audio?.buf.plane},mood(q){if(audio){audio.mood=q;hear()}},get clock(){return clock},get w(){return W},get h(){return H},get stars(){return current.stars},sky:()=>current,skyMode:()=>mode,hour:clockHour,
    // some festivals are best at night. The visitor's own choice of sky comes back afterwards
    skyFor(m){if(m){kept??=mode;mode=m}else if(kept!==null){mode=kept;kept=null}else return;skyButton();changeSky()},
    SKIES,BLEND:blend,
    // dusk('gold','night',.5) mixes two skies. dusk({...}) takes a finished one, as the real night sky makes it (nightsky.js)
    dusk(a,b,t){led=a?typeof a==='object'?a:blend(SKIES[a],SKIES[b],t):null;target=led||skyNow();lastMix=-1;setSky(1)},take(fn){if(led&&!fn){led=null;target=skyNow();lastMix=-1}takeover=fn;if(fn){t=LENGTH;stage.className='';setSky(1)}else{size();scroll=read();setSky(1);paintSky(current);draw()}rest()},taken:()=>takeover,step:dt=>{clock+=dt;takeover?.(dt)},
    frame(after,follow){scrollNow=0;hear();render(LENGTH,0,0,0,after,follow)},found:id=>found(WILD.find(w=>w.id===id)),
    visited(id){const v=VISITS.find(q=>q.id===id);if(!v||beenTo(id))return;try{localStorage.setItem('been-'+id,today())}catch{}toast(v,today(),'New stamp: '+v.name,v.line+'.','See your passport')}};
  const read=()=>still?0:clamp(scrollY/Math.max(1,$('open').offsetHeight-H));
  const reading=()=>!$('sheet').hidden;
  const wake=()=>{if(!raf&&seen&&!document.hidden&&!window.HOLD&&!reading())raf=requestAnimationFrame(loop)};
  const rest=()=>{last=0;wake()};

  SNAP=(s,sky,w,h)=>{ // photograph one place under one sky
    const keep=[current,Y.S.all.value];size(w,h,1);const k=sky?SKIES[sky]:target;light(k);cam.fov=Y.cam.fov=w/h>2?26:36;cam.updateProjectionMatrix();Y.cam.updateProjectionMatrix();render(LENGTH,s,0,0);
    const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,h*.62);k.sky.forEach((x,i)=>q.addColorStop([0,.4,.7,1][i],css(x)));g.fillStyle=q;g.fillRect(0,0,w,h);
    if(k.stars){let r=5;const n=()=>(r=r*16807%2147483647)/2147483647;g.fillStyle='#fffaf0';for(let i=0;i<150;i++){g.globalAlpha=.3+n()*.7;g.beginPath();g.arc(n()*w,n()*h*.5,.5+n()*1.1,0,7);g.fill()}g.globalAlpha=1;g.drawImage($('moon'),w*.12,h*.09,h*.13,h*.13)}
    g.drawImage(canvas,0,0,w,h);light(keep[0]);size();draw();return c};

  changeSky=()=>{target=led||skyNow();lastMix=-1;pageColours();if(takeover)setSky(1);else draw();wake()};
  if(still)flat();
  size();pageColours();stage.className='';draw();
  new ResizeObserver(()=>{if(stage.clientWidth!==W||stage.clientHeight!==H){size();if(!takeover)draw()}}).observe(stage);
  window.addEventListener('sheet',rest);setInterval(()=>{if(mode==='auto'&&!reading())changeSky()},120000);
  window.dispatchEvent(new Event('world'));
  if(!still){
    addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;wake()}},{passive:true});
    addEventListener('scroll',wake,{passive:true});document.addEventListener('visibilitychange',rest);
    const io=new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen)rest()});io.observe(stage);wake();
    // a phone that runs short of memory takes the 3D picture away for a moment: show the still one, then carry on where you were
    let gone=0;const P=$('poster').style;canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();P.cssText='opacity:1;visibility:visible;transition:none';clearTimeout(gone);gone=setTimeout(()=>{P.cssText='';fallback()},9000)});
    canvas.addEventListener('webglcontextrestored',()=>{if(dead)return;clearTimeout(gone);gl.shadowMap.needsUpdate=true;light(current);size();if(!takeover)draw();P.cssText='';rest()});
  }
  // straight to one height on the climb, from anywhere on the site
  window.climbTo=(m,quiet)=>{if(still)return;let q=scrollFor(m);if(m>=TOP)q=.985;else if(m>CAMP)for(q=LEAVE;q<PEAK_AT&&heightAt(q)<m;)q+=.001;
    const go=()=>{scrollTo({top:($('open').offsetHeight-stage.clientHeight)*q,behavior:'instant'});scroll=q;t=LENGTH;if(!takeover)draw();rest()};
    if(typeof WALK!=='undefined'&&WALK.on){WALK.exit();setTimeout(go,650);return}if(quiet)return go();
    const e=$('open').firstElementChild;e.animate([{opacity:1},{opacity:0}],{duration:260,fill:'forwards'}).finished.then(a=>{go();a.cancel();e.animate([{opacity:0},{opacity:1}],{duration:520})})};
  $('again').onclick=()=>{scrollTo({top:0,behavior:'instant'});scroll=0;t=0;rest()};
  // lets a test show one exact moment
  window.showMoment=(a,b=0,sky,time=3)=>{t=a;scroll=b;clock=time;if(sky){mode=sky;skyButton();target=skyNow();lastMix=-1;pageColours()}sx=sy=0;draw()};
  window.poster=()=>{size(1600,1000,1);light(SKIES.gold);render(LENGTH,0,0,0);v.copy(top).project(cam);return[canvas.toDataURL('image/webp',.84),v.x/2+.5,.5-v.y/2]};
}

$('skyBtn').onclick=()=>{kept=null;mode=MODES[(MODES.indexOf(mode)+1)%MODES.length];try{localStorage.setItem('sky',mode)}catch{}skyButton();changeSky()};
$('hint').onclick=e=>{e.preventDefault();scrollTo({top:still||dead?$('end').offsetTop:($('open').offsetHeight-stage.clientHeight)*scrollFor(2600),behavior:still?'auto':'smooth'})};
skyButton();drawMoon();setTimeout(shootStar,6000);
// phones get a lighter copy of the same mountains
const s=document.createElement('script');s.src=weak?'terrain-lite.js':'terrain.js';s.onerror=fallback;
s.onload=()=>start().catch(e=>{console.error(e);fallback()}).then(()=>openPage());
// search engines get the still version, the same words and links: their test browser gives up on the 3D (2026-12-31)
const crawler=/Googlebot|Google-InspectionTool|bingbot/i.test(navigator.userAgent);
if(window.THREE&&!crawler)document.head.append(s);else fallback();
}
