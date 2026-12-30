// [giro 1800 PO-2027] L'INTERVENTO DIFENSIVO RIUSCITO SI CHIUDE SULL'EROE. Scene difensive forzate a passo fisso (film-1700.mjs con CPM_GI, corpi accesi, 412 px).
// Si misura la camera DISEGNATA. Verde, a riquadro dell'esito aperto (ultimi 20 fotogrammi di 4 s): eroe alto almeno 0,2 dell'immagine (e mai oltre 0,3), camera sotto i 2,8 u,
// busto dell'eroe nella fascia che resta visibile sopra il riquadro; per tutta la scena eroe nel quadro in almeno il 97% dei fotogrammi, camera mai oltre 2 u in 33 ms e,
// dopo la partenza, eroe mai spostato di oltre 0,3 di quadro in un fotogramma. Rosso (__CPM_NO_G1800): eroe sotto 0,2 e camera sopra i 4 u (28/12: 4,2-6,1 u contro 1,9 del verde).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const SCENE = process.env.CPM_SCENE || '31,133,155,189';
const film = (rosso, gi) => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'in1800-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'inherit', 'inherit'], env: { CPM_CASO: '1', ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: 0,
    CPM_ESITO: 'success', CPM_OGNI: 0, CPM_SEC: 4, CPM_FLAGS: '__CPM_NO_G1978' + (rosso ? ',__CPM_NO_G1800' : '')/* la vista da vicino del contrasto (giro 1978) ha il suo guardiano, contrasto-1978: qui si misura solo il finale */ } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(S); });
});
const dentro = p => !!p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1, med = a => [...a].sort((x, y) => x - y)[a.length >> 1];
const misura = F => { F = (F || []).filter(f => f.ph === 'hl_result' && f.hf && f.hh); if (F.length < 110) return null; const U = F.slice(-20);
  let passo = 0, salto = 0; for (let i = 1; i < F.length; i++) { passo = Math.max(passo, Math.hypot(...F[i].c.map((v, k) => v - F[i - 1].c[k]))); if (i > 45) salto = Math.max(salto, Math.hypot(F[i].hf[0] - F[i - 1].hf[0], F[i].hf[1] - F[i - 1].hf[1])); }
  return { n: F.length, taglia: +med(U.map(f => (f.hh[1] - f.hf[1]) / 2)).toFixed(3), alta: +med(U.map(f => f.c[1])).toFixed(2), busto: +med(U.map(f => (f.hh[1] + f.hf[1]) / 2)).toFixed(2),
    eroe: +(F.filter(f => dentro(f.hf) || dentro(f.hh)).length / F.length).toFixed(2), passo: +passo.toFixed(2), salto: +salto.toFixed(2) }; };
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
const V = {}, R = {}; for (const gi of SCENE.split(',')) { const [v, r] = await Promise.all([film(false, gi), film(true, gi)]); Object.assign(V, v); Object.assign(R, r); }/* [giro 3942] una scena per pagina: in fila sulla stessa pagina la camera ripartiva dalla scena di prima (gi155 0,8 da sola, fino a 2,3 u in fila) */
for (const gi of SCENE.split(',')) { const v = misura(V[gi]), r = misura(R[gi]); console.log(`  gi${gi} verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) { no(`gi${gi}: non giudicato`); continue; }
  if (!(v.taglia >= 0.2 && v.taglia <= 0.3)) no(`gi${gi}: eroe alto ${v.taglia}`); if (v.alta > 2.8) no(`gi${gi}: camera a ${v.alta} u`); if (!(v.busto >= -0.5 && v.busto <= 0.2)) no(`gi${gi}: busto a ${v.busto}`);
  if (v.eroe < 0.97) no(`gi${gi}: eroe nel quadro ${v.eroe}`); if (v.passo > 2) no(`gi${gi}: salto di camera ${v.passo} u`); if (v.salto > 0.3) no(`gi${gi}: l'eroe salta nel quadro di ${v.salto}`);
  if (!(r.taglia < 0.2 && r.alta > 4)) no(`gi${gi}: il rosso non cade`); }
console.log(ko ? '❌ intervento-1800 ROSSO' : '✅ intervento-1800 verde');
process.exit(ko ? 1 : 0);
