#!/usr/bin/env node
/* [giro 1900 · PO-2127, Antonio 24/12 «spingi tanto sulla grafica» e «Spingi anche sul miglioramento delle prestazioni!»] GUARDIANO: PULLMAN E AEREO, SECONDA PASSATA.
   Le due scene montate vere a 384 x 758, a fine ripresa, verde e rosso (window.__CPM_NO_G1900) alternati V-R-R-V, una pagina per volta. Misure:
   (A) testimone __CPM_V1900 presente solo nel verde; (B) il velo delle luci riflesse schiarisce una quota del quadro, misurata sullo stesso fotogramma con e senza velo;
   (C) pullman: la ripresa finisce piu' vicina al muso; aereo: il nome del club sulla fusoliera e' piu' largo a schermo; (D) COSTO: chiamate non piu' del rosso e tempo di un disegno
   (mediana di 25, letto fino in fondo con readPixels, giro migliore dei due) entro x1,05 del rosso (misurato 0,89 e 0,90). Foto in out/viaggi-1900/. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SCENE as Z } from './zfight-scene-1241.mjs';
const OUT = new URL('./out/viaggi-1900/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const PUNTO = { pullman: [-6.4, 1.6, -6.6], aereo: null };
const srv = await startServer(), b = await launchBrowser(); let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
async function braccio(n, rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, deviceScaleFactor: 1.5 }), page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G1900 = 1; }, rosso);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(400);
  await page.evaluate(([c, p]) => {
    const Or = THREE.WebGLRenderer; THREE.WebGLRenderer = function (o) { const r = new Or(o), R = r.render.bind(r); r.render = (s, k) => { if (k.isPerspectiveCamera && s.isScene) window.__SC = [s, k, r, R]; return R(s, k); }; return r; };
    const C = (0, eval)(c); document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;left:0;right:0;top:0;height:758px'; document.body.appendChild(el);
    const f = () => {}; ReactDOM.createRoot(el).render(React.createElement(C, { ...p, onDone: f, onClose: f, onFine: f, onChiudi: f }));
  }, Z[n]);
  await page.waitForFunction(() => window.__SC, null, { timeout: 60000 });
  /* fine ripresa: la camera e' ferma da un secondo (mai un tempo fisso) */
  await page.waitForFunction(() => { const k = window.__SC[1].position, a = window.__U1900 = window.__U1900 || { p: k.clone(), t: performance.now(), m: 0 }; if (k.distanceTo(a.p) > 0.02) { a.p = k.clone(); a.t = performance.now(); a.m = 1; } return a.m && performance.now() - a.t > 1000; }, null, { timeout: 60000, polling: 150 }).catch(() => no(`${n}: la camera non si ferma mai`));
  const r = await page.evaluate(P => {
    const [s, k, r, R] = window.__SC, G = r.getContext(), v = s.getObjectByName('bagnato1900'), px = new Uint8Array(4), t = [];
    for (let i = 0; i < 25; i++) { const t0 = performance.now(); R(s, k); G.readPixels(0, 0, 1, 1, G.RGBA, G.UNSIGNED_BYTE, px); t.push(performance.now() - t0); }
    const chiamate = r.info.render.calls, foto = r.domElement.toDataURL('image/jpeg', .85), W = G.drawingBufferWidth, H = G.drawingBufferHeight, leggi = () => { R(s, k); const a = new Uint8Array(W * H * 4); G.readPixels(0, 0, W, H, G.RGBA, G.UNSIGNED_BYTE, a); return a; };
    /* larghezza a schermo del nome sulla fusoliera, lato della camera */
    let nome = 0; s.traverse(o => { const g = o.geometry && o.geometry.parameters; if (!g || g.width !== 13 || g.height !== 1.24) return; const q = [-6.5, 6.5].map(x => o.localToWorld(new THREE.Vector3(x, 0, 0)).project(k)); if (Math.sign(o.position.z) === Math.sign(k.position.z)) nome = Math.round(Math.hypot((q[0].x - q[1].x) * 192, (q[0].y - q[1].y) * 379)); });
    let velo = 0; if (v) { const a = leggi(); v.visible = false; const c = leggi(); v.visible = true; let q = 0; for (let i = 0; i < a.length; i += 4) if (a[i] + a[i + 1] + a[i + 2] - c[i] - c[i + 1] - c[i + 2] > 18) q++; velo = +(100 * q / (W * H)).toFixed(2); }
    return { ms: +t.sort((a, c) => a - c)[12].toFixed(1), chiamate, velo, dist: P ? +k.position.distanceTo(new THREE.Vector3(...P)).toFixed(2) : null, nome: P ? null : nome, W: window.__CPM_V1900 || null, foto };
  }, PUNTO[n]);
  fs.writeFileSync(new URL(`${n}-${rosso ? 'rosso' : 'verde'}.jpg`, OUT), Buffer.from(r.foto.split(',')[1], 'base64')); delete r.foto;
  if (pe.length) no(`${n} errore di pagina: ${pe[0]}`); await ctx.close(); console.log(n, rosso ? 'rosso' : 'verde', JSON.stringify(r)); return r;
}
try {
  for (const n of (process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['pullman', 'aereo'])) {
    const V = await braccio(n, false), R = await braccio(n, true), R2 = await braccio(n, true), V2 = await braccio(n, false), mv = Math.min(V.ms, V2.ms), mr = Math.min(R.ms, R2.ms);
    if (!V.W || V.W.scena !== n || !(V.W.opachi > 3)) no(`A ${n} verde: ${JSON.stringify(V.W)}`); if (R.W || R.velo) no(`A ${n} rosso: il giro 1900 c'e' ancora`);
    if (!(V.velo >= 3)) no(`B ${n}: il velo schiarisce ${V.velo}% del quadro (minimo 3)`);
    if (n === 'pullman' ? !(V.dist <= 0.85 * R.dist) : !(V.nome >= 1.25 * R.nome)) no(`C ${n}: distanza ${V.dist} contro ${R.dist}, nome ${V.nome} contro ${R.nome} px`);
    if (!(V.chiamate <= R.chiamate)) no(`D ${n}: chiamate ${V.chiamate} > ${R.chiamate}`); if (!(mv <= 1.05 * mr)) no(`D ${n}: ${mv} ms > 1,05 x ${mr}`);
    console.log(`${n}: velo ${V.velo}% · distanza ${V.dist} contro ${R.dist} · nome ${V.nome} contro ${R.nome} px · chiamate ${V.chiamate} contro ${R.chiamate} · un disegno ${mv} ms contro ${mr}`);
  }
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close(); console.log(ok ? 'viaggi-1900: VERDE' : 'viaggi-1900: ROSSO'); process.exit(ok ? 0 : 1);
