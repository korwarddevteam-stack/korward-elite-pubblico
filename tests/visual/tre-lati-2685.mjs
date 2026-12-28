/* [giro 2685 · PO-2912] Dopo l'assist i tre compagni non aspettano in fila indiana dallo stesso lato.
   Prima (seme 304, HL4, assist, 384x758, segnalato dal thread degli highlights): nei gol normali i posti dei tre compagni erano a 95, 118 e 120
   gradi dalla camera DALLO STESSO LATO: per circa 0,5 s fermi in fila a 0,6 u l'uno dall'altro, braccia dentro le schiene, finche' il giro
   2676 non li apriva. Ora appena tutti sono arrivati l'assolo si chiude e parte l'abbraccio del 2676 (destra, dietro, sinistra).
   [giro 3269] La partita del seme 304 non dava piu' il caso e nei gol normali adesso i compagni col posto sono due: scene forzate gi62 e gi63
   (gol dell'eroe, highlight normale), sempre uguali.
   Misura: fotogrammi coi due compagni gia' a 1,2 u dall'eroe e ancora in fila (arco <= 120 gradi), prima che li prenda l'abbraccio del 2676.
   VERDE: l'abbraccio parte appena arrivati (testimone __CPM_G2685) in tutte e due le scene, al massimo 9 fotogrammi in fila in tutto (misurato 5-6).
   ROSSO window.__CPM_NO_G2685: almeno 15 (misurato 27).
   Uso: node tre-lati-2685.mjs  ·  CPM_ROSSO=1 */
import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const QUI = path.dirname(fileURLToPath(import.meta.url)); const ROSSO = !!process.env.CPM_ROSSO;
const SONDA = `(function(){window.__G2685=[];function step(){requestAnimationFrame(step);try{if((window.__CPM_PHASE&&window.__CPM_PHASE())!=='hl_result')return;const AV=window.__CPM_AV1029&&window.__CPM_AV1029();if(!AV)return;const v=new window.THREE.Vector3();let h=null;const c=[];AV.forEach(a=>{if(!a||!a.proc)return;const p=a.proc;if(!(p._isHero||p._slot2112!=null))return;(a.visualRoot||a.root).getWorldPosition(v);if(p._isHero)h=[v.x,v.z];else c.push([v.x,v.z]);});if(h&&window.__G2685.length<4000)window.__G2685.push([+(+window.__CPM_SCENET||0).toFixed(3),h,c,window.__CPM_G2685|0]);}catch(e){}}requestAnimationFrame(step);})();`;
function corsa(i) {
  const out = `/tmp/tre-lati-2685-${ROSSO ? 'r' : 'v'}${i}`; fs.rmSync(out, { recursive: true, force: true });
  const env = { ...process.env, CPM_OUT: out, CPM_SEME: '304', CPM_GI: '62,63', CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '8', CPM_W: '384', CPM_H: '758', CPM_OGNI: '0', CPM_INIT: SONDA, CPM_ARRAY: '__G2685', CPM_FLAGS: '__CPM_CONTA2178=0' + (ROSSO ? ',__CPM_NO_G2685' : '') };
  try { execFileSync('node', [path.join(QUI, 'film-1700.mjs')], { env, stdio: ['ignore', 'pipe', 'pipe'], timeout: 560000 }); } catch (e) { console.log('film fallito', String(e.message).slice(0, 200)); }
  let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json', 'utf8')) || []; } catch (e) {}
  let n = 0, fila = 0, chiuso = 0;
  for (const [t, h, c, g] of A) { chiuso = Math.max(chiuso, g | 0); const near = c.filter(p => Math.hypot(p[0] - h[0], p[1] - h[1]) <= 1.2); if (near.length < 2) continue; n++;
    const an = near.map(p => Math.atan2(p[0] - h[0], p[1] - h[1])).sort((a, b) => a - b); let gap = 0; for (let i = 0; i < an.length; i++) gap = Math.max(gap, ((an[(i + 1) % an.length] - an[i]) + Math.PI * 2) % (Math.PI * 2) || Math.PI * 2);
    if (Math.PI * 2 - gap <= 120 * Math.PI / 180) fila++; }
  console.log(`corsa ${i}: fotogrammi coi due gia' attorno all'eroe ${n} · in fila (arco <= 120 gradi) ${fila} · abbraccio anticipato ${chiuso}`);
  return { n, fila, chiuso };
}
const { n, fila, chiuso } = corsa(1);
const motivi = []; const ok = (c, m) => { console.log(`${c ? 'ok ' : 'NO '}  ${m}`); if (!c) motivi.push(m); };
if (!ROSSO) { ok(chiuso >= 2, `giudicato: arrivano e l'abbraccio parte subito nelle due scene (${chiuso})`); ok(fila <= 9, `fotogrammi in fila ${fila} <= 9`); } else ok(fila >= 15, `ROSSO: fotogrammi in fila ${fila} >= 15`);
console.log(`\n${motivi.length ? '❌ TRE-LATI-2685: FALLITO' : '✅ TRE-LATI-2685: PASS'}`);
console.log(`BRACCIO ${ROSSO ? 'rosso' : 'verde'} · MOTIVO ${motivi.join(' · ') || 'tutto come atteso'}`);
process.exit(motivi.length ? 1 : 0);
