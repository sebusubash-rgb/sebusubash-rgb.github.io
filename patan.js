// Patan Durbar Square. Where everything stands, how big and how high it is, comes from patandata.js (OpenStreetMap).
// The walls, roofs and carvings come from durbar.js, which Basantapur uses too.
PLACES.add('patan',function*(T){
  const{place,V,lin,mix,clamp,noise,rr,pick,box,cyl,cone,ball,mat4,stuff,bake,GOLD,weak,TAU,sin,cos,abs,min,max,PI,hypot,atan2,landing,W,flock,tree,elephant,stoneLion}=T,D=PATAN,S=D.s,K=1/1.7;
  const w=place('patan','Patan Durbar Square');w.ceiling=40;w.follow=true;w.fade=.34;w.sight=420;w.box=[-66,36,-60,68];
  const kit=yield*DURBAR(T,w,{S,K,grid:[-78,-68,520,490],mid:[-15,0],hole:[-54,49,-68,64],heart:[-4,-2]}),{as,N,BRICK,WOOD,STONE,PLAS,CLOTH,PILLAR,SPILLAR,METAL,GCYL,GBALL,GTINY,GCONE,PETAL,WD,WD2,RED,RED2,TILE,STN,STN2,PAINTS,frame,LIT,beam,decal,glow,decals,solidP,rectP,topAt,stepsAt,ramp,roof,struts,walls,each,F,gajur,ribbon,stairs,lion,pagoda,doors,house,ringRoof,wingWalls,wing,city}=kit;
  const m2=(x,y)=>[x*K,y*K],SBALL=as(ball,N.stone),SCONE=as(cone,N.stone),SCYL=as(cyl,N.stone),G={},GOLD2='#b98222',GREY='#a89c90',GREY2='#978c80',PALE='#b9b0a2';
  const eight=(a,b,kind)=>as(new THREE.CylinderGeometry(a/2,b/2,1,8),kind),OSTONE=eight(1,1,N.stone),OBRICK=eight(1,1,N.brick),OWOOD=eight(1,1,N.wood);
  const lampAt=(q,u,v,f,s)=>{const[x,p]=q.at(u,f);w.lamp(x,v*K,p,s)};
  // a point on the map, seen from a building: u to its right, f out of its front
  const loc=(q,x,y)=>{const X=x-q.c0[0],P=y-q.c0[1];return[X*q.c+P*q.s,X*q.s-P*q.c]};
  // a block of a building that nobody can walk through, in the building's own directions
  const block=(q,u0,u1,f0,f1,top,grow=.18)=>solidP(rectP(q,u1-u0,f1-f0,(u0+u1)/2,(f0+f1)/2),top,grow);
  const ringBlock=(r,ri,H)=>{const q=F(r),[a,b]=loc(q,ri[0],ri[1]),L=q.L/2,B=q.B/2,l=ri[2]/2,k=ri[3]/2;block(q,-L,a-l,-B,B,H);block(q,a+l,L,-B,B,H);block(q,-L,L,-B,b-k,H);block(q,-L,L,b+k,B,H)};
  // steps on all four sides, and people can climb them
  const base=(r,list,o={})=>{const q=F(r),E=r[3]/r[2];let y=0;list.forEach(([s,h],i)=>{const br=o.brick&&i<list.length-1;q(br?BRICK:STONE,0,(y+h)/2,0,s,h-y+.02,s*E,br?(i%2?'#a8573a':'#b0603f'):i%2?STN2:STN);q(STONE,0,h-.05,0,s+.1,.12,s*E+.1,'#b7ab97');y=h});ramp(r,(u,f)=>{const a=max(abs(u),abs(f)/E);let z=0;list.forEach(([s,h],i)=>{const h0=i?list[i-1][1]:0,e=s/2;z=max(z,a>e+.45?0:a>e?mix(h,h0,(a-e)/.45):h)});return z});return q};
  // a stair on one side. The feet stand on the drawn steps
  const flight=(e,W_,f0,f1,h,n,cheeks)=>{stairs(e,W_,f0,f1,h,n,cheeks);ramp([...e.c0,f0*2,f0*2,e.a],(u,f)=>abs(u)<W_/2&&f<f0&&f>f1?h*min(1,(Math.floor((f0-f)/(f0-f1)*n)+1)/n):0)};
  // a row of carved posts around a temple, with the beam on top
  const posts=(q,n,e,y,h,k=WD2,t=.26)=>{const wood=k===WD2,g=wood?PILLAR:SPILLAR,b=wood?WOOD:STONE,kk=wood?WD:STN2;each(q,Q=>{for(let i=0;i<n;i++){const u=(i/(n-1)*2-1)*e;if(i<n-1){Q(g,u,y+h/2,e,t,h,t,k);Q(b,u,y+.18,e,t*1.5,.36,t*1.5,kk);Q(b,u,y+h-.14,e,t*3.4,.2,t*1.2,kk);w.round(...Q.at(u,e),t*.4,(y+h)*K)}}Q(b,0,y+h+.1,e,e*2+.3,.28,.36,kk)})};
  // a small open stone pavilion with a golden point
  const chhatri=(q,u,y,f,s,k)=>{for(const a of[-1,1])for(const b of[-1,1])q(SPILLAR,u+a*.36*s,y+.6*s,f+b*.36*s,.13*s,1.2*s,.13*s,k);q(STONE,u,y+.04*s,f,s,.1*s,s,k);q(STONE,u,y+1.25*s,f,1.16*s,.13*s,1.16*s,PALE);for(let i=0;i<3;i++)q(STONE,u,y+(1.42+i*.22)*s,f,(.86-i*.2)*s,.24*s,(.86-i*.2)*s,i%2?k:PALE);q(SBALL,u,y+2.08*s,f,.42*s,.26*s,.42*s,k);q(GTINY,u,y+2.24*s,f,.24*s,.2*s,.24*s,GOLD);q(GCONE,u,y+2.5*s,f,.18*s,.46*s,.18*s,GOLD)};
  // a stone tower that leans inwards towards the top
  const shikhara=(q,y,h,s,k,k2,n=weak?9:16)=>{for(let i=0;i<n;i++){const t=i/n,z=s*(1-Math.pow(t,2.2)*.74),v=y+(t+.5/n)*h;for(const[a,b]of[[1,.56],[.56,1],[.8,.8]])q(STONE,0,v,0,z*a,h/n+.03,z*b,i%2?k:k2)}q(SCYL,0,y+h+.14,0,s*.42,.3,s*.42,k2)};
  // still water that moves a little
  const WM=new THREE.MeshLambertMaterial({color:0x2f5a58,transparent:true,opacity:.86});w.ticks.push(t=>WM.color.setRGB(.12+.02*sin(t*.9),.24+.02*sin(t*1.3),.24).multiplyScalar(1-.6*W.stars));
  const water=(q,g,v,f,a,b)=>{const m=new THREE.Mesh(g,WM),h=new THREE.Group,[x,p]=q.at(0,f);m.rotation.x=-PI/2;m.scale.set(a*K,b*K,1);h.add(m);h.position.set(x,v*K,-p);h.rotation.y=q.a;w.scene.add(h)};

  yield;// ==================== the ground: red brick on edge, grey stone along the lane, two holes for the sunken baths
  const HR=S.hiti.r,HQ=F(HR),PIT=2.5,TU=S.sunin.r,TQ=F(TU),OA=1.75,OB=2.25;
  const local=q=>{const[x,p]=q.at(0,0);return`vec2 e=vec2(wp.x-(${x.toFixed(3)}),-wp.z-(${p.toFixed(3)}));vec2 z=vec2(e.x*(${q.c.toFixed(4)})+e.y*(${q.s.toFixed(4)}),e.x*(${q.s.toFixed(4)})-e.y*(${q.c.toFixed(4)}));`};
  const holes=`{${local(HQ)}if(abs(z.x)<${(HR[2]/2*K).toFixed(3)}&&abs(z.y)<${(HR[3]/2*K).toFixed(3)})discard;}{${local(TQ)}if(length(z/vec2(${(OA*K).toFixed(3)},${(OB*K).toFixed(3)}))<1.)discard;}`;
  const redC=lin('#a5604a'),dustC=lin('#9a7f70'),greyC=lin('#8f8a84'),grassC=lin('#5f7f3a');
  yield*landing(w,-235,220,-225,225,60,60,()=>0,(x,p)=>{const X=x/K,P=p/K,n=noise(x*.13,p*.13),lane=X-(-23+(P+50)*.262),garden=X>26&&X<72&&P>-100&&P<6||P<-58&&P>-100&&X>10&&X<56;return(garden?grassC:abs(lane)<9||P<-66?greyC:redC).clone().lerp(dustC,n*.5).multiplyScalar(.86+.24*noise(x*.6,p*.6))},holes+'vec2 bq=vec2(wp.x*.968+wp.z*.25,wp.z*.968-wp.x*.25)*vec2(2.3,3.9);bq.x+=.5*mod(floor(bq.y),2.);vec2 bf=fract(bq);vec2 bw=fwidth(bq)*1.3;float bm=smoothstep(.0,.035+bw.x,min(bf.x,1.-bf.x))*smoothstep(.0,.05+bw.y,min(bf.y,1.-bf.y));float bk=.62+.38*bm;bk*=.8+.4*h2(floor(bq));diffuseColor.rgb*=mix(bk,.92,smoothstep(10.,34.,dep));hgt=(bm*.018+G(wp.xz*.8).r*.03)*(1.-smoothstep(9.,24.,dep));diffuseColor.rgb*=.66+.4*G(wp.xz*.045).r+.28*G(wp.xz*.5).r;ro=.84;');

  yield;// ==================== the houses all around, on their real footprints
  let hc=0;for(const[f,r,...c]of D.h){const p=[];for(let i=0;i<c.length;i+=2)p.push([c[i]/10,c[i+1]/10]);const[mx,my]=p.reduce((a,b)=>[a[0]+b[0]/p.length,a[1]+b[1]/p.length],[0,0]);house(p,f,r,{quiet:mx>-5&&mx<64&&my<-48&&my>-118});if(++hc%6===0)yield}

  yield;// ==================== the temples, from north to south
  // ---- Bhimsen, 1680: the god of traders. Three roofs, golden windows, a lion on a pillar
  {const r=S.bhim.r,q=base(r,[[11.5,.4]]);pagoda(q,[[11.9,5.9,2.7,8.8],[9.2,10.3,2.3,6.3],[6.4,14,2.2,3.5]],{base:.4,top:1});
    each(q,(Q,sd)=>{const f=4.4;if(sd!==1){for(const u of[-2.8,0,2.8]){decal(Q,u,u?1.9:1.7,f+.07,u?1.7:1.5,u?1.8:2.5,u?'win':'door');decal(Q,u,4.2,f+.07,1.7,1.5,'win')}return}
      for(let i=0;i<5;i++){const u=(i-2)*1.95;Q(PILLAR,u,1.65,f+.45,.26,2.5,.26,WD2);Q(WOOD,u,2.8,f+.45,.9,.2,.3,WD)}Q(WOOD,0,2.98,f+.4,8.6,.24,.9,WD);decal(Q,0,1.65,f+.09,1.6,2.5,'door');for(const s of[-1,1])decal(Q,s*2.6,1.7,f+.09,1.7,1.8,'win');
      Q(METAL,0,4.35,f+.2,7.2,2.2,.3,GOLD2);decal(Q,0,4.35,f+.37,6.9,2.1,'triple');glow(Q,0,4.3,f+.42,2.2,.8);Q(METAL,0,3.2,f+.5,7.4,.14,.8,GOLD2)});
    solidP(rectP(q,8.8,8.8),16,.1);const e=F(r,1);ribbon(e,16,5.2,.9,6.1);
    e(STONE,0,.35,8,1.7,.7,1.7,STN2);e(STONE,0,2.5,8,.6,4.2,.6,STN);e(SBALL,0,4.7,8,1.2,.5,1.2,STN2);const[X,P]=e.at(0,8);w.round(X,P,.5,4);stoneLion(w,X,4.9*K,P,.85,e.a+PI,'#d9a83c')}
  {const r=S.gan.r,q=F(r);q(STONE,0,.15,0,2.9,.3,2.9,STN2);walls(q,.3,1.9,1.9,1.9);roof(q,2.2,3.2,3.2,1.1,.5,.5,TILE);gajur(q,3.3,.5);doors(q,1.9,.3,1.6,[1]);solidP(rectP(q),3,.1)}
  yield;// ---- Vishwanath, 1627: two roofs on carved posts, two stone elephants with their riders
  {const r=S.vish.r,q=base(r,[[10.8,1.3],[9.9,2.6],[9.2,3.2]],{brick:true}),B=3.2;q(BRICK,0,B+1.6,0,5.9,3.2,5.9,RED);each(q,Q=>{decal(Q,0,B+1.3,3.02,1.6,2.4,'door');decal(Q,0,B+2.5,3.14,2.4,1.2,'torana',{rx:.2});for(const s of[-1,1])decal(Q,s*2,B+1.5,3,1.5,1.7,'win')});posts(q,5,3.75,B,2.8);
    pagoda(q,[[10.9,9,3.5,7.5],[7.8,16,2.5,4.6]],{base:6.4,top:1.1});each(q,Q=>{for(const s of[-1,1])decal(Q,s*2.4,7.6,3.8,1.5,1.4,'win')});solidP(rectP(q,6,6),18,.1);const e=F(r,1);flight(e,2,8.1,4.6,B,weak?7:11,false);
    for(const s of[-1,1]){const[X,P]=e.at(s*2.5,6.8);e(STONE,s*2.5,.5,6.8,1.6,1,2.4,STN2);elephant(w,X,K,P,1.35,e.a);w.round(X,P,.6,2);const R=w.person(X,P,0,{sit:true,coat:GREY,legs:GREY,skin:GREY,plain:true,soft:true,size:.8});R.o.position.y=K+1.2;R.o.rotation.y=e.a+PI}
    // the bull of Shiva waits on the other side
    const b=F(r,3),z=.8,c=(g,u,v,f,A,B_,C,k='#8f877a',o)=>b(g,u,z+v,7+f,A,B_,C,k,o);b(STONE,0,z/2,7,1.5,z,2.5,STN2);c(SBALL,0,.45,.1,1,.85,1.7);c(SBALL,0,.92,-.35,.6,.5,.6);c(SBALL,0,1.05,-.85,.46,.5,.62);c(SBALL,0,.92,-1.15,.32,.3,.3);for(const s of[-1,1]){c(SCONE,s*.2,1.42,-.8,.12,.34,.12,'#cfc6b4',{rz:-s*.4});c(SBALL,s*.32,1.14,-.75,.28,.1,.14);c(SBALL,s*.36,.16,-.62,.24,.26,.8)}for(let i=0;i<9;i++)c(PETAL,cos(i/9*TAU)*.32,.86+sin(i/9*TAU)*.3,-.62,.16,.14,.14,i%2?'#f08a1d':'#e2384d');w.round(...b.at(0,7),.75,1.4)}
  yield;// ---- Krishna Mandir, 1637: all stone, three floors, twenty-one golden points
  {const r=S.krish.r,q=base(r,[[14.2,1],[12.4,1.6],[10.6,2.2]]),B=2.2,A=GREY,A2=GREY2,band=(e,y,h)=>each(q,Q=>{Q(STONE,0,y,e-.1,e*2,h+.12,.3,A2);decal(Q,0,y,e+.07,e*2,h,'frieze',{n:e>3?2:1})});
    q(STONE,0,B+1.7,0,5.8,3.4,5.8,A);each(q,Q=>{decal(Q,0,B+1.4,2.95,1.6,2.5,'niche');for(const s of[-1,1])decal(Q,s*1.95,B+1.6,2.95,1.3,2,'niche')});posts(q,6,4.1,B,2.9,A,.34);each(q,Q=>{for(let i=0;i<5;i++)Q(SCYL,(i-2)*1.64,B+2.72,4.1,1.34,.3,1.34,A2,{rx:PI/2})});
    q(STONE,0,B+3.35,0,9.2,.25,9.2,A2);band(4.35,B+3.65,.55);q(STONE,0,B+4,0,9,.16,9,PALE);let y=B+4.1;
    for(const a of[-1,0,1])for(const b of[-1,0,1])if(a||b)chhatri(q,a*3.55,y,b*3.55,1.6,A);yield;
    q(STONE,0,y+1.35,0,3.6,2.7,3.6,A2);each(q,Q=>decal(Q,0,y+1.25,1.84,1.5,2.2,'niche'));posts(q,4,2.45,y,2.3,A,.26);q(STONE,0,y+2.65,0,5.7,.2,5.7,A2);band(2.6,y+2.9,.45);q(STONE,0,y+3.2,0,5.6,.14,5.6,PALE);y+=3.3;
    for(const a of[-1,0,1])for(const b of[-1,0,1])if(a||b)chhatri(q,a*2.2,y,b*2.2,1.05,A);yield;
    q(STONE,0,y+.9,0,3,1.8,3,A);each(q,Q=>decal(Q,0,y+.95,1.54,1,1.5,'niche'));q(STONE,0,y+1.85,0,3.5,.16,3.5,PALE);for(const a of[-1,1])for(const b of[-1,1])chhatri(q,a*1.32,y+1.9,b*1.32,.72,A2);
    shikhara(q,y+1.9,5.4,2.5,A,A2);each(q,Q=>{Q(STONE,0,y+3.1,1.25,.8,1.3,.5,A);Q(SCONE,0,y+4.1,1.25,.8,.8,.5,A2)});gajur(q,y+7.5,.8);solidP(rectP(q,6,6),20,.1);const e=F(r,1);flight(e,2.6,8.7,5.3,B,weak?6:9,true);for(const s of[-1,1])lion(e,s*2.6,0,8.9,1.1);
    // butter lamps along the steps
    const n=weak?5:11;each(q,Q=>{for(let i=0;i<n;i++)lampAt(Q,((i+.5)/n-.5)*9.6,2.35,5.1,.12)});
    // Garuda on his pillar, looking at Krishna
    const g=F([-13.8,33.2,1,1,r[4]],3),c=(G_,u,v,f,a,b,d,k='#c98f22',o)=>g(G_,u,6+v,f,a,b,d,k,o);g(STONE,0,.3,0,2.2,.6,2.2,STN2);g(STONE,0,.8,0,1.6,.5,1.6,STN);g(STONE,0,3.2,0,.62,4.6,.62,A);g(SBALL,0,5.6,0,1.3,.5,1.3,A2);g(STONE,0,5.9,0,1.3,.2,1.3,A);c(GBALL,0,.25,.1,.95,.45,.8);c(GBALL,0,.8,0,.62,.85,.5,GOLD);c(GBALL,0,1.42,.03,.42,.46,.42,GOLD);c(GCONE,0,1.78,0,.4,.4,.4,GOLD);for(const s of[-1,1]){c(GBALL,s*.17,.9,.34,.16,.18,.5,GOLD,{rx:-.5});c(GBALL,s*.44,.82,-.2,.18,1.15,.62,'#b07e24',{rz:s*.3})}w.round(...g.at(0,0),.6,5);G.garuda=g}
  yield;// ---- Char Narayan, 1566, the oldest one. It fell in 2015 and stands again
  {const r=S.char.r,q=base(r,[[11.1,1],[9.2,1.6]],{brick:true}),B=1.6;pagoda(q,[[9.6,5.6,2.6,5],[6.5,9.7,2.5,3.3]],{base:B,top:.9});doors(q,5,B,2.8);solidP(rectP(q,5,5),12,.1);const e=F(r,1);flight(e,2,7,4.5,B,6,true);for(const s of[-1,1])lion(e,s*2.1,0,7.2,1)}
  yield;// ---- a small stone tower for Narasimha, half man and half lion
  {const r=S.nara.r,q=F(r),k='#b8917f',k2='#a57f6f';q(STONE,0,.5,0,4.6,1,4.3,STN);q(STONE,0,1.3,0,3.7,.6,3.5,STN2);q(STONE,0,2.4,0,2,1.8,2,k);each(q,Q=>{for(const s of[-1,1])Q(SPILLAR,s*.62,2.5,1.35,.2,1.8,.2,k2);Q(STONE,0,3.45,1.2,1.7,.2,.9,k);Q(SCONE,0,4,1.2,1.4,1,.8,k2);decal(Q,0,2.4,1.03,1,1.6,'niche')});shikhara(q,3.5,3.4,2.1,k,k2,9);gajur(q,7.1,.45);solidP(rectP(q),6,.1)}
  yield;// ---- King Yoganarendra Malla on his pillar: a cobra over his head, and a small bird on the cobra
  {const q=F([S.king.r[0],S.king.r[1],1,1,-.25],1),b=7.3;q(STONE,0,.15,0,2.4,.3,2.4,STN2);q(STONE,0,.5,0,1.5,.5,1.5,STN);q(STONE,0,3.3,0,.66,5.4,.66,'#b1a798');q(STONE,0,6.1,0,1.1,.3,1.1,'#b1a798');for(let i=0;i<12;i++){const t=i/12*TAU;q(SBALL,cos(t)*.5,6.7,sin(t)*.5,.5,.7,.3,i%2?'#b1a798':'#9f9484',{ry:-t})}q(GCYL,0,7.2,0,1.5,.2,1.5,GOLD);
    q(METAL,0,b+.2,0,1.3,.4,1.1,'#c98f22');q(GBALL,0,b+.55,.05,1.05,.42,.85,GOLD);q(GBALL,0,b+1.05,-.02,.56,.85,.42,GOLD);q(GBALL,0,b+1.65,0,.36,.42,.36,GOLD);q(GCONE,0,b+2,0,.32,.42,.32,GOLD);for(const s of[-1,1])q(GBALL,s*.17,b+1.05,.3,.15,.18,.5,GOLD,{rx:-.5});
    for(let i=0;i<9;i++){const t=i/8;q(GBALL,sin(t*5)*.08,b+.5+t*2,-.5+t*t*.35,.3,.4,.3,'#c98f22')}for(let i=-3;i<=3;i++)q(GBALL,i*.17,b+2.75-abs(i)*.09,-.1,.2,.5,.26,GOLD);q(GTINY,0,b+3.1,-.05,.18,.2,.32,'#d9a83c');q(GTINY,0,b+3.22,.12,.14,.14,.14,'#d9a83c');q(GCONE,0,b+3.12,-.28,.1,.3,.06,'#d9a83c',{rx:-1.2});w.round(...q.at(0,0),.75,6);G.king=q}
  yield;// ---- Hari Shankar, 1706: half Vishnu, half Shiva. Three roofs on twenty posts. It fell in 2015 and was built again
  {const r=S.hari.r,q=base(r,[[9.7,1],[8.9,2],[8.1,2.5]],{brick:true}),B=2.5;q(BRICK,0,B+1.7,0,4.6,3.4,4.6,RED);each(q,Q=>{decal(Q,0,B+1.25,2.36,1.5,2.3,'door');decal(Q,0,B+2.4,2.5,2.2,1.1,'torana',{rx:.2})});posts(q,6,3.55,B,2.6);pagoda(q,[[10,7.2,2.7,5.2],[8,10.9,2.6,4],[6.4,14.7,2.6,3.1]],{base:5.6,top:1,ribbon:true});solidP(rectP(q,4.8,4.8),18,.1);const e=F(r,1);flight(e,1.8,7.2,4,B,weak?6:9,false);for(const s of[-1,1]){const[X,P]=e.at(s*2.2,6.1);e(STONE,s*2.2,.3,6.1,1.5,.6,2.2,STN2);elephant(w,X,.6*K,P,1.2,e.a);w.round(X,P,.55,2)}}
  yield;// ---- the great bell of 1737 between its two pillars
  {const r=S.bell.r,q=F(r);q(STONE,0,.2,0,7.6,.4,11.2,STN2);q(BRICK,0,1.1,0,6.6,2.2,10.1,'#a8573a');q(STONE,0,2.24,0,6.8,.16,10.3,STN);for(const f of[-1.4,1.4]){q(STONE,0,5.1,f,.75,5.8,.75,STN);q(STONE,0,7.8,f,1.2,.4,1.2,STN2)}q(WOOD,0,7.5,0,.4,.4,3.4,WD);roof(q,8.05,3.4,6.2,1.1,.5,3.4,TILE,{lights:false});for(const f of[-1.2,0,1.2])gajur(q,9.1,.38,0,f);
    const B=new THREE.Group,[X,P]=q.at(0,0),g=new THREE.LatheGeometry([[0,1],[.12,1],[.2,.93],[.27,.8],[.31,.45],[.36,.2],[.44,.05],[.46,0],[.38,0],[.3,.3],[0,.6]].map(a=>new THREE.Vector2(...a)),28);B.position.set(X,7.35*K,-P);g.computeVertexNormals();g.kind=N.gold;B.add(bake([[g,mat4(0,-1.35,0,1.35,1.3,1.35),'#6b5a34'],[cyl,mat4(0,-.02,0,.1,.24,.1),'#2b2926'],[cyl,mat4(0,-1.4,0,.05,.5,.05),'#2b2926']],stuff));B.rotation.y=q.a;w.scene.add(B);let go=0;w.bell=()=>go=1;w.ticks.push((t,dt)=>{go=max(0,go-dt*.16);B.rotation.z=sin(t*3.2)*go*.2});solidP(rectP(q,7.4,11),2.4,.05)}
  yield;// ---- Chyasin Dega, 1723: eight sides of stone, and Krishna inside
  {const r=S.chya.r,q=F(r),A='#a8a092',A2='#948b7e',at8=(g,y,h,s,k)=>q(g,0,y,0,s,h,s,k,{ry:PI/8});let y=0;for(const[s,h,k]of[[10.4,.55,A],[8.4,1.1,A2],[7.9,1.5,A]]){at8(OSTONE,(y+h)/2,h-y+.02,s,k);y=h}ramp(r,(u,f)=>{const a=max(abs(u),abs(f),(abs(u)+abs(f))*.7071);let z=0;for(const[s,h,h0]of[[4.8,.55,0],[3.88,1.1,.55],[3.6,1.5,1.1]])z=max(z,a>s+.4?0:a>s?mix(h,h0,(a-s)/.4):h);return z});
    at8(OSTONE,3,3.4,4.8,A2);at8(OSTONE,4,.85,7.5,A);at8(OSTONE,4.45,.18,8,PALE);for(let i=0;i<8;i++){const Q=F([r[0],r[1],1,1,r[4]+i*PI/4]);for(const u of[-1.36,-.45,.45]){Q(SPILLAR,u,2.55,3.25,.26,2.1,.26,A);Q(STONE,u,3.5,3.25,.44,.2,.4,A2);w.round(...Q.at(u,3.25),.1,3)}decal(Q,0,3.98,3.5,2.75,.6,'frieze');decal(Q,0,2.7,2.25,1.2,2.2,i%2?'niche':'door');chhatri(Q,0,4.55,2.75,1.2,A)}
    at8(OSTONE,5.8,2.6,4.1,A2);const m=weak?10:18;for(let i=0;i<m;i++){const t=i/m;at8(OSTONE,7.1+(t+.5/m)*5,5/m+.03,4.2*(1-Math.pow(t,2.1)*.72),i%2?A:A2)}q(SCYL,0,12.3,0,1.7,.35,1.7,A);gajur(q,12.5,.55);w.round(...q.at(0,0),2.45*K,8);const e=F(r,1);for(const s of[-1,1])lion(e,s*1.5,0,5.8,1.1)}
  yield;// ---- Bhai Dega: three roofs, the way it stood until 1934
  {base(S.bhaid.r,[[19.8,1]]);const r=S.bhai.r,q=base(r,[[11.5,1.6],[9.4,2]],{brick:true}),B=2;pagoda(q,[[13,7.4,3.3,7],[9.8,12.6,2.9,5],[6.8,17.2,2.7,3.4]],{base:B,top:1.1,ribbon:true});doors(q,7,B,3);each(q,Q=>{for(const s of[-1,0,1])decal(Q,s*2.1,5.8,3.56,1.4,1.3,'win')});solidP(rectP(q,7,7),20,.1);const e=F(S.bhaid.r,1);flight(e,3,e.B/2+1.6,e.B/2-.1,1,weak?3:4,false);G.bhaid=e}
  yield;// ---- the round pond with its low wall
  {const p=S.basin.p,n=p.length,r=S.basin.r,q=F([r[0],r[1],1,1,.2]);solidP(p,.6,.15);for(let i=0;i<n;i++){const A=p[i],B=p[(i+1)%n],l=hypot(B[0]-A[0],B[1]-A[1])+.1,e=frame([(A[0]+B[0])/2,(A[1]+B[1])/2,l,1,atan2(B[1]-A[1],B[0]-A[0])]);e(BRICK,0,.28,-.1,l,.56,.36,'#a8573a');e(STONE,0,.58,-.1,l,.1,.46,STN)}q(SCYL,0,.6,0,2.4,1.2,2.4,STN2);q(SCYL,0,1.25,0,2.8,.16,2.8,STN);for(let i=0;i<12;i++){const t=i/12*TAU;q(SBALL,cos(t)*1.1,1.5,sin(t)*1.1,.6,.5,.4,'#c9b9ae',{ry:-t})}water(q,new THREE.CircleGeometry(1,40),.36,0,5.5,5.5)}

  yield;// ==================== Manga Hiti, the sunken fountain, with two open halls beside the steps
  {const q=HQ,H=PIT,wall=(Q,u,l)=>{const b=Q.B/2-.1;Q(BRICK,u,-H/2+.35,b,l,H+.7,.4,'#a8573a');Q(STONE,u,.74,b,l,.14,.55,STN)};q(STONE,0,-H-.1,0,q.L,.2,q.B,'#8d8579');if(!weak)for(let i=0;i<60;i++)q(STONE,rr(-6.6,6.6),-H+.01,rr(-6.8,6.8),rr(.7,1.4),.05,rr(.5,.9),pick(['#968d80','#857d71','#a0978a']));
    each(q,(Q,sd)=>{const b=Q.B/2,l=Q.L,n=(l-3.4)/2;if(sd===3)for(const s of[-1,1])wall(Q,s*(1.7+n/2),n);else wall(Q,0,l);for(let i=0;i<7;i++)if(sd!==3||abs(i-3)>1){const u=(i-3)*l/7.6;Q(STONE,u,-H+.6,b-.45,1.3,1.2,.5,STN2);decal(Q,u,-H+1.9,b-.33,.9,1.2,'niche',{ry:PI})}});
    // the way down, on the side of the square
    const e=F(HR,3),n=weak?7:11;for(let i=0;i<n;i++){const top=-H*(i+1)/n;e(STONE,0,(top-H)/2,e.B/2-(i+.5)/n*4.6,3.4,H+top+.04,4.6/n+.02,i%2?'#a59c8c':'#b3a998')}for(const s of[-1,1])beam(e,[s*1.85,.3,e.B/2],[s*1.85,-H+.4,e.B/2-4.7],.3,'#8f877a',STONE,.5);
    // three stone spouts shaped like water beasts, and the basin below
    const o=F(HR,1),f=o.B/2-.35;for(const u of[-3.4,0,3.4]){o(STONE,u,-H+1.9,f-.05,2.1,1.7,.3,'#a59c8c');o(STONE,u,-H+1.7,f-.75,.42,.4,1.5,'#6f675c');o(SBALL,u,-H+1.78,f-1.5,.5,.5,.6,'#6f675c');o(SCONE,u,-H+2.15,f-1.75,.24,.6,.24,'#6f675c',{rx:.9});for(const s of[-1,1])o(SBALL,u+s*.2,-H+1.95,f-1.5,.12,.12,.12,'#e8e0c8');for(const a of[PI,PI/2,-PI/2])decal(o,u,-H+.9,f-1.8,.34,1.6,'water',{ry:a})}o(STONE,0,-H+.12,f-1.6,10.4,.24,1.9,STN2);water(o,new THREE.PlaneGeometry(1,1),-H+.27,f-1.6,10,1.5);G.hiti=o}
  yield;for(const k of['mandn','mands']){const r=S[k].r,q=F(r),t=r[3]-r[2],l=2.1,b=2.1+t/2;q(STONE,0,.15,0,6,.3,6+t,STN2);q(WOOD,0,.62,0,4.4,.14,4.4+t,'#7a5232');for(const a of[-1,1])for(const f of[-1,-.33,.33,1]){q(PILLAR,a*l,2.1,f*b,.22,3.6,.22,WD2);q(WOOD,a*l,3.65,f*b,.3,.2,.8,WD);w.round(...q.at(a*l,f*b),.12,3)}for(const s of[-1,1]){q(WOOD,s*l,3.86,0,.28,.26,b*2+.3,WD);q(WOOD,0,3.86,s*b,l*2+.3,.26,.28,WD);q(WOOD,s*l,1.05,0,.1,.12,b*2,WD2)}roof(q,4,7.1,7.1+t,2.1,1.6,1.6+t,TILE,{big:true});gajur(q,6.1,.5);ramp(r,(u,f)=>.69*clamp((2.75-abs(u))/.5)*clamp((2.75+t/2-abs(f))/.5))}

  yield;// ==================== the palace, along the whole east side
  // rows of carved windows. s: 1 the outside of a block, -1 the walls around its yard
  const windows=(R,sd,s,rows,skip=()=>false,d=3)=>{const q=F(R,sd),f=q.B/2+s*.05,m=max(1,Math.round(q.L/d));for(const v of rows){q(WOOD,0,v+1.55,f,q.L,.24,.24,WD);for(let i=0;i<m;i++){const u=(i-(m-1)/2)*q.L/m;if(skip(u,v))continue;decal(q,u,v,f+s*.02,2,1.9,'win',s>0?{}:{ry:PI});if((i*5+v*3|0)%5===0)glow(q,u,v,f+s*.06,.9,.9)}}return q};
  const eaves=(q,y,f,n,h,l=q.L)=>{for(let i=0;i<n;i++)decal(q,((i+.5)/n-.5)*l*.96,y,f,.36,h,'strut'+i%4,{rx:.52})};
  // ---- Keshav Narayan Chowk, 1734: the museum today, behind the golden gate
  {const r=S.kesh.r,ri=S.keshin.r,H=10.8,R3=[1.7,5.1,8.5];wingWalls(r,ri,H);ringRoof(r,ri,H,2.9);ringBlock(r,ri,H+2);for(const sd of[0,1,2])windows(r,sd,1,R3);const q=windows(r,3,1,R3,(u,v)=>abs(u)<(v<2?4.6:4.4)),f=q.B/2;for(let sd=0;sd<4;sd++)windows(ri,sd,-1,R3,(u,v)=>v<2&&sd===3&&abs(u)<1.4);
    yield;// the golden gate, a golden window above it, two pale ones beside it
    for(let i=0;i<3;i++)q(STONE,0,.12+i*.2,f+1.5-i*.4,6-i*.9,.24,1.2,i%2?STN:STN2);q(METAL,0,2.6,f+.25,3.5,4,.45,GOLD2);decal(q,0,2.3,f+.5,2.2,3.2,'door');for(const s of[-1,1]){q(GCYL,s*1.4,2.4,f+.6,.36,3.4,.36,GOLD);q(METAL,s*1.4,4.15,f+.6,.6,.3,.6,GOLD);decal(q,s*3.3,1.75,f+.09,1.45,2.6,'goddess');lion(q,s*3.4,0,f+2,1.25,'#c2b9a8')}decal(q,0,4.75,f+.75,4.6,2.6,'torana',{rx:.16});
    q(METAL,0,6.5,f+.35,2.6,2.3,.6,GOLD2);decal(q,0,6.5,f+.68,2.4,2.2,'gwin');glow(q,0,6.5,f+.73,1,1);for(const s of[-1,1]){q(PLAS,s*3.1,5.7,f+.2,2.3,2.2,.4,'#d9cdb2');decal(q,s*3.1,5.7,f+.42,2.1,2.1,'win')}
    q(WOOD,0,8.8,f+.45,8,2.1,.9,WD);for(const i of[-1,0,1])decal(q,i*2.65,8.8,f+.93,2.6,2,'gallery');q(WOOD,0,7.7,f+.5,8.4,.2,1.1,WD2);eaves(q,9.9,f+.6,weak?10:20,1.6);for(const u of[-11,0,11])gajur(q,H+2.8,u?.55:.8,u,f-3.8);for(let i=0;i<8;i++)lampAt(q,(i-3.5)*3.6,10.3,f+.95,.12);
    // the small golden shrine in the middle of the yard
    const c=F(ri);c(STONE,0,.2,0,4,.4,4,STN);c(STONE,0,.5,0,3.2,.3,3.2,STN2);walls(c,.6,2.3,1.9,1.9,GOLD2,METAL);doors(c,1.9,.6,1.9);roof(c,3,3.8,3.8,1.3,.6,.6,GOLD,{metal:true,big:true});gajur(c,4.3,.7);solidP(rectP(c,3.9,3.9),4,.05);
    const d=F(ri,3);d(WOOD,0,1.6,d.B/2-.1,2.2,3.2,.3,WD);decal(d,0,1.5,d.B/2-.27,1.7,2.8,'door',{ry:PI});G.gate=q}
  yield;// ---- low walls with a small door between the palace blocks
  for(const[x,y,l]of[[-3.3,.6,5.4],[-7.6,-20.4,3.6]]){const q=F([x,y,.7,l,-.25],3);q(BRICK,0,1.65,0,l,3.3,.6,RED2);q(as(box,N.tile),0,3.4,0,l+.2,.2,1.2,TILE);decal(q,0,1.15,.33,1.2,2.2,'door');solidP(rectP(q),3.4,.15)}
  yield;// ---- Degu Taleju, the highest one: 34 metres to the golden tip. The top fell in 2015 and was finished again in 2024
  {const r=S.degu.r,q=F(r);walls(q,0,17.6,r[2],r[3]);for(const v of[4.3,8.6,12.6])q(WOOD,0,v,0,r[2]+.3,.3,r[3]+.3,WD);each(q,(Q,sd)=>{const f=Q.B/2+.04;for(let i=0;i<5;i++){const u=(i-2)*3.05;for(const v of[2.3,6.4,10.6,14.8])if(!(v<3&&i===2&&sd===3))decal(Q,u,v,f,v>14?2.3:2,v>14?2.1:1.9,i===2&&v===10.6?'gwin':'win');if(i%2)glow(Q,u,6.4,f+.06,.9,.9)}if(sd===3){decal(Q,0,1.7,f+.02,1.9,3,'door');decal(Q,0,3.4,f+.25,3,1.5,'torana',{rx:.2})}});
    struts(q,17.5,18.6,20.2,r[2],r[3],2);roof(q,17.6,18.6,20.2,4.2,8.2,8.2,TILE,{big:true});pagoda(q,[[13.6,23.8,2.8,8.4],[9.6,28.7,2.5,5.2]],{base:21,top:1.15,goldTop:true});each(q,Q=>{for(const s of[-1,1])decal(Q,s*2.7,22.7,4.26,1.6,1.5,'win')});ribbon(F(r,3),31,17.2,1,10.4);solidP(rectP(q),30,.18)}
  // the two southern yards stand wall to wall. Their outlines come from the corners on the map
  const A0=S.mulin.r[4],ca=cos(A0),sa=sin(A0),uv=(x,y)=>[x*ca+y*sa,-x*sa+y*ca],RU=(u0,u1,v0,v1)=>{const u=(u0+u1)/2,v=(v0+v1)/2;return[u*ca-v*sa,u*sa+v*ca,u1-u0,v1-v0,A0]};
  const MR=RU(-3.1,28.8,-56.5,-22.1),SR=RU(-3.1,20.5,-74.6,-56.5);
  yield;// ---- Mul Chowk, 1666: the main yard, and the two river goddesses at the door of Taleju
  {const r=MR,ri=S.mulin.r,H=7.8,RW=[1.7,5.4];wingWalls(r,ri,H);ringRoof(r,ri,H,2.7);ringBlock(r,ri,H+2);for(const sd of[1,2])windows(r,sd,1,RW);const q=windows(r,3,1,RW,(u,v)=>v<2&&abs(u)<2.2),f=q.B/2;for(let sd=0;sd<4;sd++)windows(ri,sd,-1,RW,(u,v)=>sd===0?v<2||abs(u)<2.6:v<2&&sd===3&&abs(u)<1.4);
    q(WOOD,0,1.9,f+.15,2.9,3.6,.3,WD);decal(q,0,1.7,f+.32,2.2,3.1,'door');decal(q,0,3.7,f+.5,3.4,1.8,'torana',{rx:.2});for(const s of[-1,1])lion(q,s*2.4,0,f+1.4,1.15);eaves(q,7,f+.5,weak?9:18,1.5);G.mul=q;
    yield;const c=F(ri);c(STONE,0,.2,0,2.6,.4,2.6,STN);walls(c,.4,1.7,1.4,1.4,'#c98f22',METAL);doors(c,1.4,.4,1.4);roof(c,2.2,2.7,2.7,1,.4,.4,GOLD,{metal:true});gajur(c,3.2,.5);solidP(rectP(c,2.6,2.6),3,.05);
    {const d=F(ri,3);d(WOOD,0,1.6,d.B/2-.1,2.2,3.2,.3,WD);decal(d,0,1.5,d.B/2-.27,1.7,2.8,'door',{ry:PI})}
    // the south wall: a golden door, Ganga on her turtle, Jamuna on her water beast
    const s_=F(ri,0),e=s_.B/2-.05,o={ry:PI};s_(METAL,0,1.9,e-.1,3,3.7,.3,GOLD2);decal(s_,0,1.7,e-.27,2.1,3,'door',o);decal(s_,0,4.2,e-.35,4,2.2,'torana',o);for(const s of[-1,1]){s_(STONE,s*3.3,.3,e-.7,1.5,.6,1.3,STN2);if(s<0){s_(GBALL,s*3.3,.8,e-.8,1.2,.45,.95,GOLD2);s_(GBALL,s*3.3,.85,e-1.35,.3,.26,.36,GOLD2)}else{s_(GBALL,s*3.3,.8,e-.8,1.3,.4,.7,GOLD2);s_(GCONE,s*3.3-.8,.9,e-.8,.35,.7,.35,GOLD2,{rz:PI/2})}decal(s_,s*3.3,2.4,e-.45,1.4,2.8,'goddess',o)}
    // the three roofs of Taleju above the south side
    pagoda(F(S.tal.r),[[9.8,11.4,2.6,6.6],[7.3,15.6,2.3,4.8],[5,19.3,2.2,3.1]],{base:7.4,top:.9,goldTop:true});
    // and an eight-sided tower in the corner
    yield;const q0=F(r),[X,P]=q0.at(q0.L/2-5.6,-(q0.B/2-5.6)).map(z=>z/K),O=F([X,P,6,6,A0]),o8=(g,y,h,a,k)=>O(g,0,y,0,a,h,a,k,{ry:PI/8});o8(OBRICK,10.8,8.4,6.6,RED);for(let i=0;i<8;i++){const Q=F([X,P,1,1,A0+i*PI/4]);decal(Q,0,12,3.12,1.6,1.6,'win')}let y=14.6;for(const[a,b,h]of[[10.6,5.2,2.3],[8.2,4,2.1],[5.8,.9,2.2]]){o8(eight(b/a,1,N.tile),y+h/2,h,a,TILE);o8(OWOOD,y-.07,.14,a-.12,WD);for(let i=0;i<8;i++){const t=(i+.5)*PI/4;beam(O,[cos(t)*a*.29,y-1.5,sin(t)*a*.29],[cos(t)*a*.44,y-.1,sin(t)*a*.44],.2,PAINTS[i%7]);O(GTINY,cos(t)*a*.5,y-.02,sin(t)*a*.5,.24,.3,.24,GOLD)}if(b>1)o8(OBRICK,y+h+.8,2.2,b*.98,RED);y+=h+1.7}gajur(O,y-1.7,.9)}
  yield;// ---- Sundari Chowk, 1647: the beautiful yard, with the king's bath in the middle
  {const r=SR,ri=S.sunin.r,H=10.2,RW=[1.7,5.2,8.5],o={ry:PI};wingWalls(r,ri,H);ringRoof(r,ri,H,2.7);ringBlock(r,ri,H+2);for(const sd of[0,1])windows(r,sd,1,RW);const q=windows(r,3,1,RW,(u,v)=>v<2?abs(u+1.2)<1.8:abs(u)<4.2),f=q.B/2;for(let sd=0;sd<4;sd++)windows(ri,sd,-1,RW,(u,v)=>v<2&&sd%2,2.4);
    q(WOOD,-1.2,1.8,f+.15,2.5,3.5,.3,WD);decal(q,-1.2,1.6,f+.32,1.9,2.9,'door');decal(q,-1.2,3.5,f+.45,2.8,1.5,'torana',{rx:.2});q(METAL,0,5.6,f+.25,2.5,2.2,.4,GOLD2);decal(q,0,5.6,f+.48,2.3,2.1,'gwin');for(const s of[-1,1]){q(PLAS,s*2.9,5.6,f+.2,2.2,2.1,.3,'#e6dcc4');decal(q,s*2.9,5.6,f+.37,2,2,'win')}q(WOOD,0,8.4,f+.4,8,2,.8,WD);for(const i of[-1,0,1])decal(q,i*2.65,8.4,f+.83,2.6,1.9,'gallery');eaves(q,9.4,f+.55,weak?7:14,1.4);G.sun=q;
    for(const sd of[1,3]){const d=F(ri,sd);d(WOOD,0,1.6,d.B/2-.1,2,3.2,.3,WD);decal(d,0,1.5,d.B/2-.27,1.5,2.7,'door',o)}yield;
    // Narasimha, Ganesh and Hanuman, all in red powder, guard the wall
    const guard=(x,y,kind)=>{const[u]=loc(F(r,3),x,y),h=F([...q.at(u,f+1.5).map(z=>z/K),1,1,q.a]),red=kind==='hanu',k0=red?'#c93a2e':kind==='gan'?'#8f877a':'#7d766b',g_=red?N.cloth:N.stone,B_=as(ball,g_),c=(g,u,v,ff,a,b,d,k=k0,o)=>h(g,u,1+v,ff,a,b,d,k,o);h(STONE,0,.45,0,1.7,.9,1.5,STN2);h(STONE,0,.95,0,1.9,.14,1.7,STN);c(B_,0,.4,0,1.1,.8,.9);c(B_,0,.95,0,.85,.95,.7);for(const s of[-1,1])c(B_,s*.48,.85,.15,.22,.65,.26);
      if(kind==='gan'){c(B_,0,1.65,.05,.7,.68,.6);c(as(cyl,g_),.05,1.3,.42,.17,.7,.17,k0,{rx:-.35});for(const s of[-1,1])c(B_,s*.46,1.65,0,.42,.6,.1)}else{c(B_,0,1.65,.05,.62,.62,.6,red?'#d9552a':'#8f877a');if(red){c(as(cone,g_),0,2.05,0,.5,.45,.5);h(as(cyl,N.wood),0,3,-.5,.07,4.2,.07,WD);h(as(cone,N.cloth),0,4.9,-.1,2.4,.6,2.4,'#c93a2e')}else for(let i=0;i<11;i++){const t=i/11*TAU;c(B_,cos(t)*.36,1.65+sin(t)*.36,-.05,.26,.26,.24,'#6f675c')}}
      for(let i=0;i<10;i++){const t=i/10*TAU;h(PETAL,cos(t)*.36,2+sin(t)*.3,.44,.15,.14,.14,i%2?'#f08a1d':'#f6c12c')}w.round(...h.at(0,0),.55,2);return h};guard(-18,-57,'gan');G.hanu=guard(-20,-62,'hanu');guard(-17,-52,'nar');
    // Tusha Hiti, the oval stone bath: a rim above the ground and rows of small gods below
    const n=weak?18:30,D_=1.7;for(let i=0;i<n;i++){const t=(i+.5)/n*TAU,[x,y]=TQ.at(cos(t)*OA,sin(t)*OB).map(z=>z/K),tu=-sin(t)*OA,tf=cos(t)*OB,l=TAU/n*hypot(tu,tf)*1.1;let a=atan2(TQ.s*tu-TQ.c*tf,TQ.c*tu+TQ.s*tf);const out=TQ.at(cos(t),sin(t)).map((v,j)=>v-TQ.at(0,0)[j]);if(sin(a)*out[0]-cos(a)*out[1]<0)a+=PI;const Q=F([x,y,l,.2,a]);Q(STONE,0,(.55-D_)/2,.1,l,D_+.55,.24,i%2?STN:'#8f877a');Q(STONE,0,.56,.12,l,.12,.4,STN2);for(const v of[-1.2,-.45,.25])if(!weak||v>-1)decal(Q,0,v,-.035,l*.9,.68,'niche',o)}
    TQ(SCYL,0,-D_-.05,0,3.7,.1,4.7,STN2);water(TQ,new THREE.CircleGeometry(1,28),-D_+.25,0,OA,OB);TQ(GCYL,0,.3,-1.9,.2,.9,.2,GOLD,{rx:PI/2});TQ(GBALL,0,.34,-1.45,.3,.3,.36,GOLD);for(const a of[0,PI/2])decal(TQ,0,-.6,-1.35,.2,1.7,'water',{ry:a});chhatri(TQ,0,.62,-2.5,.7,GREY);w.round(...TQ.at(0,0),2.3*K,.8)}
  yield;// ---- the wing behind the museum, and Bhandarkhal, the king's garden with its pond
  wing('shah',10.5,false,3,{flat:true});
  {const p=S.pond.p,n=p.length,r=S.pond.r,m=F(r);solidP(p,.7,.1);water(m,new THREE.PlaneGeometry(1,1),.16,0,r[2],r[3]);for(let i=0;i<n;i++){const A=p[i],B=p[(i+1)%n],l=hypot(B[0]-A[0],B[1]-A[1]),q=frame([(A[0]+B[0])/2,(A[1]+B[1])/2,l,1,atan2(B[1]-A[1],B[0]-A[0])]);q(STONE,0,.3,0,l+.5,.6,.6,STN);q(STONE,0,.12,.5,l+1.4,.24,.6,STN2);q(STONE,0,.12,-.5,l+1.4,.24,.6,STN2)}
    const q=F(r,3),c=q.B/2-1.5,[x,y]=q.at(0,c).map(z=>z/K),h=F([x,y,3,3,q.a]);h(STONE,0,.4,0,3.6,.8,3.6,STN2);for(const a of[-1,1])for(const b of[-1,1])h(PILLAR,a*1.4,2.05,b*1.4,.2,2.6,.2,WD2);roof(h,3.3,4.4,4.4,1.4,.6,.6,TILE,{big:true});gajur(h,4.7,.45);
    const LEAF=as(cyl,N.leaf);for(let i=0;i<(weak?14:36);i++){const a=rr(-.42,.42)*r[2],b=rr(-.42,.42)*r[3];m(LEAF,a,.2,b,.7,.02,.7,pick(['#4f7d3a','#5f8f45']));if(i%4===0)for(let j=0;j<6;j++)m(PETAL,a+cos(j)*.16,.36,b+sin(j)*.16,.22,.26,.14,'#e79ab8')}}
  for(const[x,y,s]of[[43,-68,1.5],[46,-88,1.6],[14,-92,1.2],[30,-95,1.4],[40,-30,1.7],[52,-14,1.5],[58,-44,1.9],[44,-48,1.3],[62,-66,1.6],[36,-12,1.1],[-54,118,2.2]])tree(w,...m2(x,y),s,0);

  yield;// ==================== people, sellers, everything in between
  const folk=(x,y,ry,o)=>w.person(x*K,y*K,ry,o),on=(q,u,f,y,o)=>{const P=w.person(...q.at(u,f),0,{...o,sit:true,soft:true});P.o.position.y=(y+.02)*K;P.o.rotation.y=q.a+PI;return P};
  // everybody in Patan sits on the temple steps in the evening
  {const c=F(S.char.r,1),d=F(S.char.r,0),h=F(S.hari.r,0),k=F(S.krish.r,0),n=F(S.mandn.r,3),s=F(S.mands.r,3);for(const a of[[c,-3.4,4.9,1,{coat:'#2f62b5'}],[c,3.2,4.9,1,{coat:'#c86bb0',hair:true}],[h,-1.5,4.55,1,{coat:'#3d7a52'}],[k,2,6.4,1,{coat:'#d8d2c4',cup:true}],[n,-1,1.6,.7,{coat:'#5b4a3c',cup:true}],[n,.8,1.6,.7,{coat:'#38434f'}],[s,0,1.5,.7,{coat:'#8f2a4a',hair:true}],[c,4.1,4.9,1,{coat:'#5b4a3c',cup:true}],[h,1.8,4.55,1,{coat:'#e0a030',hair:true}],[k,-3,6.4,1,{coat:'#c93a2e',hair:true}],[d,.4,4.9,1,{coat:'#7a4b9c'}]].slice(0,weak?7:11)){on(...a);yield}}
  for(const a of[[-20,24,.6,{coat:'#2f62b5',pack:true}],[-19,23.2,-2,{coat:'#c93a2e',pack:true,hair:true}],[-20,-29,1.6,{}],[-14.4,-24,-1,{coat:'#8f1f2c',skirt:'#8f1f2c',hair:true}],[-41,-19,2.4,{coat:'#3d7a52'}],[-9.5,8,1.9,{hair:true,coat:'#e8b53a',skirt:'#7a2f3a'}],[4,43,-1.4,{coat:'#e08a1a',legs:'#e08a1a',plain:true}]].slice(0,weak?5:7)){folk(...a);yield}
  // a woman fetches water at Manga Hiti
  {const q=G.hiti,f=q.B/2-3.6,P=w.person(...q.at(-3.4,f),0,{coat:'#c93a2e',skirt:'#7a2f3a',hair:true,soft:true});P.o.position.y=-PIT*K;P.o.rotation.y=q.a+PI;w.round(...q.at(-3.4,f),.22,1);for(const u of[-2.4,.9])for(let i=0;i<2;i++)q(GBALL,u+i*.5,-PIT+.25,f+.2,.44,.5,.44,'#c98f22')}yield;
  const go=(x,a,b,o)=>w.walks({x:x*K,from:a*K,to:b*K,...o});go(-23.2,-56,-38,{start:.2,speed:.7,person:{}});go(-12.5,-10,14,{start:.6,speed:.8,person:{hair:true}});if(!weak){go(-15.5,41,60,{start:.4,speed:.6,person:{}});go(9.5,66,84,{start:.1,speed:.75,person:{hair:true,coat:'#c86bb0'}})}
  yield;// the seller of bronze gods, near the round pond
  {const q=F([-36.5,-19.5,3,2,-.25],1);q(CLOTH,0,.05,0,3.4,.05,2,'#7b2f20');for(let i=0;i<(weak?14:34);i++){const u=rr(-1.5,1.5),f=rr(-.8,.8),s=rr(.7,1.3),k=pick([GOLD,'#c98f22','#8f9a94','#a8742a']);q(GBALL,u,.12*s,f,.34*s,.14*s,.3*s,k);q(GBALL,u,.32*s,f,.2*s,.32*s,.17*s,k);q(GBALL,u,.55*s,f,.14*s,.17*s,.14*s,k);q(GCONE,u,.68*s,f,.1*s,.14*s,.1*s,k)}w.person(...q.at(.4,-1.6),q.a+PI,{coat:'#5b4a3c',sit:'floor',soft:true});G.seller=q}
  yield;// marigolds in front of Krishna Mandir
  {const q=F([-15.6,25.4,1,1,-.25],3);q(WOOD,0,.42,0,1.9,.1,1,'#7a5232');for(let k=0;k<3;k++)for(let i=0;i<(weak?10:22);i++)q(PETAL,(k-1)*.6+cos(i)*.22*(i%5)/4,.52+.07*(i%3),sin(i)*.3*(i%5)/4,.17,.14,.17,['#f08a1d','#f6c12c','#e2384d'][k]);q(CLOTH,0,2.3,-.2,2.4,.05,1.9,'#e8b53a',{rx:.12});for(const s of[-1,1])q(PILLAR,s*1.05,1.2,-.7,.07,2.3,.07,WD);w.round(...q.at(0,0),.6,1);w.person(...q.at(.2,-1.1),q.a+PI,{coat:'#c93a2e',legs:'#c93a2e',hair:true});G.flower=q}
  flock(w,...m2(-17.5,8),weak?26:60,'#8f98a5');const line=(a,b,h1,h2,d,n)=>w.string([a[0]*K,h1*K,a[1]*K],[b[0]*K,h2*K,b[1]*K],d*K,weak?n>>1:n,.3);line([-29,16],[-42,27],8,9,1.4,20);line([-60,-17],[-50,1],9,8,1.6,24);
  city();

  yield;// ==================== walking
  const pit=(x,p)=>{const[u,f]=loc(HQ,x/K,p/K),e=HR[2]/2+u;if(e<0||u>HR[2]/2||abs(f)>HR[3]/2)return;return K*(abs(f)<1.9&&e<4.6?-PIT*min(1,(Math.floor(e/4.6*(weak?7:11))+1)/(weak?7:11)):-PIT)};
  {const L=HR[2]/2,B=HR[3]/2;block(HQ,-L,L,-B-.1,-B+.35,.8,.1);block(HQ,-L,L,B-.35,B+.1,.8,.1);block(HQ,L-3,L+.1,-B,B,.8,.1);block(HQ,-L-.1,-L+.35,-B,-1.85,.8,.1);block(HQ,-L-.1,-L+.35,1.85,B,.8,.1);block(HQ,-L,-L+4.6,-2.05,-1.8,.4,0);block(HQ,-L,-L+4.6,1.8,2.05,.4,0)}
  w.lands=w.lands.map(l=>(x,p)=>pit(x,p)===undefined?l(x,p):undefined);// no ground over the fountain
  w.floor=(x,p)=>pit(x,p)??stepsAt(x,p);w.tall=6.5;w.inside=(x,p)=>x>-64&&x<34&&p>-58&&p<66&&topAt(x,p)<=max(0,w.floor(x,p))+.05;const hit=w.hit;w.hit=(x,y,p)=>{const t=topAt(x,p);return t>0&&y<t||hit(x,y,p)};w.tops=topAt;
  const face=(a,b)=>atan2(b[0]-a[0],b[1]-a[1]),see=(q,u,f,u2=0,f2=0)=>{const a=q.at(u,f),b=q.at(u2,f2);return[...a,face(a,b)]},E=k=>F(S[k].r,1),put=(you,a,b)=>{const y=face(a,b);Object.assign(you,{x:a[0],p:a[1],yaw:y,face:y})};
  const enter=(key,u,f,say)=>you=>{const c=F(S[key].r);put(you,c.at(u,f),c.at(0,0));return say},leave=(q,u=0,say='Back on the square.')=>you=>{put(you,q.at(u,q.B/2+4.2),q.at(u,q.B/2+13));return say};
  w.start=[...m2(-24.5,-57),.27];w.back=m2(-36,-57.5);w.gate=m2(-88,-17.6);w.mid=[...m2(-17,10)];
  const KI=F(S.keshin.r),MI=F(S.mulin.r),SI=F(S.sunin.r),PO=F(S.pond.r,3),HW=F(HR,3),g=G.gate;
  w.go=[['Krishna Mandir',see(E('krish'),5,17)],['The golden gate',see(g,-1.5,g.B/2+10)],['King on the pillar',see(G.king,2.5,8.5)],['Vishwanath and his elephants',see(E('vish'),-3,14)],['Bhimsen, god of traders',see(E('bhim'),-4,14)],['Manga Hiti, the fountain',see(HW,0,HW.B/2+1.5)],['Hari Shankar',see(E('hari'),-3,12)],['The great bell',see(E('bell'),-5,10)],['Chyasin Dega, eight sides',see(E('chya'),4,11)],['Bhai Dega',see(E('bhai'),3,19)],['Inside: the museum yard',see(KI,4,5.4)],['Inside: Mul Chowk',see(MI,2.6,-5.6,0,4)],['Inside: Sundari Chowk',see(SI,-2.9,3,.3,-2)],['The king\'s garden',see(PO,-4,PO.B/2+3.6)]];
  w.things=[
    {at:E('krish').at(0,9.6),r:1.6,h:2,label:'Look up at Krishna Mandir',lines:['All stone, not one brick. Twenty-one golden points on top. Go on, count.','The small people in the stone tell the Mahabharata. One floor up it is the Ramayana.']},
    {at:G.flower.at(0,1.5),r:1.4,h:1.8,label:'Buy marigolds',lines:['For Krishna. She puts an extra one in your hand.','On Krishna\'s birthday the line for this temple goes around the square.']},
    {at:G.garuda.at(0,1.9),r:1.3,h:1.9,label:'Look at Garuda',say:'Half man, half bird, and he never takes his eyes off the temple.'},
    {at:G.king.at(0,2.1),r:1.4,h:2,label:'Look up at the king',lines:['King Yoganarendra Malla. A cobra spreads its hood over him, and on the cobra sits a small bird.','They say: as long as the bird stays there, the king may still come home.']},
    {at:E('vish').at(0,8.9),r:1.6,h:2,label:'Greet the elephants',say:'Two stone elephants with their riders. On the other side waits the bull of Shiva.'},
    {at:E('bhim').at(3,7.4),r:1.5,h:2,label:'Greet Bhimsen',say:'The god of traders. If you want to sell something in Patan, you come here first. Look at the golden windows.'},
    {at:HW.at(0,HW.B/2-9.4),r:2.2,h:1.6,label:'Drink from the stone spout',act(){W.note(700,.3,.04,[1,1.6]);return'Cold! People have been filling their pots here for hundreds of years.'}},
    {at:F(S.mandn.r,3).at(0,4.4),r:1.5,h:1.7,label:'Sit with the old men',lines:['They have an opinion about the government, the price of momo, and you.','One of them saw you walk past three times. He tells you.']},
    {at:E('hari').at(0,8),r:1.5,h:2,label:'Look at Hari Shankar',say:'Half Vishnu, half Shiva, one temple for both. It fell in 2015, and it was built up again.'},
    {at:E('char').at(0,8),r:1.5,h:2,label:'Sit on the steps',lines:['The oldest temple on the square, from 1566. Tea in the hand, nobody is in a hurry.','You wanted five minutes. The tea is long finished.']},
    {at:E('bell').at(0,4.9),r:1.7,h:2,label:'Ring the great bell',act(){w.bell();W.play('bell',1,.42,()=>W.note(98,8,.34,[1,2,2.4,3,4.2]));w.scare?.();return'They say that if you had a complaint for the king, you rang this bell.'}},
    {at:E('chya').at(0,7.2),r:1.5,h:2,label:'Look at Chyasin Dega',say:'Eight sides, all stone, and Krishna lives here too.'},
    {at:G.bhaid.at(0,G.bhaid.B/2+2.6),r:1.6,h:2,label:'Look at Bhai Dega',say:'The earthquake of 1934 took its three roofs, and for a long time a white dome stood here. This is the old look.'},
    {at:G.seller.at(0,1.7),r:1.6,h:1.2,label:'Look at the bronze gods',lines:['Patan is the town of the metal workers. First wax, then clay, then fire. A good one takes months.','He says a price. You laugh. He laughs. Now you can start.']},
    {at:g.at(0,g.B/2+3),r:1.6,h:2,label:'Go in through the golden gate',act:enter('keshin',-5,3.6,'The museum yard. A small golden shrine, and windows on every side.')},
    {at:KI.at(-5.4,0),r:1.3,h:2,label:'Go back out to the square',act:leave(g)},
    {at:G.mul.at(0,G.mul.B/2+2.4),r:1.5,h:2,label:'Go into Mul Chowk',act:enter('mulin',2.4,-5.8,'Mul Chowk, the main yard of the palace.')},
    {at:MI.at(0,5.4),r:1.6,h:2,label:'Greet the river goddesses',say:'Ganga stands on a turtle, Jamuna on a water beast. The two holy rivers guard this door.'},
    {at:MI.at(-5.4,-1),r:1.2,h:2,label:'Go back out to the square',act:leave(G.mul)},
    {at:G.sun.at(-1.2,G.sun.B/2+2.4),r:1.4,h:2,label:'Go into Sundari Chowk',act:enter('sunin',-2.95,2.7,'Sundari Chowk, the beautiful yard. In the middle is the bath of the king.')},
    {at:SI.at(1,3.2),r:1.1,h:1.3,label:'Look into Tusha Hiti',say:'Rows of small stone gods all around, and a golden spout. The king had his bath here.'},
    {at:SI.at(-3,-.6),r:.9,h:2,label:'Go back out to the square',act:leave(G.sun,-1.2)},
    {at:SI.at(3,-.6),r:.9,h:2,label:'Go out to the garden',act(you){put(you,PO.at(-3,PO.B/2+4),PO.at(0,0));return'Bhandarkhal, the garden of the kings. Quiet, after all those bells.'}},
    {at:PO.at(-7,PO.B/2+3.6),r:1.6,h:2,label:'Go back to the square',act:leave(G.sun,-1.2)},
    {at:G.hanu.at(0,1.8),r:1.4,h:2,label:'Greet Hanuman',say:'So much red powder that you only see his shape. He guards the palace wall, together with Ganesh and Narasimha.'},
    {at:()=>w.birdsAt(),r:3.2,h:1,label:'Feed the pigeons',act(){w.fed=true;setTimeout(()=>w.fed=false,16000);W.note(900,.2,.03);return'All of them. At once.'}},
    {at:w.back,r:1.7,h:2,label:'Take the bus',bus:true},{at:w.gate,r:1.8,h:2,label:'Walk out to the road',out:true}];
  yield*decals();if(LIT.length){for(const q of LIT)w.lit.push(q)}
  w.warm=true;return yield*w.finishing()});
