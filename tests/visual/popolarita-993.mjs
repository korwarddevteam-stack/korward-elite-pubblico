#!/usr/bin/env node
/* [giro 993 · PO-841] GUARDIANO (node puro, niente browser): «Più freno oltre 65».
   Estrae popGain dal sorgente e la mette alla prova: (1) sotto 65 uguale a prima; (2) sopra 65 piu' lenta della formula di prima
   (e un +1/+2 sopra 80 non sale piu'); (3) un anno-tipo di eventi fa arrivare a 100 molto piu' tardi che con la formula di prima.
   Rosso: CPM_NO_G993=1 (= curva di prima) deve uscire ≠0. */
import fs from 'node:fs'; import vm from 'node:vm';
const src = fs.readFileSync(new URL('../../src/05-cronaca-stadi-formazioni.jsx', import.meta.url), 'utf8');
const m = src.match(/function _g993\(\)[\s\S]*?\nfunction popGain\(p,amt\)\{[\s\S]*?\n\}\n/);
if (!m) { console.error('KO: popGain/_g993 non trovate'); process.exit(2); }
const ctx = { window: process.env.CPM_NO_G993 ? { __CPM_NO_G993: true } : {}, Math };
vm.createContext(ctx);
vm.runInContext(m[0] + ';this.popGain=popGain;', ctx);
const nuovo = (p, a) => ctx.popGain(p, a);
const vecchio = (p, amt) => { if (!amt || amt <= 0) return amt || 0; const cur = p.popularity || 20, tm = p.totalMatches || 0, seas = p.season || 1;
  const career = Math.min(1, 0.40 + tm / 130 + (seas - 1) * 0.09); const dim = cur < 50 ? 1 : cur < 65 ? 0.68 : cur < 80 ? 0.42 : cur < 90 ? 0.24 : 0.12; return Math.max(1, Math.round(amt * career * dim)); };
let ko = 0; const err = (t) => { ko++; console.log('KO ' + t); };
const mat = (pop) => ({ popularity: pop, totalMatches: 250, season: 6 });
for (let pop = 20; pop < 65; pop++) for (const a of [1, 2, 3, 5, 8, 15]) { const p = { popularity: pop, totalMatches: 40, season: 2 }; if (nuovo(p, a) !== vecchio(p, a)) err(`sotto 65 cambiato: pop ${pop} +${a}`); }
for (const pop of [66, 75, 85, 95]) { let somma = 0, sommaV = 0; for (const a of [1, 2, 3, 4, 5, 6, 8, 10, 15]) { somma += nuovo(mat(pop), a); sommaV += vecchio(mat(pop), a); }
  if (!(somma < sommaV * 0.8)) err(`pop ${pop}: freno insufficiente (${somma} vs ${sommaV})`); }
if (nuovo(mat(85), 2) !== 0 || nuovo(mat(95), 4) !== 0) err('sopra 80 un guadagno piccolo deve poter essere 0');
// anno-tipo: 38 settimane, un evento da +3 ogni 2 settimane, uno da +6 ogni 9, uno da +10 ogni 19 (carriera matura da subito)
function stagioniA(soglia, f) { let pop = 20, tm = 0; for (let s = 1; s <= 30; s++) { for (let w = 1; w <= 38; w++) { tm += w % 2 ? 1 : 0; const p = { popularity: pop, totalMatches: tm, season: s }; let g = 0; if (w % 2 === 0) g += f(p, 3); if (w % 9 === 0) g += f(p, 6); if (w % 19 === 0) g += f(p, 10); pop = Math.min(100, pop + g); if (pop >= soglia) return s + (w / 38); } } return 99; }
const r = {}; for (const t of [80, 90, 100]) { r[t] = { nuovo: +stagioniA(t, nuovo).toFixed(2), vecchio: +stagioniA(t, vecchio).toFixed(2) }; }
console.log('stagioni per arrivare a 80/90/100 (anno-tipo, nuovo vs vecchio):', JSON.stringify(r));
if (!(r[90].nuovo >= r[90].vecchio + 1.0)) err('90 non abbastanza piu\' tardi');
if (!(r[100].nuovo >= r[100].vecchio + 3 || r[100].nuovo >= 12)) err('100 non abbastanza piu\' raro');
console.log(ko ? `ROSSO (${ko})` : 'VERDE popolarita-993'); process.exit(ko ? 1 : 0);
