#!/usr/bin/env node
/* [giro 3295 · PO-3522] NEL PASSAGGIO LA GAMBA CARICA, COLPISCE E ACCOMPAGNA, E IL PALLONE PARTE DAL PIEDE. Partite vere, corpi accesi, 384x758: seme 452 terza azione (filtrante) e seme 455 sesta azione
   (uno-due). Misurato prima, sulle ossa disegnate, lungo la direzione del passaggio: la gamba andava solo avanti (filtrante: mai dietro il bacino), tornava giu' appena partito il pallone, e il pallone partiva a
   0,3-0,8 u dalla punta (uno-due: da sotto il bacino). Per ogni azione: `dietro` = quanto la punta del piede che calcia sta dietro il bacino nel caricamento; `scarto` = distanza orizzontale punta-pallone
   nell'ultimo fotogramma prima della partenza; `avanti` = punta davanti al bacino 0,10-0,14 s dopo. Verde: dietro >= 0,35, scarto <= 0,35, avanti >= 0,35 in tutte e due. Rosso (__CPM_NO_G3295): almeno una
   delle tre fuori soglia in tutte e due. Quattro filmati, due alla volta, ~2,5 min. CPM_CASI=0|1 per una sola azione. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const LETTORE = `(()=>{window.__RV3295=[];let sc=0,era=false,t0=0;const vesti=T=>{const O=T.WebGLRenderer;T.WebGLRenderer=function(p){const r=new O(p),R=r.render;r.render=function(s,c){const x=R.apply(this,arguments);
if(r.getRenderTarget()||!c||!c.isPerspectiveCamera||!window.__CPM_PHASE||!window.__CPM_G96)return x;const ris=window.__CPM_PHASE()==='hl_result';if(ris&&!era){sc++;t0=performance.now();}era=ris;const t=(performance.now()-t0)/1000;if(!ris||t>0.8||window.__RV3295.length>4000)return x;
const g=window.__CPM_G96();if(!g||!g.hw||!g.bw)return x;const P=v=>v.x!=null?[v.x,v.z]:[v[0],v[v.length-1]],H=P(g.hw),B=P(g.bw);let best=9,o1=null;
s.traverseVisible(o=>{if(!o.isSkinnedMesh||!o.skeleton)return;const q=o.userData.__g3295||(o.userData.__g3295=['pelvis','ball_r','ball_l'].map(n=>o.skeleton.bones.find(b=>b.name===n)));if(q.some(b=>!b))return;const v=q.map(b=>{const e=b.matrixWorld.elements;return[+e[12].toFixed(3),+e[14].toFixed(3)]}),d=Math.hypot(v[0][0]-H[0],v[0][1]-H[1]);if(d<best){best=d;o1=v}});
let e='';try{const q=window.__CPM_TIMELINE().filter(o=>JSON.stringify(o).includes('ActionResolved'));e=JSON.stringify(q[q.length-1]||'').slice(0,320)}catch(_){}
if(o1)window.__RV3295.push([sc,+t.toFixed(3),+B[0].toFixed(3),+B[1].toFixed(3),o1,/"hlType":"pass"/.test(e)?1:0]);return x};return r};T.WebGLRenderer.prototype=O.prototype};const w=()=>window.THREE&&window.THREE.WebGLRenderer&&window.THREE.SkinnedMesh?vesti(window.THREE):setTimeout(w,5);w()})();`;
const CASI = [['452', '3'], ['455', '6']].filter((_, i) => process.env.CPM_CASI == null || String(i) === process.env.CPM_CASI);
const gira = (c, rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gp3295-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: c[0], CPM_HL: c[1], CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_TETTO: '200000', CPM_ARRAY: '__RV3295', CPM_FLAGS: rosso ? '__CPM_NO_G3295' : '' } });
  p.on('exit', k => { let A = null; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); if (k || !A) return fine(null);
    const D = A.filter(r => r[5]), u = D.length ? D[D.length - 1][0] : -1, F = D.filter(r => r[0] === u); if (F.length < 15) return fine(null);
    /* la partenza: primo passo del pallone oltre 9 u/s, dopo 0,2 s */
    const i = F.findIndex((r, j) => j > 0 && r[1] > 0.2 && Math.hypot(r[2] - F[j - 1][2], r[3] - F[j - 1][3]) > 9 * (r[1] - F[j - 1][1])); if (i < 4 || !F[i + 2]) return fine(null);
    const a = F[i - 1], b = F[i + 2], L = Math.hypot(b[2] - a[2], b[3] - a[3]), dx = (b[2] - a[2]) / L, dz = (b[3] - a[3]) / L;
    const av = (r, k) => (r[4][k][0] - r[4][0][0]) * dx + (r[4][k][1] - r[4][0][1]) * dz; const kk = av(b, 1) >= av(b, 2) ? 1 : 2;/* il piede che calcia e' quello davanti dopo la partenza */
    const dopo = F.filter(r => r[1] >= a[1] + 0.1 && r[1] <= a[1] + 0.14); if (!dopo.length) return fine(null);
    fine({ dietro: +Math.max(...F.slice(0, i).map(r => -av(r, kk))).toFixed(2), scarto: +Math.hypot(a[4][kk][0] - a[2], a[4][kk][1] - a[3]).toFixed(2), avanti: +Math.min(...dopo.map(r => av(r, kk))).toFixed(2) }); }); });
const buono = m => m.dietro >= 0.35 && m.scarto <= 0.35 && m.avanti >= 0.35, g = [];
for (const c of CASI) { const [v, r] = await Promise.all([gira(c, 0), gira(c, 1)]); console.log(`seme ${c[0]} azione ${c[1]}: verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) g.push('seme ' + c[0] + ' non giudicato'); else { if (!buono(v)) g.push('seme ' + c[0] + ': gamba o pallone fuori posto'); if (buono(r)) g.push('seme ' + c[0] + ': il rosso non separa'); } }
console.log(g.length ? '❌ gamba-passaggio-3295 ROSSO: ' + g.join(' · ') : '✅ gamba-passaggio-3295: la gamba carica, colpisce e accompagna'); process.exit(g.length ? 1 : 0);
