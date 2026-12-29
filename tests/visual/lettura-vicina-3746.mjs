/* GUARDIANO lettura-vicina-3746 (giro 3746 PO-3973): prima della scelta, col pallone lontano di lato, la camera non scappa indietro: eroe e pallone insieme nello schermo, eroe non minuscolo.
   Due partite vere a passo fisso, fermate all'highlight col caso (semi 423 e 433: tutte e due hanno «Il cross … arriva alto in area!»). Per ogni highlight: altezza mediana dell'eroe (piedi-testa, frazione dello
   schermo) fra lo stacco e la scelta, e quota di fotogrammi col pallone dentro. Le scene forzate non bastano: il pallone a 10 u di lato nasce solo dalla partita.
   Misurato: verde 0,055 e 0,055 · rosso (__CPM_NO_G3746) 0,035 e 0,040. Se il motore cambia e il rosso non trova piu' il caso, cercare altri semi. */
import { execFile } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const PARTITE = [['423', 'dribble', 4], ['433', 'shot', 3]];
const INIT = `(function(){let n=0,era=0;function s(){requestAnimationFrame(s);try{const ph=window.__CPM_PHASE();if(!window.__L46)return;const hl=/^hl_/.test(ph);if(hl&&!era)n++;era=hl;if(!/hl_(intro|move|choose)/.test(ph)||window.__CPM_CUTLIVE())return;const g=window.__CPM_G96();if(g&&g.hf&&g.hh)window.__L46.push([n,g.hf,g.hh,g.b])}catch(e){}}requestAnimationFrame(s)})()`;
const d = p => p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1;
const gioca = ([seme, pol, hl], fl) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'lv3746-'));
  execFile('node', ['film-1700.mjs'], { env: { ...process.env, CPM_OUT: out, CPM_SEME: seme, CPM_POLITICA: pol, CPM_RUOLO: 'Attaccante', CPM_HL: String(hl), CPM_TETTO: '200000', CPM_INIT: INIT, CPM_ARRAY: '__L46', CPM_W: '412', CPM_H: '915', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0' + fl } }, () => {
    let S = []; try { S = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {}
    const H = {}; for (const f of S) (H[f[0]] ||= []).push(f);
    ok(Object.entries(H).filter(([, F]) => F.length >= 30).map(([n, F]) => { F = F.slice(12); const h = F.map(f => Math.abs(f[2][1] - f[1][1]) / 2).sort((a, b) => a - b); return { n: +n, h: h[h.length >> 1], palla: F.filter(f => d(f[3])).length / F.length }; })); }); });
const V = [], R = []; for (const p of PARTITE) { const [v, r] = await Promise.all([gioca(p, ''), gioca(p, ',__CPM_NO_G3746')]); V.push(v); R.push(r); }
let ok = true, rosso = true, letti = true;
PARTITE.forEach(([s], i) => { const riga = A => A.map(x => `${x.n}: ${x.h.toFixed(3)}/${x.palla.toFixed(2)}`).join(' · '); console.log(`seme ${s} VERDE`, riga(V[i])); console.log(`seme ${s} ROSSO`, riga(R[i]));
  if (V[i].length < 3 || R[i].length < 3) { letti = false; return; }
  const p = R[i].reduce((a, x) => x.h < a.h ? x : a), q = V[i].find(x => x.n === p.n); if (!q) { letti = false; return; }
  if (p.h > 0.046) rosso = false; if (q.h < 0.052 || q.palla < 0.9 || Math.min(...V[i].map(x => x.h)) < 0.05) ok = false; console.log(`  scena ${p.n}: rosso ${p.h.toFixed(3)} (<= 0,046) · verde ${q.h.toFixed(3)} (>= 0,052), pallone ${q.palla.toFixed(2)} (>= 0,90)`); });
console.log(!letti ? '❌ NON GIUDICATO: partite incomplete' : `${ok && rosso ? '✅' : '❌'} eroe leggibile prima della scelta: verde ${ok ? 'ok' : 'NO'}, rosso ${rosso ? 'trovato' : 'NON trovato'}`);
process.exit(letti && ok && rosso ? 0 : 1);
