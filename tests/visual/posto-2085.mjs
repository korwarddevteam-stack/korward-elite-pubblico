#!/usr/bin/env node
// [giro 2085 PO-2312] FINITA L'ESULTANZA L'EROE RESTA DOVE HA FESTEGGIATO. Assist (gi124, gi29) e gol dell'eroe (gi2, gi21) riusciti, forzati a passo fisso (film-1700.mjs, corpi accesi, 384x758), 11 s d'esito senza premere Continua.
// Testimone __CPM_G2085, un campione per fotogramma dopo l'esultanza: [scena, strada dal posto della festa, angolo petto-camera].
// [giro 3266] gi21 al posto di gi3: li' l'eroe festeggia a 1,0 u da dove e' partita l'azione e il rosso stava sulla soglia (0,9-1,01 contro 1).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const film = (gi, rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'ps2085-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: '0', CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '11', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__CPM_G2085', CPM_FLAGS: rosso ? '__CPM_NO_G2085' : '' } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(S); }); });
const conta = (S, gi) => { const v = S.filter(x => x[0] % 1000 === gi); return v.length < 30 ? null : { n: v.length, strada: Math.max(...v.map(x => x[1])), spalle: v.filter(x => Math.abs(x[2]) > 1.9).length }; };
const braccio = async rosso => { const [a, b] = await Promise.all([film('124,2', rosso), film('29,21', rosso)]); const E = [conta(a, 124), conta(b, 29), conta(a, 2), conta(b, 21)], G = [124, 29, 2, 21];
  for (let i = 0; i < 4; i++) if (!E[i]) { console.log('gi' + G[i] + (rosso ? ' rosso' : ' verde') + ' non giudicata: si ripete una volta'); E[i] = conta(await film(String(G[i]), rosso), G[i]); } /* ripetizione dichiarata: solo le scene senza campioni, una volta; ancora senza = rosso */
  return E; };
const [V, R] = [await braccio(0), await braccio(1)];
const okV = V.every(x => x && x.strada <= 0.5), okR = R.every(x => x && x.strada >= 1);
console.log((okV ? '✓' : '✗') + ' verde gi124 gi29 gi2 gi21 ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ posto-2085 verde' : '❌ posto-2085 ROSSO')); process.exit(okV && okR ? 0 : 1);
