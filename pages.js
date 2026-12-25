// The pages behind the scenery. Everything a visitor reads about hikes comes from HIKES below.
// To add a hike: copy one block, change the words, and it gets its own page, stamp, postcard and place on the map.
// sure:false shows a draft note on the page until the place and the date are right. ask:'...' shows an open question there: remove it once it is answered.
// These can be added to any hike, and show up on its page as soon as they are filled in:
// looked:true says on the page that the facts were looked up and the own story is missing: remove it once the words are Subash's own.
//   km:'12 km', climb:'900 m', time:'5 hours', cost:[['Train','€ 29'],['Lunch','€ 14']] or 'a few words', there:'How to get there', route:'The way, step by step' or ['Day 1','Day 2'], wish:['What went wrong']
const HIKES=[
  {id:'gosaikunda',land:'nepal',name:'Gosaikunda',place:'Rasuwa',where:'Rasuwa, Nepal',when:'August 2022',short:'August 2022',lon:85.4155,lat:28.0833,az:.1,color:'#3a4f8f',shape:'round',sure:true,visit:'gosaikunda',
   trek:['walkgosaikunda','Walk the whole trail in 3D','All 17 km from Dhunche to the lake, with the real climb, my photos along the way, and a door to the lake at the end.'],km:['17 km','One way, on the map'],climb:['2,500 m','Up from Dhunche, on the map'],
   height:['4,380 m','Height of the lake'],lead:'Clouds, cold water and a holy lake, in the middle of the monsoon.',
   // Subash's own words, tidied. Dhunche looked up (the bus from Machhapokhari ends there). Dhimsa confirmed. Lauribinayak or the hotel just above it, not sure, so the page says around
   time:['3 days','From Kathmandu and back'],
   there:'I went alone, by bus. I bought the ticket at Machhapokhari in Kathmandu and took the first bus the next morning, at 6. It goes to Dhunche, and that is where I started walking, around 2 in the afternoon.',
   route:['It was the rainy season, so I had a plastic raincoat with me, and glucose and some snacks for the way. I walked from 2 until 6 or 7 in the evening, to Dhimsa, the village below Chandanbari, and stayed the night there. I was exhausted. For a first-timer it was rough.','I wanted to start early, but it was raining, so I left near 7. I walked past Chandanbari and ate rice and daal around Lauribinayak, just below the Ganesh temple. I forgot the name of the hotel. It was foggy and I was tired. I reached Gosaikunda and stayed only 30 minutes, because I had to go back down. On the way it got dark, it rained heavily in the forest and I got a fever. I reached the Sherpa Hotel in Chandanbari around 8. For me it is the best of the best there. I ate, took some medicine and slept.','I left at 6 in the morning, and luckily the weather was good. It took only 3 hours down to the bus, and around 4 I was home in Kathmandu.'],
   cost:[['Bus ticket','Rs 700 to 800'],['Rice and daal near the Ganesh temple','Rs 500'],['The whole trip','about Rs 3,500']],
   wish:['Leave your bags in Chandanbari if you plan to come back the same day. You will get much less tired. I did not do it, and I got sick.','Go slow, above all if it is your first time. Altitude sickness is real.','Call before you go and book the hotel.'],
   fact:'The lake is holy to Shiva. Around the full moon in August, pilgrims walk all the way up to bathe in it.',
   dir:'hikes/gosaikunda-',still:'phone-28',face:'phone-31',
   pics:[['phone-28','The lake under the clouds',1.33],['phone-39','A trident wrapped in cloth, standing in the holy water',.75],['phone-31','At the lake',1.35],['phone-17','Waterfalls running down into a lake',1.33],['phone-18','A stone shrine on the hill',.75],['phone-21','With a walking stick by the water',1.35],['phone-22','Wind on the water',1.33],['phone-42','Hotel Tibet, with wifi',.75],['phone-24','On the stone steps by the lake',1.33],['phone-15','A river in the forest',.75],['phone-48','Green hills and a long waterfall',.75],['phone-55','A town on the road',1.33]],clips:[]},
  {id:'amayangri',land:'nepal',name:'Ama Yangri',place:'Sindhupalchok',where:'Helambu, Sindhupalchok, Nepal',when:'26 January 2025',short:'26 Jan 2025',lon:85.5697,lat:28.0147,az:.1,color:'#b3341f',shape:'six',sure:true,
   height:['3,771 m','Height of the top'],trek:['walkamayangri','Walk the whole way up in 3D','From Tarkeghyang past the base camp to the golden tower, 3.9 km. I slept at the base camp and walked only the second half, 2 km. You can start at 4 in the morning like I did.'],km:['2 km','Base camp to the top, on the map'],climb:['590 m','From the base camp, on the map'],fact:'The Hyolmo people of Helambu see Ama Yangri as a guardian who protects the valley.',
   lead:'Sunrise over a sea of clouds, on a hilltop full of prayer flags.',
   // Subash's own words, tidied. Rs = Nepali rupees. Base camp and Tarkeghyang were looked up on Subash's word: the tent price and the walk fit the base camp
   time:['1.5 to 2 hours','Walk up to the top'],
   there:'I went by motorbike from Kathmandu with one of my friends, on an FZ v2. We started pretty late, around 11, and rode all the way through Jarsing Pauwa and Melamchi. The road up is not paved, so a good bike helps a lot.',
   route:'We stayed one night in a tent at Ama Yangri Base Camp, because there is no proper hotel up there. We started walking around 4 in the morning, along with lots of other people, because we wanted to see the sunrise. From there it was 1.5 to 2 hours of walking. We were lucky and got to see it.',
   cost:[['One night in the tent, food included','Rs 1,000'],['Fuel, split between two','Rs 500'],['Snacks and food on the way','Rs 1,000'],['All of it, per person','about Rs 2,500']],
   wish:['Stay in Tarkeghyang, the village below the base camp. There are lots of hotels and they are way better.','Do not ride up in the dark. The road is steep and not paved, my bike was struggling, and the jungle at night was honestly terrifying.','If you like to hike less, stay at the base camp instead. Then pack good warm clothes, because you sleep in a tent.','Book before you go, above all in peak season. You can find the phone numbers on Google. Pay some money in advance so your place is safe.'],
   dir:'hikes/',still:'amayangri-wide-04',face:'nepal-jan2025-phone-06',beside:['amayangri-wide-12','The first colour over the clouds'],upright:['amayangri-a075-105','The golden tower and the wind in the flags'],
   pics:[['nepal-jan2025-phone-12','Before sunrise',.75],['nepal-jan2025-phone-08','The sun comes up over the clouds',.75],['amayangri-wide-08','Watching it rise'],['amayangri-a075-127','The golden tower on the top',.5625],['nepal-jan2025-phone-02','Looking up at the tower',.75],['nepal-jan2025-phone-06','Prayer flags and the high mountains',1.33],['amayangri-wide-04','Just below the top'],['nepal-jan2025-phone-05','Morning light',.75],['amayangri-wide-05','Morning sun on the top'],['amayangri-phone-03','In the sun again',.75],['amayangri-snap-154','Hundreds of strings of flags',.5625],['amayangri-a080-048','Clouds filling the valley',.75]],
   clips:[]},
  {id:'sailung',land:'nepal',name:'Sailung',place:'Dolakha',where:'Dolakha and Ramechhap, Nepal',when:'15 to 16 June 2025',short:'June 2025',lon:85.9743,lat:27.5614,az:.1,color:'#2c6e49',shape:'box',sure:true,
   height:['3,146 m','Height of the top'],trek:['walksailung','Ride and walk the whole way in 3D','From the lake at Kharidhunga through Mude and Sailung village to the top, 26 km. You start on a motorbike.'],km:['26 km','Kharidhunga to the top, on the map'],fact:'The name comes from the Tamang language: sai means a hundred, and lung means hills.',
   lead:'Round green hills, prayer flags and low clouds, just as the rain season starts.',
   // Subash's own words, tidied. Kharidhunga, the film city and the wall were looked up
   time:['2 days','From Kathmandu and back'],
   there:'We went all the way by motorbike, in the rain. It took us only 4 hours from Kathmandu to Kharidhunga. From Bhaktapur to Panchkhal the road was quite slippery. After that it was paved and no problem. We stopped at Dolalghat to eat something and rode on to Khadichaur. There we took the road on the right, the one to Sailung and Kalinchowk. From Khadichaur it was one and a half hours.',
   cost:'About Rs 2,500 per person for the whole trip.',
   route:['We started pretty late, at 11 in the morning, and reached Kharidhunga in the afternoon. There is a beautiful small lake, and the hotel was good too. We left our bags there and rode to the place where the international film city is being built, 30 minutes away. The road is good for the first half and unpaved after that. It was so, so beautiful, with the hills and the fog, like nobody had ever touched it. Then we went back to Kharidhunga and slept in the hotel.','We started at 9, in the rain, and it took us 2 hours to Sailung. It was the most beautiful thing. We also saw the Mini Great Wall. We ate daal bhat at Sailung and started back at 4. I was in Kathmandu at 9, because of the traffic and the road.'],
   wish:['Take a proper raincoat and proper shoes if you go in the rainy season.'],
   dir:'hikes/sailung-',films:[['film-1','My film from 15 June 2025'],['film-2','My film from 16 June 2025']],still:'phone-076',face:'phone-010',
   pics:[['phone-076','On the green hills',1.33],['phone-010','Sitting by the old stones',.75],['phone-053','Arms open to the hills',.75],['e4-142','The path between the hills'],['phone-008','Under the prayer flags',.75],['phone-102','Clouds coming over the forest',.75],['e4-187','A white stupa in the fog'],['e3-041','Stone steps up to a small stupa'],['phone-125','On an old motorbike',1.33],['e3-009','Three stone towers and prayer flags'],['phone-098','By the pond in the forest',.75],['e3-342','A stream in the forest'],['phone-038','A break in the grass',.75],['phone-150','By the lake at Kharidhunga, in the evening',.75],['e3-372','The last light on the lake']],
   clips:[]},
  {id:'catania',land:'sicily',city:true,name:'Catania',place:'Sicily',where:'On the east coast of Sicily, Italy',when:'9 to 11 November 2026',short:'9 Nov 2026',lon:15.087,lat:37.5025,az:.3,color:'#8f3d22',shape:'box',sure:true, // place read off the footage: Porta Garibaldi, the cathedral, the Roman theatre; dates from the camera
   lead:'By bike to the sea, black lava stone, and a Roman theatre between the houses.',
   fact:'The mountain behind the city is Etna, a volcano about 3,400 m high. Its summit is only about 30 km away, and the black stone you see all over the city is its lava.',
   // Looked up December 2026 (airport bus: AMTS; tickets: the archaeological park's own list; bike lane: opened January 2025). Subash's own story is missing
   looked:true,
   there:'The airport is right next to the city. The Alibus goes from the terminal to the centre and the main station in about 15 minutes, roughly every 20 to 25 minutes, from early morning until after midnight.',
   cost:[['Alibus from the airport','€4'],['Roman theatre and Odeon','€8, reduced €4'],['Roman amphitheatre','€4 to €6'],['The cathedral square and the fish market','free']],
   route:[['In the old town','The Roman theatre, the cathedral of Sant\'Agata, the Piazza Università and the fish market are all close together, so you can walk between them. The Roman amphitheatre lies in the Piazza Stesicoro, further up the Via Etnea. Porta Garibaldi stands at the western end of the Via Garibaldi, the street that starts at the cathedral square.'],['To the beach by bike','A bike lane of about two kilometres leads from the centre past the port towards the Plaia, the long sandy beach south of the city. It opened in January 2025.']],
   wishTitle:'Before you go',wish:['The Roman theatre closes at 19:00, with the last entry at 18:30.','On the first Sunday of the month the Roman theatre is free.'],
   dir:'hikes/sicily-',hero:'ride',face:'2743-32',
   pics:[['wide-11','At the beach'],['2743-32','Porta Garibaldi, a gate in black and white stripes'],['2741-39','The Roman theatre, with houses built right against it'],['phone-10','The bike, on the beach'],['ride-boardwalk','Over the wooden path on the beach'],['2775-61','Sand and waves'],['2756-05','The cathedral of Sant\'Agata'],['2757-27','Two horses on the Piazza Università'],['2780-74','By bike past the cathedral'],['2724-06','Breakfast'],['2751-50','A street in the old town'],['2736-09','The green door above the theatre'],['2778-38','On the bike lane'],['2744-09','Porta Garibaldi from close up'],['2762-61','The sea, with the sun in the picture'],['2723-49','The university, lit up at night'],['2792-24','The fish market in the evening'],['2791-09','What is left of the Roman amphitheatre, at night'],['phone-09','Pizza'],['phone-08','Pasta'],['2714-10','The plane, in the rain']],
   clips:[['2739','The Roman theatre'],['2783','Riding through the city in the evening'],['2788','The Piazza Università at night'],['2762','Waves on the beach']]},
  {id:'soinsee',land:'alps',name:'Soinsee',place:'Mangfall Mountains',where:'Mangfall Mountains, Germany',near:'Bayrischzell',when:'15 September 2026',short:'15 Sep 2026',lon:11.955,lat:47.6506,az:-.4,color:'#2c6e49',shape:'round',sure:true,
   height:['1,458 m','Height of the lake'],lead:'Blue sky, a gravel road through the forest, and a clear green lake at the end.',
   fact:'It is a small lake of about five hectares, and you can only get there on foot or by bike.',
   // Looked up December 2026: usual way from Geitau (komoot, gpswandern, mtbsepp, Bavarian lakes administration). Where Subash started is not known
   looked:true,km:['about 14 km','There and back'],climb:'about 680 m',time:['4 to 5 hours','Usual walking time'],
   there:'From Munich, the train RB55 to Bayrischzell stops in Geitau, a little over an hour from the main station. From Ingolstadt, add about an hour by regional train to Munich. By car there is a free hikers\' car park in Geitau.',
   cost:[['Train from Munich or Ingolstadt','in the Deutschlandticket'],['Car park in Geitau','free']],
   route:'The usual way starts in Geitau, at about 790 m. It is flat at first, past the glider airfield, then into the forest and up beside the stream. After the Mieseben a forest road climbs steadily to the Schellenbergalm. The last stretch to the lake is short and steep. You go back the same way.',
   wishTitle:'Before you go',wish:['Bring your own food and water. The Großtiefentalalm near the lake does not serve guests.','The lake is frozen for six to eight months of the year.','The lake lies in a protected area, so stay on the paths and take your rubbish home.'],
   dir:'hikes/soinsee-',hero:'2668',face:'2668-15',
   pics:[['2668-15','Sun on the clear water'],['2665-45','The path along the shore'],['2652-28','Early light in the forest'],['2662-10','Coming out of the trees'],['2680-33','One tree at the bend'],['2683-30','The flat valley at the bottom']],
   clips:[['2665','Walking up to the lake'],['2680','The road back down']]},
  {id:'seebensee',land:'alps',name:'Seebensee',place:'Tyrol',where:'Mieming Range, Tyrol, Austria',near:'Ehrwald',when:'18 August 2026',short:'18 Aug 2026',lon:10.9342,lat:47.3683,az:.35,color:'#3a4f8f',shape:'six',sure:true,
   height:['1,657 m','Height of the lake'],lead:'Green water in a bowl of grey rock, on a day full of clouds.',
   // Subash's own post, without the hashtags. Checked: the Deutschlandticket counts for trips from Germany to Ehrwald
   time:['About 2 hours','Train from Munich'],
   there:'It is one of the most beautiful mountain lakes in Austria, and you can get there without spending a fortune. Take the train from München Hbf to Ehrwald Zugspitzbahn. Then take the local bus to the Ehrwalder Almbahn. That is where the hike starts, and there are several ways up to the lake.',
   cost:[['Train from Munich','in the Deutschlandticket'],['Local bus in Ehrwald','about €1.60']],
   route:[['The easy way','Go over the Ehrwalder Alm and the Seebenalm to the Seebensee. It is longer, but much more relaxed.'],['Hoher Gang, the way I took','It is faster, but steep, rocky and challenging. In several places you climb over rocks and hold on to steel cables. You need good footing and a head for heights. The view at the end makes the struggle worth it.']],
   wishTitle:'Before you go',wish:['The Hoher Gang is a hard mountain trail. If you are not comfortable on steep, exposed ground, take the easy way.','Hiking sites also warn that the Hoher Gang is dangerous when it is wet.'],
   fact:'The big wall in the third picture is the Zugspitze, the highest mountain in Germany. It stands right across the valley.',
   dir:'hikes/austria-',hero:'2574',face:'2557-14',
   pics:[['2557-14','Arms open, on the shore'],['2549-20','Under the branches, by the water'],['2574-24','The Zugspitze behind the lake'],['phone-01','Looking up at the walls']],clips:[]},
  {id:'schrecksee',land:'alps',name:'Schrecksee',place:'Allgäu Alps',where:'Allgäu Alps, Germany',near:'Hinterstein',when:'17 June 2026',short:'17 Jun 2026',lon:10.4663,lat:47.4373,az:.5,color:'#2f6b72',shape:'round',sure:true,
   height:['1,813 m','Height of the lake'],lead:'A dark lake with a small island, high above the last trees.',
   fact:'The island was once a peninsula. In the 1950s the lake was dammed for hydropower, and the water rose around it.',
   // Looked up December 2026 (bergparadiese, bergzeit, die-gams for parking and bus). Subash's own way there is not known
   looked:true,km:['about 15 km','There and back'],climb:'1,030 to 1,200 m',time:['6 to 7 hours','Usual walking time'],
   there:'By train to Sonthofen, then bus 48 to Bad Hindelang and bus 49 to Hinterstein. By car, park at Auf der Höh at the end of the village, or at the cheaper car park Säge before the village.',
   cost:[['Regional train from Munich or Ingolstadt','in the Deutschlandticket'],['Car park Auf der Höh, one day','€10'],['Car park Säge, one day','€7'],['Bus 50, Hinterstein to Giebelhaus','€6.50, cash only']],
   route:'From Hinterstein, follow the small road towards the Giebelhaus to the power station at Auele. There the mountain path begins, up through the forest to the Taufersalpe at 1,338 m. After that it gets steeper, until you come over the edge and the lake lies in front of you. The sign at the power station says 2 hours 45 minutes to the lake. You go back the same way.',
   wishTitle:'Before you go',wish:['There is nothing to eat or buy at the lake. Bring enough food and water.','Bus 50 stops at the power station and saves you the road. The Deutschlandticket does not count on it.','Best from June to September. There can still be snow on the path before that.','Camping, fires and drones are forbidden. It is a nature reserve, and there are fines.'],
   dir:'hikes/schrecksee-',hero:'2401',face:'2390-71',
   pics:[['2390-71','The lake and its island'],['2403-40','Wooden boards over the wet meadow'],['2349-24','Flowers beside the path'],['2373-19','Looking back down the valley'],['2384-11','The path crossing the green slope'],['phone-00','Happy, with the island behind'],['2401-42','Down at the water'],['2408-13','The way around the shore'],['2413-23','The valley from above']],
   clips:[['2353','Cold water at the trough'],['2390','Clouds over the island'],['2408','Wind on the lake']]},
  {id:'herzogstand',land:'alps',name:'Herzogstand',place:'Bavarian Prealps',where:'Bavarian Prealps, Germany',near:'Walchensee',when:'31 May 2026',short:'31 May 2026',lon:11.3078,lat:47.6138,az:.15,color:'#b3341f',shape:'box',sure:true,
   height:['1,731 m','Height of the summit'],lead:'A long ridge with a lake on each side and the flat land running out to the horizon.',
   fact:'The ridge goes on to the Heimgarten, 1,790 m. The Kochelsee lies on one side and the Walchensee on the other.',
   // Looked up December 2026 (herzogstandbahn.de, hoehenrausch, Alpenverein, MVV). Whether Subash walked the whole round or took the cable car is not known
   looked:true,km:['about 14 km','The whole round'],climb:'1,150 to 1,200 m',time:['6 to 7.5 hours','Usual time for the round'],
   there:'By train from Munich to Kochel, then bus 328 (it used to be the 9608) to the stop Walchensee Herzogstandbahn. From Ingolstadt, add about an hour by regional train to Munich. By car, park at the valley station on the Walchensee.',
   cost:[['Train and bus from Munich or Ingolstadt','in the Deutschlandticket'],['Car park, one day','€7'],['Cable car, one way','€12'],['Cable car, up and down','€21']],
   route:'The classic round starts at the valley station, at about 800 m. A path leads up to the Herzogstandhaus at 1,575 m, and from there to the top of the Herzogstand. Then comes the best known part, the ridge to the Heimgarten, about two hours. From the Heimgarten you go down again to the Walchensee. Some people do it the other way around.',
   wishTitle:'Before you go',wish:['The cable car has been closed since 26 October 2026, because the valley station is being rebuilt. It should open again around the middle of May 2027. Until then you walk both ways.','The ridge is narrow. In some places there are steel cables, and you need good footing and a head for heights.'],
   dir:'hikes/herzogstand-',hero:'2298',face:'2298-13',
   pics:[['2298-13','The Kochelsee from the ridge'],['2290-60','Straight down to the flat land'],['2288-87','The ridge ahead'],['2299-57','The cross'],['2282-07','Paths over the green hills'],['2285-59','Where the mountains stop'],['2296-50','Clouds over the high Alps'],['2299-11','The Walchensee behind the hills']],
   clips:[['2299','Clouds over the Walchensee'],['2296','The high Alps from the ridge'],['2285','Where the mountains stop']]},
  {id:'mittenwald',land:'alps',name:'Mittenwald',place:'Karwendel',where:'Below the Karwendel, Germany',near:'Mittenwald',when:'24 May 2026',short:'24 May 2026',lon:11.2358,lat:47.4387,az:-.25,color:'#a8641a',shape:'round',sure:true, // Lautersee: Subash thinks so, and church, Laintal waterfall and lake lie on one signed loop, in the order of the photos
   height:['1,013 m','Height of the Lautersee'],fact:'The way up from the church through the Laintal valley passes the waterfall and ends at the Lautersee.',
   lead:'A painted church, a waterfall in the woods, and the Lautersee, green at the edge and blue in the middle.',
   // Looked up December 2026 (alpenwelt-karwendel.de, hoehenrausch). The order fits the photos
   looked:true,km:['6.9 km','From the town and back'],climb:['about 130 m','Lowest to highest point'],time:['About 2 hours','Usual walking time'],
   there:'The regional train goes from Munich to Mittenwald in a bit under two hours, and the walk starts right at the station. From Ingolstadt, add about an hour by regional train to Munich. By car, there is a free car park at the station.',
   cost:[['Train from Munich or Ingolstadt','in the Deutschlandticket'],['Car park P1 at the station','free']],
   route:'From the station, walk through the old town, past the painted church of St. Peter and Paul, to the Laintalstraße. The path follows the stream up the Laintal valley, past the waterfall, and reaches the Lautersee after about 45 minutes. A path goes around the lake. Then you go back through the valley. If you want more, the Ferchensee is only a little further.',
   wishTitle:'Before you go',wish:['In November 2026 the path through the Laintal was closed for construction work. Check with the tourist office in Mittenwald before you go.','You can eat at the lake, for example at the Lautersee-Alm. Check the opening days first.','In summer a hiking bus runs back from the Lautersee to Mittenwald.'],
   dir:'hikes/mittenwald-',hero:'2221',face:'2226-13',
   pics:[['2226-13','The Lautersee between the branches'],['2203-23','The painted church tower'],['2208-30','The waterfall in the Laintal'],['2221-20','The boathouse on the Lautersee'],['2245-34','The Karwendel over the meadow']],
   clips:[['2245','The Karwendel over the meadow']]},
  {id:'schoenfeld',land:'alps',name:'Schönfeldhütte',place:'Spitzingsee',where:'Mangfall Mountains, Germany',near:'Spitzingsee',when:'8 May 2026',short:'8 May 2026',lon:11.906,lat:47.665,az:-.3,color:'#a8641a',shape:'six',sure:true,
   height:['1,410 m','Height of the hut'],lead:'Open green slopes, a stony path, and a lake far below.',fact:'The hut stands at the foot of the Jägerkamp, 1,746 m.',
   dir:'hikes/schoenfeldhuette-',hero:'2137',face:'2135-25',
   pics:[['2135-25','The lake far below'],['2133-30','Where the path splits'],['2143-10','Around the corner'],['2150-40','Up into the bowl'],['2149-30','The road over the meadow'],['2142-50','One cloud standing up']],
   clips:[['2133','Looking back at the lake'],['2142','One cloud standing up'],['2150','Up into the bowl']]},
  {id:'tegernsee',land:'alps',name:'Tegernsee',place:'Upper Bavaria',where:'Upper Bavaria, Germany',near:'Tegernsee',when:'29 April 2026',short:'29 Apr 2026',lon:11.757,lat:47.712,az:.2,color:'#1f6f78',shape:'round',sure:true,
   lead:'Above the lake on a clear spring day, through the woods and past the farms.',
   dir:'hikes/tegernsee-',hero:'2112',face:'2124-32',
   pics:[['2124-32','Sun over the lake'],['2108-14','Wooden steps in the forest'],['2122-35','A bridge between the trees'],['2107-20','The lake behind the houses'],['2125-09','The meadow above the shore'],['2125-42','The road between the farms']],clips:[]}
];
const SUMMIT={id:'summit',name:'Top of the world',place:'Everest, 8,849 m',color:'#b3341f',shape:'round',scene:1,sky:null};
// the animals hidden on the climb
const WILD=[
  {id:'panda',name:'Red panda',the:'the red panda',The:'The red panda',place:'In the forest',color:'#b3441f',shape:'round',hint:'Loves trees, near the tea house',fact:'Red pandas live in the forests of the Himalaya, and Nepal is one of their homes.'},
  {id:'yak',name:'Yak',the:'the yak',The:'The yak',place:'On the trail',color:'#5a3d28',shape:'box',hint:'Walks the path past the bridge',fact:'Yaks carry loads up high, where the air is too thin for most animals.'},
  {id:'leopard',name:'Snow leopard',the:'the snow leopard',The:'The snow leopard',place:'Near base camp',color:'#4d5a66',shape:'six',hint:'Rests on a rock near base camp',fact:'People call it the ghost of the mountains, because almost nobody gets to see one.'},
  {id:'danphe',name:'Danphe',the:'the danphe',The:'The danphe',place:'By the river',color:'#1f7f64',shape:'six',hint:'Looks for food in the grass by the river',fact:'The Himalayan monal, the national bird of Nepal. He is the bright one, she is the brown one.'},
  {id:'otter',name:'Otters',the:'the otters',The:'The otters',place:'In the river',color:'#5b3f2c',shape:'round',hint:'On a rock in the water, below the tea house',fact:'Otters need clean rivers with plenty of fish. They are shy and hard to spot.'},
  {id:'langur',name:'Grey langurs',the:'the langurs',The:'The langurs',place:'Before the bridge',color:'#4d4a45',shape:'box',hint:'Sit on a boulder before the bridge',fact:'Langurs live in the forests of the Himalaya, some of them above 3,000 m.'},
  {id:'musk',name:'Musk deer',the:'the musk deer',The:'The musk deer',place:'After the bridge',color:'#7c614a',shape:'round',hint:'Drinks from the river after the bridge',fact:'It has no antlers. The males have two long teeth instead, like a tiny vampire.'},
  {id:'bear',name:'Black bear',the:'the bear',The:'The bear',place:'In the river',color:'#211d1f',shape:'six',hint:'Is fishing, higher up the river',fact:'The Himalayan black bear has a pale V on its chest. Look at it from far away.'},
  {id:'yeti',name:'Yeti',the:'the yeti',The:'The yeti',place:'Nobody will believe you',color:'#3a4f8f',shape:'round',hint:'High in the snow, only after dark',fact:'Nobody has ever proved it is real. You just waved at one.'}];
const foundOn=id=>{try{return localStorage.getItem('wild-'+id)}catch{return null}};
// the games, and the stamps for winning them
const GAMES=[
  {id:'kite',name:'Kite fight',place:'Four strings cut',color:'#b3341f',shape:'six',line:'Cut four kites in a minute'},
  {id:'lukla',name:'Lukla',title:'Land at Lukla',place:'Landed safely',color:'#2f62b5',shape:'round',line:'Land on a very short runway'},
  {id:'bridge',name:'Yak bridge',place:'Both dry',color:'#2f6b72',shape:'box',line:'Keep your balance in the wind'},
  {id:'bag',name:'Good bag',title:'Pack your bag',place:'Ready for anything',color:'#a8641a',shape:'round',line:'Pack four kilos for two days'}];
// the story through all the places (story.js) has one stamp of its own
const TALE_STAMP={id:'story',name:'The flags',place:'Hung on Kala Patthar',color:'#2f62b5',shape:'box'};
// the places you can visit, and the stamps for going there
const VISITS=[
  {id:'nepal',name:'All of Nepal',place:'By road',color:'#b3341f',shape:'round',line:'The whole country, every road, every peak'},
  {id:'tea',name:'Milk tea',place:'With Subash',color:'#a8641a',shape:'round',line:'Sit on the bench at the tea house'},
  {id:'basantapur',name:'Basantapur',place:'Kathmandu',color:'#8f2f22',shape:'box',line:'The old royal square'},
  {id:'patan',name:'Patan',place:'Lalitpur',color:'#6d5a4c',shape:'box',line:'Krishna Mandir and the golden gate'},
  {id:'ktm',name:'Kathmandu streets',place:'Kathmandu valley',color:'#8a5a34',shape:'box',line:'The real roads between the five squares, on foot, by bus or by motorbike'},
  {id:'bhaktapur',name:'Bhaktapur',place:'Bhaktapur',color:'#a04a28',shape:'box',line:'Nyatapola and the 55 windows'},
  {id:'square',name:'Old temples',place:'Patan and Bhaktapur',color:'#8f3d22',shape:'box',line:'Krishna Mandir and the five roofs'},
  {id:'swayambhu',name:'Swayambhu',place:'365 steps',color:'#a86f0c',shape:'round',line:'The stupa with the eyes'},
  {id:'pashupati',name:'Pashupatinath',place:'By the Bagmati',color:'#a8641a',shape:'box',line:'Golden roofs and evening lamps'},
  {id:'pokhara',name:'Pokhara',place:'By the lake',color:'#1f6f78',shape:'six',line:'Boats, paragliders, and a fish tail'},
  {id:'lumbini',name:'Lumbini',place:'Birthplace of the Buddha',color:'#4d6f2a',shape:'round',line:'A quiet garden in the south'},
  {id:'luklatown',name:'Lukla',place:'2,860 m',color:'#3a6ea5',shape:'round',line:'The short runway where the trek to Everest starts'},
  {id:'namche',name:'Namche Bazaar',place:'3,440 m',color:'#2d6da8',shape:'six',line:'The Sherpa town on the way to Everest'},
  {id:'tengboche',name:'Tengboche',place:'3,867 m',color:'#7b2f20',shape:'arch',line:'The monastery on the ridge, with Everest behind it'},
  {id:'ebc',name:'Everest Base Camp',place:'5,364 m',color:'#c96a16',shape:'six',line:'Tents on the ice, and the evening on Kala Patthar'},
  {id:'gaun',name:'Naya Gaun',place:'A made-up valley',color:'#4d6f2a',shape:'box',line:'The village that builds itself, a bit bigger every day'},
  {id:'tilicho',name:'Tilicho',place:'4,919 m',color:'#1f6a9c',shape:'six',line:'A blue lake under a wall of ice'},
  {id:'gosaikunda',name:'Gosaikunda',place:'4,380 m',color:'#3a4f8f',shape:'round',line:'The holy lake of Shiva'},
  // the whole walks, from the first village to the end (treks.js)
  {id:'walklukla',name:'Lukla to Namche',place:'17 km, the first two days',color:'#3a6ea5',shape:'box',line:'Twenty-one bridges and the big climb'},
  {id:'walknamche',name:'Namche to Tengboche',place:'9.4 km',color:'#2d6da8',shape:'round',line:'High over the river, with Everest in front'},
  {id:'walkebc',name:'Tengboche to Base Camp',place:'26 km',color:'#c96a16',shape:'six',line:'Up past the last trees and onto the glacier'},
  {id:'walkgosaikunda',name:'The way to Gosaikunda',place:'17 km from Dhunche',color:'#3f6b46',shape:'six',line:'From the bus stop to the holy lake'},
  {id:'walkamayangri',name:'The way up Ama Yangri',place:'3.9 km from Tarkeghyang',color:'#b3341f',shape:'round',line:'Through the forest to the golden tower'},
  {id:'walksailung',name:'The road to Sailung',place:'26 km from Kharidhunga',color:'#2c6e49',shape:'box',line:'By motorbike, then on foot over the hills'}];
const beenTo=id=>{try{return localStorage.getItem('been-'+id)}catch{return null}};
const wonOn=id=>{try{return localStorage.getItem('won-'+id)}catch{return null}};
const win=id=>{const first=!wonOn(id);if(first)try{localStorage.setItem('won-'+id,today())}catch{}return first};
// the walk and the games are only loaded when somebody asks for them
const load=src=>load[src]??=new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.fetchPriority='high';s.onload=ok;s.onerror=()=>{delete load[src];no()};document.head.append(s)});
const world=()=>window.WORLD||window.FLAT?Promise.resolve():new Promise(r=>addEventListener('world',r,{once:true}));
// all at the same time over the network, but run in this order
const line=list=>Promise.all(list.map(src=>load[src]??=new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.fetchPriority='high';s.async=false;s.onload=ok;s.onerror=()=>{delete load[src];no()};document.head.append(s)})));
const busy=on=>{let b=document.getElementById('busy');if(!b){b=make('p',{id:'busy',role:'status'},make('i',{}),'Getting ready');document.body.append(b)}b.hidden=!on;return on?new Promise(r=>requestAnimationFrame(()=>setTimeout(r,30))):0};
async function PLAY(id){const first=!load['walk.js'];try{if(first)await busy(true);await world();if(first)window.RESTING=true;if(window.WORLD){await line(['range.js','nepaldata.js','places.js','sacred.js','durbar.js','basantadata.js','basantapur.js','patandata.js','patan.js','bhaktadata.js','bhaktapur.js','swadata.js','swayambhu.js','pasdata.js','pashupati.js','ktm.js','festival.js','nepal.js','trek.js','treks.js','treks-everest.js','walk.js','story.js']);if(id==='lukla'||id==='bag')await load('play3d.js');else if(!PLACES.has(id)&&(id==='nepal'||VISITS.some(v=>v.id===id))){if(!first)await busy(true);window.RESTING=true;await PLACES.prepare(id);if(!first)busy(false)}}await load('games.js');window.RESTING=false;if(id==='walk')return WALK.enter();if(id==='story')return await STORY.open();if(VISITS.some(v=>v.id===id))return WALK.visit(id);if(id==='bridge')return WALK.on?WALK.startBridge():WALK.enter('bridge');GAMEBOX.open(id)}catch(e){console.error(e)}finally{window.RESTING=false;if(first)setTimeout(()=>busy(false),500)}}
const TREK_FACTS='The path, the distances, the heights, the forest and the place and size of every house come from maps and satellites. How the houses look, each single tree, the people and most of the exact photo spots are guesses.';
const FACE={ // simple faces for the animal stamps
  story(g){g.beginPath();g.moveTo(-96,-112);g.quadraticCurveTo(0,-46,96,-112);g.stroke();for(let i=0;i<5;i++){const x=-68+i*34,q=x/96,y=-79-33*q*q;g.save();g.translate(x,y);g.rotate((x>0?-1:1)*.34*Math.abs(q));i%2?g.fillRect(-12,2,24,30):g.strokeRect(-12,2,24,30);g.restore()}g.beginPath();g.moveTo(-84,0);g.lineTo(-40,-34);g.lineTo(-22,-22);g.lineTo(8,-46);g.lineTo(36,-16);g.lineTo(52,-26);g.lineTo(84,0);g.stroke()},
  panda(g){g.beginPath();g.arc(0,-46,40,0,7);g.stroke();for(const s of[-1,1]){g.beginPath();g.moveTo(s*16,-82);g.lineTo(s*44,-102);g.lineTo(s*38,-62);g.stroke();g.beginPath();g.ellipse(s*15,-50,6,8,0,0,7);g.fill();g.beginPath();g.moveTo(s*17,-38);g.lineTo(s*26,-20);g.stroke()}g.beginPath();g.ellipse(0,-34,7,5,0,0,7);g.fill()},
  yak(g){g.beginPath();g.ellipse(0,-42,28,38,0,0,7);g.stroke();for(const s of[-1,1]){g.beginPath();g.moveTo(s*20,-68);g.quadraticCurveTo(s*76,-62,s*58,-110);g.stroke();g.beginPath();g.arc(s*12,-50,5,0,7);g.fill();g.beginPath();g.arc(s*7,-20,3,0,7);g.fill()}g.beginPath();for(let i=-3;i<4;i++){g.moveTo(i*7,-80);g.lineTo(i*6,-62)}g.stroke()},
  leopard(g){g.beginPath();g.ellipse(0,-46,42,37,0,0,7);g.stroke();for(const s of[-1,1]){g.beginPath();g.arc(s*32,-80,12,0,7);g.stroke();g.beginPath();g.ellipse(s*16,-50,7,5,s*.4,0,7);g.fill();g.beginPath();g.moveTo(s*12,-28);g.lineTo(s*56,-34);g.moveTo(s*12,-24);g.lineTo(s*54,-20);g.stroke();for(const[x,y]of[[10,-72],[24,-66],[34,-52]]){g.beginPath();g.arc(s*x,y,3.4,0,7);g.fill()}}g.beginPath();g.moveTo(-6,-36);g.lineTo(6,-36);g.lineTo(0,-28);g.closePath();g.fill()},
  kite(g){g.beginPath();g.moveTo(6,-100);g.lineTo(50,-58);g.lineTo(6,-14);g.lineTo(-38,-58);g.closePath();g.moveTo(6,-100);g.lineTo(6,-14);g.moveTo(-38,-58);g.quadraticCurveTo(6,-98,50,-58);g.stroke();g.beginPath();g.moveTo(6,-14);g.lineTo(16,0);g.lineTo(-4,0);g.closePath();g.fill()},
  lukla(g){g.beginPath();g.moveTo(-70,-4);g.lineTo(70,-26);g.stroke();g.save();g.translate(0,-58);g.rotate(-.16);g.beginPath();g.moveTo(-46,-4);g.lineTo(26,-10);g.quadraticCurveTo(50,-4,44,6);g.lineTo(-20,8);g.closePath();g.fill();g.beginPath();g.moveTo(-46,-4);g.lineTo(-56,-28);g.lineTo(-42,-28);g.lineTo(-28,-6);g.fill();g.beginPath();g.moveTo(-14,-18);g.lineTo(34,-18);g.stroke();g.restore()},
  bridge(g){g.beginPath();g.moveTo(-80,-70);g.quadraticCurveTo(0,-10,80,-70);g.moveTo(-80,-34);g.quadraticCurveTo(0,20,80,-34);for(let i=-3;i<4;i++){const q=1-(i/3.6)**2;g.moveTo(i*22,-70+30*q+(1-q)*4);g.lineTo(i*22,-34+27*q)}g.stroke()},
  bag(g){g.beginPath();g.moveTo(-32,-8);g.lineTo(-32,-62);g.quadraticCurveTo(-32,-88,0,-88);g.quadraticCurveTo(32,-88,32,-62);g.lineTo(32,-8);g.closePath();g.moveTo(-20,-14);g.lineTo(-20,-42);g.lineTo(20,-42);g.lineTo(20,-14);g.moveTo(-32,-56);g.lineTo(32,-56);g.stroke();g.beginPath();g.ellipse(0,-98,26,8,0,0,7);g.fill()},
  tea(g){g.beginPath();g.moveTo(-34,-72);g.lineTo(-26,-8);g.lineTo(26,-8);g.lineTo(34,-72);g.closePath();g.stroke();g.beginPath();g.moveTo(-31,-54);g.lineTo(-26,-10);g.lineTo(26,-10);g.lineTo(31,-54);g.closePath();g.fill();for(const x of[-14,4,22]){g.beginPath();g.moveTo(x,-82);g.quadraticCurveTo(x-12,-93,x,-102);g.quadraticCurveTo(x+10,-110,x,-120);g.stroke()}},
  ktm(g){g.beginPath();g.arc(-34,26,17,0,7);g.moveTo(51,26);g.arc(34,26,17,0,7);g.stroke();g.beginPath();g.moveTo(-34,26);g.lineTo(-12,-2);g.lineTo(18,-2);g.lineTo(34,26);g.moveTo(18,-2);g.lineTo(14,-20);g.lineTo(26,-22);g.moveTo(-30,-4);g.lineTo(-8,-6);g.stroke();g.fillRect(-66,-34,14,26);g.fillRect(-46,-58,18,44);g.fillRect(40,-50,20,40);g.fillRect(-4,-76,14,38);g.beginPath();g.moveTo(-10,-76);g.lineTo(3,-96);g.lineTo(16,-76);g.fill()},
  bhaktapur(g){g.translate(0,-2);g.scale(.88,.88);for(let i=0;i<3;i++)g.fillRect(-58+i*7,-8-i*8,116-i*14,7);for(let i=0;i<5;i++){const w=46-i*8,y=-38-i*18;g.beginPath();g.moveTo(-w,y);g.quadraticCurveTo(-w*.6,y-3,-w*.42,y-10);g.lineTo(w*.42,y-10);g.quadraticCurveTo(w*.6,y-3,w,y);g.closePath();g.fill();g.fillRect(-w*.42,y,w*.84,7)}for(const x of[-26,-13,0,13,26])g.fillRect(x-2,-33,4,10);g.beginPath();g.moveTo(-5,-120);g.lineTo(0,-140);g.lineTo(5,-120);g.fill()},
  patan(g){g.translate(0,-4);g.scale(.9,.9);g.fillRect(-54,-12,108,8);g.fillRect(-46,-20,92,7);const r=(y,w,h,n)=>{g.fillRect(-w,y-5,w*2,5);for(let i=0;i<n;i++){const x=-w+w*.16+i*(w*1.68)/(n-1);g.fillRect(x-2.2,y,4.4,h)}for(let i=0;i<3;i++){const x=(i-1)*w*.8;g.beginPath();g.moveTo(x-8,y-6);g.lineTo(x-8,y-13);g.lineTo(x,y-24);g.lineTo(x+8,y-13);g.lineTo(x+8,y-6);g.fill()}};r(-42,40,22,6);r(-72,25,20,4);g.beginPath();g.moveTo(-12,-77);g.quadraticCurveTo(-11,-108,-3,-120);g.lineTo(0,-130);g.lineTo(3,-120);g.quadraticCurveTo(11,-108,12,-77);g.closePath();g.fill()},
  basantapur(g){g.translate(0,-12);g.scale(.9,.9);for(const[y,w,h]of[[-22,58,0],[-44,46,0],[-64,34,0],[-82,22,0]]){g.beginPath();g.moveTo(-w,y);g.quadraticCurveTo(-w*.6,y-4,-w*.45,y-11);g.lineTo(w*.45,y-11);g.quadraticCurveTo(w*.6,y-4,w,y);g.closePath();g.fill();g.fillRect(-w*.42,y,w*.84,8)}g.strokeRect(-40,-14,80,18);for(let i=0;i<4;i++)g.strokeRect(-32+i*18,-9,9,9);g.beginPath();g.moveTo(-5,-93);g.lineTo(0,-116);g.lineTo(5,-93);g.fill();for(const s of[-1,1])g.fillRect(s*62-9,-8,18,12)},
  square(g){for(let i=0;i<4;i++){const w=62-i*14,y=-14-i*23;g.beginPath();g.moveTo(-w,y);g.quadraticCurveTo(-w*.6,y-5,-w*.42,y-15);g.lineTo(w*.42,y-15);g.quadraticCurveTo(w*.6,y-5,w,y);g.closePath();g.fill();g.fillRect(-w*.36,y,w*.72,9)}g.fillRect(-46,-6,92,8);g.beginPath();g.moveTo(-6,-96);g.lineTo(0,-116);g.lineTo(6,-96);g.fill()},
  swayambhu(g){g.beginPath();g.arc(0,-4,62,Math.PI,0);g.closePath();g.stroke();g.strokeRect(-24,-90,48,26);for(const s of[-1,1]){g.beginPath();g.ellipse(s*11,-78,8,4,0,0,7);g.fill()}g.beginPath();g.arc(0,-70,3,0,4);g.stroke();for(let i=0;i<5;i++)g.fillRect(-18+i*3,-98-i*6,36-i*6,4);},
  pokhara(g){g.beginPath();g.moveTo(-80,-40);g.lineTo(-44,-70);g.lineTo(-30,-60);g.lineTo(-4,-108);g.lineTo(4,-98);g.lineTo(12,-106);g.lineTo(36,-62);g.lineTo(52,-72);g.lineTo(80,-40);g.stroke();g.beginPath();g.moveTo(-34,-24);g.quadraticCurveTo(0,-6,34,-24);g.lineTo(24,-10);g.lineTo(-24,-10);g.closePath();g.fill();g.beginPath();g.moveTo(-70,0);g.quadraticCurveTo(-52,-8,-35,0);g.quadraticCurveTo(-18,8,0,0);g.quadraticCurveTo(18,-8,35,0);g.quadraticCurveTo(52,8,70,0);g.stroke()},
  lumbini(g){for(let i=-2;i<3;i++){g.save();g.translate(0,-16);g.rotate(i*.55);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-26,-40,0,-82+Math.abs(i)*10);g.quadraticCurveTo(26,-40,0,0);g.stroke();g.restore()}g.beginPath();g.moveTo(-66,-8);g.quadraticCurveTo(0,14,66,-8);g.stroke()},
  nepal(g){g.beginPath();g.moveTo(-86,-8);g.lineTo(-52,-54);g.lineTo(-36,-40);g.lineTo(-10,-92);g.lineTo(8,-66);g.lineTo(24,-84);g.lineTo(50,-38);g.lineTo(62,-48);g.lineTo(86,-8);g.stroke();g.beginPath();g.moveTo(-10,-92);g.lineTo(-10,-118);g.lineTo(12,-106);g.closePath();g.fill();g.setLineDash([12,9]);g.beginPath();g.moveTo(-74,0);g.quadraticCurveTo(-30,-34,0,-14);g.quadraticCurveTo(30,4,72,-14);g.stroke();g.setLineDash([])},
  pashupati(g){for(const[w,y]of[[70,-30],[42,-70]]){g.beginPath();g.moveTo(-w,y);g.quadraticCurveTo(-w*.6,y-5,-w*.45,y-24);g.lineTo(w*.45,y-24);g.quadraticCurveTo(w*.6,y-5,w,y);g.closePath();g.fill()}g.strokeRect(-30,-30,60,24);g.strokeRect(-18,-70,36,14);g.beginPath();g.moveTo(-6,-94);g.lineTo(0,-116);g.lineTo(6,-94);g.fill();g.beginPath();g.moveTo(-76,2);g.quadraticCurveTo(-56,-6,-38,2);g.quadraticCurveTo(-19,10,0,2);g.quadraticCurveTo(19,-6,38,2);g.quadraticCurveTo(57,10,76,2);g.stroke()},
  tilicho(g){g.beginPath();g.moveTo(-84,-34);g.lineTo(-52,-82);g.lineTo(-30,-62);g.lineTo(0,-108);g.lineTo(34,-60);g.lineTo(52,-76);g.lineTo(84,-34);g.stroke();for(let i=0;i<7;i++){g.strokeRect(-60+i*17,-46+(i%2)*5,13,16)}for(const[y,w]of[[-16,66],[-4,44]]){g.beginPath();g.moveTo(-w,y);g.quadraticCurveTo(-w/2,y-9,0,y);g.quadraticCurveTo(w/2,y+9,w,y);g.stroke()}},
  gosaikunda(g){g.beginPath();g.moveTo(0,-14);g.lineTo(0,-112);g.moveTo(-30,-104);g.quadraticCurveTo(-32,-68,0,-68);g.quadraticCurveTo(32,-68,30,-104);g.stroke();for(const[x,y]of[[-30,-104],[0,-112],[30,-104]]){g.beginPath();g.moveTo(x-7,y);g.lineTo(x,y-16);g.lineTo(x+7,y);g.fill()}g.beginPath();g.moveTo(-9,-52);g.lineTo(9,-34);g.lineTo(-9,-34);g.lineTo(9,-52);g.closePath();g.fill();for(const[y,w]of[[-12,70],[0,46]]){g.beginPath();g.ellipse(0,y,w,6,0,0,7);g.stroke()}},
  luklatown(g){g.beginPath();g.moveTo(-88,-52);g.lineTo(-56,-92);g.lineTo(-36,-70);g.lineTo(-6,-112);g.lineTo(26,-72);g.lineTo(46,-90);g.lineTo(88,-50);g.stroke();g.beginPath();g.moveTo(-26,6);g.lineTo(-7,-44);g.lineTo(9,-44);g.lineTo(34,6);g.closePath();g.stroke();for(let i=0;i<4;i++){const y=-38+i*12,h=5+i*1.6;g.fillRect(.6+i*.8-1.2,y,2.4+i*.7,h)}g.save();g.translate(38,-62);g.rotate(.2);g.fillRect(-24,-2.4,48,4.8);g.fillRect(-3,-13,6,29);g.fillRect(-9,12,18,3.4);g.restore();for(const[x,y]of[[-62,-26],[-46,-34],[-66,-8],[-44,-14],[58,-20],[72,-6]]){g.fillRect(x-7,y-3,14,9);g.beginPath();g.moveTo(x-10,y-3);g.lineTo(x,y-11);g.lineTo(x+10,y-3);g.fill()}},
  ebc(g){g.beginPath();g.moveTo(-92,-34);g.lineTo(-58,-84);g.lineTo(-42,-68);g.lineTo(2,-130);g.lineTo(24,-98);g.lineTo(40,-108);g.lineTo(92,-34);g.stroke();for(const[x,y,s]of[[-52,14,30],[6,4,26],[54,20,32]]){g.beginPath();g.ellipse(x,y,s,s*.86,0,Math.PI,0);g.fill()}g.save();g.globalCompositeOperation='destination-out';for(const[x,y,s]of[[-52,14,30],[6,4,26],[54,20,32]]){g.beginPath();g.ellipse(x,y+1,s*.36,s*.56,0,Math.PI,0);g.fill()}g.restore();g.beginPath();g.moveTo(-30,-44);g.lineTo(-30,-20);g.moveTo(-88,-8);g.lineTo(-30,-44);g.lineTo(40,-12);g.stroke();for(let i=0;i<4;i++)g.fillRect(-80+i*13,-10-i*8,8,8);for(let i=0;i<4;i++)g.fillRect(-20+i*14,-36+i*7,8,8);g.fillRect(-92,30,184,3)},
  tengboche(g){g.beginPath();g.moveTo(-88,-58);g.lineTo(-60,-92);g.lineTo(-44,-76);g.lineTo(-18,-118);g.lineTo(4,-84);g.lineTo(18,-96);g.lineTo(52,-128);g.lineTo(66,-92);g.lineTo(88,-60);g.stroke();g.fillRect(-46,-34,92,40);g.fillRect(-28,-58,56,22);g.beginPath();g.moveTo(-38,-58);g.lineTo(-10,-78);g.lineTo(10,-78);g.lineTo(38,-58);g.fill();g.fillRect(-2,-90,4,13);g.save();g.globalCompositeOperation='destination-out';for(const x of[-34,-20,20,34])g.fillRect(x-4,-24,8,14);g.fillRect(-8,-20,16,26);for(const x of[-16,0,16])g.fillRect(x-3,-52,6,9);g.restore();for(let i=0;i<4;i++)g.fillRect(-14-i*7,9+i*5,28+i*14,3)},
  gaun(g){g.beginPath();g.moveTo(-88,-70);g.lineTo(-40,-112);g.lineTo(-10,-86);g.lineTo(30,-120);g.lineTo(88,-70);g.stroke();for(const[x,y,s]of[[-50,-30,1],[4,-52,.8],[52,-24,1.1]]){g.fillRect(x-17*s,y,34*s,24*s);g.beginPath();g.moveTo(x-25*s,y);g.lineTo(x,y-22*s);g.lineTo(x+25*s,y);g.fill()}},
  namche(g){g.beginPath();g.moveTo(-86,-62);g.lineTo(-50,-98);g.lineTo(-30,-80);g.lineTo(0,-122);g.lineTo(26,-84);g.lineTo(46,-102);g.lineTo(86,-62);g.stroke();for(const[r,n]of[[78,7],[52,5]])for(let i=0;i<n;i++){const a=Math.PI*(.04+.92*i/(n-1)),x=Math.cos(a)*r,y=-4-Math.sin(a)*r*.58;g.fillRect(x-6.5,y-4,13,9);g.beginPath();g.moveTo(x-9,y-4);g.lineTo(x,y-12);g.lineTo(x+9,y-4);g.fill()}g.beginPath();g.arc(0,0,13,Math.PI,0);g.closePath();g.fill();g.fillRect(-16,0,32,5);g.beginPath();g.moveTo(-4,-13);g.lineTo(0,-27);g.lineTo(4,-13);g.fill()},
  schrecksee(g){g.beginPath();g.moveTo(-86,-34);g.lineTo(-46,-84);g.lineTo(-22,-62);g.lineTo(18,-104);g.lineTo(52,-60);g.lineTo(86,-34);g.stroke();g.beginPath();g.moveTo(-34,-14);g.quadraticCurveTo(-6,-46,30,-16);g.closePath();g.fill();for(const[x,h]of[[-8,20],[4,24],[14,17]]){g.beginPath();g.moveTo(x-7,-24);g.lineTo(x,-26-h);g.lineTo(x+7,-24);g.fill()}for(const[y,w]of[[-12,80],[1,54]]){g.beginPath();g.moveTo(-w,y);g.lineTo(w,y);g.stroke()}},
  seebensee(g){g.beginPath();g.moveTo(-88,-14);g.lineTo(-70,-104);g.lineTo(-48,-88);g.lineTo(-22,-30);g.moveTo(88,-14);g.lineTo(74,-92);g.lineTo(54,-98);g.lineTo(24,-30);g.stroke();g.beginPath();g.moveTo(-30,-48);g.lineTo(-12,-74);g.lineTo(6,-66);g.lineTo(16,-80);g.lineTo(34,-52);g.stroke();for(const[y,w]of[[-20,58],[-8,72],[4,46]]){g.beginPath();g.moveTo(-w,y);g.quadraticCurveTo(-w/2,y-7,0,y);g.quadraticCurveTo(w/2,y+7,w,y);g.stroke()}},
  soinsee(g){g.beginPath();g.moveTo(-86,-30);g.quadraticCurveTo(-50,-64,-20,-42);g.lineTo(4,-84);g.lineTo(18,-76);g.lineTo(30,-94);g.lineTo(48,-56);g.lineTo(86,-30);g.stroke();for(const[x,h]of[[-60,62],[-40,48],[66,56]]){for(let i=0;i<3;i++){g.beginPath();const y=-22-i*h*.26,q=15-i*3.5;g.moveTo(x-q,y);g.lineTo(x,y-h*.42);g.lineTo(x+q,y);g.fill()}}g.beginPath();g.ellipse(0,-8,78,12,0,0,7);g.stroke()},
  tegernsee(g){g.beginPath();g.moveTo(-88,-48);g.quadraticCurveTo(-50,-84,-14,-58);g.quadraticCurveTo(26,-88,88,-48);g.stroke();g.beginPath();g.arc(16,-98,11,0,7);g.fill();g.beginPath();g.moveTo(-18,-20);g.lineTo(22,-20);g.lineTo(14,-10);g.lineTo(-10,-10);g.closePath();g.fill();g.beginPath();g.moveTo(2,-22);g.lineTo(2,-54);g.lineTo(24,-26);g.closePath();g.fill();for(const[y,w]of[[-30,84],[-2,70]]){g.beginPath();g.moveTo(-w,y);g.quadraticCurveTo(-w*.75,y-6,-w/2,y);g.moveTo(w/2,y);g.quadraticCurveTo(w*.75,y+6,w,y);g.stroke()}},
  schoenfeld(g){g.beginPath();g.moveTo(-90,-20);g.lineTo(-40,-92);g.lineTo(-6,-52);g.moveTo(40,-60);g.lineTo(58,-74);g.lineTo(90,-20);g.stroke();g.beginPath();g.moveTo(-36,-40);g.lineTo(4,-72);g.lineTo(46,-40);g.closePath();g.fill();g.strokeRect(-26,-38,62,32);g.fillRect(-4,-26,16,20)},
  amayangri(g){for(let i=0;i<5;i++){g.fillRect(-68+i*30,-104+Math.abs(i-2)*-5,18,20)}g.beginPath();g.moveTo(-80,-112);g.quadraticCurveTo(0,-92,80,-112);g.stroke();g.beginPath();g.arc(0,-44,24,Math.PI,0);g.fill();for(const[x,y,r]of[[-56,-22,17],[-28,-30,20],[4,-24,18],[34,-30,19],[60,-21,15]]){g.beginPath();g.arc(x,y,r,Math.PI,0);g.stroke()}g.beginPath();g.moveTo(-76,-18);g.lineTo(78,-18);g.stroke()},
  sailung(g){for(const[a,b,c,h]of[[-88,-34,20,-74],[-14,36,88,-92]]){g.beginPath();g.moveTo(a,-34);g.quadraticCurveTo(b,h*1.35,c,-34);g.stroke()}for(const[y,a,b]of[[-24,-84,30],[-12,-50,84],[0,-84,10]]){g.beginPath();g.moveTo(a,y);g.lineTo(b,y);g.stroke()}},
  herzogstand(g){g.beginPath();g.moveTo(-88,-8);g.lineTo(-52,-34);g.lineTo(-30,-28);g.lineTo(8,-58);g.lineTo(40,-34);g.lineTo(58,-42);g.lineTo(88,-8);g.stroke();g.lineWidth=9;g.beginPath();g.moveTo(8,-56);g.lineTo(8,-118);g.moveTo(-14,-98);g.lineTo(30,-98);g.stroke()},
  mittenwald(g){g.beginPath();g.moveTo(-88,-6);g.lineTo(-60,-52);g.lineTo(-44,-40);g.lineTo(-20,-72);g.moveTo(30,-60);g.lineTo(48,-76);g.lineTo(88,-6);g.stroke();g.strokeRect(-14,-74,34,70);g.beginPath();g.moveTo(-18,-74);g.quadraticCurveTo(-20,-92,3,-96);g.quadraticCurveTo(26,-92,24,-74);g.closePath();g.fill();g.beginPath();g.moveTo(3,-94);g.lineTo(3,-120);g.moveTo(-5,-112);g.lineTo(11,-112);g.stroke();g.beginPath();g.arc(3,-56,8,0,7);g.stroke();g.beginPath();g.moveTo(-6,-4);g.lineTo(-6,-26);g.quadraticCurveTo(3,-38,12,-26);g.lineTo(12,-4);g.fill()},
  hiker(g){g.beginPath();g.arc(0,-40,32,0,7);g.stroke();g.beginPath();g.moveTo(-34,-56);g.lineTo(-28,-90);g.quadraticCurveTo(2,-104,30,-84);g.lineTo(34,-56);g.closePath();g.fill();for(const s of[-1,1]){g.beginPath();g.arc(s*12,-38,4,0,7);g.fill()}g.beginPath();g.arc(0,-32,13,.35,2.8);g.stroke()},
  danphe(g){g.beginPath();g.moveTo(-62,-4);g.quadraticCurveTo(-30,-52,6,-54);g.quadraticCurveTo(10,-82,32,-80);g.quadraticCurveTo(48,-78,48,-64);g.lineTo(64,-58);g.lineTo(47,-54);g.quadraticCurveTo(48,-10,4,-6);g.closePath();g.fill();for(let i=0;i<4;i++){g.beginPath();g.moveTo(26+i*3,-80);g.lineTo(8+i*7,-106-(i%2)*6);g.stroke();g.beginPath();g.arc(8+i*7,-108-(i%2)*6,4,0,7);g.fill()}g.fillStyle='#fffaf1';g.beginPath();g.arc(35,-67,4,0,7);g.fill()},
  yeti(g){g.beginPath();for(let i=0;i<=28;i++){const a=i/28*2*Math.PI,r=i%2?43:52;g.lineTo(Math.cos(a)*r,-48+Math.sin(a)*r)}g.stroke();g.beginPath();g.ellipse(0,-42,28,25,0,0,7);g.stroke();for(const s of[-1,1]){g.beginPath();g.arc(s*10,-48,5,0,7);g.fill();g.beginPath();g.moveTo(s*7,-30);g.lineTo(s*5,-22);g.stroke()}g.beginPath();g.moveTo(-14,-30);g.lineTo(14,-30);g.stroke()}};
const SITE='iamsubashhamal.com.np';

// leave a page without the browser jumping to the top of the climb
// Flights go from the place you are at (HERE) to any other: #fly-alps, #fly-nepal (the summit), #fly-<hike id>, #fly-v_<3D place>
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
window.HERE='everest';
const canFly=id=>id?.startsWith('v_walk')?false:id==='alps'||id==='nepal'||HIKES.some(h=>h.id===id&&h.lon&&h.land!=='sicily')||(id?.startsWith('v_')&&VISITS.some(v=>v.id===id.slice(2)));
// the free flight, see soar.js: #soar from Pokhara, #soar-alps, #soar-back where the last one ended, #soar-<hike id> and #soar-v_<3D place>
const canSoar=id=>!id||id==='back'||id==='alps'||(canFly(id)&&id!=='nepal'&&id!=='v_tea');
const flights={get on(){try{return localStorage.getItem('flights')!=='off'}catch{return true}},set on(v){try{localStorage.setItem('flights',v?'on':'off')}catch{}}};
// get the flight ready before anybody presses the button. Phones wait until a finger is on it
const readyToFly=(...lands)=>{if(window.FLAT||!window.THREE||!flights.on||calm)return;load('flight.js').then(()=>FLY.ready(...lands)).catch(()=>{})};
for(const e of['pointerover','touchstart','focusin'])addEventListener(e,q=>{const a=q.target.closest?.('a[href^="#fly-"]');if(!a)return;const id=a.hash.slice(5),h=HIKES.find(h=>h.id===id),land=h?h.land:id==='alps'?'alps':'nepal',from=window.HERE==='alps'||HIKES.some(h=>h.id===HERE&&h.land==='alps')?'alps':'nepal';readyToFly(...new Set([from,land,...(id==='nepal'&&HERE==='everest'?['alps']:[])]))},{passive:true});
// the stops on the climb: height and name. #climb-<height> goes straight to one
const CLIMB=[[2000,'The river'],[2600,'The tea house'],[3300,'The bridge'],[5364,'Base camp'],[5650,'The icefall'],[6400,'Camp 2'],[7906,'South Col'],[8849,'The summit']];
const leave=()=>{try{history.pushState(null,'',location.pathname+location.search)}catch{location.hash='climb'}window.openPage()};
// every hike has a plain address of its own (made by build.mjs), so a shared link shows its picture and name
const LIVE='https://sebusubash-rgb.github.io',cleanUrl=h=>(window.claude||!/^http/.test(location.protocol)?LIVE:location.origin)+'/trails/'+h.id+'/';
const shareBtn=h=>{const say='Share this '+(h.city?'trip':'hike'),b=make('button',{type:'button',className:'go plain',textContent:say});
  b.onclick=async()=>{const url=cleanUrl(h);try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)await navigator.share({title:h.name,url});else{await navigator.clipboard.writeText(url);b.textContent='Link copied';setTimeout(()=>b.textContent=say,2000)}}catch(e){if(e?.name!=='AbortError')b.replaceWith(make('a',{href:url,textContent:url}))}};return b};
const make=(tag,props={},...kids)=>{const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e};

// a rubber stamp, drawn by hand on a canvas
function stamp(h,note=h.short||'Date',size=360){
  const c=make('canvas',{width:size,height:size}),g=c.getContext('2d'),k=size/360;c.setAttribute('role','img');c.setAttribute('aria-label','Stamp: '+h.name);
  g.scale(k,k);g.translate(180,180);g.rotate({round:-.16,box:.1,six:-.07}[h.shape]);g.strokeStyle=g.fillStyle=h.color;g.lineJoin='round';
  const path=r=>{g.beginPath();if(h.shape==='round')g.arc(0,0,r,0,7);else if(h.shape==='box')g.rect(-r,-r*.74,r*2,r*1.48);else for(let i=0;i<6;i++)g.lineTo(Math.cos(i*Math.PI/3)*r,Math.sin(i*Math.PI/3)*r);g.closePath()};
  g.lineWidth=8;path(152);g.stroke();g.lineWidth=2.5;path(138);g.stroke();
  if(FACE[h.id]){g.lineWidth=5;g.lineCap='round';FACE[h.id](g)}else{
  g.lineWidth=5;g.beginPath();g.moveTo(-84,-6);g.lineTo(-34,-62);g.lineTo(-14,-42);g.lineTo(16,-84);g.lineTo(84,-6);g.stroke();
  g.beginPath();g.moveTo(-8,-51);g.lineTo(6,-52);g.lineTo(16,-62);g.lineTo(28,-52);g.lineTo(40,-56);g.stroke()}
  g.textAlign='center';g.font='600 42px Khand, sans-serif';g.fillText(h.name.toUpperCase(),0,h.shape==='box'?30:38,232);
  g.font='500 25px Khand, sans-serif';g.fillText(h.place,0,h.shape==='box'?58:68,220);g.fillText(note,0,h.shape==='box'?84:98,150);
  // worn ink
  g.globalCompositeOperation='destination-out';let s=h.name.length*97+7;const r=()=>(s=s*16807%2147483647)/2147483647;
  for(let i=0;i<620;i++){g.globalAlpha=r()*.8;g.beginPath();g.arc(r()*340-170,r()*340-170,r()*r()*4.2,0,7);g.fill()}
  return c}

// SNAP is set by app.js: it photographs the 3D scene at a point on the climb
let SNAP=null;const shots={};
const shot=(at,sky,w=900,h=600)=>{const k=[at,sky,w].join();if(!shots[k]&&SNAP)shots[k]=SNAP(at,sky,w,h);return shots[k]||null};
const pic=(at,sky,alt,w,h)=>{const i=make('img',{alt,src:'poster.webp',width:w||900,height:h||600});setTimeout(()=>{const c=shot(at,sky,w,h);if(c)i.src=c.url||(c.url=c.toDataURL('image/jpeg',.86))},30);return i};

const reached=()=>{try{return localStorage.getItem('summit')}catch{return null}};
const today=()=>new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});

function top_(title,lead,back){
  const b=make('button',{type:'button',className:'close',onclick:()=>{back?location.hash=back:leave()}});b.setAttribute('aria-label',back?'Back':'Close');
  b.innerHTML=back?'<svg viewBox="0 0 24 24"><path d="M20 12H5M11 6l-6 6 6 6"/></svg>':'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  return make('div',{className:'top'},make('div',{},make('h2',{id:'sheetTitle',textContent:title}),make('p',{className:'lead',textContent:lead})),b)}

// real photos and short silent videos of a hike
const photo=(h,n,alt,big)=>make('img',{alt:alt||'',src:h.dir+n+(big?'':'-s')+'.webp',width:big?1920:760,height:big?1080:428,loading:big?'eager':'lazy',decoding:'async'});
const watch=new IntersectionObserver(all=>{for(const e of all){const v=e.target;if(e.isIntersecting){v.preload='auto';v.play().catch(()=>{})}else v.pause()}},{threshold:.2});
// an edited film with a player (the music was taken out)
const movie=(h,n,alt)=>{const v=clip(h,n,alt);v.src=h.dir+n+'.mp4';v.poster=h.dir+n+'.webp';v.controls=true;return v};
const clip=(h,n,alt)=>{const v=make('video',{src:h.dir+n+'-loop.mp4',poster:h.dir+n+'-loop.webp',muted:true,loop:true,playsInline:true,preload:'none',width:1280,height:720,controls:calm});v.setAttribute('muted','');v.setAttribute('aria-label',alt);if(!calm)watch.observe(v);return v};
// the pictures open large, with arrows, keys and swiping
function big(list,i){const box=make('dialog',{id:'big'}),row=make('div',{className:'strip',tabIndex:0});row.setAttribute('aria-label','Photos, swipe or use the arrow keys');
  const imgs=list.map(([h,n,t],k)=>{const im=photo(h,n,t);im.loading='lazy';return make('figure',{},im,make('figcaption',{},make('b',{textContent:h.name}),' '+t))});row.append(...imgs);
  const at=()=>Math.round(row.scrollLeft/row.clientWidth),sharp=k=>{for(const q of[k,k+1,k-1]){const f=list[q];if(f&&!imgs[q].done){imgs[q].done=1;const im=new Image;im.onload=()=>imgs[q].querySelector('img').src=im.src;im.src=f[0].dir+f[1]+'.webp'}}},go=(k,how='smooth')=>{k=(k+list.length)%list.length;row.scrollTo({left:k*row.clientWidth,behavior:calm?'instant':how});sharp(k)};
  const b=(t,l,f,c)=>{const e=make('button',{type:'button',className:c,textContent:t,onclick:f});e.setAttribute('aria-label',l);return e};
  box.append(row,b('‹','Previous photo',()=>go(at()-1),'prev'),b('›','Next photo',()=>go(at()+1),'next'),b('×','Close',()=>box.close(),'shut'));
  box.onkeydown=e=>{e.stopPropagation();if(e.key==='ArrowRight'){e.preventDefault();go(at()+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(at()-1)}};
  row.onscroll=()=>sharp(at());row.onclick=e=>{if(e.target.tagName!=='IMG')box.close()};const off=()=>box.close();addEventListener('hashchange',off);box.onclose=()=>{removeEventListener('hashchange',off);box.remove()};
  document.body.append(box);box.showModal();go(i,'instant');row.focus()}
const gallery=list=>{const mixed=list.some(p=>p[3]),box=make('div',{className:mixed?'pics mixed':'pics real'},...list.map(([h,n,t,r=1.78],i)=>{const f=make('figure',{},make('button',{type:'button',onclick:()=>big(list,i)},photo(h,n,t)),make('figcaption',{textContent:t}));if(mixed)f.style.setProperty('--r',r);return f}));return box};
// the 3D map is loaded when a page with a map opens, and thrown away when that page closes
let endMap=null;const atlas=(land,focus,cls='')=>{const box=make('div',{className:'atlas '+cls},make('p',{className:'wait-map',textContent:'Loading the map'}));
  const go=()=>Promise.all([load({nepal:'nepalphoto.js',alps:'alpsdata.js',sicily:'sicilydata.js'}[land]),load('alps.js')]).then(()=>{if(box.isConnected){endMap?.();endMap=alpsMap(box,{focus,land})}}).catch(()=>{box.firstChild.textContent='The map did not load. The hikes are listed below.'});
  // the maps are big files: fetched only when somebody scrolls near them
  const io=new IntersectionObserver(([v])=>{if(v.isIntersecting){io.disconnect();go()}},{rootMargin:'500px'});io.observe(box);return box};

// the way into the free flight, on the pages that list places
const soarBox=(land='nepal')=>make('div',{className:'needs3d soarbox'},make('a',{className:'go',href:land==='alps'?'#soar-alps':'#soar',textContent:land==='alps'?'Fly over the Alps yourself':'Fly over Nepal yourself'}),' ',typeof SOAR!=='undefined'&&SOAR.left?make('a',{className:'go plain',href:'#soar-back',textContent:'Keep flying where you landed'}):make('a',{className:'go plain',href:land==='alps'?'#soar':'#soar-alps',textContent:land==='alps'?'Or over Nepal':'Or over the Alps'}));

// links on the About page. Only addresses Subash has confirmed. TikTok and Instagram also get a box with the newest posts (feed.js)
const LINKS=[['LinkedIn','https://www.linkedin.com/in/sebusubash'],['TikTok','https://www.tiktok.com/@anibye_'],['Instagram','https://www.instagram.com/anibye_/']];

const newest=()=>{const box=make('section',{className:'feed'});load('feed.js').then(()=>FEED(box,LINKS.map(l=>l[1]))).catch(()=>{box.hidden=true});return box};

const PAGES={
  // the festivals of the valley, with their real dates, and what is made up in the 3D version
  festivals(){const now=FEST.real(),d=f=>FEST.next(f.id),L=FEST.soon().map(f=>[f,d(f)]),li=a=>make('ul',{},...a.map(t=>make('li',{textContent:t})));
    return[top_('Festivals of Kathmandu',now?`${FEST.by(now.id).name} is on right now. The 3D squares are dressed for it.`:'The 3D squares follow the real Nepali calendar. When a festival starts in Kathmandu, it starts here too.'),
      make('div',{className:'feastlist'},...L.map(([f,n])=>make('section',{},make('div',{className:'row'},make('h3',{className:'big',textContent:f.name}),make('p',{className:'dates',textContent:n?(now?.id===f.id?'Now, ':'')+FEST.span(n)+(FEST.sure(n)?'':', worked out from the moon'):f.season})),make('p',{className:'lead',textContent:f.line}),make('div',{className:'facts'},make('div',{},make('h4',{textContent:'Real'}),li(f.real)),make('div',{},make('h4',{textContent:'Guessed'}),li(f.guess),...(f.left?[make('h4',{textContent:'Left out'}),li([f.left])]:[]))),make('a',{className:'go needs3d',href:'#festival-'+f.id,textContent:'See '+f.name+' in 3D'})))),
      make('p',{className:'soft',textContent:'Festivals in Nepal follow the moon, so the dates move every year. The dates up to March 2027 are from the government\'s holiday list. Later ones I worked out from the new and full moons, and they can be a day off.'})]},
  // every place on this site on one page, so nobody has to walk back
  world(){const at=HERE==='everest'?'on the climb':HERE==='alps'?'in the Alps':'at '+(HIKES.find(h=>h.id===HERE)||VISITS.find(v=>'v_'+v.id===HERE)||{name:'Everest'}).name.replace('All of Nepal','the big map of Nepal'),X=[3,15,28,44,54,66,80,94],Y=m=>88-(m-2000)/6849*66;
    const line=X.map((x,i)=>`${x*10},${Y(CLIMB[i][0])*3}`).join(' ');
    const climb=make('section',{className:'needs3d'},make('h3',{className:'big',textContent:'Everest, from the river to the top'}),make('nav',{className:'profile',innerHTML:`<svg viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,300 0,${Y(2000)*3} ${line} 1000,${Y(8300)*3} 1000,300"/><polyline points="${line}"/></svg>`},...CLIMB.map(([m,n],i)=>{const a=make('a',{href:'#climb-'+m},make('b',{textContent:n}),make('span',{textContent:m.toLocaleString('en-US')+' m'}));a.style.setProperty('--x',X[i]+'%');a.style.setProperty('--y',Y(m)+'%');return a})));climb.querySelector('nav').setAttribute('aria-label','Stops on the climb');
    const tile=(href,img,name,line,here)=>{const a=make('a',{className:'tile',href},img,make('b',{textContent:name}),make('span',{textContent:here?'You are here':line}));if(here)a.setAttribute('aria-current','location');return a};
    const hikes=(land,t)=>make('section',{},make('div',{className:'row'},make('h3',{className:'big',textContent:t}),make('a',{href:'#trails',textContent:'See them on the map',onclick(){try{sessionStorage.setItem('land',land)}catch{}}})),make('div',{className:'tiles'},...HIKES.filter(h=>h.land===land).map(h=>tile((canFly(h.id)?'#fly-':'#trail-')+h.id,photo(h,h.face),h.name,h.when,h.id===HERE))));
    const box=make('input',{type:'checkbox',checked:flights.on,onchange:()=>flights.on=box.checked});
    return[top_('Go anywhere','You are '+at+'. Pick a place and I take you straight there.'),soarBox(),make('label',{className:'switch needs3d'},box,'Show the flight on the way'),climb,
      make('section',{className:'needs3d'},make('h3',{className:'big',textContent:'Walk around in 3D'}),make('p',{className:'lead'},'Or let a story take you through all of them: ',make('a',{href:'#story',textContent:'the tea lady needs new prayer flags'}),'.'),make('div',{className:'tiles'},...VISITS.map(v=>tile((v.id==='tea'||v.id.startsWith('walk')?'#visit-':'#fly-v_')+v.id,make('img',{src:'places/'+v.id+'.webp',alt:'',width:480,height:300,loading:'lazy',decoding:'async'}),v.name,v.line,HERE==='v_'+v.id)))),
      make('section',{className:'needs3d'},make('div',{className:'row'},make('h3',{className:'big',textContent:'Festivals in the squares'}),make('a',{href:'#festivals',textContent:'All dates, and what is real'})),make('nav',{className:'feasts'},...FEST.soon().map(f=>{const n=FEST.next(f.id);return make('a',{href:'#festival-'+f.id},make('b',{textContent:f.name}),make('span',{textContent:n?(FEST.real()?.id===f.id?'Now, until '+FEST.day(n.to):FEST.span(n)):f.season}))}))),
      hikes('nepal','My hikes in Nepal'),hikes('alps','My hikes in the Alps'),hikes('sicily','My trip to Sicily')]},
  // every place on the globe, with a list in the order the trips happened
  map(at){const flat=!!window.FLAT||!window.THREE,day=h=>Date.parse((/^\d/.test(h.short)?'':'1 ')+h.short);
    const list=HIKES.filter(h=>h.lon).sort((a,b)=>day(a)-day(b)).map(h=>({id:h.id,name:h.name,when:h.when,where:h.where,land:h.land,lon:h.lon,lat:h.lat,sure:h.sure,face:h.dir+h.face+'-s.webp',href:'#trail-'+h.id,year:h.short.slice(-4),star:h.id==='gosaikunda'||h.id==='schrecksee'}));
    const home="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56"><path fill="#b3341f" d="M0 0h56v56H0z"/><path fill="#fffaf1" d="M28 13 11 28h5v14h9V32h6v10h9V28h5z"/></svg>');
    const ktm={id:'kathmandu',name:'Kathmandu',home:'home before',where:'Where I lived before',land:'nepal',lon:85.32,lat:27.71,face:home,href:flat?'#about':'#visit-nepal'},now={id:'ingolstadt',name:'Ingolstadt',home:'home now',where:'Where I live now',land:'alps',lon:11.4258,lat:48.7651,face:home,href:'#about'},all=[ktm,...list,now];
    const box=make('div',{className:'atlas space'},make('p',{className:'wait-map',textContent:'Loading the globe'}));let globe=null,t=0;
    load('map.js').then(()=>{if(!box.isConnected)return;endMap?.();globe=globeMap(box,all.map(p=>p.home?p:{...p,href:'#photos-'+p.id}),at);endMap=globe.end}).catch(()=>{box.firstChild.textContent='The globe did not load. All places are in the list.'});
    const row=p=>make('a',{className:'stop'+(p.sure===false?' unsure':''),href:p.href,onpointerenter:e=>{if(e.pointerType==='mouse'){clearTimeout(t);t=setTimeout(()=>globe?.look(p.id),180)}},onpointerleave:()=>clearTimeout(t),onfocus:e=>{if(e.target.matches(':focus-visible'))globe?.look(p.id)}},make('img',{src:p.face,alt:'',width:64,height:64,loading:'lazy'}),make('div',{},make('b',{textContent:p.name}),make('span',{textContent:p.when||p.where}),p.when?make('span',{textContent:p.sure===false?'Draft, not checked yet':p.where}):''));
    const play=make('button',{type:'button',className:'go needs3d',textContent:'Play my trips in order',onclick(){if(play.on){globe?.stop();return}if(!globe)return;play.on=true;play.textContent='Stop';globe.play(()=>{play.on=false;play.textContent='Play my trips in order'})}});
    const years=[...new Set(list.map(p=>p.year))];
    return[top_('Where I\'ve been',flat?'Every hike and trip, in the order I went.':'Every hike and trip has a dot. Drag the globe to turn it, and pick a dot to see the photos from there. The list tells the story of each trip. The houses are my homes.'),
      make('div',{className:'been'},make('div',{className:'mapwrap'},box,make('div',{className:'maptop'},play,make('a',{className:'flylink',href:'#trails',textContent:'See the mountains up close'}))),
        make('div',{className:'line'},make('section',{},row(ktm)),...years.map(y=>make('section',{},make('h3',{textContent:y}),...list.filter(p=>p.year===y).map(row))),make('section',{},make('h3',{textContent:'Now'}),row(now))))]},
  trails(){const LANDS=[['nepal','Nepal'],['alps','The Alps'],['sicily','Sicily']],about={sicily:'Etna and the coast around Catania, with their real shape, drawn 1.9 times taller. Drag to turn.',nepal:'Nepal with its real shape, drawn 5 times taller so you can see the mountains. It is not a map for borders. Drag to turn.',alps:'The Alps between the Allgäu and the Inn, with their real shape, drawn 1.9 times taller. Drag to turn.'};
    let now='nepal';try{now=sessionStorage.getItem('land')||now}catch{}const hold=make('div',{}),note=make('p',{className:'soft2'}),fly=make('a',{className:'flylink'}),tabs=make('div',{className:'lands',role:'group'});tabs.setAttribute('aria-label','Which map');
    const pick=id=>{now=id;fly.hidden=id==='sicily';if(id!=='sicily'&&(HERE==='alps'||HIKES.some(h=>h.id===HERE&&h.land==='alps'))!==(id==='alps'))HERE=id==='alps'?'alps':'everest';try{sessionStorage.setItem('land',id)}catch{}endMap?.();endMap=null;for(const b of tabs.children)b.setAttribute('aria-pressed',b.value===id);note.textContent=about[id];fly.href=id==='nepal'?'#fly-alps':'#fly-nepal';fly.textContent=id==='nepal'?'Fly from Everest to the Alps':'Fly back to Everest';hold.replaceChildren(atlas(id,null))};
    tabs.append(...LANDS.map(([id,t])=>make('button',{type:'button',value:id,textContent:t,onclick:()=>id!==now&&pick(id)})));setTimeout(()=>hold.isConnected&&pick(now));
    const card=h=>make('a',{className:'hike',href:'#trail-'+h.id},photo(h,h.face),make('div',{},make('h3',{textContent:h.name}),make('p',{textContent:h.where}),make('p',{textContent:[h.when,h.height?.[0]].filter(Boolean).join(', ')})));
    return[top_('Trails','Hikes I walked and places I went, on the map and in pictures. Pick a dot, or scroll down to the list.'),
    make('div',{className:'mapwrap'},make('div',{className:'maptop'},tabs,make('a',{className:'flylink',href:'#map',textContent:'All of them on the globe'}),fly),hold,note),
    ...LANDS.map(([id,t])=>{const l=HIKES.filter(h=>h.land===id);return make('section',{className:'trip'},make('div',{className:'row'},make('h3',{className:'big',textContent:t}),id==='nepal'?make('a',{className:'needs3d',href:'#visit-nepal',textContent:'Explore Nepal in 3D'}):''),make('div',{className:'hikes real n'+l.length%3},...l.map(card)))})]},

  // every photo and clip, trip by trip: archive.js
  photos(id){const box=make('div',{className:'archive'});load('archive.js').then(()=>{if(box.isConnected)ARCHIVE(box,id)}).catch(()=>{const a=make('a',{className:'go',href:'https://sebusubash-rgb.github.io/#photos',textContent:'Open the photos on the live site'});box.replaceChildren(make('div',{className:'fin'},a))});
    return[top_('Photos','Every trip in order, from 2022 until now. Pick one, or just keep scrolling.'),box]},

  about(){return[top_('About me','I\'m Subash Hamal.'),
    make('div',{className:'bio'},...['I\'m from Nepal and lived in Kathmandu before. Now I live in Ingolstadt, Germany.',
      'So I hike in two places: the Himalaya back home, and the Alps, which are close to me now. I film my trips and write down what they were really like, what they cost, and what I would do differently.',
      'This site is my own project. You can climb Everest by scrolling, walk around Nepal, or go straight to my real hikes.'].map(t=>make('p',{textContent:t}))),
    LINKS.length?make('nav',{className:'social'},...LINKS.map(([t,href])=>make('a',{className:'go plain',href,target:'_blank',rel:'me noopener',textContent:t}))):'',
    newest(),
    make('div',{className:'me'},...[['amayangri','nepal-jan2025-phone-06',1.33,'On Ama Yangri'],['schrecksee','phone-00',1.35,'At the Schrecksee'],['gosaikunda','phone-21',1.35,'At Gosaikunda']].map(([id,n,r,t])=>{const h=HIKES.find(x=>x.id===id),a=make('a',{href:'#trail-'+id},photo(h,n,t));a.style.setProperty('--r',r);return a})),
    make('div',{},make('a',{className:'go',href:'#trails',textContent:'See my hikes'}),' ',make('a',{className:'go plain',href:'#map',textContent:'Where I\'ve been'}),' ',make('a',{className:'go plain',href:'#board',textContent:'Visitors\' board'}))]},

  passport(){const at=reached(),leaf=make('div',{className:'leaf'});
    for(const h of HIKES)leaf.append(make('figure',{},make('a',{href:'#trail-'+h.id},stamp(h)),make('figcaption',{textContent:h.name})));
    leaf.append(at?make('figure',{},make('a',{href:'#card-summit'},stamp(SUMMIT,at)),make('figcaption',{textContent:'Your own stamp, for climbing this site'})):make('figure',{},make('div',{className:'empty',textContent:'Climb to the top to earn this one'}),make('figcaption',{textContent:'Your stamp'})));
    leaf.append(make('figure',{},make('div',{className:'empty',textContent:'The next one'}),make('figcaption',{textContent:'Waiting'})));
    const wild=make('div',{className:'leaf'});for(const w of WILD){const on=foundOn(w.id);wild.append(make('figure',{},on?stamp(w,on):make('div',{className:'empty',textContent:'?'}),make('figcaption',{textContent:on?w.name:w.hint})))}
    const parts=[top_('Passport','One stamp for every finished hike. The book fills up over the years.'),make('div',{className:'book'},leaf)];
    if(!window.FLAT)parts.push(make('div',{},make('h3',{className:'big',textContent:'Animals you found'}),make('p',{className:'lead',textContent:'They are hiding on the climb, all '+WILD.length+' of them. Click one to get its stamp.'})),make('div',{className:'book'},wild));
    const play=make('div',{className:'leaf'});for(const q of GAMES){if(q.id==='bridge'&&window.FLAT)continue;const on=wonOn(q.id);play.append(make('figure',{},make('button',{type:'button',className:'pickup',onclick(){leave();PLAY(q.id)}},on?stamp(q,on):make('div',{className:'empty',textContent:'Play'}),make('b',{textContent:q.title||q.name})),make('figcaption',{textContent:q.line})))}
    const seen=make('div',{className:'leaf'});for(const q of VISITS){const on=beenTo(q.id);seen.append(make('figure',{},make('button',{type:'button',className:'pickup',onclick(){leave();PLAY(q.id)}},on?stamp(q,on):make('div',{className:'empty',textContent:'Go'}),make('b',{textContent:q.name})),make('figcaption',{textContent:q.line})))}
    if(!window.FLAT)parts.push(make('div',{},make('h3',{className:'big',textContent:'Places you visited'}),make('p',{className:'lead',textContent:'The bus goes to all of them. So does the big road.'})),make('div',{className:'book'},seen));
    if(!window.FLAT){const t=wonOn('story');parts.push(make('div',{},make('h3',{className:'big',textContent:'The story'}),make('p',{className:'lead',textContent:'Five flags from five places, and a walk to Everest. In short parts, and it remembers where you were.'})),make('div',{className:'book'},make('div',{className:'leaf'},make('figure',{},make('button',{type:'button',className:'pickup',onclick(){leave();PLAY('story')}},t?stamp(TALE_STAMP,t):make('div',{className:'empty',textContent:'Play'}),make('b',{textContent:'The flags'})),make('figcaption',{textContent:'Hang them on Kala Patthar'})))))}
    parts.push(make('div',{},make('h3',{className:'big',textContent:'Games you won'}),make('p',{className:'lead',textContent:'Each one takes about a minute.'})),make('div',{className:'book'},play));
    return parts},

  board(){const KEY='board',read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return[]}},tones=['#fff3c4','#ffd9cf','#d5ebd8','#d3e4f6','#fffaf0'];
    const wood=make('div',{className:'wood'}),name=make('input',{id:'noteName',maxLength:30,autocomplete:'off',required:true}),text=make('textarea',{id:'noteText',maxLength:180,rows:4,required:true}),left=make('span',{className:'soft'}),msg=make('p',{className:'lead'});msg.setAttribute('role','status');
    let tone=0;const pick=make('div',{className:'tones'},...tones.map((c,i)=>{const r=make('input',{type:'radio',name:'tone',value:i,checked:!i,onchange:()=>tone=i});r.setAttribute('aria-label','Paper colour '+(i+1));r.style.background=c;return r}));
    const paper=(n,i)=>{const e=make('article',{className:'note'},make('p',{textContent:n.text}),make('b',{textContent:n.name}));e.style.background=tones[n.tone]||tones[0];e.style.rotate=[-2.2,1.4,-.8,2.1,-1.5][i%5]+'deg';
      if(n.mine){const x=make('button',{type:'button',textContent:'Take it down',onclick:()=>{const all=read();all.splice(n.k,1);try{localStorage.setItem(KEY,JSON.stringify(all))}catch{}draw()}});e.append(make('small',{textContent:'Only you can see it'}),x)}return e};
    const draw=()=>{const mine=read().map((n,k)=>({name:String(n.name),text:String(n.text),tone:n.tone|0,mine:true,k})).reverse();
      wood.replaceChildren(...[...mine,{text:'Welcome! Write about a hike, a place, or anything you like. For now a note stays in your own browser, so only you can see it.',name:'Subash',tone:3}].map(paper))};
    const count=()=>left.textContent=(180-text.value.length)+' letters left';text.oninput=count;count();draw();
    const form=make('form',{className:'write'},make('h3',{textContent:'Leave a note'}),make('label',{textContent:'Your note'},text),left,make('label',{textContent:'Your name'},name),pick,make('div',{},make('button',{type:'submit',className:'go',textContent:'Pin it to the board'})),msg);
    form.onsubmit=e=>{e.preventDefault();const n={name:name.value.trim(),text:text.value.trim(),tone};if(!n.name||!n.text){msg.textContent='Write a note and your name first.';return}
      try{localStorage.setItem(KEY,JSON.stringify([...read(),n].slice(-20)));text.value='';count();draw();msg.textContent='Pinned. For now the note stays in your own browser.';wood.firstChild.scrollIntoView({block:'nearest'})}catch{msg.textContent='Your browser did not let me save the note.'}};
    return[top_('Visitors\' board','Sit down, have some tea, and write what is on your mind.'),make('div',{className:'boardrow'},wood,form)]},

  trail(id){const h=HIKES.find(x=>x.id===id);if(!h)return PAGES.trails();
    const part=(t,...k)=>make('section',{},make('h3',{textContent:t}),...k),p=t=>make('p',{textContent:t}),i=HIKES.indexOf(h),next=HIKES[(i+1)%HIKES.length],list=h.pics.map(q=>[h,...q]);
    const nums=[h.height,[h.when,'When'],h.km&&[].concat(h.km,'Distance').slice(0,2),h.climb&&[].concat(h.climb,'Total climb').slice(0,2),h.time&&[].concat(h.time,'Walking time').slice(0,2),h.near&&[h.near,'Nearest village'],!h.near&&h.place!=='Nepal'&&[h.place,h.city?'Island':'District']].filter(Boolean);
    const out=[top_(h.name,h.lead,'trails'),make('div',{className:'hero film'+(h.upright?' tower':h.films?' own':'')},...(h.upright?[clip(h,...h.upright)]:[h.films?movie(h,...h.films[0]):h.hero?clip(h,h.hero,h.lead):photo(h,h.still,h.lead,true)]),stamp(h)),
      make('div',{className:nums.length>4?'nums many':'nums'},...nums.map(([a,b])=>make('div',{},make('b',{textContent:a}),make('span',{textContent:b}))))];
    if(h.id==='gosaikunda')out.push(make('div',{className:'needs3d enter3d'},make('a',{className:'go',href:'#visit-gosaikunda',textContent:'Walk around the real lake in 3D'})));
    if(h.upright){const[a,b]=out.splice(1);out.push(make('div',{className:'beside'},a,make('div',{},gallery([[h,...h.beside]]),b)))} // an upright video on the right, a wide photo and the numbers on the left
    if(h.trek)out.push(make('div',{className:'needs3d enter3d'},make('a',{className:'go',href:'#visit-'+h.trek[0],textContent:h.trek[1]}),make('p',{className:'lead',textContent:h.trek[2]}),make('p',{className:'exact',textContent:TREK_FACTS})));
    if(!h.sure||h.ask)out.push(make('aside',{className:'draft'},make('b',{textContent:h.sure?'One thing to check':'Draft, not checked yet'}),p([!h.sure&&'The place is a guess and not confirmed yet.',h.ask].filter(Boolean).join(' '))));
    if(h.films?.[1])out.push(make('section',{className:'film second'},...h.films.slice(1).map(([n,t])=>make('figure',{},movie(h,n,t),make('figcaption',{textContent:t})))));
    out.push(gallery(list));
    if(h.looked)out.push(make('aside',{className:'draft'},make('b',{textContent:'My own story is not written yet'}),p('The way, the distances, the times and the prices on this page were looked up in December 2026. Check them again before you go.')));
    const more=[];if(h.there)more.push(part('How to get there',p(h.there)));if(typeof h.route==='string')more.push(part('Route',p(h.route)));
    if(typeof h.cost==='string')more.push(part('Cost',p(h.cost)));else if(h.cost){const t=make('table',{className:'costs'});for(const[a,b]of h.cost){const r=t.insertRow();r.className=/trip|All of it/.test(a)?'sum':'';r.insertCell().textContent=a;r.insertCell().textContent=b}more.push(part('Cost',t))}
    if(more.length)out.push(make('div',{className:'guide'},...more));
    if(Array.isArray(h.route))out.push(make('div',{className:'guide'},...h.route.map((t,i)=>Array.isArray(t)?part(t[0],p(t[1])):part('Day '+(i+1),p(t))))); // a hike of several days: one column for each. Or several ways up: ['name','text']
    if(h.wish)out.push(make('section',{className:'wish'},make('h3',{textContent:h.wishTitle||'What I wish I knew'}),make('ul',{},...h.wish.map(t=>make('li',{textContent:t})))));
    if(h.lon)out.push(make('section',{className:'mapwrap'},make('h3',{className:'big',textContent:'Where it is'}),make('p',{className:'lead',textContent:h.where+'.'+(h.fact?' '+h.fact:'')}),atlas(h.land,h.id,'zoomed'),h.visit?make('div',{className:'needs3d'},make('a',{className:'go',href:'#visit-'+h.visit,textContent:h.id==='gosaikunda'?'Walk around the real lake in 3D':'Walk around '+h.name+' in 3D'}),h.id==='gosaikunda'?make('p',{className:'lead',textContent:'The lake, the hills and every house stand where they really are. Hotel Tibet, the bells and the tridents are built from my photos. My photos show only one corner of the temple, so the rest of it is a guess.'}):''):''));
    if(h.clips.length)out.push(make('section',{className:h.tall?'films tall':'films'},...h.clips.map(([n,t])=>make('figure',{},clip(h,n,t),make('figcaption',{textContent:t})))));
    out.push(make('div',{className:'row'},make('a',{className:'go',href:'#card-'+h.id,textContent:h.city?'Send a postcard from here':'Send a postcard from this hike'}),shareBtn(h),make('a',{className:'next',href:'#trail-'+next.id},photo(next,next.face),make('span',{},next.city?'Next trip':'Next hike',make('b',{textContent:next.name})))),
      make('div',{className:'row onward'},make('b',{textContent:'Where to now?'}),make('div',{},canFly(next.id)?make('a',{className:'go needs3d',href:'#fly-'+next.id,textContent:'Fly to '+next.name}):'',' ',canFly(h.id)?make('a',{className:'go plain needs3d',href:'#soar-'+h.id,textContent:'Take off from here'}):'',' ',make('a',{className:'go plain',href:'#world',textContent:'Go anywhere'}),' ',make('a',{className:'go plain needs3d',href:'#climb-8849',textContent:'Top of Everest'}))));
    return out},

  card(id){const h=id==='summit'?SUMMIT:HIKES.find(x=>x.id===id)||HIKES[0],img=make('img',{alt:'Postcard from '+h.name}),from=make('input',{id:'cardFrom',maxLength:26,autocomplete:'off'}),line=make('input',{id:'cardLine',maxLength:44,autocomplete:'off',value:h===SUMMIT?'I climbed Everest without leaving my chair':'Wish you were here'});
    const canvas=make('canvas',{width:1500,height:1000});let scene=null;
    function draw(){const g=canvas.getContext('2d');g.fillStyle='#fffaf1';g.fillRect(0,0,1500,1000);g.save();g.beginPath();g.rect(38,38,1424,924);g.clip();
      if(scene){const sw=scene.naturalWidth||scene.width,sh=scene.naturalHeight||scene.height,k=Math.max(1424/sw,924/sh);g.drawImage(scene,38+(1424-sw*k)/2,38+(924-sh*k)/2,sw*k,sh*k)}const s=g.createLinearGradient(0,560,0,962);s.addColorStop(0,'#0b142000');s.addColorStop(1,'#0b1420d0');g.fillStyle=s;g.fillRect(38,560,1424,402);g.restore();
      g.fillStyle='#fffaf3';g.font='700 46px Kalam, cursive';g.fillText('Greetings from',92,728);g.font='600 150px Khand, sans-serif';g.fillText(h.name,86,846,900);
      g.font='500 38px Mukta, sans-serif';g.fillText(line.value+(from.value?'  – '+from.value:''),92,910,960);
      g.save();g.translate(1300,190);g.fillStyle='#fffaf1e8';g.beginPath();g.arc(0,0,146,0,7);g.fill();g.drawImage(stamp(h,h===SUMMIT?reached()||today():h.short),-150,-150,300,300);g.restore();
      g.textAlign='right';g.font='500 30px Mukta, sans-serif';g.fillStyle='#fffaf3';g.fillText(SITE,1418,910);g.textAlign='left';img.src=canvas.toDataURL('image/jpeg',.9)}
    const note=make('p',{className:'lead'}),save=make('button',{type:'submit',className:'go',textContent:'Save the postcard'});
    const blob=()=>new Promise(r=>canvas.toBlob(r,'image/jpeg',.92));
    const form=make('form',{},make('label',{textContent:'Your message'},line),make('label',{textContent:'Your name'},from),make('div',{className:'row'},save),note);
    form.onsubmit=async e=>{e.preventDefault();const b=await blob(),filename='postcard-'+h.id+'.jpg';
      try{const f=new File([b],filename,{type:'image/jpeg'});if(!window.claude&&navigator.canShare?.({files:[f]})&&matchMedia('(pointer:coarse)').matches){await navigator.share({files:[f],title:h.name,url:h===SUMMIT?location.origin+'/':cleanUrl(h)});return}
        if(window.claude){const d=await Promise.race([window.claude.use('downloads'),new Promise(r=>setTimeout(r,4000,null))]);if(!d)throw 0;await d.save({filename,data:b});note.textContent='Saved.';return}
        const a=make('a',{href:URL.createObjectURL(b),download:filename});a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);note.textContent='Saved.'}
      catch(err){if(err?.name!=='AbortError')note.textContent='To keep it, right-click the picture, or press and hold it on a phone, then choose save.'}};
    line.oninput=from.oninput=draw;
    Promise.all([document.fonts.load('600 40px Khand'),document.fonts.load('700 40px Kalam'),document.fonts.load('500 40px Mukta')]).catch(()=>{}).then(()=>{draw();if(h.dir){const p=new Image;p.onload=()=>{scene=p;draw()};p.src=h.dir+(h.still||h.face)+'.webp';return}setTimeout(()=>{scene=shot(h.scene,h.sky,1424,924);if(!scene){const p=new Image;p.onload=()=>{scene=p;draw()};p.src='poster.webp'}else draw()},40)});
    return[top_('Postcard','Write a line, then send it to someone who should be walking with you.',h===SUMMIT?'':'trail-'+h.id),make('div',{className:'post'},make('div',{className:'pic'},img),form)]}
};

// show the page named in the address, such as #trails or #trail-first
{
  const sheet=document.getElementById('sheet'),page=document.getElementById('page');let before=null;const siteTitle=document.title;const $t=()=>{const h=document.getElementById('sheetTitle');h.tabIndex=-1;return h};
  const show=()=>{const [k,id]=location.hash.slice(1).split('-');show.n=(show.n||0)+1;if(k==='fly'&&canFly(id)){load('flight.js').then(()=>FLY.go(id)).catch(leave);return}if(k==='soar'&&canSoar(id)){load('soar.js').then(()=>SOAR.go(id,show.n===1)).catch(leave);return}if(window.SOARING)SOAR.stop();if(window.FLYING)FLY.stop();endMap?.();endMap=null;if(k==='climb'&&+id){leave();HERE='everest';window.climbTo?.(+id);return}if(k==='festival'&&FEST.by(id)){const f=FEST.by(id);leave();HERE='v_'+f.see;FEST.pick(id);window.WORLD?.skyFor(f.night?'night':null);PLAY(f.see);return}
    if(k==='walk'||k==='story'||(k==='play'&&GAMES.some(g=>g.id===id))||(k==='visit'&&VISITS.some(v=>v.id===id))){leave();HERE=k==='visit'&&id!=='tea'?'v_'+id:'everest';PLAY(k==='walk'||k==='story'?k:id);return}
    if(k==='trail'&&HIKES.some(h=>h.id===id&&h.land!=='sicily'))HERE=id;const f=Object.hasOwn(PAGES,k)&&PAGES[k];if(!f&&!HERE.startsWith('v_'))HERE='everest';
    document.querySelectorAll('#bar a').forEach(a=>{const on=a.hash==='#'+k||(a.hash==='#trails'&&k==='trail');on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
    document.body.classList.toggle('reading',!!f);if(!f)document.title=siteTitle;
    if(!f){if(!sheet.hidden){sheet.hidden=true;page.replaceChildren();before?.focus?.({preventScroll:true})}window.dispatchEvent(new Event('sheet'));return}
    if(sheet.hidden)before=document.activeElement;
    sheet.hidden=false;page.replaceChildren(...f(id));document.title=document.getElementById('sheetTitle').textContent+' | Subash Hamal';sheet.scrollTop=0;if(['trail','trails','world'].includes(k)&&!matchMedia('(pointer:coarse)').matches){clearTimeout(show.t);show.t=setTimeout(()=>{if(!sheet.hidden)readyToFly(...new Set([HERE==='alps'||HIKES.some(h=>h.id===HERE&&h.land==='alps')?'alps':'nepal']))},1800)}$t().focus({preventScroll:true});window.dispatchEvent(new Event('sheet'))};
  addEventListener('hashchange',show);addEventListener('popstate',show);
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!sheet.hidden){e.preventDefault();leave()}});
  window.openPage=show;
}
// the story on the home page: play it, or carry on where you were
{let q=null;try{q=JSON.parse(localStorage.getItem('story'))}catch{}for(const a of document.querySelectorAll('a[href="#story"].tell'))a.textContent=q&&!q.done&&(q.ch||q.st)?'Carry on with the story':'Play the story'}
