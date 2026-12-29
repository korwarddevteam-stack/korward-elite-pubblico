#!/usr/bin/env node
/* [giro 2932 · PO-3159] GUARDIANO: LA PUNIZIONE «RASOTERRA» CHE PRENDE IL PALO CORRE A TERRA, SOTTO LA BARRIERA CHE SALTA. Visto in partita (seme 883, quarta azione): il pallone
   passava a quota 1,5 a 0,2 u da un uomo di barriera, cioe' attraverso la testa. Scena forzata (gi13, «Tiro rasoterra», esito palo), corpi accesi, passo fisso (film-1700).
   Verde: pallone sotto 0,6 u per tutto il volo fino a x 46. Rosso (__CPM_NO_G2932): oltre 1 u. «Non giudicato» = rosso. Uso: node raso-palo-2932.mjs */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const SONDA = `window.__RP=[];(()=>{const g=()=>{requestAnimationFrame(g);try{if(!window.__CPM_PHASE||window.__CPM_PHASE()!=='hl_result')return;const B=window.__CPM_BALL();window.__RP.push([B.x-50,(B.y-50)*.68,B.worldY,window.__CPM_SCENET]);}catch(e){}};requestAnimationFrame(g);})();`;
const film = rosso => new Promise(ok => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rp2932-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_GI: '13', CPM_AZ: '1', CPM_ESITO: 'fail', CPM_SEC: '6.1', CPM_OGNI: '0', CPM_TOD: 'day', CPM_INIT: SONDA, CPM_ARRAY: '__RP',
    CPM_FLAGS: '__CPM_NO_G628,__CPM_FORCE_KIND=post' + (rosso ? ',__CPM_NO_G2932' : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    let i0 = -1; for (let i = 1; i < A.length; i++) { const dt = A[i][3] - A[i - 1][3]; if (dt > 1e-3 && (A[i][0] - A[i - 1][0]) / dt > 12) { i0 = i; break; } }
    if (i0 < 0) return ok(null); const V = []; for (let i = i0; i < A.length && A[i][0] < 46 && A[i][0] >= A[i - 1][0] - .05; i++) V.push(A[i]);
    const fine = A.slice(i0).reduce((m, r) => r[0] > m[0] ? r : m, A[i0]); ok(V.length < 6 || fine[0] < 46.5 ? null : { y: +Math.max(...V.map(r => r[2])).toFixed(2), x: +fine[0].toFixed(1), z: +fine[1].toFixed(1), n: V.length }); }); });
const [v, r] = await Promise.all([film(0), film(1)]); const okV = !!v && v.y < 0.6, okR = !!r && r.y > 1;
console.log(`VERDE ${!v ? 'NON GIUDICATO' : okV ? 'ok' : 'KO'}: ${JSON.stringify(v)} · ROSSO ${!r ? 'NON GIUDICATO' : okR ? 'ok' : 'KO'}: ${JSON.stringify(r)}`);
console.log(okV && okR ? '✅ raso-palo-2932: il rasoterra che prende il palo corre a terra' : '❌ raso-palo-2932 ROSSO'); process.exit(okV && okR ? 0 : 1);
