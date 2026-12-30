#!/usr/bin/env node
/* [giro 3859 · PO-4086] GUARDIANO «dal palo del compagno il pallone ricade in area» — `npm run palo-compagno-3859`.
   Banco a passo fisso (film-1700, gi28 e gi29, palo del compagno provocato con __CPM_SPRECA174=post, corpi accesi).
   Dal fotogramma del legno si guarda per 2 s di scena dove arriva il pallone (testimone __CPM_W1807, x del pallone).
   VERDE: resta sempre oltre x 38 (palo a 48,6: al piu' 10 u indietro). ROSSO (__CPM_NO_G3859): sotto x 30 in ogni scena (misurato 21).
   Meno di 40 fotogrammi dopo il legno = non giudicato = rosso.   (~60 s) */
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const film = flag => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'pc3859-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: d, CPM_GI: '28,29', CPM_ESITO: 'fail', CPM_SEC: '8', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__CPM_W1807', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_SPRECA174=post' + flag } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')) || []; } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const K = {}; for (const f of A) (K[f.k] = K[f.k] || []).push(f);
    ok(Object.values(K).map(L => { const i = L.findIndex(f => f.pa === 'deflect'), F = i < 0 ? [] : L.slice(i, i + 60); return { n: F.length, min: F.length ? Math.min(...F.map(f => f.bx)) : null }; })); }); });
const [V, R] = await Promise.all([film(''), film(',__CPM_NO_G3859')]), pieni = L => L.length === 2 && L.every(g => g.n >= 40);
const okV = pieni(V) && V.every(g => g.min > 38), okR = pieni(R) && R.every(g => g.min < 30);
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ palo-compagno-3859 VERDE' : '❌ palo-compagno-3859 ROSSO')); process.exit(okV && okR ? 0 : 1);
