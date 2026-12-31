#!/usr/bin/env node
/* GUARDIANO giro 3784 (PO-4011): alla scuola calcio nessun bambino ha il braccio davanti al viso, visto dalla camera del gioco. A passo fisso, negli ultimi 5 secondi di 6: per ogni bambino e per ogni
   braccio si proiettano sullo schermo il centro della testa e il segmento gomito-mano; il braccio copre se sta piu' vicino alla camera della testa e passa a meno di 0,5 raggi di testa dal centro.
   VERDE: quattro bambini, nessuno coperto in piu' del 2% dei campioni. ROSSO (__CPM_NO_G3784): almeno uno coperto in oltre il 30%. Uso: npm run viso-bimbi-3784 */
import { apri } from './braccia-passi-1610.mjs'; import './braccia-scene-3199.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const conta = `const P=window.__P1610;if(!P||!P.s||!P.c)return;const W=window.__K3784=window.__K3784||{n:0,B:{}};if(W.n++<30||W.n%3)return;const V=THREE.Vector3,g=x=>x.getWorldPosition(new V()),K=new Map();P.s.updateMatrixWorld(true);P.c.updateMatrixWorld(true);
P.s.traverseVisible(o=>{if(!o.isSkinnedMesh)return;const b={};for(const x of o.skeleton.bones)if(!b[x.name])b[x.name]=x;if(b.L_Hand&&b.Head&&!K.has(b.Head))K.set(b.Head,b);});
const cam=P.c.getWorldPosition(new V()),as=P.c.aspect,pr=v=>{const q=v.clone().project(P.c);return [q.x*as,q.y];};let i=0;
for(const b of K.values()){const h=g(b.Head);h.y+=0.09;const c=pr(h),t=pr(h.clone().add(new V(0,0.11,0))),R=Math.abs(t[1]-c[1]),D=h.distanceTo(cam);let su=0;for(const s of ['L_','R_']){const e=g(b[s+'Forearm']),m=g(b[s+'Hand']);for(let k=0;k<=10;k++){const p=e.clone().lerp(m,k/10*1.25),q=pr(p);if(p.distanceTo(cam)<D&&Math.hypot(q[0]-c[0],q[1]-c[1])<0.5*R)su=1;}}
const B=W.B[i]=W.B[i++]||[0,0];B[0]++;B[1]+=su;}`;
const srv = await startServer(), b = await launchBrowser();
const giro = async rosso => { let W = null; await apri(b, srv.address().port, 'scuola', { sec: 6, conta, flag: rosso ? ['__CPM_NO_G3784', '__CPM_NO_G3462B'/* il saluto del 3462 nasce gia' lontano dal viso */] : [], eti: '-3784' + (rosso ? 'r' : 'v'), pagina: async p => { const c = p.context(), q = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => window.__K3784).catch(() => null); return q(); }; } });
  return Object.values((W && W.B) || {}).filter(x => x[0] >= 30).map(x => Math.round(x[1] / x[0] * 100)); };
const [V, R] = await Promise.all([giro(0), giro(1)]); await b.close(); srv.close(); console.log('viso coperto, % dei campioni per bambino · verde', V.join(' '), '· rosso', R.join(' '));
const letto = V.length === 4 && R.length === 4, ok = letto && V.every(x => x <= 2) && R.some(x => x > 30);
console.log(ok ? '✅ viso-bimbi-3784: verde col verde, rosso col rosso' : `❌ viso-bimbi-3784${letto ? '' : ': non giudicato'}`); process.exit(ok ? 0 : 1);
