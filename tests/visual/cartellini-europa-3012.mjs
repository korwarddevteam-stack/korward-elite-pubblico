// [bug carriera 30/12] Guardiano: rosso e 5° giallo presi in una gara europea GIOCATA contano come in campionato (rosso CPM_ROSSO=1 → __CPM_NO_GCARTEU).
import fs from 'node:fs';
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, sleep } from './lib/harness.mjs';
const srv=await startServer(); const port=srv.address().port;
const browser=await chromium.launch({headless:true,executablePath:process.env.CPM_CHROME,args:['--no-sandbox']});
const url=`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
const base=JSON.parse(fs.readFileSync(new URL('./fixtures/scadenza-prestito-3012.json',import.meta.url),'utf8')).player;
async function prova(ctxName,extra){
  const ctx=await browser.newContext({viewport:{width:412,height:915}}); await installCdnRoutes(ctx);
  const page=await ctx.newPage(); const errs=[]; page.on('pageerror',e=>errs.push(String(e.message).slice(0,150)));
  await page.addInitScript((F)=>{window.__CPM_GLB=false;for(const k of F)window[k]=true;},process.env.CPM_ROSSO==='1'?['__CPM_NO_GCARTEU']:[]);
  await page.goto(url,{waitUntil:'load',timeout:90000}); await sleep(1200);
  await page.evaluate(p=>localStorage.setItem('cpm-v3',JSON.stringify({phase:'career',player:{...p,yellAccum:4,isSuspended:false,seasonCards:{y:4,r:0}}})),base);
  await page.goto(url,{waitUntil:'load'}); await sleep(1000);
  try{await page.getByText('CONTINUA',{exact:false}).first().click({timeout:8000});}catch(e){}
  await page.waitForFunction(()=>!!window.__CPM_CAREER,null,{timeout:60000}); await sleep(1200);
  const r=await page.evaluate(([c,x])=>{const C=window.__CPM_CAREER;return c==='career'?C.fine965(x):C.fine2464({...x,context:c});},[ctxName,extra]);
  await sleep(2500);
  const s=await page.evaluate(()=>{const p=window.__CPM_CAREER.snapshot();return {acc:p.yellAccum,susp:p.isSuspended,sc:p.seasonCards};});
  await ctx.close(); return {ctxName,extra,r,...s,errs};
}
const casi=[['career',{redCard:true}],['euro_group',{redCard:true}],['career',{yellowCards:1}],['euro_group',{yellowCards:1}],['euro_ko',{yellowCards:1}]];
const R=[];for(const [c,x] of casi){const o=await prova(c,x);R.push(o);console.log(`${c} ${JSON.stringify(x)} → accumulo ${o.acc}, squalificato ${o.susp}, stagione ${JSON.stringify(o.sc)}, errori ${o.errs.length}`);}
const ok=R.every(o=>o.errs.length===0&&o.susp===true)&&R[1].acc===R[0].acc&&R[1].sc.r===R[0].sc.r&&R[3].acc===R[2].acc&&R[4].acc===R[2].acc&&R[3].sc.y===R[2].sc.y;
console.log(`${process.env.CPM_ROSSO==='1'?'[rosso] ':''}${ok?'✅ PASS — in Europa dal vivo i cartellini contano come in campionato':'❌ FAIL — i cartellini in Europa dal vivo non coincidono col campionato'}`);
await browser.close(); srv.close(); process.exit(ok?0:1);
