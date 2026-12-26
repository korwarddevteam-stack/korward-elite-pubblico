#!/usr/bin/env node
/* [giro 2845 · PO-3072] CHI CALCIA HA LO SPAZIO PER CALCIARE. Antonio 25/12: «le conclusioni sono veramente poco naturali».
   Partita vera (seme 822, terzo highlight, corpi accesi): dalla fine della rincorsa al pallone partito si legge la distanza DISEGNATA fra
   l'eroe che tira e l'avversario di movimento piu' vicino senza un gesto suo (testimone __CPM_G2845).
   Verde: nel gesto mai sotto 1,15 u. Rosso (__CPM_NO_G2845): sotto 0,95. Meno di 5 fotogrammi di gesto = non giudicato = rosso. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sp2845-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: '822', CPM_HL: '3', CPM_POLITICA: 'shot', CPM_OGNI: '900', CPM_ARRAY: '__CPM_G2845', CPM_FLAGS: rosso ? '__CPM_NO_G2845' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; if (!Array.isArray(A)) A = A.__CPM_G2845 || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const k = A.length ? A[A.length - 1][0] : null, G = A.filter(r => r[0] === k && r[1] === 'shot' && (r[2] == null || r[2] <= 0.1)); fine({ n: G.length, d: G.length ? Math.min(...G.map(r => r[3])) : null }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]);
console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const ok = v.n >= 5 && r.n >= 5 && v.d >= 1.15 && r.d < 0.95;
console.log(ok ? '✅ spazio-tiro-2845: il difensore lascia lo spazio per calciare' : '❌ spazio-tiro-2845 ROSSO'); process.exit(ok ? 0 : 1);
