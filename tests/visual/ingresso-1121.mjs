#!/usr/bin/env node
/* [giro 1121 · Antonio 21/12 «Pulsante ingresso in campo con colore sbagliato» · «Layout sballato»] GUARDIANO NON-gate ingresso-1121:
   formazioni della Coppa delle Nazioni (Italia-Portogallo, giornata 2) a 412 px, telefono emulato.
   VERDE: «Ingresso in campo» nel colore della squadra per cui si gioca (= «Gioca la partita») e NESSUNO sforamento orizzontale
   (scrollWidth = larghezza, nessun elemento oltre il bordo destro). ROSSO __CPM_NO_G1121 + __CPM_NO_G1123: «Ingresso in campo» e «Scegli» (giro 1123) tornano al colore del club.
   Uscita 0 solo con verde VERDE e rosso ROSSO. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const H=await import('./lib/harness.mjs');
const sleep=t=>new Promise(r=>setTimeout(r,t));
async function braccio(ROSSO){
const CLUB={ id: 'b04', n: 'FC Werkstadt', a: 'WRK', p: 74, c: '#dc2626', c2: '#111111', nat: '🇩🇪', lg: 'Deutsche Liga' };
const save={ phase: 'career', player: { name: 'Mario Prova', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 2, week: 1, age: 22, ovr: 72, tutorialDone: true, club: CLUB, coachTrust: 80, stats: { 'velocità': 70, tecnica: 69, fisico: 68, 'mentalità': 70, tiro: 72, passaggio: 69, dribbling: 71, posizionamento: 70 }, form: 70, morale: 72, fatigue: 10, contract: { duration: 3, wage: 6000, expiresAtSeason: 5 }, matches: 0, totalMatches: 0, goals: 0, totalGoals: 0, position: 'ATT', foot: 'R', matchHistory: [], bankBalance: 0, sessionsThisWeek: 3, yellAccum: 0, seasonCards: { y: 0, r: 0 } } };
async function click(p,t,ms=15000){const end=Date.now()+ms;while(Date.now()<end){const ok=await p.evaluate(t=>{const els=[...document.querySelectorAll('button')].filter(e=>e.offsetParent&&(e.innerText||'').trim().toUpperCase().includes(t.toUpperCase()));if(!els.length)return false;els[0].click();return true;},t).catch(()=>false);if(ok)return true;await sleep(400);}return false;}
const srv=await H.startServer(),port=srv.address().port,b=await H.launchBrowser();
const ctx=await b.newContext({viewport:{width:412,height:915},isMobile:true,hasTouch:true,deviceScaleFactor:1});const p=await ctx.newPage();await H.installCdnRoutes(p);
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message.slice(0,300)));
await p.addInitScript(({s,r})=>{window.__CPM_GLB=false;if(r){window.__CPM_NO_G1121=1;window.__CPM_NO_G1123=1;}localStorage.setItem('cpm-intro-seen','1');if(!sessionStorage.getItem('g')){sessionStorage.setItem('g','1');localStorage.setItem('cpm-v3',JSON.stringify(s));}},{s:save,r:ROSSO});
await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load',timeout:120000});await sleep(3000);
await p.getByText('CONTINUA',{exact:false}).first().click({timeout:8000}).catch(()=>{});
await p.waitForFunction(()=>!!window.__CPM_CAREER,null,{timeout:60000});await sleep(800);
for(let i=0;i<12;i++){const n=await p.evaluate(()=>(window.__CPM_CAREER.openingPending()||[]).length);if(!n)break;await p.evaluate(()=>window.__CPM_CAREER.resolveOpening());await sleep(300);}
await p.evaluate(({w})=>{const C=window.__CPM_CAREER,pl=C.snapshot();const o=(pl.calendar||[]).find(m=>m.week===w&&!m.type)||{week:w};
 const md={...o,week:w,matchday:996,played:false,result:null,type:'national',opponentName:'Portogallo',opponentId:'nat_portogallo',isHome:false};
 C.patch({week:w,weekLived:false,nationalCaps:3,euroMondiale:null,calendar:[...(pl.calendar||[]).filter(m=>m.week!==w),md],nationsCupQueue:{active:true,opponents:['Inghilterra','Portogallo','Olanda'],matchIdx:1,pts:3,matches:[{opp:'Inghilterra',gf:1,ga:0}],done:false}});},{w:4});
await sleep(1500);await p.evaluate(()=>{try{window.__CPM_CAREER.dismiss();}catch(e){}window.__CPM_CAREER.goTab('nazionale');});await sleep(1500);
await click(p,'GIOCA PARTITA',8000);await sleep(2000);
const gioca=await p.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>/GIOCA LA PARTITA/i.test(x.innerText));return e&&getComputedStyle(e).backgroundColor;});
await click(p,'GIOCA LA PARTITA',8000);
await p.waitForFunction(()=>[...document.querySelectorAll('button')].some(x=>/INGRESSO IN CAMPO/i.test(x.innerText)),null,{timeout:30000}).catch(()=>{});
const ingr=await p.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>/INGRESSO IN CAMPO/i.test(x.innerText));return e&&getComputedStyle(e).backgroundColor;});
const ov=await p.evaluate(()=>{const W=document.documentElement.clientWidth;const big=[...document.querySelectorAll('body *')].map(e=>({e,r:e.getBoundingClientRect()})).filter(x=>x.r.right>W+1&&x.r.width>0).sort((a,b)=>a.r.width-b.r.width).slice(0,6).map(x=>x.e.tagName+'.'+(x.e.getAttribute('data-cpm')||'')+' w'+Math.round(x.r.width)+' R'+Math.round(x.r.right)+' '+(x.e.innerText||'').slice(0,30).replace(/\n/g,' '));return {W,sw:document.documentElement.scrollWidth,big};});/* [giro 1123] dentro la partita: il tasto «Scegli» degli highlight nello stesso colore */
await click(p,"Salta l'ingresso",8000);
const scegli=await p.waitForFunction(()=>{const e=[...document.querySelectorAll('[data-cpm="scegli"]')].find(x=>x.offsetParent);return e?getComputedStyle(e).backgroundColor:null;},null,{timeout:150000,polling:300}).then(h=>h.jsonValue()).catch(()=>null);
await b.close();srv.close();return {gioca,ingr,scegli,ov,errs};}
const V=await braccio(false),R=await braccio(true);
console.log('verde:',JSON.stringify(V));console.log('rosso:',JSON.stringify({gioca:R.gioca,ingr:R.ingr,scegli:R.scegli}));
const m=[];if(!V.ingr)m.push('tasto non trovato');if(!V.scegli)m.push('«Scegli» non giudicato (highlight non arrivato)');else if(V.scegli!==V.gioca)m.push(`«Scegli» ${V.scegli} diverso da «Gioca la partita» ${V.gioca}`);else if(V.ingr!==V.gioca)m.push(`colore ${V.ingr} diverso da «Gioca la partita» ${V.gioca}`);
if(!V.ov||V.ov.sw>V.ov.W||V.ov.big.length)m.push('sforamento: '+JSON.stringify(V.ov));if(V.errs.length)m.push('errori: '+V.errs[0]);
const rossoOk=!!R.ingr&&R.ingr!==R.gioca&&!!R.scegli&&R.scegli!==R.gioca;
console.log(`ROSSO (__CPM_NO_G1121): ${rossoOk?'ROSSO come atteso':'NON rosso'}`);console.log(`VERDE: ${m.length?'ROSSO — '+m.join(' · '):'VERDE'}`);process.exit(!m.length&&rossoOk?0:1);
