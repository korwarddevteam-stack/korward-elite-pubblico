#!/usr/bin/env node
/* [giro 3883 PO-4110] CROSS SUL SECONDO PALO: TIRO E PARATA CON LA PORTA DAVANTI. Partite vere a passo fisso (film-1700). La camera del cross si metteva dietro il BERSAGLIO DELL'ARCO, che sul cross riuscito
   e' piu' lontano del punto di caduta vero (1/0,85, giro 364): quasi sulla linea di fondo, guardava di fianco e la porta restava fuori. Testimone __CPM_W1281 (camera disegnata).
   Verde: dal tiro del compagno in poi almeno un palo nel quadro in >= 95% dei fotogrammi; pallone e chi riceve nel quadro mentre il cross vola in >= 95%; la camera non fa piu' di 0,8 u a fotogramma (1/30 s).
   Rosso (__CPM_NO_G3883): porta nel quadro <= 40%. Meno di 30 fotogrammi = non giudicato = rosso. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const SCENE = (process.env.CPM_SCENE || '495:dribble:Attaccante:4').split(',').map(x => x.split(':'));
const film = ([s, p, r, h], rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'cp3883-'));
  spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { CPM_CASO: '1', ...process.env, CPM_OUT: d, CPM_SEME: s, CPM_POLITICA: p, CPM_RUOLO: r, CPM_HL: h, CPM_OGNI: '9999', CPM_MAXF: '520', CPM_TETTO: '200000', CPM_ARRAY: '__CPM_W1281', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0' + (rosso ? ',__CPM_NO_G3883' : '') } })
    .on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')) || []; } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
      const c = A.findIndex(f => f.pa === 'assist_shot'), V = c < 0 ? [] : A.slice(0, c), D = c < 0 ? [] : A.slice(c), q = (L, k) => L.length ? +(L.filter(k).length / L.length).toFixed(2) : null, den = p => p && p[2] < 1 && Math.abs(p[0]) <= 1;
      let passo = 0; for (let i = 1; i < A.length; i++) if (A[i].w9 && A[i - 1].w9) passo = Math.max(passo, Math.hypot(A[i].w9[4] - A[i - 1].w9[4], A[i].w9[5] - A[i - 1].w9[5]));
      ok({ n: D.length, porta: q(D, f => f.porta.some(den)), volo: q(V, f => den(f.b) && f.r8 && den(f.r8[0])), palla: q(D, f => den(f.b)), passo: +passo.toFixed(2) }); }); });
let ko = 0; for (const S of SCENE) { const [V, R] = await Promise.all([film(S, 0), film(S, 1)]);
  const okV = V.n >= 30 && V.porta >= 0.95 && V.volo >= 0.95 && V.passo <= 0.8, okR = R.n >= 30 && R.porta <= 0.4; if (!okV || !okR) ko++;
  console.log(`${S.join(' ')} ${okV ? '✓' : '✗'} verde ${JSON.stringify(V)} ${okR ? '✓' : '✗'} rosso ${JSON.stringify(R)}`); }
console.log(ko ? '❌ cross-porta-3883 ROSSO' : '✅ cross-porta-3883'); process.exit(ko ? 1 : 0);
