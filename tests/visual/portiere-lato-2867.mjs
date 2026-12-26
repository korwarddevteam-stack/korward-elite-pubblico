#!/usr/bin/env node
/* [giro 2867 · PO-3094] PRIMA DEL TIRO IL PORTIERE STA DAL LATO DI CHI CALCIA. Partite vere: seme 841 h7 (tiro a giro due azioni dopo un cross) e 861 h4 (conclusione di prima da sinistra).
   Testimone __CPM_V2867: dall'inizio del gesto al contatto, distanza di lato del portiere dalla linea fra l'eroe e il centro della porta.
   Verde: mai oltre 1,7 u. Rosso (__CPM_NO_G2867): oltre 2 u. Nessun fotogramma = non giudicato = rosso. CPM_CASI=seme:hl,… */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const CASI = (process.env.CPM_CASI || '841:7,861:4').split(',').map(x => x.split(':'));
const gira = ([seme, hl], rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gv2867-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: 'shot', CPM_OGNI: '900', CPM_ARRAY: '__CPM_V2867', CPM_FLAGS: rosso ? '__CPM_NO_G2867' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    if (A.length) A = A.filter(r => r[0] === A[A.length - 1][0]);/* solo l'highlight chiesto */
    fine({ n: A.length, max: A.length ? Math.max(...A.map(r => Math.abs(r[1]))) : null }); }); });
const g = [];
for (const c of CASI) { const [v, r] = await Promise.all([gira(c, 0), gira(c, 1)]);
  console.log(`seme ${c[0]} hl ${c[1]} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v.n || !r.n) g.push(`${c}: non giudicato`); else { if (v.max > 1.7) g.push(`${c}: verde, portiere a ${v.max} u dalla linea del tiro`); if (r.max < 2) g.push(`${c}: il rosso non mostra il difetto (${r.max} u)`); } }
console.log(g.length ? '❌ portiere-lato-2867 ROSSO: ' + g.join(' · ') : '✅ portiere-lato-2867: il portiere copre il lato di chi tira'); process.exit(g.length ? 1 : 0);
