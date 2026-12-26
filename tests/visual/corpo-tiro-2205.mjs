#!/usr/bin/env node
// [giro 2205 PO-2432] SUL TIRO DEFILATO L'EROE E' INTERO, BRACCIA E GAMBA COMPRESE. Banco a passo fisso (film-1700.mjs, corpi accesi, 384x758), camera DISEGNATA: gi55 (testa sul secondo palo) sbagliata e segnata, gi2 sbagliata.
// Bordo del corpo = centro dell'eroe + 0,8 u di lato (0,41 della sua altezza sullo schermo, corretta per la forma della tela). Tagliato = oltre 1,02 di mezzo quadro. Si guardano i fotogrammi 30-75 dell'esito (1-2,5 s): prima l'inquadratura del tiro sta ancora entrando e comanda la regia sotto.
// [giro 2819 PO-3046] dalla 7.999.734 gi55 sbagliata finisce parata e l'eroe corre verso il bordo durante il tiro: il limite del 2493 vale anche li'. Il rosso spegne tutt'e due (col solo 2205: 8 tagliati con bordo 1,09 nella 734).
// Verde: al massimo 3 fotogrammi tagliati in ogni scena. Rosso (__CPM_NO_G2205): almeno 8 in gi55 sbagliata. Meno di 40 fotogrammi letti = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const TELA = 0.51; // larghezza/altezza della tela 3D a 384x758
const film = (esito, gi, rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2205-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: '0', CPM_ESITO: esito, CPM_SEC: '2.6', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_FLAGS: rosso ? '__CPM_NO_G2205,__CPM_NO_G2819' : '' } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok(Object.fromEntries(gi.split(',').map(g => { const F = (S[g] || []).filter(f => f.ph === 'hl_result' && f.hf && f.hh).slice(30, 75);
      const B = F.map(f => Math.max(Math.abs(f.hf[0]), Math.abs(f.hh[0])) + 0.41 * Math.abs(f.hh[1] - f.hf[1]) / TELA);
      return [`gi${g} ${esito}`, { n: F.length, tagliati: B.filter(b => b > 1.02).length, bordo: +Math.max(0, ...B).toFixed(2) }]; }))); }); });
const [v1, r1] = await Promise.all([film('fail', '55,2', 0), film('fail', '55,2', 1)]), v2 = await film('success', '55', 0), V = { ...v1, ...v2 };
const okV = Object.values(V).every(x => x.n >= 40 && x.tagliati <= 3), okR = r1['gi55 fail'].n >= 40 && r1['gi55 fail'].tagliati >= 8;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(r1) + '\n' + (okV && okR ? '✅ corpo-tiro-2205 verde' : '❌ corpo-tiro-2205 ROSSO')); process.exit(okV && okR ? 0 : 1);
