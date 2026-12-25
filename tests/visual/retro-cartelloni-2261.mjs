/* Giro 2261 / PO-2488 — il retro dei cartelloni.
   Misura sulla scena vera della partita, con raggi: 1) da dietro ogni cartellone si incontra per primo il retro scuro (mai la scritta a rovescio);
   2) dal campo si incontra per prima la scritta; 3) fuori dalla fila dei marchi non restano pannelli neri staccati; 4) il varco del tunnel e' libero.
   Rosso: __CPM_NO_G2261 (la fila vecchia dei pannelli neri). */
import { startServer, launchBrowser, installCdnRoutes, openMatch } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser();
async function braccio(rosso, tpl) {
  const page = await b.newPage({ viewport: { width: 412, height: 600 } }); await installCdnRoutes(page);
  const errori = []; page.on('console', m => { if (/retro2261/.test(m.text())) errori.push(m.text()); });
  await page.addInitScript(([rosso, tpl]) => {
    window.__CPM_GLB = false; window.__CPM_TOD = 'day'; window.__CPM_STADIUM_TPL_FORCE = tpl; if (rosso) window.__CPM_NO_G2261 = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer || T.WebGLRenderer.__v) return; clearInterval(iv); const R = T.WebGLRenderer;
      const W = function (...a) { const r = new R(...a), pr = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && s.children.length > 20 && c && c.isPerspectiveCamera) window.__S2261 = s; return pr(s, c); }; return r; };
      W.prototype = R.prototype; W.__v = 1; T.WebGLRenderer = W; }, 5);
  }, [rosso, tpl]);
  await openMatch(page, srv.address().port, { skipLoadAll: true, name: 'Retro' });
  await page.waitForFunction(() => { const s = window.__S2261; let n = 0; if (s) s.traverse(o => { if ((o.userData || {}).ost245 === 'cartellone-led') n++; }); return n > 10; }, null, { timeout: 60000 });
  const r = await page.evaluate(() => {
    const s = window.__S2261, V = THREE.Vector3; s.updateMatrixWorld(true); const cart = [], retro = [], vecchi = [];
    s.traverse(o => { if (!o.isMesh) return; const k = (o.userData || {}).ost245; if (k === 'cartellone-led') cart.push(o); if (o.name === 'retro2261') retro.push(o); if (k === 'cartellone-stadio') vecchi.push(o); });
    const rc = new THREE.Raycaster(); let raggi = 0, dietro = 0, davanti = 0;
    cart.forEach(m => { const w = m.geometry.parameters.width, F = new V(0, 0, 1).applyQuaternion(m.quaternion), X = new V(1, 0, 0).applyQuaternion(m.quaternion);
      for (const u of [-.4, -.15, .15, .4]) for (const y of [.4, 1, 1.6]) { raggi++; const P = m.position.clone().addScaledVector(X, u * w).setY(y);
        for (const v of [1, -1]) { rc.set(P.clone().addScaledVector(F, v * 1.5), F.clone().multiplyScalar(-v)); const h = rc.intersectObjects([...cart, ...retro])[0];
          if (v === 1 && h && cart.includes(h.object)) davanti++; if (v === -1 && h && retro.includes(h.object)) dietro++; } } });
    const varco = retro.filter(m => { const q = new THREE.Box3().setFromObject(m); return q.min.z < -33 && q.max.z < -30 && q.min.x < 4.77 && q.max.x > -4.77; }).length;
    return { cart: cart.length, retro: retro.length, tri: retro.reduce((a, m) => a + m.geometry.attributes.position.count / 3, 0), vecchi: vecchi.length, raggi, dietro, davanti, varco };
  });
  await page.close(); r.errori = errori.length; return r;
}
const ok = r => r.cart > 10 && r.dietro === r.raggi && r.davanti === r.raggi && r.vecchi === 0 && r.varco === 0 && r.errori === 0;
const [a, c, d] = await Promise.all([braccio(false, 'francese'), braccio(false, 'borgo'), braccio(true, 'francese')]);
for (const [n, r] of [['verde francese', a], ['verde borgo', c], ['rosso francese', d]]) console.log(n, JSON.stringify(r));
await b.close(); srv.close();
const v = ok(a) && ok(c), x = !ok(d) && d.vecchi > 0 && d.dietro === 0;
console.log(v && x ? 'VERDE: retro attaccato a ogni cartellone, fila nera sparita, varco libero; braccio rosso visto rosso' : 'ROSSO: verde=' + v + ' rosso visto=' + x);
process.exit(v && x ? 0 : 1);
