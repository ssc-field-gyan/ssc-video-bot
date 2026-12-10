// usage: node render.js <storyDir> still 2 4.5 ...      -> <storyDir>/s_<t>.jpg
//        node render.js <storyDir> video <f0> <f1> <name> -> <storyDir>/<name>.mp4 (30 fps)
const {chromium}=require('playwright'),fs=require('fs'),cp=require('child_process'),path=require('path');
const dir=path.resolve(process.argv[2]),E=path.join(__dirname,'engine');
const js=['engine','scenes','mountains'].map(f=>E+'/'+f+'.js').concat([dir+'/data.js',E+'/helpers.js',E+'/templates.js',dir+'/story.js',E+'/build.js',E+'/frame.js']);
const html=`<!doctype html><meta charset=utf-8><style>@font-face{font-family:Pop;font-weight:700;src:url(file:///usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf)}@font-face{font-family:Pop;font-weight:500;src:url(file:///usr/share/fonts/truetype/google-fonts/Poppins-Medium.ttf)}</style><body>
${js.map(f=>`<script src="file://${f}"></script>`).join('')}
<script>async function init(){await document.fonts.load('700 40px Pop','अa');await document.fonts.load('500 40px Pop','अa');initGeo();initMtn();initSM();G.fr=mesh(frustum(9,.5,.3));return gl.getParameter(gl.RENDERER)}
function shot(t,q){frame(t);return out.toDataURL('image/jpeg',q||.93).slice(23)}</script>`;
const PAGE=dir+'/_page'+process.pid+'.html';fs.writeFileSync(PAGE,html);
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log(m.text()));
await p.goto('file://'+PAGE);console.log(await p.evaluate('init()'));
const mode=process.argv[3];
if(mode=='still'){for(const t of process.argv.slice(4)){fs.writeFileSync(`${dir}/s_${t}.jpg`,Buffer.from(await p.evaluate(`shot(${t})`),'base64'))}}
else{const[a,z,name]=[+process.argv[4],+process.argv[5],dir+'/'+process.argv[6]];const f=cp.spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',name+'.tmp.mp4'],{stdio:['pipe','inherit','inherit']});
 for(let i=a;i<z;i++){const d=Buffer.from(await p.evaluate(`shot(${i/30})`),'base64');if(!f.stdin.write(d))await new Promise(r=>f.stdin.once('drain',r))}
 f.stdin.end();await new Promise(r=>f.on('close',c=>{if(!c)fs.renameSync(name+'.tmp.mp4',name+'.mp4');r()}))}
await b.close();fs.unlinkSync(PAGE)})();
