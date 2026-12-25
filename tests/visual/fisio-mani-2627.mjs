/* [giro 2627 · PO-2854] GUARDIANO: il fisioterapista lavora (scena vera di fisioterapia, corpi accesi, orologio finto a 1/30 s).
   1. i palmi scorrono sulla gamba: ogni polso fa fra 2,5 e 6 cm di corsa, mai piu' di 1 cm in un passo (scorre, non scatta);
   2. il polso della mano alta non e' piegato oltre 58 gradi (prima 79) e nessun gomito e' teso oltre 165;
   3. la testa non si avvicina al ginocchio dell'eroe a meno di 28 cm. ROSSO __CPM_NO_G2627: mani ferme e polso a 79. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const conta = `const P=window.__P1610;if(!P.s)return;P.s.updateMatrixWorld(true);const C={};P.s.traverse(o=>{if(!o.isBone)return;let a=o;while(a.parent&&a.parent!==P.s)a=a.parent;const z=C[a.uuid]=C[a.uuid]||{a};z[o.name]=z[o.name]||o;});
 let M=null,E=null;for(const z of Object.values(C)){if(!z.hand_l||!z.calf_l)continue;const c=z.a.userData.chi240;if(z.a.userData.f2607)M=z;else E=z;}if(!M||!E)return;const g=b=>b.getWorldPosition(new THREE.Vector3()),W=window.__W2627=window.__W2627||{l:[],r:[],polso:{l:0,r:0},gom:0,testa:9};
 for(const l of ['l','r']){const u=g(M['upperarm_'+l]),f=g(M['lowerarm_'+l]),h=g(M['hand_'+l]),m=g(M['middle_01_'+l]),a=f.clone().sub(u),c=h.clone().sub(f);W[l].push(h.toArray());W.polso[l]=Math.max(W.polso[l],c.angleTo(m.sub(h))*57.3);W.gom=Math.max(W.gom,180-a.angleTo(c)*57.3);}
 for(const k of ['calf_l','calf_r'])W.testa=Math.min(W.testa,g(M.head).distanceTo(g(E[k])));`;
const corsa = L => { L = L.slice(5); let m = 0, p = 0; for (let i = 0; i < L.length; i++) { m = Math.max(m, Math.hypot(...L[i].map((v, k) => v - L[0][k]))); if (i) p = Math.max(p, Math.hypot(...L[i].map((v, k) => v - L[i - 1][k]))); } let d = m; for (let i = 0; i < L.length; i += 3) for (let j = i; j < L.length; j += 3) d = Math.max(d, Math.hypot(...L[i].map((v, k) => v - L[j][k]))); return [+(d * 100).toFixed(1), +(p * 100).toFixed(2)]; };
const srv = await startServer(), b = await launchBrowser(); let ko = 0; const dice = [];
for (const rosso of [false, true]) { let w = null; const r = await apri(b, srv.address().port, 'fisio', { sec: 7, eti: 'g2627' + (rosso ? 'r' : 'v'), flag: rosso ? ['__CPM_NO_G2627'] : [], conta, pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { w = await p.evaluate(() => window.__W2627 || null).catch(() => null); return k(); }; } });
  if (!w || w.l.length < 90) { ko++; dice.push(`${rosso ? 'ROSSO' : 'VERDE'} non giudicato (${w ? w.l.length : 0} fotogrammi) ${r.pe.join('|')}`); continue; }
  const [cl, pl] = corsa(w.l), [cr, pr] = corsa(w.r), polso = Math.max(w.polso.l, w.polso.r), P = { scorrono: cl >= 2.5 && cr >= 2.5 && cl <= 6 && cr <= 6, liscio: pl <= 1 && pr <= 1, polso: polso <= 58, gomiti: w.gom <= 165, testa: w.testa >= 0.28 }, ok = rosso ? !P.scorrono && !P.polso : Object.values(P).every(Boolean) && !r.pe.length;
  if (!ok) ko++; dice.push(`${rosso ? 'ROSSO' : 'VERDE'} ${ok ? 'ok' : 'KO'}: corsa mani ${cl}/${cr} cm, passo ${pl}/${pr} cm, polso ${polso.toFixed(0)}, gomito ${w.gom.toFixed(0)}, testa-ginocchio ${(w.testa * 100).toFixed(0)} cm ${JSON.stringify(P)} ${r.pe.join('|')}`); }
await b.close(); srv.close(); console.log(dice.join('\n')); console.log(ko ? '✗ fisio-mani-2627' : '✓ fisio-mani-2627'); process.exit(ko ? 1 : 0);
