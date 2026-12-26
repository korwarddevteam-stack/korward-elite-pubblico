#!/usr/bin/env node
// [giro 2971 PO-3198] NELL'ESULTANZA NESSUN COMPAGNO PASSA DENTRO LA CAMERA. Visto in partita vera (seme 334, terzo highlight, gol di notte): il compagno che correva ad abbracciare passava a 0,7 u
// dall'obiettivo e copriva tutto lo schermo. Tre gol al banco a passo fisso (film-1700.mjs, corpi accesi, 384x758), con un compagno che attraversa il quadro a 1 u (__CPM_OST2971).
// Testimone __CPM_G2971 [scena, distanza dall'obiettivo del compagno disegnato piu' vicino]. Dentro = meno di 1,7 u.
// Verde: nessun fotogramma. Rosso (__CPM_NO_G2971): almeno 5 per gol. In tutti e due i bracci un compagno resta disegnato fra 2,2 e 6 u in almeno 20 fotogrammi in tutto (l'abbraccio c'e' ancora).
// Meno di tre gol o di 40 fotogrammi l'uno = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = [77, 41, 1];
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2971-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: GI.join(','), CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '5', CPM_OGNI: '0', CPM_CEL: 'arms_up', CPM_HEAT: '0', CPM_W: '384', CPM_H: '758',
    CPM_ARRAY: '__CPM_G2971', CPM_FLAGS: '__CPM_OST2971' + (rosso ? ',__CPM_NO_G2971' : '') } });
  p.on('exit', () => { let W = []; try { W = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const S = {}; for (const [k, l] of W) { const g = S[k] = S[k] || { n: 0, dentro: 0, vicino: 0 }; g.n++; if (l < 1.7) g.dentro++; else if (l >= 2.2 && l < 6) g.vicino++; }
    ok(Object.values(S)); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const pieni = L => L.length === GI.length && L.every(g => g.n >= 40) && L.reduce((a, g) => a + g.vicino, 0) >= 20;
const okV = pieni(V) && V.every(g => !g.dentro), okR = pieni(R) && R.every(g => g.dentro >= 5);
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ compagno-camera-2971 verde' : '❌ compagno-camera-2971 ROSSO')); process.exit(okV && okR ? 0 : 1);
