#!/usr/bin/env node
// [giro 2722 PO-2949] L'AVVERSARIO SALTA L'EROE: LA CAMERA LO SEGUE SUBITO, senza aspettare il riquadro dell'esito (per un secondo e piu' chi andava via col pallone stava tagliato sul bordo).
// Dal giro 3555 su scene forzate a passo fisso (film-1700, seme 61, gi130 e gi155, contrasto fallito, highlight normale): prima dipendeva dal secondo highlight di una partita vera, che a ogni modifica
// del motore poteva non essere piu' un contrasto perso («verde null, rosso null», gia' sulla 795).
// Misura: secondi fra quando il pallone supera l'eroe (1,2 u verso la nostra porta) e quando parte il finale. Verde: al massimo 0,4. Rosso (__CPM_NO_G2722): almeno 1. Finale o sorpasso mai visti: «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const SCENE = ['130', '155'];
const film = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'ss2722-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '61', CPM_GI: SCENE.join(','), CPM_ESITO: 'fail',
    CPM_SEC: '4', CPM_OGNI: '0', CPM_FLAGS: '__CPM_NO_G2986=0,__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G2722' : '') } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(SCENE.map(gi => misura(S[gi] || []))); }); });
function misura(F) { const i = F.findIndex(f => f.hw && f.bw && f.hw[0] - f.bw[0] > 1.2), n = F.findIndex(f => f.pp); return i < 0 || n < 0 ? null : { passa: i, finale: n, attesa: +(Math.max(0, n - i) * 0.033).toFixed(2) }; }
const [V, R] = await Promise.all([film(0), film(1)]); let ko = 0;
SCENE.forEach((gi, k) => { const v = V[k], r = R[k], okV = !!v && v.attesa <= 0.4, okR = !!r && r.attesa >= 1; if (!okV || !okR) ko++;
  console.log(`${okV ? '✓' : '✗'} gi${gi} verde ${JSON.stringify(v)}\n${okR ? '✓' : '✗'} gi${gi} rosso ${JSON.stringify(r)}`); });
console.log(ko ? '❌ saltato-subito-2722 ROSSO' : '✅ saltato-subito-2722 verde'); process.exit(ko ? 1 : 0);
