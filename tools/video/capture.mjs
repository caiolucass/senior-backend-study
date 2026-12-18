import { chromium } from 'playwright';
import fs from 'fs'; import path from 'path';
const page=process.argv[2], id=process.argv[3], out=process.argv[4], audioDir=process.argv[5];
fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1.5});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+path.resolve(page)+'#'+id);
await p.addStyleTag({content:`:root{color-scheme:light}header .lede,nav,.ctl button,.more,footer{display:none!important}
.ctl{margin-top:18px!important}.bar i{height:12px!important}
main>.wrap{align-content:center;min-height:620px}
header{border-top-width:8px;padding:16px 40px 0!important}header h1{font-size:30px;margin:0}
main.band{padding:12px 40px 0!important}.wrap{max-width:none!important}
main>.wrap{grid-template-columns:minmax(0,1fr) 440px!important}
.steprow{margin-top:0!important}.txt{font-size:18px!important;min-height:0}h2{font-size:26px!important}
.code pre{max-height:300px!important;font-size:13px!important}
#endc{position:fixed;inset:0;background:#fff;display:flex;flex-direction:column;justify-content:center;padding:60px 90px;font-family:Archivo,sans-serif;border-top:10px solid #111}
#endc h2{font-size:40px!important;margin:0 0 24px}#endc li{font-size:24px;line-height:1.45;margin:0 0 14px}`});
await p.evaluate(()=>{for(const a of document.querySelectorAll('audio'))a.muted=true;const t=document.querySelector('nav a[aria-current=true]');document.querySelector('h1').textContent=t.firstChild.textContent});
await p.evaluate(()=>{const o=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){return Promise.resolve()}});
await p.waitForTimeout(1200);
const n=await p.evaluate(()=>document.querySelectorAll('#bar i').length);
const steps=[];
for(let k=0;k<n;k++){
  if(k>0) await p.evaluate(k=>document.querySelector(`#bar i[data-k="${k}"]`).click(),k);
  const frames=[];const N=k===0?1:22;
  for(let f=0;f<N;f++){const fp=`${out}/s${k}_${String(f).padStart(2,'0')}.png`;await p.screenshot({path:fp});frames.push(fp);await p.waitForTimeout(25);}
  const text=await p.evaluate(()=>document.getElementById('st').textContent+'. '+document.getElementById('sd').textContent);
  steps.push({frames,text,audio:audioDir?`${audioDir}/${id}-${k}.mp3`:null});
}
const take=await p.evaluate(()=>{const items=[...document.querySelectorAll('.more .box:first-child li')].map(l=>l.innerHTML);const d=document.createElement('div');d.id='endc';d.innerHTML='<h2>Para levar para a entrevista</h2><ul>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul>';document.body.appendChild(d);return [...document.querySelectorAll('.more .box:first-child li')].map(l=>l.textContent)});
const fp=`${out}/end.png`;await p.screenshot({path:fp});
steps.push({frames:[fp],text:'Para levar para a entrevista. '+take.join(' '),audio:null});
fs.writeFileSync(`${out}/steps.json`,JSON.stringify(steps));
await b.close();
