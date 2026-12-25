/* [giro 2218 · PO-2445] NELLA FESTA CHI FA IL SELFIE STA IN PIEDI DIRITTO E TIENE IL TELEFONO IN MANO. Orologio finto, scena «selfie» forzata: per fotogramma, col
   braccio alzato, l'inclinazione all'indietro del busto (bacino-collo) e della testa (collo-testa, gradi: positivo = indietro) rispetto a dove guarda il corpo,
   la distanza del centro del telefono dalla nocca del medio della mano che lo porta (cm), quanto l'altra mano sta di lato oltre l'anca (cm) e se il telefono e' davanti
   al viso (cm avanti). Misurato: verde busto 0, altra mano 22 cm, telefono 3,8 cm dalla nocca e 40 cm avanti; rosso 9, 61, 14 e 8. Verde: busto e testa mai oltre 12 gradi, telefono entro 6 cm dalla nocca, altra mano entro 30 cm, telefono almeno 30 cm avanti.
   Rosso __CPM_NO_G2218. Uso: npm run selfie-2218 */
import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const srv = await startServer(), b = await launchBrowser();
const conta = `const S=window.__P1610.s;if(!S)return;const W=window.__W18=window.__W18||[];S.updateMatrixWorld(true);let e=null,tel=null;S.traverse(o=>{if(o.userData&&o.userData.chi240&&o.userData.chi240.ruolo==='eroe')e=o;const g=o.isMesh&&o.geometry&&o.geometry.parameters;if(g&&g.width===0.085&&g.height===0.17)tel=o;});if(!e||!tel)return;
 const B={};e.traverse(k=>{if(k.isBone&&!B[k.name])B[k.name]=k;});const v=n=>B[n].getWorldPosition(new THREE.Vector3()),q=e.getWorldQuaternion(new THREE.Quaternion()).normalize(),av=new THREE.Vector3(0,0,1).applyQuaternion(q),la=new THREE.Vector3(1,0,0).applyQuaternion(q);
 const hl=v('hand_l'),hr=v('hand_r'),su=hl.y>hr.y?'l':'r',al=su==='l'?'r':'l',p=v('pelvis'),n=v('neck_01'),h=v('head'),g=(a,c)=>{const d=c.clone().sub(a);return -Math.atan2(d.dot(av),d.y)*57.3;},t=tel.getWorldPosition(new THREE.Vector3());
 W.push([Math.max(hl.y,hr.y)-n.y,g(p,n),g(n,h),t.distanceTo(v('middle_01_'+su))*100,(al==='l'?1:-1)*v('hand_'+al).sub(v('thigh_'+al)).dot(la)*100,t.clone().sub(h).dot(av)*100].map(x=>+x.toFixed(2)));`;
async function braccio(f) { let W = []; const r = await apri(b, srv.address().port, 'festa', { conta, flag: f, sec: 9, eti: 'g2218', pagina: async p => { await p.addInitScript(() => { window.__CPM_SCENA_festa = 'selfie'; }); const c = p.context(), k = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => window.__W18 || []); return k(); }; } });
  const s = W.filter(x => x[0] > 0), M = i => +Math.max(-99, ...s.map(x => x[i])).toFixed(1); return { n: W.length, su: s.length, busto: M(1), testa: M(2), telefono: M(3), altra: M(4), avanti: Math.min(999, ...s.map(x => x[5])), err: r.pe }; }
const [V, X] = await Promise.all([braccio([]), braccio(['__CPM_NO_G2218'])]); await b.close(); srv.close();
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(X));
const ok = o => o.busto <= 12 && o.testa <= 12 && o.telefono <= 6 && o.altra <= 30 && o.avanti >= 30, bene = V.su >= 40 && X.su >= 40 && !V.err.length && ok(V) && !ok(X);
console.log(bene ? '✅ selfie-2218: verde col verde, rosso col rosso' : '❌ selfie-2218'); process.exit(bene ? 0 : 1);
