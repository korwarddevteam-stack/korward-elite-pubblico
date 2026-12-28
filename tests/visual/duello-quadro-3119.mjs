#!/usr/bin/env node
// [giro 3119 PO-3346] NEI CONTRASTI E NEI CROSS LA CAMERA NON GUARDA IL PRATO. In partita vera (semi 394-402) dopo la scelta la camera stava alta e vicina (24-35 gradi in giu'): dietro solo erba per 0,4-2,2 s.
// Tre duelli difensivi (gi31, gi36, gi135) e due cross da largo (gi50, gi148) al banco a passo fisso (film-1700.mjs, corpi accesi, 384x758, momento normale).
// Misura: quota media della camera prima del finale e, nei duelli, |x| dell'eroe sul quadro. Cross: fotogrammi 36-44 dell'esito.
// [giro 3422] Riparato: ogni scena su pagina propria (in fila gi135 usciva a 0,44, da sola 0,18). Nei duelli vinti il finale «dietro l'eroe» (giro 3156) parte gia' a ~32 fotogrammi: si misura prima, 25-31.
// Verde: cross quota al massimo 6; duelli al massimo 6,7 ed eroe entro 0,35 dal centro. Rosso (__CPM_NO_G3119): cross almeno 6,4, duelli almeno 7. gi148 si giudica solo nel verde: oggi un'altra regola la tiene bassa anche senza il 3119. Meno di 55 fotogrammi = «non giudicato» = rosso.
// [giro 3557] Il braccio rosso spegne anche il 3557, che vicino alla nostra porta tiene bassa la camera da solo.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = [31, 36, 135, 50, 148], CROSS = [50, 148];
const scena = (gi, rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g3119-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: String(gi), CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '2', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G3119,__CPM_NO_G3557' : '') } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const F = S[gi] || [], T = CROSS.includes(gi) ? F.slice(36, 45) : F.slice(25, 32);
    ok({ gi, rosso, n: F.length, quota: T.length ? +(T.reduce((a, q) => a + q.c[1], 0) / T.length).toFixed(1) : null, x: +Math.max(0, ...T.map(q => q.hf ? Math.abs(q.hf[0]) : 9)).toFixed(2) }); }); });
const coda = GI.flatMap(g => g === 148 ? [[g, 0]] : [[g, 0], [g, 1]]), E = [];
await Promise.all([0, 1, 2].map(async () => { while (coda.length) E.push(await scena(...coda.shift())); }));
const V = E.filter(e => !e.rosso), R = E.filter(e => e.rosso), cr = g => CROSS.includes(g.gi);
const okV = V.every(g => g.n >= 55 && g.quota <= (cr(g) ? 6 : 6.7) && (cr(g) || g.x <= 0.35)), okR = R.every(g => g.n >= 55 && g.quota >= (cr(g) ? 6.4 : 7));
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ duello-quadro-3119 verde' : '❌ duello-quadro-3119 ROSSO')); process.exit(okV && okR ? 0 : 1);
