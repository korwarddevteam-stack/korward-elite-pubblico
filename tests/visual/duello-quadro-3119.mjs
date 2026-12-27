#!/usr/bin/env node
// [giro 3119 PO-3346] NEI CONTRASTI E NEI CROSS LA CAMERA NON GUARDA IL PRATO. In partita vera (semi 394-402) dopo la scelta la camera stava alta e vicina (24-35 gradi in giu'): dietro solo erba per 0,4-2,2 s.
// Tre duelli difensivi (gi31, gi36, gi135) e due cross da largo (gi50, gi148) al banco a passo fisso (film-1700.mjs, corpi accesi, 384x758, momento normale).
// Misura: quota media della camera fra il fotogramma 36 e il 44 dell'esito (prima del finale) e, nei duelli, |x| dell'eroe sul quadro.
// Verde: quota al massimo 6 e, nei duelli, eroe entro 0,35 dal centro. Rosso (__CPM_NO_G3119): quota almeno 6,4 in ogni scena. Meno di 100 fotogrammi = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = [31, 36, 135, 50, 148], CROSS = [50, 148];
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g3119-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: GI.join(','), CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '4', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G3119' : '') } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok(GI.map(g => { const F = S[g] || [], T = F.slice(36, 45); return { gi: g, n: F.length, quota: T.length ? +(T.reduce((a, q) => a + q.c[1], 0) / T.length).toFixed(1) : null, x: +Math.max(0, ...T.map(q => q.hf ? Math.abs(q.hf[0]) : 9)).toFixed(2) }; })); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.every(g => g.n >= 100 && g.quota <= 6 && (CROSS.includes(g.gi) || g.x <= 0.35)), okR = R.every(g => g.n >= 100 && g.quota >= 6.4);
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ duello-quadro-3119 verde' : '❌ duello-quadro-3119 ROSSO')); process.exit(okV && okR ? 0 : 1);
