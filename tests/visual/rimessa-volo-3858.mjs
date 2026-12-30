#!/usr/bin/env node
/* [giro 3858 · PO-4085] GUARDIANO «se scegli mentre la rimessa e' in volo il pallone non salta in avanti» — `npm run rimessa-volo-3858`.
   gi83 «Ricevi la rimessa del compagno», passo fisso (film-1700), corpi accesi: la scelta cade col pallone in aria. Alla scelta la rimessa passa da 13 a 19 u/s.
   Si guarda la strada del pallone in ogni fotogramma (33 ms) nel primo secondo dopo la scelta. Un passo a 19 u/s, con la parabola, sta sotto 1 u.
   VERDE: mai oltre 1,2 u. ROSSO (__CPM_NO_G3858): oltre 2 u (misurato 2,9). Pallone gia' ai piedi alla scelta = non giudicato = rosso.   (~40 s) */
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const INIT = `window.__RV=[];(()=>{let u=-1;setInterval(()=>{try{const t=window.__CPM_SCENET||0;if(t===u)return;u=t;const B=window.__CPM_BALL();window.__RV.push([t,window.__CPM_PHASE(),B.x-50,(B.y-50)*0.68,B.worldY!=null?B.worldY:B.h||0]);}catch(e){}},8)})();`;
const gira = flag => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rv3858-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_CASO: '1', CPM_OUT: dir, CPM_SEME: '3', CPM_GI: '83', CPM_AZ: '0', CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '2', CPM_W: '256', CPM_H: '505', CPM_DSF: '0.5', CPM_INIT: INIT, CPM_ARRAY: '__RV', CPM_FLAGS: flag } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const i = A.findIndex(q => q[1] === 'hl_result'); if (i < 1 || A[i][4] < 0.8) return fine(null); let m = 0;
    for (let k = i; k < A.length && A[k][0] - A[i][0] < 1; k++) m = Math.max(m, Math.hypot(A[k][2] - A[k - 1][2], A[k][3] - A[k - 1][3], A[k][4] - A[k - 1][4])); fine(+m.toFixed(2)); }); });
const [v, r] = await Promise.all([gira(''), gira('__CPM_NO_G3858')]), ok = v != null && r != null && v <= 1.2 && r > 2;
console.log(`verde  passo massimo del pallone ${v ?? 'non giudicato'} u (<= 1,2)\nrosso  ${r ?? 'non giudicato'} u (> 2)`);
console.log(ok ? '✅ rimessa-volo-3858 VERDE' : '❌ rimessa-volo-3858 ROSSO'); process.exit(ok ? 0 : 1);
