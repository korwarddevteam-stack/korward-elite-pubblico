// [giro 1809 PO-2036] IL PALLONE SI VEDE ARRIVARE IN PORTA. Tiri riusciti forzati a passo fisso (film-1700.mjs con CPM_GI, corpi accesi, 412 px), camera DISEGNATA.
// Verde, dal calcio a 0,2 s dopo l'arrivo: pallone fuori dal quadro in al massimo 1 fotogramma da 33 ms per scena ed eroe mai tagliato in piu' di 2.
// Rosso (__CPM_NO_G1809): su almeno 4 scene su 5 il pallone esce per 3 fotogrammi o piu' (misurati 4-10).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const SCENE = ['76', '77', '86', '88', '104'];
const film = rosso => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'at1809-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'inherit', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: SCENE.join(','), CPM_AZ: 0,
    CPM_ESITO: 'success', CPM_OGNI: 0, CPM_SEC: 3.6, CPM_FLAGS: rosso ? '__CPM_NO_G1809' : '' } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(S); });
});
const dentro = p => !!p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1;
const misura = F => { F = (F || []).filter(f => f.ph === 'hl_result' && f.b && f.hf && f.hh);
  const a = F.findIndex(f => f.arc); if (a < 0) return null; let z = a; while (z + 1 < F.length && F[z + 1].arc) z++; const V = F.slice(a, z + 7); if (V.length < 30) return null;
  return { n: V.length, pallone: V.filter(f => !dentro(f.b)).length, eroe: V.filter(f => !dentro(f.hf) || !dentro(f.hh)).length }; };
let ko = 0, rossi = 0; const no = m => { console.log('✗ ' + m); ko++; };
const [V, R] = await Promise.all([film(false), film(true)]);
for (const gi of SCENE) { const v = misura(V[gi]), r = misura(R[gi]); console.log(`  gi${gi} fotogrammi fuori: verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) { no(`gi${gi}: non giudicato`); continue; }
  if (v.pallone > 1) no(`gi${gi}: pallone fuori dal quadro per ${v.pallone} fotogrammi`); if (v.eroe > 2) no(`gi${gi}: eroe tagliato per ${v.eroe} fotogrammi`); if (r.pallone >= 3) rossi++; }
if (rossi < 4) no(`il rosso cade solo su ${rossi} scene`);
console.log(ko ? '❌ arrivo-tiro-1809 ROSSO' : '✅ arrivo-tiro-1809 verde');
process.exit(ko ? 1 : 0);
