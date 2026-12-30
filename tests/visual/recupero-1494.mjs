#!/usr/bin/env node
/* GUARDIANO recupero-1494 — giro 1494, PO-1721. L'eroe che prende il pallone gia' oltre il limite dell'area avversaria si fermava sul posto, a 0,8-1,1 u dal battuto, corpo contro corpo, fino alla
   fine della scena. Ora fa comunque 5 u di conduzione lontano dal battuto, poi si ferma. Testimone __CPM_G1494 {eroe, p0x (x logica della presa), corsa, dB (distanza dal battuto), fermo} dal driver _post31.
   [giro 3943] Si misura su duelli vinti PROVOCATI a passo fisso (film-1700, come conduzione-1498): la partita vera del seme 108 non produce piu' nessuna presa dell'eroe oltre il limite e il controllo
   restava «non giudicato» dopo otto minuti; ora ~1 min. Stesse soglie di prima.
   VERDE: ogni presa dell'eroe (p0x >= 80) finisce con corsa >= 4 u e dB >= 3 u. gi130 fa da apertura e non si giudica qui: il suo scarto (2,86 u) lo dice conduzione-1498.
   ROSSO (__CPM_NO_G1494, la regola di prima): almeno una finisce con dB < 2 u. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const FILA = (process.env.CPM_GI || '130,139,168,183').split(',').map(Number);
const INIT = `window.__C98=[];window.__CPM_REC1494=1;(()=>{let u=-1;setInterval(()=>{try{const t=window.__CPM_SCENET||0,W=window.__CPM_G1494;if(t===u||!W||window.__CPM_PHASE()!=="hl_result")return;u=t;
window.__C98.push([(window.__CPM_CURSIT()||{}).gi,JSON.parse(JSON.stringify(W))]);}catch(e){}},8)})();`;
const braccio = flag => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'r1494-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { CPM_CASO: '1', ...process.env, CPM_POS: '88,46', CPM_INIT: INIT, CPM_ARRAY: '__C98', CPM_SEME: '42', CPM_GI: FILA.join(','), CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '4', CPM_OGNI: '0', CPM_W: '384', CPM_H: '600', CPM_DSF: '0.4', CPM_OUT: out, CPM_FLAGS: flag } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
    ok(FILA.map(gi => { let u = null, prima = new Set(), visto = false; for (const [g, W] of A) { const K = Object.keys(W); if (g !== gi) { if (!visto) K.forEach(k => prima.add(k)); continue; } visto = true; for (const k of K) if (!prima.has(k)) u = W[k]; } return { gi, w: u }; })); }); });
const [V, R] = await Promise.all([braccio(''), braccio('__CPM_NO_G1494')]);
const oltre = q => !!(q.w && q.w.eroe && q.w.p0x >= 80 && q.w.fermo && q.w.dGK != null), dice = q => q.w ? `presa a x ${q.w.p0x} · corsa ${q.w.corsa} · eroe-battuto ${q.w.dB} · dal portiere ${q.w.dGK} u` : 'nessuna presa';
const GIUDICATE = FILA.filter(g => g !== 130);
let ok = true; for (const q of V.filter(q => GIUDICATE.includes(q.gi))) { const p = oltre(q) && q.w.corsa >= 4 && q.w.dB >= 3; ok = ok && p; console.log(`${p ? '✅' : '❌'} verde gi${q.gi}: ${oltre(q) ? '' : 'NON GIUDICATA, '}${dice(q)}`); }
for (const q of R) console.log(`· rosso gi${q.gi}: ${dice(q)}`);
const okR = R.some(q => GIUDICATE.includes(q.gi) && q.w && q.w.eroe && q.w.dB < 2);
console.log(ok && okR ? '✅ recupero-1494 VERDE (verde col verde, rosso col rosso)' : `❌ recupero-1494 ROSSO${okR ? '' : ' (il rosso non si vede)'}`);
process.exit(ok && okR ? 0 : 1);
