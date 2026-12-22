#!/usr/bin/env node
/* [giro 1200d provvisorio] GUARDIANO «l'avviso non copre Gioca e Simula».
   Antonio (22/12): in Home l'avviso «Partita importante: scrivi un post…» copriva i tasti Gioca e Simula della Prossima
   partita. Telefono 412x816, carriera pro (Monaco, stagione 6): si porta la scheda «Prossima» con un tasto Gioca/Simula
   nella fascia bassa dello schermo (quella del toast), poi nasce l'avviso (social.pend) e si misurano i rettangoli.
   VERDE: il toast appare e non si sovrappone a nessun tasto Gioca/Simula visibile. ROSSO (__CPM_NO_G1200D, toast sempre in
   basso): deve sovrapporsi. Uscita 0 solo se verde E rosso. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB={ id:'mon', n:'FC Monaco', a:'MCO', p:82, c:'#dc2626', c2:'#f5f5f5', nat:'🇫🇷', lg:'Ligue Nationale' };
const s=78; const pl={ name:'Mario Vairo', nation:'Italia', avatarId:0, proStatus:'pro', season:6, week:2, weekLived:false, age:25, ovr:s, tutorialDone:true, position:'ATT', club:CLUB, stats:{'velocità':s,tecnica:s,fisico:s,'mentalità':s,tiro:s,passaggio:s,dribbling:s,posizionamento:s}, form:70, morale:70, fatigue:10, coachTrust:70, teamChemistry:60, popularity:40, contract:{duration:3,wage:9000,expiresAtSeason:8}, matchHistory:[], matches:0, goals:0, assists:0, bankBalance:80000, history:[], worldMemory:[], rival:null, totalMatches:140, totalGoals:55, log:[], diary:[], sagas:{}, campDone:true, presidentModalSeason:6, jerseyNumSeason:6, drawSeen:6, mercatoSeen:6, presentSeason:6 };
const srv=await startServer(); const port=srv.address().port; const b=await launchBrowser();
async function braccio(rosso){
  const ctx=await b.newContext({viewport:{width:412,height:816},isMobile:true,hasTouch:true,deviceScaleFactor:process.env.CPM_FOTO?2:1,serviceWorkers:'block'}); await installCdnRoutes(ctx);
  const page=await ctx.newPage();
  await page.addInitScript(o=>{if(o.r)window.__CPM_NO_G1200D=1;if(!sessionStorage.getItem('x')){sessionStorage.setItem('x','1');localStorage.setItem('cpm-v3',JSON.stringify({phase:'career',player:o.pl}));}},{pl,r:rosso});
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load',timeout:120000});
  await sleep(2000);try{await page.getByText('CONTINUA',{exact:false}).first().click({timeout:8000});}catch(e){}
  await page.waitForFunction(()=>!!window.__CPM_CAREER,null,{timeout:30000});await sleep(4500);/* gli avvisi d'apertura si esauriscono */
  const pos=await page.evaluate(()=>{const H=innerHeight;const bt=[...document.querySelectorAll('button')].find(b=>b.offsetParent&&/\b(Gioca|Simula|Vivi la settimana)/i.test(b.textContent||''));if(!bt)return null;
    const q=bt.getBoundingClientRect();window.scrollBy(0,q.bottom-(H-110));const s=document.scrollingElement;let el=bt.parentElement;while(el&&el!==document.body){if(el.scrollHeight>el.clientHeight+4&&/auto|scroll/.test(getComputedStyle(el).overflowY)){const q2=bt.getBoundingClientRect();el.scrollTop+=q2.bottom-(H-110);}el=el.parentElement;}
    const q3=bt.getBoundingClientRect();return [Math.round(q3.top),Math.round(q3.bottom),H];});
  await sleep(600);
  await page.evaluate(()=>window.__CPM_CAREER.patch({social:{...((window.__CPM_CAREER.get&&window.__CPM_CAREER.get().social)||{}),pend:{sn:6,wk:2,opp:'nice'}}}));
  let r=null;for(let i=0;i<40;i++){await sleep(150);r=await page.evaluate(()=>{const R=e=>{const q=e.getBoundingClientRect();return {l:q.left,t:q.top,r:q.right,b:q.bottom};};const t=document.querySelector('[data-cpm="toast23"]');if(!t||!/post/i.test(t.textContent))return null;
      const T=R(t);const bs=[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&/\b(Gioca|Simula|Vivi la settimana)/i.test(b.textContent||'')).map(b=>({n:(b.innerText||'').trim().split('\n')[0],...R(b)}));
      const cop=bs.filter(q=>q.b>0&&q.t<innerHeight&&!(q.r<=T.l||q.l>=T.r||q.b<=T.t||q.t>=T.b)).map(q=>q.n);return {T:[Math.round(T.t),Math.round(T.b)],cop,bs:bs.length};});if(r)break;}
  if(process.env.CPM_FOTO)await page.screenshot({path:process.env.CPM_FOTO+(rosso?'-rosso':'-verde')+'.png'});
  await ctx.close();return {pos,r};
}
const V=await braccio(false), R=await braccio(true);
console.log('verde',JSON.stringify(V));console.log('rosso',JSON.stringify(R));
const okV=!!(V.pos&&V.r&&V.r.cop.length===0), okR=!!(R.pos&&R.r&&R.r.cop.length>0);
console.log(okV?'✅ PASS verde: l\'avviso non copre Gioca/Simula':'❌ FAIL verde: '+(V.r?'copre '+V.r.cop.join(','):'avviso o tasto non trovati'));
console.log(okR?'✅ PASS rosso: senza la regola l\'avviso li copre':'❌ FAIL rosso: la sonda non vede la sovrapposizione');
await b.close();srv.close();process.exit(okV&&okR?0:1);
