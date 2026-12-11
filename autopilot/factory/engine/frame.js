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
 // cinematic finish: vignette, light grade and film grain so the low-poly frame looks less flat
 x2.save();x2.globalCompositeOperation='soft-light';const gg=x2.createLinearGradient(0,0,0,H);gg.addColorStop(0,'rgba(255,170,90,.16)');gg.addColorStop(.55,'rgba(128,128,128,0)');gg.addColorStop(1,'rgba(40,70,140,.18)');x2.fillStyle=gg;x2.fillRect(0,0,W,H);x2.restore();
 const vg=x2.createRadialGradient(W/2,H*.45,H*.22,W/2,H*.45,H*.78);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');x2.fillStyle=vg;x2.fillRect(0,0,W,H);
 if(!window.GRAIN){GRAIN=document.createElement('canvas');GRAIN.width=GRAIN.height=256;const gx=GRAIN.getContext('2d'),im=gx.createImageData(256,256);for(let i=0;i<im.data.length;i+=4){const v=Math.random()*255|0;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=12}gx.putImageData(im,0,0)}
 x2.save();x2.globalCompositeOperation='overlay';x2.fillStyle=x2.createPattern(GRAIN,'repeat');const go=(t*30*97)%256;x2.translate(-go,-(go*1.7)%256);x2.fillRect(0,0,W+256,H+256);x2.restore();
 x2.textAlign='center';x2.textBaseline='middle';
 x2.fillStyle='#b71c1c';x2.beginPath();x2.roundRect(340,96,400,70,16);x2.fill();x2.fillStyle='#fff';x2.font='700 38px Pop';x2.fillText('Gyan Field',540,133);
 x2.font='500 24px Pop';x2.fillStyle='rgba(255,255,255,.9)';x2.shadowColor='#000';x2.shadowBlur=6;x2.fillText(''+SUBTITLE+'',540,212);x2.shadowBlur=0;
 // numbered-point badge (QA 2026-12-11): 2D, same place for every template, shown for the whole scene
 {const sc=SC[i];if(sc&&sc.num&&!(mix!==null&&Math.abs(t-sc.a)<.3)){const p=back(clamp((t-sc.a)/.35)),fade=clamp((sc.b-t)/.2);x2.save();x2.globalAlpha=fade;x2.translate(120,330);x2.scale(p,p);x2.fillStyle='#b71c1c';x2.strokeStyle='#fff';x2.lineWidth=5;x2.beginPath();x2.roundRect(-52,-52,104,104,20);x2.fill();x2.stroke();x2.fillStyle='#fff';x2.font='800 64px Pop';x2.fillText(''+sc.num,0,6);x2.restore()}}
 for(const[a,b,tx,bg,fg,bd,y]of HUD){if(t<a||t>b)continue;const p=back((t-a)/.4),fade=clamp((b-t)/.25);x2.save();x2.globalAlpha=fade;x2.translate(540,y);x2.scale(p,p);
  x2.font='700 38px Pop';const w=Math.min(1000,x2.measureText(tx).width+56);x2.fillStyle=bg;x2.strokeStyle=bd;x2.lineWidth=5;x2.beginPath();x2.roundRect(-w/2,-32,w,64,16);x2.fill();x2.stroke();x2.fillStyle=fg;x2.fillText(tx,0,4);x2.restore()}
 let gi=-1;GR.forEach((g,k)=>{if(t>=g[0][1]-.04)gi=k});
 if(gi>=0){const g=GR[gi],shown=g.filter(w=>t>=w[1]-.04);x2.font='700 36px Pop';x2.lineJoin='round';const sp=12;
  const lines=[[]];let wid=0;for(const w of shown){const l=x2.measureText(w[0]).width;if(wid+l>900&&lines.at(-1).length){lines.push([]);wid=0}lines.at(-1).push([w,l]);wid+=l+sp}
  lines.forEach((ln,li)=>{let x=540-(ln.reduce((p,q)=>p+q[1]+sp,-sp))/2;const y=1650+li*50;x2.textAlign='left';for(const[w,l]of ln){x2.strokeStyle='#000';x2.lineWidth=7;x2.strokeText(w[0],x,y);x2.fillStyle=w===shown.at(-1)?'#ffd600':'#fff';x2.fillText(w[0],x,y);x+=l+sp}})}
 x2.fillStyle='#ffd600';x2.fillRect(0,H-10,W*t/TOTAL,10);
}
