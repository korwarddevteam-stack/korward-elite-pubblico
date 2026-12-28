#!/usr/bin/env node
/* [giro 3347 · PO-3574] CHI E' SALTATO SI GIRA E RINCORRE SUBITO. Partite vere a passo fisso, 384x758: seme 473 prima azione e seme 468 terza azione (intervento in piedi perso, l'avversario passa a ~0,53 s).
   Prima l'eroe restava piantato a braccia aperte e correva solo da 1,2 s. `presto` = strada dell'eroe fra 0,6 e 1,2 s; `tutta` = strada fra 0,6 e 2,1 s; `picco` = velocita' massima (deve restare quella di un
   uomo, sotto 9,8 u/s). Rosso: __CPM_NO_G3347. Quattro filmati, due alla volta. CPM_CASI=0|1 per una sola azione. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const LETTORE = `(()=>{window.__RV3347=[];let sc=0,era=false,t0=0;const vesti=T=>{const O=T.WebGLRenderer;T.WebGLRenderer=function(p){const r=new O(p),R=r.render;r.render=function(s,c){const x=R.apply(this,arguments);
if(r.getRenderTarget()||!c||!c.isPerspectiveCamera||!window.__CPM_PHASE||!window.__CPM_G96)return x;const ris=window.__CPM_PHASE()==='hl_result';if(ris&&!era){sc++;t0=performance.now();}era=ris;const t=(performance.now()-t0)/1000;if(!ris||t>2.4||window.__RV3347.length>4000)return x;
const g=window.__CPM_G96();if(!g||!g.hw)return x;const v=g.hw,H=v.x!=null?[v.x,v.z]:[v[0],v[v.length-1]];let h=0;try{const q=window.__CPM_TIMELINE().filter(o=>JSON.stringify(o).includes('ActionResolved')),j=JSON.stringify(q[q.length-1]||'');h=/"hlType":"tackle"/.test(j)&&/"ok":false/.test(j)?1:0}catch(_){}
window.__RV3347.push([sc,+t.toFixed(3),+H[0].toFixed(3),+H[1].toFixed(3),h]);return x};return r};T.WebGLRenderer.prototype=O.prototype};const w=()=>window.THREE&&window.THREE.WebGLRenderer&&window.THREE.SkinnedMesh?vesti(window.THREE):setTimeout(w,5);w()})();`;
const CASI = [['473', '1', 'through'], ['468', '3', '7']].filter((_, i) => process.env.CPM_CASI == null || String(i) === process.env.CPM_CASI);
const gira = (c, rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bp3347-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: c[0], CPM_HL: c[1], CPM_POLITICA: c[2], CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_TETTO: '200000', CPM_ARRAY: '__RV3347', CPM_FLAGS: rosso ? '__CPM_NO_G3347' : '' } });
  p.on('exit', k => { let A = null; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); if (k || !A) return fine(null);
    const D = A.filter(r => r[4]), u = D.length ? D[D.length - 1][0] : -1, F = D.filter(r => r[0] === u); if (F.length < 40) return fine(null);
    const m = (a, b) => { const L = F.filter(r => r[1] >= a && r[1] <= b), p = L[0], q = L[L.length - 1]; return p ? +Math.hypot(q[2] - p[2], q[3] - p[3]).toFixed(2) : 0; };
    let pic = 0; for (let i = 3; i < F.length; i++) { const d = F[i][1] - F[i - 3][1]; if (d > 0.05) pic = Math.max(pic, Math.hypot(F[i][2] - F[i - 3][2], F[i][3] - F[i - 3][3]) / d); }
    fine({ presto: m(0.6, 1.2), tutta: m(0.6, 2.1), picco: +pic.toFixed(1) }); }); });
const g = [];
for (const c of CASI) { const [v, r] = await Promise.all([gira(c, 0), gira(c, 1)]); console.log(`seme ${c[0]} azione ${c[1]}: verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) { g.push('seme ' + c[0] + ' non giudicato'); continue; }
  if (v.presto < 2.2) g.push('seme ' + c[0] + ': resta piantato'); if (v.tutta < 7) g.push('seme ' + c[0] + ': si ferma a meta\''); if (v.picco > 9.8) g.push('seme ' + c[0] + ': corre troppo');
  if (r.presto > 1.5) g.push('seme ' + c[0] + ': il rosso non separa'); }
console.log(g.length ? '❌ battuto-parte-3347 ROSSO: ' + g.join(' · ') : '✅ battuto-parte-3347: saltato, si gira e rincorre subito'); process.exit(g.length ? 1 : 0);
