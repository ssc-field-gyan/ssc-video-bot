// Tiger Hill / Yogendra Singh Yadav. Needs data_th.js (B, CAP, TOTAL, HUD) + engine.js + scenes.js + mountains.js
const WH='#e6edf3',WP='#c3ced8';
// white-camo mountain commando: balaclava, helmet, goggles, pack, rifle
const soldier=o=>{const{x=0,y=0,z=0,ry=0,s=1,t=0,pose='idle',foe=false,kit='white'}=o;
 const sd=(o.seed!=null?o.seed:x*1.7+z*.9),vr=k=>Math.sin(sd*12.9+k*78.2);
 const C=foe?{u:'#4c5a6e',u2:'#39465a',skin:'#c68b5e',hel:'#36404f',mask:'#c68b5e',gear:'#262c36'}:kit=='black'?{u:'#24262c',u2:'#17181c',skin:'#8d5a3b',hel:'#15161a',mask:'#101114',gear:'#0d0e11'}:kit=='olive'?{u:'#66713f',u2:'#4f5831',skin:'#9a6644',hel:'#55603a',mask:'#9a6644',gear:'#4a4030'}:{u:'#dde5ec',u2:'#a7b5c3',skin:'#8d5a3b',hel:'#eef3f7',mask:'#17171c',gear:'#4a5563'};
 const bare=foe||kit=='olive';
 const walk=pose=='walk',run=pose=='run'||walk,climb=pose=='climb',crawl=pose=='crawl',hold=pose=='hold',idle=pose=='idle',sal=pose=='salute';
 const tt=t+sd;const ph=tt*(walk?6:run?10.5:climb?3.2:crawl?3.6:1.6);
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
 if(bare){for(const k of[-1,1]){ball(k*.06,.03,.13,.05,.04,.03,'#1a1210');box(k*.065,.08,.13,.08,.02,.02,'#2a1d14')}ball(0,-.03,.145,.05,.06,.05,C.skin);box(0,-.09,.13,.09,.02,.02,'#6a3a2a')}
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
const tracer=(x1,y1,z1,x2,y2,z2,p,len=1.8)=>{const dx=x2-x1,dy=y2-y1,dz=z2-z1,L=Math.hypot(dx,dy,dz)||1;const l=Math.min(len*.55,L*.25);const x=x1+dx*p,y=y1+dy*p,z=z1+dz*p;
 const yaw=Math.atan2(dx,dz),pit=-Math.atan2(dy,Math.hypot(dx,dz));draw(G.box,M(T(x,y,z),RY(yaw),RX(pit),S(.06,.06,l)),'#ffcf6a',{emis:1,noShadow:1});
 draw(G.ball,M(T(x+dx/L*l*.5,y+dy/L*l*.5,z+dz/L*l*.5),S(.11,.11,.11)),'#fff3c0',{emis:1,noShadow:1})};
const flash=(x,y,z,t,s=1)=>{const f=.5+.5*Math.sin(t*38+x*7);if(f>.55){const r=(.18+.22*f)*s;ball(x,y,z,r,r,r,'#fff1b0',{emis:1,noShadow:1});for(const k of[0,1.05,2.1])draw(G.box,M(T(x,y,z),RY(k),S(r*2.6,.05*s,.05*s)),'#ffd27a',{emis:1,noShadow:1})}};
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
