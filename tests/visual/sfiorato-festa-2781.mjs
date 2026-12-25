#!/usr/bin/env node
// [giro 2781 PO-3008] NEL PRIMO PIANO DELL'ESULTANZA NESSUN AVVERSARIO SFIORA L'OBIETTIVO. Visto in partita vera (seme 254, quinto highlight, Difensore, tramonto); quella partita pero' finisce in modi diversi,
// quindi si prova su quattro gol al banco (film-1700.mjs, corpi accesi, 384x758) con tre avversari provocati fermi sul settore che la camera percorre (__CPM_OST2204).
// Testimone __CPM_W2204 [scena, distanza del corpo disegnato piu' vicino davanti all'obiettivo]. Sfiora = meno di 2 u.
// Verde: al massimo un fotogramma a gol (quello in cui sparisce). Rosso (__CPM_NO_G2781): almeno 7 in tutto e 2 in almeno due gol (misurati 9 e tre gol; verde 2). Meno di quattro gol o di 40 fotogrammi l'uno = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = [77, 41, 1, 2];
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2781-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: GI.join(','), CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '5', CPM_OGNI: '0', CPM_CEL: 'arms_up', CPM_HEAT: '0', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__CPM_W2204', CPM_FLAGS: '__CPM_OST2204' + (rosso ? ',__CPM_NO_G2781' : '') } });
  p.on('exit', () => { let W = []; try { W = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const S = {}; for (const [k, l] of W) { const g = S[k] = S[k] || { n: 0, vicini: 0 }; g.n++; if (l < 2) g.vicini++; }
    ok(Object.values(S)); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const pieni = L => L.length === GI.length && L.every(g => g.n >= 40), tot = L => L.reduce((a, g) => a + g.vicini, 0);
const okV = pieni(V) && V.every(g => g.vicini <= 1), okR = pieni(R) && tot(R) >= 7 && R.filter(g => g.vicini >= 2).length >= 2;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ sfiorato-festa-2781 verde' : '❌ sfiorato-festa-2781 ROSSO')); process.exit(okV && okR ? 0 : 1);
