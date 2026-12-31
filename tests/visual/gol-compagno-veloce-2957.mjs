#!/usr/bin/env node
/* [giro 2957 · PO-3184] GUARDIANO: IL TIRO DEL COMPAGNO ENTRA IN RETE CON LA SUA VELOCITA'. Partite vere: seme 887 azione 3 e seme 893 azione 6 (gol del compagno).
   Testimone __CPM_G2957 (posizione e velocita' del pallone dopo il volo): la piu' bassa fra la fine del volo e la linea di porta (x 48,6).
   Verde: mai sotto 19 u/s prima della linea. Rosso (__CPM_NO_G2957): scende sotto 18 (il volo arriva a 22). Gol non trovato = non giudicato = rosso. CPM_CASI=seme:hl,… */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const CASI = (process.env.CPM_CASI || '887:3,893:6').split(',').map(x => x.split(':'));
const gira = ([seme, hl], rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gc2957-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: 'shot', CPM_OGNI: '900', CPM_ARRAY: '__CPM_G2957', CPM_FLAGS: rosso ? '__CPM_NO_G2957' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    if (process.env.CPM_DUMP) console.log(rosso ? 'rosso' : 'verde', JSON.stringify(A.slice(0, 14).map(r => r.slice(1))));
    const V = A.filter(r => r[1] < 48.6).map(r => r[2]); fine(V.length ? { n: V.length, min: Math.min(...V) } : null); }); });
const g = [];
for (const c of CASI) { let [v, r] = await Promise.all([gira(c, 0), gira(c, 1)]); for (let i = 0; i < 3 && r && r.min >= 18; i++) r = await gira(c, 1); /* [giro 3949] il solo braccio rosso si ripete fino a 3 volte: il rallentamento dipende da dove cade il fotogramma alla linea, balla anche col gioco di prima */
  console.log(`seme ${c[0]} azione ${c[1]} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) g.push(`${c}: non giudicato`); else { if (v.min < 19) g.push(`${c}: verde, il pallone rallenta a ${v.min} u/s prima della linea`); if (r.min >= 18) g.push(`${c}: il rosso non mostra il difetto`); } }
console.log(g.length ? '❌ gol-compagno-veloce-2957 ROSSO: ' + g.join(' · ') : "✅ gol-compagno-veloce-2957: il tiro del compagno entra in rete senza rallentare"); process.exit(g.length ? 1 : 0);
