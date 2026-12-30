#!/usr/bin/env node
// [giro 2720 PO-2947] LA FINTA DELL'EROE NON RIESCE: SI VEDE CHI VA VIA COL PALLONE. Misurato: la camera restava sull'eroe che rincorre e per 2,5 s si vedeva lui solo sul prato.
// [giro 3600] Prima era il secondo highlight della partita vera col seme 192: cambiato il motore quella scena non era piu' una finta («non giudicato» in tutti e due i bracci). Ora la scena e' forzata: film-1700, seme 61,
// gi30 «Dribbling centrale e conduci», esito sbagliato, highlight normale, passo fisso di 33 ms.
// Misura: ultimi 1,9 secondi dell'esito, quota di fotogrammi col pallone E la testa dell'eroe dentro il quadro disegnato. Rosso: __CPM_NO_G2720.
// [giro 3748] Dalla 812 col seme 61 l'eroe resta di fianco a chi scappa (pallone a 2,6 u: «non giudicato» in tutti e due i bracci). Ora seme 63 con partenza fissa: pallone a 3,2 u, verde 1,00, rosso 0,74; soglie invariate.
// Con la scena forzata il verde tiene insieme eroe e pallone per tutto il tempo (1,00 in 8 prove) e il rosso da 0,36 a 0,76: verde almeno 0,95, rosso al massimo 0,8.
// Meno di 58 fotogrammi, o pallone che non si allontana di 3 u dall'eroe: «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const quota = F => +(F.filter(g => Math.abs(g.b[0]) < 0.97 && Math.abs(g.b[1]) < 0.97 && Math.abs(g.hh[0]) < 0.95 && Math.abs(g.hh[1]) < 0.95).length / F.length).toFixed(2);
const film = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'fp2720-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_CASO: '1', CPM_SEME: '63', CPM_GI: '30', CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '0', CPM_FLAGS: '__CPM_NO_G2986=0,__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G2720' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/scene.json'))['30'] || []; } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const T = S.filter(x => x.ph === 'hl_result').filter(g => g && g.hw && g.bw && g.hh && g.b).slice(-58), dist = T.map(g => Math.hypot(g.bw[0] - g.hw[0], g.bw[2] - g.hw[1]));
    ok(T.length < 58 || Math.max(...dist) < 3 ? null : { n: T.length, lontano: +Math.max(...dist).toFixed(1), insieme: quota(T) }); }); });
const [V, R] = await Promise.all([film(0), film(1)]);
const okV = !!V && V.insieme >= 0.95, okR = !!R && R.insieme <= 0.8;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ finta-persa-2720 verde' : '❌ finta-persa-2720 ROSSO')); process.exit(okV && okR ? 0 : 1);
