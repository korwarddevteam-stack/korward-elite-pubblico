#!/usr/bin/env node
/* [giro 2849 · PO-3076] I COMPAGNI LIBERANO LA CORSIA DEL TIRO. Partita vera (seme 834 h2): un compagno senza compiti stava a un passo dall'eroe, fra lui e la porta.
   Testimone __CPM_G2849: distanza di lato dalla linea eroe-porta del compagno libero piu' vicino (fino a 9 u davanti all'eroe), per fotogramma. Fino al calcio: verde mai sotto
   2,2 u; rosso (__CPM_NO_G2849) sotto 1,2 u in almeno un terzo dei fotogrammi. Meno di 15 fotogrammi = non giudicato = rosso. CPM_CASI=seme:hl,… */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const CASI = (process.env.CPM_CASI || '834:2').split(',').map(x => x.split(':'));
const gira = ([seme, hl], rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gv2849-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: 'shot', CPM_OGNI: '900', CPM_ARRAY: '__CPM_G2849', CPM_FLAGS: rosso ? '__CPM_NO_G2849' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    if (A.length) A = A.filter(r => r[0] === A[A.length - 1][0]);/* solo l'highlight chiesto */
    const R = A.filter(r => !r[4]); fine({ n: R.length, minimo: R.length ? Math.min(...R.map(r => r[2])) : null, coperto: R.length ? +(R.filter(r => r[2] < 1.2).length / R.length).toFixed(2) : 0 }); }); });
const g = [];
await Promise.all(CASI.map(async c => { const [v, r] = await Promise.all([gira(c, 0), gira(c, 1)]);
  console.log(`seme ${c[0]} hl ${c[1]} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (v.n < 15 || r.n < 15) g.push(`${c}: non giudicato`); else { if (v.minimo < 2.2) g.push(`${c}: verde, un compagno a ${v.minimo} u dalla corsia`); if (r.coperto < 0.33) g.push(`${c}: il rosso non copre (${r.coperto})`); } }));
console.log(g.length ? '❌ corsia-tiro-2849 ROSSO: ' + g.join(' · ') : '✅ corsia-tiro-2849: la corsia del tiro è libera'); process.exit(g.length ? 1 : 0);
