#!/usr/bin/env node
/* [giro 2290 · PO-2517] TIRI DEL RITIRO: SI VEDE CHI CALCIA. Orologio finto (1/30 s), quadro del telefono 412x915, tre tiri (20 s). Nel passo in cui un pallone parte dal suo punto si prende il corpo piu' vicino e lo si proietta con la
   camera della scena, insieme ai due pali; di ogni altro corpo in piedi si guarda se gli sta davanti.
   Verde: a ogni tiro il tiratore e' nel quadro, i pali anche, nessuno lo copre, e la camera non fa strappi (passo massimo 0,35 m, cambio fra due passi 0,03 m). Rosso __CPM_NO_G2290: almeno un tiro calciato da fuori quadro. */
import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const conta = `const P=window.__P1610,S=P.s,C=P.c;if(!S||!C)return;const W=window.__W90=window.__W90||{b:{},cam:[],tiri:[]};S.updateMatrixWorld(true);C.updateMatrixWorld(true);const v=o=>new THREE.Vector3().setFromMatrixPosition(o.matrixWorld);W.cam.push([P.t,...v(C).toArray()]);
 S.traverseVisible(o=>{const g=o.isMesh&&o.geometry&&o.geometry.parameters;if(!g||g.radius!==0.11||g.widthSegments!==24)return;const p=v(o),q=W.b[o.uuid];W.b[o.uuid]=p;if(!q||Math.abs(Math.hypot(q.x,q.z)-14)>0.05||p.distanceTo(q)<0.02||p.y<0.112)return;
  const corpi=[],visti=new Set();S.traverseVisible(m=>{if(!m.isSkinnedMesh)return;const r=m.skeleton.bones.find(k=>k.name==='pelvis');if(r&&!visti.has(r)){visti.add(r);corpi.push(v(r));}});corpi.sort((a,b)=>a.distanceTo(q)-b.distanceTo(q));
  const pr=w=>w.clone().project(C),t=pr(corpi[0]),dc=corpi[0].distanceTo(v(C)),pali=[-3.66,3.66].map(x=>+pr(new THREE.Vector3(x,1,0)).x.toFixed(2));
  W.tiri.push({t:+(P.t/1000).toFixed(1),x:+t.x.toFixed(2),y:+t.y.toFixed(2),pali,dist:+corpi[0].distanceTo(q).toFixed(2),copre:corpi.slice(1).filter(c=>c.distanceTo(v(C))<dc&&pr(c).z<1&&Math.abs(pr(c).x-t.x)<0.22).length});});`;
async function giro(b, porta, flag) { let W; const r = await apri(b, porta, 'ritiro', { conta, props: { modo: 'tiri' }, flag, sec: 20, eti: 'g2290' + flag.length, pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => { const w = window.__W90; return w && { cam: w.cam, tiri: w.tiri }; }); return k(); }; } });
  const c = (W && W.cam || []).slice(3), v = c.map((q, i) => i ? Math.hypot(q[1] - c[i - 1][1], q[2] - c[i - 1][2], q[3] - c[i - 1][3]) : 0).slice(1);
  return { tiri: W ? W.tiri : [], passo: +Math.max(0, ...v).toFixed(3), strappo: +Math.max(0, ...v.map((x, i) => i ? Math.abs(x - v[i - 1]) : 0)).toFixed(3), err: r.pe.concat(r.err1610 || []) }; }
const srv = await startServer(), b = await launchBrowser(), [v, x] = await Promise.all([giro(b, srv.address().port, []), giro(b, srv.address().port, ['__CPM_NO_G2290'])]); await b.close(); srv.close(); console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(x));
const dentro = t => Math.abs(t.x) <= 0.85 && Math.abs(t.y) <= 0.85, ko = [];
if (v.tiri.length < 3 || x.tiri.length < 3) ko.push('non giudicato: tiri ' + v.tiri.length + '/' + x.tiri.length); if (v.err.length) ko.push(v.err[0]);
if (!v.tiri.every(dentro)) ko.push('un tiratore e fuori quadro'); if (v.tiri.some(t => t.copre)) ko.push('qualcuno copre il tiratore'); if (!v.tiri.every(t => t.pali.every(p => Math.abs(p) <= 1.05))) ko.push('un palo e fuori quadro');
if (v.passo > 0.35 || v.strappo > 0.03) ko.push('la camera strappa: ' + v.passo + '/' + v.strappo); if (x.tiri.every(dentro)) ko.push('il rosso non cade');
console.log(ko.length ? '❌ tiratore-quadro-2290 ' + ko.join(' · ') : '✅ tiratore-quadro-2290: verde col verde, rosso col rosso'); process.exit(ko.length ? 1 : 0);
