#!/usr/bin/env node
/* [giro 3117 · PO-3344] I TIFOSI SEDUTI AL RITIRO HANNO LE GAMBE FUORI DAI GRADONI. Orologio di scena fermo, corpi accesi: per gli otto tifosi seduti si
   misura, sulle ossa disegnate, quanto ginocchio, meta' polpaccio e tallone stanno davanti alla faccia del loro gradone (metri; negativo = dentro il cemento),
   e che il bacino resti sopra il sedile. Verde: polpaccio e tallone almeno 6 cm fuori, bacino almeno 8 cm dentro il bordo e al piu' 14 cm sopra il piano.
   Rosso (__CPM_NO_G3117): i talloni sono dentro. Uso: node ritiro-gradoni-3117.mjs. Uscita 0 = verde. */
import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const CONTA = `const P=window.__P1610,B=window.__B80,D=window.__CPM_R481_DBG;if(!P.s||!D||!D.S.tif701||!D.S.tif701.length)return;B.k=(B.k||0)+1;if(B.k%15)return;P.s.updateMatrixWorld(true);const G=B.g3117=B.g3117||{},v=new THREE.Vector3();
let box=B.box3117;if(!box){box=B.box3117=[];P.s.traverse(o=>{const g=o.isMesh&&o.geometry&&o.geometry.parameters;if(g&&g.width===1&&Math.abs(g.depth-8.4)<.01)box.push([o.position.x+.5,g.height]);});}
for(const u of D.S.tif701)if(u.sed){const o={};u.av.traverse(b=>{if(b.isBone&&!o[b.name])o[b.name]=new THREE.Vector3().setFromMatrixPosition(b.matrixWorld);});const K=box.slice().sort((a,b)=>Math.abs(a[1]-o.pelvis.y+.1)-Math.abs(b[1]-o.pelvis.y+.1))[0];if(!K)continue;const q=G[u.i]=G[u.i]||{pol:9,tal:9,bac:9,alt:0,n:0};q.n++;
for(const l of ['l','r']){v.copy(o['calf_'+l]).add(o['foot_'+l]).multiplyScalar(.5);q.pol=Math.min(q.pol,v.x-K[0]);q.tal=Math.min(q.tal,o['foot_'+l].x-K[0]);}q.bac=Math.min(q.bac,K[0]-o.pelvis.x);q.alt=Math.max(q.alt,o.pelvis.y-K[1]);}`;
const s = await startServer(), b = await launchBrowser(), una = flag => apri(b, s.address().port, 'ritiro', { dsf: 0.5, sec: 6, conta: CONTA, flag });
const [v, r] = (await Promise.all([una([]), una(['__CPM_NO_G3117'])])).map(x => { const L = Object.values(x.g3117 || {}), m = (k, f) => +f(...L.map(q => q[k])).toFixed(3); return { n: L.length, giri: L.length ? Math.min(...L.map(q => q.n)) : 0, pol: m('pol', Math.min), tal: m('tal', Math.min), bac: m('bac', Math.min), alt: m('alt', Math.max) }; });
await b.close(); s.close(); console.log('  verde', JSON.stringify(v)); console.log('  rosso', JSON.stringify(r));
if (v.n !== 8 || r.n !== 8 || v.giri < 3) { console.log('❌ ritiro-gradoni-3117: NON GIUDICATO'); process.exit(1); }
const ok = v.pol >= 0.06 && v.tal >= 0.06 && v.bac >= 0.08 && v.alt <= 0.14, ro = r.tal < 0;
console.log(`${ok && ro ? '✅' : '❌'} ritiro-gradoni-3117: verde ${ok} · rosso ${ro}`); process.exit(ok && ro ? 0 : 1);
