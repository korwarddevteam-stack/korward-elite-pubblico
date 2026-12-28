#!/usr/bin/env node
/* [giri 3423-3424 · PO-3650, PO-3651] GOL DEL COMPAGNO SUL CROSS DELL'EROE: CHI SEGNA ESULTA, ED E' QUELLO SCRITTO SUL CARTELLO.
   Il marcatore veniva dimenticato appena il pallone entrava e restava fermo a braccia basse; senza un compagno nominato dal motore il nome del cartello usciva a sorte dalla rosa.
   Partite vere a passo fisso (film-1700): seme 494 momento 7 (cross) e seme 495 momento 6 (punizione in area). Testimone __CPM_MAR3423.
   alza = secondi di festa prima che le braccia siano su (peso >= 0,5). Verde: <= 0,6 s e, sulla punizione, stesso nome in campo e sul cartello. Rosso (__CPM_NO_G3423, __CPM_NO_G3424): braccia mai su, nome diverso.
   Nessuna festa del compagno = non giudicato = rosso. */
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const film = (seme, hl, rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'me3423-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: '7', CPM_OGNI: '9999', CPM_W: '206', CPM_H: '400', CPM_TETTO: '260000',
    CPM_ARRAY: '__CPM_MAR3423', CPM_INIT: 'window.__CPM_MAR3423=[]', CPM_FLAGS: rosso ? '__CPM_NO_G3423=1,__CPM_NO_G3424=1' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const k = A.length ? A[A.length - 1][1] : null, F = A.filter(a => a[1] === k), su = F.find(a => a[3] >= 0.5);
    const r = F.length < 20 ? null : { seme, n: F.length, alza: su ? su[0] : null, campo: F[F.length - 1][2], cartello: F[F.length - 1][4] }; console.log(`${rosso ? 'rosso' : 'verde'} ${JSON.stringify(r)}`); ok(r); }); });
const g = [], [v7, r7] = await Promise.all([film('494', '7', 0), film('494', '7', 1)]), [v6, r6] = await Promise.all([film('495', '6', 0), film('495', '6', 1)]);
if (!v7 || !r7 || !v6 || !r6) g.push('non giudicato: nessuna festa del compagno');
else { for (const v of [v7, v6]) if (v.alza == null || v.alza > 0.6) g.push(`verde ${v.seme}: braccia su a ${v.alza}`); if (v6.campo !== v6.cartello) g.push(`verde: segna ${v6.campo}, cartello ${v6.cartello}`);
  if (r7.alza != null || r6.alza != null) g.push('il rosso non separa: braccia su'); if (r6.campo === r6.cartello) g.push('il rosso non separa: stesso nome'); }
console.log(g.length ? '❌ marcatore-esulta-3423 ROSSO: ' + g.join(' · ') : '✅ marcatore-esulta-3423: chi segna sul cross esulta ed e\' quello del cartello'); process.exit(g.length ? 1 : 0);
