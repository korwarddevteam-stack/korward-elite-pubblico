#!/usr/bin/env node
/* [giro 2866 · PO-3093] IL PALLONE CALCIATO O COLPITO DALL'EROE NON SFIORA LA TESTA DI NESSUNO. Partite vere: seme 862 h7 (colpo di testa in corsa) e 861 h3 (punizione a giro).
   Testimone __CPM_V2866: per ogni fotogramma del volo la distanza in pianta fra il pallone e il giocatore di movimento piu' vicino (compagno o avversario, eroe escluso).
   Verde: mai sotto la prima soglia del caso (0,8 di testa · 0,95 punizione). Rosso (__CPM_NO_G2866): sotto la seconda (0,7 · 0,9). Nessun fotogramma di volo = non giudicato = rosso. CPM_CASI=seme:hl:verde:rosso,… */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const CASI = (process.env.CPM_CASI || '862:7:0.8:0.7,861:3:0.95:0.9').split(',').map(x => x.split(':'));
const gira = ([seme, hl], rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gv2866-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: 'shot', CPM_OGNI: '900', CPM_ARRAY: '__CPM_V2866', CPM_FLAGS: rosso ? '__CPM_NO_G2866' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    if (A.length) A = A.filter(r => r[0] === A[A.length - 1][0]);/* solo l'highlight chiesto */
    fine({ n: A.length, min: A.length ? Math.min(...A.map(r => r[1])) : null }); }); });
const g = [];
for (const c of CASI) { const [v, r] = await Promise.all([gira(c, 0), gira(c, 1)]);
  console.log(`seme ${c[0]} hl ${c[1]} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v.n || !r.n) g.push(`${c}: non giudicato`); else { if (v.min < +(c[2] || 0.8)) g.push(`${c}: verde, il pallone passa a ${v.min} u da un giocatore`); if (r.min > +(c[3] || 0.7)) g.push(`${c}: il rosso non mostra il difetto (${r.min} u)`); } }
console.log(g.length ? '❌ testa-libera-2866 ROSSO: ' + g.join(' · ') : '✅ testa-libera-2866: nessuno col pallone addosso'); process.exit(g.length ? 1 : 0);
