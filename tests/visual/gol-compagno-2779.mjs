#!/usr/bin/env node
// [giro 2779 PO-3006] GOL DEL COMPAGNO: ENTRATO IL PALLONE, NEL QUADRO C'E' CHI HA SEGNATO. Partita vera a passo fisso (film-1700.mjs, corpi accesi, 384x758, giorno), Centrocampista, seme 244, terzo saliente (uno-due riuscito).
// Testimone __CPM_W1807 (fotogramma disegnato) dal pallone oltre x 47,6 finche' dura la camera sul compagno, tolti i primi 6 fotogrammi letti (la camera ci arriva). Un fotogramma letto ogni due.
// Verde: testa e piedi del compagno nel quadro almeno il 90%. Rosso (__CPM_NO_G2779): meno del 30%. Meno di 10 fotogrammi = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const dentro = q => !!q && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1 && q[2] < 1;
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2779-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_W: '384', CPM_H: '758', CPM_SEME: '244', CPM_NOME: '244', CPM_HL: '3', CPM_ESITO: 'success', CPM_POLITICA: 'last', CPM_RUOLO: 'Centrocampista', CPM_TOD: 'day',
    CPM_OGNI: '2', CPM_INIT: 'window.__CPM_W1807=[];window.U2779=()=>{const q=window.__CPM_W1807.slice(-1)[0];return q?{i:window.__CPM_W1807.length,...q}:null}', CPM_LEGGI: 'U2779', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G2779' : '') } });
  p.on('exit', () => { let I = []; try { I = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const v = new Set(), G = I.map(x => x.v && x.v.U2779).filter(q => q && !v.has(q.i) && v.add(q.i) && q.on && q.m), k = G.length ? G[G.length - 1].k : 0, F = G.filter(q => q.k === k && q.bx > 47.6).slice(6);
    ok({ n: F.length, inQuadro: +(F.filter(q => dentro(q.m[0]) && dentro(q.m[1])).length / Math.max(1, F.length)).toFixed(2) }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]), okV = V.n >= 10 && V.inQuadro >= 0.9, okR = R.n >= 10 && R.inQuadro < 0.3;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ gol-compagno-2779 verde' : '❌ gol-compagno-2779 ROSSO')); process.exit(okV && okR ? 0 : 1);
