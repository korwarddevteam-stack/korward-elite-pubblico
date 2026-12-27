/* [giro 2678 · PO-2905] Dopo il gol l'eroe non resta fermo con le mani sui fianchi fino a «Continua».
   Prima (video della campagna, Antonio 25/12): fiato577 tenuto 5 s. Ora fiato al piu' 1,4 s + raccordo, poi la festa verso il pubblico
   (applauso577 / grinta577 / cielo577) che gira in tondo.
   Banco: gi78 seme 51, esito riuscito, corpi accesi (film-1700). Si legge per fotogramma il gesto dell'eroe dal mixer.
   VERDE: dopo l'inizio del fiato, fiato577 dominante per <= 2,2 s; gesto della festa dominante per >= 2 s; nessun tratto di >= 1,5 s senza gesto.
   ROSSO window.__CPM_NO_G2678: fiato577 dominante >= 3 s e nessun gesto della festa. «Non giudicato» = rosso. Braccio e motivo per ultimi.
   Uso: node festa-2678.mjs  ·  CPM_ROSSO=1 */
import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const QUI = path.dirname(fileURLToPath(import.meta.url)); const ROSSO = !!process.env.CPM_ROSSO;
const SONDA = `(function(){window.__G2678R=[];function step(){requestAnimationFrame(step);try{if((window.__CPM_PHASE&&window.__CPM_PHASE())!=='hl_result')return;
const AV=window.__CPM_AV1029&&window.__CPM_AV1029();if(!AV)return;const h=AV.find(x=>x&&x.proc&&x.proc._isHero);if(!h||!h.mx)return;
let best=null,bw=0;(h.mx._actions||[]).forEach(a=>{const w=a.getEffectiveWeight();if(w>bw){bw=w;best=a.getClip().name;}});
if(window.__G2678R.length<5000)window.__G2678R.push([+(+window.__CPM_SCENET||0).toFixed(3),best,+bw.toFixed(2)]);}catch(e){window.__G2678E=String(e);}}requestAnimationFrame(step);})();`;
const out = `/tmp/festa-2678-${ROSSO ? 'r' : 'v'}`; fs.rmSync(out, { recursive: true, force: true });
const env = { ...process.env, CPM_OUT: out, CPM_SEME: '51', CPM_GI: '78', CPM_ESITO: 'success', CPM_SEC: '12.1', CPM_OGNI: '999', CPM_INIT: SONDA, CPM_ARRAY: '__G2678R' };
if (ROSSO) env.CPM_FLAGS = '__CPM_NO_G2678';
try { execFileSync('node', [path.join(QUI, 'film-1700.mjs')], { env, stdio: ['ignore', 'pipe', 'pipe'], timeout: 400000 }); } catch (e) { console.log('film fallito', String(e.message).slice(0, 200)); }
let F = []; try { F = JSON.parse(fs.readFileSync(out + '/array.json', 'utf8')) || []; } catch (e) {}
const FESTA = new Set(['applauso577', 'grinta577', 'cielo577']);
const i0 = F.findIndex(r => r[1] === 'fiato577');
let fiato = 0, festa = 0, buco = 0, run = 0, quale = new Set();
if (i0 >= 0) for (let i = i0 + 1; i < F.length; i++) { const dt = Math.min(0.2, F[i][0] - F[i - 1][0]); const g = F[i][1];
  if (g === 'fiato577') fiato += dt; if (FESTA.has(g)) { festa += dt; quale.add(g); }
  if (!g || g === 'idle' || g === 'jog') { run += dt; buco = Math.max(buco, run); } else run = 0; }
const durata = i0 >= 0 ? F[F.length - 1][0] - F[i0][0] : 0;
console.log(`fotogrammi ${F.length} · dopo il fiato ${durata.toFixed(2)} s · fiato ${fiato.toFixed(2)} s · festa ${festa.toFixed(2)} s (${[...quale].join(',') || '-'}) · tratto senza gesto ${buco.toFixed(2)} s`);
const motivi = []; const ok = (c, m) => { console.log(`${c ? 'ok ' : 'NO '}  ${m}`); if (!c) motivi.push(m); };
ok(F.length > 60 && i0 >= 0 && durata >= 3.5, `giudicato (fiato trovato, ${durata.toFixed(2)} s dopo)`);
if (!ROSSO) { ok(fiato <= 2.2, `fiato ${fiato.toFixed(2)} <= 2,2 s`); ok(festa >= 2, `festa verso il pubblico ${festa.toFixed(2)} >= 2 s`); ok(buco < 1.5, `tratto senza gesto ${buco.toFixed(2)} < 1,5 s`); }
else { ok(fiato >= 3, `ROSSO: fiato ${fiato.toFixed(2)} >= 3 s`); ok(festa === 0, `ROSSO: nessuna festa (${festa.toFixed(2)})`); }
console.log(`\n${motivi.length ? '❌ FESTA-2678: FALLITO' : '✅ FESTA-2678: PASS'}`);
console.log(`BRACCIO ${ROSSO ? 'rosso' : 'verde'} · MOTIVO ${motivi.join(' · ') || 'tutto come atteso'}`);
process.exit(motivi.length ? 1 : 0);
