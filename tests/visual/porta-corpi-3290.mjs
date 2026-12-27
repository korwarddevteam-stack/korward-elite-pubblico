#!/usr/bin/env node
/* [giro 3290 · PO-3517] NESSUNO PASSA ATTRAVERSO PALI E RETE (Antonio 27/12: nell'esultanza un avversario in corsa dentro il palo). Gol al banco (film-1700.mjs, corpi accesi, 384x758), 8 s dopo la scelta.
   Testimone __CPM_G3290: ogni corpo a meno di 0,6 u da palo o rete, per fotogramma, con la distanza dopo tutte le guide [scena, tempo di festa, corpo, portiere, portiere a terra, x, z, distanza].
   Misurato prima su 18 gol: 8 corpi dentro (distanza sotto 0,3), fino a 172 fotogrammi di fila. Verde: nessun corpo in piedi sotto 0,45. Rosso (__CPM_NO_G3290): almeno 2 corpi sotto 0,3.
   Scene non girate per intero = «non giudicato» = rosso. CPM_GI=… Due bracci insieme, ~2 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const GI = process.env.CPM_GI || '77,41,2,90';
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pc3290-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_GI: GI, CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '8', CPM_OGNI: '0', CPM_CEL: 'arms_up', CPM_HEAT: '0', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__CPM_G3290', CPM_FLAGS: rosso ? '__CPM_NO_G3290' : '' } });
  p.on('exit', c => { let A = null; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    if (c || !A) return fine(null); const S = A.filter(r => !r[4]);
    fine({ passi: S.length, dmin: S.length ? Math.min(...S.map(r => r[7])) : null, dentro: new Set(S.filter(r => r[7] < 0.3).map(r => r[0] + '/' + r[2])).size }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]);
console.log('verde ' + JSON.stringify(v) + ' · rosso ' + JSON.stringify(r)); const g = [];
if (!v || !r || !v.passi || !r.passi) g.push('non giudicato'); else { if (v.dmin < 0.45) g.push(`verde, corpo a ${v.dmin} u da palo o rete`); if (r.dentro < 1) g.push('il rosso non separa'); }
console.log(g.length ? '❌ porta-corpi-3290 ROSSO: ' + g.join(' · ') : '✅ porta-corpi-3290: nessuno attraversa la porta'); process.exit(g.length ? 1 : 0);
