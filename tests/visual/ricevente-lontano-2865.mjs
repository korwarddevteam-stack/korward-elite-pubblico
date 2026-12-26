#!/usr/bin/env node
/* [giro 2865 · PO-3092] IL COMPAGNO SERVITO VICINO ALLA PORTA NON TIRA ADDOSSO AL PORTIERE. Partita vera: seme 853 h3 (colpo di tacco per Spencer, passaggio da 16 m dalla linea).
   Testimoni: __CPM_G2865 (dove riceve: distanza dalla linea di porta) e __CPM_V2865 (nel volo del tiro, distanza in pianta fra pallone e compagno piu' vicino).
   Verde: riceve ad almeno 12 u e nessuno sta sotto 1,5 u dal pallone. Rosso (__CPM_NO_G2865): riceve sotto 10,5 u. Niente dati = non giudicato = rosso. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const [SEME, HL] = (process.env.CPM_CASO || '853:3').split(':');
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gv2865-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: SEME, CPM_HL: HL, CPM_POLITICA: 'shot', CPM_OGNI: '900', CPM_ARRAY: '__CPM_G2865,__CPM_V2865', CPM_FLAGS: rosso ? '__CPM_NO_G2865' : '' } });
  p.on('exit', () => { let A = {}; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || {}; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const G = A.__CPM_G2865 || {}; let V = A.__CPM_V2865 || []; if (V.length) V = V.filter(r => r[0] === V[V.length - 1][0]);
    fine({ porta: G.porta ?? null, volo: V.length, vicino: V.length ? Math.min(...V.map(r => r[1])) : null }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]), g = [];
console.log(`seme ${SEME} hl ${HL} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
if (v.porta == null || r.porta == null || !v.volo) g.push('non giudicato');
else { if (v.porta < 12) g.push(`verde, riceve a ${v.porta} u dalla porta`); if (v.vicino < 1.5) g.push(`verde, il pallone passa a ${v.vicino} u da un compagno`); if (r.porta > 10.5) g.push(`il rosso non mostra il difetto (${r.porta} u)`); }
console.log(g.length ? '❌ ricevente-lontano-2865 ROSSO: ' + g.join(' · ') : '✅ ricevente-lontano-2865: chi riceve tira da lontano e con la linea libera'); process.exit(g.length ? 1 : 0);
