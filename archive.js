// The Photos page: every photo and clip, by trip, in the order the trips happened. Loaded by photos() in pages.js.
// Names, dates and places come from HIKES in pages.js. No captions here on purpose: nothing Subash didn't say.
// PICS: 'file width height colour' for each picture, in time order. A name that ends in -v is a clip. In archive/ each has -t (small), -m (middle) and the full one; clips also have .mp4 and a small -s.mp4.
// The phone photos carry no time or GPS any more, so their order inside a trip is the best guess and the dot on the globe is the trip's.
// SCENES: the pictures that open one after the other while you scroll. Three in a list stand side by side, on a phone only the first one shows.
{
const PICS={
  gosaikunda:["gosaikunda-phone-15 1446 1920 6a6c67","gosaikunda-phone-17 1920 1446 89877e","gosaikunda-phone-18 1446 1920 6a6c7b","gosaikunda-phone-21 1920 1424 7c7c7a","gosaikunda-phone-22 1920 1446 757a89","gosaikunda-phone-24 1920 1446 898985","gosaikunda-phone-28 1920 1446 747684","gosaikunda-phone-31 1920 1424 b0afac","gosaikunda-phone-39 1446 1920 8f857b","gosaikunda-phone-42 1446 1920 808177","gosaikunda-phone-47 1446 1920 758da9","gosaikunda-phone-48 1446 1920 727363","gosaikunda-phone-55 1920 1446 62717f"],
  amayangri:["amayangri-phone-11 1446 1920 5a5251","nepal-jan2025-j063243-v 720 960 5a5051","nepal-jan2025-j064836-v 720 1280 606062","nepal-jan2025-j064836-190 1080 1920 616265","amayangri-phone-10 1440 1920 6d7075","amayangri-phone-07 1440 1920 72727f","nepal-jan2025-phone-08 1440 1920 848188","nepal-jan2025-phone-06 1920 1446 6f716f","nepal-jan2025-phone-05 1446 1920 797668","amayangri-snap-154 1080 1920 646f7f","nepal-jan2025-phone-02 1446 1920 546a87","nepal-jan2025-j075407-95 1080 1920 51667e","amayangri-a075-105-v 720 1280 4c6078","amayangri-a075-127 1080 1920 52667f","amayangri-a075-139 1080 1920 4e6178","amayangri-a075-156 1080 1920 475f7b","amayangri-phone-03 1446 1920 4a515d","amayangri-phone-04 1446 1920 3d597b","amayangri-a080-048 1080 1440 6d7077","nepal-jan2025-j080658-30 1080 1440 606269","nepal-jan2025-j080658-v 720 960 6a686c"],
  sailung:["sailung-e3-009 1920 1080 838890","sailung-e3-026 1920 1080 838486","sailung-e3-041 1920 1080 7d7f80","sailung-e3-240 1920 1080 7a7b6f","sailung-e3-250-v 1280 720 6c6b6c","sailung-e3-332-v 1280 720 6e7a63","sailung-e3-342 1920 1080 6f7c64","sailung-e3-357 1920 1080 7a7b74","sailung-phone-150 963 1280 a0a7b1","sailung-phone-149 963 1280 60708a","sailung-e3-372 1920 1080 4c4c63","sailung-e4-120 1440 810 707471","sailung-e4-142 1440 810 84898c","sailung-e4-187 1440 810 888889","sailung-e4-296 1440 810 989a9b","sailung-e4-360-v 1280 720 989a9d","sailung-e4-426 1440 810 949690","sailung-phone-133 1204 1600 9c9aab","sailung-phone-129 1204 1600 9fa2a1","sailung-phone-125 1600 1204 898e8c","sailung-phone-102 1204 1600 93a16e","sailung-phone-099 1204 1600 93a26c","sailung-phone-098 1204 1600 727265","sailung-phone-076 1600 1204 98a67e","sailung-phone-053 963 1280 878c7c","sailung-phone-038 963 1280 999d77","sailung-phone-034 963 1280 aeb597","sailung-phone-031 963 1280 808169","sailung-phone-027 963 1280 9fa68e","sailung-phone-012 963 1280 919380","sailung-phone-010 963 1280 838468","sailung-phone-008 963 1280 969984"],
  tegernsee:["tegernsee-2107-20 1920 1080 656e6a","tegernsee-2108-14 1920 1080 70796d","tegernsee-2112-v 1280 720 5a6267","tegernsee-2112-20 1920 1080 596265","tegernsee-2122-35 1920 1080 6b7364","tegernsee-2124-32 1920 1080 6d7f8e","tegernsee-2125-09 1920 1080 66716a","tegernsee-2125-42 1920 1080 4c6266"],
  schoenfeld:["schoenfeldhuette-2133-v 1280 720 79786e","schoenfeldhuette-2133-30 1920 1080 74756b","schoenfeldhuette-2135-v 1280 720 777f81","schoenfeldhuette-2135-25 1920 1080 757d7f","schoenfeldhuette-2137-v 1280 720 6e7271","schoenfeldhuette-2137-47 1920 1080 6d7271","schoenfeldhuette-2142-v 1280 720 727b89","schoenfeldhuette-2142-50 1920 1080 727b86","schoenfeldhuette-2143-10 1920 1080 7a7d79","schoenfeldhuette-2149-v 1280 720 788288","schoenfeldhuette-2149-30 1920 1080 7b858a","schoenfeldhuette-2150-v 1280 720 7c8683","schoenfeldhuette-2150-40 1920 1080 6f7975"],
  mittenwald:["mittenwald-2203-23 1920 1080 7c8089","mittenwald-2208-30 1920 1080 6c7853","mittenwald-2221-v 1280 720 747c79","mittenwald-2221-20 1920 1080 717976","mittenwald-2226-13 1920 1080 7b807d","mittenwald-2245-v 1280 720 7b8a8d","mittenwald-2245-34 1920 1080 758487"],
  herzogstand:["herzogstand-2282-07 1920 1080 717370","herzogstand-2285-v 1280 720 7e8183","herzogstand-2285-59 1920 1080 7c8081","herzogstand-2288-87 1920 1080 7e8488","herzogstand-2290-60 1920 1080 6c6e67","herzogstand-2296-v 1280 720 6d7274","herzogstand-2296-50 1920 1080 6e7373","herzogstand-2298-v 1280 720 758592","herzogstand-2298-13 1920 1080 798892","herzogstand-2299-v 1280 720 70747a","herzogstand-2299-11 1920 1080 71767a","herzogstand-2299-57 1920 1080 787e88"],
  schrecksee:["schrecksee-phone-00 1920 1424 8b948a","schrecksee-2349-24 1920 1080 5d6844","schrecksee-2353-v 1280 720 656a64","schrecksee-2373-19 1920 1080 666a66","schrecksee-2384-11 1920 1080 656d5f","schrecksee-2390-v 1280 720 656864","schrecksee-2390-43 1920 1080 686c67","schrecksee-2390-71 1920 1080 646661","schrecksee-2401-v 1280 720 717370","schrecksee-2401-42 1920 1080 6f716c","schrecksee-2403-40 1920 1080 748463","schrecksee-2408-v 1280 720 787965","schrecksee-2408-13 1920 1080 7b7f67","schrecksee-2413-23 1920 1080 63695a"],
  seebensee:["austria-phone-01 1920 1446 82827c","austria-2549-20 1920 955 6e716f","austria-2557-14 1920 1080 5d5e56","austria-2574-v 1280 720 6b6d6b","austria-2574-24 1920 1080 6d6f6d"],
  soinsee:["soinsee-2652-28 1920 1080 595f47","soinsee-2662-10 1920 1080 5c7892","soinsee-2665-v 1280 720 69757c","soinsee-2665-45 1920 1080 67757d","soinsee-2668-v 1280 720 5e676b","soinsee-2668-15 1920 1080 60696d","soinsee-2680-v 1280 720 55728a","soinsee-2680-33 1920 1080 59768a","soinsee-2683-30 1920 1080 5b8783"],
  catania:["sicily-2714-10 1920 1080 393134","sicily-2723-49 1920 1080 36322d","sicily-2724-06 1920 1080 7e7672","sicily-2728-11 1920 1080 7d8487","sicily-2733-26 1920 1080 767f89","sicily-2736-09 1920 1080 7d746f","sicily-2738-v 1280 720 77818c","sicily-2738-16 1920 1080 747d86","sicily-2739-v 1280 720 717982","sicily-2739-23 1920 1080 6c757c","sicily-2739-70 1920 1080 656c72","sicily-2741-39 1920 1080 727c84","sicily-2743-v 1280 720 6a7480","sicily-2743-32 1920 1080 6e7781","sicily-2744-09 1920 1080 686c6f","sicily-2745-v 1280 720 787a7e","sicily-2745-16 1920 1080 77797c","sicily-2751-50 1920 1080 6f6d6b","sicily-2755-13 1920 1080 7b7d7f","sicily-2756-05 1920 1080 757a80","sicily-2757-27 1920 1080 787675","sicily-2762-v 1280 720 7d8794","sicily-2762-09 1920 1080 757f8b","sicily-2762-61 1920 1080 7d8691","sicily-2772-v 1280 720 717c89","sicily-2775-v 1280 720 7a8088","sicily-2775-61 1920 1080 83888b","sicily-phone-10 1920 1446 87807d","sicily-phone-11 1446 1920 6184a2","sicily-phone-12 1446 1920 5c7b97","sicily-ride-boardwalk 1920 1080 707276","sicily-ride-boardwalk-v 1280 720 727479","sicily-ride-long-v 1280 720 9e9386","sicily-ride-sea 1920 1080 9d9282","sicily-2778-38 1920 1080 6e8398","sicily-2780-74 1920 1080 656f77","sicily-2780-124 1920 1080 6e7374","sicily-2783-v 1280 720 5c6269","sicily-2783-129 1920 1080 595e64","sicily-2788-v 1280 720 383b3e","sicily-2788-33 1920 1080 393d3d","sicily-2791-09 1920 1080 48453f","sicily-2792-24 1920 1080 5a5656","sicily-2793-13 1920 1080 655c47","sicily-2794-30 1920 1080 424446","sicily-phone-08 1446 1920 574738","sicily-phone-09 1446 1920 7d655c"]
};
const SCENES={
  gosaikunda:['gosaikunda-phone-17','gosaikunda-phone-28',['gosaikunda-phone-39','gosaikunda-phone-18','gosaikunda-phone-15'],'gosaikunda-phone-55'],
  amayangri:['amayangri-wide-12',['nepal-jan2025-j064836-v','nepal-jan2025-phone-08','nepal-jan2025-j080658-v'],'amayangri-wide-05',['amayangri-a075-105-v','nepal-jan2025-phone-02','amayangri-snap-154'],'amayangri-wide-04'],
  sailung:['sailung-e3-009','sailung-e3-372',['sailung-phone-053','sailung-phone-102','sailung-phone-008'],'sailung-e4-187','sailung-phone-076'],
  tegernsee:['tegernsee-2124-32','tegernsee-2108-14','tegernsee-2112-v','tegernsee-2125-42'],
  schoenfeld:['schoenfeldhuette-2135-25','schoenfeldhuette-2142-v','schoenfeldhuette-2149-30','schoenfeldhuette-2150-40'],
  mittenwald:['mittenwald-2226-13','mittenwald-2203-23','mittenwald-2208-30','mittenwald-2245-v'],
  herzogstand:['herzogstand-2288-87','herzogstand-2290-60','herzogstand-2298-v','herzogstand-2299-57'],
  schrecksee:['schrecksee-2349-24','schrecksee-2384-11','schrecksee-2390-v','schrecksee-2403-40'],
  seebensee:['austria-2574-24','austria-2549-20','austria-2557-14'],
  soinsee:['soinsee-2652-28','soinsee-2662-10','soinsee-2665-45','soinsee-2668-v'],
  catania:['sicily-2743-32','sicily-2739-23','sicily-2762-61','sicily-ride-long-v','sicily-2788-33']};
// the picture for the slice at the top of the page
const COVER={gosaikunda:'gosaikunda-phone-28',amayangri:'nepal-jan2025-phone-02',sailung:'sailung-phone-008',tegernsee:'tegernsee-2124-32',schoenfeld:'schoenfeldhuette-2150-40',mittenwald:'mittenwald-2203-23',herzogstand:'herzogstand-2298-13',schrecksee:'schrecksee-2390-71',seebensee:'austria-2557-14',soinsee:'soinsee-2665-45',catania:'sicily-2743-32'};

const day=h=>Date.parse((/^\d/.test(h.short)?'':'1 ')+h.short),dir='archive/',clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),soft=k=>k*k*(3-2*k);
const mouse=matchMedia('(hover:hover) and (pointer:fine)').matches,thrifty=!!navigator.connection?.saveData;
const TRIPS=HIKES.filter(h=>PICS[h.id]).sort((a,b)=>day(a)-day(b)).map(h=>({h,id:h.id,year:h.short.slice(-4),list:PICS[h.id].map(s=>{const[n,w,ht,c]=s.split(' ');return{n,w:+w,ht:+ht,r:w/ht,c:'#'+c,clip:n.endsWith('-v')}})}));
let n0=0;for(const t of TRIPS)for(const p of t.list){p.t=t;p.i=n0++}
const ALL=TRIPS.flatMap(t=>t.list),clips=l=>l.filter(p=>p.clip).length;
const some=(n,a)=>n+' '+a+(n===1?'':'s'),count=l=>[some(l.length-clips(l),'photo'),clips(l)&&some(clips(l),'clip')].filter(Boolean).join(' and ');
const says=p=>(p.clip?'Clip':'Photo')+' from '+p.t.h.name+', '+p.t.h.when;
const film=(p,small)=>{const v=make('video',{muted:true,loop:true,playsInline:true,preload:'auto',src:dir+p.n+(small?'-s':'')+'.mp4'});v.setAttribute('muted','');v.setAttribute('aria-hidden','true');return v};
const mark='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>';

/* ---------- one picture, as large as the screen ---------- */
function lens(start){
  const box=make('dialog',{id:'lens'}),row=make('div',{className:'strip',tabIndex:0}),trip=make('b',{}),info=make('span',{}),nr=make('span',{className:'nr'}),globe=make('a',{textContent:'On the globe'}),reel=make('div',{className:'reel'});
  row.setAttribute('aria-label','Photos and clips. Swipe or use the arrow keys');box.setAttribute('aria-label','Photos and clips');
  const figs=ALL.map(p=>{const f=make('figure',{});f.style.setProperty('--c',p.c);return f});row.append(...figs);
  let at=-1,shown=null,done=false;
  const fill=k=>{const f=figs[k],p=ALL[k];if(!f||f.firstChild)return;const s=make('img',{src:dir+p.n+'-m.webp',alt:says(p),width:p.w,height:p.ht,decoding:'async'});f.append(s);if(!p.clip){const im=new Image;im.onload=()=>{s.src=im.src};im.src=dir+p.n+'.webp'}};
  const moving=(k,on)=>{const f=figs[k];if(!f||!ALL[k].clip)return;const v=f.querySelector('video');if(!on){v?.remove();return}if(v)return;const q=film(ALL[k],innerWidth<700||thrifty);q.controls=calm;if(!calm)q.autoplay=true;q.onplaying=()=>q.classList.add('on');if(calm)q.classList.add('on');f.append(q);if(!calm)q.play().catch(()=>{q.controls=true;q.classList.add('on')})};
  const now=k=>{if(k===at||!ALL[k])return;moving(at,false);at=k;const p=ALL[k],t=p.t;for(const q of[k,k+1,k-1])fill(q);for(let q=0;q<figs.length;q++)if(Math.abs(q-k)>4)figs[q].replaceChildren();moving(k,true);
    trip.textContent=t.h.name;info.textContent=t.h.when+', '+t.h.where;nr.textContent=(t.list.indexOf(p)+1)+' of '+t.list.length;globe.href='#map-'+t.id;
    if(shown!==t){shown=t;reel.replaceChildren(...t.list.map(q=>{const b=make('button',{type:'button',onclick:()=>go(q.i)},make('img',{src:dir+q.n+'-t.webp',alt:says(q),loading:'lazy',width:Math.round(q.r*54),height:54}));b.p=q;b.style.background=q.c;return b}))}
    for(const b of reel.children)if(b.p===p){b.setAttribute('aria-current','true');reel.scrollTo({left:b.offsetLeft-reel.clientWidth/2+b.offsetWidth/2,behavior:calm?'instant':'smooth'})}else b.removeAttribute('aria-current')};
  const go=k=>{k=(k+ALL.length)%ALL.length;const far=Math.abs(k-at)>1||calm;if(far)now(k);row.scrollTo({left:k*row.clientWidth,behavior:far?'instant':'smooth'})};
  const b=(t,l,f,c)=>{const e=make('button',{type:'button',className:c,textContent:t,onclick:f});e.setAttribute('aria-label',l);return e};
  box.append(row,make('div',{className:'foot'},make('p',{},trip,info),globe,nr),reel,b('‹','Previous',()=>go(at-1),'prev'),b('›','Next',()=>go(at+1),'next'),b('×','Close',()=>box.close(),'shut'));
  box.onkeydown=e=>{e.stopPropagation();const s={ArrowRight:1,ArrowLeft:-1}[e.key];if(s){e.preventDefault();go(at+s)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();go(e.key==='Home'?ALL[at].t.list[0].i:ALL[at].t.list.at(-1).i)}};
  row.onscroll=()=>{const x=row.scrollLeft/row.clientWidth;if(Math.abs(x-Math.round(x))<.35)now(Math.round(x))};
  row.onclick=e=>{if(!e.target.closest('img,video'))box.close()};
  const re=new ResizeObserver(()=>{if(at>=0)row.scrollTo({left:at*row.clientWidth,behavior:'instant'})});
  // the back button of a phone closes the picture, not the page
  let pushed=false,moved=false;try{history.pushState({lens:1},'');pushed=true}catch{}
  const back=e=>{e.stopImmediatePropagation();pushed=false;box.close()},off=()=>{pushed=false;moved=true;box.close()};
  addEventListener('popstate',back,{capture:true,once:true});addEventListener('hashchange',off);globe.addEventListener('click',()=>{removeEventListener('popstate',back,{capture:true})});
  box.onclose=()=>{if(done)return;done=true;re.disconnect();removeEventListener('popstate',back,{capture:true});removeEventListener('hashchange',off);const p=ALL[at];box.remove();
    // first the history, then the scroll: the page writes the trip into the address as it scrolls
    const show=()=>{const el=document.querySelector('.archive [data-i="'+p.i+'"]');if(el){el.focus({preventScroll:true});el.scrollIntoView({block:'center'})}};
    if(pushed){addEventListener('popstate',e=>{e.stopImmediatePropagation();show()},{capture:true,once:true});history.back()}else if(!moved)show()};
  document.body.append(box);box.showModal();now(start);row.scrollTo({left:start*row.clientWidth,behavior:'instant'});re.observe(row);row.focus()}

/* ---------- the page ---------- */
let stop=null;
window.ARCHIVE=(box,first)=>{
  stop?.();const sheet=document.getElementById('sheet'),ac=new AbortController,on=(el,e,f)=>el.addEventListener(e,f,{signal:ac.signal,passive:true});let raf=0,H=1,cur=null,ready=false;
  const mine=matchMedia('(max-aspect-ratio:1)'),el={};
  // the slices: one for each trip
  const top=e=>e.getBoundingClientRect().top-sheet.getBoundingClientRect().top+sheet.scrollTop,jump=t=>{const y=top(t.sec),go=()=>sheet.scrollTo({top:y+1,behavior:'instant'});if(calm){go();return}box.animate([{opacity:1},{opacity:0}],{duration:170,fill:'forwards'}).finished.then(a=>{go();draw();a.cancel();box.animate([{opacity:0},{opacity:1}],{duration:420})})};
  const slices=make('nav',{className:'slices'},...TRIPS.map((t,k)=>{const p=t.list.find(q=>q.n===COVER[t.id])||t.list[0],b=make('button',{type:'button',onclick:()=>jump(t)},make('img',{src:dir+p.n+'-t.webp',srcset:`${dir+p.n}-t.webp ${Math.round(270*p.r)}w, ${dir+p.n}-m.webp ${Math.round(540*p.r)}w`,sizes:p.r>1?'(max-width:800px) 100vw, 90vh':'(max-width:800px) 100vw, 40vh',alt:'',decoding:'async'}),make('span',{},make('b',{textContent:t.h.name}),make('i',{textContent:t.h.short})));b.style.background=p.c;b.style.setProperty('--k',k);return b}));
  slices.setAttribute('aria-label','Trips');
  // the trips
  for(const t of TRIPS){
    const names=SCENES[t.id]||[],look=n=>t.list.find(p=>p.n===n)||{n,clip:n.endsWith('-v')};
    t.layers=names.map(x=>{const ps=[].concat(x).map(look),l=make('div',{className:'layer'+(ps.length>1?' three':'')},...ps.map(p=>{const c=make('div',{className:'cell'});c.p=p;return c}));return{l,cells:[...l.children]}});
    t.say=make('div',{className:'say'},t.big=make('h3',{textContent:t.h.name}),make('p',{textContent:t.h.when}),make('p',{textContent:t.h.where}));
    t.big.style.setProperty('--len',Math.max(7,t.h.name.length));
    t.stage=make('div',{className:'stage'},...t.layers.map(x=>x.l),make('div',{className:'shade'}),t.say);
    t.run=make('div',{className:'run'},t.stage);t.run.style.setProperty('--n',calm?0:t.layers.length-1);
    t.sec=make('section',{},t.run,make('div',{className:'desk'},make('p',{textContent:count(t.list)}),make('a',{href:'#trail-'+t.id,textContent:t.h.city?'Read about the trip':'Read about the hike'}),make('a',{href:'#map-'+t.id,textContent:'See it on the globe'})),
      make('div',{className:'wall'+(t.list.filter(p=>p.r>1).length>t.list.length*.8?' flat16':'')},...t.list.map(p=>{const w=k=>Math.round(k*p.r),b=make('button',{type:'button',onclick:()=>lens(p.i)},make('img',{loading:'lazy',decoding:'async',alt:'',width:w(270),height:270,sizes:`(max-width:800px) ${Math.round(Math.min(94,p.r*48))}vw, ${w(290)}px`,srcset:`${dir+p.n}-t.webp ${w(270)}w, ${dir+p.n}-m.webp ${w(540)}w`,src:dir+p.n+'-t.webp'}));b.setAttribute('aria-label',says(p));b.dataset.i=p.i;b.style.cssText=`--r:${p.r.toFixed(3)};background:${p.c}`;b.p=p;if(p.clip){b.className='clip';b.insertAdjacentHTML('beforeend',mark)}return b})));
    t.sec.setAttribute('aria-label',t.h.name)}
  // the strip along the bottom: one piece for each trip, as long as it has pictures
  const label=make('p',{}),bits=TRIPS.map((t,k)=>{const b=make('button',{type:'button',onclick:()=>jump(t)},make('i',{}));b.setAttribute('aria-label',t.h.name+', '+t.h.when);b.title=t.h.name;b.style.flexGrow=6+t.list.length;if(!k||TRIPS[k-1].year!==t.year)b.dataset.year=t.year.slice(2);return b}),bar=make('nav',{className:'when'},label,make('div',{},...bits));bar.setAttribute('aria-label','Jump to a trip');
  box.replaceChildren(slices,...TRIPS.map(t=>t.sec),make('div',{className:'fin'},make('a',{className:'go',href:'#map',textContent:'See every trip on the globe'}),make('a',{className:'go plain',href:'#trails',textContent:'Open Trails'})),bar);

  // clips in the wall: under the mouse, or on a phone the one in the middle of the screen
  let playing=null;const play=b=>{if(playing===b)return;const old=playing;playing=b;if(old){old.querySelector('video')?.remove();old.classList.remove('on')}if(!b||calm||thrifty)return;const v=film(b.p,true);v.onplaying=()=>b.classList.add('on');b.append(v);v.play().catch(()=>{if(playing===b)play(null)})};
  const cb=[...box.querySelectorAll('.wall .clip')];if(mouse)for(const b of cb){on(b,'pointerenter',()=>play(b));on(b,'pointerleave',()=>playing===b&&play(null));on(b,'focus',()=>b.matches(':focus-visible')&&play(b));on(b,'blur',()=>playing===b&&play(null))}
  const mid=new IntersectionObserver(es=>{for(const e of es)e.target.mid=e.isIntersecting;play(cb.find(b=>b.mid)||null)},{root:sheet,rootMargin:'-30% 0px -30% 0px',threshold:.6});if(!mouse)cb.forEach(b=>mid.observe(b));

  const put=x=>{if(x.full)return;x.full=1;x.cells.forEach((c,k)=>{if(k&&mine.matches){x.full=0;return}if(c.firstChild)return;const i=make('img',{alt:'',decoding:'async',src:dir+c.p.n+'.webp'});i.onload=()=>c.classList.add('in');c.style.backgroundImage=`url(${dir+c.p.n}-t.webp)`;c.append(i)})};
  const roll=(x,go)=>{if(x.go===go||calm||thrifty)return;x.go=go;x.cells.forEach((c,k)=>{if(!c.p.clip)return;let v=c.querySelector('video');if(!go){v?.remove();return}if(k&&mine.matches)return;v=film(c.p,mine.matches||c.parentNode.children.length>1);v.onplaying=()=>v.classList.add('on');c.append(v);v.play().catch(()=>v.remove())})};
  const size=()=>{H=sheet.clientHeight;for(const t of TRIPS){t.top=top(t.sec);t.end=t.top+t.sec.offsetHeight;t.long=t.run.offsetHeight-t.stage.offsetHeight}};
  function draw(){raf=0;if(!box.isConnected){stop?.();return}const y=sheet.scrollTop;let here=null;
    for(const[k,t]of TRIPS.entries()){
      const near=y+H*1.6>t.top&&y<t.top+t.run.offsetHeight+H*.3,part=clamp((y-t.top+H*.4)/(t.end-t.top));bits[k].style.setProperty('--p',part.toFixed(3));if(y+H*.5>=t.top&&y+H*.5<t.end)here=t;
      if(!near){if(t.near){t.near=false;for(const x of t.layers){roll(x,false);x.full=0;for(const c of x.cells){c.replaceChildren();c.classList.remove('in')}}}continue} // big pictures are let go again, phones are short of memoryt.near=true;
      const n=t.layers.length,q=t.long>0?clamp((y-t.top)/t.long)*(n-.65):0,seen=y+H*.75>t.top&&y<t.top+t.run.offsetHeight-H*.35;
      t.layers.forEach((x,i)=>{const k=i?soft(clamp((q-i+.8)/.7)):1,over=i<n-1?soft(clamp((q-i+.2)/.7)):0;if(i<q+2)put(x);
        const s=x.l.style;s.visibility=k>0&&over<1?'':'hidden';roll(x,seen&&k>.3&&over<.8);if(k<=0||over>=1)return;
        s.clipPath=k<1?`inset(${(50*(1-k)).toFixed(2)}% ${(14*(1-k)).toFixed(2)}%)`:'';s.opacity=(1-.65*over).toFixed(3);s.setProperty('--z',(1.02+.16*(1-k)+.05*clamp(q-i+.8,0,2)).toFixed(4));s.setProperty('--x',(22+56*clamp((q-i+.8)/1.7)).toFixed(1)+'%')});
      t.big.style.transform=`scale(${(1-.5*soft(clamp(q/.8))).toFixed(4)})`}
    bar.classList.toggle('on',y>H*.55);bar.classList.toggle('quiet',!!here&&y<here.top+here.run.offsetHeight-H*.6);if(here!==cur){cur=here;bits.forEach((b,k)=>TRIPS[k]===here?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));label.replaceChildren(...(here?[make('b',{textContent:here.h.name}),' '+here.h.when]:[]));
      if(ready)try{history.replaceState(null,'','#photos'+(here?'-'+here.id:''))}catch{}}} // so the back button comes back to this trip
  const wake=()=>{if(!raf)raf=requestAnimationFrame(draw)},ro=new ResizeObserver(()=>{size();wake()});
  on(sheet,'scroll',wake);on(window,'hashchange',()=>{if(!box.isConnected)stop?.()});ro.observe(box);ro.observe(sheet);
  stop=()=>{ac.abort();ro.disconnect();mid.disconnect();cancelAnimationFrame(raf);stop=null};
  size();const t=TRIPS.find(q=>q.id===first);if(t)sheet.scrollTop=t.top+1;draw();ready=true;
};
}
