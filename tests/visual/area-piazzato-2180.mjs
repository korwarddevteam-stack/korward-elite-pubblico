#!/usr/bin/env node
// [giro 2180 PO-2407] PUNIZIONE MESSA IN AREA: LA CAMERA SI AVVICINA DIETRO L'EROE. Partita vera a passo fisso (film-1700.mjs, seme 70, primo highlight riuscito, corpi accesi, 384x758), highlight normale (__CPM_CONTA2178=0).
// Testimone __CPM_G96 negli ultimi 20 fotogrammi dell'esito: distanza in pianta fra camera (c) ed eroe (hw), e camera dalla parte opposta alla porta (dietro di lui).
// Verde: tutti fra 9 e 15 u e dietro (si vedono lui, la mischia e la porta). Rosso (__CPM_NO_G2180): nessuno (o resta lontana, 28 u, con due terzi di prato vuoto, o gli gira davanti e la mischia esce dal quadro). In entrambi almeno 50 fotogrammi d'esito, se no «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2180-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '70', CPM_NOME: '70', CPM_HL: '1', CPM_POLITICA: 'last', CPM_ESITO: 'success', CPM_OGNI: '1', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_G96', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G2180' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const nf = x => parseInt(x.f, 10), i0 = S.findIndex(x => x.ph === 'hl_result'), i1 = S.findIndex((x, i) => i > i0 && nf(x) - nf(S[i - 1]) > 10);/* solo la punizione: l'azione che ne nasce riparte con un salto di numero */
    const G = (i0 < 0 ? [] : S.slice(i0, i1 < 0 ? undefined : i1)).map(x => x.v && x.v.__CPM_G96).filter(g => g && g.c && g.hw), u = G.slice(-20);
    const r = u.map(g => Math.hypot(g.c[0] - g.hw[0], g.c[2] - g.hw[1]));
    ok({ n: G.length, min: +Math.min(...r).toFixed(1), max: +Math.max(...r).toFixed(1), bene: u.filter((g, i) => r[i] >= 9 && r[i] <= 15 && g.c[0] < g.hw[0] - 6).length }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n >= 50 && V.bene === 20, okR = R.n >= 50 && R.bene === 0;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ area-piazzato-2180 verde' : '❌ area-piazzato-2180 ROSSO')); process.exit(okV && okR ? 0 : 1);
