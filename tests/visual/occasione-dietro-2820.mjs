#!/usr/bin/env node
// [giro 2820 PO-3047] FINTA RIUSCITA CHE APRE UN'OCCASIONE: SI CHIUDE DIETRO L'EROE, NON SUL PRATO. Partita vera a passo fisso (film-1700.mjs, seme 309, Attaccante, giorno, secondo highlight, corpi accesi, 384x758), highlight normale.
// Prima il finale non c'era: aperto il riquadro dell'esito l'eroe col pallone stava in cima e sotto mezzo schermo di prato per 1,8 s, poi partiva l'azione dopo.
// Testimone __CPM_G96 negli ultimi 24 fotogrammi della prima azione (la seconda riparte con un salto di numero): testa dell'eroe nel fotogramma disegnato (1 = bordo alto), camera dalla parte opposta alla porta.
// Verde: testa sotto 0,2 e camera dietro di almeno 6 u in tutti. Rosso (__CPM_NO_G2820): testa sotto 0,2 in al massimo 2. Meno di 24 fotogrammi col pallone al piede = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2820-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '309', CPM_NOME: '309', CPM_HL: '2', CPM_RUOLO: 'Attaccante', CPM_TOD: 'day', CPM_ESITO: 'fail', CPM_POLITICA: 'shot',
    CPM_OGNI: '1', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_G96', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G2820' : '') } });
  p.on('exit', () => { let I = []; try { I = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const nf = x => parseInt(x.f, 10), S = I.filter(x => x.ph === 'hl_result'), i = S.findIndex((x, k) => k && nf(x) - nf(S[k - 1]) > 10);
    const u = S.slice(0, i < 0 ? undefined : i).map(x => x.v && x.v.__CPM_G96).filter(g => g && g.hh && Math.hypot(g.bw[0] - g.hw[0], g.bw[2] - g.hw[1]) < 2.5).slice(-24);
    ok({ n: u.length, testa: u.length ? [Math.min(...u.map(g => g.hh[1])), Math.max(...u.map(g => g.hh[1]))] : null, bassa: u.filter(g => g.hh[1] < 0.2).length, dietro: u.filter(g => g.hw[0] - g.c[0] > 6).length }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n === 24 && V.bassa === 24 && V.dietro === 24, okR = R.n === 24 && R.bassa <= 2;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ occasione-dietro-2820 verde' : '❌ occasione-dietro-2820 ROSSO')); process.exit(okV && okR ? 0 : 1);
