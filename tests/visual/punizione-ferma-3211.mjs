#!/usr/bin/env node
/* [giro 3211 · PO-3438] GUARDIANO: LA PUNIZIONE SI BATTE CON LA RINCORSA E IL PALLONE FERMO. Scene forzate gi13, gi78 (tiro), gi14, gi15 (messa in area).
   Dal via al calcio (primo fotogramma col pallone che si alza o si sposta di 0,6 u in un passo): il pallone non si muove di oltre 0,15 u, l'eroe corre almeno 2,5 u
   e al calcio sta a meno di 1,1 u dal pallone, senza superarlo. Rosso (__CPM_NO_G3211): il pallone scivola di oltre 0,8 u prima del calcio.
   Orologio finto di film-1700: il risultato non dipende dal carico. CPM_SOLO=verde|rosso */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const GI = ['13', '78', '14', '15'];
const gira = flag => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pf3211-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_GI: GI.join(','), CPM_AZ: '0', CPM_ESITO: 'fail', CPM_OGNI: '0', CPM_SEC: '3.9'/* [giro 3615] la rincorsa vera dura di piu' */, CPM_W: '384', CPM_H: '758', CPM_FLAGS: flag } });
  const t = setTimeout(() => p.kill(), 300000);
  p.on('exit', () => { clearTimeout(t); let S = {}; try { S = JSON.parse(fs.readFileSync(dir + '/scene.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); fine(S); }); });
const misura = F => { if (!F || F.length < 60) return null; const P = F.map(f => f.bw), H = F.map(f => f.hw), d = (a, b, i = 2) => Math.hypot(a[0] - b[0], a[i] - b[2]);
  const c = P.findIndex((p, i) => i > 3 && (p[1] > 0.3 || d(p, P[i - 1]) > 0.6)); if (c < 0 || !H[0] || c + 6 > P.length) return null; const k = c - 1;
  const tx = P[k + 6][0] - P[k][0], tz = P[k + 6][2] - P[k][2], L = Math.hypot(tx, tz) || 1; /* verso del tiro */
  return { t: +(k * 0.033).toFixed(2), scivola: +Math.max(...P.slice(0, c - (c > 2 && P[c - 1][1] > P[c - 2][1] + 0.01 ? 1 : 0)).map(p => d(p, P[0])))/* il primo fotogramma del volo (si sta gia' alzando) non e' scivolamento */.toFixed(2), corsa: +Math.hypot(H[k][0] - H[0][0], H[k][1] - H[0][1]).toFixed(2),
    dist: +Math.hypot(P[k][0] - H[k][0], P[k][2] - H[k][1]).toFixed(2), oltre: +(((H[k][0] - P[k][0]) * tx + (H[k][1] - P[k][2]) * tz) / L).toFixed(2) }; };
const una = async br => { const S = await gira(br === 'rosso' ? '__CPM_NO_G3211' : ''), R = GI.map(g => misura(S[g]));
  const ok = R.every(Boolean) && (br === 'verde' ? R.every(r => r.scivola <= 0.15 && r.corsa >= 2.5 && r.dist < 1.1 && r.oltre < 0.1) : R.filter(r => r.scivola > 0.8).length >= 3);
  console.log(`${br.toUpperCase()} ${ok ? 'ok' : 'KO'}: ` + GI.map((g, i) => `gi${g} ` + (R[i] ? `calcio a ${R[i].t} s, pallone spostato ${R[i].scivola} u, rincorsa ${R[i].corsa} u, al calcio a ${R[i].dist} u (avanti ${R[i].oltre})` : 'non giudicato')).join(' · ')); return ok; };
const E = await Promise.all((process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso']).map(una)), ko = !E.every(Boolean);
console.log(ko ? '❌ punizione-ferma-3211 ROSSO' : '✅ punizione-ferma-3211: rincorsa vera e pallone fermo fino al calcio'); process.exit(ko ? 1 : 0);
