/* [giro 2898 · PO-3125] GUARDIANO: i capelli dei due presentatori della Notte dei premi.
   Teste da sole a luce uniforme, in posa di legame, tinte dalla loro figurina (rasato lui, rossa lei). Si leggono i pixel:
   - LUI: niente riquadri neri alle tempie; la cima della testa ha il colore della fronte e sta sul cranio (sotto 1,800 m), non un casco gonfio;
   - LEI: nella crocchia e nei capelli niente verde dell'abito ne' toppe grigie.
   Rosso __CPM_NO_G2898: riquadri neri, casco, crocchia verde. CPM_FOTO=<cartella> salva le viste. ~5 s. */
import fs from 'fs';
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const server = await startServer(), port = server.address().port, browser = await launchBrowser();
async function braccio(rosso) {
  const ctx = await browser.newContext({ viewport: { width: 400, height: 400 } }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  await page.addInitScript(r => { if (r) window.__CPM_NO_G2898 = true; }, rosso);
  await page.goto(`http://127.0.0.1:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  const m = await page.evaluate(async () => {
    const T = THREE, out = { foto: [] }; await voltiPronti225(8000); const W = 600, r = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setSize(W, W); r.outputEncoding = T.sRGBEncoding; r.setClearColor(0x0000ff);
    const Z0 = 1.68, R = 0.16;
    for (const [f, chi, nome, tipo] of [['actor-presenter.glb', 'm', 'Tommaso Varesi', 'giornalista'], ['actor-presenter-f.glb', 'f', 'Chiara Loreti', 'giornalista_f']]) {
      const g = await loadGLB('./assets/' + f), av = T.SkeletonUtils.clone(g.scene), L = [], v = vestiGala1902(av, chi, L), asp = aspettoFigurina225(nome, tipo); asp.rasato = await rasato948(asp.file);
      const t0 = performance.now(), es = tingiAttoreFigura948(av, asp, L, RESA948[chi]); out['ms' + chi] = Math.round(performance.now() - t0); v(); out['rasato' + chi] = asp.rasato; out['esito' + chi] = es.cranio2898 || 0;
      let cima = 0; av.traverse(o => { if (!o.isMesh) return; const n = (o.material && o.material.name) || ''; if (/_body/.test(n)) { o.visible = false; return; } if (/_head/.test(n)) { const p = o.geometry.attributes.position; for (let i = 0; i < p.count; i++) cima = Math.max(cima, p.getZ(i)); }
        o.material = new T.MeshBasicMaterial({ map: o.material.map, visible: o.material.visible, transparent: o.material.transparent, alphaTest: 0.5, skinning: !!o.isSkinnedMesh, side: T.DoubleSide }); }); out['cima' + chi] = +cima.toFixed(3);
      const sc = new T.Scene(); sc.add(av); av.updateMatrixWorld(true); const z0 = chi === 'm' ? Z0 : cima - 0.12;
      const scatta = a => { const c = new T.OrthographicCamera(-R, R, R, -R, 0.01, 50); c.position.set(Math.sin(a) * 5, z0, Math.cos(a) * 5); c.lookAt(0, z0, 0); r.render(sc, c); const gl = r.getContext(), w = r.domElement.width, h = r.domElement.height, B = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, B); out.foto.push(r.domElement.toDataURL('image/jpeg', 0.92));
        return (x0, x1, za, zb) => { const P = []; for (let z = za; z < zb; z += 0.001) for (let x = x0; x < x1; x += 0.001) { const k = 4 * (Math.round((z - z0 + R) / (2 * R) * h) * w + Math.round((x + R) / (2 * R) * w)), a = [B[k], B[k + 1], B[k + 2]]; if (a[2] > 200 && a[0] < 60) continue; P.push(a); } return P; }; };
      const lu = a => a[0] * 0.3 + a[1] * 0.59 + a[2] * 0.11, q = (P, fn) => P.length > 20 ? +(100 * P.filter(fn).length / P.length).toFixed(1) : -1, med = P => { const s = P.map(lu).sort((a, b) => a - b); return s[s.length >> 1] || 0; };
      if (chi === 'm') { const F = scatta(0), l = scatta(Math.PI / 2); out.tempie = Math.max(q(F(0.055, 0.10, 1.70, 1.77), a => lu(a) < 40), q(F(-0.10, -0.055, 1.70, 1.77), a => lu(a) < 40), q(l(-0.02, 0.09, 1.69, 1.76), a => lu(a) < 40)); out.cimaFronte = +(med(F(-0.03, 0.03, 1.770, 1.785)) / med(F(-0.03, 0.03, 1.715, 1.735))).toFixed(2); }
      else { const D = scatta(Math.PI), l = scatta(Math.PI / 2), T0 = D(-0.12, 0.12, cima - 0.24, cima - 0.02), S = l(-0.12, 0.12, cima - 0.24, cima - 0.02); out.verde = q(T0, a => a[1] > a[0] + 8); out.grigio = Math.max(q(T0, a => lu(a) < 75 && a[0] - a[2] < 14), q(S, a => lu(a) < 75 && a[0] - a[2] < 14)); }
    }
    r.dispose(); return out;
  });
  await ctx.close(); return m;
}
const [V, R] = await Promise.all([braccio(false), braccio(true)]); await browser.close(); server.close();
if (process.env.CPM_FOTO) for (const [n, m] of [['verde', V], ['rosso', R]]) m.foto.forEach((f, i) => fs.writeFileSync(`${process.env.CPM_FOTO}/capelli-${n}-${i}.jpg`, Buffer.from(f.split(',')[1], 'base64')));
for (const [n, m] of [['VERDE', V], ['ROSSO', R]]) { delete m.foto; console.log(n, JSON.stringify(m)); }
const okV = V.rasatom && V.tempie >= 0 && V.tempie < 2 && V.cimam < 1.8 && V.cimaFronte > 0.8 && V.cimaFronte < 1.2 && V.verde >= 0 && V.verde < 1 && V.grigio >= 0 && V.grigio < 5, okR = R.tempie > 8 && R.cimam > 1.8 && R.verde > 15;
console.log(okV && okR ? '✅ PASS — capelli dei presentatori di una tinta sola; senza la correzione tornano casco, riquadri neri e crocchia verde' : `❌ FAIL verde ${okV} rosso ${okR}`); process.exit(okV && okR ? 0 : 1);
