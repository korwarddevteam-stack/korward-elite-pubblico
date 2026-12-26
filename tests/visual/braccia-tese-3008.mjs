/* [giro 3008 · PO-3235] Nell'abbraccio di gruppo nessuno tende il braccio dritto verso un compagno ancora lontano.
   Prima (seme 421, HL1 cross riuscito, Ala, giorno, 384x758; visto a 768x1516): l'IK di _cingi2676 portava la mano sul compagno
   qualunque fosse la distanza, e col compagno a 0,8-1 u le braccia dell'eroe e del compagno si stendevano orizzontali una verso
   l'altra («a croce»), gomito a 7-19 gradi. Ora la mano si ferma all'88% della lunghezza del braccio e oltre il 105% il braccio resta
   alla clip. Misura: per ogni fotogramma di hl_result, per ogni corpo sotto IK dell'abbraccio (_ik2676), piega del gomito in gradi
   (0 = braccio dritto), ossa della SkinnedMesh visibile; esclusi i bracci alzati in verticale (pugno al cielo).
   VERDE: piega minima >= 30 gradi.  ROSSO window.__CPM_NO_G3008: piega minima <= 20 gradi.
   «Non giudicato» (meno di 8 fotogrammi con corpi sotto IK) = rosso. Uso: node braccia-tese-3008.mjs  ·  CPM_ROSSO=1 */
import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const QUI = path.dirname(fileURLToPath(import.meta.url)); const ROSSO = !!process.env.CPM_ROSSO;
const SONDA = `(function(){window.__EL=[];const C=new Map();function arms(a){let R=C.get(a);if(R&&R.v&&R.v.visible)return R;R=null;(a.visualRoot||a.root).traverse(o=>{if(R||!o.isSkinnedMesh||!o.visible||!o.skeleton)return;const B={v:o};for(const b of o.skeleton.bones)B[b.name]=b;if(B.upperarm_l&&B.lowerarm_l&&B.hand_l)R=B;});C.set(a,R);return R;}function step(){requestAnimationFrame(step);try{if((window.__CPM_PHASE&&window.__CPM_PHASE())!=='hl_result')return;const AV=window.__CPM_AV1029&&window.__CPM_AV1029();if(!AV)return;const T=window.THREE;const u=new T.Vector3(),f=new T.Vector3(),h=new T.Vector3();const row=[+(+window.__CPM_SCENET||0).toFixed(2)];AV.forEach((a,i)=>{if(!a||!a.proc)return;const ik=(a.proc._ik2676||0)+(a._ik2676||0);if(!(ik>0))return;const B=arms(a);if(!B)return;for(const s of ['l','r']){B['upperarm_'+s].getWorldPosition(u);B['lowerarm_'+s].getWorldPosition(f);B['hand_'+s].getWorldPosition(h);const v1=f.clone().sub(u),v2=h.clone().sub(f);const bend=Math.acos(Math.max(-1,Math.min(1,v1.dot(v2)/v1.length()/v2.length())))*180/Math.PI;const reach=h.clone().sub(u);row.push([i,s,+bend.toFixed(0),+(Math.abs(reach.y)/reach.length()).toFixed(2),+(reach.length()/(v1.length()+v2.length())).toFixed(2)]);}});if(row.length>1&&window.__EL.length<3000)window.__EL.push(row);}catch(e){window.__ELE=String(e);}}requestAnimationFrame(step);})();`;
const out = `/tmp/braccia-tese-3008-${ROSSO ? 'r' : 'v'}`; fs.rmSync(out, { recursive: true, force: true });
const env = { ...process.env, CPM_OUT: out, CPM_SEME: '421', CPM_NOME: '421', CPM_HL: '1', CPM_ESITO: 'success', CPM_RUOLO: 'Ala', CPM_TOD: 'day', CPM_POLITICA: 'cross', CPM_W: '384', CPM_H: '758', CPM_OGNI: '999', CPM_INIT: SONDA, CPM_ARRAY: '__EL', CPM_FLAGS: ROSSO ? '__CPM_NO_G3008' : '' };
try { execFileSync('node', [path.join(QUI, 'film-1700.mjs')], { env, stdio: ['ignore', 'pipe', 'pipe'], timeout: 560000 }); } catch (e) { console.log('film fallito', String(e.message).slice(0, 200)); }
let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json', 'utf8')) || []; } catch (e) {}
const righe = A.filter(r => Array.isArray(r) && r.length > 1); const pieghe = righe.flatMap(r => r.slice(1).filter(x => x[3] < 0.8).map(x => x[2]));/* un braccio alzato in verticale (pugno al cielo, x[3] >= 0,8) e' esultanza, non una mano che cerca un compagno */
const min = pieghe.length ? Math.min(...pieghe) : 999; const sotto30 = pieghe.filter(p => p < 30).length;
console.log(`fotogrammi con abbraccio ${righe.length} · braccia misurate ${pieghe.length} · piega minima ${min} gradi · sotto 30 gradi ${sotto30}`);
const motivi = []; const ok = (c, m) => { console.log(`${c ? 'ok ' : 'NO '}  ${m}`); if (!c) motivi.push(m); };
ok(righe.length >= 8, `giudicato (${righe.length} fotogrammi >= 8)`);
if (!ROSSO) ok(min >= 30, `piega minima ${min} >= 30 gradi`); else ok(min <= 20, `ROSSO: piega minima ${min} <= 20 gradi`);
console.log(`\n${motivi.length ? '❌ BRACCIA-TESE-3008: FALLITO' : '✅ BRACCIA-TESE-3008: PASS'}`);
console.log(`BRACCIO ${ROSSO ? 'rosso' : 'verde'} · MOTIVO ${motivi.join(' · ') || 'tutto come atteso'}`);
process.exit(motivi.length ? 1 : 0);
