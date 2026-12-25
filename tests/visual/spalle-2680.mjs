/* [giro 2680 · PO-2907] Corsa verso il pubblico (ESULT run_to_crowd, gi5): l'eroe festeggia DI SPALLE alla camera, verso la curva.
   Prima la festa del giro 2678 era l'applauso (o i pugni al petto): da dietro le mani non si vedono e sembrava fermo fino a «Continua»
   (video della campagna, gi5 e gi1). Ora di spalle: braccia al cielo (cielo577) o mani alle orecchie (orecchie577).
   Banco: gi5 seme 51, esito riuscito, run_to_crowd, calore 1, corpi accesi (film-1700). Gesto dominante dell'eroe dal mixer per fotogramma.
   VERDE: dopo il fiato, cielo577/orecchie577 dominante >= 2 s, applauso577/grinta577 mai.
   ROSSO window.__CPM_NO_G2680: applauso577/grinta577 >= 2 s. «Non giudicato» = rosso. Braccio e motivo per ultimi.
   Uso: node spalle-2680.mjs  ·  CPM_ROSSO=1 */
import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const QUI = path.dirname(fileURLToPath(import.meta.url)); const ROSSO = !!process.env.CPM_ROSSO;
const SONDA = `(function(){window.__G2680R=[];function step(){requestAnimationFrame(step);try{if((window.__CPM_PHASE&&window.__CPM_PHASE())!=='hl_result')return;
const AV=window.__CPM_AV1029&&window.__CPM_AV1029();if(!AV)return;const h=AV.find(x=>x&&x.proc&&x.proc._isHero);if(!h||!h.mx)return;
let best=null,bw=0;(h.mx._actions||[]).forEach(a=>{const w=a.getEffectiveWeight();if(w>bw){bw=w;best=a.getClip().name;}});
if(window.__G2680R.length<5000)window.__G2680R.push([+(+window.__CPM_SCENET||0).toFixed(3),best,+bw.toFixed(2)]);}catch(e){window.__G2680E=String(e);}}requestAnimationFrame(step);})();`;
const out = `/tmp/spalle-2680-${ROSSO ? 'r' : 'v'}`; fs.rmSync(out, { recursive: true, force: true });
const env = { ...process.env, CPM_OUT: out, CPM_SEME: '51', CPM_GI: '5', CPM_ESITO: 'success', CPM_CEL: 'run_to_crowd', CPM_HEAT: '1', CPM_SEC: '12', CPM_OGNI: '999', CPM_INIT: SONDA, CPM_ARRAY: '__G2680R' };
if (ROSSO) env.CPM_FLAGS = '__CPM_NO_G2680';
try { execFileSync('node', [path.join(QUI, 'film-1700.mjs')], { env, stdio: ['ignore', 'pipe', 'pipe'], timeout: 400000 }); } catch (e) { console.log('film fallito', String(e.message).slice(0, 200)); }
let F = []; try { F = JSON.parse(fs.readFileSync(out + '/array.json', 'utf8')) || []; } catch (e) {}
const VISTA = new Set(['cielo577', 'orecchie577']), PETTO = new Set(['applauso577', 'grinta577']);
const i0 = F.findIndex(r => r[1] === 'fiato577');
let vista = 0, petto = 0;
if (i0 >= 0) for (let i = i0 + 1; i < F.length; i++) { const dt = Math.min(0.2, Math.max(0, F[i][0] - F[i - 1][0])); const g = F[i][1]; if (VISTA.has(g)) vista += dt; if (PETTO.has(g)) petto += dt; }
const durata = i0 >= 0 ? F[F.length - 1][0] - F[i0][0] : 0;
console.log(`fotogrammi ${F.length} · dopo il fiato ${durata.toFixed(2)} s · braccia al cielo/orecchie ${vista.toFixed(2)} s · applauso/pugni al petto ${petto.toFixed(2)} s`);
const motivi = []; const ok = (c, m) => { console.log(`${c ? 'ok ' : 'NO '}  ${m}`); if (!c) motivi.push(m); };
ok(F.length > 60 && i0 >= 0 && durata >= 3.5, `giudicato (fiato trovato, ${durata.toFixed(2)} s dopo)`);
if (!ROSSO) { ok(vista >= 2, `di spalle braccia al cielo o mani alle orecchie ${vista.toFixed(2)} >= 2 s`); ok(petto === 0, `niente applauso/pugni al petto (${petto.toFixed(2)} s)`); }
else ok(petto >= 2, `ROSSO: applauso/pugni al petto ${petto.toFixed(2)} >= 2 s`);
console.log(`\n${motivi.length ? '❌ SPALLE-2680: FALLITO' : '✅ SPALLE-2680: PASS'}`);
console.log(`BRACCIO ${ROSSO ? 'rosso' : 'verde'} · MOTIVO ${motivi.join(' · ') || 'tutto come atteso'}`);
process.exit(motivi.length ? 1 : 0);
