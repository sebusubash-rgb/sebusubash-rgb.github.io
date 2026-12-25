// © 2026 Subash Hamal. All rights reserved, see LICENSE.txt
// The story: the tea lady's prayer flags are torn. You collect the five colours all over Nepal, have them sewn together, and hang them where her father always did.
// Everybody in it is made up, and so are the jobs. The places, the trail and the heights are the real ones of the other files.
// True, looked up: the order of the colours and what they stand for, that flags are printed with carved wooden blocks, that they stay off the ground,
// that old strings may fade beside new ones, clockwise around a stupa, the cord a lama ties, juniper smoke at the stone altar of base camp, two nights in Namche and Dingboche.
// TALE is only data: chapters with steps. A step is one of
//   talk: walk up to somebody and listen      use: touch something the place already has      find: collect things      chase: something runs away
//   carry: bring it without spilling          game: a small thing to do with one button      ask: a question             night: sleep    go: on to the next place
// at: [x,p] in the place, or ['stop',metres,side] on the long walks. Nobody can get stuck: "Take me there" and "Skip this job" always work.
const STORY=window.STORY=(()=>{
  const W=window.WORLD,K=PLACES.kit,L=W.Y.land,{V,kin,mat4,bake,stuff,box,cyl,cone,ball}=K,{sin,cos,abs,min,max,PI,hypot,atan2,round}=Math;
  const el=(tag,props={},...kids)=>{const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e},clamp=(x,a=0,b=1)=>min(b,max(a,x)),you=WALK.you;
  const FIVE=[['blue','#2f62b5','the sky'],['white','#f4f1ea','the wind'],['red','#c93a2e','fire'],['green','#2f8a4a','water'],['yellow','#ecc02f','the earth']],INK=Object.fromEntries(FIVE);
  const DIDI='The tea lady',BA='Her father',PASANG='Pasang';

  // ==================== the story itself
  const TALE=[
  {place:'valley',name:'The village',title:'A small job',
    steps:[
      {t:'Say hello to the tea lady',talk:DIDI,at:()=>pos(L.maker.o),r:3,lines:['You there, with the good shoes. Do you have a minute?','Last night the wind took my prayer flags. The string broke, and three pieces are lying somewhere by the path.','A prayer flag should not lie on the ground. Will you bring them to me?']},
      {t:'Find the three torn flags',find:'flag',colors:['#c9bfa8','#b98a80','#a9b4c4'],at:()=>[[14,-1.3],[21,1.5],[33.5,-1.4]].map(([p,o])=>[L.tx(p)+o,p]),each:['You pick it up, touch it to your forehead, and fold it.','Another one. The colour is almost gone.','That is all of them. Back to the tea house.']},
      {t:'Bring the flags to the tea lady',talk:DIDI,at:()=>pos(L.maker.o),r:3,lines:['That one was blue once. The sun and the wind read it until nothing was left. That is how it should be.','My father carried loads to Everest for thirty years. Every spring he hung a new string up there. This year his knees say no.','So I need somebody with good knees. Five new flags, one of each colour, and then all the way up.','First show me that you can carry something. This is his tea. It is very full, so do not run.']},
      {t:'Carry the tea to her father. Do not run',carry:'Tea',talk:BA,npc:{sit:true,vest:'#4b3a2b',coat:'#e7d5b2',legs:'#e7d5b2',daura:true},at:()=>[L.tx(45)+1.5,45],lines:['Still half full. That is better than my first year.','Here, the rope. And my notebook. I wrote something down in every place. Read it when you are there, not before.','Start in Kathmandu, with the cloth seller in Basantapur. The bus knows the way. The bus always knows the way.'],give:[{n:'The rope',until:12},{n:'The notebook'}]},
      {t:'Take the bus to Kathmandu',go:'basantapur'}]},
  {place:'basantapur',name:'Basantapur',title:'What the colours mean',page:'So many people that I held on to my basket with both hands. The cloth seller asked where I was going. Up, I said. He gave me the better cotton.',
    steps:[
      {t:'Find the cloth seller',talk:'The cloth seller',npc:{vest:'#24405c'},at:[-36,-19],lines:['Flags for Everest? Then I know who sent you. How are his knees?','I have good cotton. But five colours come from five people, and you have to ask each of them yourself.','Before I tell you their names: do you know the order? It is always the same. Sky first, then wind, fire, water, and the earth at the end.']},
      {t:'Put the five colours in the right order',game:'order',at:[-36,-19],label:'Put the cloths in order',end:'Sky, wind, fire, water, earth. Now you can read every string of flags in Nepal.'},
      {t:'Ask the boy on the steps for the way',talk:'The boy on the steps',npc:{size:.78,plain:true,coat:'#e08a1a',sit:true},at:[-39.6,-6.4],lines:['Red is in Patan, with the smith. Yellow is in Bhaktapur, with the potter. White is up at Swayambhu, if the monkeys did not get it.','Blue is in Pokhara, and green is so far up that I have never been there.','The bus is slow. Do you know that you can take a motorbike? Press Ride. I am not old enough, so I only watch.']},
      {t:'Go to Patan, by bus or by motorbike',go:'patan'}]},
  {place:'patan',name:'Patan',title:'Red, the fire',page:'In Patan everybody hits something with a hammer. I sat with the smith for an hour and forgot my basket outside. It was still there.',
    steps:[
      {t:'Find the smith',talk:'The smith',npc:{hair:true},at:[-17.4,-9.6],lines:['Careful, that one is hot. You want the red cloth? Red is fire, so you came to the right house.','My arm is tired and this bowl is not round yet. Help me first. Hit it when the hammer is over the glowing part.']},
      {t:'Help the smith',game:'beat',at:[-17.4,-9.6],label:'Take the hammer',end:'Listen to that. It rings for as long as you can hold your breath. The red cloth is yours.',give:[{c:'red'}]},
      {t:'Wash your hands at the stone spout',use:'Drink from the stone spout',at:[15.5,21.6]},
      {t:'Go to Bhaktapur',go:'bhaktapur'}]},
  {place:'bhaktapur',name:'Bhaktapur',title:'Yellow, the earth',page:'The potter told me that a pot is mostly patience. I told him that a mountain is too. We both felt very clever.',
    steps:[
      {t:'Find the potter',talk:'The potter',at:[27.3,-42.6],r:2.3,npc:false,lines:['Yellow is the earth. I have it under my nails since I was six.','Sit down at the wheel. Not too fast, not too slow. If you shout at the clay, it falls over.']},
      {t:'Turn a pot',game:'steady',at:[27.3,-42.6],r:2.3,label:'Sit down at the wheel',end:'It leans a little to the left. So do I. Take the yellow cloth, it was wrapped around my best pot.',give:[{c:'yellow'}]},
      {t:'Eat a juju dhau, you earned it',use:'Eat juju dhau',at:[28.9,-34.7]},
      {t:'Go to Swayambhu',go:'swayambhu'}]},
  {place:'swayambhu',name:'Swayambhu',title:'White, the wind',page:'365 steps. I counted 371. A monkey took my bread at number 200, so I had to stop counting and start running.',
    steps:[
      {t:'Climb to the great stupa and find the weaver',talk:'The weaver',npc:{hair:true},at:[14.6,6.6],lines:['Up all the stairs, and now I have to tell you this. I had the white cloth here. Right here.','You see the monkey with the white cloth? That one. He knows exactly what he did.','He always runs around the stupa the right way, clockwise, so that it is on his right side. He was born here. Follow him.']},
      {t:'Get the white cloth back from the monkey',chase:'monkey',at:[[11,-8.5],[-1.6,-13],[-13.6,-3],[-10,11.6],[3,14]],end:'He looks at you, then at the cloth, and puts it down as if it was his idea.',flee:['He runs on. Clockwise, of course.','So close.','He waits for you. That is the worst part.','He is getting tired. So are you.'],give:[{c:'white'}]},
      {t:'Go to Pashupatinath',go:'pashupati'}]},
  {place:'pashupati',name:'Pashupatinath',title:'A small light',page:'No jokes on this page. I lit a lamp for my mother, and sat by the river until it was around the corner.',
    steps:[
      {t:'Read the page in the notebook, then go down to the river',talk:'The flower seller',npc:{hair:true},at:[-35.6,14.6],lines:['You have the notebook. So he cannot come himself this year.','He always takes one lamp from me, for the river. Nothing else. Will you do it for him? Go down to the steps by the water.']},
      {t:'Put the lamp on the river, for her father',use:'Float a lamp on the river',at:[34.1,-3]},
      {t:'When you are ready, go on to Pokhara',go:'pokhara'}]},
  {place:'pokhara',name:'Pokhara',title:'Blue, the sky',page:'A young man jumped off a hill with a cloth over his head. He landed next to me and asked if there was tea. I will never understand young people. I gave him tea.',
    steps:[
      {t:'Find the pilot at the lake',talk:'The pilot',npc:{plain:true,coat:'#2f62b5'},at:[-31,-52.6],lines:['Blue? Then you have to go and ask the sky. That is the rule here, and I just made it up.','Run when I say run. After that you only turn left and right. Land on the grass by the lake, please, and not in it.']},
      {t:'Fly once over the lake',use:'Go paragliding',at:[-29.1,-55.3]},
      {t:'Tell the pilot how it was',talk:'The pilot',npc:{plain:true,coat:'#2f62b5'},at:[-31,-52.6],lines:['You are smiling. Everybody smiles like that, the first time.','Here, the blue cloth. My mother wrapped my lunch in it for ten years. It has seen more sky than most people.','An old man gave me tea once, when I landed on his path. Say hello to him.'],give:[{c:'blue'}]},
      {t:'Go to Tilicho',go:'tilicho'}]},
  {place:'tilicho',name:'Tilicho',title:'The bell in the wind',page:'Very blue, very cold, very quiet. A herder and I shared one potato. He said it was the best potato of his life. It was a normal potato.',
    steps:[
      {t:'Talk to the herder',talk:'The herder',npc:{vest:'#5b2b26'},at:[-1.6,3.6],lines:['Ssh. Do you hear a bell? No? Me neither, and that is my problem. The little yak ran away again.','You have better lungs than I do. Follow the bell, and do not run straight at him.']},
      {t:'Find the little yak. Listen for the bell',chase:'yak',at:[[14,16],[-13,-3],[-22,-21],[2,-15]],end:'He puts his cold nose into your hand. Now he comes along by himself, as if nothing had happened.',flee:['The bell goes up the hill.','He thinks this is a game. He is right.','Nearly.']},
      {t:'Go back to the herder',talk:'The herder',npc:{vest:'#5b2b26'},at:[-1.6,3.6],lines:['There he is. No sense in his head, only wind.','Take this. My grandfather carved it: a wind horse, for printing flags. In the middle of every flag there is a horse that carries good luck.','I have no flags to print, and you have no horse. In Lumbini there is somebody with ink.'],give:[{n:'The carved wind horse',until:9}]},
      {t:'Go to Gosaikunda',go:'gosaikunda'}]},
  {place:'gosaikunda',name:'Gosaikunda',title:'Green, the water',page:'I came in the month of the full moon, with thousands of others. Everybody went into the cold water. I put one finger in. The gods know my knees.',
    steps:[
      {t:'Talk to the pilgrim by the lake',talk:'The pilgrim',npc:{hair:true},at:[-22,-37],lines:['This is a holy lake, and the wind has no respect. Look, there is paper everywhere, blown over from the path.','I am too old to run after paper. Five pieces. After that we will talk about your green cloth.']},
      {t:'Pick up the five wrappers by the lake',find:'paper',colors:['#e2384d','#f0c23c','#3a9ad9','#e08a1a','#8a4fb0'],at:[[-39,-15],[-31,-22],[-25,-32],[-18,-46],[-26,-48]],each:['One. Into your pocket.','Two. Noodles, chicken taste.','Three. That one was old.','Four. The lake looks better already.','Five. Clean.']},
      {t:'Go back to the pilgrim',talk:'The pilgrim',npc:{hair:true},at:[-22,-37],lines:['Now you can see the water again. That is what green is for.','I carried this cloth around the lake eleven times. Once a year, for eleven years. Take it higher than I can.'],give:[{c:'green'}]},
      {t:'Go to Lumbini',go:'lumbini'}]},
  {place:'lumbini',name:'Lumbini',title:'Five horses',page:'So flat here that my legs did not know what to do. I slept under a tree and woke up with no plan at all. A very good day.',
    steps:[
      {t:'Find the printer, outside the garden',talk:'The printer',npc:{coat:'#8d3a22',legs:'#8d3a22',vest:null,plain:true},at:[-3.6,99],lines:['All five colours, and an old block. Do you know how good this carving is? Look at the mane.','Ink on the block, block on the cloth, press, and do not wiggle. Blue first. You remember the order.']},
      {t:'Print the five flags',game:'print',at:[-3.6,99],label:'Print the flags',end:'Five horses, all running in the same direction. When the wind goes through them, it carries the good wishes to everybody, also to people you do not like.',give:[{n:'Five printed flags',until:12}]},
      {t:'Fly to Lukla. The runway is short, so hold on',go:'luklatown'}]},
  {place:'luklatown',name:'Lukla',title:'The little brother',page:'No runway in my time. We walked here from Jiri, and that alone took a week. Now they fall out of the sky and ask for coffee.',
    steps:[
      {t:'Meet Pasang by the runway',talk:PASANG,npc:{pack:true,coat:'#c93a2e',plain:true},at:[50.6,70.4],lines:['Namaste! You must be the one with the flags. I am Pasang, and the tea lady is my big sister, so please tell her that I was on time.','From here we walk. 53 kilometres to base camp, and there is only one rule: slowly.','You sleep on the way, more than once. The body needs the nights, not only the legs. Whoever runs up here has to go down again.','The trail starts at the gate, at the other end of the village.']},
      {t:'Go through the gate and start walking',go:'walklukla'}]},
  {place:'walklukla',name:'Lukla to Namche',title:'Somebody else\'s basket',page:'First year, 70 kilos. I was proud for one hour. Then an old man passed me, smiling, with a door on his back.',
    steps:[
      {t:'Walk to Cheplung and help the porter',talk:'The porter',npc:{},at:['Cheplung',95,2.3],lines:['Namaste. My strap broke, and it is still far. I can carry the basket, or the sack of rice on top. Not both.','Would you take the rice to Phakding? My daughter has a tea house there, by the river.','Bistarai, bistarai. Slowly, slowly. The rice is not in a hurry.'],give:[{n:'A sack of rice',until:11,step:1}]},
      {t:'Bring the rice to Phakding',talk:'His daughter',npc:{hair:true},at:['Phakding',-22,2.2],lines:['My father gave you the rice? Then he liked you. He does not give the rice to everybody.','Put it there. Tonight you sleep here by the river. You are lower than in Lukla now, and that is good for the first night.']},
      {t:'Sleep in Phakding',night:2400,use:'Stay for the night',at:['Phakding',24,2.6]},
      {t:'Walk to the high bridge',use:'Look down at the old bridge',at:['Hillary Bridge',-62,0]},
      {t:'Climb towards Namche. Rest where you can see Everest',use:'Sit down and look for Everest',at:['Namche',-1280,2.2]},
      {t:'Walk into Namche',go:'namche'}]},
  {place:'namche',name:'Namche Bazaar',title:'Two nights',page:'The tailor here sews faster than I can talk. I stayed two nights, like everybody should. The third year I stayed one night. I will not write about the headache.',
    steps:[
      {t:'Find the tailor in the middle of the village',talk:'The tailor',npc:{vest:'#33304a'},at:[9,1.2],lines:['Show me. Good cotton, good ink. And this rope I know, I have sewn on it before.','Tomorrow evening. No, not sooner. You have to stay two nights in Namche anyway, for your blood.']},
      {t:'Sleep in Namche, the first night',night:3440,sleep:'Namche',at:[4.4,15.6],wake:'You breathe a little faster than at home. That is normal up here.'},
      {t:'Climb high, sleep low: go up to the view of Everest',use:'Look through the telescope',at:[288.4,-110.3]},
      {t:'Back down, and a second night in Namche',night:3440,sleep:'Namche',at:[4.4,15.6],wake:'No headache. The second night was the right idea.'},
      {t:'Fetch the flags from the tailor',talk:'The tailor',npc:{vest:'#33304a'},at:[9,1.2],lines:['Finished. Blue, white, red, green, yellow, and every knot twice.','No money. Only hang it where the wind can find it, and never let it touch the ground.'],give:[{n:'The string of flags',until:16,step:4}]},
      {t:'Take the trail to Tengboche',go:'walknamche'}]},
  {place:'walknamche',name:'Namche to Tengboche',title:'The one who was too fast',page:'Met a man who wanted to be first. He was very strong. I met him again the next day, on the way down. He was very wise.',
    steps:[
      {t:'Walk to Kyangjuma and sit down under Ama Dablam',use:'Sit down and look at Ama Dablam',at:['Kyangjuma',-90,2.4]},
      {t:'Somebody sits by the trail before the river. See how they are',talk:'The trekker',npc:{plain:true,pack:true,coat:'#7a4b9c',sit:true},at:['Kyangjuma',900,2.1],lines:['Hi. I am fine. I only have a headache. And I feel a bit sick. And I did not sleep.','I came from Lukla in two days. Everybody said slowly, but I am really fit.','It will go away if I just keep going up. Right?'],
        ask:['What do you tell them?',['Just keep going, it will pass','Pasang shakes his head. With a headache like this, going up can become very dangerous. Try again.'],['Take a pill and hurry up','A pill does not replace the nights that are missing. Try again.'],['Do not go higher. Go down and sleep','Down. You are right, I knew it. My friend is behind me, we go down to Namche together. Thank you.',true]]},
      {t:'Cross the river and look at the water wheels',use:'Watch the water wheels',at:['Phunki Tenga',73,2.2]},
      {t:'Up through the forest to Tengboche',go:'tengboche'}]},
  {place:'tengboche',name:'Tengboche',title:'A cord and a prayer',page:'The old monk held the flags and said nothing for a long time. Then he asked if I had eaten. That was the blessing, I think. Both parts.',
    steps:[
      {t:'Go up into the prayer hall, to the old monk',talk:'The old monk',npc:{coat:'#7a1f2b',legs:'#7a1f2b',sit:'floor'},at:[-20.4,10.2],lines:['He takes the string with both hands and closes his eyes. The prayer is quiet, and long.','He ties a thin red cord around your wrist, and gives the flags back, also with both hands.','Then he asks if you have eaten.'],mute:true,give:[{n:'A red cord',until:18}]},
      {t:'Watch the evening come to Everest',use:'Sit down and wait for the evening',at:[42.8,-2.2]},
      {t:'Sleep in Tengboche',night:3860,sleep:'Tengboche',at:[30.4,17],wake:'In the night the horns were very far away. Frost on the meadow, and the first sun on the tops.'},
      {t:'Take the trail to base camp',go:'walkebc'}]},
  {place:'walkebc',name:'Tengboche to Base Camp',title:'The thin air',page:'Above the last trees nobody talks much. I counted steps, then breaths, then nothing. On the pass above Thukla I take off my hat. I do not write about it.',
    steps:[
      {t:'Pick up juniper in the wood of Deboche, only what has already fallen',find:'juniper',colors:['#4d6b4a','#5a7550','#46624a'],at:[['Tengboche',620,2.1],['Tengboche',760,-2.1],['Tengboche',900,2]],each:['It smells of resin. For the altar at base camp.','Another small branch.','Enough. The trees keep the rest.'],give:[{n:'Juniper',until:16,step:1}]},
      {t:'Say hello to the grandmother in Pangboche',talk:'The grandmother',npc:{hair:true,sit:true},at:['Pangboche',24,-2.4],lines:['Those flags. Is he still alive, the one with the notebook? Good. He ate more potatoes than my yaks.','Tell him the grandmother in Pangboche is older than him, and still carries her own water.']},
      {t:'Sleep in Dingboche',night:4300,use:'Stay for the night',at:['Dingboche',30,2.7]},
      {t:'Stay a second night in Dingboche, for your blood',night:4300,use:'Stay for the night',at:['Dingboche',30,2.7]},
      {t:'Over the pass to Lobuche, and sleep',night:4880,use:'Stay for the night',at:['Lobuche',20,2.7]},
      {t:'The last day: past Gorakshep to base camp',go:'ebc'}]},
  {place:'ebc',name:'Everest Base Camp',title:'Where the wind can find it',page:'Thirty times I stood here and thought: now I have seen it. And every spring I wanted to see it again.',
    steps:[
      {t:'Bring the juniper to the stone altar',use:'Sit down at the puja',at:[463.1,461.9],then:'You lay the juniper down. The smoke goes straight up, then sideways, then over the ice. Everybody becomes quiet.'},
      {t:'Meet Pasang below the top of Kala Patthar',talk:PASANG,npc:{pack:true,coat:'#c93a2e',plain:true},at:[-777,205],lines:['There you are. Slowly, sit first. It is 5,600 metres, everybody breathes like this.','See the old strings between the stones? The white ones without any colour are his. Thirty years. The wind has read them all.','We do not take them down. We hang the new one beside them. Up there, the last few metres. You do it, I hold the end.']},
      {t:'Hang the flags',game:'wind',at:[-783.4,215],label:'Hang the flags',end:'It holds. For a moment the flags hang still. Then the wind finds them.',after:'flags'},
      {t:'Sit down and wait for the evening light on Everest',use:'Sit down and wait for the evening',at:[-785.8,212.5]},
      {t:'Go home and tell them',go:'valley'}]},
  {place:'valley',name:'The village',title:'Was it windy?',page:'The last page is empty. Under it, in pencil: for you.',
    steps:[
      {t:'Go and see her father',talk:BA,npc:{sit:true,vest:'#4b3a2b',coat:'#e7d5b2',legs:'#e7d5b2',daura:true},at:()=>[L.tx(29)+1.7,29],lines:['You are back. Your nose is burnt. Good.','Do not tell me everything at once. Only one thing.','Was it windy?','...','Then it is all right.']},
      {t:'Drink a tea with the tea lady',talk:DIDI,at:()=>pos(L.maker.o),r:3,lines:['He has not said so much in weeks. Did you see his face?','While you were gone, I sewed a string for the tea house too. Look up.','The tea is free for you. Today, and every time you come back.'],after:'end'}]}];
  const N=TALE.length;

  // ==================== what is remembered, in the visitor's own browser
  const KEY='story';let S=null;try{S=JSON.parse(localStorage.getItem(KEY))}catch{}if(S&&!(S.ch>=0&&S.ch<N&&TALE[S.ch].steps[S.st]))S=null;
  const EV=window.EVEREST??={day:1,slept:2840};if(S?.day){EV.day=S.day;EV.slept=S.slept}
  const save=()=>{if(!S)return;S.day=EV.day;S.slept=EV.slept;try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}for(const a of document.querySelectorAll('.tell'))a.textContent=S.done||!(S.ch||S.st)?'Play the story':'Carry on with the story'};
  const chap=()=>TALE[S.ch],step=()=>chap().steps[S.st],on=()=>!!S?.on&&!S.done;
  // what is in the bag follows from how far you are, so it is always right, also after a jump
  const gifts=()=>TALE.slice(0,S.ch+1).flatMap((c,i)=>c.steps.slice(0,i<S.ch?99:S.st).flatMap(s=>s.give||[]));
  const colours=()=>FIVE.filter(([c])=>gifts().some(g=>g.c===c)).map(q=>q[0]);
  const bag=()=>gifts().filter(g=>g.n&&(g.until===undefined||S.ch<g.until||(S.ch===g.until&&S.st<=(g.step??0)))).map(g=>g.n);

  // ==================== places: where things are, and free ground to stand on
  const pos=o=>[o.position.x,-o.position.z],place=()=>you.area==='valley'?{id:'valley',scene:WALK.extra,valley:true}:WALK.PL,trek=()=>WALK.PL?.trek?WALK.PL:null;
  const resolve=a=>{a=a?.call?a():a;if(typeof a?.[0]==='string'){const w=trek();if(!w)return null;const s=w.S([a[0],a[1]]);return a[2]?w.side(s,a[2]):[w.on(s).x,w.on(s).p]}return a};
  const free=(w,x,p)=>{if(w.valley)return L.clear(x,p)&&abs(x-L.rx(p))>L.wide(p)*1.45;if(!w.inside(x,p))return false;const y=w.foot(x,p),m=w.move(x,p,x,p,y+.1);if(hypot(m[0]-x,m[1]-p)>.01||w.stuck?.(x,p))return false;return[[.45,0],[-.45,0],[0,.45],[0,-.45]].every(([a,b])=>abs(w.foot(x+a,p+b)-y)<.42)};
  const spot=(w,q,R=7)=>{for(let r=0;r<R;r+=.5)for(let i=0,n=r?round(6+r*3):1;i<n;i++){const a=i/n*2*PI+r,x=q[0]+sin(a)*r,p=q[1]+cos(a)*r;if(free(w,x,p))return[x,p]}return q};

  // ==================== things that only exist while a job needs them
  let props=[],things=[],hold=null,aim=null,here=null,fresh=0,run=null;
  const mesh=(list,far)=>{const m=bake(list,stuff);m.castShadow=!far;m.receiveShadow=true;return m},put=(w,o,x,p,up=0)=>{o.position.set(x,WALK.floorAt(x,p)+up,-p);w.scene.add(o);props.push(o);return o};
  const clear=()=>{for(const o of props){o.parent?.remove(o);o.traverse?.(m=>{if(m.isMesh&&!m.shared)m.geometry.dispose()})}props=[];if(things.length)WALK.unthing(things);for(const r of things.rounds||[]){const i=here?.rounds?.indexOf(r);if(i>=0)here.rounds.splice(i,1)}things=[];hold=null;aim=null;run=null;beam.parent?.remove(beam)};
  const touch=(w,t)=>{things.push(t);WALK.thing(w,[t])};
  // a light that stands over the next job, so you see it from far away
  const beam=(()=>{const c=el('canvas',{width:4,height:128}),g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,128);q.addColorStop(0,'#ffd36a00');q.addColorStop(.75,'#ffd36a88');q.addColorStop(1,'#ffe9b0dd');g.fillStyle=q;g.fillRect(0,0,4,128);const m=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,1,14,1,true),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,fog:false}));m.geometry.translate(0,.5,0);m.renderOrder=5;m.shared=true;return m})();
  const person=(w,at,o={},turn=true)=>{const[x,p]=spot(w,at),{size=1.03,...look}=o,q=kin.person(look),y=WALK.floorAt(x,p);q.o.scale.setScalar(size);q.o.traverse(m=>{m.castShadow=true});put(w,q.o,x,p,o.sit==='floor'?-.27*size:o.sit?-.17*size:0);const r=o.sit?null:[x,p,.22,y+1.2];if(r&&w.rounds&&!w.trek){w.rounds.push(r);(things.rounds??=[]).push(r)}
    if(o.sit&&o.sit!=='floor')put(w,mesh([[box,mat4(0,.13,-.02,.5,.26,.36),'#8d857a']]),x,p);
    q.tick=t=>{const dx=you.x-x,dp=you.p-p,near=hypot(dx,dp)<7,a=-atan2(dx,dp);if(near&&(!o.sit||!q.set)){let e=a-q.o.rotation.y;q.o.rotation.y+=atan2(sin(e),cos(e))*(q.set?.06:1);q.set=true}q.head.rotation.y=sin(t*.7)*.2;q.head.rotation.x=sin(t*1.3)*.04};q.tick(0);q.set=false;q.at=[x,p];W.gl.shadowMap.needsUpdate=true;return q};
  const RAG=c=>mesh([[box,mat4(0,.05,0,.42,.025,.34,.3,.06,.1),c],[box,mat4(.13,.07,.05,.2,.02,.2,1.1,.2,.2),c],[box,mat4(-.02,.068,0,.18,.012,.14,.3),'#6b6458']]);
  const PAPER=c=>mesh([[box,mat4(0,.05,0,.26,.02,.18,.5,.3,.2),c],[box,mat4(.06,.07,.04,.13,.02,.12,1.4,-.5,.3),'#e9e6df']]);
  const TWIG=c=>mesh([...[-.5,-.15,.2,.5].map((a,i)=>[cone,mat4(sin(a)*.18,.09+i*.012,cos(a)*.16-.05,.13,.4,.13,a,PI/2-.25),c]),[cyl,mat4(0,.07,-.2,.035,.3,.035,0,PI/2),'#6a4a30']]);
  const MONKEY=()=>{const F='#8a7358',D='#b08d74',o=new THREE.Group;o.add(mesh([[ball,mat4(0,.24,0,.3,.42,.28),F],[ball,mat4(0,.5,.06,.23,.23,.22),F],[ball,mat4(0,.48,.15,.15,.16,.1),D],[ball,mat4(-.04,.51,.2,.03,.03,.02),'#17120f'],[ball,mat4(.04,.51,.2,.03,.03,.02),'#17120f'],[ball,mat4(-.12,.52,.05,.05,.08,.05),D],[ball,mat4(.12,.52,.05,.05,.08,.05),D],[ball,mat4(-.12,.1,.09,.12,.2,.24),F],[ball,mat4(.12,.1,.09,.12,.2,.24),F],[cyl,mat4(-.14,.27,.12,.06,.26,.06,0,-.6),F],[cyl,mat4(.14,.27,.12,.06,.26,.06,0,-.6),F],[cyl,mat4(.05,.07,-.24,.04,.42,.04,.3,PI/2),F],[box,mat4(0,.2,.25,.3,.03,.2,.2,.5),'#f7f5ee'],[box,mat4(.03,.1,.27,.24,.18,.03,.1,.1),'#f7f5ee']]));return{o,size:1.1,tick(t,go){o.children[0].rotation.x=go*.35;o.children[0].position.y=abs(sin(t*11))*.18*go}}};
  const YAK=()=>{const y=kin.yak(),b=mesh([[ball,mat4(0,.78,.78,.16,.18,.16),'#d6a53a']]);y.o.add(b);y.o.scale.setScalar(.34);return{o:y.o,size:.34,tick:(t,go)=>y.tick?.(t*(1+go),go),back:true}};
  // the finished string: from a pole on one side to a pole on the other
  const strung=(w,a,b,hA,hB,n=10)=>{const m=K.place('lot',''),y=q=>WALK.floorAt(q[0],q[1]);m.floor=(x,p)=>WALK.floorAt(x,p);for(const[q,h]of[[a,hA],[b,hB]])if(h>0)m.add(cyl,q[0],y(q)+h/2,q[1],.07,h,.07,'#6d5a48');m.string([a[0],y(a)+abs(hA)-.05,a[1]],[b[0],y(b)+abs(hB)-.05,b[1]],.35,n,.26);for(const _ of m.finishing());const g=new THREE.Group;for(const o of[...m.scene.children])if(o.isMesh)g.add(o);w.scene.add(g);props.push(g);return g};
  // flags that stay once you have hung them
  const keep=w=>{if(!S)return;const end=S.done||S.ch>16||(S.ch===16&&S.st>2);if(w.id==='ebc'&&end)strung(w,[-781.4,217.2],[-785.6,218.4],1.9,2.1);if(w.id==='valley'&&(S.done||S.ch===17)){const g=L.maker.o.position,x=g.x,p=-g.z;strung(w,[x-1.9,p-1.1],[x+1.7,p-1.7],2.3,2.3,9)}};

  // ==================== the line at the top: what to do, how far, in which direction
  let ui=null;const chip=(()=>{const arrow=el('i'),text=el('b'),far=el('small'),b=el('button',{type:'button',onclick:()=>menu()},arrow,el('span',{},text,far));b.setAttribute('aria-label','The story: what to do next');const e=el('div',{id:'tale',hidden:true},b);return{e,b,arrow,text,far,last:''}})();
  const SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 16-7-4-7 4z"/></svg>';chip.arrow.innerHTML=SVG;
  const cityAt=(id,q)=>{const o=CITY.org(id);return[q[0]+o.ox,q[1]+o.op]},inCity=id=>typeof CITY!=='undefined'&&!!CITY.w&&(id==='ktm'||CITY.IDS.includes(id));
  // from here to the next job: [distance in metres, angle] or null when it is in another place
  function way(){const s=step(),to=s.go||chap().place;let q=null;if(you.area===chap().place)q=aim;else if(inCity(you.area)&&inCity(chap().place)&&!s.go){const a=typeof s.at?.[0]==='number'?cityAt(chap().place,s.at):CITY.M.of[chap().place]?.stop;if(a)q=[a[0]-CITY.org(you.area).ox,a[1]-CITY.org(you.area).op]}
    if(s.go&&inCity(you.area)&&inCity(to)){const a=CITY.M.of[to]?.stop;if(a)q=[a[0]-CITY.org(you.area).ox,a[1]-CITY.org(you.area).op]}
    if(!q)return null;const w=trek();if(w){const a=w.whole(...q).s,d=a-w.here.s;if(abs(d)>25){const o=w.on(clamp(w.here.s+Math.sign(d)*14,0,w.LEN));return[abs(d)*1.7,atan2(o.x-you.x,o.p-you.p)]}}return[hypot(q[0]-you.x,q[1]-you.p)*1.7,atan2(q[0]-you.x,q[1]-you.p)]}
  const say=d=>d<950?`${max(5,round(d/5)*5)} m`:`${(d/1000).toFixed(1)} km`;
  function paint(){if(!ui&&document.getElementById('walk')){ui=document.getElementById('walk');ui.insertBefore(chip.e,ui.querySelector('.veil'))}const show=on()&&WALK.on&&you.area!=='room';chip.e.hidden=!show;document.body.classList.toggle('telling',show);if(!show)return;
    const s=step(),d=way(),t=run?.kind==='carry'?`${s.t} (${round(run.full*100)}%)`:run?.kind==='find'?`${s.t} (${run.got} of ${run.list.length})`:s.t,f=d?say(d[0]):you.area==='nepal'?'Choose a place, or tap here':`In ${chap().name}. Tap here to go`;
    if(d){const a=d[1]-you.yaw;chip.arrow.style.transform=`rotate(${(atan2(sin(a),cos(a))*180/PI).toFixed(0)}deg)`}chip.arrow.hidden=!d;if(t+f!==chip.last){chip.last=t+f;chip.text.textContent=t;chip.far.textContent=f}}

  // ==================== the jobs
  const same=(a,b)=>a.area===b.area&&a.label===b.label;
  const exists=label=>{const s=step(),q=resolve(s.at);let best=null,d=1e9;for(const t of WALK.THINGS){if(t.area!==you.area||t.story||typeof t.label!=='string'||!t.label.includes(label))continue;const a=t.at(you),e=q?hypot(a[0]-q[0],a[1]-q[1]):0;if(e<d){d=e;best=t}}return best};
  function build(){clear();const w=place();here=w;if(!w||!S)return;keep(w);if(!on()){if(w.valley)offer(w);return paint()}if(you.area!==chap().place)return paint();
    const s=step(),q=resolve(s.at);
    if(s.go)door(w,s);
    else if(s.find){const l=s.at.call?s.at():s.at,make={flag:RAG,paper:PAPER,juniper:TWIG}[s.find];run={kind:'find',got:0,list:l.map((a,i)=>{const[x,p]=spot(w,resolve(a),4),o=put(w,make(s.colors[i%s.colors.length]),x,p,.02);o.rotation.y=i*2;return{o,at:[x,p]}})}}
    else if(s.chase){const c=s.chase==='yak'?YAK():MONKEY(),l=s.at.map(a=>spot(w,a));c.o.scale.setScalar(c.size);c.o.traverse(m=>{m.castShadow=true});put(w,c.o,...l[0]);run={kind:'chase',c,l,i:0,x:l[0][0],p:l[0][1],go:0,bell:0}}
    else if(s.talk){let at=q;if(s.npc){const n=person(w,q,s.npc);run={kind:'talk',n};at=n.at}else run={kind:'talk'};if(s.carry)run={...run,kind:'carry',full:1};aim=at;touch(w,{at,r:s.r||1.9,h:s.npc?.sit?1.15:1.7,story:true,label:s.mute?'Sit down in front of him':`Talk to ${s.talk===PASANG?PASANG:s.talk[0].toLowerCase()+s.talk.slice(1)}`,act:()=>{talk()}})}
    else if(s.game){const n=TALE[S.ch].steps[S.st-1];if(n?.npc&&n.at===s.at||n?.npc&&n.at+''===s.at+''){const m=person(w,q,n.npc);run={kind:'game',n:m};aim=m.at}else{run={kind:'game'};aim=n?.npc===false?q:spot(w,q)}touch(w,{at:aim,r:s.r||1.9,h:1.7,story:true,label:s.label,act:()=>{play(s)}})}
    else if(s.sleep){aim=spot(w,q);touch(w,{at:aim,r:2.2,h:1.7,story:true,label:'Stay for the night',ride:()=>night(s,aim)})}
    else if(s.use){const t=exists(s.use);aim=t?t.at(you):q;run={kind:'use'}}
    if(run?.kind==='find')aim=run.list[0].at;if(run?.kind==='chase')aim=[run.x,run.p];
    if(aim){beam.scale.set(1,1,1);w.scene.add(beam)}paint()}
  // on to the next place: the bus, the gate or the helicopter that is there anyway
  function door(w,s){const T=WALK.THINGS.filter(t=>t.area===you.area&&!t.story),t=T.find(t=>t.enter===s.go)||T.find(t=>t.bus||t.label==='Take the bus')||T.find(t=>t.out);if(!t)return;aim=t.at(you);if(t.enter===s.go)return;
    touch(w,{at:aim,r:(t.r||1.7)*1.25,h:t.h||1.8,story:true,label:s.go==='valley'?'Go home':`Go to ${TALE[S.ch+1].name}`,act:()=>{travel(s.go)}})}
  // before it starts, the tea lady looks as if she needed help
  function offer(w){if(S?.done)return;const at=pos(L.maker.o);touch(w,{at,r:3,h:1.7,story:true,label:S?'Carry on with the story':'Ask the tea lady if she needs help',act:()=>{begin()}})}
  function begin(){if(!S||S.done)S={v:1,ch:0,st:0,on:true,seen:{}};S.on=true;if(S.ch===0&&S.st===0){EV.day=1;EV.slept=2840}save();build();if(S.ch===0&&S.st===0&&you.area==='valley')talk()}
  function done(skip){const s=step(),given=(s.give||[]).map(g=>g.c?`The ${g.c} cloth`:g.n);hold=null;if(!['use','slept'].includes(run?.kind)||s.then)WALK.hush();[523,659,784].forEach((f,i)=>setTimeout(()=>W.note(f,.5,.07),i*110));if(s.end&&!skip)WALK.say(s.end);else if(s.then&&!skip)WALK.say(s.then);if(given.length&&!skip)found(given);
    if(s.after==='end')return finish();S.st++;if(S.st>=chap().steps.length){S.ch=min(N-1,S.ch+1);S.st=0}save();build()}
  // a little note about what is now in your bag
  const found=l=>{let e=document.getElementById('gain');if(!e){e=el('p',{id:'gain'});e.setAttribute('role','status');ui.append(e)}const c=l[0].match(/The (\w+) cloth/)?.[1];e.replaceChildren(...(c?[Object.assign(el('i'),{style:`background:${INK[c]}`})]:[]),`${l.join(' and ')} ${l.length>1?'are':'is'} in your bag`);e.classList.add('on');clearTimeout(found.t);found.t=setTimeout(()=>e.classList.remove('on'),4200)};
  // ---------- talking: one sentence after the other, as fast as you want
  function talk(){const s=step();if(!s.talk||hold)return;if(run?.kind==='carry'&&run.full<.3)return WALK.say('The cup is almost empty. "Go back and let her fill it," he says. "I have time."',BA),run.full=0;
    let i=0;const at=[you.x,you.p],next=()=>{if(i>=s.lines.length){WALK.hush();hold=null;if(s.ask)return ask(s);return done()}WALK.say(s.lines[i++],s.mute?undefined:s.talk);clearTimeout(WALK.say.t);W.note(420+i*30,.18,.03);hold={label:i<s.lines.length?'Go on':s.ask?'Answer':'All right',act:next,at}};next()}
  const box_=(cls,...kids)=>{document.getElementById('who')?.remove();WALK.keys.clear();const b=el('div',{id:'who',className:'stops '+cls},...kids);ui.append(b);b.querySelector('button')?.focus({preventScroll:true});return b};
  function ask(s){const[q,...a]=s.ask,b=box_('taleask',el('h2',{textContent:q}),el('div',{},...a.map(([t,r,ok])=>el('button',{type:'button',onclick(){b.remove();if(ok){WALK.say(r,s.talk);setTimeout(()=>on()&&step()===s&&done(),2600)}else{WALK.say(r);setTimeout(()=>on()&&step()===s&&!document.getElementById('who')&&ask(s),4200)}}},el('b',{textContent:t})))))}
  // ---------- a night: the light goes, the stars come, and it is morning
  function night(s,[x,p]){const yaw=you.yaw,y=WALK.floorAt(x,p),m=s.night;let was=-1;return{t:0,dur:12,lens:56,seat:true,text:`Night ${EV.day}, in ${s.sleep}, ${m.toLocaleString('en')} m. Garlic soup, and to bed at eight.`,step(k){you.x=x;you.p=p;you.y=y;you.face=yaw;you.yaw=yaw+.3*sin(k*PI);you.tilt=.1+.16*sin(k*PI);you.go=0;const n=floor_(k*70);if(n===was)return;was=n;W.dusk(...(k<.18?['day','gold',k/.18]:k<.36?['gold','night',(k-.18)/.18]:k<.68?['night','night',0]:k<.84?['night','gold',(k-.68)/.16]:['gold','day',(k-.84)/.16]))},end(){W.dusk();EV.day++;EV.slept=m;return[x,p,yaw,'Good morning. '+(s.wake||'')]}}}
  const floor_=Math.floor;

  // ==================== small games with one button. They cannot be lost, only finished
  let play_=null;
  function play(s){const kind=s.game;if(kind==='order')return order(s);const G={beat:['Hit the bowl when the hammer is over the glow. Six good ones.','Hit'],steady:['Hold the button to turn faster, let go to turn slower. Keep the wheel in the light part.','Turn'],print:['Press when the block is exactly over the next cloth. Blue, white, red, green, yellow.','Press'],wind:['Pull while the wind takes a breath. When it blows, stop and hold on.','Pull']}[kind];
    const track=el('div',{className:'track '+kind}),zone=el('i',{className:'zone'}),mark=el('i',{className:'mark'}),bar=el('div',{className:'bar'},el('i')),word=el('p',{className:'word',textContent:G[0]}),b=el('button',{type:'button',className:'push',textContent:G[1]});
    const cloths=kind==='print'?FIVE.map(([n,c])=>{const e=el('i',{className:'cloth'});e.style.background=c;return e}):[];track.append(...cloths,...(kind==='print'?[]:[zone]),mark);
    const B=box_('job',el('div',{},el('h2',{textContent:s.t}),word,track,bar,b,el('button',{type:'button',className:'leave',textContent:'Skip this job',onclick(){end(true)}})));
    const g={t:0,n:0,x:0,c:.5,held:0,w:kind==='beat'?.24:.3},end=skip=>{removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);play_=null;B.remove();done(skip)};
    const press=()=>{if(kind==='beat'){if(abs(g.x-g.c)<g.w/2){g.n+=1/6;W.note(740+g.n*300,2.2,.16,[1,2.76,5.4]);g.c=.2+Math.random()*.6;word.textContent=['Good.','That was a clean one.','Again.','She nods.'][floor_(g.n*7)%4]}else{W.note(150,.2,.12,[1,1.5],'triangle');word.textContent='Beside it. The bowl does not mind.'}}
      if(kind==='print'){const i=round(g.n*5),c=(i+.5)/5;if(abs(g.x-c)<.075){cloths[i].classList.add('ok');g.n+=1/5;W.note(330+i*60,.5,.12);word.textContent=i<4?`Good. Now ${FIVE[i+1][0]}, for ${FIVE[i+1][2]}.`:'All five.'}else{W.note(150,.2,.1,[1,1.5],'triangle');word.textContent=`Wait until the block is over the ${FIVE[i][0]} one.`}}
      if(g.n>.99)setTimeout(()=>play_===g&&end(),450)};
    const down=()=>{if(!g.held){g.held=1;press()}},up=()=>{g.held=0},key=e=>e.code==='Space'||e.code==='Enter'||e.code==='KeyE',kd=e=>{if(e.target.className==='leave'||!key(e))return;e.preventDefault();e.stopPropagation();if(!e.repeat)down()},ku=e=>{if(key(e))up()};
    addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);b.addEventListener('pointerdown',e=>{b.setPointerCapture?.(e.pointerId);down()});b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.oncontextmenu=e=>e.preventDefault();b.focus({preventScroll:true});
    g.tick=dt=>{if(!B.isConnected){removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);play_=null;return}g.t+=dt;const calm=W.still?.6:1;
      if(kind==='beat'||kind==='print')g.x=.5-.5*cos(g.t*(kind==='beat'?1.7+g.n*.7:.95)*calm);
      if(kind==='steady'){g.x=clamp(g.x+(g.held?.5:-.42)*dt);g.c=.52+.2*sin(g.t*.7*calm);if(abs(g.x-g.c)<g.w/2)g.n+=dt/7;word.textContent=g.n>1?'There it is.':g.x>g.c+g.w/2?'Too fast.':g.x<g.c-g.w/2?(g.t<2?G[0]:'Too slow.'):'Good. Stay like this.'}
      if(kind==='wind'){const q=sin(g.t*.9)+.55*sin(g.t*2.1+1),blow=q>.45;g.x=clamp(.5+q*.32);g.c=.32;g.w=.64;if(g.held)g.n=clamp(g.n+(blow?-.16:.17)*dt);if(blow&&g.held&&(g.hum=(g.hum||0)-dt)<0){g.hum=.35;W.note(130,.3,.06,[1,1.5])}word.textContent=blow?(g.held?'It pulls the rope out of your hands. Hold on.':'Wait. The wind is blowing.'):'Now. Pull.';B.classList.toggle('blow',blow)}
      if((kind==='steady'||kind==='wind')&&g.n>=.995&&!g.end){g.end=1;setTimeout(()=>play_===g&&end(),350)}
      mark.style.left=g.x*100+'%';zone.style.left=(g.c-g.w/2)*100+'%';zone.style.width=g.w*100+'%';bar.firstChild.style.width=clamp(g.n)*100+'%'};play_=g;g.press=press;g.set=v=>g.held=v;g.kind=kind;g.tick(0)}
  function order(s){let n=0;const word=el('p',{className:'word',textContent:'What comes first? Start with the sky.'}),line=el('div',{className:'line'},...FIVE.map(()=>el('i'))),mix=[2,4,0,3,1];
    const B=box_('job',el('div',{},el('h2',{textContent:s.t}),word,line,el('div',{className:'five'},...mix.map(i=>{const[c,k,of]=FIVE[i],b=el('button',{type:'button',onclick(){if(i===n){line.children[n].style.background=k;b.disabled=true;W.note(440+n*80,.6,.1);n++;word.textContent=n<5?`${c[0].toUpperCase()+c.slice(1)}, for ${of}. And after that?`:'All five.';if(n===5)setTimeout(()=>{if(B.isConnected){B.remove();done()}},900)}else{W.note(150,.2,.1,[1,1.5],'triangle');word.textContent=`Not yet. ${c[0].toUpperCase()+c.slice(1)} is ${of}. Now comes ${FIVE[n][2]}.`}}},c);b.style.background=k;b.style.color=c==='white'||c==='yellow'?'#1d2420':'#fffaf3';return b})),el('button',{type:'button',className:'leave',textContent:'Skip this job',onclick(){B.remove();done(true)}})))}

  // ==================== the notebook, the menu, the end
  function page(i,next){const c=TALE[i],b=box_('note',el('div',{className:'leaf_'},el('small',{textContent:`Part ${i+1} of ${N}: ${c.name}`}),el('h2',{textContent:c.title}),c.page?el('blockquote',{textContent:c.page}):'',c.page?el('small',{textContent:'From her father\'s notebook'}):'',el('button',{type:'button',textContent:'Go on',onclick(){b.remove();next?.()}})))}
  function menu(){if(WALK.bridge()||you.ride||you.drive)return;const away=you.area!==chap().place&&step().go!==you.area,have=colours(),b_=(t,f,cls='')=>el('button',{type:'button',className:cls,textContent:t,onclick(){b.remove();f()}}),b=box_('taleask',el('h2',{textContent:chap().title}),el('p',{className:'lead',textContent:step().t+'.'}),el('p',{className:'cloths'},...FIVE.map(([n,c])=>{const i=el('i',{title:n});i.style.background=have.includes(n)?c:'transparent';return i})),el('p',{className:'lead small_',textContent:bag().length?'In your bag: '+bag().join(', ').toLowerCase()+'.':'Your bag is still empty.'}),
      el('div',{},b_(step().go?`Go to ${TALE[S.ch+1].name} now`:away?`Go to ${chap().name}`:'Take me there',there),b_('Skip this job',()=>step().go?there():done(true)),b_('The notebook',book),b_('All parts of the story',parts)),b_('Put the story away and just look around',stop,'stay'),b_('Close',()=>{},'stay'))}
  function book(){const l=TALE.filter((c,i)=>c.page&&i<=S.ch),b=box_('note',el('div',{className:'leaf_'},el('h2',{textContent:'The notebook'}),...(l.length?l.flatMap(c=>[el('small',{textContent:c.name}),el('blockquote',{textContent:c.page})]):[el('blockquote',{textContent:'You have not got it yet.'})]),el('button',{type:'button',textContent:'Close',onclick:()=>b.remove()})))}
  function parts(){const b=box_('taleparts',el('h2',{textContent:'All parts of the story'}),el('div',{},...TALE.map((c,i)=>{const e=el('button',{type:'button',onclick(){b.remove();S.ch=i;S.st=0;S.seen={};S.done=null;save();if(you.area===c.place)at(you.area);else travel(c.place)}},el('b',{textContent:`${i+1}. ${c.title}`}),el('span',{textContent:c.name}));if(i===S.ch)e.setAttribute('aria-current','true');return e})),el('button',{type:'button',className:'stay',textContent:'Close',onclick:()=>b.remove()}))}
  function stop(){S.on=false;save();build();WALK.say('The story waits for you. Ask the tea lady in the village when you want to go on.')}
  // take the visitor to the next job, or to the place where it is
  function there(){const s=step();if(s.go)return travel(s.go);if(you.area!==chap().place)return travel(chap().place);if(!aim)return;const w=place();WALK.fade(()=>{const t=trek();if(t){const a=clamp(t.whole(...aim).s-1.2,2,t.LEN-2),o=t.on(a);t.here.s=a;t.here.auto=0;t.here.t=undefined;return WALK.put(o.x,o.p,atan2(aim[0]-o.x,aim[1]-o.p))}
      const roomy=(x,p,a)=>{if(!w?.hit)return true;const y=WALK.floorAt(x,p);for(let k=.6;k<2.5;k+=.3)if(w.hit(x+sin(a)*k,y+1.06+.06*k,p+cos(a)*k))return false;return true};
      let q=null;for(const strict of[1,0])for(let r=1.6;r<5&&!q;r+=.6)for(let i=0;i<14;i++){const a=atan2(you.x-aim[0],you.p-aim[1])+(i%2?1:-1)*(i+1>>1)*.45,x=aim[0]+sin(a)*r,p=aim[1]+cos(a)*r;if(free(w,x,p)&&(!strict||roomy(x,p,a))){q=[x,p];break}}q??=aim;WALK.put(q[0],q[1],(atan2(aim[0]-q[0],aim[1]-q[1])||0)-.38)})}
  function travel(id){if(id===you.area)return;if(id==='luklatown'||WALK.PL?.trek||id==='valley'&&you.area==='nepal')return WALK.visit(id);WALK.travel(id)}
  function finish(){S.done=new Date().toISOString().slice(0,10);S.on=false;S.st=chap().steps.length-1;save();win('story');const first=wonOn('story');build();
    const b=box_('note',el('div',{className:'leaf_'},stamp(TALE_STAMP,first,170),el('h2',{textContent:'The flags are up'}),el('p',{textContent:`From the village to 5,644 m, in ${EV.day-1} ${EV.day===2?'night':'nights'} on the trail. The string on Kala Patthar and the one over the tea house stay where they are. Come and look at them whenever you like.`}),el('small',{textContent:'The people, the jobs and the notebook are made up. The colours, the trail and the mountains are real.'}),el('a',{href:'#passport',textContent:'See the stamp in your passport'}),el('button',{type:'button',textContent:'Look around',onclick:()=>b.remove()})))}

  // ==================== the hooks for walk.js
  function at(id){here=null;clear();if(play_)play_=null;if(!S){const w=place();if(w?.valley){here=w;offer(w)}return paint()}
    if(on()){const s=step();if(s.go===id){S.ch++;S.st=0;save()}}build();
    if(on()&&id===chap().place&&S.st===0&&!S.seen?.[S.ch]&&S.ch){const c=S.ch;(S.seen??={})[c]=1;save();const t0=Date.now(),try_=()=>{if(!on()||S.ch!==c||you.area!==id||!WALK.on)return;if(document.getElementById('who')||you.swoop||you.drive||document.body.classList.contains('reading'))return Date.now()-t0<20000&&setTimeout(try_,500);page(c)};setTimeout(try_,900)}}
  // somebody touched something: was it the thing we asked for?
  function used(c){if(!on()||!run||run.kind!=='use'&&!step().use||you.area!==chap().place&&!c.enter)return;const s=step();if(s.use&&!c.story&&c.label.includes(s.use)&&!s.night)run.wait=1.2}
  // the spot of the current job comes first when several things are within reach
  const wants=t=>!!t.story||run?.kind==='use'&&on()&&you.area===chap().place&&typeof t.label==='string'&&t.label.includes(step().use);
  let day=EV.day;
  function tick(dt){if(!S){if(beam.parent)beam.parent.remove(beam);return}if(play_)play_.tick(min(dt,.1));if((fresh-=dt)<0){fresh=.12;paint()}if(EV.day!==day){day=EV.day;save();if(on()&&step().night&&you.area===chap().place){if(EV.slept>=step().night)run={kind:'slept',wait:.8};else WALK.say('A good night, but not the place we meant.')}}
    // the city bus stops outside the square: the next part begins there, and the arrow shows the way in
    if(on()&&you.area==='ktm'&&step().go&&inCity(step().go)&&!you.drive&&!you.ride){const a=CITY.M.of[step().go].stop;if(hypot(a[0]-you.x,a[1]-you.p)<14){S.ch++;S.st=0;save();build()}}
    if(!on()||you.area!==chap().place)return;const s=step(),t=W.clock,w=here;if(!w)return;
    if(hold?.at&&hypot(you.x-hold.at[0],you.p-hold.at[1])>3.4){hold=null;WALK.hush()}
    if(run?.wait&&!you.ride&&!you.fly&&!you.seat&&(run.wait-=dt)<=0){run.wait=0;return done()}
    run?.n?.tick(t);
    if(run?.kind==='find'){let best=1e9;for(const q of run.list){if(q.got)continue;const d=hypot(q.at[0]-you.x,q.at[1]-you.p);q.o.rotation.y+=dt*.6;q.o.position.y=WALK.floorAt(...q.at)+.1+abs(sin(t*2+q.at[0]))*.12;if(d<best){best=d;aim=q.at}if(d<1.15&&!you.ride&&!you.seat){q.got=true;q.o.visible=false;W.note(880+run.got*110,.5,.08);WALK.say(s.each[run.got]);run.got++;if(run.got===run.list.length)return setTimeout(()=>on()&&step()===s&&done(),700),run={kind:'over'}}}}
    if(run?.kind==='chase'){const r=run,last=r.i===r.l.length-1,d=hypot(you.x-r.x,you.p-r.p),[X,P]=r.l[r.i],left=hypot(X-r.x,P-r.p);if(left>.12){const v=min(left,(s.chase==='yak'?5:6.4)*dt),a=atan2(X-r.x,P-r.p);r.x+=sin(a)*v;r.p+=cos(a)*v;r.go=1;r.a=a}else{r.go=max(0,r.go-dt*4);if(d<(last?1.5:3)){if(last){W.note(1050,.5,.08);return done()}WALK.say(s.flee[r.i%s.flee.length]);r.i++;W.note(s.chase==='yak'?1500:900,.3,.07)}else if(d<9)r.a=atan2(you.x-r.x,you.p-r.p)}
      const o=r.c.o;o.position.set(r.x,WALK.floorAt(r.x,r.p),-r.p);o.rotation.y=PI-(r.a||0);r.c.tick(t,r.go);aim=[r.x,r.p];if(s.chase==='yak'&&(r.bell-=dt)<0&&d<45){r.bell=r.go?.3:1.4+Math.random();W.note(1480,.5,clamp(.09-d*.0018,.008,.09),[1,2.1,3.3])}}
    if(run?.kind==='carry'){const fast=you.go>.5&&!you.wheels&&(you.speed||0)>2.8||you.hop>0||you.wheels;if(fast&&run.full>0){run.full=max(0,run.full-dt*.22);if(!run.told||t-run.told>5){run.told=t;WALK.say('Careful! That was half a sip.')}}const m=pos(L.maker.o);if(run.full<.3&&hypot(you.x-m[0],you.p-m[1])<2.6){run.full=1;WALK.say('Again? All right. This time slowly.',DIDI);clearTimeout(WALK.say.t);WALK.say.t=setTimeout(WALK.hush,3500)}aim=run.full<.3?m:run.n.at}
    if(aim&&beam.parent){const d=hypot(aim[0]-you.x,aim[1]-you.p),k=clamp(d/26,.55,trek()?9:14);beam.visible=d>2.6&&!you.ride&&!you.seat;beam.position.set(aim[0],WALK.floorAt(aim[0],aim[1])-.1,-aim[1]);beam.scale.set(k*.55,7+k*5,k*.55);beam.material.opacity=(.55+.15*sin(t*2.2))*clamp((d-2)/9,.12,1)}}
  // the button on the home page: straight to where you were
  async function open(){if(!S||S.done){const again=!!S?.done;S={v:1,ch:0,st:0,on:true,seen:{}};EV.day=1;EV.slept=2840;day=1;if(again)save()}S.on=true;save();const id=chap().place;if(WALK.on){if(you.area===id)return at(id);return WALK.visit(id)}await PLACES.prepare(id);WALK.enter(id)}
  return{at,used,wants,tick,open,menu,there,get hold(){return hold},get state(){return S},get run(){return run},get aim(){return aim},get game(){return play_},set:(ch,st=0)=>{S={v:1,ch,st,on:true,seen:{[ch]:1}};save();build()},done,TALE,away(){clear();here=null;if(play_)play_=null;chip.e.hidden=true;document.body.classList.remove('telling')}};
})();
