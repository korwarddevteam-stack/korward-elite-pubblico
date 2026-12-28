#!/usr/bin/env node
/* [giro 2292 · PO-2519] LA PARTITELLA DEL RITIRO E' UNA PARTITELLA. Orologio finto (1/30 s), quadro del telefono 412x915, 20 s, cinque letture al secondo del pallone in gioco (quello che fa piu' strada) e degli otto giocatori (i piu' vicini al centro del campetto).
   Verde: i giocatori stanno larghi (in media il compagno di gioco piu' vicino a oltre 1,4 m, mai quattro addosso al pallone per piu' del 12% del tempo), il pallone rotola a terra e resta nel quadro (oltre il 92%), parte solo da un piede (a ogni partenza c'e' un corpo entro 1,1 m),
   almeno 5 passaggi, camera senza strappi (cambio fra due passi 0,03 m). Rosso __CPM_NO_G2292: pallone che vola da un piede all'altro (oltre 0,3 m). */
import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const SEC = 20;
const conta = `const P=window.__P1610,S=P.s,C=P.c;if(!S||!C)return;const W=window.__W92=window.__W92||{n:0,b:{},r:[],cam:[]};S.updateMatrixWorld(true);C.updateMatrixWorld(true);const v=o=>new THREE.Vector3().setFromMatrixPosition(o.matrixWorld);W.cam.push(v(C).toArray());
 S.traverseVisible(o=>{const g=o.isMesh&&o.geometry&&o.geometry.parameters;if(!g||g.radius!==0.11||g.widthSegments!==24)return;const p=v(o),pr=p.clone().project(C);(W.b[o.uuid]=W.b[o.uuid]||[]).push([p.x,p.y,p.z,pr.x,pr.y]);});
 const c=[],visti=new Set();if(!W.ossa||W.n%30===0){W.ossa=[];S.traverseVisible(m=>{if(!m.isSkinnedMesh)return;const r=m.skeleton.bones.find(k=>k.name==='pelvis');if(r&&!visti.has(r)){visti.add(r);W.ossa.push(r);}});}W.n++;for(const r of W.ossa){const p=v(r);c.push([p.x,p.z]);}W.r.push(c);`;
async function giro(b, porta, flag) { let W; const r = await apri(b, porta, 'ritiro', { conta, props: { modo: 'partitella' }, flag, sec: SEC, eti: 'g2292' + flag.length, pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => { const w = window.__W92; return w && { cam: w.cam, b: Object.values(w.b), r: w.r }; }); return k(); }; } });
  const err = r.pe.concat(r.err1610 || []); if (!W || !W.b.length) return { n: 0, err };
  const via = l => l.reduce((a, q, i) => a + (i ? Math.hypot(q[0] - l[i - 1][0], q[2] - l[i - 1][2]) : 0), 0), B = W.b.sort((a, c) => via(c) - via(a))[0], off = W.r.length - B.length, N = B.length;
  let mu = 0, q = 0, n = 0, som = 0, lontani = 0, passaggi = 0, soli = 0, prima = 0; const v = B.map((p, i) => i ? Math.hypot(p[0] - B[i - 1][0], p[2] - B[i - 1][2]) * 30 : 0);
  for (let i = 1; i < N; i++) { const L = W.r[i + off].map(c => ({ c, d: Math.hypot(c[0] - B[i][0], c[1] - B[i][2]) })), G = L.map(k => ({ ...k, k: Math.hypot(k.c[0], k.c[1] - 22) })).sort((a, c) => a.k - c.k).slice(0, 8);
    if (v[i] > 5 && prima <= 5 && i > 3) { passaggi++; if (Math.min(...L.map(k => k.d)) > 1.1) soli++; } prima = v[i];
    if (i % 6) continue; n++; if (L.filter(k => k.d < 2).length >= 4) mu++; if (Math.abs(B[i][3]) <= 1 && Math.abs(B[i][4]) <= 1) q++;
    for (const a of G) { som += Math.min(...G.filter(e => e !== a).map(e => Math.hypot(e.c[0] - a.c[0], e.c[1] - a.c[1]))); lontani++; } }
  const cv = W.cam.slice(3).map((p, i, l) => i ? Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1], p[2] - l[i - 1][2]) : 0).slice(1);
  return { n, mucchio: +(mu / n * 100).toFixed(0), quadro: +(q / n * 100).toFixed(0), vicino: +(som / lontani).toFixed(2), alto: +Math.max(...B.map(p => p[1])).toFixed(2), passaggi, soli, vmax: +Math.max(...v).toFixed(1), strappo: +Math.max(0, ...cv.map((x, i) => i ? Math.abs(x - cv[i - 1]) : 0)).toFixed(3), err }; }
const srv = await startServer(), b = await launchBrowser(), [v, x] = await Promise.all([giro(b, srv.address().port, []), giro(b, srv.address().port, ['__CPM_NO_G2292'])]); await b.close(); srv.close(); console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(x)); const ko = [];
if (v.n < 60 || x.n < 60) ko.push('non giudicato'); if (v.err.length) ko.push(v.err[0]); if (!(v.mucchio <= 12)) ko.push('mucchio ' + v.mucchio + '%'); if (!(v.vicino > 1.4)) ko.push('troppo vicini ' + v.vicino); if (!(v.quadro > 92)) ko.push('pallone fuori quadro ' + v.quadro + '%');
if (!(v.alto < 0.2)) ko.push('pallone alto ' + v.alto); if (!(v.passaggi >= 5)) ko.push('passaggi ' + v.passaggi); if (v.soli) ko.push('palloni partiti da soli ' + v.soli); if (v.vmax > 16) ko.push('pallone a ' + v.vmax + ' m/s'); if (v.strappo > 0.03) ko.push('camera ' + v.strappo);
/* [giro 3395] del rosso resta il pallone che vola (0,46 m contro 0,11): il quadro di oggi lo tiene dentro anche quando vola (95%) */ if (!(x.alto > 0.3)) ko.push('il rosso non cade');
console.log(ko.length ? '❌ partitella-2292 ' + ko.join(' · ') : '✅ partitella-2292: verde col verde, rosso col rosso'); process.exit(ko.length ? 1 : 0);
