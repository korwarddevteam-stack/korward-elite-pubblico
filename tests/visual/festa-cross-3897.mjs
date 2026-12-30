#!/usr/bin/env node
/* [giro 3897 PO-4124] GOL DEL COMPAGNO SUL TUO CROSS: LA CAMERA RESTA SU CHI HA SEGNATO E L'EROE LO RAGGIUNGE. Partite vere a passo fisso (film-1700), highlight normale. Prima, 1,1 s dopo il gol: stacco nero,
   l'eroe da solo di viso sul prato e chi aveva segnato tagliato dal bordo. Testimone __CPM_W1281 (camera disegnata; si ferma quando parte il finale sull'eroe).
   Verde: dopo il gol almeno 100 fotogrammi (1/30 s), chi ha segnato nel quadro in >= 95% degli ultimi 90, un palo in >= 90%, l'eroe negli ultimi 20 in >= 90%. Rosso (__CPM_NO_G3897): meno di 70 fotogrammi. Nessun gol = rosso. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const SCENE = (process.env.CPM_SCENE || '500:seeded:Difensore:3,497:shot:Attaccante:6').split(',').map(x => x.split(':'));
const film = ([s, p, r, h], rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'fc3897-'));
  spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { CPM_CASO: '1', ...process.env, CPM_OUT: d, CPM_SEME: s, CPM_POLITICA: p, CPM_RUOLO: r, CPM_HL: h, CPM_OGNI: '9999', CPM_MAXF: '520', CPM_TETTO: '200000', CPM_ARRAY: '__CPM_W1281', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0' + (rosso ? ',__CPM_NO_G3897' : '') } })
    .on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')) || []; } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
      const c = A.findIndex(f => f.pa === 'in_net'), D = c < 0 ? [] : A.slice(c), q = (L, k) => L.length ? +(L.filter(k).length / L.length).toFixed(2) : null, den = p => p && p[2] < 1 && Math.abs(p[0]) <= 1;
      ok({ n: D.length, chi: q(D.slice(-90), f => f.r8 && f.r8.every(den)), porta: q(D.slice(-90), f => f.porta.some(den)), eroe: q(D.slice(-20), f => f.e > 0) }); }); });
let ko = 0; for (const S of SCENE) { const [V, R] = await Promise.all([film(S, 0), film(S, 1)]);
  const okV = V.n >= 100 && V.chi >= 0.95 && V.porta >= 0.9 && V.eroe >= 0.9, okR = R.n > 0 && R.n < 70; if (!okV || !okR) ko++;
  console.log(`${S.join(' ')} ${okV ? '✓' : '✗'} verde ${JSON.stringify(V)} ${okR ? '✓' : '✗'} rosso ${JSON.stringify(R)}`); }
console.log(ko ? '❌ festa-cross-3897 ROSSO' : '✅ festa-cross-3897'); process.exit(ko ? 1 : 0);
