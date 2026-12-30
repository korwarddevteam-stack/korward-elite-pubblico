#!/usr/bin/env node
/* [giro 3346 · PO-3573] IL COLPO DI TESTA HA LA MOLLA. Partite vere, corpi accesi, 384x758: seme 469 sesta azione (il cross arriva subito) e seme 470 seconda azione (il cross arriva dopo). Prima l'eroe
   aspettava impalato, staccava senza piegarsi e toccava terra con le gambe dritte. Dalle ossa disegnate, rispetto al primo fotogramma: `attesa` = quanto salgono le mani mentre aspetta il cross;
   `carico` = quanto scende la testa prima dello stacco; `atterra` = quanto scende nel mezzo secondo dopo aver toccato terra; `salto` = quota massima della testa. Rosso: __CPM_NO_G3346.
   Il salto deve restare quello del braccio rosso (entro 0,03 u). Quattro filmati, due alla volta, ~3 min. CPM_CASI=0|1 per una sola azione. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const LETTORE = `(()=>{window.__RV3346=[];let sc=0,era=false,t0=0;const vesti=T=>{const O=T.WebGLRenderer;T.WebGLRenderer=function(p){const r=new O(p),R=r.render;r.render=function(s,c){const x=R.apply(this,arguments);
if(r.getRenderTarget()||!c||!c.isPerspectiveCamera||!window.__CPM_PHASE||!window.__CPM_G96)return x;const ris=window.__CPM_PHASE()==='hl_result';if(ris&&!era){sc++;t0=performance.now();}era=ris;const t=(performance.now()-t0)/1000;if(!ris||t>2.6||window.__RV3346.length>4000)return x;
const g=window.__CPM_G96();if(!g||!g.hw)return x;const v=g.hw,H=v.x!=null?[v.x,v.z]:[v[0],v[v.length-1]];let best=9,o1=null;
s.traverseVisible(o=>{if(!o.isSkinnedMesh||!o.skeleton)return;const q=o.userData.__g3346||(o.userData.__g3346=['head','hand_l','hand_r','foot_l','foot_r'].map(n=>o.skeleton.bones.find(b=>b.name===n)));if(q.some(b=>!b))return;const e=q[0].matrixWorld.elements,d=Math.hypot(e[12]-H[0],e[14]-H[1]);if(d<best){best=d;o1=q.map(b=>+b.matrixWorld.elements[13].toFixed(3));}});
let h=0;try{const q=window.__CPM_TIMELINE().filter(o=>JSON.stringify(o).includes('ActionResolved'));h=/"hlType":"header"/.test(JSON.stringify(q[q.length-1]||''))?1:0}catch(_){}
if(o1)window.__RV3346.push([sc,+t.toFixed(3),o1,h]);return x};return r};T.WebGLRenderer.prototype=O.prototype};const w=()=>window.THREE&&window.THREE.WebGLRenderer&&window.THREE.SkinnedMesh?vesti(window.THREE):setTimeout(w,5);w()})();`;
const CASI = [['469', '6'], ['470', '2']].filter((_, i) => process.env.CPM_CASI == null || String(i) === process.env.CPM_CASI);
const gira = (c, rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mt3346-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: c[0], CPM_HL: c[1], CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_TETTO: '200000', CPM_ARRAY: '__RV3346', CPM_FLAGS: rosso ? '__CPM_NO_G3346' : '' } });
  p.on('exit', k => { let A = null; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); if (k || !A) return fine(null);
    const D = A.filter(r => r[3]), u = D.length ? D[D.length - 1][0] : -1, F = D.filter(r => r[0] === u); if (F.length < 40) return fine(null);
    const te = F.map(r => r[2][0]), pie = F.map(r => Math.min(r[2][3], r[2][4])), t = F.map(r => r[1]), b = te[0], im = te.indexOf(Math.max(...te)); let st = im; while (st > 0 && pie[st - 1] - pie[0] > 0.06) st--;
    let at = im; while (at < F.length - 1 && pie[at] - pie[0] > 0.10) at++;/* [giro 3942] 0,10 e non 0,06: sul seme 469 l'eroe tocca terra e corre subito sulla ribattuta, il piede della corsa (0,07-0,16) spostava l'«atterraggio» 0,6 s dopo quello vero */ if (st < 5 || at > F.length - 6) return fine(null);
    const dopo = te.filter((_, i) => i >= at && t[i] <= t[at] + 0.5), prima = te.slice(0, st), mani = F.slice(0, st).filter(r => r[1] < 0.35).map(r => (r[2][1] + r[2][2]) / 2);
    fine({ stacco: +t[st].toFixed(2), attesa: +(Math.max(...mani) - mani[0]).toFixed(2), carico: +(b - Math.min(...prima)).toFixed(2), salto: +(te[im]).toFixed(3), terra: +t[at].toFixed(2), atterra: +(b - Math.min(...dopo)).toFixed(2) }); }); });
const g = [];
for (const c of CASI) { const [v, r] = await Promise.all([gira(c, 0), gira(c, 1)]); console.log(`seme ${c[0]} azione ${c[1]}: verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) { g.push('seme ' + c[0] + ' non giudicato'); continue; }
  if (v.carico < 0.12) g.push('seme ' + c[0] + ': stacca senza caricare'); if (v.atterra < 0.09) g.push('seme ' + c[0] + ': atterra rigido'); if (Math.abs(v.salto - r.salto) > 0.03) g.push('seme ' + c[0] + ': il salto e\' cambiato');
  if (r.carico > 0.07 || r.atterra > 0.06) g.push('seme ' + c[0] + ': il rosso non separa'); if (c[0] === '470' && !(v.attesa >= 0.15 && r.attesa <= 0.1)) g.push('seme 470: attesa ' + v.attesa + ' contro ' + r.attesa); }
console.log(g.length ? '❌ molla-testa-3346 ROSSO: ' + g.join(' · ') : '✅ molla-testa-3346: aspetta sulle gambe, si carica, ammortizza'); process.exit(g.length ? 1 : 0);
