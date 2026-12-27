/* [giro 2681 · PO-2908] L'aeroplano e' una corsa: a corsa finita (o mai partita) l'eroe restava fermo a braccia aperte a T ad aspettare i
   compagni (thread del realismo, seme 22 gi81, versione 719). Ora fermo per 0,35 s durante l'aeroplano fa l'urlo coi pugni.
   Banco: gi81 seme 22, esito riuscito, corpi accesi (film-1700). Gesto dominante dell'eroe dal mixer per fotogramma in hl_result.
   VERDE: aereo577 dominante <= 0,8 s e pugni577 dominante >= 1,5 s.  ROSSO window.__CPM_NO_G2681: aereo577 dominante >= 1,5 s.
   «Non giudicato» = rosso. Braccio e motivo per ultimi.  Uso: node aereo-fermo-2681.mjs  ·  CPM_ROSSO=1 */
import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const QUI = path.dirname(fileURLToPath(import.meta.url)); const ROSSO = !!process.env.CPM_ROSSO;
const SONDA = `(function(){window.__G2681R=[];function step(){requestAnimationFrame(step);try{if((window.__CPM_PHASE&&window.__CPM_PHASE())!=='hl_result')return;
const AV=window.__CPM_AV1029&&window.__CPM_AV1029();if(!AV)return;const h=AV.find(x=>x&&x.proc&&x.proc._isHero);if(!h||!h.mx)return;
let best=null,bw=0;(h.mx._actions||[]).forEach(a=>{const w=a.getEffectiveWeight();if(w>bw){bw=w;best=a.getClip().name;}});
if(window.__G2681R.length<5000)window.__G2681R.push([+(+window.__CPM_SCENET||0).toFixed(3),best,+bw.toFixed(2)]);}catch(e){window.__G2681E=String(e);}}requestAnimationFrame(step);})();`;
const out = `/tmp/aereo-fermo-2681-${ROSSO ? 'r' : 'v'}`; fs.rmSync(out, { recursive: true, force: true });
const env = { ...process.env, CPM_OUT: out, CPM_SEME: '22', CPM_GI: '81', CPM_ESITO: 'success', CPM_SEC: '11.1', CPM_CEL: 'airplane', CPM_HEAT: '1', CPM_OGNI: '999', CPM_INIT: SONDA, CPM_ARRAY: '__G2681R' };
if (ROSSO) env.CPM_FLAGS = '__CPM_NO_G2681';
try { execFileSync('node', [path.join(QUI, 'film-1700.mjs')], { env, stdio: ['ignore', 'pipe', 'pipe'], timeout: 400000 }); } catch (e) { console.log('film fallito', String(e.message).slice(0, 200)); }
let F = []; try { F = JSON.parse(fs.readFileSync(out + '/array.json', 'utf8')) || []; } catch (e) {}
let aereo = 0, pugni = 0, n = 0;
for (let i = 1; i < F.length; i++) { const dt = Math.min(0.2, Math.max(0, F[i][0] - F[i - 1][0])); const g = F[i][1]; if (g === 'aereo577') aereo += dt; if (g === 'pugni577') pugni += dt; n++; }
console.log(`fotogrammi ${F.length} · aeroplano ${aereo.toFixed(2)} s · urlo coi pugni ${pugni.toFixed(2)} s`);
const motivi = []; const ok = (c, m) => { console.log(`${c ? 'ok ' : 'NO '}  ${m}`); if (!c) motivi.push(m); };
ok(F.length > 60 && aereo + pugni >= 1.5, `giudicato (aeroplano o urlo ${(aereo + pugni).toFixed(2)} s)`);
if (!ROSSO) { ok(aereo <= 0.8, `aeroplano fermo a T ${aereo.toFixed(2)} <= 0,8 s`); ok(pugni >= 1.5, `urlo coi pugni ${pugni.toFixed(2)} >= 1,5 s`); }
else ok(aereo >= 1.5, `ROSSO: aeroplano fermo a T ${aereo.toFixed(2)} >= 1,5 s`);
console.log(`\n${motivi.length ? '❌ AEREO-FERMO-2681: FALLITO' : '✅ AEREO-FERMO-2681: PASS'}`);
console.log(`BRACCIO ${ROSSO ? 'rosso' : 'verde'} · MOTIVO ${motivi.join(' · ') || 'tutto come atteso'}`);
process.exit(motivi.length ? 1 : 0);
