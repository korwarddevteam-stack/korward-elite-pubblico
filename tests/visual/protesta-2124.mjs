#!/usr/bin/env node
/* [giro 2124 PO-2354 · Antonio 25/12 «concentriamoci sul realismo, la fluidita' dei movimenti»] GUARDIANO «sul fallo fischiato l'eroe protesta».
   Banco a passo fisso da film-1700 (corpi accesi, 384x758): gi168 «Tackle duro» azione 0 con esito fallito e giallo forzato (__CPM_FORZA_CARTA9).
   Dopo la scivolata l'eroe montava il disappunto del tiro sbagliato (mx-disappunto, mani alla testa) mentre l'arbitro gli fischiava contro;
   ora monta protesta577 (braccia aperte in avanti a palmi in su, due volte), poi il fiato. Misura per fotogramma in hl_result: gesto dell'eroe.
   Verde: protesta577 per almeno 0,5 s di scena e nessun fotogramma di disappunto. Rosso (__CPM_NO_G2124): disappunto presente, protesta assente. */
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SONDA = "(function(){window.__PR24=[];const f=()=>{requestAnimationFrame(f);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE();if(ph!=='hl_result')return;const AV=window.__CPM_AV1029&&window.__CPM_AV1029();if(!AV)return;const av=AV.find(a=>a&&a.proc&&a.proc._isHero);if(!av)return;if(window.__PR24.length<3000)window.__PR24.push([+(+window.__CPM_SCENET||0).toFixed(3),av._gName||'']);}catch(e){}};requestAnimationFrame(f);})();";
function braccio(flag) {
  const out = `/tmp/protesta-2124-${flag.includes('NO_G2124') ? 'rosso' : 'verde'}`; fs.rmSync(out, { recursive: true, force: true });
  execFileSync('node', ['film-1700.mjs'], { cwd: new URL('.', import.meta.url).pathname, stdio: 'ignore', timeout: 280000, env: { ...process.env, CPM_INIT: SONDA, CPM_ARRAY: '__PR24', CPM_FLAGS: flag, CPM_SEME: '2', CPM_GI: '168', CPM_AZ: '0', CPM_ESITO: 'fail', CPM_W: '384', CPM_H: '758', CPM_OGNI: '40', CPM_OUT: out } });
  const R = JSON.parse(fs.readFileSync(`${out}/array.json`, 'utf8')); let pr = 0, miss = 0;
  for (let i = 1; i < R.length; i++) { const dt = R[i][0] - R[i - 1][0]; if (!(dt > 0) || dt > 0.2) continue; if (R[i][1] === 'protesta577') pr += dt; if (R[i][1] === 'miss') miss++; }
  const r = { campioni: R.length, protesta_s: +pr.toFixed(2), disappunto: miss }; console.log(`  ${flag}: ${JSON.stringify(r)}`); return r;
}
const V = braccio('__CPM_FORZA_CARTA9'), Rr = braccio('__CPM_FORZA_CARTA9,__CPM_NO_G2124');
const okV = V.campioni > 40 && V.protesta_s >= 0.5 && V.disappunto === 0, okR = Rr.protesta_s === 0 && Rr.disappunto >= 3;
console.log(okV && okR ? 'PROTESTA-2124 VERDE' : `PROTESTA-2124 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
