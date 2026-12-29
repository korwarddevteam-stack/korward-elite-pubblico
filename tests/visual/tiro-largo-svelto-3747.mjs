/* GUARDIANO tiro-largo-svelto-3747 (giro 3747 PO-3974): sul cross alto calciato al volo la camera, che parte da 25-30 u, va dietro l'eroe senza scatto.
   Due partite vere a passo fisso fermate all'highlight col caso (semi 444 e 433: «Il cross … arriva alto in area!»). Misura: passo massimo della camera fra due fotogrammi dell'esito, riportato a 1/30 di secondo,
   fuori dallo stacco nero, e quota di fotogrammi con l'eroe nel quadro. Il rosso (__CPM_NO_G3747) fa tutta la strada in 0,35 s. Se il motore cambia e il rosso non trova piu' il caso, cercare altri semi.
   [giro 3748] L'ora di partenza cambia la strada della camera (seme 444: 1,84 o 2,15): se ne giudicano due, una libera e una fissa (CPM_CASO). */
import { execFile } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const PARTITE = [['444', 'seeded', 'Difensore', 4, ''], ['444', 'seeded', 'Difensore', 4, '1'], ['433', 'shot', 'Attaccante', 3, '1']];
const INIT = `(function(){let n=0,era=0;function s(){requestAnimationFrame(s);try{const ph=window.__CPM_PHASE();if(!window.__L47)return;const hl=/^hl_/.test(ph);if(hl&&!era)n++;era=hl;if(ph!=='hl_result')return;const g=window.__CPM_G96();window.__L47.push([n,+window.__CPM_SCENET,window.__CPM_CUTLIVE()?1:0,g&&g.c,g&&g.hf,g&&g.hh])}catch(e){}}requestAnimationFrame(s)})()`;
const d = p => p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1;
const gioca = ([seme, pol, ruolo, hl, caso], fl) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'tl3747-'));
  execFile('node', ['film-1700.mjs'], { env: { ...process.env, CPM_OUT: out, CPM_CASO: caso, CPM_SEME: seme, CPM_POLITICA: pol, CPM_RUOLO: ruolo, CPM_HL: String(hl), CPM_TETTO: '200000', CPM_INIT: INIT, CPM_ARRAY: '__L47', CPM_W: '412', CPM_H: '915', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0' + fl } }, () => {
    let S = []; try { S = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
    const F = S.filter(f => f[0] === hl && f[3]); let m = 0, p = null, eroe = 0, n = 0;
    for (const f of F) { if (f[2]) { p = null; continue; } n++; if (d(f[4]) || d(f[5])) eroe++; const dt = p ? f[1] - p[1] : 0; if (dt > 0.005 && dt < 0.12) m = Math.max(m, Math.hypot(...f[3].map((v, i) => v - p[3][i])) / dt / 30); p = f; }
    ok({ n, passo: m, eroe: eroe / (n || 1) }); }); });
let ok = true, rosso = true, letti = true;
for (const p of PARTITE) { const [v, r] = await Promise.all([gioca(p, ''), gioca(p, ',__CPM_NO_G3747')]);
  console.log(`seme ${p[0]} hl ${p[3]}${p[4] ? ' partenza ' + p[4] : ''}: passo della camera verde ${v.passo.toFixed(2)} (<= 2,1) · rosso ${r.passo.toFixed(2)} (>= 2,25) · eroe nel quadro ${v.eroe.toFixed(2)} (>= 0,97) · fotogrammi ${v.n}/${r.n}`);
  if (v.n < 60 || r.n < 60) { letti = false; continue; } if (v.passo > 2.1 || v.eroe < 0.97) ok = false; if (r.passo < 2.25) rosso = false; }
console.log(!letti ? '❌ NON GIUDICATO: partite incomplete' : `${ok && rosso ? '✅' : '❌'} la camera va dietro l'eroe senza scatto: verde ${ok ? 'ok' : 'NO'}, rosso ${rosso ? 'trovato' : 'NON trovato'}`);
process.exit(letti && ok && rosso ? 0 : 1);
