#!/usr/bin/env node
/* [giro 2847 · PO-3074] IL TIRO DELL'EROE PARTE FORTE E RALLENTA. Partite vere: velocita' VISTA del pallone (strada fatta diviso tempo dello schermo, testimone
   __CPM_G2847) nel primo e nell'ultimo terzo del volo. Verde: l'arrivo non e' piu' veloce della partenza (rapporto <= 0,95) e non sotto la meta'; durata del volo e
   lunghezza uguali al rosso entro il 6%. Rosso (__CPM_NO_G2847): il pallone accelera (rapporto >= 1,08). Volo assente o corto = non giudicato = rosso.
   CPM_CASI=seme:hl,… */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const CASI = (process.env.CPM_CASI || '816:1,821:3').split(',').map(x => x.split(':'));
const gira = ([seme, hl], rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gv2847-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: 'shot', CPM_OGNI: '900', CPM_ARRAY: '__CPM_G2847', CPM_FLAGS: rosso ? '__CPM_NO_G2847' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    A = A.filter(r => /shot|header|penalty|freekick/.test(r[1])); const fino = A.findIndex((r, i) => i && r[2] < A[i - 1][2]); if (fino > 0) A = A.slice(0, fino);
    const e = A.findIndex(r => r[2] >= 1); if (e > 0) A = A.slice(0, e);/* il fotogramma d'arrivo e' tronco */
    if (A.length < 8) return fine({ n: A.length });
    const v = A.slice(1).map((r, i) => (r[2] - A[i][2]) * r[3] / Math.max(.001, r[4])), t = Math.max(2, Math.floor(v.length / 3)), m = L => L.reduce((a, b) => a + b, 0) / L.length;
    fine({ n: A.length, tipo: A[0][1], L: A[0][3], t: +A.reduce((a, r) => a + r[4], 0).toFixed(2), da: +m(v.slice(0, t)).toFixed(1), a: +m(v.slice(-t)).toFixed(1) }); }); });
const g = [];
await Promise.all(CASI.map(async c => { const v = await gira(c, 0), r = await gira(c, 1), q = x => x.a / x.da;
  console.log(`seme ${c[0]} hl ${c[1]} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (v.n < 8 || r.n < 8) g.push(`${c}: non giudicato`); else {
    if (!(q(v) <= 0.95 && q(v) > 0.5)) g.push(`${c}: verde, da ${v.da} a ${v.a} u/s`); if (!(q(r) >= 1.08)) g.push(`${c}: il rosso non accelera`);
    if (Math.abs(v.t / r.t - 1) > 0.06 || Math.abs(v.L / r.L - 1) > 0.06) g.push(`${c}: volo diverso (${v.t}/${r.t} s, ${v.L}/${r.L} u)`); } }));
console.log(g.length ? '❌ tiro-parte-forte-2847 ROSSO: ' + g.join(' · ') : '✅ tiro-parte-forte-2847: il tiro parte forte e rallenta'); process.exit(g.length ? 1 : 0);
