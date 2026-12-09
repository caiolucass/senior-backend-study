import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
const page=process.argv[2], id=process.argv[3], out=process.argv[4];
fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+path.resolve(page)+'#'+id);
await p.addStyleTag({content:`
:root{color-scheme:light}header .lede,nav,.ctl,.more,footer{display:none!important}
header{border-top-width:8px;padding:18px 40px 0!important}header h1{font-size:30px}
main{padding:14px 40px 0!important}.wrap{max-width:none}
main .wrap{display:grid;grid-template-columns:840px 1fr;gap:32px;align-items:center;min-height:630px}
.stage{margin:0}.steprow{margin:0;grid-template-columns:1fr}.num{font-size:56px}.txt{font-size:22px;line-height:1.45}h2{font-size:30px}`});
await p.evaluate(()=>{const t=document.querySelector('nav a[aria-current=true]');document.querySelector('h1').textContent=t.firstChild.textContent});
const n=await p.evaluate(()=>document.querySelectorAll('#bar i').length);
const steps=[];
for(let k=0;k<n;k++){
  if(k>0) await p.evaluate(k=>document.querySelector(`#bar i[data-k="${k}"]`).click(),k);
  const frames=[];
  const N=k===0?1:16;
  for(let f=0;f<N;f++){const path=`${out}/s${k}_${f}.png`;await p.screenshot({path});frames.push(path);await p.waitForTimeout(50);}
  const text=await p.evaluate(()=>document.getElementById('st').textContent+'. '+document.getElementById('sd').textContent);
  steps.push({frames,text});
}
fs.writeFileSync(`${out}/steps.json`,JSON.stringify(steps));
await b.close();
