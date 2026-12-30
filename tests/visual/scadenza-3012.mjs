// [bug carriera 30/12] Guardiano: un salvataggio scritto col difetto della scadenza dopo il prestito (obbligo scattato, durata 2,
// scadenza 5 in S3) si ripara al caricamento a 4; senza la riga di fine prestito nel diario non si tocca (caso non certo).
// Verde: 4 e 5. Rosso (CPM_ROSSO=1 → __CPM_NO_GSCAD): resta 5 → il guardiano deve uscire rosso.
import fs from 'node:fs';
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO=process.env.CPM_ROSSO==='1';
const base=JSON.parse(fs.readFileSync(new URL('./fixtures/scadenza-prestito-3012.json',import.meta.url),'utf8')).player;
const senza={...base,diary:(base.diary||[]).filter(d=>!/^(Fine del prestito|Resti )/.test(String(d&&d.headline||'')))};
const srv=await startServer(); const port=srv.address().port;
const browser=await chromium.launch({headless:true,executablePath:process.env.CPM_CHROME,args:['--no-sandbox']});
const url=`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
async function prova(pl){
  const ctx=await browser.newContext({viewport:{width:412,height:915}}); await installCdnRoutes(ctx);
  const page=await ctx.newPage(); const errs=[]; page.on('pageerror',e=>errs.push(String(e.message)));
  await page.addInitScript(r=>{window.__CPM_GLB=false;if(r)window.__CPM_NO_GSCAD=true;},ROSSO);
  await page.goto(url,{waitUntil:'load',timeout:90000}); await sleep(1200);
  await page.evaluate(p=>localStorage.setItem('cpm-v3',JSON.stringify({phase:'career',player:p})),pl);
  await page.goto(url,{waitUntil:'load'}); await sleep(1000);
  try{await page.getByText('CONTINUA',{exact:false}).first().click({timeout:8000});}catch(e){}
  await page.waitForFunction(()=>!!window.__CPM_CAREER,null,{timeout:60000});
  await page.waitForFunction(()=>{const c=window.__CPM_CAREER.snapshot().contract;return c&&c.expiresAtSeason>0;},null,{timeout:30000});
  await sleep(800);
  const e=await page.evaluate(()=>window.__CPM_CAREER.snapshot().contract.expiresAtSeason);
  await ctx.close(); return {e,errs:errs.length};
}
const a=await prova(base), b=await prova(senza);
const ok=a.e===4&&b.e===5&&a.errs===0&&b.errs===0;
console.log(`${ROSSO?'[rosso] ':''}scadenza riparata ${a.e} (attesa 4) · senza diario ${b.e} (attesa 5) · errori ${a.errs+b.errs}`);
console.log(ok?'✅ PASS':'❌ FAIL');
await browser.close(); srv.close(); process.exit(ok?0:1);
