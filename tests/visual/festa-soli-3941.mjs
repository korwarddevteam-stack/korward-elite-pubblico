#!/usr/bin/env node
/* [giro 3941 PO-4168] DOPO IL GOL GLI AVVERSARI NON PASSANO IN MEZZO AI COMPAGNI ABBRACCIATI. Partite vere a passo fisso (film-1700), highlight normale. Prima: chi tornava al suo posto di difesa attraversava il gruppo,
   fino a 0,5 u da un compagno, e ci restava. Testimone __CPM_W3941: per fotogramma n = compagni entro 2,5 u dall'eroe, d = distanza dell'avversario di movimento piu' vicino dal gruppo, o = posizioni degli avversari.
   Si giudicano i fotogrammi con almeno 3 compagni addosso (minimo 60). Verde: negli ultimi 30 mai sotto 1,7 u (prima, un compagno che arriva puo' sfiorare un avversario) e, da quando la festa e' formata (prima c'e' lo stacco nero), nessun avversario fa piu' di 0,6 u in un trentesimo (18 u/s). Rosso (__CPM_NO_G3941): almeno 10 degli ultimi 30 sotto 1,7. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const SCENE = (process.env.CPM_SCENE || '509:shot:Attaccante:6,492:seeded:Difensore:7').split(',').map(x => x.split(':'));
const film = ([s, p, r, h], rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'fs3941-'));
  spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { CPM_CASO: '1', ...process.env, CPM_OUT: d, CPM_SEME: s, CPM_POLITICA: p, CPM_RUOLO: r, CPM_HL: h, CPM_OGNI: '9999', CPM_MAXF: '520', CPM_TETTO: '200000', CPM_ARRAY: '__CPM_W3941', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0' + (rosso ? ',__CPM_NO_G3941' : '') } })
    .on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')) || []; } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
      const G = A.filter(f => f.n >= 3); let v = 0; for (let i = Math.max(1, A.findIndex(f => f.n >= 3) + 1); i < A.length; i++) A[i].o.forEach((p, k) => { const q = A[i - 1].o[k]; if (q && A[i].o.length === A[i - 1].o.length) v = Math.max(v, Math.hypot(p[0] - q[0], p[1] - q[1])); });
      ok({ n: G.length, min: G.length ? Math.min(...G.map(f => f.d)) : null, dentro: G.slice(-30).filter(f => f.d < 1.7).length, passo: +v.toFixed(2) }); }); });
let ko = 0; for (const S of SCENE) { const [V, R] = await Promise.all([film(S, 0), film(S, 1)]);
  const okV = V.n >= 60 && V.dentro === 0 && V.passo <= 0.6, okR = R.n >= 60 && R.dentro >= 10; if (!okV || !okR) ko++;
  console.log(`${S.join(' ')} ${okV ? '✓' : '✗'} verde ${JSON.stringify(V)} ${okR ? '✓' : '✗'} rosso ${JSON.stringify(R)}`); }
console.log(ko ? '❌ festa-soli-3941 ROSSO' : '✅ festa-soli-3941'); process.exit(ko ? 1 : 0);
