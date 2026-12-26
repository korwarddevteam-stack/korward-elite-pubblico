/* [giro 2836 · PO-3063] GUARDIANO: il fisioterapista massaggia con la schiena quasi dritta (scena vera, corpi accesi, orologio finto a 1/30 s).
   1. la testa resta ad almeno 33,5 cm dal ginocchio del giocatore (prima 31: la fronte copriva mano e ginocchio);
   2. nessun polso oltre 53 gradi, nessun gomito teso oltre 165; 3. le mani toccano ancora la fascia (polso entro 2 cm dal punto deciso).
   ROSSO __CPM_NO_G2836: la schiena piegata di prima. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const conta = `const P=window.__P1610;if(!P.s)return;P.s.updateMatrixWorld(true);const C={};P.s.traverse(o=>{if(!o.isBone)return;let a=o;while(a.parent&&a.parent!==P.s)a=a.parent;const z=C[a.uuid]=C[a.uuid]||{a};z[o.name]=z[o.name]||o;});
 let M=null,E=null;for(const z of Object.values(C)){if(!z.hand_l||!z.calf_l)continue;const c=z.a.userData.chi240;if(z.a.userData.f2607)M=z;else E=z;}if(!M||!E)return;const g=b=>b.getWorldPosition(new THREE.Vector3()),W=window.__W2627=window.__W2627||{l:[],r:[],polso:{l:0,r:0},gom:0,testa:9};
 for(const l of ['l','r']){const u=g(M['upperarm_'+l]),f=g(M['lowerarm_'+l]),h=g(M['hand_'+l]),m=g(M['middle_01_'+l]),a=f.clone().sub(u),c=h.clone().sub(f);W[l].push(h.toArray());W.polso[l]=Math.max(W.polso[l],c.angleTo(m.sub(h))*57.3);W.gom=Math.max(W.gom,180-a.angleTo(c)*57.3);}
 for(const k of ['calf_l','calf_r'])W.testa=Math.min(W.testa,g(M.head).distanceTo(g(E[k])));`;
const srv = await startServer(), b = await launchBrowser(); let ko = 0; const dice = [];
for (const rosso of [false, true]) { let w = null, m = null; const r = await apri(b, srv.address().port, 'fisio', { sec: 5, eti: 'g2836' + (rosso ? 'r' : 'v'), flag: rosso ? ['__CPM_NO_G2836'] : [], conta, pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { [w, m] = await p.evaluate(() => [window.__W2627 || null, (window.__CPM_INF1018 && window.__CPM_INF1018.fis2607 || {}).mani || null]).catch(() => [null, null]); return k(); }; } });
  if (!w || !m || w.l.length < 90) { ko++; dice.push(`${rosso ? 'ROSSO' : 'VERDE'} non giudicato (${w ? w.l.length : 0} fotogrammi) ${r.pe.join('|')}`); continue; }
  const polso = Math.max(w.polso.l, w.polso.r), P = { testa: w.testa >= 0.335, polso: polso <= 53, gomiti: w.gom <= 165, mani: Math.max(m.l, m.r) <= 0.02 }, ok = rosso ? !P.testa : Object.values(P).every(Boolean) && !r.pe.length;
  if (!ok) ko++; dice.push(`${rosso ? 'ROSSO' : 'VERDE'} ${ok ? 'ok' : 'KO'}: testa-ginocchio ${(w.testa * 100).toFixed(1)} cm, polso ${polso.toFixed(0)}, gomito ${w.gom.toFixed(0)}, scarto mani ${(m.l * 100).toFixed(1)}/${(m.r * 100).toFixed(1)} cm ${JSON.stringify(P)} ${r.pe.join('|')}`); }
await b.close(); srv.close(); console.log(dice.join('\n')); console.log(ko ? '✗ fisio-schiena-2836' : '✓ fisio-schiena-2836'); process.exit(ko ? 1 : 0);
