// Realistic low-poly mountain massifs: ridged-noise heightfield, rock + snow meshes (flat shaded).
function hash2(i,j,s){let h=Math.imul(i,374761393)+Math.imul(j,668265263)+Math.imul(s,2147483647);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296}
function vnoise(x,y,s){const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
 const a=hash2(i,j,s),b=hash2(i+1,j,s),c=hash2(i,j+1,s),d=hash2(i+1,j+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
function fbm(x,y,s){let a=.5,f=1,t=0;for(let o=0;o<5;o++){t+=a*vnoise(x*f,y*f,s+o*17);f*=2.03;a*=.5}return t}
function ridged(x,y,s){let a=.5,f=1,t=0;for(let o=0;o<5;o++){const n=1-Math.abs(2*vnoise(x*f,y*f,s+o*31)-1);t+=a*n*n;f*=2.1;a*=.5}return t}
function terrain(seed){
 const N=34,H=(i,j)=>{const x=i/N-.5,z=j/N-.5;const r=Math.hypot(x,z)*2;const env=Math.pow(Math.max(0,1-r),1.15);
  const w=fbm(x*3+seed,z*3-seed,seed)*.35;const q=ridged(x*3.2+w+seed*1.7,z*3.2+w,seed+5);
  return Math.min(1,env*(.35+1.15*q)+env*env*.35)};
 const P=[];for(let j=0;j<=N;j++){P.push([]);for(let i=0;i<=N;i++)P[j].push([i/N-.5,H(i,j),j/N-.5])}
 const rock=[],snow=[];
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=P[j][i],b=P[j][i+1],c=P[j+1][i+1],d=P[j+1][i];
  for(const t of(((i+j)&1)?[[a,b,c],[a,c,d]]:[[a,b,d],[b,c,d]])){
   const my=(t[0][1]+t[1][1]+t[2][1])/3;const n1=cross(V(t[1],t[0]),V(t[2],t[0]));const flat=Math.abs(norm(n1)[1]);
   const line=.36+.12*(vnoise(t[0][0]*9,t[0][2]*9,seed)-.5)*2+(1-flat)*.25;
   // winding so normals face up
   const tri=norm(n1)[1]<0?[t[0],t[2],t[1]]:t;(my>line?snow:rock).push(tri)}}
 return{rock:mesh(rock),snow:mesh(snow)}}
const MT=[];
function initMtn(){for(let s=0;s<4;s++)MT.push(terrain(3+s*11))}
function mtn(x,z,h,r,seed=0,ry=0){const k=MT[seed%MT.length];const m=M(T(x,-.05,z),RY(ry),S(r*2.5,h,r*2.5));
 draw(k.rock,m,['#6b7788','#5f6b7c','#737f90','#677386'][seed%4]);draw(k.snow,m,'#f3f7fb')}
