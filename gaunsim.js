// © 2026 Subash Hamal. All rights reserved, see LICENSE.txt
// The village that builds itself: the wants of the people and the rules of the valley. Nothing here says where a house goes.
// No drawing in this file. The same seed and the same number of days always give the same village, so only those two are saved.
// To change how they live, change WANT (what a family looks for), COST (where people like to walk) and NEED (when the village builds something together).
// Units are the units of the 3D places (1 = 1.7 m). x to the east, p to the north.
const GAUNSIM=(()=>{
  const{sin,cos,abs,min,max,hypot,floor,round,exp,atan2,PI,sqrt}=Math,clamp=(x,a=0,b=1)=>min(b,max(a,x)),mix=(a,b,t)=>a+(b-a)*t,sm=(x,a,b)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
  const N=96,C=1.5,R=N*C/2; // the valley floor is a board of 96 x 96 squares
  // ---------- the wants. Every family gets its own mix, and one wish that is much stronger than the others
  const WANT={
    water:{word:'close to water',why:n=>`They want water close by. ${n<9?'Here it is a few steps away.':'It is a short walk from here.'}`},
    land:{word:'good land',why:()=>'There is soft, open land around this place, enough for many terraces.'},
    neighbours:{word:'neighbours',why:(n,m)=>m?`They like people around them, so they build next to ${m}.`:'They like people around them.'},
    view:{word:'a view',why:(n,m,v)=>v>.45?'From up here they see the whole valley and the white mountains.':'The best view was taken or too steep, so they stay lower down, near the others.'},
    trade:{word:'trade',why:()=>'Everybody who passes through the valley passes this spot.'}};
  const COST={slope:15,field:4,trees:1.5,river:16,worn:3}; // steep ground, somebody's crops, forest and cold water are slow; a worn path is fast
  const NEED={bridge:18,tap:13,chautari:16,shop:4,temple:50,school:15,mill:60};
  const SUR=['Tamang','Gurung','Rai','Magar','Thapa','Limbu','Shrestha','Karki','Adhikari','Lama'],MEN=['Bir','Krishna','Dorje','Hari','Pemba','Suresh','Gopal','Mingma','Ram','Kancha','Nabin','Tenzing','Purna','Arjun','Dil','Lal','Santosh','Buddhi'],WOMEN=['Maya','Sita','Pasang','Laxmi','Dolma','Kamala','Gita','Nima','Sarita','Phulmaya','Mina','Tara','Sunita','Devi','Asmita','Rita','Bimala','Yangchen'];
  const CROPS=['mustard','rice','maize','millet','potato','rice'],DAYS={mustard:12,rice:16,maize:15,millet:14,potato:11};

  function valley(seed){ // the land itself: a river, slopes on both sides, springs, forest
    let s=(seed*2654435761)>>>0||1;const rnd=()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
    const a=rnd()*6.3,b=rnd()*6.3,k1=rnd()*90,k2=rnd()*90,west=mix(.17,.3,rnd()),east=mix(.17,.3,rnd()),off=mix(-14,14,rnd());
    const h2=(x,y)=>{const q=sin(x*127.1+y*311.7+seed%97)*43758.5453;return q-floor(q)},noise=(x,y)=>{const i=floor(x),j=floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return mix(mix(h2(i,j),h2(i+1,j),u),mix(h2(i,j+1),h2(i+1,j+1),u),v)};
    const rx=p=>off+13*sin(p*.034+a)+4.5*sin(p*.083+b),ry=p=>(p+R)*.036,WIDE=1.9;
    const height=(x,p)=>{const o=x-rx(p),d=abs(o),y=ry(p),k=o<0?west:east,f=6+5*noise(p*.03+k1,k2+(o<0?5:0)),e=max(0,d-f);
      let h=y+sm(d,WIDE*.7,WIDE+1.8)*1.05+min(e,60)*k*(.62+.38*sm(e,0,34))+max(0,e-46)*.3;h+=(noise(x*.045+k1,p*.045)-.5)*5.5*sm(d,5,26)+(noise(x*.12+k2,p*.12)-.5)*1.1*sm(d,4,14)+sm(p,52,120)*14*noise(x*.03,k1);return h-(1-sm(d,0,WIDE+.4))*.55};
    const wood=(x,p)=>{const o=abs(x-rx(p));return sm(noise(x*.055+k2,p*.055+k1)*1.0+sm(o,18,62)*.75+sm(abs(p),50,74)*.3,.72,.95)};
    return{seed,rnd,noise,rx,ry,height,wood,WIDE}}

  function make(seed,gifts=[]){
    const V=valley(seed),{rnd,height,rx}=V,rr=(a,b)=>a+(b-a)*rnd(),pick=a=>a[floor(rnd()*a.length)];
    const n2=N*N,H=new Float32Array(n2),SL=new Float32Array(n2),WD=new Float32Array(n2),occ=new Uint8Array(n2),wear=new Float32Array(n2),id=(i,j)=>j*N+i,X=i=>(i+.5)*C-R,at=(x,p)=>{const i=clamp(floor((x+R)/C),0,N-1),j=clamp(floor((p+R)/C),0,N-1);return j*N+i},cx=k=>X(k%N),cp=k=>X(floor(k/N));
    // occ: 0 free, 1 house, 2 field, 3 something everybody uses, 4 river, 5 bridge
    for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=id(i,j),x=X(i),p=X(j);H[k]=height(x,p);SL[k]=hypot(height(x+1,p)-height(x-1,p),height(x,p+1)-height(x,p-1))/2;WD[k]=V.wood(x,p);if(abs(x-rx(p))<V.WIDE+.35)occ[k]=4}
    const TREES=[];for(let i=0;i<2600&&TREES.length<620;i++){const x=rr(-R,R),p=rr(-R,R),k=at(x,p);if(occ[k]===4||abs(x-rx(p))<4.2||rnd()>WD[k]*.95+.035)continue;if(TREES.some(t=>hypot(t.x-x,t.p-p)<1.7))continue;TREES.push({x,p,s:rr(.75,1.35),cut:-1,born:-99,k})}
    const near=new Map;TREES.forEach(t=>(near.get(t.k)||near.set(t.k,[]).get(t.k)).push(t));
    const S={seed,day:0,V,N,C,R,H,SL,occ,wear,TREES,houses:[],fields:new Map,water:[],bridges:[],works:[],log:[],gifts,routes:new Map,mark:0,stones:0,food:0,ideas:null};
    const say=(text,x,p,kind='')=>S.log.push({day:S.day,text,x,p,kind});
    // springs in the slope, where people can fill a jar without going down to the river
    for(let t=0;t<400&&S.water.length<2;t++){const x=rr(-46,46),p=rr(-46,50),o=abs(x-rx(p)),k=at(x,p);if(o<17||o>40||SL[k]>.42||S.water.some(q=>hypot(q.x-x,q.p-p)<34))continue;S.water.push({x,p,kind:'spring',day:0});occ[k]=3}
    const GATES=[[rx(-R)+6.5,-R+1],[rx(R)-6.5,R-1]].map(([x,p])=>[clamp(x,-R+3,R-3),p]);S.gates=GATES;

    // ---------- walking. People find the easiest way, and an old path is always easier than fresh grass. That is how paths are born
    const step=(k,x)=>{const o=occ[k];if(o===1&&k!==x)return 1e4;const w=1+COST.worn*min(1,wear[k]);return(1+SL[k]*SL[k]*COST.slope+(o===2?COST.field:0)+(o===4?COST.river:0)+(o===3&&k!==x?3:0)+(o!==5&&WD[k]>.5&&near.get(k)?.some(t=>t.cut<0)?COST.trees:0))/(o===5?2.5:w)};
    const D=new Float32Array(n2),from=new Int32Array(n2),done=new Uint8Array(n2),heapK=new Int32Array(n2*6),heapV=new Float32Array(n2*6);let hn=0;
    const push=(k,v)=>{let i=hn++;while(i){const q=(i-1)>>1;if(heapV[q]<=v)break;heapV[i]=heapV[q];heapK[i]=heapK[q];i=q}heapV[i]=v;heapK[i]=k},pop=()=>{const r=heapK[0],v=heapV[--hn],k=heapK[hn];let i=0;for(;;){let c=2*i+1;if(c>=hn)break;if(c+1<hn&&heapV[c+1]<heapV[c])c++;if(heapV[c]>=v)break;heapV[i]=heapV[c];heapK[i]=heapK[c];i=c}heapV[i]=v;heapK[i]=k;return r};
    const MOVE=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.4142],[1,-1,1.4142],[-1,1,1.4142],[-1,-1,1.4142]];
    const way=(x0,p0,x1,p1)=>{const a=at(x0,p0),b=at(x1,p1),bi=b%N,bj=floor(b/N);D.fill(1e9);done.fill(0);hn=0;D[a]=0;from[a]=-1;push(a,0);while(hn){const k=pop();if(done[k])continue;done[k]=1;if(k===b)break;const i=k%N,j=floor(k/N),sk=step(k,a);for(const[u,v,l]of MOVE){const q=i+u,r=j+v;if(q<0||r<0||q>=N||r>=N)continue;const m=r*N+q;if(done[m])continue;const d=D[k]+l*(sk+(m===b?1:step(m,b)))/2;if(d<D[m]){D[m]=d;from[m]=k;push(m,d+hypot(q-bi,r-bj)*.24)}}}
      const L=[];for(let k=b;k>=0;k=from[k]){L.push(k);if(L.length>900)break}L.reverse();return{cells:L,cost:D[b]}};
    // from grid squares to a soft line
    const line=(r,x0,p0,x1,p1)=>{let L=r.cells.map(k=>[cx(k),cp(k)]);L[0]=[x0,p0];if(L.length<2)L.push([x1,p1]);else L[L.length-1]=[x1,p1];for(let n=0;n<3;n++)L=L.map((q,i)=>i&&i<L.length-1?[(L[i-1][0]+2*q[0]+L[i+1][0])/4,(L[i-1][1]+2*q[1]+L[i+1][1])/4]:q);return L};
    // how far every square is from the nearest of some places, on foot
    const spread=list=>{const F=new Float32Array(n2).fill(1e9);hn=0;done.fill(0);for(const[x,p]of list){const k=at(x,p);F[k]=0;push(k,0)}while(hn){const k=pop();if(done[k])continue;done[k]=1;const i=k%N,j=floor(k/N);for(const[u,v,l]of MOVE){const q=i+u,r=j+v;if(q<0||r<0||q>=N||r>=N)continue;const m=r*N+q;if(occ[m]===4&&occ[k]===4)continue;const d=F[k]+l*(1+SL[m]*SL[m]*6+(occ[m]===4?12:0));if(d<F[m]){F[m]=d;push(m,d)}}}return F};
    let wet=null;const banks=[];for(let j=2;j<N-2;j+=2)for(const s of[-1,1]){const p=X(j),x=rx(p)+s*(V.WIDE+1.5);if(abs(x)<R-2)banks.push([x,p])}
    const wetness=()=>wet||=spread([...S.water.filter(q=>!(q.built<1)).map(q=>[q.x,q.p]),...banks]);
    const nearestWater=(x,p)=>{let b=null,v=1e9;for(const q of S.water){if(q.built<1)continue;const d=hypot(q.x-x,q.p-p)*(1+abs(height(q.x,q.p)-height(x,p))*.05);if(d<v){v=d;b=q}}for(const[a,c]of banks){const d=hypot(a-x,c-p)*(1+abs(height(a,c)-height(x,p))*.05)+5;if(d<v){v=d;b={x:a,p:c,kind:'river'}}}return b};
    const route=(key,x0,p0,x1,p1,every=13)=>{const r=S.routes.get(key),far=!r||hypot(r.x1-x1,r.p1-p1)>.2;if(r&&!far&&S.day-r.day<every+r.lag)return r;const w=way(x0,p0,x1,p1),q={...w,x0,p0,x1,p1,day:S.day,lag:floor(rnd()*5),use:1};q.line=line(w,x0,p0,x1,p1);S.routes.set(key,q);return q};
    const tread=(r,n)=>{for(const k of r.cells)if(occ[k]!==1&&occ[k]!==5)wear[k]=min(1.6,wear[k]+n);else if(occ[k]===5)wear[k]=1;r.use=n};

    // ---------- where a family wants to live
    const free=(k,r=1)=>{const i=k%N,j=floor(k/N);if(i<r+2||j<r+2||i>N-3-r||j>N-3-r)return false;for(let u=-r;u<=r;u++)for(let v=-r;v<=r;v++)if(occ[k+u+v*N]||wear[k+u+v*N]>.55)return false;return true};
    function choose(w,k=0){const F=wetness(),opens=q=>{let n=0,m=0;const i=q%N,j=floor(q/N);for(let u=-5;u<=5;u+=1)for(let v=-5;v<=5;v+=1){const a=i+u,b=j+v;if(a<0||b<0||a>=N||b>=N)continue;const z=b*N+a;m++;if(!occ[z]&&SL[z]<.5)n+=1-WD[z]*.4}return n/m};
      let best=-1e9,out=null;for(let t=0;t<520;t++){const q=at(rr(-R+6,R-6),rr(-R+6,R-6));if(!free(q)||SL[q]>.46)continue;const x=cx(q),p=cp(q),f={};
        f.water=exp(-F[q]/9);let nn=0,close=null,cd=1e9;for(const h of S.houses){const d=hypot(h.x-x,h.p-p);if(d<5.2){nn=-9;break}nn+=exp(-((d-7.5)*(d-7.5))/30);if(d<cd){cd=d;close=h}}if(nn<-5)continue;f.neighbours=S.houses.length?1-exp(-nn*.8):.3;
        f.land=opens(q);let lo=0;for(const[u,v]of[[6,0],[-6,0],[0,6],[0,-6]]){const i=clamp(q%N+u,0,N-1),j=clamp(floor(q/N)+v,0,N-1);lo+=H[q]-H[j*N+i]}f.view=clamp((H[q]-V.ry(p))/11)*.75+clamp(lo/8)*.4;let tr=0;for(let u=-3;u<=3;u++)for(let v=-3;v<=3;v++)tr=max(tr,(wear[q+u+v*N]||0)/(1+hypot(u,v)*.45));f.trade=clamp(tr*1.3);
        const o=abs(x-rx(p));let sc=-SL[q]*1.5-WD[q]*.5-(o<6?1.2:0)-max(0,abs(p)-52)*.03-max(0,abs(x)-54)*.03+rnd()*.12;for(const a in w)sc+=w[a]*f[a];if(sc>best){best=sc;out={q,x,p,f,close,cd,F:F[q]}}}
      if(!out)return null;let top=null,v=-1;for(const a in w){const z=w[a]*out.f[a];if(z>v){v=z;top=a}}out.top=top;return out}
    const people=()=>S.houses.reduce((s,h)=>s+h.folk.length,0),ready=()=>S.houses.filter(h=>h.built>=1);
    function family(sur,young){const f=[{n:pick(WOMEN),k:'woman'},{n:pick(MEN),k:'man'}],m=young?(rnd()<.3?1:0):floor(rr(0,3.6));for(let i=0;i<m;i++)f.push(rnd()<.5?{n:pick(WOMEN),k:'girl'}:{n:pick(MEN),k:'boy'});if(!young&&rnd()<.4)f.push(rnd()<.5?{n:pick(WOMEN),k:'grandma'}:{n:pick(MEN),k:'grandpa'});return f}
    let hid=0;function settle(why,sur=pick(SUR),young=false){const w={};for(const a in WANT)w[a]=rr(.3,.85);const wish=pick(Object.keys(WANT));w[wish]=2.1;if(wish==='neighbours'&&!S.houses.length)w.view=1.5;w.water+=.45;w.neighbours+=.35;const s=choose(w);if(!s)return null;
      const g=16,dx=height(s.x+1,s.p)-height(s.x-1,s.p),dp=height(s.x,s.p+1)-height(s.x,s.p-1),l=hypot(dx,dp)||1; // the front looks down the slope, and a little to the sun
      const face=atan2(-dx/l*min(1,l*3)+.05,-dp/l*min(1,l*3)-.45),h={id:hid++,x:s.x,p:s.p,q:s.q,face,sur,wish,w,why:s.top,f:s.f,day:S.day,built:0,folk:family(sur,young),fields:[],store:18,money:young?2:5,level:0,roof:0,goats:0,hens:0,buffalo:0,shop:null,w_:rr(3.3,4.2),d_:rr(2.2,2.6),look:floor(rnd()*1e6),water:s.F};h.y=height(h.x,h.p);
      const i=s.q%N,j=floor(s.q/N);for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++)occ[id(i+u,j+v)]=1;for(const t of TREES)if(t.cut<0&&hypot(t.x-h.x,t.p-h.p)<3.6)t.cut=S.day;S.houses.push(h);
      h.text=WANT[s.top].why(s.F,s.close&&s.cd<12?'the '+s.close.sur+' family':null,s.f.view);say(`${why||`The ${sur} family arrives, ${h.folk.length} people.`} What they want most is ${WANT[wish].word}. ${h.text}`,h.x,h.p,'house');S.mark++;return h}

    // ---------- fields: soft land near home, one level after the other along the slope
    function clear(h){let best=-1e9,b=-1;const own=h.fields,hk=h.q,hi=hk%N,hj=floor(hk/N),r=11;for(let u=-r;u<=r;u++)for(let v=-r;v<=r;v++){const i=hi+u,j=hj+v;if(i<2||j<2||i>N-3||j>N-3)continue;const k=j*N+i;if(occ[k]||SL[k]>.62||wear[k]>.3)continue;const d=hypot(u,v);if(d<2.4||d>r)continue;let s=-d*.16-SL[k]*.9-WD[k]*1.1+rnd()*.1;let t=0;for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1]]){const m=k+a+c*N;if(occ[m]===2){const o=S.fields.get(m);t+=(o.h===h.id?1:.45)*exp(-abs(H[m]-H[k])*2.2)}}s+=min(1.7,t);if(s>best){best=s;b=k}}
      if(b<0)return false;occ[b]=2;const crop=own.length?S.fields.get(own[own.length-1]).crop:pick(CROPS),c=own.length%7===6?pick(CROPS):crop;S.fields.set(b,{h:h.id,day:S.day,crop:c,sown:S.day+floor(rnd()*2),lag:0});own.push(b);for(const t of near.get(b)||[])if(t.cut<0)t.cut=S.day;S.mark++;return true}

    const work=(kind,x,p,o={})=>{const w={kind,x,p,day:S.day,built:0,face:o.face??0,...o};S.works.push(w);S.mark++;return w},spot=(score,r=1,tries=420,xs)=>{let best=-1e9,b=null;for(let t=0;t<tries;t++){const q=at(rr(-R+6,R-6),rr(-R+6,R-6));if(!free(q,r)||SL[q]>.4||(xs&&!xs(q)))continue;const x=cx(q),p=cp(q),s=score(x,p,q);if(s>best){best=s;b={x,p,q}}}return b&&best>-1e8?b:null},hold=(q,r)=>{for(let u=-r;u<=r;u++)for(let v=-r;v<=r;v++)occ[q+u+v*N]=3;const x=cx(q),p=cp(q);for(const t of TREES)if(t.cut<0&&hypot(t.x-x,t.p-p)<r*C+1.6)t.cut=S.day};
    const pull=(x,p,s=20)=>{let v=0;for(const h of S.houses)v+=exp(-hypot(h.x-x,h.p-p)/s);return v},downhill=(x,p)=>atan2(height(x-1,p)-height(x+1,p),height(x,p-1)-height(x,p+1)-.1);
    const wade=new Map;
    // ---------- what they build together, and only when enough people miss it
    function together(){if(S.works.some(w=>w.built<1)||S.water.some(q=>q.built<1)||S.bridges.some(b=>b.built<1))return;const n=ready().length,P=people();
      let bw=0,bk=-1;for(const[k,v]of wade)if(v>bw&&!S.bridges.some(b=>hypot(b.x-cx(k),b.p-cp(k))<24)){bw=v;bk=k}
      if(bw>NEED.bridge&&n>1&&S.bridges.length<4){const p=cp(bk),x=rx(p),r=atan2(rx(p+.6)-rx(p-.6),1.2);S.bridges.push({x,p,a:PI/2+r,l:7.4,day:S.day,built:0});for(let u=-3;u<=3;u++){const k=at(x+u*1.2*cos(r),p-u*1.2*sin(r));for(const m of[k,k+N])if(occ[m]===4)occ[m]=5}for(const k of[...wade.keys()])if(hypot(cx(k)-x,cp(k)-p)<26)wade.delete(k);say('So many people have waded through the cold river here that they carry logs together and build a bridge.',x,p,'work');for(const r of S.routes.values())r.day-=99;S.mark++;return}
      const F=wetness(),dry=S.houses.filter(h=>F[h.q]>NEED.tap);if(dry.length>=3&&S.water.length<7){const b=spot((x,p)=>dry.reduce((s,h)=>s+max(0,16-hypot(h.x-x,h.p-p)),0),0);if(b){hold(b.q,0);S.water.push({x:b.x,p:b.p,kind:'tap',day:S.day,built:0,face:downhill(b.x,b.p)});say(`${dry.length} families walk too far for water. They dig a pipe from the spring and build a stone tap.`,b.x,b.p,'work');S.mark++;return}}
      const has=k=>S.works.filter(w=>w.kind===k);
      if(P>=NEED.chautari*(1+has('chautari').length*2.4)&&has('chautari').length<3){const b=spot((x,p,q)=>{let t=0;for(let u=-2;u<=2;u++)for(let v=-2;v<=2;v++)t=max(t,wear[q+u+v*N]);if(has('chautari').some(w=>hypot(w.x-x,w.p-p)<30))return-1e9;return t*2+min(2.4,pull(x,p,14))+rnd()*.2},1);if(b){hold(b.q,1);work('chautari',b.x,b.p);say('Two paths meet here and everybody stops to talk. They plant a pipal tree and build a stone seat around it.',b.x,b.p,'work');return}}
      if(P>=NEED.temple&&!has('temple').length){const b=spot((x,p,q)=>pull(x,p,26)*.35+(H[q]-V.ry(p))*.16-SL[q]*2,1);if(b){hold(b.q,1);work('temple',b.x,b.p,{face:downhill(b.x,b.p)});say('The village has its own temple now. They chose a high place, so that everybody can see the roof.',b.x,b.p,'work');return}}
      const kids=S.houses.reduce((s,h)=>s+h.folk.filter(f=>f.k==='girl'||f.k==='boy').length,0);if(kids>=NEED.school&&!has('school').length){const b=spot((x,p,q)=>pull(x,p,24)-SL[q]*9,2);if(b){hold(b.q,2);work('school',b.x,b.p,{face:downhill(b.x,b.p)});say(`There are ${kids} children in the village. The parents build a school.`,b.x,b.p,'work');return}}
      if(P>=NEED.mill&&!has('mill').length){let best=-1e9,m=null;for(let t=0;t<200;t++){const p=rr(-R+10,R-10),s=rnd()<.5?-1:1,x=rx(p)+s*(V.WIDE+2.9),q=at(x,p);if(!free(q,0)||occ[q])continue;const v=pull(x,p,26);if(v>best){best=v;m={x,p,q,s}}}if(m){hold(m.q,0);work('mill',m.x,m.p,{face:m.s>0?-PI/2:PI/2});say('Too much millet to grind by hand. They build a water mill at the river.',m.x,m.p,'work')}}}

    function give(g){const k=at(g.x,g.p);if(g.kind==='tap'){S.water.push({x:g.x,p:g.p,kind:'tap',day:S.day,built:1,yours:true,face:downhill(g.x,g.p)});if(!occ[k])occ[k]=3;wet=null;say('You put a water tap here. Now see who moves closer.',g.x,g.p,'gift')}
      else if(g.kind==='tree'){TREES.push({x:g.x,p:g.p,s:1.25,cut:-1,born:S.day,k,yours:true});(near.get(k)||near.set(k,[]).get(k)).push(TREES[TREES.length-1]);say('You planted a tree. It grows a little every day.',g.x,g.p,'gift')}
      else if(g.kind==='food'){for(const h of S.houses){h.store+=h.folk.length*5;h.money+=2}say('You brought rice for everybody. People talk about it in the next valley, and more families come.',g.x,g.p,'gift');S.luck=6}else if(g.kind==='hand'){const h=S.houses[g.id];if(h&&h.built<1)h.built=min(.98,h.built+.13)}
      for(const r of S.routes.values())if(g.kind==='tap')r.day-=99;S.mark++}

    // ---------- one day
    function next(){S.day++;const d=S.day;
      if(d===1){for(let i=0;i<3;i++)settle(i?'':'The first family walks into the empty valley.')}
      // the road through the valley: traders were always passing here, long before anybody stayed
      const T=route('through',...GATES[0],...GATES[1],17);tread(T,.11);
      const n=S.houses.length,food=S.houses.reduce((s,h)=>s+h.store,0)/max(1,people());S.food=food;
      const pace=(S.luck>0?1.6:1)*clamp(food/3,.25,1.2)*(1-n/54);if(S.luck>0)S.luck--;
      if(d>2&&n<54&&rnd()<(d<14?.42:.2)*pace)settle();else if(d>30&&rnd()<.08*pace){const h=pick(S.houses);if(h.folk.length>3&&h.built>=1&&n<54){const f=h.folk.find(q=>q.k==='boy'||q.k==='girl');if(f&&settle(`${f.n} ${h.sur} grew up, got married, and wants a home nearby.`,h.sur,true))h.folk.splice(h.folk.indexOf(f),1)}}
      for(const h of S.houses){const A=h.folk.filter(f=>f.k==='man'||f.k==='woman').length,E=h.folk.length;
        if(h.built<1){let help=0;for(const o of S.houses)if(o!==h&&o.built>=1&&hypot(o.x-h.x,o.p-h.p)<20)help++;h.help=min(6,help);h.built=min(1,h.built+.05*A+.022*h.help);if(h.built>=1){say(`The house of the ${h.sur} family is finished.${h.help>2?` ${h.help} neighbours helped. Nobody asked for money, that is how it works here.`:''}`,h.x,h.p,'done');S.mark++}}
        // fields: enough to eat, and a bit more to sell
        const want=min(30,E*3+5*(h.w.land>1?1.7:1));if(h.fields.length<want){clear(h);if(h.built>=1&&A>1&&d%2)clear(h)}
        let got=0;for(const k of h.fields){const f=S.fields.get(k);const age=d-f.sown,len=DAYS[f.crop];if(age>=len+2){got+=3.4;f.sown=d+1+(k%2);f.n=(f.n||0)+1;if(f.n%3===0)f.crop=pick(CROPS)}}h.store=min(120,h.store+got-E*.34);if(h.store<0){h.store=0}if(h.store>30){h.store-=3;h.money+=1}
        if(h.built>=1){if(!h.hens&&d-h.day>8)h.hens=2+floor(rnd()*4);if(h.money>4&&h.goats<4&&rnd()<.1){h.goats++;h.money-=2}if(!h.buffalo&&h.money>11&&rnd()<.12){h.buffalo=1;h.money-=7;say(`The ${h.sur} family buys a buffalo. Milk tea for everybody.`,h.x,h.p,'')}
          if(h.level<1&&h.money>13&&d-h.day>24&&rnd()<.1){h.level=1;h.money-=9;S.mark++;say(`The ${h.sur} family had good harvests and puts a second floor on the house.`,h.x,h.p,'done')}if(h.roof<2&&h.money>9&&d-h.day>18&&rnd()<.06){h.roof++;if(h.roof===1&&rnd()<.4)h.roof=2;h.money-=6;S.mark++;say(`New roof for the ${h.sur} family: ${h.roof===1?'stone slates instead of straw':'blue tin, the rain is louder now'}.`,h.x,h.p,'done')}}
        if(E<7&&h.built>=1&&rnd()<.0045*clamp(food/4)){const g=rnd()<.5,q={n:pick(g?WOMEN:MEN),k:g?'girl':'boy'};h.folk.push(q);say(`A child is born in the ${h.sur} house: ${q.n}.`,h.x,h.p,'')}
        // the walks of the day. This is all that makes paths
        const W=nearestWater(h.x,h.p),fx=h.x+sin(h.face)*2.9,fp=h.p+cos(h.face)*2.9;h.door=[fx,fp];if(W){h.at=W;tread(route('w'+h.id,fx,fp,W.x,W.p),.055)}
        if(h.fields.length){const k=h.fields[h.fields.length-1];tread(route('f'+h.id,fx,fp,cx(k),cp(k),9),.028)}
        const o=S.houses[(h.look+floor(d/9))%n];if(o&&o!==h&&hypot(o.x-h.x,o.p-h.p)<40)tread(route('v'+h.id,fx,fp,o.x+sin(o.face)*2.9,o.p+cos(o.face)*2.9,9),.02);
        const sh=S.houses.filter(q=>q.shop&&q!==h).sort((a,b)=>hypot(a.x-h.x,a.p-h.p)-hypot(b.x-h.x,b.p-h.p))[0];if(sh)tread(route('s'+h.id,fx,fp,sh.x+sin(sh.face)*2.9,sh.p+cos(sh.face)*2.9),.03);else tread(route('g'+h.id,fx,fp,...GATES[h.id%2],19),.02);
        h.near=S.houses.reduce((s,q)=>s+(hypot(q.x-h.x,q.p-h.p)<19?1:0),0);h.busy=0;for(let u=-3;u<=3;u++)for(let v=-3;v<=3;v++)h.busy=max(h.busy,wear[h.q+u+v*N]||0)}
      // somebody opens a tea house or a shop as soon as enough people live nearby
      if(d%3===0){const c=S.houses.filter(h=>h.built>=1&&!h.shop&&h.near>=NEED.shop&&d-h.day>9&&!S.houses.some(o=>o.shop&&hypot(o.x-h.x,o.p-h.p)<(o.shop==='tea'?13:9))).sort((a,b)=>(b.w.trade+b.busy)-(a.w.trade+a.busy))[0],m=S.houses.filter(h=>h.shop).length;if(c&&m<1+people()/22){c.shop=['tea','shop','tea','tailor','smith','shop','tea'][m%7];const w=c.folk.find(f=>f.k==='woman');say({tea:`${c.near} families live close by now, so ${w.n} ${c.sur} opens a tea house.`,shop:`${w.n} ${c.sur} opens a small shop: salt, soap, noodles, batteries.`,tailor:`${w.n} ${c.sur} got a sewing machine and opens a tailor shop.`,smith:`The ${c.sur} family builds a small forge. No more walking a day for a new sickle.`}[c.shop],c.x,c.p,'shop');S.mark++}}
      for(const r of S.routes.values())for(const k of r.cells)if(occ[k]===4)wade.set(k,(wade.get(k)||0)+r.use*4);
      const hands=ready().length;for(const w of[...S.works,...S.water,...S.bridges])if(w.built<1){w.built=min(1,w.built+.07+.012*min(12,hands));if(w.built>=1){wet=null;S.mark++;for(const r of S.routes.values())r.day-=99}}together();
      // grass grows back where nobody walks
      for(let k=0;k<n2;k++)if(wear[k]>0)wear[k]=occ[k]===5?1:max(0,wear[k]*.93-.0015);
      if(d%5===0){wet=null;const t=TREES.filter(t=>t.cut<0&&!t.yours&&S.houses.some(h=>hypot(h.x-t.x,h.p-t.p)<16));if(t.length&&S.houses.length>6)pick(t).cut=d;if(rnd()<.6){const t=pick(TREES);if(t.cut>0&&d-t.cut>30&&!occ[t.k]&&wear[t.k]<.1){t.cut=-1;t.born=d}}}
      for(const g of gifts)if(g.day===d)give(g); // what the visitor gave, on the day they gave it
      return S}
    S.give=g=>{g.day=S.day;gifts.push(g);give(g)};
    Object.assign(S,{next,people,ready,way,line,at,cx,cp,route,nearestWater,height,free:(x,p)=>{const k=at(x,p);return!occ[k]&&SL[k]<.5&&wear[k]<.8},DAYS,rnd2:rnd});return S}
  return{make,valley,WANT,N,C,R,DAYS}})();
if(typeof module!=='undefined')module.exports=GAUNSIM;
