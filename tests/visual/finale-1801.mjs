// [giro 1801 PO-2028] LE GIOCATE D'ATTACCO RIUSCITE SI CHIUDONO SULL'EROE. Scene forzate a passo fisso (film-1700.mjs con CPM_GI, corpi accesi, 412 px):
// gi30 uomo saltato · gi47 assist in rete · gi57 assist parato dal portiere. Si misura la camera DISEGNATA.
// Verde, negli ultimi 20 fotogrammi di 9 s: eroe alto fra 0,2 e 0,34 dell'immagine, camera sotto i 2,8 u, busto nella fascia visibile sopra il riquadro. Durante il finale: camera mai
// oltre 2,2 u in 33 ms, eroe mai spostato di oltre 0,3 di quadro, nessuno scatto d'inquadratura (niente nero in mezzo). Sull'assist il pallone in rete resta nel quadro
// almeno 1 s prima che la camera scenda. Rosso (__CPM_NO_G1801): eroe sotto 0,2 e camera sopra i 3 u.
// [giro 1807] lo stacco sul compagno e' spento nei due bracci: qui si prova il passaggio all'eroe SENZA nero (quello col nero lo provano compagno-1807 e cross-finale-1802).
// [giro 3915] anche il finale dietro a chi ha tirato e' spento nei due bracci: senza la 1807 entrerebbe al posto del passaggio all'eroe (lo prova parata-prato-3915).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const SCENE = (process.env.CPM_SCENE || '30,47,57').split(',');
const film = rosso => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'fi1801-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'inherit', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: SCENE.join(','), CPM_AZ: 0,
    CPM_ESITO: 'success', CPM_OGNI: 0, CPM_SEC: 9, CPM_FLAGS: rosso ? '__CPM_NO_G1801,__CPM_NO_G1807,__CPM_NO_G3915' : '__CPM_NO_G1807,__CPM_NO_G3915' } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(S); });
});
const dentro = p => !!p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1, med = a => [...a].sort((x, y) => x - y)[a.length >> 1];
const DA = { 30: 45, 47: 150, 57: 160 }; // da qui parte il finale: prima ci sono la giocata e lo zoom sul portiere
const misura = (F, gi) => { F = (F || []).filter(f => f.ph === 'hl_result' && f.hf && f.hh); if (F.length < 200) return null; const U = F.slice(-20);
  let passo = 0, salto = 0; for (let i = DA[gi] || 160; i < F.length; i++) { passo = Math.max(passo, Math.hypot(...F[i].c.map((v, k) => v - F[i - 1].c[k]))); salto = Math.max(salto, Math.hypot(F[i].hf[0] - F[i - 1].hf[0], F[i].hf[1] - F[i - 1].hf[1])); }
  const g = F.findIndex(f => f.bw && f.bw[0] > 48.4 && Math.abs(f.bw[f.bw.length - 1]) < 3.7), R = g < 0 ? [] : F.slice(g, g + 30);
  return { n: F.length, taglia: +med(U.map(f => (f.hh[1] - f.hf[1]) / 2)).toFixed(3), alta: +med(U.map(f => f.c[1])).toFixed(2), busto: +med(U.map(f => (f.hh[1] + f.hf[1]) / 2)).toFixed(2),
    passo: +passo.toFixed(2), salto: +salto.toFixed(2), rete: g < 0 ? null : +(R.filter(f => dentro(f.b)).length / 30).toFixed(2) }; };
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
const [V, R] = await Promise.all([film(false), film(true)]);
for (const gi of SCENE) { const v = misura(V[gi], gi), r = misura(R[gi], gi); console.log(`  gi${gi} verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) { no(`gi${gi}: non giudicato`); continue; }
  if (!(v.taglia >= 0.2 && v.taglia <= 0.34)) no(`gi${gi}: eroe alto ${v.taglia}`); if (v.alta > 2.8) no(`gi${gi}: camera a ${v.alta} u`); if (!(v.busto >= -0.5 && v.busto <= 0.2)) no(`gi${gi}: busto a ${v.busto}`);
  if (v.passo > 2.2) no(`gi${gi}: salto di camera ${v.passo} u`); if (v.salto > 0.3) no(`gi${gi}: l'eroe salta nel quadro di ${v.salto}`);
  if (gi === '47' && !(v.rete >= 0.95)) no(`gi47: pallone in rete nel quadro ${v.rete}`);
  if (!(r.taglia < 0.2 && r.alta > 3)) no(`gi${gi}: il rosso non cade`); }
console.log(ko ? '❌ finale-1801 ROSSO' : '✅ finale-1801 verde');
process.exit(ko ? 1 : 0);
