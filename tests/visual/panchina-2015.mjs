#!/usr/bin/env node
/* [giro 2015 · PO-2242] LA PANCHINA STA COME LE PERSONE. Partita con i corpi accesi, un braccio alla volta sulla stessa scena forzata: si leggono le ossa
   di mister e vice (caviglie, omeri dalla verticale) in cinque momenti e lo sguardo dei dodici seduti. Il taglio fuori quadro della panchina si spegne
   (Frustum.intersectsSphere) perche' li' il corpo non si aggiorna. Soglie fissate dopo la prima misura.
   Verde: caviglie <= 0,34 m, omero piu' aperto <= 26 gradi (misura 20,9; rosso 42), seduti con lo sguardo entro 10 gradi dall'orizzonte. Rosso __CPM_NO_G2015: tutte e tre cadono.
   [giro 2016 · PO-2243] PELLE delle riserve: primo piano del viso disegnato a parte, mediana di rosso meno blu (il gesso e' grigio). Rosso __CPM_NO_G2016. */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser();
async function braccio(rosso) {
  const c = await b.newContext({ viewport: { width: 412, height: 915 }, serviceWorkers: 'block' }); await installCdnRoutes(c); const p = await c.newPage(); const err = []; p.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await p.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G2015 = window.__CPM_NO_G2016 = true; const t = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer || !T.Frustum) return; clearInterval(t); T.Frustum.prototype.intersectsSphere = () => true;
    const O = T.WebGLRenderer, N = function (a) { const x = new O(a), f = x.render; x.render = function (s, k) { if (!x.getRenderTarget()) { window.__S2015 = s; window.__R2015 = [x, f]; } return f.call(x, s, k); }; return x; }; N.prototype = O.prototype; T.WebGLRenderer = N; }, 1); }, rosso);
  await openMatch(p, srv.address().port, { skipLoadAll: true, name: 'Vairo' }); await sleep(2500); await p.evaluate(() => window.__CPM_FORCE_SIT(4, true));
  await p.waitForFunction(() => window.__CPM_BENCH293 && window.__CPM_BENCH293.corpi >= 14, null, { timeout: 90000 }); await sleep(2500);
  const giri = []; for (let i = 0; i < 5; i++) { giri.push(await p.evaluate(() => { const V = () => new THREE.Vector3(), staff = [], seduti = []; const seen = new Set();
    window.__S2015.traverse(o => { if (!o.isBone || o.name !== 'pelvis') return; let v = o; while (v.parent && v.parent.parent !== window.__S2015) v = v.parent; if (seen.has(v)) return; seen.add(v); const w = v.getWorldPosition(V()); if (!(w.z < -34) || Math.abs(w.x) > 25) return;
      const B = {}; v.traverse(q => { if (q.isBone && !B[q.name]) B[q.name] = q; }); const P = n => B[n].getWorldPosition(V()); let ab = false; v.traverse(q => { if (q.userData && q.userData.abito573) ab = q.userData; });
      if (ab) { const d = P('foot_l').sub(P('foot_r')); d.y = 0; const om = ['l', 'r'].map(s => { const u = P('lowerarm_' + s).sub(P('upperarm_' + s)).normalize(); return Math.acos(-u.y) * 180 / Math.PI; }); staff.push({ cav: d.length() / 0.9, om: Math.max(...om) }); }
      else { const vis = v.children[0]; const s = typeof sguardo564 === 'function' ? sguardo564(vis, v) : null; if (s != null) seduti.push(s); } }); return { staff, seduti }; })); await sleep(900); }
  const pelle = await p.evaluate(() => { const [r, f] = window.__R2015, S = window.__S2015, out = [], rt = new THREE.WebGLRenderTarget(48, 48); rt.texture.encoding = THREE.sRGBEncoding; const seen = new Set(), teste = [];
    S.traverse(o => { if (!o.isBone || o.name !== 'head') return; let v = o; while (v.parent && v.parent !== S) v = v.parent; if (seen.has(v)) return; seen.add(v); const w = o.getWorldPosition(new THREE.Vector3()); if (!(w.z < -34) || Math.abs(w.x) > 25) return; let ab = false; v.traverse(q => { if (q.userData && q.userData.abito573) ab = true; }); if (!ab) teste.push(w); });
    for (const w of teste) { const k = new THREE.PerspectiveCamera(10, 1, 0.05, 1.2); k.position.set(w.x, w.y + 0.06, w.z + 0.75); k.lookAt(w.x, w.y + 0.05, w.z); k.updateMatrixWorld(true); r.setRenderTarget(rt); f.call(r, S, k); const u = new Uint8Array(48 * 48 * 4); r.readRenderTargetPixels(rt, 0, 0, 48, 48, u); r.setRenderTarget(null); const d = []; for (let i = 0; i < u.length; i += 4) d.push(u[i] - u[i + 2]); d.sort((a, b) => a - b); out.push(d[d.length >> 1]); }
    return out.sort((a, b) => a - b); });
  await c.close(); const st = giri.flatMap(g => g.staff), se = giri[0].seduti; return { n: giri[0].staff.length, cav: Math.max(...st.map(x => x.cav)), om: Math.max(...st.map(x => x.om)), ns: se.length, sg: Math.max(...se.map(Math.abs)), pelle, err }; }
const [v, r] = await Promise.all([braccio(false), braccio(true)]); await b.close(); srv.close();
const riga = (n, x) => console.log(`${n}: staff ${x.n} · caviglie ${x.cav.toFixed(3)} m · omero ${x.om.toFixed(1)} gradi · seduti ${x.ns} · sguardo fuori dall'orizzonte ${x.sg.toFixed(1)} gradi · pelle (rosso-blu) ${x.pelle.join(' ')} · errori ${x.err.length}`); riga('verde', v); riga('rosso', r);
const ko = []; if (v.n < 4 || v.ns < 10) ko.push('verde: non giudicato'); if (v.cav > 0.34) ko.push('verde: gambe larghe'); if (v.om > 26) ko.push('verde: braccia larghe'); if (v.sg > 10) ko.push('verde: seduti che guardano per terra'); if (v.pelle.length < 10 || v.pelle[0] < 50) ko.push('verde: visi di gesso'); if (v.err.length) ko.push('verde: errori ' + v.err[0]);
if (!(r.cav > 0.40 && r.om > 34 && r.sg > 15 && r.pelle[r.pelle.length - 1] < 40)) ko.push('rosso: non cade'); console.log(ko.length ? '❌ panchina-2015 ' + ko.join(' · ') : '✅ panchina-2015'); process.exit(ko.length ? 1 : 0);
