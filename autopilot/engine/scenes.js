const GAP=40;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const back=x=>{x=clamp(x);const c=1.9;return 1+(c+1)*(x-1)**3+c*(x-1)**2};
function pop3(t,t0,fn,x=0,y=0,z=0){if(t<t0)return;const s=back((t-t0)/.45);push(M(T(x,y,z),S(s,s,s)));fn();pop()}
// character
function person(o){const{x=0,y=0,z=0,ry=0,s=1,t=0,pose='idle',shirt='#2e7dd1',pant='#37474f',skin='#d99a6c',hair='#1d1411',khaki=false,sari=false,cap=false,turban=null,mouth=0}=o;
 const K=khaki?'#b59a62':shirt,P=khaki?'#a88d57':pant;const run=pose=='run',walk=pose=='walk';const ph=t*(run?12:6);
 const sw=run?1.0:walk?.5:0;const bob=run?Math.abs(Math.sin(ph))*.12:Math.sin(t*2.4+x)*.015;const sit=pose=='sit';
 push(M(T(x,y+bob*s,z),RY(ry),S(s,s,s)));
 for(const k of[-1,1]){ // legs
  const a=sit?-1.45:Math.sin(ph)*k*sw;push(M(T(k*.17,1.05,0),RX(a)));box(0,-.26,0,.24,.54,.26,P);push(M(T(0,-.52,0),RX(sit?1.45:run?Math.max(0,Math.sin(ph*1+k*1.6))*1.1:0)));box(0,-.22,0,.2,.46,.22,P);box(0,-.47,.07,.23,.13,.4,'#1b1b1b');pop();pop()}
 push(M(T(0,1.0,0),RX(run?.2:0)));
 draw(G.torso,M(T(0,.45,0),S(.66,.88,.36)),K);box(0,.05,0,.58,.1,.34,khaki?'#4a2f1b':'#222222');
 if(khaki){box(0,.05,.18,.12,.09,.03,'#ffd54f');for(const k of[-1,1]){box(k*.27,.87,.02,.2,.06,.24,'#8a7142');for(let i=0;i<2;i++)draw(G.box,M(T(k*(.22+i*.09),.92,.1),RY(.785),S(.055,.045,.055)),'#ffd54f',{emis:.5});
   box(k*.15,.55,.185,.17,.15,.02,'#9f854f')}box(0,.45,.19,.03,.7,.02,'#7d6538')}
 if(sari){draw(G.cone,M(T(0,-.25,0),S(.85,1.5,.7)),shirt);box(.02,.45,.19,.14,.95,.03,'#ffb300')}
 cyl(0,.93,0,.1,.14,skin);
 push(M(T(0,1.28,0),RZ(Math.sin(t*1.7+x)*.04)));ball(0,0,0,.56,.62,.54,skin);ball(0,.13,-.05,.61,.45,.6,hair);if(sari){ball(0,-.02,-.2,.56,.55,.3,hair);ball(0,-.12,-.36,.22,.22,.22,hair)}
 for(const k of[-1,1]){ball(k*.11,.01,.25,.075,.085,.04,'#ffffff');ball(k*.11,.008,.27,.043,.055,.025,'#17100d');box(k*.11,.085,.255,.12,.025,.03,hair);ball(k*.28,-.03,0,.09,.13,.08,skin)}
 ball(0,-.07,.28,.07,.09,.07,skin);ball(0,-.17,.248,.15,.035+mouth*Math.abs(Math.sin(t*11))*.06,.03,'#7a2e2e');
 if(khaki||cap){const cc=khaki?'#a88d57':'#c62828';cyl(0,.29,0,.31,.14,cc);ball(0,.37,0,.66,.14,.66,cc);cyl(0,.235,0,.315,.05,'#8b1e1e');box(0,.22,.3,.34,.035,.2,'#1b1b1b');if(khaki)ball(0,.31,.31,.08,.09,.04,'#ffd54f',{emis:.5})}
 if(turban){ball(0,.26,0,.66,.34,.64,turban);ball(.2,.36,0,.2,.2,.2,turban)}
 pop();
 for(const k of[-1,1]){let az=k*.14,ax=run?-Math.sin(ph)*k*1.0:walk?-Math.sin(ph)*k*.4:Math.sin(t*2+k)*.04,el=run?-1.3:0;
  if(pose=='wave'&&k==1){az=2.45+Math.sin(t*9)*.28;ax=0}
  if(pose=='cheer'){az=k*(2.6+Math.sin(t*8+k+x)*.18);ax=0}
  if(pose=='salute'&&k==1){az=1.55;ax=0}
  if(pose=='hold'){ax=-.85;el=-.8}
  if(pose=='sit'){ax=-.7;el=-.8}
  if(pose=='namaste'){ax=-.5;el=-1.5;az=-k*.18}
  push(M(T(k*.42,.8,0),RZ(az),RX(ax)));box(0,-.2,0,.17,.44,.19,K);
  push(M(T(0,-.4,0),pose=='salute'&&k==1?RZ(2.2):RX(el)));box(0,-.18,0,.14,.4,.15,khaki?K:skin);ball(0,-.42,0,.17,.19,.17,skin);pop();pop()}
 pop();pop()}
// props
function platform(c,top='#6fae4f',w=9,d=9){box(0,-.2,0,w,.4,d,top);box(0,-.75,0,w+.12,.7,d+.12,c);box(0,-1.14,0,w+.3,.12,d+.3,'#d4a53a')}
function tree(x,z,s=1,t=0){push(M(T(x,0,z),S(s,s,s)));cyl(0,.5,0,.14,1,'#6d4c33');push(RZ(Math.sin(t*1.3+x)*.025));ball(0,1.5,0,1.4,1.3,1.4,'#3f8f46');ball(.45,1.15,.2,.9,.9,.9,'#4ea352');ball(-.4,1.2,.1,.8,.8,.8,'#357a3c');pop();pop()}
function hut(x,z,c='#e7b877',ry=0){push(M(T(x,0,z),RY(ry)));box(0,.8,0,2.2,1.6,1.8,c);draw(G.roof,M(T(0,2.15,0),S(2.7,1.1,2.3)),'#a8442f');box(0,.5,.91,.5,1,.04,'#5d3a22');for(const k of[-.65,.65])box(k,.95,.91,.45,.45,.04,'#8ecae6');pop()}
function cloud(x,y,z,t){const dx=Math.sin(t*.3+x)*.3;ball(x+dx,y,z,1.8,.7,.8,'#ffffff',{noShadow:1,emis:.5});ball(x+dx+.7,y+.15,z,1.1,.8,.8,'#ffffff',{noShadow:1,emis:.5})}
function spot(x,z,t){cyl(x,.03,z,.75,.06,'#ffd54f',{emis:.6});cyl(x,.07,z,.6,.06,'#2b2b33')}
function pole(x,z,h,c='#455a64'){cyl(x,h/2,z,.07,h,c)}
function flag(x,z,t){}
