#!/usr/bin/env node
/* GUARDIANO inseguimento-1495 — giro 1495, PO-1722.
   Contrasto dell'eroe fallito: finito l'inseguimento l'eroe restava fermo sul punto d'arrivo con le braccia aperte mentre il portatore avversario gli
   scappava alle spalle. Ora, se il vincitore dell'esito e' un loro, si gira e lo rincorre: punta 2,5 u dietro di lui, al piu' 7 u dal punto d'arrivo (src/12, ramo _hold31).
   Testimone __CPM_G1495 {chiave: {corsa (strada fatta dal punto d'arrivo), dW0, dW (distanza dal vincitore), vince}}.
   [giro 3302] Scene del catalogo forzate (film-1700, gi138, gi155, gi189, contrasto fallito): prima era la partita vera seme 110, dove il caso non capita piu' (non giudicato).
   VERDE: ogni contrasto perso ha corsa >= 3 u (misurato 7,4-7,7). ROSSO (__CPM_NO_G1495): almeno uno ha corsa < 1 u (misurato 0). Meno di 2 scene giudicate = rosso. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'sf-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '1', CPM_GI: '138,155,189', CPM_AZ: '0', CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '0',
    CPM_W: '384', CPM_H: '600', CPM_DSF: '0.4', CPM_ARRAY: '__Z', CPM_INIT: 'window.__CPM_REC1495=1;window.__Z=[];setInterval(()=>{window.__Z[0]=window.__CPM_G1495||null},100)', CPM_FLAGS: rosso ? '__CPM_NO_G1495' : '' } });
  p.on('exit', () => { let W = {}; try { W = JSON.parse(fs.readFileSync(d + '/array.json'))[0] || {}; } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(Object.values(W).filter(e => e.vince === 'altro')); }); });
const [V, R] = await Promise.all([braccio(false), braccio(true)]), N = 3;
const okV = V.length >= 2 && V.every(e => e.corsa >= 3), okR = R.length >= 2 && R.some(e => e.corsa < 1);
console.log(`${okV ? '✓' : '✗'} verde: corsa dell'eroe (u) ${V.map(e => e.corsa).join(' · ') || 'niente'} (${V.length} scene su ${N})\n${okR ? '✓' : '✗'} rosso: corsa dell'eroe (u) ${R.map(e => e.corsa).join(' · ') || 'niente'} (${R.length} scene su ${N})`);
console.log(okV && okR ? '✅ inseguimento-1495 VERDE (verde col verde, rosso col rosso)' : '❌ inseguimento-1495 ROSSO'); process.exit(okV && okR ? 0 : 1);
