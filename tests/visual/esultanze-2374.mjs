#!/usr/bin/env node
/* [giro 2374 PO-2601 · collaudo 25/12 sulla 7.999.708: «in 3 gol su 3 l'esultanza e' la stessa sequenza»] GUARDIANO «tre gol diversi, esultanze diverse».
   Partita vera a passo fisso da film-1700 (384x758): rigore (gi5), punizione (gi81) e colpo di testa (gi64), esito riuscito, intensita' 1.
   Misurato prima: il seme di pickCelebration (minuto*31 + gol*7 + y dell'eroe) valeva 49, 46, 50 e cadeva sempre sulla voce 1 del catalogo
   («salto con le braccia al cielo»). La sonda registra la voce scelta da pickCelebration in ogni gol.
   Verde: 3 voci diverse sui 3 gol. Rosso (__CPM_NO_G2374, il seme di prima): almeno due gol con la stessa voce (dal giro 3211 lo spazio della
   punizione e del rigore e' cambiato e il catalogo ammesso non e' piu' lo stesso nei tre gol: la voce unica non capita piu'). */
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SONDA = "(function(){window.__PK74=[];const t=setInterval(()=>{if(window.pickCelebration&&!window.pickCelebration._w74){const o=window.pickCelebration;const w=function(c,opt){const r=o(c,opt);try{window.__PK74.push(r&&r.id);}catch(e){}return r;};w._w74=1;window.pickCelebration=w;clearInterval(t);}},20);})();";
function gol(gi, flag) {
  const out = `/tmp/esultanze-2374-${gi}-${flag ? 'rosso' : 'verde'}`; fs.rmSync(out, { recursive: true, force: true });
  execFileSync('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url).pathname, stdio: 'ignore', timeout: 280000, env: { ...process.env, CPM_INIT: SONDA, CPM_ARRAY: '__PK74', CPM_FLAGS: flag, CPM_GI: String(gi), CPM_ESITO: 'success', CPM_HEAT: '1', CPM_W: '384', CPM_H: '758', CPM_OGNI: '60', CPM_OUT: out } });
  const R = JSON.parse(fs.readFileSync(`${out}/array.json`, 'utf8')); return R[0] || null;
}
const braccio = flag => { const v = [5, 81, 64].map(g => gol(g, flag)); console.log(`  ${flag || 'verde'}: ${v.join(' · ')}`); return v; };
const V = braccio(''), Rr = braccio('__CPM_NO_G2374');
const okV = V.every(Boolean) && new Set(V).size === 3, okR = Rr.every(Boolean) && new Set(Rr).size <= 2;
console.log(okV && okR ? 'ESULTANZE-2374 VERDE' : `ESULTANZE-2374 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
