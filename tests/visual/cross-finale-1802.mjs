// [giro 1802 PO-2029] IL FINALE DEI CROSS TORNA SULL'EROE. Scene forzate a passo fisso (film-1700.mjs con CPM_GI, corpi accesi, 412 px): gi17 cross respinto · gi96 assist in rete.
// Verde: negli ultimi 60 fotogrammi di 9 s eroe sempre nel quadro, alto fra 0,2 e 0,34 dell'immagine, camera sotto i 2,8 u, busto sopra il riquadro; un solo cambio di camera (oltre 3 u) dopo il cross
// concluso e a nero pieno (18%-60% dello stacco); il cambio non arriva prima del fotogramma 135 (4,5 s dalla scelta). Rosso (__CPM_NO_G1802): eroe fuori dal quadro in almeno meta' degli ultimi 60.
// [giro 3159] sul cross parato non si torna piu' sull'eroe nemmeno nei momenti che contano: qui il 3159 e' spento nei due bracci, per provare il passaggio col nero (che resta sul cross finito in rete).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const SCENE = (process.env.CPM_SCENE || '17,96').split(',');
const film = rosso => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'cf1802-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'inherit', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: SCENE.join(','), CPM_AZ: 0,
    CPM_ESITO: 'success', CPM_OGNI: 0, CPM_SEC: 9, CPM_ARRAY: '__CPM_F1802', CPM_FLAGS: '__CPM_NO_G3159,__CPM_NO_G3203' /* [giro 3203] vicino al fondo si crossa un secondo prima: i 135 fotogrammi sono tarati sul tempo di prima */ + (rosso ? ',__CPM_NO_G1802' : '') } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); S.neri = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(S); });
});
const dentro = p => !!p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1, med = a => [...a].sort((x, y) => x - y)[a.length >> 1];
const misura = F => { F = (F || []).filter(f => f.ph === 'hl_result' && f.hf && f.hh); if (F.length < 200) return null; const U = F.slice(-60);
  const tagli = []; for (let i = 105; i < F.length; i++) if (Math.hypot(...F[i].c.map((v, k) => v - F[i - 1].c[k])) > 3) tagli.push(i); // fino a 105 c'e' lo stacco sull'area del giro 1281
  return { taglia: +med(U.map(f => (f.hh[1] - f.hf[1]) / 2)).toFixed(3), alta: +med(U.map(f => f.c[1])).toFixed(2), busto: +med(U.map(f => (f.hh[1] + f.hf[1]) / 2)).toFixed(2),
    eroe: +(U.filter(f => dentro(f.hf) || dentro(f.hh)).length / U.length).toFixed(2), tagli }; };
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
const [V, R] = await Promise.all([film(false), film(true)]);
for (const gi of SCENE) { const v = misura(V[gi]), r = misura(R[gi]); console.log(`  gi${gi} verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) { no(`gi${gi}: non giudicato`); continue; }
  if (v.eroe < 1) no(`gi${gi}: eroe nel quadro ${v.eroe}`); if (!(v.taglia >= 0.2 && v.taglia <= 0.34)) no(`gi${gi}: eroe alto ${v.taglia}`); if (v.alta > 2.8) no(`gi${gi}: camera a ${v.alta} u`);
  if (!(v.busto >= -0.5 && v.busto <= 0.2)) no(`gi${gi}: busto a ${v.busto}`); if (v.tagli.length !== 1) no(`gi${gi}: cambi di camera ${v.tagli}`); if (v.tagli[0] < 135) no(`gi${gi}: cambio troppo presto`);
  if (!(r.eroe <= 0.5)) no(`gi${gi}: il rosso non cade`); }
console.log('  stacchi ' + JSON.stringify(V.neri)); if (!V.neri || V.neri.length !== SCENE.length || V.neri.some(n => n.at < 0.18 || n.at > 0.6)) no('cambio di camera fuori dal nero');
console.log(ko ? '❌ cross-finale-1802 ROSSO' : '✅ cross-finale-1802 verde');
process.exit(ko ? 1 : 0);
