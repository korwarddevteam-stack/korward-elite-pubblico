#!/usr/bin/env node
// [giro 2640 PO-2867] L'AVVERSARIO TI SALTA: NEL FINALE SI VEDE ANCHE LUI CHE SE NE VA COL PALLONE (prima la camera si fermava a 12,5 u dall'eroe, l'avversario la superava e per 2 s restava l'eroe da solo).
// Dal giro 3555 su scene forzate a passo fisso (film-1700, seme 61, gi130 e gi155, contrasto fallito, highlight normale): la partita vera di prima (seme 723) non separava piu' (rosso 0,38, soglia 0,3, gia' sulla 795).
// [giro 3603] Dopo 4 s il rosso teneva ancora insieme i due (gia' sulla 802: l'avversario parte piu' tardi): ora 7 s, gi130 coi semi 61 e 7, e nel rosso anche __CPM_NO_G2722, la partenza anticipata dello stesso finale. Nel rosso l'avversario esce e poi rientra: si guarda il secondo peggiore. Verde 1,00, rosso 0,00-0,10.
// Misura: negli ultimi 4 secondi il secondo peggiore, quota di fotogrammi col pallone E la testa dell'eroe dentro il quadro disegnato. Verde: almeno 0,85. Rosso (__CPM_NO_G2640): al massimo 0,3. Scena corta: «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const SEMI = ['61', '7'];
const film = (seme, rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'sf2640-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: seme, CPM_GI: '130', CPM_ESITO: 'fail',
    CPM_SEC: '7', CPM_OGNI: '0', CPM_FLAGS: '__CPM_NO_G2986=0,__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G2640,__CPM_NO_G2722' : '') } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(misura(S['130'] || [])); }); });
function misura(F) { const d = p => !!p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1, L = F.slice(-120).map(f => d(f.b) && d(f.hh) ? 1 : 0); if (F.length < 180) return null; let m = 1; for (let i = 0; i + 30 <= L.length; i++) m = Math.min(m, L.slice(i, i + 30).reduce((a, x) => a + x, 0) / 30); return { n: L.length, insieme: +m.toFixed(2) }; }
let ko = 0;
for (const seme of SEMI) { const [v, r] = await Promise.all([film(seme, 0), film(seme, 1)]), okV = !!v && v.insieme >= 0.85, okR = !!r && r.insieme <= 0.3; if (!okV || !okR) ko++;
  console.log(`${okV ? '✓' : '✗'} seme ${seme} verde ${JSON.stringify(v)}\n${okR ? '✓' : '✗'} seme ${seme} rosso ${JSON.stringify(r)}`); }
console.log(ko ? '❌ saltato-fuga-2640 ROSSO' : '✅ saltato-fuga-2640 verde'); process.exit(ko ? 1 : 0);
