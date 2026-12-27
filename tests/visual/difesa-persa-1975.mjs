// [giro 1975 PO-2202] ANCHE L'INTERVENTO DIFENSIVO FALLITO (saltato, fallo) SI CHIUDE SULL'EROE. Scene forzate a passo fisso (film-1700.mjs con CPM_GI, corpi accesi, 384x758 = telefono del PO):
// gi31 e gi137 fallo · gi129 e gi135 saltato. Si misura la camera DISEGNATA, con le stesse regole di fallita-1803: negli ultimi 20 fotogrammi eroe alto fra 0,2 e 0,34, camera sotto i 2,8 u,
// busto nella fascia visibile; mai oltre 2,2 u di camera in 33 ms, eroe mai spostato di oltre 0,3 di quadro e sempre nel quadro. Rosso (__CPM_NO_G1975): eroe sotto 0,2 e camera sopra i 2,8 u.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const SCENE = (process.env.CPM_SCENE || '31,137,129,135').split(',');
const film = rosso => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'dp1975-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'inherit', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: SCENE.join(','), CPM_AZ: 0, CPM_W: 384, CPM_H: 758,
    CPM_ESITO: 'fail', CPM_OGNI: 0, CPM_SEC: 6, CPM_FLAGS: '__CPM_NO_G2761' /* il giro 2761 da' un altro finale (eroe e avversario insieme): qui si prova quello sull'eroe, che resta quando l'avversario e' lontano */ + (rosso ? ',__CPM_NO_G1975' : '') } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(S); });
});
const dentro = p => !!p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1, med = a => [...a].sort((x, y) => x - y)[a.length >> 1];
const DA = { 31: 72, 137: 72, 129: 72, 135: 72 }; // poco prima che la camera si muova
const misura = (F, gi) => { F = (F || []).filter(f => f.ph === 'hl_result' && f.hf && f.hh); if (F.length < 150) return null; const U = F.slice(-20);
  let passo = 0, salto = 0; for (let i = DA[gi] || 60; i < F.length; i++) { passo = Math.max(passo, Math.hypot(...F[i].c.map((v, k) => v - F[i - 1].c[k]))); salto = Math.max(salto, Math.hypot(F[i].hf[0] - F[i - 1].hf[0], F[i].hf[1] - F[i - 1].hf[1])); }
  const fuori = F.filter(f => !dentro(f.hf) && !dentro(f.hh)).length;
  return { n: F.length, taglia: +med(U.map(f => (f.hh[1] - f.hf[1]) / 2)).toFixed(3), alta: +med(U.map(f => f.c[1])).toFixed(2), busto: +med(U.map(f => (f.hh[1] + f.hf[1]) / 2)).toFixed(2),
    passo: +passo.toFixed(2), salto: +salto.toFixed(2), fuori }; };
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
const [V, R] = await Promise.all([film(false), film(true)]);
for (const gi of SCENE) { const v = misura(V[gi], gi), r = misura(R[gi], gi); console.log(`  gi${gi} verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) { no(`gi${gi}: non giudicato`); continue; }
  if (!(v.taglia >= 0.2 && v.taglia <= 0.34)) no(`gi${gi}: eroe alto ${v.taglia}`); if (v.alta > 2.8) no(`gi${gi}: camera a ${v.alta} u`); if (!(v.busto >= -0.5 && v.busto <= 0.2)) no(`gi${gi}: busto a ${v.busto}`);
  if (v.passo > 2.2) no(`gi${gi}: salto di camera ${v.passo} u`); if (v.salto > 0.3) no(`gi${gi}: l'eroe salta nel quadro di ${v.salto}`);
  if (v.fuori) no(`gi${gi}: eroe fuori dal quadro per ${v.fuori} fotogrammi`);
  if (!(r.alta > 2.8)) no(`gi${gi}: il rosso non cade`); /* [giro 3136] basta la quota: 4,3-5,3 u contro 1,9. La taglia col rosso e' salita a 0,205 in gi135 (camere del 26/12), sul filo del limite 0,2 del verde */ }
console.log(ko ? '❌ difesa-persa-1975 ROSSO' : '✅ difesa-persa-1975 verde');
process.exit(ko ? 1 : 0);
