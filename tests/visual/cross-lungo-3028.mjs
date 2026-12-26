#!/usr/bin/env node
/* [giro 3028 · PO-3255] GUARDIANO: IL CROSS SBAGLIATO VOLA OLTRE TUTTI ED ESCE SUL FONDO. Scene forzate con esito «fuori»: cross gi16, gi91, gi102 e punizione messa in area gi14.
   Si guarda il pallone dal calcio (ultima volta sotto 6 u/s prima di alzarsi) alla linea di fondo: nel volo non scende sotto 9 u/s, sale sopra 2,2 u, esce a piu' di 4 u dal centro
   della porta; la punizione non supera 30 u/s. Rosso (__CPM_NO_G3028): almeno due cross su tre si spengono sotto 6 u/s davanti alla porta e la punizione supera 32 u/s.
   Orologio finto di film-1700: il risultato non dipende dal carico. CPM_SOLO=verde|rosso */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const GI = ['16', '91', '102', '14'];
const gira = flag => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cl3028-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_GI: GI.join(','), CPM_ESITO: 'fail', CPM_OGNI: '0', CPM_SEC: '5.6', CPM_W: '384', CPM_H: '758', CPM_FLAGS: '__CPM_FORCE_KIND=out' + flag } });
  const t = setTimeout(() => p.kill(), 300000);
  p.on('exit', () => { clearTimeout(t); let S = {}; try { S = JSON.parse(fs.readFileSync(dir + '/scene.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); fine(S); }); });
const misura = F => { if (!F || F.length < 60) return null; const v = F.map((f, i) => i ? Math.hypot(...f.bw.map((q, k) => q - F[i - 1].bw[k])) / 0.033 : 0);
  let su = F.findIndex((f, i) => i > 5 && f.bw[1] > 1); if (su < 0) su = F.findIndex((f, i) => i > 5 && v[i] > 20 && v[i + 1] > 20); if (su < 0) return null; /* il volo */
  let fondo = F.findIndex((f, i) => i > su && f.bw[0] > 48.4); if (fondo < 0) fondo = F.length;
  const volo = v.slice(su + 1, fondo); return volo.length < 5 ? null : { min: +Math.min(...volo).toFixed(1), max: +Math.max(...volo).toFixed(1), alto: Math.max(...F.slice(su, fondo).map(f => f.bw[1])), z: fondo < F.length ? Math.abs(F[fondo].bw[2]) : null }; };
const una = async br => { const S = await gira(br === 'rosso' ? ',__CPM_NO_G3028' : ''), R = GI.map(g => misura(S[g])), cross = R.slice(0, 3), pun = R[3];
  const ok = R.every(Boolean) && (br === 'verde' ? R.every(r => r.min >= 9 && r.alto > 2.2 && r.z > 4) && pun.max <= 30 : cross.filter(r => r.min < 6).length >= 2 && pun.max > 32);
  console.log(`${br.toUpperCase()} ${ok ? 'ok' : 'KO'}: ` + GI.map((g, i) => `gi${g} ` + (R[i] ? `volo ${R[i].min}-${R[i].max} u/s, quota ${R[i].alto}, esce a z ${R[i].z ?? 'mai'}` : 'non giudicato')).join(' · ')); return ok; };
const E = await Promise.all((process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso']).map(una)), ko = !E.every(Boolean);
console.log(ko ? '❌ cross-lungo-3028 ROSSO' : '✅ cross-lungo-3028: il cross sbagliato passa oltre tutti ed esce'); process.exit(ko ? 1 : 0);
