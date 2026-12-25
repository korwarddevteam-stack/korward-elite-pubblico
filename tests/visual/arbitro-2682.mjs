/* [giro 2682 · PO-2909] Durante l'esultanza l'arbitro non sta fermo in primo piano davanti all'abbraccio.
   Prima (video della campagna, rigore gi5 «Tiro potente», corsa verso i compagni, calore 3): circa 5 s di arbitro a tutto schermo davanti
   al gruppo. Ora, se sta nel corridoio fra la camera e il marcatore, si sposta di lato e resta sul bordo fino al cambio di scena.
   Banco: gi5 seme 51, esito riuscito, ESULT run_to_mates, calore 3, corpi accesi (film-1700). Testimone __CPM_ARB2682 (in entrambi i
   bracci): fotogrammi giudicati (arbitro fra camera e marcatore) e fotogrammi con l'arbitro davanti (meno di 1,6 u di lato).
   VERDE: davanti <= 5% dei giudicati.  ROSSO window.__CPM_NO_G2682: davanti >= 30%.  «Non giudicato» (meno di 40) = rosso.
   Uso: node arbitro-2682.mjs  ·  CPM_ROSSO=1 */
import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const QUI = path.dirname(fileURLToPath(import.meta.url)); const ROSSO = !!process.env.CPM_ROSSO;
const SONDA = `(function(){function step(){requestAnimationFrame(step);try{const W=window.__CPM_ARB2682;if(W&&window.__G2682)window.__G2682[0]=[W.n|0,W.dav|0];}catch(e){}}requestAnimationFrame(step);})();`;
const out = `/tmp/arbitro-2682-${ROSSO ? 'r' : 'v'}`; fs.rmSync(out, { recursive: true, force: true });
const env = { ...process.env, CPM_OUT: out, CPM_SEME: '51', CPM_GI: '5', CPM_ESITO: 'success', CPM_CEL: 'run_to_mates', CPM_HEAT: '3', CPM_SEC: '14', CPM_OGNI: '999', CPM_INIT: SONDA, CPM_ARRAY: '__G2682' };
if (ROSSO) env.CPM_FLAGS = '__CPM_NO_G2682';
try { execFileSync('node', [path.join(QUI, 'film-1700.mjs')], { env, stdio: ['ignore', 'pipe', 'pipe'], timeout: 450000 }); } catch (e) { console.log('film fallito', String(e.message).slice(0, 200)); }
let n = 0, dav = 0; try { const A = JSON.parse(fs.readFileSync(out + '/array.json', 'utf8')) || []; if (A[0]) [n, dav] = A[0]; } catch (e) {}
const q = n ? dav / n : 0;
console.log(`fotogrammi giudicati ${n} · arbitro davanti al marcatore ${dav} (${(q * 100).toFixed(1)}%)`);
const motivi = []; const ok = (c, m) => { console.log(`${c ? 'ok ' : 'NO '}  ${m}`); if (!c) motivi.push(m); };
ok(n >= 40, `giudicato (${n} fotogrammi >= 40)`);
if (!ROSSO) ok(q <= 0.05, `arbitro davanti ${(q * 100).toFixed(1)}% <= 5%`); else ok(q >= 0.30, `ROSSO: arbitro davanti ${(q * 100).toFixed(1)}% >= 30%`);
console.log(`\n${motivi.length ? '❌ ARBITRO-2682: FALLITO' : '✅ ARBITRO-2682: PASS'}`);
console.log(`BRACCIO ${ROSSO ? 'rosso' : 'verde'} · MOTIVO ${motivi.join(' · ') || 'tutto come atteso'}`);
process.exit(motivi.length ? 1 : 0);
