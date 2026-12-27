// [giro 1807 PO-2034] IL TIRO DEL COMPAGNO DOPO IL PASSAGGIO DELL'EROE SI VEDE. Scene forzate a passo fisso (film-1700.mjs, corpi accesi, 412 px): gi26 e gi57 (il portiere para), gi25 e gi47 (gol).
// Testimone __CPM_W1807 (src/12, nei due bracci): compagno, pallone, portiere e pali nel fotogramma DISEGNATO. Si giudica da quando il compagno riceve a quando tira (assist_recv + assist_shot, prima del primo piano sulla parata).
// Verde, in ogni scena: compagno alto almeno 0,14 dello schermo (misurato 0,20); compagno, pallone, portiere e almeno un palo nel quadro nel 90% dei fotogrammi; stacco a nero pieno; compagno sempre disegnato; alla fine la camera e' di nuovo sull'eroe (alto fra 0,2 e 0,34, giro 1801). Rosso (__CPM_NO_G1807): compagno sotto 0,13 (misurato 0,07-0,12: la regia di base oggi sta piu' vicina in gi25).
// Gira col giro 3159 spento nei due bracci: sull'assist parato non si torna piu' sull'eroe. «nero» = primo campione che lo registra (in gi25 il compagno riceve prima che lo stacco finisca).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const film = (gi, rosso) => new Promise(ok => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'co1807-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'inherit', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: 0,
    CPM_ESITO: 'success', CPM_OGNI: 0, CPM_SEC: '9', CPM_ARRAY: '__CPM_W1807', CPM_FLAGS: '__CPM_NO_G3159' + (rosso ? ',__CPM_NO_G1807' : '') } });
  p.on('exit', () => { let S = [], F = {}; try { S = JSON.parse(fs.readFileSync(d + '/array.json')); F = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok({ S, F }); });
});
const dentro = q => !!q && q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1;
const misura = ({ S, F }) => { const K = {}, G = {}, eroe = gi => { const U = (F[gi] || []).filter(f => f.hf && f.hh).slice(-20).map(f => (f.hh[1] - f.hf[1]) / 2).sort((a, b) => a - b); return U.length ? +U[U.length >> 1].toFixed(3) : null; };
  for (const x of S) if (x.m) { const g = G[x.k] = G[x.k] || [0, 0]; if (x.on) { g[0]++; g[1] += x.vis; } }
  for (const x of S) if ((x.pa === 'assist_recv' || x.pa === 'assist_shot') && x.m && x.z < 0.5) (K[x.k] = K[x.k] || []).push(x);
  return Object.entries(K).map(([k, v]) => { const q = f => +(v.filter(f).length / v.length).toFixed(2), h = v.map(x => (x.m[1][1] - x.m[0][1]) / 2).sort((a, b) => a - b);
    return { scena: 'gi' + (+k % 1000), n: v.length, alto: +h[h.length >> 1].toFixed(3), compagno: q(x => dentro(x.m[0]) && dentro(x.m[1])), pallone: q(x => dentro(x.b)), portiere: q(x => dentro(x.g)), palo: q(x => x.p.some(dentro)), nero: (v.find(x => x.nero != null) || {}).nero, disegnato: G[k][0] ? +(G[k][1] / G[k][0]).toFixed(2) : null, finale: eroe(String(+k % 1000)) }; }); };
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
const [V, R] = (await Promise.all([film('26,57,25,47', false), film('26,57,25,47', true)])).map(misura);
for (const s of V) console.log('  verde ' + JSON.stringify(s)); for (const s of R) console.log('  rosso ' + JSON.stringify(s));
if (V.length < 4 || R.length < 4 || [...V, ...R].some(s => s.n < 20)) no('non giudicato: scene o fotogrammi mancanti');
for (const s of V) { if (s.alto < 0.14) no(`${s.scena}: compagno alto ${s.alto}`); for (const k of ['compagno', 'pallone', 'portiere', 'palo']) if (s[k] < 0.9) no(`${s.scena}: ${k} nel quadro ${s[k]}`); if (s.disegnato < 1) no(`${s.scena}: compagno sparito (${s.disegnato})`); if (!(s.finale >= 0.2 && s.finale <= 0.34)) no(`${s.scena}: finale sull'eroe ${s.finale}`); if (!(s.nero >= 0.18 && s.nero <= 0.6)) no(`${s.scena}: stacco non a nero pieno (${s.nero})`); }
if (R.some(s => s.alto > 0.13)) no('il rosso non cade');
console.log(ko ? '❌ compagno-1807 ROSSO' : '✅ compagno-1807 verde');
process.exit(ko ? 1 : 0);
