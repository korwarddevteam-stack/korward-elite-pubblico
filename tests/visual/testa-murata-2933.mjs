#!/usr/bin/env node
/* [giro 2933 · PO-3160] GUARDIANO: IL COLPO DI TESTA CHE FINISCE ADDOSSO AL DIFENSORE PARTE DECISO. Partite vere: seme 890, quinta azione, e seme 887, quinta azione (di testa, murati).
   Testimone __CPM_G2847 (strada fatta, lunghezza del volo, tempo visto): velocita' vista nel primo quarto del volo e nell'ultimo.
   Verde: primo quarto almeno 6 u/s e mai piu' lento dell'ultimo di oltre un quinto. Rosso (__CPM_NO_G2933, col rallentatore di prima del giro 3698): parte sotto 5,5 u/s e accelera di oltre la meta'.
   [giro 3136] il rosso spegne anche il 2959 (rallentatore graduale), che da solo copriva il difetto: con lui acceso il pallone non accelera piu' nemmeno senza il 2933.
   Volo non trovato = non giudicato = rosso. CPM_CASI=seme:hl,… */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const CASI = (process.env.CPM_CASI || '890:5,887:5').split(',').map(x => x.split(':'));
const gira = ([seme, hl], rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tm2933-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: 'shot', CPM_OGNI: '900', CPM_ARRAY: '__CPM_G2847', CPM_FLAGS: rosso ? '__CPM_NO_G2933,__CPM_NO_G2959,__CPM_NO_G3698' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    if (!A.length) return fine(null); const k = A[A.length - 1][0]; A = A.filter(r => r[0] === k && r[1] === 'header' && r[5] === 'blocked');
    let n = A.length; for (let i = 1; i < A.length; i++) if (A[i][2] < A[i - 1][2] || Math.abs(A[i][3] - A[i - 1][3]) > .8) { n = i; break; }/* fino al tocco: poi e' il rimbalzo */
    A = A.slice(0, n); if (A.length < 8) return fine(null);
    const v = (a, b) => { let t = 0; for (let i = a + 1; i <= b; i++) t += A[i][4]; return +((A[b][2] - A[a][2]) * A[a][3] / Math.max(1e-3, t)).toFixed(1); }, q = Math.max(2, Math.floor(A.length / 4));
    fine({ n: A.length, m: A[0][3], v0: v(0, q), v1: v(A.length - 1 - q, A.length - 1) }); }); });
const g = [];
for (const c of CASI) { const [v, r] = await Promise.all([gira(c, 0), gira(c, 1)]);
  console.log(`seme ${c[0]} azione ${c[1]} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) g.push(`${c}: non giudicato`); else { if (v.v0 < 6 || v.v1 > v.v0 * 1.2) g.push(`${c}: verde, parte a ${v.v0} e arriva a ${v.v1}`); if (r.v0 > 5.5 || r.v1 < r.v0 * 1.5) g.push(`${c}: il rosso non mostra il difetto`); } }
console.log(g.length ? '❌ testa-murata-2933 ROSSO: ' + g.join(' · ') : '✅ testa-murata-2933: il colpo di testa murato parte deciso'); process.exit(g.length ? 1 : 0);
