/* [giro 2679 · PO-2906] Coro dopo il gol con l'urlo coi pugni (video della campagna, seme 37, calore 3): l'eroe non torna a braccia
   lungo i fianchi fra l'urlo e l'arrivo dei compagni, e nel coro alza un pugno (pugni577 + un braccio alto) invece delle due braccia
   dritte a resa (cielo577). Banco: provino seme 37, highlight 2, esito riuscito, ESULT fists_roar, calore 3, corpi accesi (film-1700).
   Si legge per fotogramma il gesto dominante dell'eroe dal mixer, dalla prima volta che pugni577 domina in hl_result.
   VERDE: nessun tratto >= 1,0 s con idle/jog dominante; cielo577 mai dominante; pugni577 dominante >= 4 s.
   ROSSO window.__CPM_NO_G2679: tratto senza gesto >= 1,5 s oppure cielo577 dominante >= 0,5 s. «Non giudicato» = rosso. Braccio e motivo per ultimi.
   Uso: node coro-2679.mjs  ·  CPM_ROSSO=1 */
import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const QUI = path.dirname(fileURLToPath(import.meta.url)); const ROSSO = !!process.env.CPM_ROSSO;
const SONDA = `(function(){window.__G2679R=[];function step(){requestAnimationFrame(step);try{if((window.__CPM_PHASE&&window.__CPM_PHASE())!=='hl_result')return;
const AV=window.__CPM_AV1029&&window.__CPM_AV1029();if(!AV)return;const h=AV.find(x=>x&&x.proc&&x.proc._isHero);if(!h||!h.mx)return;
let best=null,bw=0;(h.mx._actions||[]).forEach(a=>{const w=a.getEffectiveWeight();if(w>bw){bw=w;best=a.getClip().name;}});
if(window.__G2679R.length<5000)window.__G2679R.push([+(+window.__CPM_SCENET||0).toFixed(3),best,+bw.toFixed(2)]);}catch(e){window.__G2679E=String(e);}}requestAnimationFrame(step);})();`;
const out = `/tmp/coro-2679-${ROSSO ? 'r' : 'v'}`; fs.rmSync(out, { recursive: true, force: true });
const env = { ...process.env, CPM_OUT: out, CPM_SEME: '37', CPM_HL: '2', CPM_ESITO: 'success', CPM_CEL: 'fists_roar', CPM_HEAT: '3', CPM_SEC: '14', CPM_OGNI: '999', CPM_INIT: SONDA, CPM_ARRAY: '__G2679R' };
if (ROSSO) env.CPM_FLAGS = '__CPM_NO_G2679';
try { execFileSync('node', [path.join(QUI, 'film-1700.mjs')], { env, stdio: ['ignore', 'pipe', 'pipe'], timeout: 450000 }); } catch (e) { console.log('film fallito', String(e.message).slice(0, 200)); }
let F = []; try { F = JSON.parse(fs.readFileSync(out + '/array.json', 'utf8')) || []; } catch (e) {}
const i0 = F.findIndex(r => r[1] === 'pugni577');
let pugni = 0, cielo = 0, buco = 0, run = 0;
if (i0 >= 0) for (let i = i0 + 1; i < F.length; i++) { const dt = Math.min(0.2, Math.max(0, F[i][0] - F[i - 1][0])); const g = F[i][1];
  if (g === 'pugni577') pugni += dt; if (g === 'cielo577') cielo += dt;
  if (!g || g === 'idle' || g === 'jog') { run += dt; buco = Math.max(buco, run); } else run = 0; }
const durata = i0 >= 0 ? F[F.length - 1][0] - F[i0][0] : 0;
console.log(`fotogrammi ${F.length} · dopo l'urlo ${durata.toFixed(2)} s · pugni577 ${pugni.toFixed(2)} s · cielo577 ${cielo.toFixed(2)} s · tratto senza gesto ${buco.toFixed(2)} s`);
const motivi = []; const ok = (c, m) => { console.log(`${c ? 'ok ' : 'NO '}  ${m}`); if (!c) motivi.push(m); };
ok(F.length > 60 && i0 >= 0 && durata >= 4, `giudicato (urlo trovato, ${durata.toFixed(2)} s dopo)`);
if (!ROSSO) { ok(buco < 1.0, `tratto senza gesto ${buco.toFixed(2)} < 1,0 s`); ok(cielo === 0, `niente braccia a resa (cielo577 ${cielo.toFixed(2)} s)`); ok(pugni >= 4, `pugni577 ${pugni.toFixed(2)} >= 4 s`); }
else ok(buco >= 1.5 || cielo >= 0.5, `ROSSO: tratto senza gesto ${buco.toFixed(2)} >= 1,5 s o cielo577 ${cielo.toFixed(2)} >= 0,5 s`);
console.log(`\n${motivi.length ? '❌ CORO-2679: FALLITO' : '✅ CORO-2679: PASS'}`);
console.log(`BRACCIO ${ROSSO ? 'rosso' : 'verde'} · MOTIVO ${motivi.join(' · ') || 'tutto come atteso'}`);
process.exit(motivi.length ? 1 : 0);
