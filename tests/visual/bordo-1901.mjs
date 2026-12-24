#!/usr/bin/env node
/* [giro 1901 · PO-2128, Antonio 24/12 «spingi tanto sulla grafica» e «Spingi anche sul miglioramento delle prestazioni!»] GUARDIANO: IL BORDO CAMPO, SECONDA PASSATA.
   La scena vera nel suo riquadro (384 x 380), camera ferma e mister pronto, verde e rosso (window.__CPM_NO_G1901) alternati V-R-R-V. Misure:
   (A) testimone __CPM_BC1901 solo nel verde; (B) ALBERI: quota di punti quasi neri nella meta' bassa delle chiome, al piu' meta' del rosso; (C) ERBA: saturazione
   media sotto la panchina piu' bassa del rosso; (D) le ombre di sfondo scuriscono almeno lo 0,5% del quadro, sullo stesso fotogramma con e senza; (E) COSTO: una
   chiamata in piu' al massimo e tempo di un disegno (mediana di 25 con readPixels, giro migliore dei due) entro x1,06 del rosso. Foto in out/bordo-1901/. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SCENE as Z } from './zfight-scene-1241.mjs';
const OUT = new URL('./out/bordo-1901/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(), b = await launchBrowser(); let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, deviceScaleFactor: 1.5 }), page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G1901 = 1; }, rosso);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(400);
  await page.evaluate(([c, p]) => {
    const Or = THREE.WebGLRenderer; THREE.WebGLRenderer = function (o) { const r = new Or(o), R = r.render.bind(r); r.render = (s, k) => { if (k.isPerspectiveCamera && s.isScene) window.__SC = [s, k, r, R]; return R(s, k); }; return r; };
    const C = (0, eval)(c); document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;left:0;right:0;top:0;height:380px'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(C, p));
  }, Z.bordocampo);
  await page.waitForFunction(() => { const w = window.__CPM_BC876W; return w && w.pronta && w.fine; }, null, { timeout: 90000, polling: 200 }); await sleep(1500);
  const r = await page.evaluate(() => {
    const [s, k, r, R] = window.__SC, G = r.getContext(), W = G.drawingBufferWidth, H = G.drawingBufferHeight, px = new Uint8Array(4), t = [];
    for (let i = 0; i < 25; i++) { const t0 = performance.now(); R(s, k); G.readPixels(0, 0, 1, 1, G.RGBA, G.UNSIGNED_BYTE, px); t.push(performance.now() - t0); }
    const chiamate = r.info.render.calls, foto = r.domElement.toDataURL('image/jpeg', .85), leggi = () => { R(s, k); const a = new Uint8Array(W * H * 4); G.readPixels(0, 0, W, H, G.RGBA, G.UNSIGNED_BYTE, a); return a; }, A = leggi();
    const zona = (x0, x1, y0, y1, f) => { let n = 0, v = 0; for (let y = Math.floor(H * y0); y < H * y1; y++) for (let x = Math.floor(W * x0); x < W * x1; x++) { const i = ((H - 1 - y) * W + x) * 4; v += f(A[i], A[i + 1], A[i + 2]); n++; } return v / n; };
    const neri = 100 * zona(0.72, 1, 0.12, 0.22, (a, g, c) => 0.3 * a + 0.6 * g + 0.1 * c < 35 ? 1 : 0), sat = zona(0.45, 1, 0.9, 1, (a, g, c) => (Math.max(a, g, c) - Math.min(a, g, c)) / Math.max(1, a, g, c));
    const o = s.getObjectByName('ombre1901'); let omb = 0; if (o) { o.visible = false; const B = leggi(); o.visible = true; for (let i = 0; i < A.length; i += 4) if (B[i] + B[i + 1] + B[i + 2] - A[i] - A[i + 1] - A[i + 2] > 18) omb++; }
    return { ms: +t.sort((a, c) => a - c)[12].toFixed(1), chiamate, neri: +neri.toFixed(1), sat: +sat.toFixed(3), ombre: +(100 * omb / (W * H)).toFixed(2), W: window.__CPM_BC1901 || null, foto };
  });
  fs.writeFileSync(new URL(rosso ? 'rosso.jpg' : 'verde.jpg', OUT), Buffer.from(r.foto.split(',')[1], 'base64')); delete r.foto;
  if (pe.length) no('errore di pagina: ' + pe[0]); await ctx.close(); console.log(rosso ? 'rosso' : 'verde', JSON.stringify(r)); return r;
}
try {
  const V = await braccio(false), R = await braccio(true), R2 = await braccio(true), V2 = await braccio(false), mv = Math.min(V.ms, V2.ms), mr = Math.min(R.ms, R2.ms);
  if (!V.W || !(V.W.chiome > 20 && V.W.ombre >= 6)) no('A verde: ' + JSON.stringify(V.W)); if (R.W || R.ombre) no("A rosso: il giro 1901 c'e' ancora");
  if (!(R.neri > 10 && V.neri <= 0.5 * R.neri)) no(`B alberi quasi neri ${V.neri}% contro ${R.neri}%`); if (!(V.sat <= R.sat - 0.05)) no(`C saturazione dell'erba ${V.sat} contro ${R.sat}`);
  if (!(V.ombre >= 0.5)) no(`D ombre di sfondo ${V.ombre}%`); if (!(V.chiamate <= R.chiamate + 1)) no(`E chiamate ${V.chiamate} contro ${R.chiamate}`); if (!(mv <= 1.06 * mr)) no(`E ${mv} ms > 1,06 x ${mr}`);
  console.log(`alberi quasi neri ${V.neri}% contro ${R.neri}% · erba ${V.sat} contro ${R.sat} · ombre ${V.ombre}% · chiamate ${V.chiamate} contro ${R.chiamate} · un disegno ${mv} ms contro ${mr}`);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close(); console.log(ok ? 'bordo-1901: VERDE' : 'bordo-1901: ROSSO'); process.exit(ok ? 0 : 1);
