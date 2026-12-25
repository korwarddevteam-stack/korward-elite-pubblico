/* [giro 2350 · PO-2577] GUARDIANO: il cerchio nello spogliatoio prima della partita, e la scena del capitano. Corpi accesi, orologio a passi.
   A) l'eroe non fa mai piu' di 9 cm di strada in un fotogramma (prima 47: l'ancora dell'alzata lo riportava alla panca per 0,3 s);
   B) uscendo dal cerchio resta ad almeno 50 cm dal centro di ogni compagno (prima 10);
   C) mentre cammina alla porta nessun altro corpo sta a meno di 70 cm dalla camera e la vista sull'eroe e' libera (prima il mister copriva lo schermo).
   Rosso: __CPM_NO_G2350. */
import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs'; import { SCENE } from './zfight-scene-1241.mjs';
const COMP = SCENE.festa[1].compagni, DA = { cerchio: 12.45, capitano: 13.15 }, A = { cerchio: 16, capitano: 17.2 };
const conta = `const P=window.__P1610,G=window.__CPM_G854||{},s=P.s,c=P.c;if(!s||!c||!(G.tScena>6))return;const K=window.__K||(window.__K=[]);s.updateMatrixWorld(true);c.updateMatrixWorld(true);const r=[];
 s.traverseVisible(o=>{if(!o.isBone||o.name!=='pelvis')return;const e=o.matrixWorld.elements;let a=o;while(a.parent&&a.parent!==s)a=a.parent;r.push([a.id,e[12],e[14],a.userData.chi240&&a.userData.chi240.nome||''])});K.push([G.tScena,c.position.x,c.position.z,r]);`;
const srv = await startServer(), b = await launchBrowser(); let ok = true;
const uno = async (v, rosso) => { let K; await apri(b, srv.address().port, 'spogliatoio', { props: { compagni: COMP, cap854: v === 'capitano' ? COMP[2].name : null }, flag: rosso ? ['__CPM_NO_G2350'] : [], sec: A[v] + 1.2, conta, eti: 'g2350' + v + (rosso ? 'r' : 'v'),
    pagina: async p => { await p.addInitScript(w => { window.__CPM_SCENA_pre = w; }, v); const c = p.context(), k = c.close.bind(c); c.close = async () => { K = await p.evaluate(() => window.__K); return k(); }; } });
  const m = { salto: 0, compagno: 9, camera: 9, coperto: 0, n: 0 }, eroe = q => q[3].find(x => x[3] === 'Marco Ferrante');
  for (let i = 1; i < (K || []).length; i++) { const e = eroe(K[i]), p = eroe(K[i - 1]); if (!e || !p) continue; if (K[i][0] - K[i - 1][0] < 0.06) m.salto = Math.max(m.salto, Math.hypot(e[1] - p[1], e[2] - p[2])); if (K[i][0] < DA[v] || K[i][0] > A[v]) continue; m.n++;
    const [, cx, cz, R] = K[i], L = Math.hypot(e[1] - cx, e[2] - cz), ux = (e[1] - cx) / L, uz = (e[2] - cz) / L; let co = false;
    for (const o of R) { if (o === e) continue; const dx = o[1] - cx, dz = o[2] - cz, a = dx * ux + dz * uz; m.compagno = Math.min(m.compagno, Math.hypot(o[1] - e[1], o[2] - e[2])); m.camera = Math.min(m.camera, Math.hypot(dx, dz)); if (a > 0 && a < L - 0.3 && Math.abs(dx * uz - dz * ux) < 0.25) co = true; } if (co) m.coperto++; }
  m.coperto = m.n ? m.coperto / m.n : 1; return m; };
const J = [['cerchio', false], ['cerchio', true], ['capitano', false], ['capitano', true]];
await Promise.all([0, 1].map(async () => { while (J.length) { const [v, rosso] = J.shift(); let m; try { m = await uno(v, rosso); } catch (e) { m = { n: 0, err: String(e).slice(0, 160) }; }
  const A1 = m.salto <= 0.09, B1 = m.compagno >= 0.5, C1 = m.camera >= 0.7 && m.coperto <= 0.05, q = m.n < 60 ? false : !rosso ? A1 && B1 && C1 : v === 'cerchio' ? !A1 && !B1 && !C1 : !C1; if (!q) ok = false;
  console.log(`${q ? 'ok ' : 'NO '} ${rosso ? 'rosso' : 'verde'} ${v}: ${m.n < 60 ? 'non giudicato ' + (m.err || m.n) : `salto ${(m.salto * 100).toFixed(1)} cm (<= 9) · compagno piu' vicino ${(m.compagno * 100).toFixed(0)} cm (>= 50) · corpo davanti alla camera a ${(m.camera * 100).toFixed(0)} cm (>= 70) · eroe coperto ${(m.coperto * 100).toFixed(0)}% (<= 5)`}`); } }));
await b.close(); console.log(ok ? '✅ cerchio-2350' : '❌ cerchio-2350'); process.exit(ok ? 0 : 1);
