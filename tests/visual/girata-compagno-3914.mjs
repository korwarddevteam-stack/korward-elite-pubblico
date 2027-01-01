#!/usr/bin/env node
/* [giro 3914 · PO-4141] CHI RICEVE SPALLE ALLA PORTA SI GIRA COL PALLONE, POI CALCIA. Partita vera a passo fisso, seme 1001 hl 3 (assist riuscito per Olivares, 164 gradi da girare).
   Misura sul corpo disegnato, dal momento in cui il pallone gli arriva addosso (sotto 1 u) a quando parte: gradi gia' girati quando si monta il calcio · quota del piede piu' basso (sospeso
   sul prato se alta) · distanza massima del pallone durante la girata. Soglie dalla prima misura. Rosso __CPM_NO_G3914. Si ripete al massimo una volta. ~1,5 min.
   [giro 3948] la girata vera (girata-vera-3948) e' spenta nei due bracci: qui si giudica quella di riserva. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__GC14=[];let sc=0,pf='',t0=0,M=null;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'&&sc===3){const b=window.__CPM_G96().bw;if(!M){let d=1;for(const q of window.__CPM_AV1029()){if(!q||!q.proc||q._team==='away'||q._isGk||q.proc._isHero)continue;const e=Math.hypot(q.root.position.x-b[0],q.root.position.z-b[2]);if(e<d){d=e;M=q;}}}
if(M){const y=o=>o.matrixWorld.elements[13];window.__GC14.push([(n-t0)/1000,M._gName||0,M.root.rotation.y,Math.min(y(M._footL),y(M._footR)),Math.hypot(M.root.position.x-b[0],M.root.position.z-b[2]),M.proc._nf||0]);}}}catch(e){}return r;});})();`;
const film = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gc3914-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '1001', CPM_HL: '3', CPM_POLITICA: 'assist', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_TETTO: '300000', CPM_ARRAY: '__GC14', CPM_FLAGS: '__CPM_NO_G3948,__CPM_NO_G3949=1' + (rosso ? ',__CPM_NO_G3914' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const k = S.findIndex(r => String(r[1]).split('~')[0] === 'kick'); if (k < 2) return fine({ n: S.length });
    let g = 0, alto = 0, lon = 0, ultimo = 0; const w = a => Math.atan2(Math.sin(a), Math.cos(a)); for (let i = 1; i <= k; i++) { g += w(S[i][2] - S[i - 1][2]); alto = Math.max(alto, S[i][3]); lon = Math.max(lon, S[i][4]); }
    for (let i = k + 1; i < S.length && S[i][4] < 1.5; i++) ultimo += w(S[i][2] - S[i - 1][2]);
    fine({ n: S.length, chi: S[0][5], secondi: +(S[k][0] - S[0][0]).toFixed(2), girati: Math.round(Math.abs(g) * 57.3), nelCalcio: Math.round(Math.abs(ultimo) * 57.3), piede: +alto.toFixed(2), pallone: +lon.toFixed(2) }); }); });
const giro = async () => { const [v, r] = await Promise.all([film(0), film(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`); const g = [];
  if (!v.chi || !r.chi) g.push('non giudicato: nessun compagno riceve e calcia'); else { V(v, g); if (R(r)) g.push('il rosso non separa'); } return g; };
const V = (v, g) => { if (v.girati < 100) g.push(`al calcio ha girato solo ${v.girati} gradi`); if (v.nelCalcio > 45) g.push(`gira ancora ${v.nelCalcio} gradi mentre calcia`); if (v.piede > 0.2) g.push(`corpo sospeso, piede a ${v.piede} u`); if (v.pallone > 1.1) g.push(`pallone a ${v.pallone} u`); };
const R = r => r.girati >= 60;
let g = await giro(); if (g.length) { console.log('ripeto una volta: ' + g.join(' · ')); g = await giro(); }
console.log(g.length ? '❌ girata-compagno-3914 ROSSO: ' + g.join(' · ') : '✅ girata-compagno-3914: si gira col pallone vicino e i piedi sul prato, poi calcia'); process.exit(g.length ? 1 : 0);
