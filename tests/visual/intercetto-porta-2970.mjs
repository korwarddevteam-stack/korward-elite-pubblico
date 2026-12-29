#!/usr/bin/env node
// [giro 2970 PO-3197] PASSAGGIO INTERCETTATO, HIGHLIGHT NORMALE: LA CAMERA RESTA DIETRO L'EROE. Banco a passo fisso (film-1700.mjs, corpi accesi, 384x758), esito imposto «intercepted», __CPM_CONTA2178=0.
// Misurato in partita vera (seme 328 hl 1, uno-due con un compagno): la camera girava di lato e negli ultimi due secondi c'era solo l'eroe fermo nel prato vuoto; porta, compagni e chi aveva rubato palla mai piu'.
// Misura sulla camera DISEGNATA, fotogrammi dell'esito: centro della porta avversaria dentro il quadro in orizzontale, testa e piedi dell'eroe dentro. Due scene, ognuna su pagina nuova: gi21 azione 2 e gi60 azione 1 (misurato 1,00 contro 0,64 e 0,62).
// [giro 3734] dal 3734 la camera gira ancora, ma quanto basta per tenere anche il pallone, e la porta puo' uscire: lo giudica intercetto-quadro-3734. Qui la regola 3734 e' spenta in tutti e due i bracci e si misura solo la 2970.
// Verde: porta ed eroe dentro almeno nel 95%. Rosso (__CPM_NO_G2970): porta dentro al massimo nell'80%. Meno di 60 fotogrammi: «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const SCENE = [['21', '2'], ['60', '1']], TELA = 0.51; // larghezza/altezza della tela 3D a 384x758
const film = ([gi, az], rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'ip2970-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: az, CPM_ESITO: 'fail', CPM_SEC: '4', CPM_OGNI: '0',
    CPM_W: '384', CPM_H: '758', CPM_INIT: "window.__CPM_FORCE_KIND='intercepted'", CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G3734' + (rosso ? ',__CPM_NO_G2970' : '') } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const F = (S[gi] || []).filter(f => f.ph === 'hl_result' && f.c && f.dir && f.hf && f.hh);
    const porta = f => { const e0 = Math.atan2(-f.c[2], 48.6 - f.c[0]) - Math.atan2(f.dir[1], f.dir[0]), e = Math.atan2(Math.sin(e0), Math.cos(e0)); return Math.abs(e) < 1.5 && Math.abs(Math.tan(e)) <= Math.tan(f.fov * Math.PI / 360) * TELA; };
    const dentro = q => q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1, q = fn => +(F.filter(fn).length / Math.max(1, F.length)).toFixed(2);
    ok({ n: F.length, porta: q(porta), eroe: q(f => dentro(f.hf) && dentro(f.hh)) }); }); });
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
const V = await Promise.all(SCENE.map(s => film(s, 0))), R = await Promise.all(SCENE.map(s => film(s, 1)));
SCENE.forEach(([g], i) => { const v = V[i], r = R[i]; console.log(`  gi${g} verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (v.n < 60 || r.n < 60) return no(`gi${g}: non giudicato`);
  if (!(v.porta >= 0.95 && v.eroe >= 0.95)) no(`gi${g}: porta o eroe fuori dal quadro`); if (!(r.porta <= 0.8)) no(`gi${g}: il rosso non cade`); });
console.log(ko ? '❌ intercetto-porta-2970 ROSSO' : '✅ intercetto-porta-2970 verde'); process.exit(ko ? 1 : 0);
