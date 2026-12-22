/* SONDA flusso-1360 (giro 1360 · PO-1587): la sala stampa del dopo partita dal flusso VERO, partita giocata fino al fischio
   (salvataggio S12, playMatch/apriNC243 + autoplay), telefono 412x915, corpi accesi. Bracci: lega (trasferta a FC Tyneside),
   euro (stessa giornata trasformata in gara di girone europeo a FC Monaco), naz (Coppa delle Nazioni).
   Stampa chi ospita, sponsor e competizione letti dalla scena e salva la foto della schermata. Uso: CPM_BRACCI=lega,euro,naz node flusso-1360.mjs */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const OUT='out/flusso-1360';fs.mkdirSync(OUT,{recursive:true});
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(tipo){
  const ctx = await b.newContext({ viewport:{width:412,height:915}, deviceScaleFactor:1 }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const err=[];page.on('pageerror',e=>err.push(String(e).slice(0,160)));
  await page.addInitScript(([s,rosso])=>{ if(rosso)window.__CPM_NO_G1360=1; localStorage.setItem('cpm-match-speed','2'); localStorage.setItem('cpm-v3',JSON.stringify(s));
    window.__IV=null;const os=()=>{if(window.__IV)return;const el=document.querySelector('[data-cpm="intervista231"]');if(el)window.__IV={ctx:el.getAttribute('data-ctx')};};
    document.addEventListener('DOMContentLoaded',()=>{new MutationObserver(os).observe(document.body,{childList:true,subtree:true});}); },[save,!!process.env.CPM_ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load',timeout:90000});
  await page.waitForFunction(()=>{const r=document.getElementById('root');return r&&r.children.length>0;},null,{timeout:60000});await sleep(1200);
  try{await page.getByText('Continua',{exact:false}).first().click({timeout:5000});}catch(e){}
  await page.waitForFunction(()=>!!window.__CPM_CAREER,null,{timeout:20000}).catch(()=>{});await sleep(2500);
  try{await page.evaluate(()=>window.__CPM_CAREER.dismiss());}catch(e){}
  if(tipo==='euro')await page.evaluate(()=>{const s=window.__CPM_CAREER.snapshot();const mon=(s.euro.groupOpponents||[])[0];
    window.__CPM_CAREER.patch({euro:{...s.euro,phase:'group',eliminated:false,groupMatchesPlayed:0},calendar:(s.calendar||[]).map(m=>m.played?m:{...m,type:'euro_group',opponentId:mon.id,opponentName:mon.n,isHome:false})});});
  if(tipo==='naz')await page.evaluate(()=>{const s=window.__CPM_CAREER.snapshot();window.__CPM_CAREER.patch({nationalCaps:Math.max(2,s.nationalCaps|0),nationsCupQueue:{active:true,opponents:['Francia','Portogallo','Olanda'],matchIdx:0,isFinal:false}});});
  await sleep(600);
  const pm=await page.evaluate(n=>{try{return n==='naz'?window.__CPM_CAREER.apriNC243():window.__CPM_CAREER.playMatch();}catch(e){return 'err '+e.message;}},tipo);
  for(let k=0;k<16;k++){const ph0=await page.evaluate(()=>window.__CPM_PHASE?window.__CPM_PHASE():null);if(ph0==='playing')break;
    await page.evaluate(()=>{const bs=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null);
      const x=bs.find(b=>/Diplomatico|Siamo pronti|Continua|Chiudi|Prosegui|Avanti|Salta e gioca|Salta formazioni e ingresso/i.test(b.textContent||'')&&!/Chiudi la stagione|Vivi la Settimana/i.test(b.textContent||''));if(x)x.click();});await sleep(900);}
  const casaInPartita=await page.evaluate(()=>{try{return window.__CPM_PHASE&&window.__CPM_PHASE();}catch(e){return null;}});
  await page.waitForFunction(()=>window.__CPM_PHASE&&window.__CPM_PHASE()==='playing',null,{timeout:40000}).catch(()=>{});
  await page.evaluate(()=>window.__CPM_AUTOPLAY&&window.__CPM_AUTOPLAY(true,{seed:1360,policy:'seeded',tickMs:150}));
  const t0=Date.now();let ph;while(Date.now()-t0<420000){ph=await page.evaluate(()=>window.__CPM_PHASE?window.__CPM_PHASE():null);if(ph==='ended'||ph==='ceremony')break;await sleep(800);}
  for(let k=0;k<24;k++){if(await page.evaluate(()=>!!window.__IV))break;await page.keyboard.press('Enter');await sleep(600);}
  for(let k=0;k<30&&!(await page.evaluate(()=>!!window.__IV));k++){await sleep(700);
    if(k>3)await page.evaluate(()=>{const bs=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null);const x=bs.find(b=>/^(Continua|Chiudi|Prosegui|Avanti|OK|Ho capito)/i.test((b.textContent||'').trim())&&!/Vivi la Settimana|Gioca/i.test(b.textContent||''));if(x)x.click();});}
  await page.waitForFunction(()=>{const s=window.__CPM_SALA1187;return s&&s.pronta&&s.t>=1.5;},null,{timeout:120000}).catch(()=>{});await sleep(800);
  const R=await page.evaluate(()=>{const s=window.__CPM_SALA1187;return {iv:window.__IV,sala:s?s.casa1360:null,stemma:s?s.stemma:null,tv:(document.querySelector('[data-cpm-scena="intervista1187"]')||{}).innerText||null};});
  for(let k=0;k<4;k++){const c=await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent!==null&&/Fantastico/i.test(b.textContent||''));if(b){b.click();return true;}return false;});if(!c)break;await sleep(700);}/* il traguardo (es. 300 gol) copre la sala: si chiude prima della foto */
  const foto=`${OUT}/${tipo}${process.env.CPM_ROSSO?'-rosso':''}.png`;await page.screenshot({path:foto});
  await ctx.close();return {tipo,pm,fine:ph,...R,foto,err:err.slice(0,2)};
}
for(const t of (process.env.CPM_BRACCI||'lega,euro,naz').split(','))console.log(JSON.stringify(await braccio(t)));
await b.close();srv.close();
