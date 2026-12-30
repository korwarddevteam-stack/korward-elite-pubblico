#!/usr/bin/env node
// [giro 3883] il rosso spegne anche il 3883, che da solo rimette la porta nel quadro.
// [giro 3155 PO-3382] GOL DEL COMPAGNO SUL CROSS DELL'EROE: CHI HA SEGNATO RESTA NEL QUADRO MENTRE LA PALLA ENTRA. Partita vera a passo fisso (film-1700.mjs, seme 407, terzo saliente, corpi accesi, 384x758).
// Misurato (37'): lo sguardo andava col pallone, il marcatore usciva dal quadro e per 0,7 s si vedeva solo la porta.
// Testimone __CPM_W1281 (fotogramma disegnato), dal pallone in rete (pa = in_net) fino al finale sull'eroe. «Insieme» = testa del marcatore e almeno un palo nel quadro.
// Verde: insieme almeno il 90%. Rosso (__CPM_NO_G3155): al massimo il 50%. Meno di 10 fotogrammi = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const dentro = q => !!q && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1 && q[2] < 1;
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g3155-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '407', CPM_NOME: '407', CPM_HL: '3', CPM_POLITICA: 'seeded', CPM_RUOLO: 'Centrocampista', CPM_TOD: 'dusk', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__CPM_W1281', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0' + (rosso ? ',__CPM_NO_G3155,__CPM_NO_G3883' : '') } });
  p.on('exit', () => { let W = []; try { W = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const S = {}; for (const q of W) (S[q.k] = S[q.k] || []).push(q);
    ok(Object.values(S).map(L => { const c = L.findIndex(q => q.pa === 'in_net'), F = c < 0 ? [] : L.slice(c); return { n: F.length, insieme: +(F.filter(q => q.r8 && dentro(q.r8[1]) && q.porta.some(dentro)).length / Math.max(1, F.length)).toFixed(2) }; })); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.length === 1 && V.every(g => g.n >= 10 && g.insieme >= 0.9), okR = R.length === 1 && R.every(g => g.n >= 10 && g.insieme <= 0.5);
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ marcatore-rete-3155 verde' : '❌ marcatore-rete-3155 ROSSO')); process.exit(okV && okR ? 0 : 1);
