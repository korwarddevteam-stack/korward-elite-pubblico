// [giro 1708 PO-1935] SUL GOL SUBITO SI VEDE IL PALLONE CHE ENTRA NELLA NOSTRA PORTA. Scene difensive forzate a passo fisso (film-1700.mjs con CPM_GI, corpi
// accesi, 412 px, teatro acceso), azione con errore «goal_against». Si misura la camera DISEGNATA, dall'ingresso in rete (pallone oltre x -48,4) a 1,5 s dopo.
// Verde: pallone nel quadro in almeno il 90% dei fotogrammi, tutti e due i pali in almeno l'80%, eroe dentro in almeno il 95% da quando la camera parte,
// camera mai piu' di 2,8 u in un fotogramma da 33 ms (nessuno stacco scoperto). Rosso (__CPM_NO_G1708): in ogni scena scelta pallone e pali non si vedono.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const SCENE = process.env.CPM_SCENE || '44,33,132,134'/* la 133 non separa piu': nel rosso il pallone resta nel quadro per caso (0,87), la porta no */;
const film = rosso => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'gs1708-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'inherit', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: SCENE, CPM_FALLO: 'goal_against',
    CPM_ESITO: 'fail', CPM_OGNI: 0, CPM_SEC: 5, CPM_FLAGS: rosso ? '__CPM_NO_G1708' : '' } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(S); });
});
const dentro = p => !!p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1;
const misura = F => { const e = (F || []).findIndex(f => f.bw && f.bw[0] < -48.4); if (e < 0) return null;
  const R = F.slice(e, e + 45), q = f => +(R.filter(f).length / R.length).toFixed(2), g = F.findIndex(f => f.op && f.op.w > 0), C = g < 0 ? [] : F.slice(g);
  let passo = 0; for (let i = 1; i < C.length; i++) passo = Math.max(passo, Math.hypot(...C[i].c.map((v, k) => v - C[i - 1].c[k])));
  return { n: R.length, palla: q(f => dentro(f.b)), pali: q(f => dentro(f.op.a) && dentro(f.op.b)), eroe: C.length ? +(C.filter(f => dentro(f.hf) || dentro(f.hh)).length / C.length).toFixed(2) : null, passo: +passo.toFixed(2) }; };
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
const [V, R] = await Promise.all([film(false), film(true)]);
for (const gi of SCENE.split(',')) { const v = misura(V[gi]), r = misura(R[gi]); console.log(`  gi${gi} verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r || v.n < 40) { no(`gi${gi}: non giudicato, il pallone non e' entrato`); continue; }
  if (v.palla < 0.9 || v.pali < 0.8) no(`gi${gi}: pallone nel quadro ${v.palla}, pali ${v.pali}`);
  if (v.eroe == null || v.eroe < 0.95) no(`gi${gi}: eroe nel quadro ${v.eroe}`); if (v.passo > 2.8) no(`gi${gi}: salto di camera ${v.passo} u`);
  if (r.palla > 0.3 || r.pali > 0.3) no(`gi${gi}: il rosso non cade`); }
console.log(ko ? '❌ gol-subito-1708 ROSSO' : '✅ gol-subito-1708 verde');
process.exit(ko ? 1 : 0);
