#!/usr/bin/env node
/* [giro 3376 · PO-3603] IL PALLONE ALTO SCENDE, NON PIOMBA. Partite vere a passo fisso, corpi accesi, 384x758: seme 477 hl 4 «Cross basso teso», seme 478 hl 5 «Rientra e tira».
   Legge il pallone DISEGNATO dopo la scelta: secondi per passare dalla quota iniziale (4-5 u) sotto 0,6 u, prima volta. Prima 0,13-0,17 s. Verde: almeno 0,25 s, e il pallone arriva comunque a terra entro 0,6 s;
   nessun passo oltre 1,2 u a fotogramma mentre scende. Rosso: __CPM_NO_G3376. ~2 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__RV3376=[];let sc=0,pf='',t0=0;const wrap=T=>{const O=T.WebGLRenderer;T.WebGLRenderer=function(p){const r=new O(p),R=r.render;r.render=function(s,c){const x=R.apply(this,arguments);
if(r.getRenderTarget()||!c||!c.isPerspectiveCamera||!window.__CPM_PHASE||!window.__CPM_G96)return x;let ph='';try{ph=window.__CPM_PHASE()}catch(e){}if(ph!==pf){if(ph==='hl_intro')sc++;if(ph==='hl_result')t0=performance.now();pf=ph;}if(ph!=='hl_result')return x;
const t=(performance.now()-t0)/1000;if(t>1.5)return x;let g;try{g=window.__CPM_G96()}catch(e){return x}if(!g||!g.bw)return x;const b=g.bw;window.__RV3376.push([sc,+t.toFixed(3),b.x!=null?b.y:b[1]]);return x;};return r;};T.WebGLRenderer.prototype=O.prototype;};
const p=()=>{if(window.THREE&&window.THREE.WebGLRenderer&&window.THREE.SkinnedMesh)wrap(window.THREE);else setTimeout(p,5)};p();})();`;
const gira = (seme, hl, rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ps3376-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_TETTO: '200000', CPM_ARRAY: '__RV3376', CPM_FLAGS: rosso ? '__CPM_NO_G3376' : '' } });
  p.on('exit', k => { let A = null; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); if (k || !A || !A.length) return fine(null);
    const u = Math.max(...A.map(r => r[0])), F = A.filter(r => r[0] === u); if (F.length < 20) return fine(null); if (process.env.CPM_VEDI) console.log(seme, rosso ? 'rosso' : 'verde', F.slice(0, 22).map(r => r[2].toFixed(1)).join(' '));
    if (F[0][2] < 2.5) return fine(null); const g = F.findIndex(r => r[2] < 0.6); if (g < 0) return fine({ tempo: 9, passo: 9 });
    fine({ tempo: +(F[g][1] - F[0][1]).toFixed(2), passo: +Math.max(...F.slice(1, g + 1).map((r, i) => F[i][2] - r[2])).toFixed(2) }); }); });
const g = []; for (const [s, h] of [['477', '4'], ['478', '5']]) { const [v, r] = await Promise.all([gira(s, h, 0), gira(s, h, 1)]); console.log(`seme ${s} hl ${h}: verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) { g.push(s + ' non giudicato'); continue; } if (v.tempo < 0.25) g.push(s + ': il pallone piomba'); if (v.tempo > 0.6) g.push(s + ': il pallone resta in aria'); if (v.passo > 1.2) g.push(s + ': il pallone scatta'); if (r.tempo > 0.2) g.push(s + ': il rosso non separa'); }
console.log(g.length ? '❌ pallone-scende-3376 ROSSO: ' + g.join(' · ') : '✅ pallone-scende-3376: il pallone alto scende con calma fino al piede'); process.exit(g.length ? 1 : 0);
