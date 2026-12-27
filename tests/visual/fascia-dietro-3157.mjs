#!/usr/bin/env node
// [giro 3157 PO-3384] DISCESA SULLA FASCIA E CROSS: LA CAMERA RESTA DIETRO L'EROE, VERSO LA PORTA. Partita vera a passo fisso (film-1700.mjs, seme 412, Ala, giorno, quarto saliente «Dribbling sul fondo e cross», corpi accesi, 384x758).
// Misurato (e uguale nei semi 411 e 413): la camera correva al punto del cross prima dell'eroe e gli finiva a fianco, girata sul centrocampo vuoto e sul suo viso.
// Testimone __CPM_G96 ogni 6 fotogrammi, dalla scelta al primo stacco (camera a meno di 6 u dal passo prima). «giro» = angolo massimo fra lo sguardo camera-eroe e la direzione della porta; «dietro» = quanto la camera sta indietro, al minimo.
// Verde: giro entro 50 gradi, sempre almeno 6 u indietro. Rosso (__CPM_NO_G3157): giro oltre 75 gradi, camera al suo fianco (meno di 3 u). Meno di 12 campioni = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g3157-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '412', CPM_NOME: '412', CPM_HL: '4', CPM_POLITICA: 'seeded', CPM_RUOLO: 'Ala', CPM_TOD: 'day', CPM_OGNI: '6', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_G96', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0,__CPM_NO_G2822=0' + (rosso ? ',__CPM_NO_G3157' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const G = S.filter(x => x.ph === 'hl_result').map(x => x.v && x.v.__CPM_G96).filter(g => g && g.hw && g.c), t = G.findIndex((g, i) => i && Math.hypot(...g.c.map((v, k) => v - G[i - 1].c[k])) > 6), U = t < 0 ? G : G.slice(0, t);
    ok({ n: U.length, giro: Math.round(Math.max(...U.map(g => Math.abs(Math.atan2(g.hw[1] - g.c[2], g.hw[0] - g.c[0])) * 57.3))), dietro: +Math.min(...U.map(g => g.hw[0] - g.c[0])).toFixed(1) }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n >= 12 && V.giro <= 50 && V.dietro >= 6, okR = R.n >= 12 && R.giro >= 75 && R.dietro < 3;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ fascia-dietro-3157 verde' : '❌ fascia-dietro-3157 ROSSO')); process.exit(okV && okR ? 0 : 1);
