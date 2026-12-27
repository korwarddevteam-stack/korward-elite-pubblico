#!/usr/bin/env node
/* [giro 3201 · PO-3428] LO STACCO DI TESTA SI VEDE E IL PALLONE PARTE DALLA FRONTE. Partita vera, cross del motore e colpo di testa
   (seme 826 hl 5). Testimone __CPM_G3201: quota di pallone e corpo per fotogramma. Verde: salto di almeno 0,5 u; nei primi tre fotogrammi
   del volo il pallone non sta piu' di 0,3 u sotto la testa (1,61 u da fermo); l'eroe si muove entro 0,45 s dalla partenza del cross.
   Rosso (__CPM_NO_G3201): pallone oltre 0,3 u sotto la testa e salto sotto 0,45. CPM_CASI=seme:hl,... Due bracci insieme, ~2 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const CASI = (process.env.CPM_CASI || '826:5').split(',').map(x => x.split(':'));
const gira = ([seme, hl], rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'st3201-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: 'shot', CPM_OGNI: '9999', CPM_ARRAY: '__CPM_G3201', CPM_FLAGS: rosso ? '__CPM_NO_G3201' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    if (A.length) A = A.filter(r => r[0] === A[A.length - 1][0]);
    const volo = A.filter(r => r[1] > 0).slice(0, 3); let t = 0, via = null; for (const r of A) { t += r[6]; if (via == null && Math.hypot(r[4] - A[0][4], r[5] - A[0][5]) > 0.05) via = +t.toFixed(2); }
    fine({ n: A.length, volo: volo.length, salto: A.length ? Math.max(...A.map(r => r[3])) : null, sotto: volo.length ? +Math.max(...volo.map(r => r[3] + 1.61 - r[2])).toFixed(2) : null, via }); }); });
const g = [];
for (const c of CASI) { const [v, r] = await Promise.all([gira(c, 0), gira(c, 1)]);
  console.log(`seme ${c[0]} hl ${c[1]} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (v.n < 20 || r.n < 20 || v.volo < 3 || r.volo < 3) { g.push(`${c}: non giudicato`); continue; }
  if (v.salto < 0.5) g.push(`${c}: verde, salto di ${v.salto} u`); if (v.sotto > 0.3) g.push(`${c}: verde, pallone ${v.sotto} u sotto la testa`); if (v.via == null || v.via > 0.45) g.push(`${c}: verde, l'eroe parte a ${v.via} s`);
  if (r.salto >= 0.45 || r.sotto <= 0.3) g.push(`${c}: il rosso non separa`); }
console.log(g.length ? '❌ stacco-testa-3201 ROSSO: ' + g.join(' · ') : '✅ stacco-testa-3201: stacco vero e pallone dalla fronte'); process.exit(g.length ? 1 : 0);
