/* [giro 2220 · PO-2447] CHI PALLEGGIA HA LE MANI SCIOLTE E I PIEDI PER TERRA (spot e scuola calcio). Orologio finto, ogni terzo fotogramma dell'eroe: piega del
   polso (avambraccio contro radice del medio), verso del palmo (componente verso il corpo, positiva = palmo verso la coscia; il corpo e' la retta delle spalle),
   apertura della tenaglia (punta del pollice contro punta dell'indice, in lunghezze di mano) e distanza fra il piede d'appoggio (il piu' basso) e l'ombra stretta
   sotto le scarpe. Verde: polso al 95% sotto 15 gradi (misurato 3-4 contro 28-33), palmo mediano verso il corpo oltre 0,8, ombra mai a piu' di 12 cm dal piede d'appoggio.
   Rosso __CPM_NO_G2220: polso piegato e nessuna ombra. Uso: npm run palleggio-mani-2220 */
import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const srv = await startServer(), b = await launchBrowser();
const conta = `const S=window.__P1610.s;if(!S)return;const W=window.__W20=window.__W20||{k:0,r:[]};if(W.k++%3)return;S.updateMatrixWorld(true);
 if(!W.B){S.traverse(o=>{if(W.B||!(o.userData&&o.userData.chi240&&o.userData.chi240.ruolo==='eroe'))return;const B={};o.traverse(q=>{if(q.isBone&&!B[q.name])B[q.name]=q;});if(B.hand_l&&B.hand_r)W.B=B;});if(!W.B)return;}
 const B=W.B,v=n=>new THREE.Vector3().setFromMatrixPosition(B[n].matrixWorld),x=v('upperarm_r').sub(v('upperarm_l')).setY(0).normalize(),q=[];
 for(const l of ['l','r']){const s=l==='r'?1:-1,h=v('hand_'+l),m=v('middle_01_'+l),f=h.clone().sub(v('lowerarm_'+l)),d=m.clone().sub(h),n=v('index_01_'+l).sub(v('pinky_01_'+l)).normalize().cross(d.clone().normalize()).normalize().multiplyScalar(s);
  q.push([+(f.angleTo(d)*57.3).toFixed(0),+(n.dot(x)*-s).toFixed(2),+(v('thumb_03_'+l).distanceTo(v('index_03_'+l))/d.length()).toFixed(2)]);}
 const p=['l','r'].map(l=>v('ball_'+l)).sort((a,b)=>a.y-b.y)[0];let om=9;S.traverseVisible(o=>{if(o.name==='ombraPiede2220'&&o.material.opacity>0.3)om=Math.min(om,Math.hypot(o.position.x-p.x,o.position.z-p.z));});W.r.push([q[0],q[1],+om.toFixed(3)]);`;
async function braccio(sc, f) { let W = []; const r = await apri(b, srv.address().port, sc, { conta, flag: f, sec: 8, eti: 'g2220', pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => (window.__W20 || { r: [] }).r); return k(); }; } });
  const Q = (l, p) => [...l].sort((a, b) => a - b)[Math.floor(p * (l.length - 1))]; return { n: W.length, polso: [0, 1].map(i => Q(W.map(w => w[i][0]), .95)), palmo: [0, 1].map(i => Q(W.map(w => w[i][1]), .5)), tenaglia: [0, 1].map(i => Q(W.map(w => w[i][2]), .5)), ombra: Q(W.map(w => w[2]), 1), err: r.pe }; }
let bene = true; for (const sc of ['spot', 'scuola']) { const [V, X] = await Promise.all([braccio(sc, []), braccio(sc, ['__CPM_NO_G2220'])]);
  const mani = o => o.polso.every(p => p < 15) && o.palmo.every(p => p > 0.8), ok = V.n >= 60 && X.n >= 60 && !V.err.length && mani(V) && V.ombra < 0.12 && !mani(X) && X.ombra > 1; bene = bene && ok;
  console.log(sc, 'verde', JSON.stringify(V)); console.log(sc, 'rosso', JSON.stringify(X)); console.log(ok ? '  ✓' : '  ✗'); }
await b.close(); srv.close(); console.log(bene ? '✅ palleggio-mani-2220: verde col verde, rosso col rosso' : '❌ palleggio-mani-2220'); process.exit(bene ? 0 : 1);
