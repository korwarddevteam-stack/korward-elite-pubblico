#!/usr/bin/env node
/* [giro 2934 · PO-3161] GUARDIANO: CHI RICEVE SPALLE ALLA PORTA SI GIRA COL PALLONE AL PIEDE. Partita vera: seme 883, terza azione («Uno-due», poi tira il compagno).
   Testimone __CPM_G2934: quando parte il tiro del compagno, di quanto il pallone gli sta davanti, verso la porta. Verde: almeno 0,1 u davanti e a meno di 1 u da lui.
   Rosso (__CPM_NO_G2934): dietro di lui (sotto -0,2). Tiro non trovato = non giudicato = rosso. CPM_CASI=seme:hl,… */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const CASI = (process.env.CPM_CASI || '883:3').split(',').map(x => x.split(':'));
const gira = ([seme, hl], rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gp2934-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: 'shot', CPM_OGNI: '900', CPM_ARRAY: '__CPM_G2934', CPM_FLAGS: /* [giro 3914] la girata nuova spenta nei due bracci: qui si giudica il calcio girato di prima */ rosso ? '__CPM_NO_G2934,__CPM_NO_G3914,__CPM_NO_G3949' : '__CPM_NO_G3914' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); fine(A.length ? A[A.length - 1] : null); }); });
const g = [];
for (const c of CASI) { const [v, r] = await Promise.all([gira(c, 0), gira(c, 1)]);
  console.log(`seme ${c[0]} azione ${c[1]} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) g.push(`${c}: non giudicato`); else { if (v.av < 0.1 || v.d > 1) g.push(`${c}: verde, il pallone sta a ${v.av} u davanti a chi calcia`); if (r.av > -0.2) g.push(`${c}: il rosso non mostra il difetto (${r.av})`); } }
console.log(g.length ? '❌ gira-pallone-2934 ROSSO: ' + g.join(' · ') : '✅ gira-pallone-2934: il compagno si gira col pallone al piede'); process.exit(g.length ? 1 : 0);
