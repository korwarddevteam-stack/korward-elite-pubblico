#!/usr/bin/env node
// [giro 2636 PO-2863] PALLONE RUBATO: IL FINALE MOSTRA L'EROE DAVANTI, NON DI SCHIENA. Banco a passo fisso (film-1700.mjs, difese riuscite, momento che conta, corpi accesi, 384x758).
// Visto in partita vera (seme 152 hl 1): dopo il contrasto il corpo restava girato di 0,65-0,9 rad rispetto al «davanti» memorizzato, sotto la soglia che lo aggiorna; schiena per tutto il finale.
// In partita la scena non torna uguale a ogni corsa: qui lo scarto (camera a 1,5, corpo a 0,7) si provoca a contrasto finito (__CPM_OST2636, in entrambi i bracci).
// Misura per scena: angolo fra il davanti dell'eroe e la camera a fine scena (0 = viso, 1,57 = profilo, 3,14 = schiena), testimone __CPM_G2636.
// [giro 2783] nei due bracci il 2783 e' spento: col pallone al piede il davanti e' gia' la porta e il difetto provocato non nasce; questa regola serve ancora quando il pallone e' lontano.
// Verde: al massimo 1,75 in tutte e quattro (misurato 1,58-1,61). Rosso (__CPM_NO_G2636): almeno 1,95 in tre (misurato 2,14-2,21). Meno di 60 fotogrammi di finale in una scena = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = [36, 127, 135, 139];
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'vf2636-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: GI.join(','), CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '5', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__CPM_G2636', CPM_FLAGS: '__CPM_OST2636,__CPM_NO_G2783' + (rosso ? ',__CPM_NO_G2636' : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok(GI.map(g => { const F = A.filter(q => q[0] % 1000 === g && !q[2] && q[1] > 1.2); return { gi: g, n: F.length, fine: F.length ? Math.abs(F[F.length - 1][3]) : null }; })); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.every(q => q.n >= 60 && q.fine <= 1.75), okR = R.every(q => q.n >= 60) && R.filter(q => q.fine >= 1.95).length >= 3;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ viso-finale-2636 verde' : '❌ viso-finale-2636 ROSSO')); process.exit(okV && okR ? 0 : 1);
