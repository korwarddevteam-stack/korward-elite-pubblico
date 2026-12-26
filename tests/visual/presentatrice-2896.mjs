/* [giro 2896 · PO-3123] GUARDIANO: la presentatrice della Notte dei premi ha gambe nude e decollete', non stivali che sembrano calzettoni.
   Si legge il fotogramma vero del suo corpo, da solo, a luce uniforme, in posa di legame, di fronte e dai due lati:
   - POLPACCIO: pelle su tutta la gamba fra caviglia e ginocchio (quota di punti scuri);
   - PIEDE: scarpa nera in punta e sul tacco, pelle sul collo del piede; niente verde sul tacco;
   - PROFILO: la larghezza della gamba non fa piu' il gradino del bordo dello stivale (salto fra due righe vicine).
   Verde: polpaccio con meno del 2 % di punti scuri, collo del piede pelle, punta scura, gradino < 3 mm. Rosso __CPM_NO_G2896: il polpaccio e' nero.
   CPM_FOTO=<cartella> salva le viste. ~20 s. */
import fs from 'fs';
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const server = await startServer(), port = server.address().port, browser = await launchBrowser();
async function braccio(rosso) {
  const ctx = await browser.newContext({ viewport: { width: 400, height: 400 } }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  await page.addInitScript(r => { if (r) window.__CPM_NO_G2896 = true; }, rosso);
  await page.goto(`http://127.0.0.1:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  const m = await page.evaluate(async () => {
    const T = THREE, g = await loadGLB('./assets/actor-presenter-f.glb'), av = T.SkeletonUtils.clone(g.scene), L = [], v = vestiGala1902(av, 'f', L); const es = v();
    av.traverse(o => { if (!o.isMesh) return; const f = m => new T.MeshBasicMaterial({ map: m.map, skinning: !!o.isSkinnedMesh, side: T.DoubleSide }); if (/_body/.test((o.material && o.material.name) || '')) o.material = f(o.material); else o.visible = false; });
    const S = 700, r = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setSize(S / 2, S); r.outputEncoding = T.sRGBEncoding; r.setClearColor(0x0000ff);
    const sc = new T.Scene(); sc.add(av); av.updateMatrixWorld(true); const bb = new T.Box3(), p = new T.Vector3();
    av.traverse(o => { if (o.isSkinnedMesh && o.visible) for (let i = 0; i < o.geometry.attributes.position.count; i++) { p.fromBufferAttribute(o.geometry.attributes.position, i); o.boneTransform(i, p); p.applyMatrix4(o.matrixWorld); bb.expandByPoint(p); } });
    const H = 0.55, un = (bb.max.y - bb.min.y) / 1.465, out = { es, foto: {} }, x0 = (bb.min.x + bb.max.x) / 2;
    for (const [n, a] of [['fronte', 0], ['sinistra', 1.35], ['destra', -1.35]]) {
      const c = new T.OrthographicCamera(-H * un / 4, H * un / 4, H * un / 2, -H * un / 2, 0.01, 50), q = new T.Vector3(x0 + 0.115 * un, bb.min.y + (H / 2 - 0.02) * un, (bb.min.z + bb.max.z) / 2);
      c.position.set(q.x + Math.sin(a) * 5, q.y, q.z + Math.cos(a) * 5); c.lookAt(q); if (a) c.near = 5 - 0.10 * un; c.far = a ? 5 + 0.10 * un : 50; c.updateProjectionMatrix(); r.render(sc, c);
      const gl = r.getContext(), w = r.domElement.width, h = r.domElement.height, B = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, B);
      const riga = z => { const y = Math.round((z + 0.02) / H * h), R = []; for (let x = 0; x < w; x++) { const k = 4 * (y * w + x), c = [B[k], B[k + 1], B[k + 2]]; if (!(c[2] > 200 && c[0] < 60)) R.push(c); } return R; };
      const lum = c => 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2], quota = (a, b, f) => { let n = 0, t = 0; for (let z = a; z < b; z += 0.004) for (const c of riga(z)) { t++; if (f(c)) n++; } return t ? n / t : -1; };
      let gr = 0; for (let z = 0.33; z < 0.42; z += 0.001) gr = Math.max(gr, Math.abs(riga(z).length - riga(z + 0.003).length) * H / h * 1000);
      out[n] = { scuroPolpaccio: +(100 * quota(0.15, 0.42, c => lum(c) < 70)).toFixed(1), pelleCollo: +(100 * quota(0.07, 0.10, c => lum(c) > 90 && c[0] > c[2] * 1.25)).toFixed(1), scuroBasso: +(100 * quota(0.004, 0.022, c => lum(c) < 70)).toFixed(1), verde: +(100 * quota(0, 0.12, c => c[1] > c[0] + 12)).toFixed(1), gradino: +gr.toFixed(1) };
      out.foto[n] = r.domElement.toDataURL('image/jpeg', 0.92);
    }
    r.dispose(); return out;
  });
  await ctx.close(); return m;
}
const [V, R] = await Promise.all([braccio(false), braccio(true)]); await browser.close(); server.close();
if (process.env.CPM_FOTO) for (const [n, m] of [['verde', V], ['rosso', R]]) for (const k in m.foto) fs.writeFileSync(`${process.env.CPM_FOTO}/${n}-${k}.jpg`, Buffer.from(m.foto[k].split(',')[1], 'base64'));
const viste = ['fronte', 'sinistra', 'destra']; for (const [n, m] of [['VERDE', V], ['ROSSO', R]]) for (const k of viste) console.log(n, k, JSON.stringify(m[k]));
const okV = V.es.saldati2896 > 10 && viste.every(k => V[k].scuroPolpaccio >= 0 && V[k].scuroPolpaccio < 2 && V[k].scuroBasso > 85 && V[k].verde < 1 && V[k].gradino < 3) && V.sinistra.pelleCollo > 40 && V.destra.pelleCollo > 40;
const okR = viste.every(k => R[k].scuroPolpaccio > 60);
console.log(okV && okR ? '✅ PASS — gambe nude e decollete\' nere; senza la correzione tornano gli stivali' : `❌ FAIL verde ${okV} rosso ${okR}`); process.exit(okV && okR ? 0 : 1);
