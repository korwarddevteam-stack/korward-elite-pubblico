/* [giro 2219 · PO-2446] NEL GAVETTONE LE MANI STANNO SUL SECCHIO. Orologio finto: finche' il secchio e' in mano (dal primo disegno a 4,4 s di scena), per ogni
   fotogramma e per ogni mano, nel riferimento del secchio: di quanto la falange piu' interna sta dentro la parete (cm, negativo = dentro) e quanto la radice del
   medio sta fuori dalla parete (cm). Verde: nessuna falange oltre 1 cm dentro, palmo mai oltre 6 cm dalla parete. Rosso __CPM_NO_G2219.
   Uso: npm run mani-secchio-2219 */
import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const srv = await startServer(), b = await launchBrowser();
const conta = `const S=window.__P1610.s,G=window.__CPM_G854;if(!S||!G||!(G.tScena>=0.3&&G.tScena<=4.4))return;const W=window.__W19=window.__W19||[];S.updateMatrixWorld(true);let sg=null;S.traverseVisible(o=>{const g=o.isMesh&&o.geometry&&o.geometry.parameters;if(!sg&&g&&g.radiusTop===0.17&&g.radiusBottom===0.13)sg=o.parent;});if(!sg)return;
 const v=o=>sg.worldToLocal(o.getWorldPosition(new THREE.Vector3())),k=sg.scale.x*100,fuori=p=>(Math.hypot(p.x,p.z)-(0.13+0.04*(p.y+0.14)/0.28))*0.99*k;let me=null,md=9;
 S.traverseVisible(o=>{if(!(o.userData&&o.userData.chi240))return;const B={};o.traverse(q=>{if(q.isBone&&!B[q.name])B[q.name]=q;});if(!B.hand_l||!B.hand_r)return;const d=v(B.hand_l).length()+v(B.hand_r).length();if(d<md){md=d;me=B;}});if(!me)return;
 let den=99,pal=0;for(const l of ['l','r']){pal=Math.max(pal,Math.abs(fuori(v(me['middle_01_'+l]))));for(const d of ['index','middle','ring','pinky'])for(const i of [1,2,3]){const q=me[d+'_0'+i+'_'+l];if(!q)continue;const p=v(q);if(Math.abs(p.y)<=0.14)den=Math.min(den,fuori(p));}}
 W.push([G.tScena,+den.toFixed(1),+pal.toFixed(1)]);`;
async function braccio(f) { let W = []; const r = await apri(b, srv.address().port, 'festa', { conta, flag: f, sec: 10, eti: 'g2219', pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => window.__W19 || []); return k(); }; } });
  if (process.env.DETT) console.log(W.filter((x, i) => i % 5 === 0).map(x => x.join(',')).join('  ')); return { n: W.length, dentro: Math.min(...W.map(x => x[1])), palmo: Math.max(...W.map(x => x[2])), err: r.pe }; }
const [V, X] = await Promise.all([braccio([]), braccio(['__CPM_NO_G2219'])]); await b.close(); srv.close();
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(X));
const ok = o => o.dentro >= -1 && o.palmo <= 6, bene = V.n >= 60 && X.n >= 60 && !V.err.length && ok(V) && !ok(X);
console.log(bene ? '✅ mani-secchio-2219: verde col verde, rosso col rosso' : '❌ mani-secchio-2219'); process.exit(bene ? 0 : 1);
