#!/usr/bin/env node
/* [giro 3377 · PO-3604] IL TOCCO DI UN COMPAGNO VICINO NON E' UN CAMPANILE. Partita vera a passo fisso, corpi accesi, 384x758: seme 481 hl 6 «Controllo e tiro fermo», il compagno e' a 4,6 u.
   Legge la quota piu' alta del pallone DISEGNATO nei primi 0,8 s dopo la scelta. Prima 5,1 u. Verde: fra 1,5 e 3,2 u (si alza ancora, e' una giocata su pallone alto), e poi arriva al piede.
   Confronto: seme 478 hl 6, cross da 24 u, la parabola resta quella piena (oltre 4,5 u). Rosso: __CPM_NO_G3377. ~2 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__RV3377=[];let sc=0,pf='',t0=0;const wrap=T=>{const O=T.WebGLRenderer;T.WebGLRenderer=function(p){const r=new O(p),R=r.render;r.render=function(s,c){const x=R.apply(this,arguments);
if(r.getRenderTarget()||!c||!c.isPerspectiveCamera||!window.__CPM_PHASE||!window.__CPM_G96)return x;let ph='';try{ph=window.__CPM_PHASE()}catch(e){}if(ph!==pf){if(ph==='hl_intro')sc++;if(ph==='hl_result')t0=performance.now();pf=ph;}if(ph!=='hl_result')return x;
const t=(performance.now()-t0)/1000;if(t>1.5)return x;let g;try{g=window.__CPM_G96()}catch(e){return x}if(!g||!g.bw)return x;const b=g.bw;window.__RV3377.push([sc,+t.toFixed(3),b.x!=null?b.y:b[1]]);return x;};return r;};T.WebGLRenderer.prototype=O.prototype;};
const p=()=>{if(window.THREE&&window.THREE.WebGLRenderer&&window.THREE.SkinnedMesh)wrap(window.THREE);else setTimeout(p,5)};p();})();`;
const gira = (seme, hl, rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cv3377-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_TETTO: '200000', CPM_ARRAY: '__RV3377', CPM_FLAGS: rosso ? '__CPM_NO_G3377' : '' } });
  p.on('exit', k => { let A = null; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); if (k || !A || !A.length) return fine(null);
    const u = Math.max(...A.map(r => r[0])), F = A.filter(r => r[0] === u); if (F.length < 20) return fine(null); if (process.env.CPM_VEDI) console.log(seme, rosso ? 'rosso' : 'verde', F.slice(0, 22).map(r => r[2].toFixed(1)).join(' '));
    if (F[0][2] > 1) return fine(null); const alta = Math.max(...F.filter(r => r[1] <= 0.8).map(r => r[2])), giu = F.some(r => r[1] > 0.4 && r[2] < 0.7);
    fine({ alta: +alta.toFixed(2), giu }); }); });
const [v, r, lungo] = await Promise.all([gira('481', '6', 0), gira('481', '6', 1), gira('478', '6', 0)]); console.log(`vicino verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)} · cross lungo ${JSON.stringify(lungo)}`);
const g = []; if (!v || !r || !lungo) g.push('non giudicato'); else { if (v.alta > 3.2) g.push('il pallone vicino sale come un campanile'); if (v.alta < 1.5) g.push('il pallone vicino non si alza'); if (!v.giu) g.push('il pallone non arriva al piede'); if (lungo.alta < 4.5) g.push('il cross lungo si e\' abbassato'); if (r.alta < 4.5) g.push('il rosso non separa'); }
console.log(g.length ? '❌ campanile-vicino-3377 ROSSO: ' + g.join(' · ') : '✅ campanile-vicino-3377: da vicino il pallone si alza poco, da lontano resta la parabola piena'); process.exit(g.length ? 1 : 0);
