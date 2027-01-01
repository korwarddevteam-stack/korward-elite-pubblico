// [giro 2784 PO-3011] VINTO IL PALLONE, L'EROE RIPARTE.
// Partita vera a passo fisso (film-1700), semi 68 e 71, primo highlight, contrasto riuscito, corpi accesi.
// Misura: strada in pianta del punto di corsa dell'eroe dalla fine del gesto (nome del gesto vuoto) all'ultimo campione.
// Verde >= 5 u in tutte e due le scene · rosso (__CPM_NO_G2784) <= 1 u: l'allungo lo teneva piantato fino alla fine.
// [giro 4075] il rosso spegne anche 3202 e 3289: con loro il piede tocca quasi sempre il pallone e l'eroe si scioglie gia' da solo.
// Una scena senza gesto o con meno di 20 campioni dopo il gesto e' «non giudicata» = rosso.
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
const INIT = `setInterval(()=>{const A=window.__R84;if(!A)return;try{if(window.__CPM_PHASE()!=='hl_result')return;
  const a=(window.__CPM_AV1029()||[]).find(a=>a&&a.proc&&a.proc._isHero);if(!a)return;
  A.push([+(window.__CPM_SCENET||0).toFixed(2),+a.proc.position.x.toFixed(2),+a.proc.position.z.toFixed(2),a._gName||'']);}catch(e){}},33);`;
const scena = (seme, flag) => { for (let g = 0; g < 2; g++) { /* una ripetizione se la scena non si e' formata */
  const out = `out/riparte-2784-${seme}${flag ? '-rosso' : ''}`; fs.rmSync(out, { recursive: true, force: true });
  spawnSync('node', ['film-1700.mjs'], { timeout: 240000, env: { ...process.env, CPM_OUT: out, CPM_SEME: String(seme), CPM_HL: '1', CPM_ESITO: 'success', CPM_POLITICA: 'shot', CPM_TOD: 'day', CPM_RUOLO: seme === 68 ? 'Attaccante' : 'Difensore', CPM_OGNI: '500', CPM_ARRAY: '__R84', CPM_INIT: INIT, CPM_FLAGS: flag } });
  let a = []; try { a = JSON.parse(fs.readFileSync(out + '/array.json')); if (!Array.isArray(a)) a = a.__R84 || []; } catch (e) {}
  let u = -1; a.forEach((x, i) => { if (x[3]) u = i; }); const d = a.slice(u + 1);
  if (u >= 0 && d.length >= 20) return { n: d.length, via: +Math.hypot(d.at(-1)[1] - d[0][1], d.at(-1)[2] - d[0][2]).toFixed(1), g: a[u][3] }; } return { n: 0, via: null }; };
let tutti = true;
for (const s of [68, 71]) { const v = scena(s, ''), r = s === 71 ? { via: null } : scena(s, '__CPM_NO_G2784,__CPM_NO_G3202,__CPM_NO_G3289'); const okV = v.via != null && v.via >= 5, okR = s === 71 || (r.via != null && r.via <= 1);/* [giro 4075] nel 71 oggi il piede tocca sempre: il difetto si vede solo nel 68 */ tutti = tutti && okV && okR;
  console.log(`seme ${s}: verde ${v.via} u dopo il gesto «${v.g}» (>= 5) -> ${okV ? 'OK' : 'ROSSO'} ${s === 71 ? '' : ` · rosso ${r.via} u (<= 1) -> ${okR ? 'OK' : 'NON SEPARA'}`}`); }
console.log(tutti ? 'riparte-2784: VERDE' : 'riparte-2784: ROSSO'); process.exit(tutti ? 0 : 1);
