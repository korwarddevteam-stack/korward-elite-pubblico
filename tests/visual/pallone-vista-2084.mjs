#!/usr/bin/env node
// [giro 2084 PO-2311] NELLO STACCO SUL COMPAGNO IL PALLONE RESTA IN VISTA. Assist riusciti forzati a passo fisso (film-1700.mjs, corpi accesi, 384x758): gi122 e gi28 (passaggio lungo), gi29 (seconda consegna fino in porta), gi25 (compagno a ridosso della linea).
// Testimone __CPM_W1807 (fotogramma DISEGNATO). «Cieco» = fotogramma dello stacco col pallone fuori dal quadro, tolti i primi 12 (nero e arrivo alle spalle della camera); «vuoto» = ne' pallone ne' chi ha ricevuto nel quadro.
// Misurato (3 corse): verde 40-51 ciechi, rosso 134-165. Verde: in tutto al piu' 70 ciechi e 14 vuoti. Rosso (__CPM_NO_G2084): almeno 105 ciechi.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const film = (gi, az, rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'pv2084-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: az, CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '7', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__CPM_W1807', CPM_FLAGS: rosso ? '__CPM_NO_G2084' : '' } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(S); }); });
const dentro = q => !!q && q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1;
const conta = (S, gi) => { const v = S.filter(x => x.k % 1000 === gi && x.on && x.m).slice(12), c = v.filter(x => !dentro(x.b)); return v.length < 60 ? null : [c.length, c.filter(x => !dentro(x.m[1])).length]; };
const braccio = async rosso => { const [a, b] = await Promise.all([film('122,25', '0', rosso), film('28,29', '1', rosso)]); return [conta(a, 122), conta(a, 25), conta(b, 28), conta(b, 29)]; };
const [V, R] = [await braccio(0), await braccio(1)], tot = (a, i) => a.reduce((s, x) => s + x[i], 0);
const okV = V.every(Boolean) && tot(V, 0) <= 70 && tot(V, 1) <= 14, okR = R.every(Boolean) && tot(R, 0) >= 105;
console.log((okV ? '✓' : '✗') + ' verde [ciechi,vuoti] gi122 gi25 gi28 gi29 ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ pallone-vista-2084 verde' : '❌ pallone-vista-2084 ROSSO')); process.exit(okV && okR ? 0 : 1);
