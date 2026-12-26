#!/usr/bin/env node
/* [giro 2848 · PO-3075] NESSUNO COPRE L'EROE MENTRE CALCIA. Partita vera (seme 816, primo highlight: il marcatore superato insegue l'eroe). Testimone __CPM_G2848: distanza
   di lato, dalla linea camera-eroe, del corpo piu' vicino che sta in mezzo (fra 1,2 e 8 u dall'eroe). Dal regime (rampa finita) al calcio: verde mai sotto 0,85 u;
   rosso (__CPM_NO_G2848) sotto 0,5 u in almeno un ottavo dei fotogrammi. Meno di 10 fotogrammi = non giudicato = rosso. CPM_CASI=seme:hl,… */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const CASI = (process.env.CPM_CASI || '816:1').split(',').map(x => x.split(':'));
const gira = ([seme, hl], rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gv2848-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: 'shot', CPM_OGNI: '900', CPM_ARRAY: '__CPM_G2848', CPM_FLAGS: rosso ? '__CPM_NO_G2848' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    if (A.length) A = A.filter(r => r[0] === A[A.length - 1][0]);/* solo l'highlight chiesto */
    const R = A.filter(r => r[4] >= 1); fine({ n: R.length, minimo: R.length ? Math.min(...R.map(r => r[3])) : null, coperto: R.length ? +(R.filter(r => r[3] < 0.5).length / R.length).toFixed(2) : 0 }); }); });
const g = [];
await Promise.all(CASI.map(async c => { const [v, r] = await Promise.all([gira(c, 0), gira(c, 1)]);
  console.log(`seme ${c[0]} hl ${c[1]} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (v.n < 10 || r.n < 10) g.push(`${c}: non giudicato`); else { if (v.minimo < 0.85) g.push(`${c}: verde, un corpo a ${v.minimo} u dalla linea`); if (r.coperto < 0.125) g.push(`${c}: il rosso non copre (${r.coperto})`); } }));
console.log(g.length ? '❌ calcio-scoperto-2848 ROSSO: ' + g.join(' · ') : '✅ calcio-scoperto-2848: chi calcia si vede'); process.exit(g.length ? 1 : 0);
