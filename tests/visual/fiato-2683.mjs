/* [giro 2683 · PO-2910] Esultanza da solo: finito il pugno l'eroe non resta a braccia lungo i fianchi.
   Prima (seme 52, gi64 colpo di testa, gol): dopo mx-fist-pump 0,9 s di posa ferma (idle) fino alla fine del tempo dell'esultanza,
   mentre il 29 lo raggiungeva. Ora, finito il pugno e fermo, riprende subito fiato (fiato577) e poi festeggia (giro 2678).
   Misura: pesi delle clip dell'eroe in hl_result (sonda per fotogramma), tratto piu' lungo con idle >= 0,8 DOPO il primo pugno.
   [giro 3269] l'esultanza contenuta (il pugno) e' chiesta dalla sonda: il sorteggio non la dava piu' in questa scena.
   VERDE: tratto <= 0,2 s e fiato577 presente (misurato 0).  ROSSO window.__CPM_NO_G2683: tratto >= 0,45 s (misurato 0,56).  Senza pugno = non giudicato = rosso.
   Uso: node fiato-2683.mjs  ·  CPM_ROSSO=1 */
import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const QUI = path.dirname(fileURLToPath(import.meta.url)); const ROSSO = !!process.env.CPM_ROSSO;
const SONDA = `(function(){window.__G2683=[];function step(){requestAnimationFrame(step);try{if((window.__CPM_PHASE&&window.__CPM_PHASE())!=='hl_result')return;const AV=window.__CPM_AV1029&&window.__CPM_AV1029();if(!AV)return;const h=AV.find(x=>x&&x.proc&&x.proc._isHero);if(!h||!h.mx)return;const o={};(h.mx._actions||[]).forEach(x=>{const w=x.getEffectiveWeight();if(w>0.05)o[x.getClip().name]=+w.toFixed(2);});if(window.__G2683.length<4000)window.__G2683.push([+(+window.__CPM_SCENET||0).toFixed(3),o]);}catch(e){}}requestAnimationFrame(step);})();`;
const out = `/tmp/fiato-2683-${ROSSO ? 'r' : 'v'}`; fs.rmSync(out, { recursive: true, force: true });
const env = { ...process.env, CPM_OUT: out, CPM_SEME: '52', CPM_GI: '64', CPM_ESITO: 'success', CPM_SEC: '9', CPM_CEL: 'contained', CPM_HEAT: '0', CPM_OGNI: '999', CPM_INIT: SONDA, CPM_ARRAY: '__G2683' };
if (ROSSO) env.CPM_FLAGS = '__CPM_NO_G2683';
try { execFileSync('node', [path.join(QUI, 'film-1700.mjs')], { env, stdio: ['ignore', 'pipe', 'pipe'], timeout: 450000 }); } catch (e) { console.log('film fallito', String(e.message).slice(0, 200)); }
let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json', 'utf8')) || []; } catch (e) {}
const i0 = A.findIndex(r => (r[1]['mx-fist-pump'] || 0) >= 0.5);
let lungo = 0, ini = null, fiato = 0;
if (i0 >= 0) for (let i = i0; i < A.length; i++) { const [t, o] = A[i]; if ((o.fiato577 || 0) >= 0.5) fiato++; if ((o.idle || 0) >= 0.8) { if (ini == null) ini = t; lungo = Math.max(lungo, t - ini); } else ini = null; }
console.log(`campioni ${A.length} · pugno da ${i0 >= 0 ? A[i0][0] : '-'} s · tratto fermo piu' lungo dopo il pugno ${lungo.toFixed(2)} s · campioni di fiato ${fiato}`);
const motivi = []; const ok = (c, m) => { console.log(`${c ? 'ok ' : 'NO '}  ${m}`); if (!c) motivi.push(m); };
ok(i0 >= 0, 'giudicato (il pugno c\'e\')');
if (!ROSSO) { ok(lungo <= 0.2, `fermo ${lungo.toFixed(2)} s <= 0,2`); ok(fiato >= 5, `fiato presente (${fiato})`); } else ok(lungo >= 0.45, `ROSSO: fermo ${lungo.toFixed(2)} s >= 0,45`);
console.log(`\n${motivi.length ? '❌ FIATO-2683: FALLITO' : '✅ FIATO-2683: PASS'}`);
console.log(`BRACCIO ${ROSSO ? 'rosso' : 'verde'} · MOTIVO ${motivi.join(' · ') || 'tutto come atteso'}`);
process.exit(motivi.length ? 1 : 0);
