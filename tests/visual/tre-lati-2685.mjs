/* [giro 2685 · PO-2912] Dopo l'assist i tre compagni non aspettano in fila indiana dallo stesso lato.
   Prima (seme 304, HL4, assist, 384x758, segnalato dal thread degli highlights): nei gol normali i posti dei tre compagni erano a 95, 118 e 120
   gradi dalla camera DALLO STESSO LATO: per circa 0,5 s fermi in fila a 0,6 u l'uno dall'altro, braccia dentro le schiene, finche' il giro
   2676 non li apriva. Ora appena tutti sono arrivati l'assolo si chiude e parte l'abbraccio del 2676 (destra, dietro, sinistra).
   Misura: posizioni (radice visibile) di eroe e compagni con posto assegnato in hl_result; fotogrammi con tutti e tre entro 1,2 u e posto
   ancora assegnato (prima che li prenda il 2676); quota in cui i tre stanno in un arco <= 120 gradi attorno all'eroe.
   VERDE: l'abbraccio parte appena arrivati (testimone __CPM_G2685) e al massimo 3 fotogrammi in fila.  ROSSO window.__CPM_NO_G2685: in fila >= 50%
   di almeno 5 fotogrammi. Fino a 3 corse (la scena cambia fra una corsa e l'altra); nessuna giudicata = rosso.
   Uso: node tre-lati-2685.mjs  ·  CPM_ROSSO=1 */
import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const QUI = path.dirname(fileURLToPath(import.meta.url)); const ROSSO = !!process.env.CPM_ROSSO;
const SONDA = `(function(){window.__G2685=[];function step(){requestAnimationFrame(step);try{if((window.__CPM_PHASE&&window.__CPM_PHASE())!=='hl_result')return;const AV=window.__CPM_AV1029&&window.__CPM_AV1029();if(!AV)return;const v=new window.THREE.Vector3();let h=null;const c=[];AV.forEach(a=>{if(!a||!a.proc)return;const p=a.proc;if(!(p._isHero||p._slot2112!=null))return;(a.visualRoot||a.root).getWorldPosition(v);if(p._isHero)h=[v.x,v.z];else c.push([v.x,v.z]);});if(h&&window.__G2685.length<4000)window.__G2685.push([+(+window.__CPM_SCENET||0).toFixed(3),h,c,window.__CPM_G2685|0]);}catch(e){}}requestAnimationFrame(step);})();`;
function corsa(i) {
  const out = `/tmp/tre-lati-2685-${ROSSO ? 'r' : 'v'}${i}`; fs.rmSync(out, { recursive: true, force: true });
  const env = { ...process.env, CPM_OUT: out, CPM_SEME: '304', CPM_NOME: '304', CPM_HL: '4', CPM_ESITO: 'fail', CPM_POLITICA: 'dribble', CPM_RUOLO: 'Ala', CPM_TOD: 'day', CPM_W: '384', CPM_H: '758', CPM_OGNI: '999', CPM_INIT: SONDA, CPM_ARRAY: '__G2685', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_WFX458=rain' + (ROSSO ? ',__CPM_NO_G2685' : '') };
  try { execFileSync('node', [path.join(QUI, 'film-1700.mjs')], { env, stdio: ['ignore', 'pipe', 'pipe'], timeout: 560000 }); } catch (e) { console.log('film fallito', String(e.message).slice(0, 200)); }
  let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json', 'utf8')) || []; } catch (e) {}
  let n = 0, fila = 0, chiuso = 0;
  for (const [t, h, c, g] of A) { chiuso = Math.max(chiuso, g | 0); const near = c.filter(p => Math.hypot(p[0] - h[0], p[1] - h[1]) <= 1.2); if (near.length < 3) continue; n++;
    const an = near.map(p => Math.atan2(p[0] - h[0], p[1] - h[1])).sort((a, b) => a - b); let gap = 0; for (let i = 0; i < an.length; i++) gap = Math.max(gap, ((an[(i + 1) % an.length] - an[i]) + Math.PI * 2) % (Math.PI * 2) || Math.PI * 2);
    if (Math.PI * 2 - gap <= 120 * Math.PI / 180) fila++; }
  console.log(`corsa ${i}: fotogrammi coi tre fermi attorno all'eroe ${n} · in fila (arco <= 120 gradi) ${fila} · abbraccio anticipato ${chiuso}`);
  return { n, fila, chiuso };
}
/* La scena non e' identica fra due corse (i compagni partono da punti diversi): si rifa' fino a 3 volte finche' e' giudicata.
   Giudicata, VERDE: i tre arrivano e l'abbraccio parte subito (testimone __CPM_G2685 >= 1). ROSSO: i tre fermi insieme per >= 5 fotogrammi. */
let R = null; for (let i = 1; i <= 3; i++) { R = corsa(i); if (ROSSO ? R.n >= 5 : R.chiuso >= 1) break; }
const { n, fila, chiuso } = R;
const q = n ? fila / n : 0;
const motivi = []; const ok = (c, m) => { console.log(`${c ? 'ok ' : 'NO '}  ${m}`); if (!c) motivi.push(m); };
if (!ROSSO) { ok(chiuso >= 1, `giudicato: i tre arrivano e l'abbraccio parte subito (${chiuso})`); ok(fila <= 3, `fotogrammi in fila ${fila} <= 3`); } else { ok(n >= 5, `giudicato (${n} fotogrammi >= 5)`); ok(q >= 0.5, `ROSSO: in fila ${(q * 100).toFixed(1)}% >= 50%`); }
console.log(`\n${motivi.length ? '❌ TRE-LATI-2685: FALLITO' : '✅ TRE-LATI-2685: PASS'}`);
console.log(`BRACCIO ${ROSSO ? 'rosso' : 'verde'} · MOTIVO ${motivi.join(' · ') || 'tutto come atteso'}`);
process.exit(motivi.length ? 1 : 0);
