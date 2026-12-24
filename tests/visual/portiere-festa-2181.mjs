#!/usr/bin/env node
// [giro 2181 PO-2408] ESULTANZA: LA CAMERA NON GIRA DIETRO AL PORTIERE BATTUTO. Quattro gol al banco a passo fisso (film-1700.mjs, corpi accesi, 384x758, esultanza a braccia alzate).
// Il portiere e' provocato nei due bracci (__CPM_OST2181) a 1,6 u dall'eroe: un gol dove la camera arriverebbe, il gol dopo sulla sua strada (visto in partita vera, seme 70: li' pero' cambia da una corsa all'altra).
// Testimone __CPM_P2181 a ogni fotogramma dell'esultanza: il portiere copre se sta fra camera ed eroe (almeno 0,5 u davanti a lui) a meno di 0,6 u dalla linea di vista, con la camera entro 8 u (primo piano).
// Verde: mai coperto piu' di 2 fotogrammi in nessun gol. Rosso (__CPM_NO_G2181): almeno 5 in ogni gol. Meno di 40 fotogrammi in un gol, o meno di quattro gol = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = [1, 11, 55, 61];
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2181-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: GI.join(','), CPM_ESITO: 'success', CPM_SEC: '5', CPM_OGNI: '0', CPM_CEL: 'arms_up', CPM_HEAT: '0', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__CPM_P2181', CPM_FLAGS: '__CPM_OST2181' + (rosso ? ',__CPM_NO_G2181' : '') } });
  p.on('exit', () => { let W = []; try { W = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const S = {}; for (const [k, al, la, l] of W) { const g = S[k] = S[k] || { n: 0, coperto: 0 }; g.n++; if (l < 8 && al > 0.5 && al < l && la < 0.6) g.coperto++; }
    ok(Object.values(S)); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const pieni = L => L.length === GI.length && L.every(g => g.n >= 40), okV = pieni(V) && V.every(g => g.coperto <= 2), okR = pieni(R) && R.every(g => g.coperto >= 5);
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ portiere-festa-2181 verde' : '❌ portiere-festa-2181 ROSSO')); process.exit(okV && okR ? 0 : 1);
