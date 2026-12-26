#!/usr/bin/env node
/* [giro 2864 · PO-3091] LA CORSIA DEL TIRO RESTA LIBERA FINCHE' IL PALLONE VOLA. Partite vere: seme 846 h4 e 845 h4. Testimone __CPM_G2864: per ogni fotogramma del volo la distanza in
   pianta fra il pallone e il compagno piu' vicino. Verde: mai sotto 1,5 u. Rosso (__CPM_NO_G2864): sotto 1,2 u. Nessun fotogramma di volo = non giudicato = rosso. CPM_CASI=seme:hl,… */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const CASI = (process.env.CPM_CASI || '846:4,845:4').split(',').map(x => x.split(':'));
const gira = ([seme, hl], rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gv2864-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: 'shot', CPM_OGNI: '900', CPM_ARRAY: '__CPM_G2864', CPM_FLAGS: rosso ? '__CPM_NO_G2864' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    if (A.length) A = A.filter(r => r[0] === A[A.length - 1][0]);/* solo l'highlight chiesto */
    fine({ n: A.length, min: A.length ? Math.min(...A.map(r => r[2])) : null }); }); });
const g = [];
await Promise.all(CASI.map(async c => { const [v, r] = await Promise.all([gira(c, 0), gira(c, 1)]);
  console.log(`seme ${c[0]} hl ${c[1]} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v.n || !r.n) g.push(`${c}: non giudicato`); else { if (v.min < 1.5) g.push(`${c}: verde, il pallone passa a ${v.min} u da un compagno`); if (r.min > 1.2) g.push(`${c}: il rosso non mostra il difetto (${r.min} u)`); } }));
console.log(g.length ? '❌ corsia-volo-2864 ROSSO: ' + g.join(' · ') : '✅ corsia-volo-2864: in volo nessun compagno sulla linea del tiro'); process.exit(g.length ? 1 : 0);
