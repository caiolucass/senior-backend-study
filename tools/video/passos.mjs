import { chromium } from 'playwright';
import path from 'path';
import fs from 'fs';
const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox']});
const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+path.resolve(process.argv[2]));
const ids=await p.evaluate(()=>[...document.querySelectorAll('nav a')].map(a=>a.dataset.id));
const out={};
for(const id of ids){await p.evaluate(i=>location.hash=i,id);await p.waitForTimeout(150);
 const n=await p.evaluate(()=>document.querySelectorAll('#bar i').length);out[id]=[];
 for(let k=0;k<n;k++){await p.evaluate(k=>document.querySelector(`#bar i[data-k="${k}"]`).click(),k);
  out[id].push(await p.evaluate(([id,k])=>{const s=window.T.find(t=>t.id===id).steps[k];return s[2]||document.getElementById('st').textContent+'. '+document.getElementById('sd').textContent},[id,k]));}
 out[id].take=await p.evaluate(()=>[...document.querySelectorAll('.more .box:first-child li')].map(l=>l.textContent));}
fs.writeFileSync(process.argv[3],JSON.stringify(out));
await b.close();
