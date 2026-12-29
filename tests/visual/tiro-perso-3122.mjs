#!/usr/bin/env node
// [giro 3122 PO-3349] MOMENTI CHE CONTANO: TIRO O COLPO DI TESTA FALLITO, LA CAMERA RESTA DIETRO L'EROE. Banco a passo fisso (film-1700.mjs, corpi accesi, 384x758), __CPM_CONTA2178=1.
// Misurato in partita vera (seme 407, hl 7, 86', 1-2, testa murata): la camera cercava il viso dell'eroe, girava di circa 140 gradi in 1,5 s e restavano lui e la tribuna.
// Misura sulla camera DISEGNATA, ultimo secondo dell'esito (30 fotogrammi): porta avversaria dentro il quadro in orizzontale, eroe dentro.
// Verde: porta ed eroe dentro almeno nel 90%. Rosso (__CPM_NO_G3122): porta dentro al massimo nel 30%. Meno di 60 fotogrammi: «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const SCENE = (process.env.CPM_PROVA || '41:0:blocked,76:0:saved,61:0:blocked').split(',').map(s => { const [g, a, k] = s.split(':'); return [g, a, 'fail', k]; }), TELA = 0.51; // larghezza/altezza della tela 3D a 384x758
const film = ([gi, az, es, kind], rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'tp3122-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: az, CPM_ESITO: es, CPM_SEC: '4', CPM_OGNI: '0',
    CPM_W: '384', CPM_H: '758', CPM_INIT: `window.__CPM_FORCE_KIND='${kind}'`, CPM_FLAGS: '__CPM_CONTA2178=1' + (rosso ? ',__CPM_NO_G3122' : '') } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const T = (S[gi] || []).filter(f => f.ph === 'hl_result' && f.c && f.dir && f.hf && f.hh), F = T.slice(-30);
    const porta = f => { const e0 = Math.atan2(-f.c[2], 48.6 - f.c[0]) - Math.atan2(f.dir[1], f.dir[0]), e = Math.atan2(Math.sin(e0), Math.cos(e0)); return Math.abs(e) < 1.5 && Math.abs(Math.tan(e)) <= Math.tan(f.fov * Math.PI / 360) * TELA; };
    const dentro = q => q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1, q = fn => +(F.filter(fn).length / Math.max(1, F.length)).toFixed(2);
    ok({ n: T.length, porta: q(porta), eroe: q(f => dentro(f.hf) && dentro(f.hh)) }); }); });
let caduti = 0, ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
const V = [], R = []; for (const s of SCENE) { const [v, r] = await Promise.all([film(s, 0), film(s, 1)]); V.push(v); R.push(r); } // due film alla volta: la memoria del banco non ne regge sei
SCENE.forEach(([g], i) => { const v = V[i], r = R[i]; console.log(`  gi${g} verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (v.n < 60 || r.n < 60) return no(`gi${g}: non giudicato`);
  if (!(v.porta >= 0.9 && v.eroe >= 0.9)) no(`gi${g}: porta o eroe fuori dal quadro`); if (r.porta <= 0.3) caduti++; else if (r.porta > 0.7) no(`gi${g}: il rosso non cade`); });
if (caduti < 2) no(`il rosso cade solo su ${caduti} scene`);/* [giro 3747] il lato da cui la camera cerca il viso cambia con l'ora di partenza: una scena su tre a volte tiene la porta per meta' del tempo (0,5-0,63 contro 1 del verde) */
console.log(ko ? '❌ tiro-perso-3122 ROSSO' : '✅ tiro-perso-3122 verde'); process.exit(ko ? 1 : 0);
