// Giro 1722 / PO-1949 — chi recita nella costruzione dell'azione ha UNA guida sola.
// Misura sui corpi disegnati (radici dei corpi GLB), a tempo della pagina: per ogni giocatore di movimento la strada
// massima coperta in una finestra di 0,8-1,2 s durante hl_result, divisa per la finestra. Un giocatore vero sta sotto
// i 10 u/s (punta di corsa 7,1-10). Prima del giro 1722 l'attore della costruzione riceveva due spinte nello stesso
// fotogramma e arrivava a 15-16 u/s. Verde: massimo <= 11,5 u/s. Rosso (__CPM_NO_G1722): almeno una scena > 13 u/s.
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const CASI=(process.env.CASI||'61,24,180,79').split(',').map(Number);
async function braccio(rosso){
  const srv=await startServer(); const b=await launchBrowser(); const p=await b.newPage({viewport:{width:412,height:915}}); await installCdnRoutes(p);
  await p.addInitScript(r=>{window.__CPM_GLB=true;window.__CPM_CINE=1;window.__CPM_PRESENT=1;window.__CPM_FORCE_INTRO=1;window.__CPM_FORCE_INTRO_MS=2500;if(r)window.__CPM_NO_G1722=1;},rosso);
  await openMatch(p,srv.address().port); await sleep(800);
  const snap=()=>p.evaluate(()=>{const A=(window.__CPM_AV1029&&window.__CPM_AV1029())||[];return {t:performance.now(),ph:window.__CPM_PHASE(),a:A.map(a=>(a&&a.root&&a.proc&&!a.proc._isHero&&!(a.proc===window.__CPM_GKH||false))?[a.root.position.x,a.root.position.z]:null)};});
  const per=[];
  for(const gi of CASI){
    await p.evaluate(g=>window.__CPM_FORCE_SIT(g,true),gi); await p.evaluate(()=>{window.__CPM_FROZEN=false;});
    for(let i=0;i<150;i++){await sleep(100); if(await p.evaluate(()=>window.__CPM_PHASE())==='hl_choose')break;}
    await sleep(400); await p.evaluate(()=>window.__CPM_RESOLVE(0));
    const S=[];const t0=Date.now();while(Date.now()-t0<4500){S.push(await snap());await sleep(50);}
    const F=S.filter(s=>s.ph==='hl_result');let best=0;
    if(F.length>6){const n=F[0].a.length;for(let i=0;i<n;i++){for(let s0=0;s0<F.length;s0++){let path=0;for(let k=s0+1;k<F.length;k++){const a=F[k-1].a[i],c=F[k].a[i];if(!a||!c)break;const d=Math.hypot(c[0]-a[0],c[1]-a[1]);if(d>4)break;path+=d;const w=(F[k].t-F[s0].t)/1000;if(w>=0.8){if(w<=1.2)best=Math.max(best,path/w);break;}}}}}
    per.push({gi,n:F.length,v:+best.toFixed(1)});await sleep(1200);}
  await b.close(); srv.close(); return per;
}
const soloRosso=process.env.CPM_ROSSO==='1';
const V=soloRosso?null:await braccio(false); const R=await braccio(true);
const giud=x=>x.filter(c=>c.n>6);
let ok=true;
if(V){const g=giud(V);console.log('verde',JSON.stringify(V));if(g.length<Math.ceil(CASI.length/2)){console.log('❌ verde non giudicato');ok=false;}else if(Math.max(...g.map(c=>c.v))>11.5){console.log('❌ verde: un giocatore corre oltre 11,5 u/s');ok=false;}}
{const g=giud(R);console.log('rosso',JSON.stringify(R));if(!g.length||Math.max(...g.map(c=>c.v))<=13){console.log('❌ il rosso non si vede: la doppia guida non e\' piu\' misurata');ok=false;}}
console.log(ok?'✅ PASS corsa-doppia-1722':'❌ FAIL corsa-doppia-1722');process.exit(ok?0:1);
