#!/usr/bin/env node
// [giro 2083 PO-2310] NEGLI STACCHI SUL COMPAGNO NESSUNO A RIDOSSO DELL'OBIETTIVO. Scene forzate a passo fisso (film-1700.mjs, corpi accesi, 384x758): cross riuscito gi84 (stacco 1281), passaggio-tiro gi26 e gi57 (stacco 1807).
// Il difetto si provoca (__CPM_OST2083): dopo il taglio un avversario sta fermo a 4 u davanti alla camera per 1,2 s. Si contano i fotogrammi dello stacco con un corpo nel quadro (portiere ed eroe compresi) a meno di 6 u dalla camera.
// [giro 3302] L'eroe conta solo se la sua testa supera il quinto basso del quadro: visto nelle immagini di gi57, dopo il tiro passa sotto l'obiettivo e resta dietro la scheda dell'esito, senza coprire niente. [giro 3942] La soglia passa da -0,6 a -0,5: con altre partenze la testa balla fra -0,5 e -1,1, sempre dietro la scheda (rivisto nelle foto, 16 fotogrammi).
// Misurato: verde 10-13, 3, 3 · rosso 26, 48-49, 40-45. Verde: al piu' 18 per scena e 27 in tutto. Rosso (__CPM_NO_G2083): almeno 80 in tutto.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const film = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'vc2083-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { CPM_CASO: '1'/* [giro 3942] partenza fissa: a orologio libero gi57 dava 13 o 32 */, ...process.env, CPM_OUT: d, CPM_GI: '84,26,57', CPM_AZ: '0', CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '6', CPM_W: '384', CPM_H: '758',
    CPM_FLAGS: '__CPM_OST2083' + (rosso ? ',__CPM_NO_G2083' : '') } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(S); }); });
const conta = F => { let n = 0, t = 0; for (const x of F || []) { if (!x.st) continue; t++; let [dx, dz] = x.dir; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const w = Math.tan(x.fov * Math.PI / 360) * 384 / 758;
  if (x.corpi.some(b => { if (b[2] === 'E' && x.hh && x.hh[1] < -0.5) return false; const a = (b[0] - x.c[0]) * dx + (b[1] - x.c[2]) * dz, s = Math.abs((b[1] - x.c[2]) * dx - (b[0] - x.c[0]) * dz); return a > 0.3 && a < 6 && s - 0.4 < a * w; })) n++; } return t < 30 ? null : n; };
const [V, R] = (await Promise.all([film(0), film(1)])).map(S => [84, 26, 57].map(g => conta(S[g])));
const tot = a => a.reduce((x, y) => x + y, 0), okV = V.every(n => n != null && n <= 18) && tot(V) <= 27, okR = R.every(n => n != null) && tot(R) >= 80;
console.log((okV ? '✓' : '✗') + ' verde, fotogrammi coperti ' + V + '\n' + (okR ? '✓' : '✗') + ' rosso, fotogrammi coperti ' + R + '\n' + (okV && okR ? '✅ vista-compagno-2083 verde' : '❌ vista-compagno-2083 ROSSO')); process.exit(okV && okR ? 0 : 1);
