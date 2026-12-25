// © 2026 Subash Hamal. All rights reserved, see LICENSE.txt
// Small games. Each one opens over the scene, takes about a minute, and gives a stamp.
const GAMEBOX=(()=>{
  const el=(tag,props={},...kids)=>{const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e};
  const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,{sin,cos,abs,PI,hypot,max,min,exp}=Math,rr=(a,b)=>a+(b-a)*Math.random();
  const W=()=>window.WORLD,note=(...a)=>W()?.note(...a);
  let live=null,before=null;
  // the frame every game shares: title, how to play, result
  function shell(id,game){
    shut();before=document.activeElement;const g=GAMES.find(x=>x.id===id),body=el('div',{className:'play'}),panel=el('div',{className:'panel'}),x=el('button',{type:'button',className:'close',onclick:shut});x.setAttribute('aria-label','Close the game');x.innerHTML='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    const box=el('div',{id:'game'},body,panel,x);box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label',g.name);box.dataset.g=id;document.body.append(box);document.body.classList.add('gaming');live={box,stop:null};
    const card=(...k)=>{panel.replaceChildren(...k);panel.hidden=false;panel.querySelector('button,a')?.focus({preventScroll:true})};
    const run=()=>{panel.hidden=true;live.stop?.();live.stop=game.start(body,(won,text)=>{const first=won&&win(id);card(...(won?[stamp(g,wonOn(id),260)]:[]),el('h2',{textContent:won?game.yes:game.no}),el('p',{textContent:text}),...(first?[el('p',{className:'new',textContent:'New stamp in your passport.'})]:[]),el('div',{className:'btns'},el('button',{type:'button',className:'go',textContent:'Play again',onclick:run}),el('button',{type:'button',className:'go plain',textContent:'Done',onclick:shut})))})};
    game.scene?.(body);card(el('h2',{textContent:g.title||g.name}),el('p',{textContent:game.how}),el('div',{className:'btns'},el('button',{type:'button',className:'go',textContent:game.go||'Start',onclick:run})));
  }
  function shut(){if(!live)return;live.stop?.();live.box.remove();live=null;document.body.classList.remove('gaming');GAMEBOX.view?.();GAMEBOX.view=null;before?.focus?.({preventScroll:true})}
  addEventListener('keydown',e=>{if(e.key==='Escape'&&live){e.stopImmediatePropagation();shut()}},true);
  // for the bridge, which is played inside the walk
  function result(id,won,text,again){const g=GAMES.find(x=>x.id===id),first=won&&win(id);shut();const box=el('div',{id:'game'},el('div',{className:'panel'},...(won?[stamp(g,wonOn(id),260)]:[]),el('h2',{textContent:won?'You made it across!':'You fell in!'}),el('p',{textContent:text}),...(first?[el('p',{className:'new',textContent:'New stamp in your passport.'})]:[]),el('div',{className:'btns'},el('button',{type:'button',className:'go',textContent:'Go again',onclick(){shut();again()}}),el('button',{type:'button',className:'go plain',textContent:'Keep walking',onclick:shut}))));document.body.append(box);document.body.classList.add('gaming');live={box};box.querySelector('button').focus()}
  function canvasIn(body){const c=el('canvas'),g=c.getContext('2d');body.append(c);const fit=()=>{const r=min(devicePixelRatio||1,2);c.width=innerWidth*r;c.height=innerHeight*r;g.setTransform(r,0,0,r,0,0)};fit();addEventListener('resize',fit);return{c,g,off:()=>removeEventListener('resize',fit)}}
  // time runs in small steps, so a slow phone plays the same game as a fast computer
  function ticker(step,draw){let raf,last=0,dead=false;const f=now=>{if(dead)return;let dt=last?min(.1,(now-last)/1000):.016;last=now;while(dt>0&&!dead){step(min(dt,.02));dt-=.02}if(!dead){draw();raf=requestAnimationFrame(f)}};raf=requestAnimationFrame(f);return()=>{dead=true;cancelAnimationFrame(raf)}}

  // a 3D world behind a game. It takes over the drawing until the game is closed
  function world3(name,body){const w=W();if(!w||typeof PLAY3D==='undefined')return null;const s=PLAY3D[name]();if(w.taken()!==s.show){if(!GAMEBOX.view){const prev=w.taken();document.body.classList.add('viewing');GAMEBOX.view=()=>{document.body.classList.remove('viewing');w.mood(null);w.take(prev||null)}}s.reset();w.take(s.show)}return s}

  // ------------------------------------------------------------------ kite fight
  const KC=[['#d8371f','#fffaf0'],['#f4c430','#2f8a4a'],['#2f62b5','#f4f1ea'],['#e0567a','#f4c430'],['#2f8a4a','#fffaf0'],['#6b3fa0','#f4c430'],['#f08a1d','#2f62b5']];
  function kite(g,k,s){g.save();g.translate(k.x,k.y);g.rotate(k.a);const[a,b]=KC[k.c],h=s,w=s*.93;
    g.beginPath();g.moveTo(0,-h);g.lineTo(w,0);g.lineTo(0,h);g.lineTo(-w,0);g.closePath();g.fillStyle=a;g.shadowColor='#0005';g.shadowBlur=10;g.shadowOffsetY=6;g.fill();g.shadowColor='transparent';g.save();g.clip();g.fillStyle=b;
    if(k.c%3===0){g.beginPath();g.arc(0,-h*.05,s*.36,0,7);g.fill()}else if(k.c%3===1){g.beginPath();g.moveTo(-w,0);g.lineTo(0,h);g.lineTo(w,0);g.closePath();g.fill()}else{g.fillRect(-w,-s*.16,w*2,s*.32);g.fillRect(-s*.16,-h,s*.32,h*2)}g.fillStyle='#0000001c';g.beginPath();g.moveTo(0,-h);g.lineTo(w,0);g.lineTo(0,h);g.fill();g.restore();
    g.strokeStyle='#5b3a22';g.lineWidth=max(1.2,s*.035);g.beginPath();g.moveTo(0,-h);g.lineTo(0,h);g.moveTo(-w,0);g.quadraticCurveTo(0,-h*.95,w,0);g.stroke();
    g.fillStyle=a;g.beginPath();g.moveTo(0,h*.86);g.lineTo(s*.24,h*1.32);g.lineTo(-s*.24,h*1.32);g.closePath();g.fill();g.restore()}
  const cross=(ax,ay,bx,by,cx,cy,dx,dy)=>{const r=bx-ax,s=by-ay,u=dx-cx,v=dy-cy,q=r*v-s*u;if(abs(q)<1e-6)return null;const t=((cx-ax)*v-(cy-ay)*u)/q,k=((cx-ax)*s-(cy-ay)*r)/q;return t>.04&&t<.97&&k>.04&&k<.97?[ax+r*t,ay+s*t]:null};
  const kiteGame={yes:'Chet! You cut them down!',no:'Your string is gone',how:'Move your kite with your finger, the mouse or the arrow keys. Cross another string and move fast to cut it. If you stay slow, yours gets cut. Cut four in a minute.',
    scene(body){const w=W();if(w){const own=!WALKING();const prev=w.taken();const L=w.Y.land,x=L.rx(14)+6,p=12,eye=new THREE.Vector3(x,L.ground(x,p)+7.5,-p),to=new THREE.Vector3(x-1.2,eye.y+3.2,-p-26);
        const spin=dt=>w.frame(()=>{w.Y.S.far.value=1.2;VIEW(w,eye,to)},p);w.take(spin);document.body.classList.add('viewing');GAMEBOX.view=()=>{document.body.classList.remove('viewing');w.take(prev||null)}}else body.classList.add('plainsky')},
    start(body,done){
      body.replaceChildren();const{c,g,off}=canvasIn(body),hud=el('div',{className:'hud'}),shout=el('div',{className:'shout',lang:'ne'});body.append(hud,shout);
      let time=60,cuts=0,over=0,next=.6,aim={x:innerWidth*.5,y:innerHeight*.4},ks=new Set,t=0;const u=()=>min(1.25,max(.72,innerHeight/800)),me={x:aim.x,y:innerHeight*.75,vx:0,vy:0,a:0,c:0,hp:1,hx:.5},foes=[],sparks=[];
      const size=()=>34*u()*(innerWidth<600?.82:1),hand=k=>[k.hx*innerWidth,innerHeight+16];
      const mv=e=>{aim.x=e.clientX;aim.y=e.clientY-(e.pointerType==='mouse'?0:70)};body.onpointerdown=body.onpointermove=mv;
      const kd=e=>{if(/^Arrow/.test(e.key)){ks.add(e.key);e.preventDefault()}},ku=e=>ks.delete(e.key);addEventListener('keydown',kd);addEventListener('keyup',ku);
      const spawn=()=>{const side=foes.length%2?.82:.18;foes.push({x:side*innerWidth,y:innerHeight*.9,vx:0,vy:0,a:0,c:1+(cuts+foes.length)%6,hp:1,hx:clamp(side+rr(-.13,.13),.06,.94),f:rr(0,9),s:rr(.7,1.05)+cuts*.05,rush:rr(2.5,5),tx:0,ty:0})};
      const fly=(k,tx,ty,dt,stiff)=>{k.vx+=((tx-k.x)*stiff-k.vx*6.2)*dt;k.vy+=((ty-k.y)*stiff-k.vy*6.2)*dt;k.x+=k.vx*dt;k.y+=k.vy*dt;k.a+=(clamp(k.vx/900,-.9,.9)+sin(t*2.3+k.c)*.07-k.a)*min(1,dt*8)};
      const cut=(k,mine)=>{k.free=.001;k.spin=rr(-3,3);note(mine?180:660,1.2,.16,mine?[1,1.4]:[1,1.5,2],'triangle');if(!mine){cuts++;shout.textContent='चेट!';shout.style.left=clamp(k.x,90,innerWidth-90)+'px';shout.style.top=clamp(k.y,110,innerHeight-160)+'px';shout.classList.remove('on');void shout.offsetWidth;shout.classList.add('on')}};
      const stop=ticker(dt=>{
        t+=dt;if(!over)time-=dt;const W_=innerWidth,H=innerHeight,sp=u();
        if(ks.size){aim.x=clamp(aim.x+((ks.has('ArrowRight')?1:0)-(ks.has('ArrowLeft')?1:0))*900*sp*dt,20,W_-20);aim.y=clamp(aim.y+((ks.has('ArrowDown')?1:0)-(ks.has('ArrowUp')?1:0))*900*sp*dt,60,H*.8)}
        if(!me.free)fly(me,clamp(aim.x,20,W_-20)+sin(t*1.7)*9,clamp(aim.y,64,H*.8)+sin(t*2.2)*7,dt,46);
        const up=foes.filter(f=>!f.free);next-=dt;if(!over&&up.length<(W_<600?2:3)&&next<0){spawn();next=1.6}
        let rub=false;const[hx,hy]=hand(me);
        for(const f of foes){if(f.free)continue;f.rush-=dt;const[fx,fy]=hand(f);
          if(f.rush<0){if(f.rush<-1.1)f.rush=rr(2.2,4.6);f.tx=mix(hx,me.x,.55)+(f.hx<.5?1:-1)*W_*.2;f.ty=mix(hy,me.y,.72)}else{f.tx=W_*(.5+.40*sin(t*.55*f.s+f.f));f.ty=H*(.34+.18*sin(t*.83*f.s+f.f*2))}
          fly(f,f.tx,f.ty,dt,f.rush<0?18:12);
          const q=!me.free&&cross(hx,hy,me.x,me.y,fx,fy,f.x,f.y);if(q&&!over){rub=true;const mineV=hypot(me.vx,me.vy)/sp,theirs=hypot(f.vx,f.vy)/sp;f.hp-=dt*(.08+.75*min(1,mineV/950));me.hp-=dt*(.05+.36*min(1,theirs/650));if(sparks.length<60)sparks.push({x:q[0],y:q[1],vx:rr(-120,120),vy:rr(-150,40),t:0});if(f.hp<=0)cut(f)}}
        if(!rub&&!me.free)me.hp=min(1,me.hp+dt*.035);if(me.hp<=0&&!me.free)cut(me,true);
        for(const k of[me,...foes])if(k.free){k.free+=dt;k.x+=(70+40*sin(k.free*2))*dt;k.y+=(40+70*k.free)*dt;k.a+=k.spin*dt}
        for(let i=foes.length;i--;)if(foes[i].free&&foes[i].y>H+90)foes.splice(i,1);for(let i=sparks.length;i--;){const s=sparks[i];s.t+=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=400*dt;if(s.t>.4)sparks.splice(i,1)}
        if(!over&&(cuts>=4||time<=0||me.free))over=.001;if(over){over+=dt;if(over>1.7){stop();const won=cuts>=4;done(won,won?`Four kites down with ${Math.ceil(time)} seconds left. The whole roof is shouting.`:me.free?`Somebody else is shouting now. You cut ${cuts}. Cross their string and move faster than they do.`:`Time is up. You cut ${cuts} of 4. Go straight across their strings, fast.`)}}
      },()=>{
        const W_=innerWidth,H=innerHeight;g.clearRect(0,0,W_,H);
        for(const k of[...foes,me]){const[hx,hy]=hand(k),mine=k===me;if(!k.free){g.strokeStyle=mine?(me.hp<.35&&sin(t*22)>0?'#ff4a2e':'#fffaf3'):'#fffaf3b0';g.lineWidth=mine?2.2:1.4;g.beginPath();g.moveTo(hx,hy);g.quadraticCurveTo((hx+k.x)/2+sin(t*2+k.c)*5,(hy+k.y)/2+16,k.x,k.y);g.stroke()}
          else if(k.free<1.4){g.strokeStyle='#fffaf380';g.lineWidth=1.3;g.beginPath();g.moveTo(hx,hy);g.quadraticCurveTo(hx+30,hy-(1.4-k.free)*200,hx+80*k.free,hy-(1.4-k.free)*330);g.stroke()}}
        for(const k of foes)kite(g,k,size()*.9);for(const f of foes)if(!f.free&&f.hp<1){g.fillStyle='#0b142099';g.fillRect(f.x-24,f.y-size()*1.35,48,6);g.fillStyle='#ffd23f';g.fillRect(f.x-24,f.y-size()*1.35,48*max(0,f.hp),6)}
        kite(g,me,size()*1.15);g.fillStyle='#ffe08a';for(const s of sparks){g.globalAlpha=1-s.t/.4;g.fillRect(s.x-2,s.y-2,4,4)}g.globalAlpha=1;
        const h=`Cut ${cuts} of 4   ·   ${Math.max(0,Math.ceil(time))} s   ·   Your string ${Math.max(0,Math.round(me.hp*100))}%`;if(hud.textContent!==h)hud.textContent=h});
      return()=>{stop();off();removeEventListener('keydown',kd);removeEventListener('keyup',ku);body.onpointerdown=body.onpointermove=null}}};

  // ------------------------------------------------------------------ landing at Lukla
  // Distances are in metres. The runway is 527 m long and climbs about 12 in every 100.
  const RX=1900,RL=527,RS=.117,lukla={yes:'Welcome to Lukla!',no:'Not this time',how:'Hold to climb, let go to sink. Follow the dotted line and touch down early on the runway. It is short, it goes uphill, and there is a mountain at the end. Use your finger, the mouse or the space bar.',go:'Take off',
    scene(body){lukla.start(body,()=>{},true)},
    start(body,done,demo){
      body.replaceChildren();const air=world3('lukla',body),{c,g,off}=air?{off(){}}:canvasIn(body),hud=el('div',{className:'hud'});if(!demo)body.append(hud);air?.reset();
      const night=document.documentElement.dataset.night!==undefined,P=night?{s:['#0b1630','#33486b'],far:'#5c7093',mid:'#2c3d56',near:'#1d3036',farS:'#45587a',midS:'#22324c',nearS:'#16262b',hill:'#1b2c26',tree:'#12201b',grass:'#24382c',mist:'#33486b'}:{s:['#3f86c6','#dcebf2'],far:'#dfe9f2',mid:'#8fa7b5',near:'#5f8471',farS:'#a9bfd4',midS:'#738f9f',nearS:'#4b705d',hill:'#3f6b45',tree:'#2c5030',grass:'#5f8f46',mist:'#dcebf2'};
      let hold=false,x=0,y=250,vy=-4,v=72,t=0,ground=false,over=0,how='',won=false,roll=0,shake=0,sinkAt=0,d0=0,trail=[];const show3=()=>air.fly({x,y:max(y,x>RX&&x<RX+RL?rwy(x):-999),roll,ground,shake,t,v,over});if(air){show3();W().mood(demo?{plane:.12,wind:.15}:{plane:.6,wind:.25})}
      const rwy=q=>(q-RX)*RS,ideal=q=>q<RX+70?mix(250,rwy(RX+70)+2,Math.pow(clamp(q/(RX+70)),1.06)):0;
      const dn=e=>{hold=true;e.preventDefault()},upp=()=>hold=false,kd=e=>{if(e.code==='Space'||e.code==='ArrowUp'){hold=true;e.preventDefault()}},ku=e=>{if(e.code==='Space'||e.code==='ArrowUp')hold=false};
      if(!demo){body.onpointerdown=dn;body.onpointerup=body.onpointercancel=upp;addEventListener('keydown',kd);addEventListener('keyup',ku)}
      const end=(w,msg)=>{if(over)return;won=w;how=msg;over=.001;note(w?660:120,1.4,.2,w?[1,1.25,1.5]:[1,1.3],'triangle')};
      const stop=ticker(dt=>{
        t+=dt;if(demo){x=520+sin(t*.2)*30;y=ideal(x)+sin(t)*6;vy=0;return}
        if(over){over+=dt;if(won||ground){v=max(0,v-60*dt)}else if(!ground){vy-=40*dt;v=max(0,v-50*dt);if(!/early|low/.test(how))y=max(y,rwy(x)+4)}if(won)x+=v*dt;if(over>1.6){stop();done(won,how)}return}
        x+=v*dt;const wind=(sin(t*1.1)*.6+sin(t*2.7+1)*.5+sin(t*.43+2)*.6)*mix(3,8.5,clamp(x/RX));
        if(!ground){const want=hold?13:-19;vy+=((want+wind)-vy)*min(1,dt*1.55);y+=vy*dt;y=min(y,330);
          if(x>=RX&&x<=RX+RL){if(y<=rwy(x)+.5){d0=x-RX;sinkAt=v*RS-vy;if(d0<1&&y<rwy(x)-5)return end(false,'Too low. The runway starts at the edge of a cliff, so you need a little more height.');if(sinkAt>27)return end(false,'That was a crash, not a landing. Hold just before you touch down to soften it.');ground=true;shake=clamp((sinkAt-12)/14);note(95,.5,.25,[1,1.6],'triangle')}}
          else if(x<RX&&x>RX-140&&y<-6-(RX-x)*.9)return end(false,'Too low. The runway starts at the edge of a cliff, so you need a little more height.');else if(x>RX+RL){return end(false,'Too high. You ran out of runway before you touched it, and planes cannot go around at Lukla.')}else if(y<-190)return end(false,'Too low. The river is a long way below the runway.')}
        else{y=rwy(x);v-=(18.5+9*RS)*dt;shake*=exp(-dt*2);if(v<=2){v=0;const left=Math.round(RL-(x-RX));end(true,`${sinkAt<17?'Smooth as butter tea.':'A bit bumpy, but everybody is clapping.'} You stopped with ${left} m of runway left.`)}else if(x>RX+RL-12)return end(false,'You touched down too late and ran into the snow bank at the end. Aim for the start of the runway.')}
        roll+=((ground?-RS:clamp(-vy/70,-.3,.32))-roll)*min(1,dt*4);if((trail.length?trail.at(-1).x:0)<x-26){trail.push({x,y});if(trail.length>40)trail.shift()}
      },()=>{if(air){show3();if(over&&won&&!air.cheer){air.cheer=true;W().play('chime',.4,1.4)}if(over||ground)W().mood({plane:.6*clamp(v/72)+.05,wind:.2});said();return}
        const W_=innerWidth,H=innerHeight,k=clamp(W_/760,.72,1.9),px=W_*(W_<600?.26:.3),cy=y*.72+(ground?4:14),sy=q=>H*.52-(q-cy)*k+(shake?sin(t*70)*shake*5:0),sx=q=>px+(q-x)*k;
        const s=g.createLinearGradient(0,0,0,H*.8);s.addColorStop(0,P.s[0]);s.addColorStop(1,P.s[1]);g.fillStyle=s;g.fillRect(0,0,W_,H);
        // peaks with a lit side, a shaded side and rough edges
        const ridge=(col,shade,par,base,amp,step)=>{const o=x*k*par,Y=base+cy*k*par*.6;for(let i=Math.floor(o/step)-2;i*step-o<W_+step*2;i++){const r=abs(sin(i*12.9898)*43758.5453)%1,h=amp*(.55+r*.95),w=step*(1.05+r*.5),X=i*step-o+r*step*.4,j=q=>sin(i*7+q*31)*.05;
          g.fillStyle=col;g.beginPath();g.moveTo(X-w,Y+amp*.5);for(const q of[.25,.5,.75])g.lineTo(X-w*(1-q)+j(q)*w,Y+amp*.5-(h+amp*.5)*(q+j(q+3)));g.lineTo(X,Y-h);for(const q of[.75,.5,.25])g.lineTo(X+w*(1-q)+j(q+1)*w,Y+amp*.5-(h+amp*.5)*(q+j(q+5)));g.lineTo(X+w,Y+amp*.5);g.fill();
          g.fillStyle=shade;g.beginPath();g.moveTo(X,Y-h);for(const q of[.75,.5,.25])g.lineTo(X+w*(1-q)+j(q+1)*w,Y+amp*.5-(h+amp*.5)*(q+j(q+5)));g.lineTo(X+w,Y+amp*.5);g.lineTo(X+w*.1,Y+amp*.5);g.lineTo(X-w*.12,Y-h*.1);g.lineTo(X+w*.08,Y-h*.45);g.closePath();g.fill()}g.fillStyle=col;g.fillRect(0,Y+amp*.45,W_,H)};
        const fog=(Y,h)=>{const q=g.createLinearGradient(0,Y,0,Y+h);q.addColorStop(0,P.mist+'00');q.addColorStop(1,P.mist+'aa');g.fillStyle=q;g.fillRect(0,Y,W_,h)};ridge(P.far,P.farS,.05,H*.48,H*.22,W_<600?95:170);fog(H*.4,H*.25);ridge(P.mid,P.midS,.12,H*.66,H*.13,W_<600?80:130);fog(H*.56,H*.24);ridge(P.near,P.nearS,.3,H*.86,H*.1,100);fog(H*.76,H*.24);
        // the hill that carries the airport
        const a=sx(RX),b=sx(RX+RL);g.fillStyle=P.hill;g.beginPath();g.moveTo(a-8*k,sy(-1));g.lineTo(a-30*k,sy(-70));g.lineTo(a-95*k,sy(-150));g.lineTo(a-130*k,sy(-330));g.lineTo(a-420*k,sy(-2400));g.lineTo(b+900*k,sy(-2400));g.lineTo(b+900*k,sy(560));g.lineTo(b+420*k,sy(470));g.lineTo(b+240*k,sy(300));g.lineTo(b+90*k,sy(130));g.lineTo(b+16*k,sy(rwy(RX+RL)+2));g.closePath();g.fill();
        g.fillStyle=P.tree;for(let i=0;i<70;i++){const r=abs(sin(i*78.2)*4375.5)%1,q=RX-90+i*11,on=q<RX?-150+(q-RX+95)*1.5-14:rwy(min(q,RX+RL))-26-r*110,X=sx(q),Y=sy(on),s=(9+r*9)*k;if(X<-20||X>W_+20||q>RX+RL)continue;g.beginPath();g.moveTo(X,Y-s*1.7);g.lineTo(X+s*.55,Y);g.lineTo(X-s*.55,Y);g.fill()}
        g.fillStyle=P.grass;g.beginPath();g.moveTo(a-8*k,sy(-1));g.lineTo(b+16*k,sy(rwy(RX+RL)+1));g.lineTo(b+16*k,sy(rwy(RX+RL)-16));g.lineTo(a-14*k,sy(-20));g.fill();
        g.strokeStyle='#3c4046';g.lineWidth=5.5*k;g.beginPath();g.moveTo(a,sy(-2));g.lineTo(b,sy(rwy(RX+RL)-2));g.stroke();g.strokeStyle='#fffaf0';g.lineWidth=1.6*k;for(let q=8;q<RL-10;q+=q<60?9:32){g.beginPath();g.moveTo(sx(RX+q),sy(rwy(RX+q)-.8));g.lineTo(sx(RX+q+(q<60?5:16)),sy(rwy(RX+q+(q<60?5:16))-.8));g.stroke()}
        g.fillStyle='#8d8377';g.fillRect(b-2*k,sy(rwy(RX+RL)+9),9*k,11*k);g.fillStyle='#fff';g.fillRect(b-8*k,sy(rwy(RX+RL)+4),7*k,5*k);
        for(let i=0;i<9;i++){const q=RX+RL+18+i*24,h=rwy(RX+RL)+8+i*25+(i%3)*5,X=sx(q),Y=sy(h);g.fillStyle='#efe6d6';g.fillRect(X,Y,17*k,10*k);g.fillStyle=['#3d6f8e','#486b4d','#8a4b34'][i%3];g.beginPath();g.moveTo(X-2*k,Y);g.lineTo(X+8.5*k,Y-7*k);g.lineTo(X+19*k,Y);g.fill();if(night){g.fillStyle='#ffd27a';g.fillRect(X+3*k,Y+3*k,3*k,4*k);g.fillRect(X+10*k,Y+3*k,3*k,4*k)}}
        g.fillStyle='#fffaf0';for(let q=60;q<RX+70;q+=46){const X=sx(q);if(X>-5&&X<W_+5&&q>x-60){g.globalAlpha=.85;g.beginPath();g.arc(X,sy(ideal(q)),2.6*max(1,k*.8),0,7);g.fill()}}g.globalAlpha=1;
        g.fillStyle='#ffffff'+(night?'22':'70');for(let i=0;i<7;i++){const X=((i*410-x*k*.8)%(W_+500)+W_+500)%(W_+500)-250,Y=H*(.16+.1*(i%4))+cy*k*.25;g.beginPath();for(const[o,q,r]of[[0,4,30],[30,-10,38],[70,-2,34],[104,6,22],[48,10,60]]){g.moveTo(X+o+r,Y+q);g.ellipse(X+o,Y+q,r,r*.5,0,0,7)}g.fill()}
        plane(g,sx(x),sy(y+3.2),k*(W_<600?1.35:1.15),-(-roll)*1,t,ground&&v<4);
        said()});
      function said(){if(!demo){const q=over?hud.textContent:ground?'Braking':x<RX?`${Math.round(RX-x)} m to the runway   ·   ${y-ideal(x)>28?'Too high, let go':y-ideal(x)<-24?'Too low, hold':'Good line'}`:'Touch down now';if(hud.textContent!==q)hud.textContent=q}}
      return()=>{stop();off();removeEventListener('keydown',kd);removeEventListener('keyup',ku);body.onpointerdown=body.onpointerup=body.onpointercancel=null}}};
  function plane(g,x,y,s,a,t,parked){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);g.lineJoin='round';
    g.fillStyle='#2b2f36';for(const w of[-3,17]){g.beginPath();g.arc(w,9,2.6,0,7);g.fill()}g.strokeStyle='#8a9099';g.lineWidth=1.4;g.beginPath();g.moveTo(-3,9);g.lineTo(-2,3);g.moveTo(17,9);g.lineTo(16,3);g.stroke();
    g.fillStyle='#fffdf8';g.beginPath();g.moveTo(-31,-4);g.lineTo(-10,-6);g.lineTo(14,-6);g.quadraticCurveTo(23,-4,27,1);g.quadraticCurveTo(26,5,16,5);g.lineTo(-8,5);g.closePath();g.fill();g.fillStyle='#c93a2e';g.beginPath();g.moveTo(-31,-4);g.lineTo(-36,-17);g.lineTo(-28,-17);g.lineTo(-19,-5);g.fill();g.fillRect(-26,0,50,1.7);g.fillStyle='#fffdf8';g.fillRect(-37,-6,13,2);
    g.fillStyle='#2f4a66';for(let i=0;i<6;i++)g.fillRect(-12+i*4.6,-3.4,2.6,2.6);g.beginPath();g.moveTo(16,-5);g.lineTo(20,-4);g.lineTo(23,-1.4);g.lineTo(16,-1.4);g.fill();
    g.fillStyle='#e4e6e8';g.beginPath();g.ellipse(2,-8,12,1.9,0,0,7);g.fill();g.fillStyle='#c93a2e';g.beginPath();g.ellipse(9,-6.5,7,2.3,0,0,7);g.fill();g.strokeStyle='#2b2f36aa';g.lineWidth=1.1;const p=parked?6:6*abs(sin(t*40));g.beginPath();g.moveTo(16.4,-6.5-p);g.lineTo(16.4,-6.5+p);g.stroke();g.restore()}

  // ------------------------------------------------------------------ pack your bag
  const SHORT={'Water bottle and purifying tablets':'Water, tablets','Sunscreen and sunglasses':'Sun cream, shades','Small first aid kit':'First aid','Offline map on your phone':'Offline map','Second pair of jeans':'More jeans','Cash in small notes':'Small cash','Warm down jacket':'Down jacket','Snacks for two days':'Snacks'};
  const KIT=[['Rain jacket',.5,'rain'],['Warm down jacket',.6,'cold'],['Water bottle and purifying tablets',1,'water'],['Headlamp',.1,'dark'],['Small first aid kit',.4,'blister'],['Cash in small notes',.1,'cash'],['Snacks for two days',.9,'hungry'],['Sunscreen and sunglasses',.3,'sun'],['Power bank',.4,'power'],['Dry socks',.2,'blister'],['Offline map on your phone',0,'lost'],['Speaker',1.2,''],['Second pair of jeans',.9,''],['Laptop',1.8,''],['Hair dryer',.8,''],['Three books',1.4,''],['Umbrella',.5,'rain'],['Playing cards',.1,'fun']];
  const DAY=[['rain','It pours at noon, out of a blue sky.','You put on your layer and keep walking.','You are wet to the bone until the evening.'],['cold','The night drops below zero.','You sleep like a yak.','You wear everything you own and still shiver.'],['cash','The tea house has no card machine.','You pay for your dal bhat and ask for more.','You wash dishes for your dinner.'],['dark','You start before sunrise to see the view.','Your headlamp finds every step.','You walk into a very surprised goat.'],['water','The tap water looks fine. It is not.','You clean it first and feel great.','You get to know the toilet very well.'],['blister','Your heel starts to burn on day two.','Two minutes of care and you are off again.','Every step down hurts.'],['sun','The sun on the snow is brutal.','You barely notice.','You turn the colour of a rhododendron.'],['hungry','The next tea house is closed.','You share your biscuits and make a friend.','Your stomach is louder than the river.'],['lost','The path splits and there is no sign.','The map says left. Left is right.','You add two hours and one extra hill.'],['power','Your phone dies right before the best view.','You plug it in and take the photo.','You will have to describe it to people.']];
  const MAX=4,bag={yes:'You came home smiling',no:'What a trip',how:'Two days of walking, one bag, four kilos. Choose what comes with you, then see how the hike goes. You carry every bad choice yourself.',go:'Open the bag',
    scene(body){world3('bag',body)&&body.classList.add('clear')},
    start(body,done){body.replaceChildren();const s3=world3('bag',body);s3?.reset();body.classList.toggle('clear',!!s3);delete body.dataset.day;let raf,walkT;W()?.mood({birds:.5,wind:.08,river:.15});
      const got=new Set,sum=()=>[...got].reduce((a,i)=>a+KIT[i][1],0),kg=el('b'),bar=el('i'),msg=el('p',{className:'lead'}),go=el('button',{type:'button',className:'go',textContent:'Start walking'});msg.setAttribute('role','status');
      const items=KIT.map((k,i)=>[k,i]).sort((a,b)=>(a[1]*7)%18-(b[1]*7)%18).map(([[n,w],i])=>{const b=el('button',{type:'button',onclick(){const on=!got.has(i);on?got.add(i):got.delete(i);b.setAttribute('aria-pressed',on);s3?.put(i,on);note(on?300:240,.18,.07,[1,1.6],'triangle');show()}},el('span',{textContent:s3&&innerWidth<700&&SHORT[n]||n}),el('em',{textContent:w?w.toFixed(1)+' kg':'0 kg'}));b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',n+', '+w+' kg');b.i=i;return b});
      const show=()=>{const s=sum();s3?.weigh(s);kg.textContent=s.toFixed(1)+' of '+MAX+' kg';bar.style.width=min(100,s/MAX*100)+'%';bar.classList.toggle('full',s>MAX+.001);msg.textContent=s>MAX+.001?'Too heavy. Take something out.':'';go.disabled=s>MAX+.001||!got.size};
      go.onclick=()=>{cancelAnimationFrame(raf);const has=new Set([...got].map(i=>KIT[i][2])),days=[...DAY].sort(()=>Math.random()-.5).slice(0,5);let good=0;const rows=days.map(([k,what,yes,no])=>{const ok=has.has(k);good+=ok;const li=el('li',{className:ok?'ok':'bad'},el('b',{textContent:what}),el('span',{textContent:ok?yes:no}));li.k=k;li.ok=ok;return li}),list=el('ol',{className:'story'},...rows);
        const s4=world3('trek',body);s4?.reset();const extra=[...got].filter(i=>!KIT[i][2]).map(i=>KIT[i][0].toLowerCase());body.replaceChildren(el('div',{className:'bagbox'+(s4?' over3':'')},el('h2',{textContent:'How it went'}),list,extra.length?el('p',{className:'lead',textContent:'You also carried '+extra.join(' and ')+' up a mountain, for nothing.'}):'',el('div',{},el('button',{type:'button',className:'go',textContent:'See your result',onclick(){clearTimeout(walkT);done(good>=4,good>=4?`Ready for ${good} out of 5 surprises. That is a good bag.`:`Ready for ${good} out of 5 surprises. Get 4 to earn the stamp.`)}}))));body.querySelector('.go').focus({preventScroll:true});body.scrollTop=0;
        // the trip plays out behind the list, one surprise after the other
        if(s4){let n=0;const next=()=>{if(n>=rows.length)return;const r=rows[n++];r.classList.add('on');body.dataset.day=r.k;s4.day(r.k,r.ok);W().mood({birds:/rain|cold|dark/.test(r.k)?0:.5,night:r.k==='dark'?.4:0,wind:r.k==='cold'?.8:.12,river:r.k==='rain'?.75:.12});note(r.ok?660:170,.6,.09,r.ok?[1,1.5]:[1,1.3],'triangle');walkT=setTimeout(next,3000)};rows.forEach(r=>r.classList.add('wait'));walkT=setTimeout(next,700)}};
      const top=el('div',{className:'meter'},el('div',{},bar),kg);
      if(s3){const lay=el('div',{className:'kit3'},...items);body.append(el('div',{className:'top3'},el('h2',{textContent:'What goes in?'}),top,el('div',{className:'row'},go,msg)),lay);
        const put=()=>{raf=requestAnimationFrame(put);const cw=s3.cell();if(!cw)return;for(const b of items){const[x,y]=s3.spot(b.i);b.style.width=Math.max(84,cw-6)+'px';b.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-34px)`}};put()}
      else body.append(el('div',{className:'bagbox'},el('h2',{textContent:'What goes in?'}),top,el('div',{className:'kit'},...items),el('div',{className:'row'},go,msg)));
      show();return()=>{cancelAnimationFrame(raf);clearTimeout(walkT)}}};

  const all={kite:kiteGame,lukla,bag};
  const WALKING=()=>typeof WALK!=='undefined'&&WALK.on;
  function VIEW(w,eye,to){WALK.lens(w.Y.cam.aspect<.8?60:46);WALK.look(eye,to)}
  return{open:id=>shell(id,all[id]),shut,result,get live(){return live}};
})();
const RESULT=GAMEBOX.result;
