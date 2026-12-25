/* Giro 2262 / PO-2489 — l'insegna col nome dello stadio poggia sulla tribuna.
   In partita, per ogni pannello del nome si tirano raggi verso il basso dal suo bordo inferiore, appena dietro: entro 3,5 u ci deve essere la copertura
   o il bordo alto dei posti. Prima il pannello pendeva sopra la linea laterale. La cassa dietro non deve avere facce a filo della scritta.
   Giro 2293: anche la gronda sta sul bordo della falda. Rossi: __CPM_NO_G2262, __CPM_NO_G2293. */
import { startServer, launchBrowser, installCdnRoutes, openMatch } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser();
async function braccio(tpl, cap, rosso) {
  const page = await b.newPage({ viewport: { width: 412, height: 600 } }); await installCdnRoutes(page);
  await page.addInitScript(([tpl, cap, rosso]) => {
    window.__CPM_GLB = false; window.__CPM_TOD = 'day'; window.__CPM_STADIUM_TPL_FORCE = tpl; window.__CPM_STADIUM_CAP_FORCE = cap; if (rosso) window.__CPM_NO_G2262 = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer || T.WebGLRenderer.__v) return; clearInterval(iv); const R = T.WebGLRenderer;
      const W = function (...a) { const r = new R(...a), pr = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && s.children.length > 20 && c && c.isPerspectiveCamera) window.__S2262 = s; return pr(s, c); }; return r; };
      W.prototype = R.prototype; W.__v = 1; T.WebGLRenderer = W; }, 5);
  }, [tpl, cap, rosso]);
  await openMatch(page, srv.address().port, { skipLoadAll: true, name: 'Insegna' });
  await page.waitForFunction(() => { let n = 0; if (window.__S2262) window.__S2262.traverse(o => { if (o.isMesh && o.geometry.type === 'PlaneGeometry' && o.geometry.parameters.width === 28 && o.geometry.parameters.height === 2.4) n++; }); return n > 0; }, null, { timeout: 60000 });
  const r = await page.evaluate(() => {
    const s = window.__S2262, V = THREE.Vector3, rc = new THREE.Raycaster(), pan = [], solidi = []; let filo = 0; s.updateMatrixWorld(true);
    s.traverse(o => { if (!o.isMesh) return; const p = o.geometry.parameters || {}; if (p.width === 28 && p.height === 2.4) { pan.push(o); return; }
      if (o.name === 'insegna2262') { const N = o.geometry.attributes.normal, P = o.geometry.attributes.position; for (let i = 0; i < N.count; i++) if (N.getZ(i) > .9 && P.getZ(i) > -.1) filo++; return; }
      if (!o.isInstancedMesh && !/folla/.test(o.name) && !(o.parent && o.parent.name === 'nome2262')) solidi.push(o); });
    const vuoti = pan.map(m => { let max = 0; for (const x of [-12, -6, 0, 6, 12]) { let min = 99; for (const z of [-.9, 1.6]) { rc.set(m.localToWorld(new V(x, -1.2, z)), new V(0, -1, 0)); const h = []; for (const o of solidi) THREE.Mesh.prototype.raycast.call(o, rc, h); for (const q of h) min = Math.min(min, q.distance); } max = Math.max(max, min); } return +max.toFixed(2); });
    return { pannelli: pan.length, vuoti, filo };
  });
  await page.close(); return r;
}
/* giro 2293: la gronda sta alla quota del bordo della falda verso il campo */
const falde = async rosso => { const page = await b.newPage(); await installCdnRoutes(page); await page.addInitScript(r => { if (r) window.__CPM_NO_G2293 = 1; }, rosso);
  await page.goto(`http://127.0.0.1:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`); await page.waitForFunction(() => { try { return typeof buildStadium === 'function' && !!window.THREE; } catch (e) { return false; } }, null, { timeout: 60000 });
  const r = await page.evaluate(() => { const base = stadiumConfigFor(CLUBS[0], {}); let n = 0, stacco = 0; for (const [id, t] of Object.entries(STADIUM_TEMPLATES)) for (const cap of [25000, 60000]) { const s = new THREE.Scene();
      buildStadium(s, '#aa2233', '#2244aa', { prestige: 75, style: 0, capacity: cap, isDesktop: true, tpl: { ...base, ...t, template: id, kind: t.kind || null, megaCurva: !!t.megaCurva, asym: !!t.asym, capacity: cap } });
      s.traverse(o => { if (o.name !== 'falda2293') return; n++; const d = o.geometry.parameters.depth / 2, y = z => o.position.y - z * Math.sin(o.rotation.x); stacco = Math.max(stacco, Math.abs(y(-d) - o.userData.gronda2293)); }); }
    return { n, stacco: +stacco.toFixed(2) }; }); await page.close(); return r; };
const S = [['borgo', 12000], ['provincia', 12000], ['storico_it', 45000], ['tedesco', 60000]], ok = r => r.pannelli === 2 && r.filo === 0 && r.vuoti.every(v => v <= 3.5);
const V = await Promise.all(S.slice(0, 2).map(a => braccio(...a, false))); V.push(...await Promise.all([...S.slice(2).map(a => braccio(...a, false)), braccio('storico_it', 45000, true)])); const R = V.pop();
V.forEach((r, i) => console.log('verde', S[i][0], JSON.stringify(r), ok(r) ? 'ok' : 'NO')); console.log('rosso storico_it', JSON.stringify(R)); const [FV, FR] = await Promise.all([falde(false), falde(true)]); console.log('falde', JSON.stringify(FV), 'rosso', JSON.stringify(FR)); await b.close(); srv.close();
const v = V.every(ok) && FV.n > 40 && FV.stacco < .3, x = FR.stacco > 2 && R.pannelli > 0 && R.vuoti.every(q => q > 3.5);
console.log(v && x ? 'VERDE: insegne appoggiate alle tribune; braccio rosso visto rosso' : `ROSSO: verde=${v} rosso visto=${x}`); process.exit(v && x ? 0 : 1);
