// © 2026 Subash Hamal. All rights reserved, see LICENSE.txt
// The festival calendar of the Kathmandu valley, and which festival the squares are dressed for. festival.js does the dressing.
// The real festivals follow the moon, so every year has its own dates. 2026, and Shivaratri and Holi 2027, are from the government's list.
// The rest was worked out from the moon (new moon, full moon, sunrise in Kathmandu); it can be a day off from the official date.
const FEST=(()=>{
  const IDS=['shivaratri','holi','buddha','indra','dashain','tihar'],SQ=['basantapur','patan','bhaktapur'];
  // first day - last day - the big day
  const DAYS={2026:'0215 0224-0302-0302 0501 0923-0930-0925 1011-1026-1021 1107-1111-1108',
    2027:'0306 0316-0321-0321 0520 0912-0920-0914 0930-1015-1010 1027-1031-1029',
    2028:'0223 0304-0310-0310 0508 0831-0908-0902 0919-1003-0928 1015-1019-1017',
    2029:'0211 0222-0228-0228 0527 0919-0926-0921 1008-1022-1016 1103-1107-1105',
    2030:'0302 0312-0319-0319 0517 0909-0915-0910 0928-1011-1006 1024-1028-1026',
    2031:'0220 0301-0308-0308 0507 0928-1004-0929 1017-1030-1025 1112-1116-1114',
    2032:'0310 0319-0326-0326 0525 0916-0922-0918 1005-1018-1014 1101-1105-1102',
    2033:'0227 0308-0315-0315 0514 0906-0912-0908 0924-1008-1004 1021-1025-1022',
    2034:'0217 0226-0304-0304 0503 0925-1001-0927 1013-1027-1023 1109-1113-1110',
    2035:'0308 0317-0323-0323 0522 0914-0921-0916 1002-1017-1012 1029-1102-1030',
    2036:'0225 0306-0311-0311 0510 0902-0909-0904 0920-1005-0929 1017-1021-1019',
    2037:'0213 0223-0301-0301 0429 0921-0928-0923 1009-1024-1018 1105-1109-1107',
    2038:'0304 0314-0320-0320 0518 0910-0917-0912 0929-1013-1007 1025-1029-1027',
    2039:'0221 0303-0310-0310 0508 0831-0906-0901 1018-1031-1026 1113-1117-1115',
    2040:'0311 0321-0328-0328 0526 0918-0924-0919 1007-1020-1015 1102-1106-1104'};
  const LIST=[
    {id:'dashain',name:'Dashain',season:'September or October',at:SQ,see:'basantapur',line:'Bamboo swings, kites and tika. The biggest one of the year.',hello:'Dashain! Kites are up, the swing is up, and somebody\'s grandmother wants to put tika on you.',
      real:['The linge ping: four long bamboo poles tied at the top, with a rope swing. They stand in open places all over Nepal during these two weeks.','Tika of rice, yogurt and red powder on the forehead, and jamara, young yellow barley grass, from the elders. Kites in the sky.','The Taleju temple in Basantapur opens to people on one day of the year, the ninth day of Dashain. Its door stays closed here.'],
      guess:['Where the swings and the families stand, and how high the poles are.'],left:'Animals are sacrificed during Dashain. It is part of the festival, and it is left out here.'},
    {id:'tihar',name:'Tihar',season:'October or November',at:[...SQ,'swayambhu','pashupati'],see:'bhaktapur',night:true,line:'Five days of lights. Oil lamps on every step, rangoli at every door.',hello:'Tihar. Every door has a lamp so that Laxmi, the goddess of wealth, finds the way in.',
      real:['Oil lamps at doors, windows and steps, strings of electric light, marigold garlands.','Rangoli on the ground in front of the door, and small painted footprints that lead Laxmi inside.','Day one is for crows, day two for dogs: they get a garland, tika and good food. Groups go from house to house and sing Deusi and Bhailo.'],
      guess:['Which house has which lights, the patterns, and where the singers stand. The tune they play is made up for this site.']},
    {id:'indra',name:'Indra Jatra',season:'September',at:['basantapur'],see:'basantapur',line:'Kathmandu\'s own street festival: chariots, masks and a very tall pole.',hello:'Indra Jatra. Eight days, three chariots, one demon who dances. Only in Kathmandu.',
      real:['The tall pole, the lingo, comes from a forest near Bhaktapur and is pulled up in front of Hanuman Dhoka. When it comes down, the festival is over.','Three chariots, for Ganesh, Bhairab and the Kumari, pulled through the old city by hand with ropes.','Majipa Lakhey, the demon with the red face who protects children. Pulu Kisi, the white elephant, who runs around looking for his master Indra.','The big golden face of Swet Bhairab is uncovered for these days, and rice beer runs out of his mouth.'],
      guess:['The height of the pole, the size of the chariots and where they stand. In real life they roll on three different days, here they are all out at once.'],left:'The Kumari is a real girl. She is not drawn here: the curtain of her chariot stays closed.'},
    {id:'holi',name:'Holi',season:'February or March',at:SQ,see:'basantapur',line:'One day of colour. Do not wear your good shirt.',hello:'Holi. You are about to be a different colour.',
      real:['The chir, a bamboo pole of about ten metres with three rings of coloured cloth, goes up in Basantapur a week before. People take a piece of cloth for luck.','On full moon day everybody throws colour. In the evening the pole comes down and is burned.'],
      guess:['Where people stand, and who gets hit first.']},
    {id:'buddha',name:'Buddha Jayanti',season:'April or May',at:['swayambhu'],see:'swayambhu',line:'The Buddha\'s birthday, on the full moon. Butter lamps all around the stupa.',hello:'Buddha Jayanti, the Buddha\'s birthday. People walk around the stupa clockwise. You can join them.',
      real:['Prayers and butter lamps at Swayambhu on the full moon day, and people walking clockwise around the stupa.','A relic of the Buddha is shown once a year, on this day, at the Anandakuti monastery on the same hill. We only tell you about it.'],
      guess:['The rows of lamps, the extra flags and the table with the small Buddha.']},
    {id:'shivaratri',name:'Maha Shivaratri',season:'February or March',at:['pashupati'],see:'pashupati',night:true,line:'The night of Shiva. Holy men, fires, and a very long queue.',hello:'Shivaratri, the night of Shiva. Nobody sleeps, and the queue is longer than you think.',
      real:['Hundreds of thousands of people come to Pashupatinath on this one day and stand in line for hours.','Holy men from all over Nepal and India sit by their fires. Oil lamps burn all night, and many people bathe in the Bagmati.'],
      guess:['Where the fires and the queue are. The real queue goes on for kilometres.'],left:'The main yard stays closed to visitors here too, like on every other day.'}];
  const by=id=>LIST.find(f=>f.id===id),iso=(y,s)=>`${y}-${s.slice(0,2)}-${s.slice(2)}`;
  const when=(id,y)=>{const s=DAYS[y]?.split(' ')[IDS.indexOf(id)];if(!s)return null;const[a,b=a,m=a]=s.split('-');return{id,from:iso(y,a),to:iso(y,b),main:iso(y,m)}};
  // the date in Nepal right now, which is five hours and 45 minutes ahead of London
  const today=()=>api.fake||new Date(Date.now()+345*6e4).toISOString().slice(0,10);
  const all=()=>{const y=+today().slice(0,4);return[y,y+1,y+2].flatMap(k=>IDS.map(id=>when(id,k))).filter(Boolean)};
  const real=()=>{const d=today();return all().find(f=>d>=f.from&&d<=f.to)||null},next=id=>{const d=today();return all().filter(f=>f.to>=d&&(!id||f.id===id)&&(id||f.from>d)).sort((a,b)=>a.from<b.from?-1:1)[0]||null};
  const D=s=>new Date(s+'T00:00:00Z'),day=(s,year)=>D(s).toLocaleDateString('en-GB',{day:'numeric',month:'long',...(year?{year:'numeric'}:{}),timeZone:'UTC'}),span=(f,year=true)=>f.from===f.to?day(f.from,year):`${day(f.from)} to ${day(f.to,year)}`,away=f=>Math.round((D(f.from)-D(today()))/864e5);
  const sure=f=>f.main<'2027-04-01'; // on the government's own list
  let hand=null;const said=[];
  const api={LIST,IDS,by,when,today,real,next,span,day,away,sure,fake:'',
    get hand(){return hand},
    // what the squares show now: a festival's id, or '' for an ordinary day
    get now(){return hand??real()?.id??''},
    // all of them, the next one first
    soon:()=>LIST.map(f=>[f,next(f.id)?.from||'9']).sort((a,b)=>a[1]<b[1]?-1:1).map(q=>q[0]),
    // Holi waits for the full moon. In the days before it, only the pole with the cloth stands there
    get early(){const f=real();return hand===null&&f?.id==='holi'&&today()<f.main},
    in:id=>by(api.now)?.at.includes(id)||(id==='ktm'&&['dashain','tihar','holi'].includes(api.now)),
    // null goes back to the real date
    pick(id){hand=id;for(const f of said)f()},on(f){said.push(f)}};
  return api;
})();
