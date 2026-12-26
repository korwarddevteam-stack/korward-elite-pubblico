/* [giro 2897 · PO-3124] GUARDIANO: il presentatore della Notte dei premi porta uno smoking, non un maglione ridipinto.
   Corpo da solo, a luce uniforme, in posa di legame, di fronte. Si leggono i pixel per posizione sul corpo (metri):
   - PAPILLON sotto il mento (non in mezzo al petto): scuro fra 1,470 e 1,492; sotto, la camicia resta bianca;
   - SPALLE della giacca nere: il bianco non arriva piu' alle spalle;
   - FIANCHI: la giacca copre la vita (il busto scende sotto 0,87) e POLSINI bianchi; costo della vestizione dichiarato.
   Rosso __CPM_NO_G2897: papillon nel petto, spalle bianche, busto corto. CPM_FOTO=<cartella> salva le viste. ~20 s. */
import fs from 'fs';
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const server = await startServer(), port = server.address().port, browser = await launchBrowser();
async function braccio(rosso) {
  const ctx = await browser.newContext({ viewport: { width: 400, height: 400 } }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  await page.addInitScript(r => { if (r) window.__CPM_NO_G2897 = true; }, rosso);
  await page.goto(`http://127.0.0.1:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  const m = await page.evaluate(async () => {
    const T = THREE, g = await loadGLB('./assets/actor-presenter.glb'), av = T.SkeletonUtils.clone(g.scene), L = [], t0 = performance.now(), v = vestiGala1902(av, 'm', L), t1 = performance.now(), es = v(), t2 = performance.now(); let busto = 9, tri = 0;
    av.traverse(o => { if (!o.isMesh) return; if (!/_body/.test((o.material && o.material.name) || '')) { o.visible = false; return; } tri = o.geometry.index.count / 3; const p = o.geometry.attributes.position, u = o.geometry.attributes.uv; for (let i = 0; i < p.count; i++) if (u.getX(i) > 0.4 && u.getX(i) < 0.6 && u.getY(i) > 0.7 && u.getY(i) < 0.82) busto = Math.min(busto, p.getZ(i));
      o.material = new T.MeshBasicMaterial({ map: o.material.map, skinning: !!o.isSkinnedMesh, side: T.DoubleSide }); });
    const W = 1400, r = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setSize(W, W); r.outputEncoding = T.sRGBEncoding; r.setClearColor(0x0000ff); const sc = new T.Scene(); sc.add(av); av.updateMatrixWorld(true);
    const c = new T.OrthographicCamera(-0.7, 0.7, 0.7, -0.7, 0.01, 50); c.position.set(0, 0.95, 5); c.lookAt(0, 0.95, 0); r.render(sc, c); const gl = r.getContext(), w = r.domElement.width, h = r.domElement.height, B = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, B);
    const q = (x0, x1, z0, z1, f) => { let n = 0, t = 0; for (let z = z0; z < z1; z += 0.001) for (let x = x0; x < x1; x += 0.001) { const k = 4 * (Math.round((z - 0.25) / 1.4 * h) * w + Math.round((x + 0.7) / 1.4 * w)), a = [B[k], B[k + 1], B[k + 2]]; if (a[2] > 200 && a[0] < 60) continue; t++; if (f(a[0] * 0.3 + a[1] * 0.59 + a[2] * 0.11)) n++; } return t > 5 ? +(100 * n / t).toFixed(1) : -1; };
    const out = { es, busto: +busto.toFixed(3), tri, ms: [Math.round(t1 - t0), Math.round(t2 - t1)], papillon: q(-0.040, 0.040, 1.474, 1.488, l => l < 60), petto: q(-0.024, 0.024, 1.36, 1.44, l => l > 150), spalle: Math.max(q(0.10, 0.13, 1.44, 1.50, l => l > 150), q(-0.13, -0.10, 1.44, 1.50, l => l > 150)), polsini: Math.min(q(0.572, 0.612, 1.02, 1.075, l => l > 200), q(-0.612, -0.572, 1.02, 1.075, l => l > 200)), foto: r.domElement.toDataURL('image/jpeg', 0.92) };
    r.dispose(); return out;
  });
  await ctx.close(); return m;
}
const [V, R] = await Promise.all([braccio(false), braccio(true)]); await browser.close(); server.close();
if (process.env.CPM_FOTO) for (const [n, m] of [['verde', V], ['rosso', R]]) fs.writeFileSync(`${process.env.CPM_FOTO}/smoking-${n}.jpg`, Buffer.from(m.foto.split(',')[1], 'base64'));
for (const [n, m] of [['VERDE', V], ['ROSSO', R]]) { delete m.foto; console.log(n, JSON.stringify(m)); }
const okV = V.papillon > 60 && V.petto > 80 && V.spalle >= 0 && V.spalle < 2 && V.busto < 0.87 && V.polsini > 8 && V.tri - R.tri <= 520, okR = R.petto < 70 && R.spalle > 20 && R.busto > 0.92 && R.polsini < 5;
console.log(okV && okR ? '✅ PASS — smoking vero; senza la correzione torna il maglione ridipinto' : `❌ FAIL verde ${okV} rosso ${okR}`); process.exit(okV && okR ? 0 : 1);
