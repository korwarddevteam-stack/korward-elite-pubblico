#!/usr/bin/env node
/* [giro 2846 · PO-3073] IL TIRO A GIRO DA VICINO NON SEMBRA TELECOMANDATO. Scena forzata gi4 riuscita (tiro a giro, corda circa 11 u; dal giro 3137: il seme 642 di prima oggi tira da 15,7 u, dove la regola quasi non agisce, 0,113 contro 0,14):
   la pancia laterale del volo disegnato (testimone __CPM_G2846: corda, scostamento) sta sotto l'11% della corda; rosso (__CPM_NO_G2846) sopra il 13%.
   Si controlla anche che da fuori area (corda da 18 u in su) la pancia sia quella di prima. Volo sopra i 18 u o assente = non giudicato = rosso. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const src = fs.readFileSync(path.join(import.meta.dirname, '../../src/12-three-match-view.jsx'), 'utf8');
const f = new Function('return ' + src.match(/const _pancia2846=(c=>.*);\n/)[1])(), lontano = [18, 20, 25, 30].every(c => Math.abs(f(c) - Math.min(2.6, c * 0.14)) < 1e-9);
const copie = (src.match(/_pancia2846\(/g) || []).length;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gv2846-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: '1', CPM_GI: '4', CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '3', CPM_W: '384', CPM_H: '758', CPM_DSF: '0.5', CPM_ARRAY: '__CPM_G2846', CPM_FLAGS: rosso ? '__CPM_NO_G2846' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const c = A.length ? A[0][1] : 0; fine({ n: A.length, corda: c, pancia: A.length ? Math.max(...A.map(r => r[2])) : 0 }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]), q = x => x.pancia / (x.corda || 1);
console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)} · da lontano uguale ${lontano} · punti che la leggono ${copie}`);
const ok = lontano && copie >= 3 && [v, r].every(x => x.n >= 6 && x.corda > 6 && x.corda < 18) && q(v) < 0.11 && q(r) > 0.13;
console.log(ok ? '✅ giro-vicino-2846: da vicino il pallone gira il giusto' : '❌ giro-vicino-2846 ROSSO'); process.exit(ok ? 0 : 1);
