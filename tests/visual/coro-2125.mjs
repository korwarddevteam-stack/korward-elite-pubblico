#!/usr/bin/env node
/* [giro 2125 PO-2355 · Antonio 25/12 «concentriamoci sul realismo, la fluidita' dei movimenti»] GUARDIANO «nel gol decisivo il coro arriva e abbraccia, e nessuno passa davanti all'eroe».
   Partita vera a passo fisso da film-1700 (corpi accesi, 384x758): seme 1, scena 1, esito riuscito, intensita' del gol imposta a 3 (esultanza corale di 7 s).
   Misurato prima: i compagni restavano a 1,5-2 u dal marcatore (giro largo del 1506 contro il posto, ultimo tratto solo sotto 1,6 u) e nessuno lo
   abbracciava prima della fine; in una corsa un compagno gli passava davanti nell'ultimo metro per raggiungere il posto dall'altra parte.
   Per fotogramma (esultanza attiva, celebT del testimone ARM392): compagni entro 0,7 u dal marcatore, e compagni entro 1,2 u a meno di 60 gradi dalla retta camera-eroe.
   Verde: almeno 2 compagni arrivati durante l'esultanza e nessuno davanti. Rosso (__CPM_NO_G2125): al massimo 1 arrivato. */
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SONDA = "(function(){window.__CO25=[];const f=()=>{requestAnimationFrame(f);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE();if(ph!=='hl_result')return;const S=window.__CPM_STATE&&window.__CPM_STATE();if(!S||!S.ok)return;const A=window.__CPM_ARM392||{};if(!(A.celebT>=0))return;const W=(x,y)=>[x-50,(y-50)*0.68];const h=W(S.hero.x,S.hero.y);const row=[A.celebT,S.camera.x,S.camera.z,h[0],h[1]];S.players.forEach((p,i)=>{if(p.team!=='home'||p.gk)return;const w=W(p.x,p.y);row.push(i,+w[0].toFixed(2),+w[1].toFixed(2));});if(window.__CO25.length<4000)window.__CO25.push(row);}catch(e){}};requestAnimationFrame(f);})();";
function braccio(flag) {
  const out = `/tmp/coro-2125-${flag ? 'rosso' : 'verde'}`; fs.rmSync(out, { recursive: true, force: true });
  execFileSync('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url).pathname, stdio: 'ignore', timeout: 280000, env: { ...process.env, CPM_INIT: SONDA, CPM_ARRAY: '__CO25', CPM_FLAGS: flag, CPM_SEME: '1', CPM_HL: '1', CPM_ESITO: 'success', CPM_HEAT: '3', CPM_W: '384', CPM_H: '758', CPM_OGNI: '60', CPM_OUT: out } });
  const R = JSON.parse(fs.readFileSync(`${out}/array.json`, 'utf8')); const arr = new Set(); let davanti = 0, tmax = 0;
  for (const r of R) { const [t, cx, cz, hx, hz] = r; tmax = Math.max(tmax, t); const a0 = Math.atan2(cx - hx, cz - hz);
    for (let k = 5; k < r.length; k += 3) { const d = Math.hypot(r[k + 1] - hx, r[k + 2] - hz); if (d < 0.7 && t < 6.95) arr.add(r[k]);
      if (d < 1.2) { let rel = Math.atan2(r[k + 1] - hx, r[k + 2] - hz) - a0; rel = ((rel + Math.PI * 3) % (Math.PI * 2)) - Math.PI; if (Math.abs(rel) < Math.PI / 3) davanti++; } } }
  const res = { campioni: R.length, esultanza_s: +tmax.toFixed(2), arrivati: arr.size, davanti }; console.log(`  ${flag || 'verde'}: ${JSON.stringify(res)}`); return res;
}
/* [giro 2378 PO-2605] il rosso del 2125 spegne anche il 2378 (l'asse del giro largo che si rifissa quando la camera gira: da solo fa gia' arrivare il
   coro); il terzo braccio spegne solo il 2378: col vecchio asse un compagno arrivava a fine festa a 0,9 u davanti all'eroe (davanti 13-15). */
const V = braccio(''), Rr = braccio('__CPM_NO_G2125,__CPM_NO_G2378'), R8 = braccio('__CPM_NO_G2378');
const okV = V.campioni > 40 && V.esultanza_s >= 6.5 && V.arrivati >= 2 && V.davanti === 0, okR = Rr.campioni > 40 && Rr.arrivati <= 1, ok8 = R8.campioni > 40 && R8.davanti >= 5;
console.log(okV && okR && ok8 ? 'CORO-2125 VERDE' : `CORO-2125 ROSSO (verde ${okV} · rosso 2125 separa ${okR} · rosso 2378 separa ${ok8})`);
process.exit(okV && okR && ok8 ? 0 : 1);
