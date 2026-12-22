#!/usr/bin/env node
/* [giro 1200 provvisorio · PO-1426] GUARDIANO «la seconda e la terza partita partono come la prima».
   Antonio (22/12): la partita resta al 95% su «Caricamento dei giocatori», chiudendo e riaprendo la prima parte e la
   successiva si riblocca. Causa misurata: copiando i corpi 3D (SkeletonUtils.clone in _passoNaturale7/_profilo76) three.js
   fa JSON.stringify(userData) e i dati attaccati ai corpi (rig del bambino mascotte con le sue trame, giro 1223; ossa in
   userData.b23 e .o1095) diventano testo e immagini: pagina ferma minuti all'ingresso della seconda partita.
   Una pagina sola, corpi accesi, percorso del gioco vero (__CPM_COMEVERO703: scena preparata sulle formazioni), telefono 412x915, carriera pro (Monaco, stagione 6), tre partite di fila:
     per ogni partita, come gioca Antonio («solo i momenti salienti», CPM_SOSTA 12 s sulle formazioni, ingresso giocato):
     secondi dal clic «Ingresso in campo» alla scena pronta (attesa196 tolta) e la piu' lunga pagina ferma (intervallo fra
     due battiti di un setInterval da 100 ms) dal via fino al cronometro al 2'.
   VERDE: tre partite, dal clic «Ingresso in campo» alla scena pronta entro CPM_AVVIO_MAX s (20) e nessuna pagina ferma oltre CPM_FERMA_MAX s (10).
   ROSSO (CPM_ROSSO=1: __CPM_NO_G1223 + __CPM_NO_G1200O): deve fallire (la seconda o la terza partita si ferma).
   Dopo la misura il gioco va al fischio finale con l'autoplay. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SOSTA=+(process.env.CPM_SOSTA||12000), ROSSO=!!process.env.CPM_ROSSO, N=+(process.env.CPM_PARTITE||3), AMAX=+(process.env.CPM_AVVIO_MAX||20), FMAX=+(process.env.CPM_FERMA_MAX||10);
const CLUB={ id:'mon', n:'FC Monaco', a:'MCO', p:82, c:'#dc2626', c2:'#f5f5f5', nat:'🇫🇷', lg:'Ligue Nationale' };
const s=78; const pl={ name:'Mario Vairo', nation:'Italia', avatarId:0, proStatus:'pro', season:6, week:2, weekLived:false, age:25, ovr:s, tutorialDone:true, position:'ATT', club:CLUB, stats:{'velocità':s,tecnica:s,fisico:s,'mentalità':s,tiro:s,passaggio:s,dribbling:s,posizionamento:s}, form:70, morale:70, fatigue:10, coachTrust:70, teamChemistry:60, popularity:40, contract:{duration:3,wage:9000,expiresAtSeason:8}, matchHistory:[], matches:0, goals:0, assists:0, bankBalance:80000, history:[], worldMemory:[], rival:null, totalMatches:140, totalGoals:55, log:[], diary:[], sagas:{}, campDone:true, presidentModalSeason:6, jerseyNumSeason:6, drawSeen:6, mercatoSeen:6, presentSeason:6 };
const srv=await startServer(); const port=srv.address().port; const b=await launchBrowser();
const ctx=await b.newContext({viewport:{width:412,height:915},isMobile:true,hasTouch:true,deviceScaleFactor:1,serviceWorkers:'block'}); await installCdnRoutes(ctx);
const page=await ctx.newPage(); const errs=[]; page.on('pageerror',e=>errs.push(e.message.slice(0,200)));
await page.addInitScript(o=>{window.__CPM_GLB=true;window.__CPM_PRESENT=1;window.__CPM_COMEVERO703=1;if(o.r){window.__CPM_NO_G1223=1;window.__CPM_NO_G1200O=1;}
  window.__FERMA1200={ult:performance.now(),max:0};setInterval(()=>{const F=window.__FERMA1200,t=performance.now();F.max=Math.max(F.max,t-F.ult);F.ult=t;},100);
  if(!sessionStorage.getItem('x')){sessionStorage.setItem('x','1');localStorage.setItem('cpm-v3',JSON.stringify({phase:'career',player:o.pl}));}},{pl,r:ROSSO});
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load',timeout:120000});
await page.waitForFunction(()=>{const r=document.getElementById('root');return r&&r.children.length>0;},null,{timeout:60000});await sleep(1200);
try{await page.getByText('CONTINUA',{exact:false}).first().click({timeout:8000});}catch(e){}
await page.waitForFunction(()=>!!window.__CPM_CAREER,null,{timeout:30000});await sleep(1500);
const ev=(f,a)=>page.evaluate(f,a).catch(()=>null);
const clicca=rx=>ev(s=>{const R=new RegExp(s,'i');const bs=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null);const x=bs.find(b=>R.test((b.innerText||'').trim()));if(x){x.click();return true;}return false;},rx);
const esiti=[];
for(let g=0;g<N;g++){
  let r=null;for(let k=0;k<40;k++){r=await ev(()=>{try{window.__CPM_CAREER.dismiss();}catch(e){}try{window.__CPM_CAREER.resolveOpening();}catch(e){}try{return window.__CPM_CAREER.playMatch();}catch(e){return 'err:'+e.message;}});
    if(r===true)break; if(r==='nomatch')await ev(()=>{try{return window.__CPM_CAREER.avanza912();}catch(e){}}); await clicca('Continua|Ho letto|Chiudi|Salta|Vai al|Prossim'); await sleep(2000);}
  if(r!==true){esiti.push({g:g+1,err:'partita non avviata: '+r});break;}
  await ev(()=>{window.__FERMA1200.max=0;window.__FERMA1200.ult=performance.now();});
  const t0=Date.now();let pronta=null,ferma=0,ph=null,tIng=null,tForm=null,gioco=null;
  while(Date.now()-t0<360000){
    const st=await ev(()=>({ph:window.__CPM_PHASE&&window.__CPM_PHASE(),att:!!document.querySelector('[data-cpm="attesa196"]'),f:window.__FERMA1200.max,c:window.__CPM_CLOCK?window.__CPM_CLOCK():0}));
    if(!st){await sleep(500);continue;} ph=st.ph; ferma=Math.max(ferma,st.f);
    if(pronta==null&&tIng!=null&&(ph==='walkout'||ph==='playing')&&!st.att)pronta=(Date.now()-tIng)/1000;
    if(ph==='playing'&&!st.att&&st.c>=2){gioco=(Date.now()-t0)/1000;break;}
    if(ph==='matchday')await clicca('Gioca solo i momenti salienti|Vedi le formazioni|Diplomatico|Siamo pronti|^Continua');
    if(ph==='formations'){if(tForm==null)tForm=Date.now(); if(Date.now()-tForm>=SOSTA&&tIng==null){if(await clicca('Ingresso in campo'))tIng=Date.now();}}
    await sleep(500);
  }
  if(pronta==null&&tIng==null&&gioco!=null)pronta=0;
  const e={g:g+1,pronta,ferma:+(ferma/1000).toFixed(1),fase:ph,gioco};esiti.push(e);
  console.log(`partita ${g+1}: dal clic «Ingresso in campo» alla scena pronta ${pronta==null?'MAI (fase '+ph+')':pronta.toFixed(1)+' s'} · cronometro al 2' dopo ${gioco==null?'MAI':gioco.toFixed(0)+' s'} dal via · pagina ferma al massimo ${e.ferma} s`);
  if(pronta==null||gioco==null)break;
  await page.waitForFunction(()=>typeof window.__CPM_AUTOPLAY==='function'&&window.__CPM_PHASE&&window.__CPM_PHASE()==='playing',null,{timeout:120000}).catch(()=>{});
  await ev(s=>window.__CPM_AUTOPLAY&&window.__CPM_AUTOPLAY(true,{seed:s,policy:'seeded',tickMs:300}),555+g*99);
  const t1=Date.now();while(Date.now()-t1<420000){await sleep(1000);const p=await ev(()=>window.__CPM_PHASE&&window.__CPM_PHASE());if(p==='ended'||p==='ceremony'||p==null)break;}
  await sleep(1500);
}
const ok=esiti.length===N&&esiti.every(e=>e.pronta!=null&&e.gioco!=null&&e.pronta<=AMAX&&e.ferma<=FMAX);
console.log('errori pagina',errs.length?errs.slice(0,3):'nessuno');
console.log(`[braccio ${ROSSO?'ROSSO':'VERDE'}] ${ok?'✅ PASS':'❌ FAIL'}: ${esiti.map(e=>'P'+e.g+' '+(e.pronta==null?'mai':e.pronta.toFixed(0)+'s')+'/ferma '+e.ferma+'s').join(' · ')} (tetti ${AMAX} s e ${FMAX} s)`);
await b.close();srv.close();process.exit(ok?0:1);
