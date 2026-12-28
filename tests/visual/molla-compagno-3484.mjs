#!/usr/bin/env node
/* [giro 3484 · PO-3711] IL COMPAGNO CHE SEGNA DI TESTA HA LA MOLLA. Partite vere, corpi accesi, 384x758: seme 494 settima azione e seme 503 sesta azione. Prima il compagno passava da terra a mezzo metro
   senza piegarsi e toccava terra con le gambe dritte. Dal testimone __CPM_T3484 (ossa disegnate): `carico` = di quanto scende la testa negli ultimi 0,4 s del cross; `atterra` = di quanto scende dopo aver
   toccato terra; `piede` = quota massima del piede piu' basso durante l'ammortizzo (il corpo non resta per aria); `salto` = quota massima della testa, uguale nei due bracci entro 0,03 u.
   Rosso: __CPM_NO_G3484. Quattro filmati, due alla volta, ~3 min. Un filmato senza la scena (capita al primo dopo una build) si ripete una volta sola. CPM_CASI=0|1 per una sola azione. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const CASI = [['494', '7'], ['503', '6']].filter((_, i) => process.env.CPM_CASI == null || String(i) === process.env.CPM_CASI);
const gira = (c, rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mc3484-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: 'window.__CPM_T3484=[]', CPM_OUT: dir, CPM_SEME: c[0], CPM_HL: c[1], CPM_POLITICA: '7', CPM_OGNI: '9999', CPM_W: '384', CPM_H: '758', CPM_TETTO: '200000', CPM_ARRAY: '__CPM_T3484', CPM_FLAGS: rosso ? '__CPM_NO_G3484' : '' } });
  p.on('exit', k => { let A = null; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); if (k || !A) return fine(null);
    /* l'ultima incornata: dalla riga in cui comincia l'attesa del cross */
    let i0 = -1; A.forEach((r, i) => { if (r[3] > 0.3 && !(i && A[i - 1][3] > 0.3 && A[i - 1][1] === r[1])) i0 = i; }); if (i0 < 0) return fine(null);
    const F = A.slice(i0).filter(r => r[1] === A[i0][1] && r[0] <= A[i0][0] + 1.8), te = F.map(r => r[7]), im = te.indexOf(Math.max(...te.slice(0, 40)));
    const prima = F.slice(0, im).filter(r => r[3] > 0.18), at = F.findIndex((r, i) => i > im && r[5] < 0.1); if (prima.length < 4 || at < 0) return fine(null);
    const dopo = F.slice(at).filter(r => r[0] <= F[at][0] + 0.32 && r[2] !== 'lift'), ritto = Math.max(...F.slice(at).filter(r => r[0] <= F[at][0] + 0.7 && r[2] !== 'lift').map(r => r[7]).slice(-6)); if (dopo.length < 5) return fine(null);
    fine({ chi: A[i0][1], carico: +(te[0] - Math.min(...prima.map(r => r[7]))).toFixed(2), salto: +te[im].toFixed(3), atterra: +(ritto - Math.min(...dopo.map(r => r[7]))).toFixed(2), piede: +Math.max(...dopo.map(r => r[5])).toFixed(2) }); }); });
const g = [];
for (const c of CASI) { let [v, r] = await Promise.all([gira(c, 0), gira(c, 1)]); if (!v) v = await gira(c, 0); if (!r) r = await gira(c, 1); console.log(`seme ${c[0]} azione ${c[1]}: verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) { g.push('seme ' + c[0] + ' non giudicato'); continue; }
  if (v.carico < 0.10) g.push('seme ' + c[0] + ': stacca senza caricare'); if (v.atterra < 0.13) g.push('seme ' + c[0] + ': atterra rigido'); if (v.piede > 0.13) g.push('seme ' + c[0] + ': ammortizza per aria'); if (Math.abs(v.salto - r.salto) > 0.03) g.push('seme ' + c[0] + ': il salto e\' cambiato');
  if (r.carico > 0.06 || r.atterra > 0.07) g.push('seme ' + c[0] + ': il rosso non separa'); }
console.log(g.length ? '❌ molla-compagno-3484 ROSSO: ' + g.join(' · ') : '✅ molla-compagno-3484: si carica, salta uguale, ammortizza'); process.exit(g.length ? 1 : 0);
