/* [giro 2157 · PO-2384] NEL GAVETTONE IL SECCHIO NON PASSA NEL BRACCIO DEL FESTEGGIATO. Orologio finto: per fotogramma la distanza minima fra le braccia
   (spalla-gomito-polso-nocca, a segmenti) del festeggiato e quelle di chi porta il secchio, piu' la distanza della mano del festeggiato dal centro del secchio
   (= punto medio fra le mani di chi lo porta), da quando il secchio sale a quando l'acqua cade. Verde: braccia mai sotto 14 cm e mano mai sotto 40 cm
   dal secchio alzato. Rosso __CPM_NO_G2157. Uso: npm run secchio-pugno-2157 */
import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const srv = await startServer(), b = await launchBrowser();
const conta = `const S=window.__P1610.s;if(!S)return;const W=window.__W57=window.__W57||[];S.updateMatrixWorld(true);const C=[];S.traverseVisible(o=>{if(!(o.userData&&o.userData.chi240))return;const B={};o.traverse(k=>{if(k.isBone&&!B[k.name])B[k.name]=k;});if(B.hand_l)C.push([o,B]);});
 const e=C.find(c=>c[0].userData.chi240.ruolo==='eroe');if(!e)return;const v=(B,n)=>B[n].getWorldPosition(new THREE.Vector3()),q=v(e[1],'pelvis');
 const u=C.filter(c=>c!==e).map(c=>[v(c[1],'pelvis').distanceTo(q),c]).sort((a,b)=>a[0]-b[0])[0];if(!u)return;const seg=B=>{const L=[];for(const l of ['l','r']){const P=['upperarm_','lowerarm_','hand_','middle_01_'].map(n=>v(B,n+l));for(let i=0;i<3;i++)for(let k=0;k<=8;k++)L.push(P[i].clone().lerp(P[i+1],k/8));}return L;};
 const A=seg(e[1]),D=seg(u[1][1]);let m=9;for(const a of A)for(const d of D)m=Math.min(m,a.distanceTo(d));const hl=v(u[1][1],'hand_l'),hr=v(u[1][1],'hand_r'),c=hl.clone().lerp(hr,.5),t=v(u[1][1],'neck_01').y;
 W.push([+m.toFixed(3),+Math.min(v(e[1],'middle_01_l').distanceTo(c),v(e[1],'middle_01_r').distanceTo(c)).toFixed(3),+(c.y-t).toFixed(3),+hl.distanceTo(hr).toFixed(2)]);`;
async function braccio(f) { let W = []; const r = await apri(b, srv.address().port, 'festa', { conta, flag: f, sec: 9.6, eti: 'g2157', pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => window.__W57 || []); return k(); }; } });
  const su = W.filter(x => x[2] > -0.27); return { n: W.length, su: su.length, braccia: Math.min(9, ...su.map(x => x[0])), secchio: Math.min(9, ...su.map(x => x[1])), err: r.pe, W }; }
const [V, X] = await Promise.all([braccio([]), braccio(['__CPM_NO_G2157'])]); await b.close(); srv.close();
if (process.env.DETT) for (const o of [V, X]) console.log(o.W.filter((x, i) => i % 5 === 0 && x[2] > -0.6).map(x => x.join(",")).join("  "));
console.log('verde', JSON.stringify({ ...V, W: 0 })); console.log('rosso', JSON.stringify({ ...X, W: 0 }));
const ok = o => o.braccia >= 0.14 && o.secchio >= 0.4, bene = V.su >= 30 && X.su >= 30 && !V.err.length && ok(V) && !ok(X);
console.log(bene ? '✅ secchio-pugno-2157: verde col verde, rosso col rosso' : '❌ secchio-pugno-2157'); process.exit(bene ? 0 : 1);
