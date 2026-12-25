#!/usr/bin/env node
// [giro 2273 PO-2500] TIRO DEL COMPAGNO SUL PALO: LA CAMERA RESTA SU DI LUI E SULLA PORTA. Partita vera a passo fisso (film-1700.mjs, seme 85, terzo saliente, lancio dell'eroe e palo del compagno, highlight normale).
// Testimone __CPM_W1807 (fotogramma disegnato): dopo il rimbalzo («deflect») il corpo di chi ha tirato e almeno un palo devono stare dentro il quadro.
// Verde: almeno il 95% dei fotogrammi. Rosso (__CPM_NO_G2273): meno del 50%. Meno di 30 fotogrammi dopo il rimbalzo = «non giudicato» = rosso.
// [giro 2275] il giro 2253 distribuisce diversamente le scene dell'eroe: qui e' spento nei due bracci, cosi' il seme ritrova la stessa azione.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const film = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2273-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '85', CPM_NOME: '85', CPM_HL: '3', CPM_ESITO: 'fail', CPM_POLITICA: 'shot',
    CPM_OGNI: '10', CPM_W: '384', CPM_H: '758', CPM_INIT: 'window.__CPM_W1807=[]', CPM_LEGGI: '__CPM_W1807', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2253' + (rosso ? ',__CPM_NO_G2273' : '') } });
  p.on('exit', () => { let I = []; try { I = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    let F = I.map(x => (x.v && x.v.__CPM_W1807) || []).reduce((a, b) => b.length > a.length ? b : a, []); const i = F.findIndex(f => f.pa === 'deflect'); F = i < 0 ? [] : F.slice(i);
    const dentro = q => q && q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1, q = fn => +(F.filter(fn).length / Math.max(1, F.length)).toFixed(2);
    ok({ n: F.length, bene: q(f => f.on && f.m && f.m.every(dentro) && f.p.some(dentro)) }); }); });
const [V, R] = await Promise.all([film(0), film(1)]);
const okV = V.n >= 30 && V.bene >= 0.95, okR = R.n >= 30 && R.bene < 0.5;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ palo-compagno-2273 verde' : '❌ palo-compagno-2273 ROSSO')); process.exit(okV && okR ? 0 : 1);
