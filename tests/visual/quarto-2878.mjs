/* [giro 2878 · PO-3105] Nel coro da quattro anche il quarto compagno entra nell'abbraccio di gruppo.
   Prima (seme 402, HL1 gol, peso 2, notte, 384x758; visto anche col seme 406): il gruppo del giro 2676 prendeva i tre compagni piu' vicini.
   Il quarto, arrivato in ritardo, restava fermo a 2,7-4,2 u a guardare gli altri abbracciarsi (con la frenata del giro 2616 che lo
   allontanava). Ora entra nel gruppo, dietro l'eroe dal lato da cui arriva; se arriva dal lato della camera gira largo di fianco.
   Misura: per ogni fotogramma di hl_result col gruppo formato, distanza (punto del gioco) del compagno di coro piu' lontano dall'eroe e
   se e' nel gruppo (__CPM_GRP2676, solo collaudo).
   VERDE: gruppo di 4, quarto alla fine <= 1,5 u.  ROSSO window.__CPM_NO_G2878: quarto fuori dal gruppo e alla fine >= 2,2 u.
   «Non giudicato» (gruppo mai formato, meno di 4 compagni) = rosso. Uso: node quarto-2878.mjs  ·  CPM_ROSSO=1 */
import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const QUI = path.dirname(fileURLToPath(import.meta.url)); const ROSSO = !!process.env.CPM_ROSSO;
const SONDA = `(function(){window.__G2878=[];function step(){requestAnimationFrame(step);try{if((window.__CPM_PHASE&&window.__CPM_PHASE())!=='hl_result')return;const AV0=window.__CPM_AV1029&&window.__CPM_AV1029();if(AV0)AV0.forEach(a=>{const p=a&&a.proc;if(p&&!p._isHero&&p._slot2112!=null)p._g2878c=1;});const G=window.__CPM_GRP2676&&window.__CPM_GRP2676();if(!G||!G.length)return;const AV=window.__CPM_AV1029&&window.__CPM_AV1029();if(!AV)return;const h=AV[0]&&AV[0].proc;if(!h||!h._isHero)return;const C=[];AV.forEach(a=>{const p=a&&a.proc;if(!p||p===h)return;if(G.indexOf(p)>=0||p._g2878c)C.push(p);});const row=[+(+window.__CPM_SCENET||0).toFixed(2),G.length];let far=null,fd=-1;C.forEach(p=>{if(!(G.indexOf(p)>=0||p._g2878c))return;const d=Math.hypot(p.position.x-h.position.x,p.position.z-h.position.z);if(d>fd){fd=d;far=p;}});if(!far)return;row.push(+fd.toFixed(2),G.indexOf(far)>=0?1:0);if(window.__G2878.length<2000)window.__G2878.push(row);}catch(e){}}requestAnimationFrame(step);})();`;
const out = `/tmp/quarto-2878-${ROSSO ? 'r' : 'v'}`; fs.rmSync(out, { recursive: true, force: true });
const env = { ...process.env, CPM_OUT: out, CPM_SEME: '402', CPM_NOME: '402', CPM_HL: '1', CPM_ESITO: 'success', CPM_RUOLO: 'Centrocampista', CPM_TOD: 'night', CPM_HEAT: '2', CPM_CEL: 'applause', CPM_POLITICA: 'shot', CPM_W: '384', CPM_H: '758', CPM_OGNI: '999', CPM_INIT: SONDA, CPM_ARRAY: '__G2878', CPM_FLAGS: ROSSO ? '__CPM_NO_G2878' : '' };
try { execFileSync('node', [path.join(QUI, 'film-1700.mjs')], { env, stdio: ['ignore', 'pipe', 'pipe'], timeout: 560000 }); } catch (e) { console.log('film fallito', String(e.message).slice(0, 200)); }
let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json', 'utf8')) || []; } catch (e) {}
const ult = A[A.length - 1] || null; const gmax = A.reduce((m, r) => Math.max(m, r[1]), 0); const dfin = ult ? ult[2] : 99, dentro = ult ? ult[3] : 0;
console.log(`fotogrammi col gruppo ${A.length} · compagni nel gruppo ${gmax} · quarto alla fine a ${dfin} u ${dentro ? 'nel gruppo' : 'fuori dal gruppo'}`);
const motivi = []; const ok = (c, m) => { console.log(`${c ? 'ok ' : 'NO '}  ${m}`); if (!c) motivi.push(m); };
ok(A.length >= 5, `giudicato (${A.length} fotogrammi col gruppo >= 5)`);
if (!ROSSO) { ok(gmax >= 4, `gruppo di ${gmax} >= 4`); ok(dentro === 1 && dfin <= 1.5, `quarto nel gruppo a ${dfin} u <= 1,5`); }
else { ok(dentro === 0, `ROSSO: quarto fuori dal gruppo`); ok(dfin >= 2.2, `ROSSO: quarto a ${dfin} u >= 2,2`); }
console.log(`\n${motivi.length ? '❌ QUARTO-2878: FALLITO' : '✅ QUARTO-2878: PASS'}`);
console.log(`BRACCIO ${ROSSO ? 'rosso' : 'verde'} · MOTIVO ${motivi.join(' · ') || 'tutto come atteso'}`);
process.exit(motivi.length ? 1 : 0);
