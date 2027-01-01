#!/usr/bin/env node
// [giro 2116 PO-2343] ASSIST DA UN CROSS LUNGO: IL FINALE TORNA SULL'EROE. Partita vera a passo fisso (film-1700.mjs, seme 44, quarto highlight riuscito, prima azione: «Cross sul secondo palo»,
// corpi accesi, 384x758). Testimone __CPM_G96 ogni 8 fotogrammi nell'esito; il tratto giudicato comincia col pallone in rete (x > 48) e conta gli ultimi 6 fotogrammi guardati.
// Verde: in quei 6 la camera sta entro 12 u dall'eroe e la sua testa e' nel quadro. Rosso (__CPM_NO_G2116): la camera resta sul portiere battuto piu' a lungo.
// [giro 4071] Ora dopo l'assist l'eroe corre da chi ha segnato: arrivato a 24 u la camera torna su di lui anche col rosso, solo piu' tardi. Percio' si giudica l'ATTESA dalla rete al ritorno entro 12 u, in campioni
// di 8 fotogrammi: verde al massimo 6 (misurato 5 = 1,3 s, tre volte su tre), rosso almeno 7 (misurato 8 = 2,1 s).
// [giro 2275] il giro 2253 distribuisce diversamente le scene dell'eroe: qui e' spento nei due bracci, cosi' il seme ritrova la stessa azione.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = process.env.CPM_TIENI ? process.env.CPM_TIENI + (rosso ? '-rosso' : '-verde') : fs.mkdtempSync(path.join(os.tmpdir(), 'cl2116-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '44', CPM_NOME: '44', CPM_HL: '4', CPM_POLITICA: 'first', CPM_ESITO: 'success', CPM_OGNI: '8', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_G96', CPM_FLAGS: '__CPM_NO_G2253' + (rosso ? ',__CPM_NO_G2116' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} if (!process.env.CPM_TIENI) fs.rmSync(d, { recursive: true, force: true });
    const u = S.filter(x => x.ph === 'hl_result').map(x => x.v && x.v.__CPM_G96).filter(g => g && g.hw && g.bw && g.hh), i = u.findIndex(g => g.bw[0] > 48), w = i < 0 ? [] : u.slice(i), v = w.slice(-6), lon = w.findIndex(g => Math.hypot(g.c[0] - g.hw[0], g.c[2] - g.hw[1]) < 12), D = v.map(g => +Math.hypot(g.c[0] - g.hw[0], g.c[2] - g.hw[1]).toFixed(1));
    ok({ n: v.length, attesa: lon < 0 ? w.length : lon, D, dentro: v.filter(g => Math.abs(g.hh[0]) <= 1 && Math.abs(g.hh[1]) <= 1 && g.hh[2] <= 1).length }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n === 6 && V.dentro === 6 && V.D.every(d => d < 12) && V.attesa <= 6, okR = R.n === 6 && R.attesa >= 7;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ cross-lungo-2116 verde' : '❌ cross-lungo-2116 ROSSO')); process.exit(okV && okR ? 0 : 1);
