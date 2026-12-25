#!/usr/bin/env node
// [giro 2782 PO-3009] CROSS DOVE NON ARRIVA NESSUNO: LA CAMERA TORNA SUBITO SULL'EROE. Banco a passo fisso (film-1700.mjs, situazione 148 «Scatto in profondità e cross basso», occasione creata, corpi accesi, 384x758).
// Testimone __CPM_W2782: a ogni fotogramma dell'esito, senza compagni entro 6 u dal pallone, 1 = si vede ancora il solo pallone sul prato.
// Verde: al massimo 15 fotogrammi (0,5 s, stacco nero compreso). Rosso (__CPM_NO_G2782): almeno 25 (misurati 6 e 33). Nessun fotogramma = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'cv2782-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: '148', CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '7', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__CPM_W2782', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G2782' : '') } });
  p.on('exit', () => { let W = []; try { W = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok({ solo: W.filter(w => w[1]).length }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.solo > 0 && V.solo <= 15, okR = R.solo >= 25;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ cross-vuoto-2782 verde' : '❌ cross-vuoto-2782 ROSSO')); process.exit(okV && okR ? 0 : 1);
