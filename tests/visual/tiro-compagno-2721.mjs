#!/usr/bin/env node
// [giro 2721 PO-2948] TIRO DEL COMPAGNO PARATO DOPO IL CROSS DELL'EROE: CHI TIRA E IL PALLONE STANNO NELLO STESSO QUADRO. Partita vera a passo fisso (film-1700.mjs, corpi accesi, 384x758, highlight normale, giorno, pioggia),
// Difensore, seme 198, quarto saliente: «Cross sul secondo palo» parato. Testimone __CPM_W1281 (fotogramma disegnato), dal tiro del compagno alla fine della respinta (pa = assist_shot o deflect).
// Verde: compagno intero e pallone insieme nel quadro almeno il 90%. Rosso (__CPM_NO_G2721, col 2780 spento: dalla sua camera, dietro chi colpisce, il difetto si vede meno): meno del 50%. Meno di 40 fotogrammi = «non giudicato» = rosso.
// [giro 3120 PO-3347] il compagno puo' prendere il cross a qualche unita' dal punto previsto: «arrivato» scatta quando calcia, o le regole del 2721 restano spente (verde sceso a 0,64). Rosso anche __CPM_NO_G3120.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const dentro = q => !!q && q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1;
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2721-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_W: '384', CPM_H: '758', CPM_SEME: '198', CPM_NOME: '198', CPM_HL: '4', CPM_ESITO: 'fail', CPM_POLITICA: 'first', CPM_RUOLO: 'Difensore', CPM_TOD: 'day',
    CPM_OGNI: '20', CPM_LEGGI: '__CPM_W1281', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_WFX458=rain,__CPM_REC1281' + (rosso ? ',__CPM_NO_G2721,__CPM_NO_G2780,__CPM_NO_G3120' : '') } });
  p.on('exit', () => { let I = []; try { I = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const W = I.map(x => (x.v && x.v.__CPM_W1281) || []).reduce((a, b) => b.length > a.length ? b : a, []), F = W.filter(f => f.k === W[W.length - 1].k && /^(assist_shot|deflect)$/.test(f.pa));
    ok({ n: F.length, insieme: +(F.filter(f => f.r8 && f.r8.every(dentro) && dentro(f.b)).length / Math.max(1, F.length)).toFixed(2) }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]), okV = V.n >= 40 && V.insieme >= 0.9, okR = R.n >= 40 && R.insieme < 0.5;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ tiro-compagno-2721 verde' : '❌ tiro-compagno-2721 ROSSO')); process.exit(okV && okR ? 0 : 1);
