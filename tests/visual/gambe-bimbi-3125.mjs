#!/usr/bin/env node
/* [giro 3125 · PO-3352] I BAMBINI STANNO DRITTI SULLE GAMBE: alla scuola calcio la bambina col pugno al cielo teneva le ginocchia piegate di 26 gradi e di profilo sembrava seduta all'indietro.
   Per ogni bambino in piedi, per tutta la ripresa: ginocchio piegato non oltre 18 gradi. Rosso __CPM_NO_G3125 insieme a __CPM_NO_G3461, che dal giro 3461 raddrizza le ginocchia per conto suo (girato qui dentro). */
import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const conta = `const P=window.__P1610;if(!P||!P.s)return;const W=window.__K3125=window.__K3125||{n:0,R:{}};if(++W.n%10)return;const g=x=>x.getWorldPosition(new THREE.Vector3()),vis=new Set();P.s.updateMatrixWorld(true);P.s.traverseVisible(o=>{if(!o.isSkinnedMesh)return;const b={};for(const x of o.skeleton.bones)b[x.name]=x;if(!b.L_Mid1||!b.Hip||vis.has(b.Hip))return;vis.add(b.Hip);
for(const l of ['L_','R_']){const a=g(b[l+'Thigh']),k=g(b[l+'Calf']),c=g(b[l+'Foot']);const f=k.clone().sub(a).angleTo(c.clone().sub(k))*57.3,n=b.Hip.uuid;const r=W.R[n]||(W.R[n]={max:0,n:0});r.n++;r.max=Math.max(r.max,f);}});`;
const srv = await startServer(), b = await launchBrowser(); let ko = 0;
for (const rosso of [0, 1]) { let W = null;
  await apri(b, srv.address().port, 'scuola', { sec: 8, conta, foto: [], flag: rosso ? ['__CPM_NO_G3125', '__CPM_NO_G3461', '__CPM_NO_G3784' /* il pugno alla scuola calcio di allora */] : [], eti: '-3125', pagina: async p => { const c = p.context(), q = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => window.__K3125).catch(() => null); return q(); }; } });
  const R = W ? Object.values(W.R) : [], m = Math.max(0, ...R.map(r => r.max)), ok = R.length === 4 && R.every(r => r.n >= 20) && (rosso ? m > 22 : m <= 18); if (!ok) ko = 1;
  console.log(`${rosso ? 'ROSSO' : 'VERDE'} ${ok ? 'ok' : 'NO'}: ${R.length} bambini, ginocchio piegato al massimo di ${m.toFixed(0)} gradi (${R.map(r => r.max.toFixed(0)).join(' · ')})`); }
await b.close(); srv.close(); console.log(ko ? '✗ gambe-bimbi-3125' : '✓ gambe-bimbi-3125'); process.exit(ko);
