#!/usr/bin/env node
/* [giro 3264 · PO-3491] IL COLPO DI TESTA «IN CORSA» E' UNO STACCO, non solo dall'angolo (giro 2698). Partita vera, seme 439 hl 2, «Stacco in corsa potente».
   Testimone __CPM_G3201: quota di pallone e corpo per fotogramma. Misurato prima: salto 0,08 u e pallone a 1,33-1,43, sotto il mento. Verde: colpo ad almeno 1,9 u, salto di almeno 0,5 e nei primi tre
   fotogrammi del volo pallone non piu' di 0,3 u sotto la testa. Rosso (__CPM_NO_G3264): colpo sotto 1,6 u. Meno di 20 passi = «non giudicato» = rosso. Due bracci insieme, ~2 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const CASI = (process.env.CPM_CASI || '439:2').split(',').map(x => x.split(':'));
const gira = ([seme, hl], rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ct3264-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: 'first', CPM_OGNI: '9999', CPM_ARRAY: '__CPM_G3201', CPM_FLAGS: rosso ? '__CPM_NO_G3264' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    if (A.length) A = A.filter(r => r[0] === A[A.length - 1][0]);
    const volo = A.filter(r => r[1] > 0).slice(0, 3); let t = 0, via = null; for (const r of A) { t += r[6]; if (via == null && Math.hypot(r[4] - A[0][4], r[5] - A[0][5]) > 0.05) via = +t.toFixed(2); }
    fine({ n: A.length, volo: volo.length, quota: volo.length ? volo[0][2] : null, salto: A.length ? Math.max(...A.map(r => r[3])) : null, sotto: volo.length ? +Math.max(...volo.map(r => r[3] + 1.61 - r[2])).toFixed(2) : null, via }); }); });
const g = [];
for (const c of CASI) { const [v, r] = await Promise.all([gira(c, 0), gira(c, 1)]);
  console.log(`seme ${c[0]} hl ${c[1]} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (v.n < 20 || r.n < 20 || v.volo < 3 || r.volo < 3) { g.push(`${c}: non giudicato`); continue; }
  if (v.quota < 1.9) g.push(`${c}: verde, colpo a ${v.quota} u`); if (v.salto < 0.5) g.push(`${c}: verde, salto di ${v.salto} u`); if (v.sotto > 0.3) g.push(`${c}: verde, pallone ${v.sotto} u sotto la testa`);
  if (r.quota > 1.6) g.push(`${c}: il rosso non separa`); }
console.log(g.length ? '❌ corsa-testa-3264 ROSSO: ' + g.join(' · ') : '✅ corsa-testa-3264: stacco vero e pallone dalla fronte'); process.exit(g.length ? 1 : 0);
