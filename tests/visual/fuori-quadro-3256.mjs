#!/usr/bin/env node
/* [giro 3256 · PO-3483] GUARDIANO: CHI NON E' INQUADRATO NON SI DISEGNA, E L'IMMAGINE NON CAMBIA DI UN PUNTO.
   Ogni scena gira col suo tempo; quattro volte al secondo lo STESSO istante si disegna due volte, con la regola e senza (__CPM_NO_G3256 = braccio
   rosso), e si confrontano i punti della tela e il numero di disegni.
   (A) identita': nessun fotogramma con piu' di PUNTI punti diversi; (B) risparmio: nelle scene di RISPARMIO la mediana dei disegni tolti nei
   fotogrammi con qualcuno fuori e' almeno quella scritta (misurati 13% e 49%); (C) dopo il disegno nessuna maglia resta spenta; (D) nessun errore di pagina.
   Uso: npm run fuori-quadro-3256 [-- scena,scena] — CPM_SEC = secondi per scena (18). */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SCENE as Z } from './zfight-scene-1241.mjs';
const RISPARMIO = { ritiro: 8, spogliatoio: 30 }, PUNTI = 0, SEC = +(process.env.CPM_SEC || 18), nomi = (process.argv[2] || 'ritiro,spogliatoio,festa,parata').split(',');
const srv = await startServer(), g = [], q = [...nomi];
async function una(nm) {
  const b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }), page = await ctx.newPage(), pe = [];
  page.on('pageerror', e => pe.push(String(e.message).slice(0, 160))); await installCdnRoutes(page);
  await page.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_SCENE2569 = 1; window.__CPM_TIENI1095 = 1; window.__CPM_G2794 = 1; });
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
  await page.evaluate(([c, p]) => { const Or = THREE.WebGLRenderer, D = window.__D3256 = []; let ta = 0;
    THREE.WebGLRenderer = function (o) { const r = new Or(o), R = r.render.bind(r), V = r.__velo1029;
      r.render = (s, k) => { const x = R(s, k), n = performance.now(); if (!V || !V.fatto || !k.isPerspectiveCamera || !s.isScene || r.getRenderTarget() || n - ta < 250) return x; ta = n;
        const gl = r.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, A = new Uint8Array(w * h * 4), B = new Uint8Array(w * h * 4), N = new Uint8Array(w * h * 4), I = r.info.render;
        const vis = () => { let z = 0; s.traverse(m => { if (m.isSkinnedMesh && m.visible) z++; }); return z; };
        const pn = performance.now, dn = Date.now, tf = pn.call(performance), df0 = dn(); performance.now = () => tf; Date.now = () => df0; /* lo stesso istante per tutti i disegni */ window.__CPM_NO_G3256 = 1; const v0 = vis(); R(s, k); const c1 = I.calls, t1 = I.triangles; gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, B); R(s, k); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, N);
        window.__CPM_NO_G3256 = 0; R(s, k); const c0 = I.calls, t0 = I.triangles; gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, A); const v1 = vis(); performance.now = pn; Date.now = dn;
        const df = (P, Q) => { let d = 0; for (let i = 0; i < P.length; i += 4) if (P[i] !== Q[i] || P[i + 1] !== Q[i + 1] || P[i + 2] !== Q[i + 2]) d++; return d; }, d = df(A, B), rum = df(B, N);
        D.push({ d, rum, c0, c1, t0, t1, v: v0 - v1 }); return x; }; return r; };
    const C = (0, eval)(c), f = () => {}; document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;left:0;right:0;top:0;height:758px'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(C, { ...p, onDone: f, onClose: f, onFine: f, onChiudi: f })); }, [Z[nm][0], Z[nm][1]]);
  await page.waitForFunction(() => window.__D3256.length > 2, null, { timeout: 60000 }).catch(() => {}); await sleep(SEC * 1000);
  const D = await page.evaluate(() => window.__D3256); await b.close();
  if (D.length < 8) return g.push(`${nm}: non giudicata (${D.length} fotogrammi)`), console.log(nm, 'non giudicata', pe[0] || '');
  const med = a => a.sort((x, y) => x - y)[a.length >> 1] || 0, F = D.filter(x => x.c1 > x.c0), peggio = Math.max(...D.map(x => x.d)), via = med(F.map(x => 100 * (x.c1 - x.c0) / x.c1)), tri = med(F.map(x => 100 * (x.t1 - x.t0) / x.t1));
  console.log(`${nm}: ${D.length} fotogrammi, ${F.length} con qualcuno fuori · disegni ${med(D.map(x => x.c1))} -> ${med(D.map(x => x.c0))} · tolti ${via.toFixed(0)}% dei disegni e ${tri.toFixed(0)}% dei triangoli · punti diversi al massimo ${peggio} (due disegni senza regola: ${Math.max(...D.map(x => x.rum))})`);
  if (peggio > PUNTI) g.push(`A ${nm}: ${D.filter(x => x.d > PUNTI).length} fotogrammi diversi, fino a ${peggio} punti`);
  if (RISPARMIO[nm] && !(via >= RISPARMIO[nm])) g.push(`B ${nm}: tolti solo ${via.toFixed(0)}% dei disegni`);
  if (D.some(x => x.v)) g.push(`C ${nm}: maglie rimaste spente`); if (pe.length) g.push(`D ${nm}: ${pe[0]}`);
}
await Promise.all([0, 1].map(async () => { while (q.length) { const n = q.shift(); try { await una(n); } catch (e) { g.push(n + ': ' + String(e).slice(0, 200)); } } })); srv.close();
console.log(g.length ? 'ROSSO: ' + g.join(' · ') : 'VERDE'); process.exit(g.length ? 1 : 0);
