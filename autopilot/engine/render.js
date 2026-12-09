const {chromium}=require('playwright'),fs=require('fs'),cp=require('child_process');
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log(m.text()));
await p.goto('file://'+__dirname+'/index_th.html');console.log(await p.evaluate('init()'));
const mode=process.argv[2];
if(mode=='still'){for(const t of process.argv.slice(3)){const s=Date.now();fs.writeFileSync(`s_${t}.jpg`,Buffer.from(await p.evaluate(`shot(${t})`),'base64'));console.log(t,Date.now()-s,'ms')}}
else{const[a,z,name]=[+process.argv[3],+process.argv[4],process.argv[5]];const f=cp.spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',name+'.tmp.mp4'],{stdio:['pipe','inherit','inherit']});
 for(let i=a;i<z;i++){const d=Buffer.from(await p.evaluate(`shot(${i/30})`),'base64');if(!f.stdin.write(d))await new Promise(r=>f.stdin.once('drain',r));if(i%150==0)console.log('frame',i)}
 f.stdin.end();await new Promise(r=>f.on('close',c=>{if(!c)fs.renameSync(name+'.tmp.mp4',name+'.mp4');r()}))}
await b.close()})();
