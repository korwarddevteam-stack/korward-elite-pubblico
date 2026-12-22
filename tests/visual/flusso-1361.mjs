/* SONDA flusso-1361 (giri 1361-1364 · PO-1588-1591): in trasferta lo stadio e le scene della partita sono di chi ospita?
   Flusso VERO dal salvataggio S12 (FC Merseyside), telefono 412x915, corpi accesi. Bracci (CPM_BRACCI):
   lega (trasferta a FC Tyneside) · coppa (turno di coppa nazionale in trasferta) · kec (girone europeo, seconda coppa) ·
   kcc (girone KCC) · finale (finale di coppa, campo neutro). Foto: pullman, ingresso dal tunnel, primo highlight, fine.
   Stampa i testimoni dello stadio (__CPM_STAD1361 se c'e') e salva le foto in out/flusso-1361/<braccio>-<momento>.png. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const OUT='out/flusso-1361';fs.mkdirSync(OUT,{recursive:true});
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(tipo){
  const ctx = await b.newContext({ viewport:{width:412,height:915}, deviceScaleFactor:1 }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const err=[];page.on('pageerror',e=>err.push(String(e).slice(0,160)));
  await page.addInitScript(([s,rosso])=>{ if(rosso)window.__CPM_NO_G1361=1; window.__CPM_PUL1020_ON=1;window.__CPM_PUL1020_FORZA=1;window.__CPM_AEREO1348_FORZA=1;window.__CPM_PRESENT=1;
    localStorage.setItem('cpm-match-speed','2'); localStorage.setItem('cpm-v3',JSON.stringify(s)); },[save,!!process.env.CPM_ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load',timeout:90000});
  await page.waitForFunction(()=>{const r=document.getElementById('root');return r&&r.children.length>0;},null,{timeout:60000});await sleep(1200);
  try{await page.getByText('Continua',{exact:false}).first().click({timeout:5000});}catch(e){}
  await page.waitForFunction(()=>!!window.__CPM_CAREER,null,{timeout:20000}).catch(()=>{});await sleep(2500);
  try{await page.evaluate(()=>window.__CPM_CAREER.dismiss());}catch(e){}
  await page.evaluate(t=>{const C=window.__CPM_CAREER,s=C.snapshot();const cal=(f)=>(s.calendar||[]).map((m,i,a)=>m.played?m:f(m));
    if(t==='kec'||t==='kcc'){const mon=(s.euro.groupOpponents||[])[0];C.patch({euro:{...s.euro,competition:t==='kec'?'UEL':'UCL',phase:'group',eliminated:false,groupMatchesPlayed:0},calendar:cal(m=>({...m,type:'euro_group',opponentId:mon.id,opponentName:mon.n,isHome:false}))});}
    if(t==='kccfin'){const mon=(s.euro.groupOpponents||[])[0];C.patch({euro:{...s.euro,competition:'UCL',phase:'final',eliminated:false,qualified:true},calendar:cal(m=>({...m,type:'euro',opponentId:mon.id,opponentName:mon.n,isHome:false}))});}
    if(t==='coppa'||t==='finale'){C.patch({cup:{...s.cup,eliminated:false,champion:false,round:t==='finale'?4:2,results:(s.cup.results||[]).slice(0,t==='finale'?3:1).map(r=>({...r,won:true}))},calendar:cal(m=>({...m,type:'cup',opponentId:'tyn',opponentName:'FC Tyneside',isHome:false}))});}
  },tipo);
  await sleep(600);
  const pm=await page.evaluate(()=>{try{return window.__CPM_CAREER.playMatch();}catch(e){return 'err '+e.message;}});
  const foto={},fatto=new Set();const scatta=async(k)=>{if(fatto.has(k))return;fatto.add(k);const f=`${OUT}/${tipo}-${k}${process.env.CPM_ROSSO?'-rosso':''}.png`;await page.screenshot({path:f});foto[k]=f;};
  let tW=0,tH=0,ap=false;const t0=Date.now();let ph=null,stad=null;const fasi=[];
  while(Date.now()-t0<480000){
    const st=await page.evaluate(()=>({ph:window.__CPM_PHASE?window.__CPM_PHASE():null,bus:!!(window.__CPM_G1020&&window.__CPM_G1020.pronta),aereo:!!(window.__CPM_G1348&&window.__CPM_G1348.pronta&&!window.__CPM_FINE1348),stad:window.__CPM_STAD1361||(window.__CPM_G1020?{neutro:window.__CPM_G1020.neutro1361,veste:window.__CPM_G1020.veste1361,stadio:window.__CPM_G1020.stadio}:null)}));ph=st.ph;if(st.stad)stad=st.stad;if(ph!==fasi[fasi.length-1])fasi.push(ph);
    if(st.aereo&&!fatto.has('aereo')){await sleep(2500);await scatta('aereo');}
    if(st.aereo&&fatto.has('aereo')&&!tW){tW=-1;await page.evaluate(()=>window.__CPM_FORCE_WALKOUT&&window.__CPM_FORCE_WALKOUT());await sleep(700);continue;}
    if(st.bus&&!fatto.has('pullman')){await sleep(2500);await scatta('pullman');}
    if(process.env.CPM_FINO&&fatto.has(process.env.CPM_FINO))break;
    if(st.bus&&fatto.has('pullman')&&!tW){tW=-1;await page.evaluate(()=>window.__CPM_FORCE_WALKOUT&&window.__CPM_FORCE_WALKOUT());await sleep(700);continue;}
    if(ph==='formations'&&!tW&&!st.bus){tW=-1;await sleep(1500);await page.evaluate(()=>window.__CPM_FORCE_WALKOUT&&window.__CPM_FORCE_WALKOUT());await sleep(700);continue;}
    if(ph==='walkout'){if(tW<0)tW=0;if(!tW)tW=Date.now();if(Date.now()-tW>3500)await scatta('tunnel');}
    if(ph&&ph.startsWith('hl_')&&!fatto.has('highlight')){if(!tH)tH=Date.now();if(Date.now()-tH>1800)await scatta('highlight');}
    if(ph==='playing'&&!ap){ap=true;await page.evaluate(()=>window.__CPM_AUTOPLAY&&window.__CPM_AUTOPLAY(true,{seed:1361,policy:'seeded',tickMs:150}));}
    if(ph==='ended'||ph==='ceremony'){await sleep(2500);await scatta('fine');break;}
    if(!ph||ph==='matchday'||ph==='formations'||(ph==='walkout'&&fatto.has('tunnel')))await page.evaluate(()=>{const bs=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null);
      const x=bs.find(b=>/Diplomatico|Siamo pronti|Continua|Prosegui|Avanti|Gioca la partita|Entra in campo/i.test(b.textContent||'')&&!/Chiudi la stagione|Vivi la Settimana|Salta formazioni/i.test(b.textContent||''));if(x)x.click();});
    if(ph==='walkout'&&fatto.has('tunnel'))await page.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(b=>b.offsetParent!==null&&/Salta l'ingresso/i.test(b.textContent||''));if(x)x.click();});
    await sleep(700);}
  const info=await page.evaluate(()=>{try{return {ctx:window.__CPM_CTX1361||null};}catch(e){return null;}});
  await ctx.close();return {tipo,pm,fine:ph,fasi:fasi.slice(0,14),stad,info,foto,err:err.slice(0,2)};
}
for(const t of (process.env.CPM_BRACCI||'lega,coppa,kec,kcc,finale').split(','))console.log(JSON.stringify(await braccio(t)));
await b.close();srv.close();
