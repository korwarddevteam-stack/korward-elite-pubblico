// [giro 1709 PO-1936] SUL GOL SUBITO LA NOSTRA RETE SI MUOVE. Scene difensive forzate a passo fisso (film-1700.mjs con CPM_GI, corpi accesi, 412 px), errore «goal_against».
// Verde: il pallone tocca la rete di fondo (x oltre -49,5) e resta in porta (fra -48,8 e -49,7, a terra); la rete si piega fra 0,1 e 1,1 u, dalla parte di fuori.
// Rosso (__CPM_NO_G1709): il pallone si ferma prima della rete (x -49,15) e la rete non si muove.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const SCENE = process.env.CPM_SCENE || '44,33,133,45';
const film = rosso => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'rn1709-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'inherit', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: SCENE, CPM_FALLO: 'goal_against',
    CPM_ESITO: 'fail', CPM_OGNI: 0, CPM_SEC: 5, CPM_FLAGS: rosso ? '__CPM_NO_G1709' : '' } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(S); });
});
const misura = F => { const e = (F || []).findIndex(f => f.bw && f.bw[0] < -48.4); if (e < 0) return null; const R = F.slice(e, e + 55), N = R.filter(f => f.rete && f.rete.l === -1).map(f => f.rete), u = R[R.length - 1].bw;
  return { n: R.length, fondo: +Math.min(...R.map(f => f.bw[0])).toFixed(2), fx: +u[0].toFixed(2), fy: +u[1].toFixed(2), piega: Math.max(0, ...N.map(q => q.piega)), fuori: Math.max(0, ...N.map(q => q.rete)), mosse: N.length }; };
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
const [V, R] = await Promise.all([film(false), film(true)]);
for (const gi of SCENE.split(',')) { const v = misura(V[gi]), r = misura(R[gi]); console.log(`  gi${gi} verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r || v.n < 50 || r.n < 50) { no(`gi${gi}: non giudicato, il pallone non e' entrato`); continue; }
  if (v.fondo > -49.5) no(`gi${gi}: il pallone non tocca la rete (${v.fondo})`); if (!(v.fx <= -48.8 && v.fx >= -49.7 && v.fy <= 0.5)) no(`gi${gi}: pallone finale ${v.fx}, ${v.fy}`);
  if (!(v.piega >= 0.1 && v.piega <= 1.1 && v.fuori >= 0.1)) no(`gi${gi}: piega della rete ${v.piega}, verso fuori ${v.fuori}`);
  if (r.fondo < -49.4 || r.mosse) no(`gi${gi}: il rosso non cade`); }
console.log(ko ? '❌ rete-nostra-1709 ROSSO' : '✅ rete-nostra-1709 verde');
process.exit(ko ? 1 : 0);
