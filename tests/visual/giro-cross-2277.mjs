#!/usr/bin/env node
// [giro 2277 PO-2504] CALCIO D'ANGOLO SULL'EROE: LA CAMERA NON GIRA DI SCATTO MENTRE IL PALLONE ARRIVA. Partita vera a passo fisso (film-1700.mjs, corpi accesi), seme 701, primo saliente (dal giro 2818: nella 7.999.725 il seme 23 non da' piu' il calcio d'angolo), pallone che arriva da 36 u.
// Due cause: la regia «a due» mollava il pallone in un quarto di secondo, e la rete che tiene il pallone nel quadro arretrava la camera di 30 u quando le passava accanto.
// Testimone __CPM_G96 (camera disegnata): giro massimo dello sguardo in pianta, gradi al secondo, nell'esito dopo l'ultimo stacco. Verde: al massimo 130. Rosso (__CPM_NO_G2277): almeno 190. Meno di 45 fotogrammi (0-135, prima dello stacco del finale) = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2277-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '701', CPM_HL: '1', CPM_POLITICA: 'first', CPM_OGNI: '1', CPM_W: '192', CPM_H: '379', CPM_LEGGI: '__CPM_G96', CPM_FLAGS: rosso ? '__CPM_NO_G2277' : '' } });
  p.on('exit', () => { let I = []; try { I = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    let p0 = null, n = 0, giro = 0; for (const x of I) { const g = x.v && x.v.__CPM_G96, f = parseInt(x.f, 10); if (!g || !g.dir) { p0 = null; continue; }
      if (p0 && f === p0.f + 1) { const a = Math.abs(Math.atan2(g.dir[0] * p0.d[1] - g.dir[1] * p0.d[0], g.dir[0] * p0.d[0] + g.dir[1] * p0.d[1])) * 180 / Math.PI / 0.033;
        if (a > 700) { n = 0; giro = 0; } else { n++; giro = Math.max(giro, a); } }
      p0 = { f, d: g.dir }; if (f > 135) break; }
    ok({ n, giro: Math.round(giro) }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]), okV = V.n >= 45 && V.giro <= 130, okR = R.n >= 45 && R.giro >= 190;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ giro-cross-2277 verde' : '❌ giro-cross-2277 ROSSO')); process.exit(okV && okR ? 0 : 1);
