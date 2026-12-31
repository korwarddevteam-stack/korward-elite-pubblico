#!/usr/bin/env node
/* [giro 3890 · PO-4117] GUARDIANO: LA PUNIZIONE SI BATTE IN MODO DIVERSO SECONDO IL TIRO. Antonio 31/12: «le punizioni non sono molto fluide, … non c'è una bella rincorsa, se è destro o sinistro,
   se il tiro è potente in un modo, se c'è un tiro ad effetto in un altro». Passo fisso (film-1700.mjs), corpi accesi: eroe destro (bordata, giro, rasoterra), eroe mancino (giro), compagno (i tre modi).
   VERDE, tutte: 1) la bordata parte ad almeno 6 u dal pallone e almeno 1,8 u piu' lontano del tiro piazzato, e a 1 s dal tocco corre ad almeno 3,2 u/s contro al massimo 2,4 ·
   2) il giro arriva almeno 20 gradi piu' largo della bordata · 3) al tocco il busto: nel giro inclinato di lato almeno 6 gradi piu' che nella bordata, nella bordata piu' avanti di almeno 8 gradi che nel giro ·
   4) il destro arriva da sinistra del pallone, il mancino da destra · 5) nessuno strappo (0,2 u a fotogramma), dopo la scelta mai fermo piu' di 0,45 s, il corpo al tocco sta sempre nello stesso punto rispetto al pallone (0,15 u) ·
   6) eroe: anche scegliendo dopo 4 s (il tempo passato a scegliere non fa saltare il corpo).
   ROSSO (__CPM_NO_G3890): le tre rincorse sono uguali. Meno di 20 fotogrammi di corsa = non giudicato = rosso. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const DT = 33, T0 = fs.mkdtempSync(path.join(os.tmpdir(), 'g3890-')), salva = piede => { const f = path.join(T0, piede + '.json'); if (!fs.existsSync(f)) { const d = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'fixtures/save-190-s12-ovr93.json'))); (d.player || d).foot = piede; fs.writeFileSync(f, JSON.stringify(d)); } return f; };
const film = (env, rosso, piede) => new Promise(fine => { const d = fs.mkdtempSync(path.join(T0, 'f-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: d, CPM_OGNI: '0', CPM_DT: String(DT), CPM_W: '384', CPM_H: '758', CPM_CASO: '1', CPM_SAVE: salva(piede), CPM_ARRAY: '__CPM_G3593,__CPM_G3890', CPM_FLAGS: rosso ? '__CPM_NO_G3890' : '', ...env } });
  p.on('exit', () => { let a = {}; try { a = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) { /* vuoto = non giudicato */ } fine(a); }); });
const D = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const misura = a => { const U = []; for (const f of a.__CPM_G3593 || []) { const b = U.at(-1); if (!b || b.t !== f.t || b.p !== f.p) U.push(f); }
  const C = U.filter(f => f.t > -8), I = U.filter(f => f.t < -8); if (C.length < 20 || !C.some(f => f.t >= 0)) return null; const pal = { x: C[0].bx, z: C[0].bz }, at = t => C.find(f => f.t >= t), tocco = at(-0.001), M = {};
  const v = t => { const j = C.findIndex(f => f.t >= t); return j < 2 ? 0 : D(C[j], C[j - 2]) / Math.max(0.001, C[j].t - C[j - 2].t); };
  M.parte = +D(C[0], pal).toFixed(2); M.v1 = +v(-1).toFixed(2); const p = at(-1.3), q = at(-0.9); M.angolo = Math.round(Math.atan2(q.z - p.z, q.x - p.x) * 57.3); M.lato = +(C[0].z - pal.z).toFixed(2); M.tocco = [+(tocco.x - pal.x).toFixed(2), +(tocco.z - pal.z).toFixed(2)];
  let passo = 0; for (let i = 1; i < U.length; i++) passo = Math.max(passo, D(U[i], U[i - 1])); M.passo = +passo.toFixed(2);
  const dopo = [...I.filter(f => f.st), ...C.filter(f => f.t < 0)]; let fermo = 0, m = 0; for (let i = 1; i < dopo.length; i++) { m = D(dopo[i], dopo[i - 1]) < 0.012 ? m + DT / 1000 : 0; fermo = Math.max(fermo, m); } M.fermo = +fermo.toFixed(2);
  const c = (a.__CPM_G3890 || []).find(f => f.t >= -0.001); M.avanti = c ? c.av : null; M.fianco = c ? c.la : null; return M; };
const INI = s => ({ CPM_VIS: 'goal:pun_79_58_46', CPM_SEC: '4.5', CPM_INIT: `window.__CPM_STILE3890='${s}';` }), ERO = s => ({ CPM_GI: '13', CPM_SP: s + ':goal', CPM_SEC: '4' });
const CASI = [['forza', ERO('fk_power'), 'R'], ['giro', ERO('fk_curl'), 'R'], ['tocco', ERO('fk_under'), 'R'], ['mancino', ERO('fk_curl'), 'L'], ['attesa', { ...ERO('fk_power'), CPM_ATTESA: '120' }, 'R'], ['c-forza', INI('forza'), 'R'], ['c-giro', INI('giro'), 'R'], ['c-tocco', INI('tocco'), 'R']];
const L = []; for (const r of [0, 1]) for (const c of CASI) if (!r || !/mancino|attesa/.test(c[0])) L.push([r, c]); const R = [{}, {}]; let k = 0;
await Promise.all([0, 1, 2].map(async () => { while (k < L.length) { const [r, [n, e, p]] = L[k++]; R[r][n] = misura(await film(e, r, p)); } })); fs.rmSync(T0, { recursive: true, force: true });
const terna = (F, G, T) => { if (!F || !G || !T) return ['NON GIUDICATO']; const ko = [], an = M => Math.abs(M.angolo); if (!(F.parte >= 6 && F.parte - T.parte >= 1.8 && F.v1 >= 3.2 && T.v1 <= 2.4)) ko.push('la bordata corre come il tiro piazzato'); if (!(an(G) - an(F) >= 20)) ko.push('il giro arriva dritto');
  if (!(G.fianco - F.fianco >= 6 && F.avanti - G.avanti >= 8)) ko.push('stesso corpo al tocco'); return ko; };
const sano = (n, M) => { if (!M) return ['NON GIUDICATO']; const ko = []; if (!(M.passo <= 0.2)) ko.push('strappo'); if (!(M.fermo <= 0.45)) ko.push('fermo dopo la scelta'); if (!(Math.hypot(M.tocco[0], Math.abs(M.tocco[1]) - 0.5) <= 1)) ko.push('non arriva sul pallone'); return ko; };
let male = false; const di = (ok, t) => { if (!ok) male = true; console.log((ok ? '✅ ' : '❌ ') + t); };
for (const [n] of CASI) { const ko = sano(n, R[0][n]); di(!ko.length, `verde · ${n}: ${JSON.stringify(R[0][n])}${ko.length ? ' · ' + ko.join('; ') : ''}`); }
for (const [q, pre] of [['eroe', ''], ['compagno', 'c-']]) for (const r of [0, 1]) { const ko = terna(R[r][pre + 'forza'], R[r][pre + 'giro'], R[r][pre + 'tocco']), ng = ko[0] === 'NON GIUDICATO'; di(!ng && (r ? ko.length === 3 : !ko.length), `${r ? 'rosso' : 'verde'} · ${q}, i tre modi: ${ko.join('; ') || 'diversi'}`); }
{ const a = R[0].giro, b = R[0].mancino; di(a && b && a.lato < -1 && b.lato > 1, `verde · lato della rincorsa: destro ${a && a.lato}, mancino ${b && b.lato}`); }
console.log(male ? '❌ punizione-stile-3890 ROSSO' : '✅ punizione-stile-3890 (verde + rosso)'); process.exit(male ? 1 : 0);
