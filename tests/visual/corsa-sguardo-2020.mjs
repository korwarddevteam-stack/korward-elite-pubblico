#!/usr/bin/env node
/* [giro 2020 · PO-2247] CHI CORRE GUARDA DAVANTI A SE' (ritiro). La scena si monta a orologio finto (1/30 s): sei volte al secondo si legge lo sguardo
   di ogni corpo (gradi sotto l'orizzonte, sguardo564) e la sua velocita', e si contano i piedi di chi corre dentro palloni e conetti fermi.
   Verde: chi corre guarda in media fra 0 e 14 gradi sotto (misura 7; coni 7), nessun oggetto calpestato, almeno 7 corpi giudicati per scena.
   Rosso __CPM_NO_G2020: 28-30 gradi sotto e palloni calpestati. */
import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const srv = await startServer(), b = await launchBrowser();
const conta = `const P=window.__P1610,S=P.s;if(!S)return;const W=window.__W20=window.__W20||{n:0,g:{},urti:{}};if(W.n++%5)return;S.updateMatrixWorld(true);
 const seen=new Set(),v=new THREE.Vector3();const palle=[];S.traverseVisible(o=>{if(o.isMesh&&!o.isSkinnedMesh&&o.geometry&&(o.geometry.type==='SphereGeometry'&&o.geometry.parameters.radius<0.14||o.geometry.type==='ConeGeometry'&&Math.abs(o.geometry.parameters.radius-0.14)<0.001)){o.getWorldPosition(v);palle.push([v.x,v.y,v.z]);}});W.palle=palle.length;
 S.traverseVisible(o=>{if(!o.isBone||o.name!=='pelvis')return;let r=o;while(r.parent&&r.parent!==S)r=r.parent;if(seen.has(r))return;seen.add(r);const i=[...S.children].indexOf(r);const p=r.position.clone();const L=W.g[i]=W.g[i]||{s:[],v:[],p:null};
  const s=sguardo564(r,r);const vel=L.p?p.distanceTo(L.p)/(5/30):0;L.p=p;if(s!=null){L.s.push(+s.toFixed(1));L.v.push(+vel.toFixed(2));}
  if(vel>1.5)r.traverse(q=>{if(q.isBone&&/^(ball|foot)_/.test(q.name)){q.getWorldPosition(v);for(const c of palle){if(Math.hypot(v.x-c[0],v.z-c[2])<0.2)W.urti[c.map(x=>x.toFixed(1))]=(W.urti[c.map(x=>x.toFixed(1))]||0)+1;}}});});`;
async function braccio(modo, rosso) { let W; const r = await apri(b, srv.address().port, 'ritiro', { conta, props: { modo }, flag: rosso ? ['__CPM_NO_G2020'] : [], sec: 7, eti: 'g2020' + modo + (rosso ? 'r' : 'v'), pagina: async p => { await p.addInitScript(() => { window.__CPM_TOD = 'day'; });
    const c = p.context(), cl = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => window.__W20); return cl(); }; } });
  const m = Object.values((W || { g: {} }).g).map(g => g.s.filter((_, i) => g.v[i] > 1.5)).filter(k => k.length > 5).map(k => k.reduce((a, x) => a + x, 0) / k.length);
  return { nome: modo + (rosso ? ' rosso' : ' verde'), n: m.length, min: Math.min(...m), max: Math.max(...m), urti: Object.keys((W || {}).urti || {}).length, err: r.pe.concat(r.err1610 || []) }; }
const R = await Promise.all([braccio('corsa', 0), braccio('coni', 0), braccio('corsa', 1)]); await b.close(); srv.close();
const ko = []; for (const x of R) { console.log(`${x.nome}: corrono ${x.n} · sguardo sotto l'orizzonte ${x.min.toFixed(1)}..${x.max.toFixed(1)} gradi · oggetti calpestati ${x.urti} · errori ${x.err.length}`); if (x.n < 7) ko.push(x.nome + ': non giudicato'); if (x.err.length) ko.push(x.nome + ': ' + x.err[0]); }
for (const x of R.slice(0, 2)) { if (x.max > 14 || x.min < 0) ko.push(x.nome + ': sguardo'); if (x.urti) ko.push(x.nome + ': oggetti calpestati'); }
if (!(R[2].min > 24 && R[2].urti > 0)) ko.push('rosso: non cade');
console.log(ko.length ? '❌ corsa-sguardo-2020 ' + ko.join(' · ') : '✅ corsa-sguardo-2020'); process.exit(ko.length ? 1 : 0);
