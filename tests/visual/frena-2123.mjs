#!/usr/bin/env node
/* [giro 2123 PO-2353 · Antonio 25/12 «concentriamoci sul realismo, la fluidita' dei movimenti»] GUARDIANO «il disappunto si monta a corpo fermo».
   Partita vera, seme 2, scena 1, pioggia (cpmwx=rain), filmata a passo fisso da film-1700 (corpi accesi, 384x758): pressing superato, l'eroe dopo
   l'allungo corre a 8-9 u/s per rientrare e il disappunto (mx-disappunto) partiva lo stesso, cosi' scivolava 2,7 u in 0,4 s coi piedi fermi.
   Ora il disappunto parte solo se l'eroe va sotto 1,5 u/s (prima frena, le gambe corrono; poi si dispera). Misura per fotogramma in hl_result:
   velocita' dell'eroe dalle posizioni e gesto montato.
   Verde: nessun fotogramma col disappunto a piu' di 2 u/s. Rosso (__CPM_NO_G2123): almeno 5 fotogrammi. Il disappunto a corpo fermo lo giudica fiato-2121 (gi5). */
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SONDA = "(function(){window.__FR23=[];const f=()=>{requestAnimationFrame(f);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE();if(ph!=='hl_result')return;const AV=window.__CPM_AV1029&&window.__CPM_AV1029();if(!AV)return;const av=AV.find(a=>a&&a.proc&&a.proc._isHero);if(!av)return;if(window.__FR23.length<2000)window.__FR23.push([+(+window.__CPM_SCENET||0).toFixed(3),av._gName||'',+av.proc.position.x.toFixed(3),+av.proc.position.z.toFixed(3)]);}catch(e){}};requestAnimationFrame(f);})();";
function braccio(flag) {
  const out = `/tmp/frena-2123-${flag ? 'rosso' : 'verde'}`; fs.rmSync(out, { recursive: true, force: true });
  execFileSync('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url).pathname, stdio: 'ignore', timeout: 280000, env: { ...process.env, CPM_INIT: SONDA, CPM_ARRAY: '__FR23', CPM_FLAGS: flag, CPM_SEME: '2', CPM_HL: '1', CPM_URL: '&cpmwx=rain', CPM_W: '384', CPM_H: '758', CPM_OGNI: '40', CPM_OUT: out } });
  const R = JSON.parse(fs.readFileSync(`${out}/array.json`, 'utf8')); let sc = 0, miss = 0, vmax = 0;
  for (let i = 1; i < R.length; i++) { const dt = R[i][0] - R[i - 1][0]; if (!(dt > 0) || dt > 0.2) continue; const v = Math.hypot(R[i][2] - R[i - 1][2], R[i][3] - R[i - 1][3]) / dt; if (R[i][1] === 'miss') { miss++; if (v > 2) sc++; } vmax = Math.max(vmax, v); }
  const r = { campioni: R.length, disappunto: miss, scivolati: sc, vmax: +vmax.toFixed(1) }; console.log(`  ${flag || 'verde'}: ${JSON.stringify(r)}`); return r;
}
const V = braccio(''), Rr = braccio('__CPM_NO_G2123');
const okV = V.campioni > 40 && V.scivolati === 0, okR = Rr.scivolati >= 5;
console.log(okV && okR ? 'FRENA-2123 VERDE' : `FRENA-2123 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
