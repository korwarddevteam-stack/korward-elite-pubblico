/* [giro 2684 · PO-2911] La scivolata sulle ginocchia si vede.
   Prima (seme 63, gi6 colpo di testa, gol, ESULT knee_slide, calore 2): la corsa durava 3,3 s, la scivolata partiva a fine esultanza
   e dopo 0,4 s di ginocchia l'eroe era gia' in piedi col fiato. Ora il tempo dell'esultanza aspetta 1,9 s di scivolata.
   Misura: pesi delle clip dell'eroe in hl_result (sonda per fotogramma), tempo con ginocchia577 >= 0,5.
   VERDE: >= 1,5 s.  ROSSO window.__CPM_NO_G2684: <= 0,8 s.  Ginocchia mai montate = non giudicato = rosso.
   [giro 3136] il rosso spegne anche il 2749 (festa a velocita' umana): la corsa ora e' piu' corta, la scivolata parte 3 s prima e a calore 2 il difetto non si vedeva piu'
   (3,43 s nei due bracci; col 2749 spento 0,43). La regola serve ancora nelle feste corte: a calore 1 le ginocchia restano 2,11 s con, 1,35 senza.
   Uso: node scivolata-2684.mjs  ·  CPM_ROSSO=1 */
import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const QUI = path.dirname(fileURLToPath(import.meta.url)); const ROSSO = !!process.env.CPM_ROSSO;
const SONDA = `(function(){window.__G2684=[];function step(){requestAnimationFrame(step);try{if((window.__CPM_PHASE&&window.__CPM_PHASE())!=='hl_result')return;const AV=window.__CPM_AV1029&&window.__CPM_AV1029();if(!AV)return;const h=AV.find(x=>x&&x.proc&&x.proc._isHero);if(!h||!h.mx)return;let g=0;(h.mx._actions||[]).forEach(x=>{if(x.getClip().name==='ginocchia577')g=x.getEffectiveWeight();});if(window.__G2684.length<4000)window.__G2684.push([+(+window.__CPM_SCENET||0).toFixed(3),+g.toFixed(2)]);}catch(e){}}requestAnimationFrame(step);})();`;
const out = `/tmp/scivolata-2684-${ROSSO ? 'r' : 'v'}`; fs.rmSync(out, { recursive: true, force: true });
const env = { ...process.env, CPM_OUT: out, CPM_SEME: '63', CPM_GI: '6', CPM_ESITO: 'success', CPM_CEL: 'knee_slide', CPM_HEAT: '2', CPM_SEC: '15', CPM_OGNI: '999', CPM_INIT: SONDA, CPM_ARRAY: '__G2684' };
if (ROSSO) env.CPM_FLAGS = '__CPM_NO_G2684,__CPM_NO_G2749';
try { execFileSync('node', [path.join(QUI, 'film-1700.mjs')], { env, stdio: ['ignore', 'pipe', 'pipe'], timeout: 450000 }); } catch (e) { console.log('film fallito', String(e.message).slice(0, 200)); }
let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json', 'utf8')) || []; } catch (e) {}
let tg = 0, visto = false; for (let i = 1; i < A.length; i++) { const dt = A[i][0] - A[i - 1][0]; if (A[i][1] > 0.02) visto = true; if (A[i][1] >= 0.5 && dt > 0 && dt < 0.5) tg += dt; }
console.log(`campioni ${A.length} · ginocchia a terra ${tg.toFixed(2)} s di scena`);
const motivi = []; const ok = (c, m) => { console.log(`${c ? 'ok ' : 'NO '}  ${m}`); if (!c) motivi.push(m); };
ok(visto, 'giudicato (la scivolata parte)');
if (!ROSSO) ok(tg >= 1.5, `ginocchia ${tg.toFixed(2)} s >= 1,5`); else ok(tg <= 0.8, `ROSSO: ginocchia ${tg.toFixed(2)} s <= 0,8`);
console.log(`\n${motivi.length ? '❌ SCIVOLATA-2684: FALLITO' : '✅ SCIVOLATA-2684: PASS'}`);
console.log(`BRACCIO ${ROSSO ? 'rosso' : 'verde'} · MOTIVO ${motivi.join(' · ') || 'tutto come atteso'}`);
process.exit(motivi.length ? 1 : 0);
