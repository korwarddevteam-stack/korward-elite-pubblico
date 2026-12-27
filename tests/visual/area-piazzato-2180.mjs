#!/usr/bin/env node
// [giro 2180 PO-2407] PUNIZIONE MESSA IN AREA: LA CAMERA SI AVVICINA DIETRO L'EROE. Banco a passo fisso (film-1700.mjs, gi14 e gi15 azione 0, esito «occasione creata», corpi accesi, 384x758), highlight normale (__CPM_CONTA2178=0).
// [giro 2819] Prima era la partita vera seme 70, che dalla 7.999.734 gioca un'altra azione. Quasi sempre se ne occupa la camera del cross (1281/1807): qui e' spenta nei due bracci, per giudicare il ramo che resta quando manca.
// Testimone __CPM_G96 negli ultimi 20 fotogrammi dell'esito: distanza in pianta fra camera (c) ed eroe (hw), e camera dalla parte opposta alla porta (dietro di lui).
// Verde: tutti fra 9 e 15 u e dietro (si vedono lui, la mischia e la porta). Rosso (__CPM_NO_G2180): al massimo 5 (la camera gli gira davanti e la mischia esce dal quadro). In entrambi almeno 50 fotogrammi d'esito, se no «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2180-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: '14,15', CPM_AZ: '0', CPM_INIT: "window.__CPM_FORCE_KIND='chance'", CPM_ESITO: 'success', CPM_SEC: '5.1', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G1281,__CPM_NO_G1807' + (rosso ? ',__CPM_NO_G2180' : '') } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok(['14', '15'].map(gi => { const G = (S[gi] || []).filter(g => g.ph === 'hl_result' && g.c && g.hw), u = G.slice(-20), r = u.map(g => Math.hypot(g.c[0] - g.hw[0], g.c[2] - g.hw[1]));
      return { n: G.length, min: +Math.min(...r).toFixed(1), max: +Math.max(...r).toFixed(1), bene: u.filter((g, i) => r[i] >= 9 && r[i] <= 15 && g.c[0] < g.hw[0] - 6).length }; })); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.every(g => g.n >= 50 && g.bene === 20), okR = R.every(g => g.n >= 50 && g.bene <= 5);
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ area-piazzato-2180 verde' : '❌ area-piazzato-2180 ROSSO')); process.exit(okV && okR ? 0 : 1);
