#!/usr/bin/env node
// [giro 2972 PO-3199] MOMENTI CHE CONTANO: PASSAGGIO INTERCETTATO O CONTRASTO VINTO COL PALLONE LONTANO, LA CAMERA RESTA DIETRO L'EROE. Banco a passo fisso (film-1700.mjs, corpi accesi, 384x758), __CPM_CONTA2178=1.
// Misurato in partita vera (seme 950, hl 4 e 5): la camera cercava il viso dell'eroe, girava di 100-150 gradi e nell'ultimo secondo c'erano lui di profilo e la tribuna.
// Misura sulla camera DISEGNATA, ultimo secondo dell'esito (30 fotogrammi): porta avversaria dentro il quadro in orizzontale, eroe dentro.
// gi168 (contrasto): al banco il pallone resta al piede, quindi «pallone lontano» e' provocato dalla sonda (__CPM_OST2972); la partita vera sta nel rapporto.
// [giro 3603] la porta conta come dentro se si vede il centro o almeno un palo: in gi168 l'eroe ora corre piu' largo e il solo centro usciva di pochi gradi dal bordo con mezza porta in vista (il rosso resta a 0).
// [giro 3734] dal 3734 la camera gira quanto basta per tenere anche il pallone rubato e la porta puo' uscire: lo giudica intercetto-quadro-3734. Qui la 3734 e' spenta in tutti e due i bracci.
// Verde: porta ed eroe dentro almeno nel 90%. Rosso (__CPM_NO_G2972): porta dentro al massimo nel 30%. Meno di 60 fotogrammi: «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const SCENE = [['21', '2', 'fail', 'intercepted'], ['168', '0', 'success', '']], TELA = 0.51; // larghezza/altezza della tela 3D a 384x758
const film = ([gi, az, es, kind], rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'fg2972-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: az, CPM_ESITO: es, CPM_SEC: '4', CPM_OGNI: '0',
    CPM_W: '384', CPM_H: '758', CPM_INIT: kind ? `window.__CPM_FORCE_KIND='${kind}'` : 'window.__CPM_OST2972=1', CPM_FLAGS: '__CPM_CONTA2178=1,__CPM_NO_G3734' + (rosso ? ',__CPM_NO_G2972' : '') } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const T = (S[gi] || []).filter(f => f.ph === 'hl_result' && f.c && f.dir && f.hf && f.hh), F = T.slice(-30);
    const porta = f => [-3.66, 0, 3.66].some(z => palo(f, z)), palo = (f, z) => { const e0 = Math.atan2(z - f.c[2], 48.6 - f.c[0]) - Math.atan2(f.dir[1], f.dir[0]), e = Math.atan2(Math.sin(e0), Math.cos(e0)); return Math.abs(e) < 1.5 && Math.abs(Math.tan(e)) <= Math.tan(f.fov * Math.PI / 360) * TELA; };
    const dentro = q => q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1, q = fn => +(F.filter(fn).length / Math.max(1, F.length)).toFixed(2);
    ok({ n: T.length, porta: q(porta), eroe: q(f => dentro(f.hf) && dentro(f.hh)) }); }); });
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
const V = await Promise.all(SCENE.map(s => film(s, 0))), R = await Promise.all(SCENE.map(s => film(s, 1)));
SCENE.forEach(([g], i) => { const v = V[i], r = R[i]; console.log(`  gi${g} verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (v.n < 60 || r.n < 60) return no(`gi${g}: non giudicato`);
  if (!(v.porta >= 0.9 && v.eroe >= 0.9)) no(`gi${g}: porta o eroe fuori dal quadro`); if (!(r.porta <= 0.3)) no(`gi${g}: il rosso non cade`); });
console.log(ko ? '❌ finale-gira-2972 ROSSO' : '✅ finale-gira-2972 verde'); process.exit(ko ? 1 : 0);
