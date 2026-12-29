#!/usr/bin/env node
// [giro 2204 PO-2431] ENTRANDO NEL PRIMO PIANO DELL'ESULTANZA LA CAMERA SCAVALCA CHI E' FERMO. Quattro gol al banco a passo fisso (film-1700.mjs, corpi accesi, 384x758, esultanza a braccia alzate).
// Nei due bracci tre avversari sono provocati fermi a 6,5 u dall'eroe sul settore che la camera percorre (__CPM_OST2204), come difensore e arbitro dopo un rigore (partita vera seme 78).
// Testimone __CPM_W2204 [scena, distanza del corpo piu' vicino davanti all'obiettivo, altezza della camera]. Un corpo copre se sta a meno di 2 u con la camera sotto i 2,7 u.
// Nei due bracci il 2781 e' spento: toglie dal disegno gli avversari sfiorati, e qui si giudica l'altezza della camera.
// Verde: nessun fotogramma coperto. Rosso (__CPM_NO_G2204): almeno 8 in tutto e in almeno due gol. Meno di quattro gol, di 40 fotogrammi l'uno, o meno di tre gol con un corpo passato entro 2 u = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = [1, 41, 2, 10]; // [giro 3732] erano 77, 41, 1, 2: nella 77 un avversario che cammina passa davanti per un fotogramma a camera gia' arrivata // [giro 2277] erano 1, 11, 61, 5: con le corse dei compagni di oggi in due di quei gol nessun corpo passava piu' vicino
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2204-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: GI.join(','), CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '5', CPM_OGNI: '0', CPM_CEL: 'arms_up', CPM_HEAT: '0', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__CPM_W2204', CPM_FLAGS: '__CPM_OST2204,__CPM_NO_G2781' + (rosso ? ',__CPM_NO_G2204' : '') } });
  p.on('exit', () => { let W = []; try { W = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const S = {}; for (const [k, l, y] of W) { const g = S[k] = S[k] || { n: 0, vicini: 0, coperti: 0 }; g.n++; if (l < 2) { g.vicini++; if (y < 2.7) g.coperti++; } }
    ok(Object.values(S)); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const pieni = L => L.length === GI.length && L.every(g => g.n >= 40) && L.filter(g => g.vicini).length >= 3, cop = L => L.reduce((a, g) => a + g.coperti, 0);
const okV = pieni(V) && cop(V) === 0, okR = pieni(R) && cop(R) >= 8 && R.filter(g => g.coperti).length >= 2;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ sopra-i-corpi-2204 verde' : '❌ sopra-i-corpi-2204 ROSSO')); process.exit(okV && okR ? 0 : 1);
