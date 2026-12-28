#!/usr/bin/env node
/* [giri 2958-2959 · PO-3185/3186] GUARDIANO: NIENTE FRENATE IN UN FOTOGRAMMA. Partite vere, testimone __CPM_G2958 (tempo dell'esito, rallentatore, velocita' vista del pallone).
   A. seme 893 azione 4 «Cross a rientrare»: finita la corsa il rallentatore entra a poco a poco (calo massimo per fotogramma da 33 ms: verde <= 0,15, rosso __CPM_NO_G2959
      >= 0,5) e il pallone non si pianta prima del calcio (velocita' minima vista: verde >= 1, rosso 0).
   B. seme 892 azione 2 «Chiusura immediata»: il pallone rubato dall'eroe rotola e rallenta (calo massimo per fotogramma, a tempo pieno: verde <= 4 u/s, rosso __CPM_NO_G2958 >= 7).
   Scena non trovata = non giudicato = rosso. CPM_SOLO=A|B, CPM_DUMP=1 */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const gira = (seme, hl, flag) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pc2958-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: 'shot', CPM_OGNI: '900', CPM_ARRAY: '__CPM_G2958', CPM_FLAGS: '__CPM_NO_G3202,__CPM_NO_G3203' /* nei contrasti e nei cross il rallentatore non scende piu' a 0,28: il difetto si vede solo col tempo di prima */ + (flag ? ',' + flag : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const k = A.length ? A[A.length - 1][0] : null; A = A.filter(r => r[0] === k); if (process.env.CPM_DUMP) console.log(flag || 'verde', JSON.stringify(A.map(r => r.slice(2)))); fine(A); }); });
const calo = (A, i) => Math.max(...A.slice(1).map((r, j) => A[j][i] - r[i]));
const mA = R => { const i = R.findIndex((r, j) => j && R[j - 1][5] && !r[5]); if (i < 1) return null; const c = R.slice(i - 1).findIndex(r => r[6] > 0), P = R.slice(i, i - 1 + (c < 0 ? 0 : c)).filter(r => r[6] < 0);
  return P.length < 4 ? null : { calo: +calo(R.slice(i - 1), 3).toFixed(2), minPalla: Math.min(...P.map(r => r[4])) }; };
const mB = R => { const i = R.findLastIndex(r => r[6] > 0); if (i < 5 || !R[0][1] || R.length < i + 12) return null; return { prima: R[i][4], calo: +calo(R.slice(i, i + 12), 4).toFixed(1) }; };
const g = [], solo = process.env.CPM_SOLO || 'AB';
if (solo.includes('A')) { const [v, r] = (await Promise.all([gira('893', '4', ''), gira('893', '4', '__CPM_NO_G2959')])).map(mA); console.log(`A. rallentatore · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) g.push('A: non giudicato'); else { if (v.calo > 0.15 || v.minPalla < 1) g.push('A: verde, il gioco frena di colpo'); if (r.calo < 0.5 || r.minPalla >= 1) g.push('A: il rosso non mostra il difetto'); } }
if (solo.includes('B')) { const [v, r] = (await Promise.all([gira('892', '2', ''), gira('892', '2', '__CPM_NO_G2958')])).map(mB); console.log(`B. pallone rubato · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) g.push('B: non giudicato'); else { if (v.calo > 4) g.push('B: verde, il pallone si pianta'); if (r.calo < 7) g.push('B: il rosso non mostra il difetto'); } }
console.log(g.length ? '❌ passo-continuo-2958 ROSSO: ' + g.join(' · ') : '✅ passo-continuo-2958: rallentatore graduale e pallone rubato che rotola'); process.exit(g.length ? 1 : 0);
