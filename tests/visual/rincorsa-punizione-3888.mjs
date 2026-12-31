#!/usr/bin/env node
/* [giro 3888 · PO-4115] GUARDIANO: CHI BATTE LA PUNIZIONE PRENDE LA RINCORSA. Antonio 30/12: «va data la rincorsa delle punizioni».
   Passo fisso (film-1700.mjs), corpi accesi, quattro casi: punizione dell'eroe in porta, palla in area, palla in area scelta subito (i passi indietro non sono finiti), punizione del compagno.
   VERDE, tutte: 1) passi all'indietro per almeno 2,5 u, mai oltre 3,4 u/s · 2) la corsa parte ad almeno 4 u dal pallone · 3) accelera: a 0,4 s dal tocco e' almeno 1,4 volte piu' veloce che a 1,5 s ·
   4) nessuno strappo (0,2 u a fotogramma) · 5) dalla scelta al tocco al massimo 3,1 s (4,1 se si sceglie nel primo istante: prima deve finire i passi indietro, a velocita' credibile; il limite era 2,4/3,5: dal giro 3890 dopo la scelta ci sono i passi del tiro scelto, e quanto si resta fermi lo misura punizione-stile-3890) · 6) nella punizione del compagno chi calcia resta nel quadro (mezza larghezza 0,95) dai passi indietro al tocco.
   ROSSO (__CPM_NO_G3888): ogni caso perde almeno due misure. Meno di 20 fotogrammi di corsa = non giudicato = rosso. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const DT = 33, film = (env, rosso) => new Promise(fine => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g3888-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: d, CPM_OGNI: '0', CPM_DT: String(DT), CPM_W: '384', CPM_H: '758', CPM_CASO: '1', CPM_ARRAY: '__CPM_G3593', CPM_FLAGS: rosso ? '__CPM_NO_G3888' : '', ...env } });
  p.on('exit', () => { const leggi = n => { try { return JSON.parse(fs.readFileSync(d + '/' + n)); } catch (e) { return null; } }; const r = { W: leggi('array.json') || [], S: Object.values(leggi('scene.json') || {})[0] || [] }; fs.rmSync(d, { recursive: true, force: true }); fine(r); }); });
const D = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const giudica = ({ W, S }, caso) => { const I = W.filter(f => f.clip === 'indietro'), C = W.filter(f => f.clip !== 'indietro' && f.t <= 0.001); if (C.length < 20) return null;
  const palla = { x: C[0].bx, z: C[0].bz }, ko = [], M = {}, T = [...I, ...C];
  let passo = 0; for (let i = 1; i < T.length; i++) passo = Math.max(passo, D(T[i], T[i - 1])); let vi = 0; for (let i = 1; i < I.length; i++) vi = Math.max(vi, D(I[i], I[i - 1]) / DT * 1000);
  const v = t => { const j = C.findIndex(f => f.t >= t); return j < 2 ? 0 : D(C[j], C[j - 2]) / Math.max(0.001, C[j].t - C[j - 2].t); };
  M.indietro = +(I.length ? D(I[0], I.at(-1)) : 0).toFixed(2); M.vIndietro = +vi.toFixed(2); M.partenza = +D(C[0], palla).toFixed(2); M.v15 = +v(-1.5).toFixed(2); M.v04 = +v(-0.4).toFixed(2); M.passo = +passo.toFixed(2);
  if (!(M.indietro >= 2.5 && vi <= 3.4)) ko.push('passi indietro'); if (!(M.partenza >= 4)) ko.push('rincorsa corta'); if (!(M.v15 > 0.05 && M.v04 >= 1.4 * M.v15)) ko.push('non accelera'); if (!(passo <= 0.2)) ko.push('strappo');
  if (caso !== 'compagno') { const i = S.findIndex(f => f.bw && Math.hypot(f.bw[0] - S[0].bw[0], f.bw[2] - S[0].bw[2]) > 0.3); M.scelta = i < 0 ? null : +(i * DT / 1000).toFixed(2); if (!(i > 0 && M.scelta <= (caso === 'subito' ? 4.1 : 3.1))) ko.push('troppo tempo fra scelta e calcio'); }
  else { const q = T.slice(1).filter(f => f.q != null); /* il primo campione e' scritto prima dello stacco: la camera e' ancora quella della scena precedente */ M.quadro = q.length ? +Math.max(...q.map(f => Math.abs(f.q))).toFixed(2) : null; if (!(M.quadro != null && M.quadro <= 0.95)) ko.push('fuori dal quadro'); }
  return { M, ko }; };
const CASI = [['in porta', { CPM_GI: '13', CPM_SP: 'fk_curl:goal', CPM_SEC: '4' }], ['in area', { CPM_GI: '14', CPM_SP: 'fk_delivery:success', CPM_SEC: '4' }], ['subito', { CPM_GI: '14', CPM_SP: 'fk_delivery:success', CPM_SEC: '4.5', CPM_ATTESA: '1' }], ['compagno', { CPM_VIS: 'goal:pun_79_58_46', CPM_SEC: '4.5', CPM_INIT: "window.__CPM_STILE3890='giro';" }]];
const L = []; for (const r of [0, 1]) for (const c of CASI) L.push([r, c]); const R = []; let k = 0, ko = false;
await Promise.all([0, 1, 2].map(async () => { while (k < L.length) { const i = k++, [r, [n, e]] = L[i]; R[i] = giudica(await film(e, r), n); } }));
L.forEach(([r, [n]], i) => { const g = R[i], p = g && (r ? g.ko.length >= 2 : !g.ko.length); if (!p) ko = true; console.log(`${p ? '✅' : '❌'} ${r ? 'rosso' : 'verde'} · ${n}: ${g ? JSON.stringify(g.M) + (g.ko.length ? ' · ' + g.ko.join('; ') : '') : 'NON GIUDICATO'}`); });
console.log(ko ? '❌ rincorsa-punizione-3888 ROSSO' : '✅ rincorsa-punizione-3888 (verde + rosso)'); process.exit(ko ? 1 : 0);
