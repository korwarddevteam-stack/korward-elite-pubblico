#!/usr/bin/env node
/* [giro 3147 · PO-3374] LE MANI NON SCATTANO NELLE SCENE 3D FUORI PARTITA.
   COME MISURA: la scena vera col suo orologio a passi di 1/30 s; per ogni persona con un nome la strada di ogni mano fra due fotogrammi. SCATTO = un passo oltre 0,5 cm e oltre tre volte (piu' 2 mm) il
   passo prima e quello dopo: un salto isolato, non un gesto veloce. La festa resta fuori: li' l'eroe rabbrividisce di proposito a 9 Hz dopo il secchio d'acqua (`brivido`) e la mano fa davvero passi secchi.
   Se nello stesso fotogramma il BACINO si sposta di oltre 30 cm non e' la mano che salta: alla firma i due passano dalla scrivania alla foto in piedi, sotto il nero (giro 3176: secondo
   il carico quel punto cadeva dentro o fuori dai 7 secondi e il controllo ballava).
   I primi 12 fotogrammi (la scena si monta) non contano. VERDE: zero scatti nelle sette scene. ROSSO (__CPM_NO_G3147): almeno uno in
   fisio, beneficenza, spogliatoio, discorso del presidente. Meno di 150 fotogrammi o nessun corpo = non giudicato = rosso. Uso: node mano-scatti-3147.mjs [scene] (~1 minuto) */
import './fluida-2588.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const conta = `const P=window.__P1610;if(!P.s)return;P.s.updateMatrixWorld(true);const W=window.__W3147=window.__W3147||{n:0,b:{}},v=new THREE.Vector3(),C={};W.n++;
P.s.traverse(o=>{if(!o.isBone||!/^hand_[lr]$/.test(o.name))return;let a=o;while(a&&!(a.userData&&a.userData.chi240))a=a.parent;if(!a)return;const k=(a.userData.chi240.nome||'?')+'#'+a.id+' '+o.name;if(C[k])return;C[k]=1;let B=o;while(B&&B.name!=='pelvis')B=B.parent;const e=(B||a).matrixWorld.elements;o.getWorldPosition(v);(W.b[k]=W.b[k]||[]).push([W.n,v.x,v.y,v.z,e[12],e[13],e[14]]);});`;
export const scatti = X => { const p = X.map((q, i) => i && q[0] === X[i - 1][0] + 1 ? Math.hypot(q[1] - X[i - 1][1], q[2] - X[i - 1][2], q[3] - X[i - 1][3]) * 100 : null), L = []; for (let i = 12; i < p.length - 1; i++) { if (Math.hypot(X[i][4] - X[i - 1][4], X[i][5] - X[i - 1][5], X[i][6] - X[i - 1][6]) > 0.3) continue; if (p[i] == null || p[i - 1] == null || p[i + 1] == null) continue; const m = Math.max(p[i - 1], p[i + 1]); if (p[i] > 0.5 && p[i] > 3 * m + 0.2) L.push([X[i][0], p[i]]); } return L; };
const V = (process.argv[2] || 'fisio,beneficenza,spogliatoio,conf2588,firma,pres2588,zonamista').split(','), R = process.argv[2] ? [] : ['fisio', 'beneficenza', 'spogliatoio', 'conf2588'];
const srv = await startServer(), b = await launchBrowser(), guai = [], coda = [...R.map(s => [s, true]), ...V.map(s => [s, false])];
await Promise.all([0, 1, 2].map(async () => { while (coda.length) { const [sc, rosso] = coda.shift(), n = `${rosso ? 'rosso' : 'verde'} ${sc}`; let w = null, pe = [];
  try { const r = await apri(b, srv.address().port, sc, { sec: sc === 'firma' ? 8 : 7, dsf: 1, eti: rosso ? '-r3147' : '-v3147', flag: rosso ? ['__CPM_NO_G3147'] : [], conta, pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { w = await p.evaluate(() => window.__W3147 || null).catch(() => null); return k(); }; } }); pe = r.pe; } catch (e) { pe = [String(e).slice(0, 120)]; }
  const N = w ? Object.keys(w.b).length : 0; if (!w || w.n < 150 || !N || pe.length) { guai.push(`${n}: non giudicato (${w ? w.n : 0} fotogrammi, ${N} mani) ${pe[0] || ''}`); continue; }
  const S = Object.entries(w.b).flatMap(([k, X]) => scatti(X).map(([f, c]) => `${k} f${f} ${c.toFixed(1)} cm`)); console.log(`${n}: ${N} mani, ${w.n} fotogrammi, ${S.length} scatti ${S.slice(0, 3).join(' · ')}`);
  if (rosso ? !S.length : S.length) guai.push(`${n}: ${S.length} scatti ${S.slice(0, 3).join(' · ')}`); } }));
await b.close(); srv.close();
console.log(guai.length ? '❌ mano-scatti-3147\n  · ' + guai.join('\n  · ') : '✅ mano-scatti-3147: nessuna mano salta (rosso confermato)'); process.exit(guai.length ? 1 : 0);
