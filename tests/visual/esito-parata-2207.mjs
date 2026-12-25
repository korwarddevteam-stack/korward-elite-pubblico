#!/usr/bin/env node
// [giro 2207 PO-2434] TIRO DEL COMPAGNO PARATO: IL RIQUADRO DELL'ESITO ARRIVA SUBITO DOPO LA PARATA. Partita vera a passo fisso (film-1700.mjs, seme 84, terzo saliente, assist che il compagno tira addosso al portiere,
// highlight normale). Si misura il tempo DI SCENA fra la respinta del portiere (post-arco «deflect») e il riquadro (registro __CPM_REV95).
// Verde: fra 0,45 e 1,0 s (mai prima che la respinta si veda). Rosso (__CPM_NO_G2207): almeno 1,8 s. Nessuna respinta o nessun riquadro = «non giudicato» = rosso.
// [giro 2275] il giro 2253 distribuisce diversamente le scene dell'eroe: qui e' spento nei due bracci, cosi' il seme ritrova la stessa azione.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const film = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2207-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '84', CPM_NOME: '84', CPM_HL: '3', CPM_ESITO: 'fail', CPM_POLITICA: 'assist',
    CPM_OGNI: '3', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_CB95,__CPM_REV95', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_REC=1,__CPM_NO_G2253' + (rosso ? ',__CPM_NO_G2207' : '') } });
  p.on('exit', () => { let I = []; try { I = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const V = I.map(x => ({ c: x.v && x.v.__CPM_CB95, r: (x.v && x.v.__CPM_REV95) || [] })).filter(x => x.c), a = V.find(x => x.c.pat === 'deflect');
    if (!a) return ok({ n: V.length, s: null }); const t0 = a.c.ck - a.c.pt, r = V.flatMap(x => x.r).map(x => x.c103 && x.c103.ck).find(ck => ck >= t0);
    ok({ n: V.length, s: r == null ? null : +(r - t0).toFixed(2) }); }); });
const [V, R] = await Promise.all([film(0), film(1)]);
const okV = V.s != null && V.s >= 0.45 && V.s <= 1.0, okR = R.s != null && R.s >= 1.8;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ esito-parata-2207 verde' : '❌ esito-parata-2207 ROSSO')); process.exit(okV && okR ? 0 : 1);
