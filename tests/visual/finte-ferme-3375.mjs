#!/usr/bin/env node
/* [giro 3375 · PO-3602] VELO, HOCUS POCUS E FINTA DI CORPO DA FERMO: UN PIEDE SEMPRE A TERRA. Banco, corpi accesi, 384x758: gi110 az.0 (velo), gi100 az.0 (hocus pocus), gi18 az.0 (finta di corpo).
   Nei fotogrammi disegnati in cui la finta pesa piu' di 0,6 conta quelli con TUTTE E DUE le caviglie oltre 0,24 u da terra. Prima 55-78%, l'eroe fermo che corre sul posto. Rosso: __CPM_NO_G3375. ~2 min. */
import { startServer, launchBrowser, installCdnRoutes, openMatch } from './lib/harness.mjs';
import { INIT, catalogo, esegui, sleep } from './lib/dribbling-226.mjs';
const SCENE = [[110, 0, 'velo578'], [100, 0, 'hocus588'], [18, 0, 'finta575']];
const LETTORE = () => { window.__CPM_REC = true; window.__CPM_PRESENT = 1; window.__F3375 = [];
  const wrap = T => { const O = T.WebGLRenderer; T.WebGLRenderer = function (p) { const r = new O(p), R = r.render; r.render = function (s, c) { const x = R.apply(this, arguments);
    try { const g = window.__CPM_GST || {}, h = window.__CPM_G96 && window.__CPM_G96(); if (r.getRenderTarget() || !c || !c.isPerspectiveCamera || !h || !h.hw || !/578|588|575/.test(g.cn || '')) return x;
      const X = h.hw.x != null ? h.hw.x : h.hw[0], Z = h.hw.z != null ? h.hw.z : h.hw[2] != null ? h.hw[2] : h.hw[1]; let best = 2, y = null;
      s.traverseVisible(o => { if (!o.isSkinnedMesh || !o.skeleton) return; const q = o.userData.__f3375 || (o.userData.__f3375 = ['head', 'foot_l', 'foot_r'].map(n => o.skeleton.bones.find(b => b.name === n))); if (q.some(b => !b)) return;
        const m = q.map(b => b.matrixWorld.elements), d = Math.hypot(m[0][12] - X, m[0][14] - Z); if (d < best) { best = d; y = Math.min(m[1][13], m[2][13]); } });
      if (y != null) window.__F3375.push([g.cn, g.w != null ? g.w : g.gw, y]); } catch (e) { window.__E3375 = String(e); } return x; }; return r; }; T.WebGLRenderer.prototype = O.prototype; };
  const p = () => { if (window.THREE && window.THREE.WebGLRenderer && window.THREE.SkinnedMesh) wrap(window.THREE); else setTimeout(p, 5); }; p(); };
const srv = await startServer(), b = await launchBrowser();
const braccio = async rosso => { const p = await b.newPage({ viewport: { width: 384, height: 758 } }), o = {}; await installCdnRoutes(p); await p.addInitScript(INIT); await p.addInitScript(LETTORE); if (rosso) await p.addInitScript(() => { window.__CPM_NO_G3375 = 1; });
  await openMatch(p, srv.address().port); await p.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }); await sleep(600);
  const cat = await catalogo(p), totale = await p.evaluate(() => SITUATIONS.length);
  for (const [gi, k, clip] of SCENE) { const c = cat.find(c => c.gi === gi && c.k === k); if (!c) { o[clip] = null; continue; } await p.evaluate(() => { window.__F3375 = []; });
    await esegui(p, { ...c, out: 'success' }, { SCENA_S: 3, totale }); const A = (await p.evaluate(() => window.__F3375)).filter(x => x[0].startsWith(clip) && x[1] > 0.6);
    o[clip] = A.length < 6 ? null : Math.round(100 * A.filter(x => x[2] > 0.24).length / A.length); }
  await p.close(); return o; };
const [v, r] = await Promise.all([braccio(0), braccio(1)]), g = []; await b.close(); srv.close();
console.log('fotogrammi coi due piedi per aria, % · verde ' + JSON.stringify(v) + ' · rosso ' + JSON.stringify(r));
for (const [, , c] of SCENE) { if (v[c] == null || r[c] == null) g.push(c + ' non giudicato'); else { if (v[c] > 10) g.push(c + ': i due piedi per aria'); if (r[c] < 35) g.push(c + ': il rosso non separa'); } }
console.log(g.length ? '❌ finte-ferme-3375 ROSSO: ' + g.join(' · ') : '✅ finte-ferme-3375: da fermo un piede resta sempre a terra'); process.exit(g.length ? 1 : 0);
