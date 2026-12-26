#!/usr/bin/env node
/* [giro 1440 PO-1667 — rosso __CPM_NO_G1440] GUARDIANO «LA PUNIZIONE DEL COMPAGNO SI VEDE ANCHE SU UN TELEFONO LENTO».
   punizione-926 era rosso sul treno grande (Chrome 161, 10-18 fotogrammi per scena): un fotogramma lungo saltava il calcio, il
   passaggio sopra la barriera e il contatto con la barriera. Il 3D ora disegna sempre quei tre momenti (src/12, ramo pun926, _m1440).
   Strumento: il banco (A) di punizione-926 (sei scene forzate con __CPM_VIS926_FORCE, corpi accesi, 412x915) con la CPU rallentata
   (CPM_CPU_LENTO, default 3: sul banco Chrome 161 fa 2-3 fotogrammi al secondo, come il runner).
   VERDE: il banco di punizione-926 passa tutto (6 scene su 6).
   ROSSO (CPM_NO_G1440 = linea del tempo solo da parete, come prima): almeno 3 scene su 6 bocciate (momento senza fotogramma, o punizione-926 rosso).
   I due bracci girano insieme (~2 minuti; giro 3031). Verde e rosso stampati per ultimi. */
import { spawn } from 'node:child_process';
const LENTO = process.env.CPM_CPU_LENTO || '3';
/* [giro 3031] fotogrammi lunghi davvero, uguali nei due bracci: con la sola CPU rallentata il banco di oggi ne fa troppi e il rosso bocciava 1 scena su 6 */
const PASSO = process.env.CPM_PASSO_FOTOGRAMMA || '400';
/* [giro 3031] «scena a posto» = passa punizione-926 E tutti i momenti (calcio, sopra la barriera, arrivo) hanno il loro fotogramma: e' cio' che il giro 1440 promette.
   Gli altri giudizi oggi interpolano fra due campioni e da soli non vedono piu' il momento saltato. */
const interi = r => { const m = /momenti (\d)\/(\d)/.exec(r); return !!m && m[1] === m[2]; };
const gira = (rosso) => new Promise((fine) => {
  const env = { ...process.env, CPM_CPU_LENTO: LENTO, CPM_PASSO_FOTOGRAMMA: PASSO, CPM_SOLO_BANCO: '1', CPM_SOLO: 'verde' }; if (rosso) env.CPM_NO_G1440 = '1'; else delete env.CPM_NO_G1440;
  const p = spawn('node', ['punizione-926.mjs'], { env, stdio: ['ignore', 'pipe', 'pipe'] }); let log = '';
  p.stdout.on('data', d => { log += d; }); p.stderr.on('data', d => { log += d; });
  p.on('close', () => { const righe = log.split('\n').filter(r => /^[✅❌] (goal|saved|post|wide|blocked)/.test(r));
    fine({ righe, ok: righe.filter(r => r.startsWith('✅') && interi(r)).length, ko: righe.filter(r => r.startsWith('❌') || !interi(r)).length }); }); });
const [V, R] = await Promise.all([gira(false), gira(true)]);
for (const r of V.righe) console.log('  [verde] ' + r.slice(0, 420)); for (const r of R.righe) console.log('  [rosso] ' + r.slice(0, 420));
const okV = V.righe.length === 6 && V.ok === 6, okR = R.righe.length === 6 && R.ko >= 3;
console.log(`${okR ? '✓' : '✗'} rosso __CPM_NO_G1440 (CPU x${LENTO}): ${R.ko} scene bocciate su ${R.righe.length} (servono almeno 3 su 6)`);
console.log(`${okV ? '✓' : '✗'} verde (CPU x${LENTO}): ${V.ok} scene a posto su ${V.righe.length} (servono 6 su 6)`);
console.log(okV && okR ? '✅ punizione-lenta-1440 verde (e il rosso si vede)' : '❌ punizione-lenta-1440 rosso');
process.exit(okV && okR ? 0 : 1);
