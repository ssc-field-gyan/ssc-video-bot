// small WebGL2 low-poly engine
const W=1080,H=1920;
const glc=document.createElement('canvas');glc.width=W;glc.height=H;
const gl=glc.getContext('webgl2',{antialias:true,preserveDrawingBuffer:true,alpha:true,premultipliedAlpha:true});
const V=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const norm=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)};
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function mul(a,b){const r=new Float32Array(16);for(let c=0;c<4;c++)for(let w=0;w<4;w++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+w]*b[c*4+k];r[c*4+w]=s}return r}
const I=()=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
const T=(x,y,z)=>{const m=I();m[12]=x;m[13]=y;m[14]=z;return m};
const S=(x,y,z)=>{const m=I();m[0]=x;m[5]=y;m[10]=z;return m};
const RX=a=>{const m=I(),c=Math.cos(a),s=Math.sin(a);m[5]=c;m[6]=s;m[9]=-s;m[10]=c;return m};
const RY=a=>{const m=I(),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[2]=-s;m[8]=s;m[10]=c;return m};
const RZ=a=>{const m=I(),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[1]=s;m[4]=-s;m[5]=c;return m};
const M=(...a)=>a.reduce(mul);
function persp(fov,asp,n,f){const t=1/Math.tan(fov/2),m=new Float32Array(16);m[0]=t/asp;m[5]=t;m[10]=(f+n)/(n-f);m[11]=-1;m[14]=2*f*n/(n-f);return m}
function ortho(r,n,f){const m=I();m[0]=1/r;m[5]=1/r;m[10]=-2/(f-n);m[14]=-(f+n)/(f-n);return m}
function look(e,c){const z=norm(V(e,c)),x=norm(cross([0,1,0],z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1])}
// geometry
function mesh(tris){const d=[];for(const [a,b,c,uv] of tris){const n=norm(cross(V(b,a),V(c,a)));[a,b,c].forEach((p,i)=>d.push(...p,...n,...(uv?uv[i]:[0,0])))}
 const vao=gl.createVertexArray();gl.bindVertexArray(vao);const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);
 [[0,3,0],[1,3,12],[2,2,24]].forEach(([i,s,o])=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,s,gl.FLOAT,false,32,o)});return{vao,n:d.length/8}}
const quadT=(a,b,c,d)=>[[a,b,c,[[0,1],[1,1],[1,0]]],[a,c,d,[[0,1],[1,0],[0,0]]]];
function frustum(n,rb,rt,rot=0){const t=[];for(let i=0;i<n;i++){const a=i/n*6.283185+rot,b=(i+1)/n*6.283185+rot;
 const p=(r,y,q)=>[Math.sin(q)*r,y,Math.cos(q)*r];const A=p(rb,-.5,a),B=p(rb,-.5,b),C=p(rt,.5,b),D=p(rt,.5,a);
 t.push([A,B,C],[A,C,D],[[0,.5,0],D,C],[[0,-.5,0],B,A])}return t}
function sphere(n,m){const t=[],p=(i,j)=>{const a=i/n*6.283185,b=j/m*3.14159265-1.5708;return[Math.sin(a)*Math.cos(b)*.5,Math.sin(b)*.5,Math.cos(a)*Math.cos(b)*.5]};
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){const A=p(i,j),B=p(i+1,j),C=p(i+1,j+1),D=p(i,j+1);if(j>0)t.push([A,B,C]);if(j<m-1)t.push([A,C,D])}return t}
let G={};
function initGeo(){const s=Math.SQRT1_2;
 G.box=mesh(frustum(4,s,s,Math.PI/4));G.cyl=mesh(frustum(18,.5,.5));G.cone=mesh(frustum(18,.5,0.001));G.roof=mesh(frustum(4,s,0.001,Math.PI/4));
 G.torso=mesh(frustum(4,s*.85,s*1.05,Math.PI/4));G.ball=mesh(sphere(16,12));
 G.quad=mesh(quadT([-.5,-.5,0],[.5,-.5,0],[.5,.5,0],[-.5,.5,0]));}
// shaders
function prog(vs,fs){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);gl.attachShader(p,o)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw gl.getProgramInfoLog(p);return p}
const main=prog(`layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec2 uv;uniform mat4 vp,m,lvp;out vec3 N,wp;out vec4 lp;out vec2 U;
void main(){vec4 w=m*vec4(p,1);wp=w.xyz;N=transpose(inverse(mat3(m)))*n;U=uv;lp=lvp*w;gl_Position=vp*w;}`,
`in vec3 N,wp;in vec4 lp;in vec2 U;uniform vec3 col,L,eye;uniform float emis,useT,alpha;uniform sampler2D tex;uniform highp sampler2DShadow sm;out vec4 o;
void main(){vec3 n=normalize(N);vec3 q=lp.xyz/lp.w*.5+.5;float sh=1.;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){sh=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)sh+=texture(sm,vec3(q.xy+vec2(i,j)/1536.,q.z-.0025));sh/=9.;}
vec3 c=col;float a=alpha;if(useT>.5){vec4 t=texture(tex,U);c=t.rgb;a*=t.a;if(a<.05)discard;}
float d=max(dot(n,L),0.)*sh;vec3 lit=c*(vec3(.46,.49,.58)+vec3(.72,.66,.54)*d+vec3(.08)*max(n.y,0.));
float rim=pow(1.-max(dot(n,normalize(eye-wp)),0.),3.)*.12;lit=mix(lit+rim,c,emis);o=vec4(lit*a,a);}`);
const depth=prog(`layout(location=0)in vec3 p;uniform mat4 vp,m;void main(){gl_Position=vp*m*vec4(p,1);}`,`void main(){}`);
const SM=1536;let smT,smF;
function initSM(){smT=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,smT);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SM,SM);
 for(const[k,v]of[['MIN_FILTER','LINEAR'],['MAG_FILTER','LINEAR'],['WRAP_S','CLAMP_TO_EDGE'],['WRAP_T','CLAMP_TO_EDGE'],['COMPARE_MODE','COMPARE_REF_TO_TEXTURE']])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],gl[v]);
 smF=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,smF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,smT,0)}
// draw list
let list=[];const stack=[I()];
const push=m=>stack.push(mul(stack[stack.length-1],m)),pop=()=>stack.pop();
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
function draw(g,m,c,o={}){list.push({g,m:mul(stack[stack.length-1],m),c:hex(c),...o})}
const box=(x,y,z,w,h,d,c,o)=>draw(G.box,M(T(x,y,z),S(w,h,d)),c,o);
const cyl=(x,y,z,r,h,c,o)=>draw(G.cyl,M(T(x,y,z),S(r*2,h,r*2)),c,o);
const ball=(x,y,z,w,h,d,c,o)=>draw(G.ball,M(T(x,y,z),S(w,h,d)),c,o);
const cone=(x,y,z,r,h,c,o)=>draw(G.cone,M(T(x,y,z),S(r*2,h,r*2)),c,o);
// text textures
const texC={};
function makeTex(key,w,h,paint){if(texC[key])return texC[key];const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);return texC[key]=t}
function textTex(lines,bg,fg,w,h,border){return makeTex([lines,bg,fg,w,h].join('|'),w*160|0,h*160|0,(x,W,H)=>{
 if(bg){x.fillStyle=bg;x.beginPath();x.roundRect(0,0,W,H,Math.min(W,H)*.12);x.fill();if(border){x.strokeStyle=border;x.lineWidth=10;x.beginPath();x.roundRect(8,8,W-16,H-16,Math.min(W,H)*.1);x.stroke()}}
 const n=lines.length;x.textAlign='center';x.textBaseline='middle';x.fillStyle=fg;
 lines.forEach((s,i)=>{let f=H/n*.62;x.font=`700 ${f}px Pop`;const mw=x.measureText(s).width;if(mw>W*.9){f*=W*.9/mw;x.font=`700 ${f}px Pop`}x.fillText(s,W/2,H*(i+.54)/n)})})}
function sign(x,y,z,w,h,lines,bg='#b71c1c',fg='#ffffff',o={}){draw(G.quad,M(T(x,y,z),RY(o.ry||0),S(w,h,1)),'#ffffff',{tex:textTex(lines,bg,fg,w,h,o.border),emis:.85,noShadow:o.noShadow,alpha:o.alpha})}
function render(cam,tgt,center){
 const L=norm([.45,.85,.55]);const lv=look([center+L[0]*30,L[1]*30,L[2]*30],[center,0,0]);const lvp=mul(ortho(11,1,70),lv);
 gl.bindFramebuffer(gl.FRAMEBUFFER,smF);gl.viewport(0,0,SM,SM);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.clear(gl.DEPTH_BUFFER_BIT);
 gl.useProgram(depth);const U=(p,n)=>gl.getUniformLocation(p,n);gl.uniformMatrix4fv(U(depth,'vp'),false,lvp);const dm=U(depth,'m');
 for(const d of list){if(d.noShadow||d.alpha<1)continue;gl.uniformMatrix4fv(dm,false,d.m);gl.bindVertexArray(d.g.vao);gl.drawArrays(gl.TRIANGLES,0,d.g.n)}
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.useProgram(main);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 gl.uniformMatrix4fv(U(main,'vp'),false,mul(persp(.70,W/H,.5,200),look(cam,tgt)));gl.uniformMatrix4fv(U(main,'lvp'),false,lvp);
 gl.uniform3fv(U(main,'L'),L);gl.uniform3fv(U(main,'eye'),cam);gl.uniform1i(U(main,'tex'),0);gl.uniform1i(U(main,'sm'),1);
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,smT);gl.activeTexture(gl.TEXTURE0);
 const u={m:U(main,'m'),col:U(main,'col'),emis:U(main,'emis'),useT:U(main,'useT'),alpha:U(main,'alpha')};
 list.sort((a,b)=>((a.alpha<1||a.tex)?1:0)-((b.alpha<1||b.tex)?1:0));
 for(const d of list){gl.uniformMatrix4fv(u.m,false,d.m);gl.uniform3fv(u.col,d.c);gl.uniform1f(u.emis,d.emis||0);gl.uniform1f(u.useT,d.tex?1:0);gl.uniform1f(u.alpha,d.alpha??1);if(d.tex)gl.bindTexture(gl.TEXTURE_2D,d.tex);gl.bindVertexArray(d.g.vao);gl.drawArrays(gl.TRIANGLES,0,d.g.n)}
 list=[];}
