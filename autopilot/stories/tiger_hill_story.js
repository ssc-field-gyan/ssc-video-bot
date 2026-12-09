// Tiger Hill / Yogendra Singh Yadav. Needs data_th.js (B, CAP, TOTAL, HUD) + engine.js + scenes.js + mountains.js
const WH='#e6edf3',WP='#c3ced8';
// white-camo mountain commando: balaclava, helmet, goggles, pack, rifle
const soldier=o=>{const{x=0,y=0,z=0,ry=0,s=1,t=0,pose='idle',foe=false}=o;
 const sd=(o.seed!=null?o.seed:x*1.7+z*.9),vr=k=>Math.sin(sd*12.9+k*78.2);
 const C=foe?{u:'#5b5a40',u2:'#45442e',skin:'#c68b5e',hel:'#4b5439',mask:'#c68b5e',gear:'#2f3125'}:{u:'#dde5ec',u2:'#a7b5c3',skin:'#8d5a3b',hel:'#eef3f7',mask:'#17171c',gear:'#4a5563'};
 const run=pose=='run',climb=pose=='climb',crawl=pose=='crawl',hold=pose=='hold',idle=pose=='idle',sal=pose=='salute';
 const tt=t+sd;const ph=tt*(run?10.5:climb?3.2:crawl?3.6:1.6);
 const br=Math.sin(tt*1.9),sw=Math.sin(tt*.7+vr(1)*3);
 const bob=run?Math.abs(Math.sin(ph))*.09:climb?Math.sin(ph*2)*.03:0;
 push(M(T(x,y+bob,z),RY(ry+(idle||hold?sw*.05:0)),S(s,s,s)));
 for(const k of[-1,1]){let a=k*.03,b=.06,sp=k*.05;
  if(run){a=Math.sin(ph)*k*.85-.15;b=Math.max(0,-Math.sin(ph)*k)*1.3+.25}
  else if(climb){const q=.5+.5*Math.sin(ph+k*1.57);a=-q*1.05;b=q*1.45+.1}
  else if(crawl){a=Math.sin(ph+k*1.57)*.18;b=.05}
  else if(hold){a=k>0?.12:-.28;b=k>0?.1:.32;sp=k*.1}
  else {a=k*.03+(k==1?sw*.04:0)-.04;b=.08+(k==1?Math.max(0,sw)*.08:0)}
  push(M(T(k*.16,1.2,0),RZ(sp),RX(a)));cyl(0,-.29,0,.118,.58,C.u);ball(0,-.58,0,.2,.2,.2,C.u);box(k*.1,-.22,.02,.06,.16,.18,C.u2);
  push(M(T(0,-.58,0),RX(b)));cyl(0,-.28,0,.094,.56,C.u);ball(0,.0,.08,.17,.15,.14,C.u2);push(M(T(0,-.58,0),RX(-b*.5)));box(0,-.04,.08,.2,.15,.37,'#18181b');pop();pop();pop()}
 const lean=run?.28:climb?-.12:hold?.12:.02+br*.01;
 push(M(T(0,1.2,0),RX(lean),RY(run?Math.sin(ph)*.12:hold?-.18:sw*.04),RZ(idle?sw*.03:0)));
 ball(0,.02,0,.48,.3,.3,C.u);draw(G.torso,M(T(0,.45,0),S(.62+br*.008,.78,.34+br*.012)),C.u);
 box(0,.52,.08,.58,.48,.3,C.gear);for(const px of[-.19,0,.19])box(px,.4,.25,.14,.17,.08,C.u2);box(0,.74,.1,.5,.12,.3,C.gear);box(-.2,.62,.24,.08,.22,.06,C.u2);
 box(0,.46,-.27,.5,.7,.24,C.gear);box(0,.9,-.28,.5,.15,.2,C.u2);box(.22,.3,-.15,.1,.25,.2,C.u2);
 cyl(0,.92,0,.075,.14,C.mask);
 const hy=hold?-.25:run?.15:climb?.45:sw*.15,hx=hold?.15:run?-.1:climb?.35:.05+br*.02;
 push(M(T(0,1.12,0),RY(hy),RX(hx)));ball(0,0,0,.27,.3,.29,C.mask);
 if(foe){for(const k of[-1,1]){ball(k*.06,.03,.13,.05,.04,.03,'#1a1210');box(k*.065,.08,.13,.08,.02,.02,'#2a1d14')}ball(0,-.03,.145,.05,.06,.05,C.skin);box(0,-.09,.13,.09,.02,.02,'#6a3a2a')}
 else{box(0,.03,.14,.2,.06,.04,C.skin);box(0,.04,.16,.27,.07,.04,'#27384a',{emis:.15})}
 ball(0,.1,-.01,.35,.24,.36,C.hel);box(0,.19,.17,.08,.08,.08,'#222');box(0,.02,-.17,.24,.06,.04,C.u2);pop();
 for(const k of[-1,1]){let ua=[sw*.06*k-.05,k*.1],fa=-.25-br*.03;
  if(hold){ua=k>0?[-.55,-.38]:[-1.15,.55];fa=k>0?-1.55:-.75}
  else if(run){ua=[-Math.sin(ph)*k*.85,k*.12];fa=-1.25}
  else if(climb){ua=[-2.7+Math.sin(ph+k*3.1)*.45,k*.12];fa=-.25-.25*Math.max(0,Math.sin(ph+k*3.1))}
  else if(crawl){ua=[-2.6+Math.sin(ph+k*3.1)*.35,k*.15];fa=-.35}
  else if(sal&&k==1){ua=[-.45,1.2];fa=0}
  push(M(T(k*.37,.78,0),RZ(ua[1]),RX(ua[0])));ball(0,0,0,.21,.21,.21,C.u);cyl(0,-.21,0,.088,.42,C.u);
  push(M(T(0,-.42,0),sal&&k==1?M(RZ(2.35),RX(-.3)):RX(fa)));ball(0,0,0,.15,.15,.15,C.u);cyl(0,-.2,0,.072,.4,C.u);ball(0,-.43,0,.14,.16,.13,'#202024');pop();pop()}
 if(hold){push(M(T(.04,.66,.38),RY(-.1)));box(0,0,0,.09,.13,1.0,'#111116');box(0,-.17,-.06,.07,.24,.1,'#111116');box(0,-.04,-.62,.08,.18,.3,'#1d1d22');box(0,.02,.65,.05,.05,.32,'#111116');pop()}
 pop();pop()};
const para=o=>soldier({...o,pose:o.pose=='cheer'?'climb':o.pose});
const foe=o=>soldier({...o,foe:true});
const smoke=(x,y,z,t,n=7,s=1)=>{for(let i=0;i<n;i++){const p=((t*.35+i/n)%1);ball(x+Math.sin(i*5+t)*.5*s+p*2,y+p*9*s,z+Math.cos(i*3)*.4,(1.4+p*3)*s,(1.2+p*2.4)*s,(1.4+p*3)*s,'#3a3a44',{noShadow:1,alpha:.55*(1-p)})}};
const snowG=(x=0,z=0,w=90,d=90,c='#dfe9f3')=>box(x,-.2,z,w,.4,d,c);
const starsT=t=>{for(let i=0;i<40;i++)ball(-30+((i*37)%60),16+(i*13)%22,-45,.25,.25,.25,'#ffffff',{noShadow:1,emis:1,alpha:.5+.4*Math.sin(t*2+i)})};
const moonT=(x,y,z)=>ball(x,y,z,8,8,8,'#f4f1d8',{noShadow:1,emis:1});
const sunT=(x,y,z,c='#ffd27a')=>ball(x,y,z,9,9,9,c,{noShadow:1,emis:1});
const ridge=(seed=0)=>{mtn(-22,-40,26,12,1+seed,.3);mtn(22,-44,30,13,2+seed,1.1);mtn(0,-52,34,16,3+seed,.6)};
const tracer=(x1,y1,z1,x2,y2,z2,p,len=1.8)=>{const x=x1+(x2-x1)*p,y=y1+(y2-y1)*p;const ang=Math.atan2(y2-y1,x2-x1);draw(G.box,M(T(x,y,z1+(z2-z1)*p),RZ(ang),S(len,.09,.09)),'#ffb347',{emis:1,noShadow:1})};
const flash=(x,y,z,t,s=1)=>{const f=.5+.5*Math.sin(t*38+x);if(f>.35)ball(x,y,z,.55*s*f+.2,.55*s*f+.2,.55*s*f+.2,'#ffe28a',{emis:1,noShadow:1})};
const bunker=(x,y,z,w=5,h=2.6,d=3.2,ry=0)=>{push(M(T(x,y,z),RY(ry)));box(0,h/2,0,w,h,d,'#868b94');box(0,h+.12,0,w+.2,.28,d+.2,'#f3f7fb');box(0,h*.62,d/2+.03,w*.62,.34,.08,'#0a0a10');pop()};
// stepped Tiger Hill peak, flat summit at y=28
const tiger=(t,flare)=>{const k=G.fr;
 draw(k,M(T(0,6,0),S(26,12,26)),'#59657a');draw(k,M(T(0,17,0),S(15.6,10,15.6)),'#75849a');draw(k,M(T(0,25,0),S(9.4,6,9.4)),'#eef4fa');
 cone(-6,9,3,4.5,15,'#4d596c');cone(6.5,8,2,4,13,'#4d596c');cone(3,16,5,2.4,9,'#66758a');cone(-3.5,15,4,2.2,8,'#66758a');
 ball(0,28.2,0,5.6,.6,5.6,'#ffffff');
 bunker(-1.7,28.1,1,2.6,1.4,1.8);bunker(1.9,28.1,.4,2.4,1.3,1.7);bunker(0,28.1,-1.6,2.4,1.3,1.6);
 flash(-1.7,29.0,2.0,t,1.2);flash(1.9,28.9,1.3,t+.4,1.1);
 if(flare>0){const p=flare%3/3;ball(-.5,29+p*8,.8,.7,.7,.7,'#ff9a3c',{emis:1,noShadow:1});ball(-.5,29+p*8-.8,.8,.35,1.2,.35,'#ff6a00',{emis:1,noShadow:1,alpha:.7})}};
const cliff=(w=36,h=48,z=-4)=>{box(0,h/2,z,w,h,3,'#9fbad2');for(let i=0;i<9;i++)box(-w/2+2+i*(w-4)/8,h*.5+Math.sin(i*2.3)*h*.2,z+1.6,2.6+i%3,h*.55,.6,i%2?'#b7cde0':'#7f9db8');
 for(let i=0;i<14;i++){const x=-w/2+1.5+i*(w-3)/13;draw(G.cone,M(T(x,4+(i%4)*3,z+1.9),RX(Math.PI),S(.55,2+(i%3),.55)),'#e6f2fb')}
 box(-8,6,z+1.7,5,.5,.8,'#f3f7fb');box(7,12,z+1.7,6,.5,.8,'#f3f7fb');box(-4,20,z+1.7,5,.5,.8,'#f3f7fb');box(9,26,z+1.7,6,.5,.8,'#f3f7fb')};
const rope=(x,z,y0,y1)=>cyl(x,(y0+y1)/2,z,.05,y1-y0,'#c8a46a');
const tricolor=(w,h)=>makeTex('flag3',384,256,(x,Wd,Hd)=>{x.fillStyle='#ff9933';x.fillRect(0,0,Wd,Hd/3);x.fillStyle='#ffffff';x.fillRect(0,Hd/3,Wd,Hd/3);x.fillStyle='#138808';x.fillRect(0,2*Hd/3,Wd,Hd/3);
 x.strokeStyle='#000080';x.lineWidth=4;x.beginPath();x.arc(Wd/2,Hd/2,Hd*.14,0,6.2832);x.stroke();for(let i=0;i<24;i++){const a=i/24*6.2832;x.beginPath();x.moveTo(Wd/2,Hd/2);x.lineTo(Wd/2+Math.cos(a)*Hd*.14,Hd/2+Math.sin(a)*Hd*.14);x.stroke()}});
const flagAt=(x,y,z,t,w=3.6,h=2.4)=>{cyl(x,y-3,z,.09,6.4,'#cfd6dc');ball(x,y+.3,z,.3,.3,.3,'#d4af37');
 push(M(T(x+w/2,y-h/2-.15,z+.02),RY(Math.sin(t*4)*.18)));draw(G.quad,M(S(w,h,1)),'#ffffff',{tex:tricolor(),emis:.9,noShadow:1});pop()};
const pvcTex=(back)=>makeTex('pvc'+back,512,512,(x,Wd,Hd)=>{x.clearRect(0,0,Wd,Hd);const c=256;
 const g=x.createRadialGradient(c-60,c-60,40,c,c,256);g.addColorStop(0,'#e9c27a');g.addColorStop(.6,'#c48a3c');g.addColorStop(1,'#8f5f22');
 x.fillStyle=g;x.beginPath();x.arc(c,c,250,0,6.2832);x.fill();x.strokeStyle='#6e4515';x.lineWidth=8;x.beginPath();x.arc(c,c,238,0,6.2832);x.stroke();
 x.strokeStyle='#f0cf8a';x.lineWidth=3;x.beginPath();x.arc(c,c,226,0,6.2832);x.stroke();
 x.textAlign='center';x.textBaseline='middle';x.fillStyle='#5a3a12';
 if(!back){ // four Indra vajras + emblem disc
  for(let i=0;i<4;i++){x.save();x.translate(c,c);x.rotate(i*Math.PI/2);x.translate(0,-150);x.fillStyle='#5a3a12';x.strokeStyle='#5a3a12';x.lineWidth=10;
   x.beginPath();x.moveTo(0,-62);x.lineTo(0,62);x.stroke();
   for(const sx of[-1,1]){x.beginPath();x.moveTo(0,-56);x.bezierCurveTo(sx*40,-56,sx*46,-30,sx*30,-18);x.stroke();x.beginPath();x.moveTo(0,56);x.bezierCurveTo(sx*40,56,sx*46,30,sx*30,18);x.stroke()}
   x.beginPath();x.arc(0,0,13,0,6.2832);x.fill();x.restore()}
  x.fillStyle='#d9ab5a';x.beginPath();x.arc(c,c,84,0,6.2832);x.fill();x.strokeStyle='#5a3a12';x.lineWidth=5;x.beginPath();x.arc(c,c,84,0,6.2832);x.stroke();
  x.fillStyle='#5a3a12';x.font='700 62px Pop';x.fillText('सत्यमेव',c,c-26);x.fillText('जयते',c,c+36);x.font='700 36px Pop';
  x.beginPath();x.rect(c-48,c-74,96,10);x.fill();
 }else{
  x.font='700 76px Pop';x.fillText('परमवीर',c,c-60);x.fillText('चक्र',c,c+22);x.font='700 38px Pop';x.fillText('PARAM VIR CHAKRA',c,c+92);
  for(const sx of[-1,1]){x.beginPath();x.ellipse(c+sx*176,c,22,34,0,0,6.2832);x.fill()}}
});
const medal=(t)=>{push(M(T(0,6,0),RY(Math.sin(t*1.1)*1.1)));
 box(0,4.3,-.1,1.6,2.4,.18,'#6a2c70');box(0,5.55,-.1,1.8,.5,.18,'#d4af37');
 draw(G.cyl,M(RX(1.5708),S(5.6,.5,5.6)),'#8f5f22',{emis:.1});
 draw(G.quad,M(T(0,0,.27),S(5.6,5.6,1)),'#ffffff',{tex:pvcTex(0),emis:.55,noShadow:1});
 draw(G.quad,M(T(0,0,-.27),RY(Math.PI),S(5.6,5.6,1)),'#ffffff',{tex:pvcTex(1),emis:.55,noShadow:1});pop()};
const GRD=(c)=>snowG(0,0,70,70,c);
const SC=[
// 1 hook: lone climber silhouette on moonlit ridge, push-in then reveal text
{bg:['#04060d','#24304c'],camf(u,t){const s=ease(u);return{e:[10-s*4,3.4+s*.3,19-s*5],c:[0,2.4,0]}},
 fn(u,t,d){snowG(0,0,90,90,'#7f93ad');starsT(t);moonT(-12,26,-46);ridge(0);
  para({x:0,z:0,ry:2.9,s:1.5,t,pose:'hold'});
  for(let i=0;i<30;i++){const p=((t*.4+i*.137)%1);ball(-14+((i*5.3)%28)+Math.sin(t+i)*.8,10-p*10,-6+(i%9)*1.6,.14,.14,.14,'#ffffff',{noShadow:1,emis:1,alpha:.8})}}},
// 2 Tiger Hill in the night, flare lights bunkers
{bg:['#04060d','#2a3652'],camf(u,t){const s=ease(u);return{e:[Math.sin(s*.7-.3)*10,7+s*13,54-s*4],c:[0,10+s*17,0]}},
 fn(u,t,d){snowG(0,0,90,90,'#cfdbe8');starsT(t);moonT(14,32,-46);tiger(t,u>2.4?1:0);mtn(-24,-38,22,12,1,.5);mtn(24,-34,20,11,2,1.2);
  for(let i=0;i<4;i++)para({x:-3+i*2,z:17,ry:Math.PI,s:1.2,t:t+i,pose:'hold'})}},
// 3 platoon at the foot of the cliff, dolly then tilt up
{bg:['#05080f','#2b3a55'],camf(u,t){const s=ease(u);return{e:[-16+s*16,4+s*8,34],c:[-3+s*3,5+s*12,-4]}},
 fn(u,t,d){snowG(0,0,90,70,'#8aa0ba');starsT(t);cliff(46,48);
  for(let i=0;i<8;i++)para({x:-7+i*2,z:3-(i%2)*.5,ry:Math.PI,s:1.3,t:t+i*.3,pose:i%2?'idle':'hold'});
  if(u>4.4){const p=back((u-4.4)/.45);push(M(T(0,22,-1.5),S(p,p,p)));sign(0,0,0,8,2.6,['~1000 फ़ीट'],'#14141c','#ffd54f',{border:'#ffd54f'});pop()}}},
// 4 Yogendra volunteers, climbs the cliff
{bg:['#05080f','#34445f'],camf(u,t){const y=2+u*11;return{e:[11,y+3,34],c:[0,y+3,-2]}},
 fn(u,t,d){snowG(0,0,90,70,'#8aa0ba');starsT(t);cliff(46,48);
  const y=2+(u/4.24)*11;rope(1.4,-2.3,0,y+3);
  push(M(T(0,y,-1.3),RX(-.12)));para({x:0,y:0,z:0,ry:Math.PI,s:1.35,t:t*1.4,pose:'cheer'});pop();
  for(let i=0;i<5;i++)para({x:-8+i*2.3,z:3,ry:Math.PI,s:1.2,t:t+i,pose:'idle'});
  if(u>.1){const p=back((u-.1)/.45);push(M(T(-4.5,y+5,-1.5),S(p,p,p)));sign(0,0,0,6.4,2.0,['19 साल'],'#b71c1c','#ffffff');pop()}}},
// 5 bunker opens fire, comrades fall, he keeps climbing
{bg:['#04060d','#2a3148'],camf(u,t){const y=13+u*8;const sh=Math.sin(t*37)*.25;return{e:[11+sh,y+4+sh,34],c:[2,y+5,-2]}},
 fn(u,t,d){snowG(0,0,90,70,'#8aa0ba');starsT(t);cliff(46,70);
  const y=13+(u/7.41)*8;bunker(7,y+13,-1.8,4,2.4,2.4);flash(7,y+14,-.3,t,1.4);flash(6,y+14.2,-.3,t+.3,1.1);
  for(let i=0;i<7;i++){const p=((t*2.2+i*.31)%1);tracer(6.4,y+14,-.3,.8+(i%3)*.6,y+1.4,-1.3,p,2.2)}
  push(M(T(0,y,-1.3),RX(-.12)));para({x:0,y:0,z:0,ry:Math.PI,s:1.35,t:t*1.4,pose:'cheer'});pop();
  for(const[dx,dy,t0]of[[-2.8,-4,3.1],[2.4,-6,4.7]]){const f=clamp((u-t0)/1.4);push(M(T(dx,y+dy-f*f*18,-1.3),RZ(f*2.4)));para({ry:Math.PI,s:1.2,t:t*1.4+dx,pose:'cheer'});pop()}
  for(let i=0;i<14;i++)if(u>0){const p=((t*.6+i*.19)%1);ball(-10+(i*3.1)%20,y+12-p*14,-1,.12,.12,.12,'#ff9a3c',{noShadow:1,emis:1,alpha:.7})}}},
// 6 crawl to first bunker, grenade, four enemies down
{bg:['#05070f','#2c3550'],camf(u,t){const s=ease(u/5.5);return{e:[8-s*3,3.4,15-s*3],c:[0,1.6,-6]}},
 fn(u,t,d){snowG(0,-4,60,70,'#8aa0ba');starsT(t);ridge(1);bunker(0,0,-10,7,3.2,3.4);
  const mv=clamp(u/3.0);const hz=6-mv*7.5;
  const boom=u>3.3;const bt=Math.max(0,u-3.3);
  push(M(T(0,.42,hz),RY(Math.PI),RX(1.5708)));para({ry:0,s:1.15,t:t*1.3,pose:'crawl'});pop();
  if(u>3.0&&u<3.3){const q=(u-3.0)/.3;ball(.3,.9+Math.sin(q*3.1)*1.2,(hz-2.6)+(-7.6-(hz-2.6))*q,.3,.3,.3,'#2e3b2e')}
  for(let i=0;i<4;i++){if(!boom)foe({x:-3+i*2,z:-7.4+(i%2)*.4,ry:[.25,-.1,.15,-.3][i],s:1.15,t,pose:i==1?'idle':'hold',seed:i*3.3});else{const f=clamp(bt/.6);push(M(T(-3+i*2,.25*f,-7.4-f*.5),RZ((i%2?1:-1)*1.5*f)));foe({s:1.15,t:0,pose:'idle'});pop()}}
  if(boom&&bt<1.0){const e=bt/1.0,sc=1.5+e*3.5;ball(0,1.4,-7.6,sc,sc*.9,sc,'#ff7a1a',{emis:1,noShadow:1,alpha:.8*(1-e)});ball(0,1.4,-7.6,sc*.55,sc*.5,sc*.55,'#ffe28a',{emis:1,noShadow:1,alpha:1-e*e});for(let k=0;k<10;k++){const a=k*.63;ball(Math.cos(a)*e*5,1.4+Math.sin(a*1.7)*e*3+e*2,-7.6+Math.sin(a)*e*2,.3,.3,.3,'#ffb347',{emis:1,noShadow:1,alpha:1-e})}}
  if(boom)smoke(0,.5,-7.8,t,6,1.1);flash(-1.4,1.8,-8.3,t,1.3)}},
// 7 charge second bunker with seven soldiers, he alone survives
{bg:['#05070f','#2a3148'],camf(u,t){const s=ease(u);const sh=u<.33?Math.sin(t*33)*.2:0;return{e:[9-s*4+sh,4.4+sh,17-s*4],c:[0,1.8,-9]}},
 fn(u,t,d){snowG(0,-6,60,70,'#8aa0ba');starsT(t);ridge(2);bunker(-3,0,-16,5.2,2.8,3.2);bunker(4,0,-17,5,2.8,3.2);
  const run=clamp(u/1.9);const live=u<1.9;
  for(let i=0;i<8;i++){const hero=i==0,x=-4.5+i*1.3;const zz=6-run*15+((i%3)*.4);
   if(hero){para({x:0,z:6-run*15,ry:Math.PI,s:1.3,t:t*1.2,pose:u<1.9?'run':'hold'});continue}
   const tf=1.0+i*.14;const f=clamp((u-tf)/.5);
   push(M(T(x,.15*f,zz),RZ((i%2?1:-1)*f*1.5)));para({ry:Math.PI,s:1.2,t:t*1.2+i,pose:f>0?'idle':'run',seed:i*2.1});pop()}
  if(live){flash(-3,1.6,-14.3,t,1.5);flash(-4.2,1.6,-14.3,t+.2,1.2);flash(4,1.6,-15.3,t+.4,1.5);flash(3,1.6,-15.3,t+.1,1.2);
   for(let i=0;i<6;i++){const p=((t*2.4+i*.29)%1);tracer(-3,1.6,-14.4,-3+(i-3)*.6,1.2,5,p,1.6)}}
  else{smoke(-3,2,-16,t,5,1);smoke(4,2,-17,t,5,1)}}},
// 8 dawn summit, tricolour rises, wounded hero stands
{bg:['#2a2f5a','#f2b48a'],camf(u,t){const s=ease(u*5.82/4.26/5.82*1);const a=.3-s*.6;return{e:[Math.sin(a)*24,6+s*2,Math.cos(a)*24],c:[0,5.5,0]}},
 fn(u,t,d){snowG(0,0,80,80,'#f3f7fb');sunT(8,5,-44,'#ffd0a0');ridge(3);
  para({x:-3,z:2.5,ry:.45,s:1.5,t,pose:'salute'});
  const q=ease((u-1.0)/2.4);flagAt(1.6,4.2+q*6,0,t,4.2,2.8);
  for(let i=0;i<6;i++){const p=((t*.2+i*.17)%1);ball(-12+(i*5)%24,9-p*6,3-(i%4)*2,.12,.12,.12,'#ffffff',{noShadow:1,emis:1,alpha:.7})}}},
// 9 Param Vir Chakra
{bg:['#10142a','#b7835a'],camf(u,t){const s=ease(u);return{e:[0,6.5,26-s*6],c:[0,6,0]}},
 fn(u,t,d){snowG(0,0,70,60,'#e5edf5');ridge(0);medal(t);
  }},
// 10 CTA on the summit
{bg:['#2b3660','#f2b48a'],camf(u,t){const s=ease(u);return{e:[-4+s*8,6.5,28-s*2],c:[0,7,0]}},
 fn(u,t,d){snowG(0,0,80,80,'#f3f7fb');sunT(6,6,-46,'#ffd0a0');ridge(2);
  for(let i=0;i<5;i++)para({x:-5+i*2.5,z:3+(i%2),ry:0,s:1.35,t:t+i,pose:u<4+i*.25?'hold':'salute',seed:i*1.9});
  flagAt(-2.1,14,-2,t,4.2,2.8);
  if(u>1.7){const p=back((u-1.7)/.45);push(M(T(-2.8,8.6,0),S(p,p,p)));sign(0,0,0,4.9,1.5,['मनोज पांडेय'],'#1565c0','#ffffff');pop()}
  if(u>2.1){const p=back((u-2.1)/.45);push(M(T(2.8,8.6,0),S(p,p,p)));sign(0,0,0,4.9,1.5,['विक्रम बत्रा'],'#b71c1c','#ffffff');pop()}}}
];
SC.forEach((s,i)=>{s.a=B[i];s.b=B[i+1]});
const GR=[];for(const[a,b,s]of CAP){const w=s.split(' '),len=w.map(x=>x.length+2),tot=len.reduce((p,q)=>p+q);let acc=0;const tm=w.map((x,i)=>{const v=a+(b-a)*acc/tot;acc+=len[i];return[x,v]});for(let i=0;i<tm.length;i+=4)GR.push(tm.slice(i,i+4))}
const out=document.createElement('canvas');out.width=W;out.height=H;const x2=out.getContext('2d');
function frame(t){
 OVL=0;
 let i=SC.findIndex(s=>t<s.b);if(i<0)i=SC.length-1;
 const camOf=k=>{const s=SC[k],u=clamp((t-s.a)/(s.b-s.a)),off=k*GAP;const r=s.camf(u,t);return{e:[r.e[0]+off,r.e[1],r.e[2]],c:[r.c[0]+off,r.c[1],r.c[2]]}};
 const D=.3;let c=camOf(i),mix=null,bgk=[i,i,0];
 for(let k=0;k<SC.length-1;k++){const e=SC[k].b;if(Math.abs(t-e)<D){const m=ease((t-e+D)/(2*D)),A=camOf(k),Bc=camOf(k+1);const L=(p,q)=>p.map((v,j)=>v+(q[j]-v)*m);c={e:L(A.e,Bc.e),c:L(A.c,Bc.c)};mix=k;bgk=[k,k+1,m]}}
 const vis=mix===null?[i]:[mix,mix+1];
 for(const k of vis){push(T(k*GAP,0,0));SC[k].fn(Math.max(0,t-SC[k].a),t,SC[k].b-SC[k].a);pop()}
 const center=c.c[0];render(c.e,c.c,center);
 const col=j=>{const A=hex(SC[bgk[0]].bg[j]),Bq=hex(SC[bgk[1]].bg[j]);return`rgb(${A.map((v,n)=>255*(v+(Bq[n]-v)*bgk[2])|0)})`};
 const g=x2.createLinearGradient(0,0,0,H);g.addColorStop(0,col(0));g.addColorStop(.75,col(1));g.addColorStop(1,'#0a0a10');x2.fillStyle=g;x2.fillRect(0,0,W,H);
 x2.drawImage(glc,0,0);
 x2.textAlign='center';x2.textBaseline='middle';
 x2.fillStyle='#b71c1c';x2.beginPath();x2.roundRect(290,92,500,86,18);x2.fill();x2.fillStyle='#fff';x2.font='700 46px Pop';x2.fillText('Gyan Field',540,138);
 x2.font='500 28px Pop';x2.fillStyle='rgba(255,255,255,.9)';x2.shadowColor='#000';x2.shadowBlur=6;x2.fillText('सच्ची घटना • टाइगर हिल, कारगिल 1999',540,212);x2.shadowBlur=0;
 for(const[a,b,tx,bg,fg,bd,y]of HUD){if(t<a||t>b)continue;const p=back((t-a)/.4),fade=clamp((b-t)/.25);x2.save();x2.globalAlpha=fade;x2.translate(540,y);x2.scale(p,p);
  x2.font='700 52px Pop';const w=Math.min(1000,x2.measureText(tx).width+70);x2.fillStyle=bg;x2.strokeStyle=bd;x2.lineWidth=7;x2.beginPath();x2.roundRect(-w/2,-44,w,88,20);x2.fill();x2.stroke();x2.fillStyle=fg;x2.fillText(tx,0,4);x2.restore()}
 let gi=-1;GR.forEach((g,k)=>{if(t>=g[0][1]-.04)gi=k});
 if(gi>=0){const g=GR[gi],shown=g.filter(w=>t>=w[1]-.04);x2.font='700 44px Pop';x2.lineJoin='round';const sp=12;
  const lines=[[]];let wid=0;for(const w of shown){const l=x2.measureText(w[0]).width;if(wid+l>900&&lines.at(-1).length){lines.push([]);wid=0}lines.at(-1).push([w,l]);wid+=l+sp}
  lines.forEach((ln,li)=>{let x=540-(ln.reduce((p,q)=>p+q[1]+sp,-sp))/2;const y=1650+li*62;x2.textAlign='left';for(const[w,l]of ln){x2.strokeStyle='#000';x2.lineWidth=9;x2.strokeText(w[0],x,y);x2.fillStyle=w===shown.at(-1)?'#ffd600':'#fff';x2.fillText(w[0],x,y);x+=l+sp}})}
 x2.fillStyle='#ffd600';x2.fillRect(0,H-10,W*t/TOTAL,10);
}
