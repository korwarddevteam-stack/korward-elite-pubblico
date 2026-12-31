#!/usr/bin/env node
/* [giro 2956 · PO-3183] GUARDIANO: IL TIRO CHE VIENE DEVIATO VIAGGIA DRITTO E COSTANTE FINO AL PIEDE DEL DIFENSORE. Partite vere: seme 893 azione 2 e seme 895 azione 5 («Finta e tiro», deviati).
   Testimone __CPM_G2956 (tempo di volo, posizione): dal calcio al tocco, rapporto fra la velocita' piu' alta e la mediana, e curva fra due fotogrammi.
   Verde: mai oltre 1,3 volte la mediana, mai oltre 14 gradi in un fotogramma. Rosso (__CPM_NO_G2956): in ogni partita uno dei due limiti e' superato.
   [giro 4042 PO-4269] Al posto di 895:5 c'e' 891:7: li' il difensore ora non arriva piu' sul tiro (testimone 628 «lontano») e non c'era niente da giudicare. Provata anche 896:5: dritta fino a 0,07 s
   dal tocco, poi 6 cm di accordo col piede danno 18 gradi in un fotogramma su un tiro lento (11 u/s): non si vede, non e' il difetto del 2956.
   Volo non trovato = non giudicato = rosso. CPM_CASI=seme:hl,… */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const CASI = (process.env.CPM_CASI || '893:2,891:7').split(',').map(x => x.split(':'));
const gira = ([seme, hl], rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dd2956-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: 'shot', CPM_OGNI: '900', CPM_ARRAY: '__CPM_G2956', CPM_FLAGS: rosso ? '__CPM_NO_G2956' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    if (!A.length) return fine(null); const k = A[A.length - 1][0]; A = A.filter(r => r[0] === k && r[1] > 0); if (process.env.CPM_DUMP) console.log(JSON.stringify(A));
    const S = []; for (let i = 1; i < A.length; i++) { const dt = A[i][1] - A[i - 1][1], dx = A[i][2] - A[i - 1][2], dz = A[i][3] - A[i - 1][3]; if (dt > 1e-3) S.push([Math.hypot(dx, dz) / dt, Math.atan2(dz, dx) * 57.3, Math.hypot(dx, dz)]); }
    if (S.length < 5) return fine(null); const V = S.map(r => r[0]).sort((a, b) => a - b), med = V[V.length >> 1]; let g = 0; for (let i = 1; i < S.length; i++) if (S[i][2] > 0.2 && S[i - 1][2] > 0.2) g = Math.max(g, Math.abs(S[i][1] - S[i - 1][1]));
    fine({ n: S.length, med: +med.toFixed(1), max: +V[V.length - 1].toFixed(1), k: +(V[V.length - 1] / med).toFixed(2), curva: +g.toFixed(0) }); }); });
const g = [];
for (const c of CASI) { const [v, r] = await Promise.all([gira(c, 0), gira(c, 1)]);
  console.log(`seme ${c[0]} azione ${c[1]} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) g.push(`${c}: non giudicato`); else { if (v.k > 1.3 || v.curva > 14) g.push(`${c}: verde, velocita' ${v.k} volte la mediana, curva ${v.curva} gradi`); if (r.k <= 1.3 && r.curva <= 14) g.push(`${c}: il rosso non mostra il difetto`); } }
console.log(g.length ? '❌ deviato-dritto-2956 ROSSO: ' + g.join(' · ') : '✅ deviato-dritto-2956: il tiro deviato arriva dritto al piede'); process.exit(g.length ? 1 : 0);
