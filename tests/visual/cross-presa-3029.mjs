#!/usr/bin/env node
/* [giro 3029 · PO-3256] GUARDIANO: IL CROSS PRESO DAL PORTIERE NON ACCELERA VERSO I GUANTI. Scene forzate con esito «saved»: gi102, gi91, gi87, gi100.
   Ultimi 14 fotogrammi (33 ms) prima che il volo finisca: il pallone non frena sotto 12 u/s, non supera 28 u/s e arriva a meno di 1,2 u dal portiere.
   Rosso (__CPM_NO_G3029): almeno 3 scene su 4 con il pallone sopra 30 u/s (misurato 32-36).
   Orologio finto di film-1700: il risultato non dipende dal carico. CPM_SOLO=verde|rosso */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const GI = ['102', '91', '87', '100'];
const gira = flag => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cp3029-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_GI: GI.join(','), CPM_ESITO: 'fail', CPM_OGNI: '0', CPM_SEC: '5.2', CPM_W: '384', CPM_H: '758', CPM_FLAGS: '__CPM_FORCE_KIND=saved' + flag } });
  const t = setTimeout(() => p.kill(), 300000);
  p.on('exit', () => { clearTimeout(t); let S = {}; try { S = JSON.parse(fs.readFileSync(dir + '/scene.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); fine(S); }); });
const misura = F => { if (!F) return null; const e = F.findIndex((f, i) => i > 40 && F[i - 1].arc && !f.arc); if (e < 60) return null;
  const v = []; for (let i = e - 14; i < e; i++) v.push(Math.hypot(...F[i].bw.map((q, k) => q - F[i - 1].bw[k])) / 0.033);
  const P = F[e].corpi.find(c => c[2] === 'G11'); return P ? { min: +Math.min(...v).toFixed(1), max: +Math.max(...v).toFixed(1), d: +Math.hypot(P[0] - F[e].bw[0], P[1] - F[e].bw[2]).toFixed(2) } : null; };
const una = async br => { const S = await gira(br === 'rosso' ? ',__CPM_NO_G3029' : ''), R = GI.map(g => misura(S[g]));
  const ok = R.every(Boolean) && (br === 'verde' ? R.every(r => r.min >= 12 && r.max <= 28 && r.d < 1.2) : R.filter(r => r.max > 30).length >= 3);
  console.log(`${br.toUpperCase()} ${ok ? 'ok' : 'KO'}: ` + GI.map((g, i) => `gi${g} ` + (R[i] ? `${R[i].min}-${R[i].max} u/s, a ${R[i].d} u dal portiere` : 'non giudicato')).join(' · ')); return ok; };
const E = await Promise.all((process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso']).map(una)), ko = !E.every(Boolean);
console.log(ko ? '❌ cross-presa-3029 ROSSO' : '✅ cross-presa-3029: il cross entra nei guanti a velocita\' costante'); process.exit(ko ? 1 : 0);
