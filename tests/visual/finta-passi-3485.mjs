#!/usr/bin/env node
/* [giro 3485 · PO-3712] FINITA LA FINTA, LE GAMBE RIPARTONO. Partita vera, corpi accesi, 384x758, seme 505, azioni 4 e 7 («Finta e tiro»). Prima, data la spinta laterale, il corpo si spostava a 3-4,5 u/s
   con le gambe unite sull'ultima posa della clip fino al tiro. Dalle ossa disegnate, fra il 70% della clip della finta e il gesto del tiro: `striscia` = metri di scena percorsi con quella posa addosso
   (strada per peso della clip); `passo` = secondi coi piedi a meno di 0,4 u l'uno dall'altro mentre il corpo va a piu' di 2 u/s; `finta` = peso massimo della clip prima del 70% (la finta si vede ancora);
   Misurato: striscia 0,12-0,13 contro 0,40-0,47, passo 0,07-0,13 contro 0,20-0,26. `tiro` = istante in cui parte il gesto del tiro, uguale nei due bracci entro 0,08 s. Rosso: __CPM_NO_G3485. Quattro filmati, due alla volta, ~2 min; un filmato senza la scena si ripete una volta sola. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const CASI = [['505', '7'], ['505', '4']].filter((_, i) => process.env.CPM_CASI == null || String(i) === process.env.CPM_CASI);
const INIT = `(()=>{window.__T3485=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();
if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}if(ph==='hl_result'){const a=window.__CPM_AV1029().find(q=>q&&q.proc&&q.proc._isHero),h=a.root.position,P=k=>{let o=null;a.root.traverse(q=>{if(!o&&q.isBone&&q.name===k)o=q});const e=o.matrixWorld.elements;return [e[12],e[14]]},l=P('foot_l'),d=P('foot_r');
const c=(a.mx._actions||[]).find(q=>/^finta/.test(q.getClip().name)&&q.isRunning()&&q._effectiveWeight>0.01);
window.__T3485.push([sc,+((n-t0)/1000).toFixed(3),h.x,h.z,Math.hypot(l[0]-d[0],l[1]-d[1]),c?c._effectiveWeight:0,c?c.time/c.getClip().duration:-1,a._gName||'']);}}catch(e){}return r;});})();`;
const gira = (c, rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fp3485-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: INIT, CPM_OUT: dir, CPM_SEME: c[0], CPM_HL: c[1], CPM_POLITICA: '7', CPM_OGNI: '9999', CPM_W: '384', CPM_H: '758', CPM_TETTO: '200000', CPM_ARRAY: '__T3485', CPM_FLAGS: rosso ? '__CPM_NO_G3485' : '' } });
  p.on('exit', k => { let A = null; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); if (k || !A) return fine(null);
    const F = []; for (const r of A) if (r[0] === +c[1] && (!F.length || r[1] > F[F.length - 1][1])) F.push(r);
    const i0 = F.findIndex(r => r[6] >= 0.7), i1 = F.findIndex((r, i) => i > i0 && /kick|volley/.test(r[7])); if (i0 < 1 || i1 < i0 + 4) return fine(null);
    let striscia = 0, passo = 0; for (let i = i0 + 1; i <= i1; i++) { const a = F[i - 1], b = F[i], dt = b[1] - a[1], d = Math.hypot(b[2] - a[2], b[3] - a[3]); striscia += d * b[5]; if (b[4] < 0.4 && d / dt > 2) passo += dt; }
    fine({ striscia: +striscia.toFixed(2), passo: +passo.toFixed(2), finta: +Math.max(...F.slice(0, i0).map(r => r[5])).toFixed(2), tiro: +F[i1][1].toFixed(2) }); }); });
const g = [];
for (const c of CASI) { let [v, r] = await Promise.all([gira(c, 0), gira(c, 1)]); if (!v) v = await gira(c, 0); if (!r) r = await gira(c, 1); console.log(`seme ${c[0]} azione ${c[1]}: verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  const n = 'azione ' + c[1]; if (!v || !r) { g.push(n + ' non giudicata'); continue; }
  if (v.striscia > 0.25) g.push(n + ': scivola ancora nella posa della finta'); if (v.finta < 0.9) g.push(n + ': la finta non si vede piu\''); if (Math.abs(v.tiro - r.tiro) > 0.08) g.push(n + ': il tiro ha cambiato tempo');
  if (r.striscia < 0.33) g.push(n + ': il rosso non separa'); }
console.log(g.length ? '❌ finta-passi-3485 ROSSO: ' + g.join(' · ') : '✅ finta-passi-3485: finita la finta l\'eroe riparte a passi'); process.exit(g.length ? 1 : 0);
