#!/usr/bin/env node
/* [giro 2863 · PO-3090] SUL CROSS SI ARRIVA DI CORSA. Partite vere: colpo di testa e volée (semi 826 h5 e 833 h5; giro 3942: sul seme 831 h5 la volée da corner chiude il testimone quando la gamba parte, col pallone ancora a 11 u: gioco giusto, scena non piu' giudicabile). Testimone __CPM_G2863: posizione dell'eroe
   e del pallone per fotogramma mentre il cross vola. Verde: l'eroe percorre almeno 2,2 u, mai oltre 8 u/s, e alla fine del volo il pallone sta entro 1,3 u da lui (in pianta).
   Rosso (__CPM_NO_G2863): percorre meno di 0,6 u. Meno di 20 fotogrammi = non giudicato = rosso. CPM_CASI=seme:hl,… */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const CASI = (process.env.CPM_CASI || '826:5,833:5').split(',').map(x => x.split(':'));
const gira = ([seme, hl], rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gv2863-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: 'shot', CPM_OGNI: '900', CPM_ARRAY: '__CPM_G2863', CPM_FLAGS: rosso ? '__CPM_NO_G2863' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    if (A.length) A = A.filter(r => r[0] === A[A.length - 1][0]);/* solo l'highlight chiesto */
    let strada = 0, vmax = 0; for (let i = 1; i < A.length; i++) { const d = Math.hypot(A[i][1] - A[i - 1][1], A[i][2] - A[i - 1][2]); strada += d; if (A[i][3] > 0.005) vmax = Math.max(vmax, d / A[i][3]); }
    const u = A[A.length - 1]; fine({ n: A.length, strada: +strada.toFixed(2), vmax: +vmax.toFixed(1), pallone: u ? +Math.hypot(u[4] - u[1], u[5] - u[2]).toFixed(2) : null }); }); });
const g = [];
await Promise.all(CASI.map(async c => { const [v, r] = await Promise.all([gira(c, 0), gira(c, 1)]);
  console.log(`seme ${c[0]} hl ${c[1]} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (v.n < 20 || r.n < 20) g.push(`${c}: non giudicato`); else { if (v.strada < 2.2) g.push(`${c}: verde, l'eroe fa solo ${v.strada} u`); if (v.vmax > 8) g.push(`${c}: verde, scatto a ${v.vmax} u/s`);
    if (v.pallone > 1.3) g.push(`${c}: verde, il pallone arriva a ${v.pallone} u dall'eroe`); if (r.strada > 0.6) g.push(`${c}: il rosso corre (${r.strada} u)`); } }));
console.log(g.length ? '❌ rincorsa-testa-2863 ROSSO: ' + g.join(' · ') : '✅ rincorsa-testa-2863: sul cross si arriva di corsa'); process.exit(g.length ? 1 : 0);
