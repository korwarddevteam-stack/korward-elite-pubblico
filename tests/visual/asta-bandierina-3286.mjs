/* [giro 3286 · PO-3513] LA BANDIERINA DEL TIFOSO HA L'ASTA. Il telo comincia 20 cm oltre il pugno e senza asta stava per aria, staccato dalla mano:
   si vedeva all'arrivo del pullman, dove i tifosi sono in primo piano.
   COME MISURA: monta l'arrivo del pullman coi tifosi 3D, prende uno per volta fino a sei tifosi con la bandierina e disegna da vicino, su fondo nero e di fronte,
   solo la sua bandierina e poi solo il suo corpo. Vuoto = pixel piu' vicini fra i due disegni, diviso l'altezza del tifoso.
   VERDE  bandierina e corpo si toccano in tutti (vuoto sotto MAXV) · ROSSO (__CPM_NO_G3286) il telo resta staccato in tutti (vuoto oltre MINR).
   Uso: node asta-bandierina-3286.mjs. Uscita 0 = verde. */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
import { SCENE } from './zfight-scene-1241.mjs';
const MAXV = 0.012, MINR = 0.03;
async function braccio(b, url, rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(o => Object.assign(window, o), { __CPM_GLB: true, __CPM_G2794: 1, __CPM_SCENE2569: 1, ...(rosso ? { __CPM_NO_G3286: 1 } : {}) });
  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => { try { return typeof buildFolla129 === 'function' && typeof Pullman1020 === 'function' && document.getElementById('root').children.length > 0; } catch (e) { return false; } }, null, { timeout: 60000 });
  await page.evaluate(([c, p]) => { document.getElementById('root').style.display = 'none'; const B = window.buildFolla129; window.__F3286 = []; window.buildFolla129 = function (s, pl, o) { const r = B.call(this, s, pl, { ...o, forma: '3d' }); window.__F3286.push(r); return r; };
    const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;z-index:9999'; document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(eval(c), p)); }, SCENE.pullman.slice(0, 2));
  await page.waitForFunction(() => window.__F3286.length > 0, null, { timeout: 60000 }); await page.waitForTimeout(1500);
  const R = await page.evaluate(() => {
    const S = 320, re = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true }); re.setSize(S, S); re.setPixelRatio(1); re.setClearColor(0, 1);
    const cv = document.createElement('canvas'); cv.width = cv.height = S; const x2 = cv.getContext('2d', { willReadFrequently: true }), out = [];
    const un = (im, i) => { const g = im.geometry.clone(); for (const k of ['iA', 'iB', 'iC', 'cSh', 'cSk', 'cHa', 'cAu']) { const a = g.attributes[k]; for (let c = 0; c < a.itemSize; c++) a.array[c] = a.array[i * a.itemSize + c]; }
      const m = new THREE.InstancedMesh(g, im.material, 1), M = new THREE.Matrix4(); im.getMatrixAt(i, M); m.setMatrixAt(0, M); m.frustumCulled = false; return m; };
    const foto = (m, cam) => { const s = new THREE.Scene(); s.add(new THREE.AmbientLight(0xffffff, 2)); s.add(m); re.render(s, cam); x2.drawImage(re.domElement, 0, 0); const d = x2.getImageData(0, 0, S, S).data, P = []; for (let k = 0; k < S * S; k++) if (d[k * 4] + d[k * 4 + 1] + d[k * 4 + 2] > 24) P.push([k % S, (k / S) | 0]); return P; };
    for (const f of window.__F3286) { const acc = [], corpi = []; (f.mesh || f.im).traverse(o => { if (o.name === 'folla499-acc') acc.push(o); if (o.name === 'folla129') corpi.push(o); });
      for (const a of acc) for (let i = 0; i < a.count && out.length < 6; i++) { const va = a.geometry.attributes.iA.array[i * 4]; if (va < 21.5 || va > 23.5) continue;
        const M = new THREE.Matrix4(), N = new THREE.Matrix4(), p = new THREE.Vector3(); a.getMatrixAt(i, M); p.setFromMatrixPosition(M); let c = null;
        for (const q of corpi) for (let j = 0; j < q.count && !c; j++) { q.getMatrixAt(j, N); if (N.elements.every((v, k) => Math.abs(v - M.elements[k]) < 1e-4)) c = un(q, j); } if (!c) continue;
        const z = new THREE.Vector3(M.elements[8], 0, M.elements[10]).normalize(), cam = new THREE.PerspectiveCamera(40, 1, 0.1, 50); cam.position.copy(p).addScaledVector(z, 4.6); cam.position.y = p.y + 1.35; cam.lookAt(p.x, p.y + 1.35, p.z); cam.updateMatrixWorld(true);
        const B = foto(un(a, i), cam), C = foto(c, cam); if (!B.length || !C.length) { out.push(null); continue; }
        let mn = 1e9; for (const u of B) for (let k = 0; k < C.length; k += 2) { const d = (u[0] - C[k][0]) ** 2 + (u[1] - C[k][1]) ** 2; if (d < mn) mn = d; } const Y = C.map(u => u[1]); let y0 = 1e9, y1 = 0; for (const y of Y) { if (y < y0) y0 = y; if (y > y1) y1 = y; }
        out.push([+(Math.max(0, Math.sqrt(mn) - 1) / (y1 - y0)).toFixed(3), B.length]); } }
    return out; });
  await ctx.close(); console.log(`  ${rosso ? 'rosso' : 'verde'} vuoto/pixel per bandierina ${JSON.stringify(R)}`); return R;
}
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser(); let v = [], r = [];
try { [v, r] = await Promise.all([braccio(b, url, false), braccio(b, url, true)]); } catch (e) { console.log('errore', String(e && e.message || e).slice(0, 300)); } await b.close(); srv.close();
if (v.length < 3 || v.length !== r.length || [...v, ...r].some(x => !x)) { console.log('❌ asta-bandierina-3286: NON GIUDICATO (meno di tre bandierine)'); process.exit(1); }
const mv = Math.max(...v.map(x => x[0])), mr = Math.min(...r.map(x => x[0])), si = mv <= MAXV && mr >= MINR;
console.log(`${si ? '✅' : '❌'} asta-bandierina-3286: vuoto fra pugno e bandierina (altezze di tifoso), verde al massimo ${mv} · rosso almeno ${mr} (${v.length} tifosi)`); process.exit(si ? 0 : 1);
