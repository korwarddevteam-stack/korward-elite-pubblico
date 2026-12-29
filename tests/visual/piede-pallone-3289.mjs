#!/usr/bin/env node
/* [giro 3289 · PO-3516] IL PIEDE CHE E' ARRIVATO SUL PALLONE LO TOCCA, E IL PALLONE VA. Partita vera, seme 445 hl 1, «Chiusura immediata» persa. Testimone __CPM_G3265 per fotogramma
   (tempo, eroe, pallone). Misurato prima: gamba distesa a 0,65 s, pallone fermo fino a 1,08 s con l'eroe che arretra di 0,6 u a piede teso (caviglia a 0,34 dal pallone, soglia 0,32).
   Verde: il pallone parte entro 0,95 s. Rosso (__CPM_NO_G3289): dopo 1,05 s. Meno di 40 passi = «non giudicato» = rosso. CPM_CASI=seme:hl,… Due bracci insieme, ~1,5 min. [giro 3422] col 3422 spento nei due bracci: libera il pallone anche nel rosso. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const CASI = (process.env.CPM_CASI || '445:1').split(',').map(x => x.split(':'));
const gira = ([seme, hl], rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pp3289-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: 'last', CPM_OGNI: '9999', CPM_ARRAY: '__CPM_G3265', CPM_FLAGS: '__CPM_NO_G3422=1' + (rosso ? ',__CPM_NO_G3289=1' : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    if (A.length) A = A.filter(r => r[0] === A[A.length - 1][0]);/* solo l'highlight chiesto */
    let t = 0; const F = A.map(r => [t += r[1], r[2], r[3], r[5], r[6]]), i = F.findIndex(r => r[0] >= 0.5), f = i < 0 ? null : F[i];
    const v = f && F.slice(i).find(r => Math.hypot(r[3] - f[3], r[4] - f[4]) > 0.4);
    fine({ n: F.length, parte: v ? +v[0].toFixed(2) : null }); }); });
const g = [];
for (const c of CASI) { const [v, r] = await Promise.all([gira(c, 0), gira(c, 1)]);
  console.log(`seme ${c[0]} hl ${c[1]} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (v.n < 40 || r.n < 40 || v.parte == null || r.parte == null) { g.push(`${c}: non giudicato`); continue; }
  if (v.parte > 0.95) g.push(`${c}: verde, il pallone parte a ${v.parte} s`); if (r.parte < 1.05) g.push(`${c}: il rosso non separa`); }
console.log(g.length ? '❌ piede-pallone-3289 ROSSO: ' + g.join(' · ') : '✅ piede-pallone-3289: il piede arriva e il pallone va'); process.exit(g.length ? 1 : 0);
