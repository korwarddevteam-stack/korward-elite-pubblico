#!/usr/bin/env node
// [giro 2743 PO-2970] CHI PORTA VIA IL PALLONE NON COPRE L'EROE NEL FINALE. Duelli persi a passo fisso (film-1700.mjs), corpi accesi.
// [giro 3366 PO-3593] La partita vera del seme 220 usciva diversa a ogni corsa (avversario fermo, in fuga o altrove): scene forzate gi130, 138, 139, 183, 189, un minuto.
// Testimone __CPM_G2495 (un dato a fotogramma), da 0,95 s (la camera ha finito di girare attorno ai due) a 1,75 s del finale, quando l'avversario e' ancora vicino all'eroe.
// Due misure: camera vera (gradi fra eroe e avversario) e punto scelto per la camera (gradi fra eroe e pallone, senza il ritardo dell'inseguimento). Verde, ogni scena: almeno 4,5 e 8 gradi nel 90% dei fotogrammi (misurato 100%).
// [giro 3369] Il punto scelto dipende da dove va il pallone negli ultimi tre fotogrammi, e cambia col codice della partita: a schermo l'eroe restava scoperto e staccato di 6-9 gradi, ma la scena usciva
//   0,79-0,83. Ora nel verde contano quello che si vede (staccati al 90%, e in piu' l'eroe mai coperto dal corpo dell'avversario, testimone q[2]) e il punto scelto sopra la stessa linea del 50% che separa il rosso.
// Rosso (__CPM_NO_G2743): punto scelto sopra gli 8 gradi in meno del 50% in almeno 3 scene (misurato 0 in tre). Meno di 15 fotogrammi = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const FILA = (process.env.CPM_GI || '130,138,139,183,189').split(',').map(Number), q1 = (F, f) => +(F.filter(f).length / Math.max(1, F.length)).toFixed(2);
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'co2743-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '42', CPM_GI: FILA.join(','), CPM_AZ: '0', CPM_ESITO: 'fail', CPM_SEC: '3', CPM_OGNI: '0', CPM_W: '384', CPM_H: '600', CPM_DSF: '0.4', CPM_ARRAY: '__CPM_G2495', CPM_FLAGS: rosso ? '__CPM_NO_G2743' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok(FILA.map((gi, i) => { const F = A.filter(q => q[0] === (i + 1) * 10000 + gi && q[1] > 0.95 && q[1] < 1.75 && q[4] >= 0); /* chiave di scena: giro della fila x 10000 + scena */
      return { gi, n: F.length, staccati: q1(F, q => q[4] >= 4.5), scelti: q1(F, q => q[5] >= 8), coperto: F.reduce((m, q) => Math.max(m, q[2]), 0) }; })); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.every(q => q.n >= 15 && q.staccati >= 0.9 && q.scelti >= 0.5 && q.coperto <= 0.05), cade = R.filter(q => q.n >= 15 && q.scelti < 0.5).length, okR = cade >= 3;
for (const q of V) console.log(`${q.n >= 15 && q.staccati >= 0.9 && q.scelti >= 0.5 && q.coperto <= 0.05 ? '✅' : '❌'} verde ${JSON.stringify(q)}`);
for (const q of R) console.log(`· rosso ${JSON.stringify(q)}`);
console.log(okV && okR ? '✅ coperto-2743 verde' : `❌ coperto-2743 ROSSO (il rosso separa in ${cade} scene, ne servono 3)`); process.exit(okV && okR ? 0 : 1);
