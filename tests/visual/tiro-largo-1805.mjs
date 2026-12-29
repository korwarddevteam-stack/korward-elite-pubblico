// [giro 1805 PO-2032] IL TIRO DEFILATO SI VEDE DA DIETRO L'EROE. Scene forzate a passo fisso (film-1700.mjs con CPM_GI, corpi accesi, 412 px), camera DISEGNATA, esito gol.
// gi55 testa e gi77 deviazione, tutte e due larghe · gi64, per lo scatto dell'immagine all'inizio dell'esultanza (dal giro 3747; prima gi5, rigore: oggi li' il quadro non salta in nessuno dei due bracci).
// Verde: gi55 e gi77, fra il fotogramma 14 e il 60, camera a non oltre 25 gradi dalla retta porta-eroe ed eroe sempre intero nel quadro; in tutte, fra il 13 e il 90, l'eroe non salta mai di oltre 0,3
// di quadro in un fotogramma (esclusi gli stacchi, camera spostata di oltre 3 u). Rosso (__CPM_NO_G1805): gi55 e gi77 oltre 45 gradi, gi64 salto oltre 0,4.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const SCENE = ['55', '77', '64'], FILM = ['55,77', '61,64']/* due film: la scena parte da dove finisce quella prima; gi61 serve solo a portare li' gi64 */;
const film = (gi, rosso) => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'tl1805-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'inherit', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: 0,
    CPM_ESITO: 'success', CPM_OGNI: 0, CPM_SEC: 3.2, CPM_FLAGS: rosso ? '__CPM_NO_G1805' : '' } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(S); });
});
const dentro = p => !!p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1;
const angolo = f => { const [hx, , hz] = f.hw.length > 2 ? f.hw : [f.hw[0], 0, f.hw[1]]; let a = Math.abs(Math.atan2(f.c[2] - hz, f.c[0] - hx) - Math.atan2(hz, hx - 48.6)) * 180 / Math.PI % 360; return Math.min(a, 360 - a); };
const misura = F => { F = (F || []).filter(f => f.ph === 'hl_result' && f.hf && f.hh); if (F.length < 90) return null; const V = F.slice(14, 60), A = V.map(angolo).sort((x, y) => x - y);
  let salto = 0; for (let i = 13; i < 90; i++) { const a = F[i - 1], b = F[i]; if (Math.hypot(...a.c.map((v, k) => v - b.c[k])) > 3) continue; salto = Math.max(salto, Math.hypot(b.hf[0] - a.hf[0], b.hf[1] - a.hf[1])); }
  return { n: F.length, angolo: +A[A.length >> 1].toFixed(0), massimo: +A[A.length - 1].toFixed(0), tagliato: V.filter(f => !dentro(f.hf) || !dentro(f.hh)).length, salto: +salto.toFixed(2) }; };
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
const V = {}, R = {}; for (const l of FILM) { const [v, r] = await Promise.all([film(l, false), film(l, true)]); Object.assign(V, v); Object.assign(R, r); }
for (const gi of SCENE) { const v = misura(V[gi]), r = misura(R[gi]); console.log(`  gi${gi} verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) { no(`gi${gi}: non giudicato`); continue; }
  if (v.salto > 0.3) no(`gi${gi}: l'eroe salta nel quadro di ${v.salto}`);
  if (gi === '64') { if (r.salto < 0.4) no('gi64: il rosso non cade'); continue; }
  if (v.massimo > 25) no(`gi${gi}: camera a ${v.massimo} gradi dalla retta`); if (v.tagliato) no(`gi${gi}: eroe tagliato per ${v.tagliato} fotogrammi`); if (r.angolo < 45) no(`gi${gi}: il rosso non cade`); }
console.log(ko ? '❌ tiro-largo-1805 ROSSO' : '✅ tiro-largo-1805 verde');
process.exit(ko ? 1 : 0);
