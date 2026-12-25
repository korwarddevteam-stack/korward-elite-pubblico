#!/usr/bin/env node
/* [giro 2373 PO-2600 · scelta di Antonio 25/12 08:51 «Sì, 1-3 compagni» sulla scheda «Nei gol normali vuoi che qualche compagno venga ad abbracciarti?»]
   GUARDIANO «nel gol normale 1-3 compagni vicini raggiungono l'eroe, la scena dura come prima e nessuno gli passa davanti».
   Partita vera a passo fisso da film-1700 (corpi accesi, 384x758): seme 1, scena 1, esito riuscito, intensita' del gol imposta a 0 (esultanza da 2,2 s).
   Per fotogramma (esultanza attiva, celebT del testimone ARM392): compagni entro 1 u dal marcatore, e compagni entro 1,2 u che a schermo gli stanno
   davanti (meno di 0,15 di schermo di lato e piu' vicini alla camera di 0,3 u): la regia del gol normale lo riprende di fronte, da vicino.
   Verde: 1-3 compagni arrivati, nessuno davanti, esultanza non piu' lunga del braccio rosso. Rosso (__CPM_NO_G2373, esultanza da solo): nessuno arrivato. */
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SONDA = "(function(){window.__CO73=[];const f=()=>{requestAnimationFrame(f);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE();if(ph!=='hl_result')return;const S=window.__CPM_STATE&&window.__CPM_STATE();if(!S||!S.ok)return;const A=window.__CPM_ARM392||{};if(!(A.celebT>=0))return;const W=(x,y)=>[x-50,(y-50)*0.68];const C=S.camera;const D=(w,y)=>+Math.hypot(w[0]-C.x,w[1]-C.z,(y||0)-C.y).toFixed(2);const h=W(S.hero.x,S.hero.y);const row=[A.celebT,S.hero.ndc.x,D(h,1),h[0],h[1]];S.players.forEach((p,i)=>{if(p.team!=='home'||p.gk)return;const w=W(p.x,p.y);row.push(i,+w[0].toFixed(2),+w[1].toFixed(2),p.ndc.x,D(w,1));});if(window.__CO73.length<4000)window.__CO73.push(row);}catch(e){}};requestAnimationFrame(f);})();";
function braccio(flag) {
  const out = `/tmp/compagni-2373-${flag ? 'rosso' : 'verde'}`; fs.rmSync(out, { recursive: true, force: true });
  execFileSync('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url).pathname, stdio: 'ignore', timeout: 280000, env: { ...process.env, CPM_INIT: SONDA, CPM_ARRAY: '__CO73', CPM_FLAGS: flag, CPM_SEME: process.env.CPM_SEME || '1', CPM_HL: process.env.CPM_HL || '1', CPM_ESITO: 'success', CPM_HEAT: process.env.CPM_HEAT || '0', CPM_W: '384', CPM_H: '758', CPM_OGNI: '20', CPM_OUT: out } });
  const R = JSON.parse(fs.readFileSync(`${out}/array.json`, 'utf8')); const arr = new Set(); let davanti = 0, tmax = 0;
  for (const r of R) { const [t, hnx, hcd, hx, hz] = r; tmax = Math.max(tmax, t);
    for (let k = 5; k < r.length; k += 5) { const d = Math.hypot(r[k + 1] - hx, r[k + 2] - hz); if (d < 1.0) arr.add(r[k]);
      if (d < 1.2 && Math.abs(r[k + 3] - hnx) < 0.15 && r[k + 4] < hcd - 0.3) davanti++; } }
  const res = { campioni: R.length, esultanza_s: +tmax.toFixed(2), arrivati: arr.size, davanti }; console.log(`  ${flag || 'verde'}: ${JSON.stringify(res)}`); return res;
}
const V = braccio(''), Rr = braccio('__CPM_NO_G2373');
const okV = V.campioni > 10 && V.arrivati >= 1 && V.arrivati <= 3 && V.davanti === 0 && V.esultanza_s <= Rr.esultanza_s + 0.2, okR = Rr.campioni > 10 && Rr.arrivati === 0;
console.log(okV && okR ? 'COMPAGNI-2373 VERDE' : `COMPAGNI-2373 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
