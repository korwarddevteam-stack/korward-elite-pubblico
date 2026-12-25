/* [giro 2232 · PO-2459] CHI E' PICCOLO NEL QUADRO SI DISEGNA CON LA FORMA LEGGERA, E A OCCHIO NON CAMBIA NIENTE.
   Partita vera, scene gi14 e gi0 ferme alla scelta, stesso fotogramma disegnato piu' volte col disegno principale del gioco (__CPM_DIS1525):
   A · triangoli del fotogramma: col giro acceso al massimo 0,72 (gi14, affollata) e 0,84 (gi0) di quelli col giro spento (__CPM_NO_G2232)
   B · alla taglia del passaggio (corpo alto 165 punti della tela, camera puntata su di lui) i punti che cambiano di piu' di 60/255 nel suo riquadro
       sono al massimo l'1,5 % del riquadro del corpo
   C · un corpo grande (420 punti) resta quello di prima, punto per punto
   D · dopo il disegno ogni maglia ha di nuovo la sua geometria, e non nascono programmi nuovi sulla scheda grafica
   R · lo strumento vede: forzando la forma leggera su un corpo grande l'immagine cambia (C cadrebbe).
   Braccio rosso: CPM_ROSSO=1 lascia spento il giro ovunque: A deve cadere e la prova uscire rossa.
   Stampa anche il tempo di un disegno nei due modi (solo informazione). */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(); let rosso = 0, giudicate = 0; const di = (ok, t) => { giudicate++; if (!ok) rosso++; console.log((ok ? '✅ ' : '❌ ') + t); };
const { page } = await apriPartita780(b, srv.address().port, { name: 'Leggeri', query: { cpmwx: 'sunny' } }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 2 }, prepara: p => p.addInitScript(() => {
  window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'day';
  const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const O = T.WebGLRenderer; const N = function (x) { const r = new O(x); window.__R2232 = r; return r; }; N.prototype = O.prototype; T.WebGLRenderer = N; }, 1); }) });
await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0 && window.__CPM_DIS1525, null, { timeout: 120000 }).catch(() => {}); await sleep(8000);
for (const gi of [14, 0]) {
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi);
  await page.waitForFunction(g => window.__CPM_CURSIT().gi === g && window.__CPM_PHASE() === 'hl_choose', gi, { timeout: 90000 }).catch(() => {}); await sleep(3500);
  const m = await page.evaluate(RS => { try {
    const D = window.__CPM_DIS1525, r = window.__R2232, T = window.THREE, gl = r.getContext(), W = r.domElement.width, H = r.domElement.height, AV = window.__CPM_AV1029().filter(a => a && a.root && a.root.visible && a._cgLodVariants);
    const forma = () => { const L = []; for (const a of AV) a.root.traverse(o => { if (o.isSkinnedMesh) L.push(o.geometry); }); return L; };
    const G0 = forma(); let cam = null; const f = r.render; r.render = function (s, c) { if (c.isPerspectiveCamera) cam = c; return f.call(r, s, c); };
    const modo = (on, px) => { window.__CPM_NO_G2232 = on && !RS ? 0 : 1; window.__CPM_PX2232 = px || null; D(); return r.info.render.triangles; };
    const foto = () => { const p = new Uint8Array(W * H * 4); D(); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, p); return p; };
    const out = { spento: modo(0), prog0: r.info.programs.length, acceso: modo(1), w: { ...window.__CPM_W2232 }, err: window.__CPM_E2232 || null, taglie: [] };
    const tempi = [[], []]; const px1 = new Uint8Array(4); for (let i = 0; i < 24; i++) for (const on of [0, 1]) { window.__CPM_NO_G2232 = on ? 0 : 1; const t = Date.now(); for (let k = 0; k < 2; k++) { D(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px1); } tempi[on].push((Date.now() - t) / 2); } out.ms = tempi.map(x => x.sort((p, q) => p - q)[12]);
    const q0 = cam.quaternion.clone(), f0 = cam.fov, P = AV.filter(a => a._cgLod !== 'lod2').map(a => { const p = new T.Vector3().setFromMatrixPosition(a.root.matrixWorld); p.y += 1; return { p, d: p.distanceTo(cam.position) }; }).filter(x => x.d > 9 && x.p.y > 0).sort((x, y) => x.d - y.d).slice(0, 3);
    const guarda = (x, alto) => { cam.lookAt(x.p); cam.fov = 2 * Math.atan(2.1 * H / (2 * alto * x.d)) * 180 / Math.PI; cam.updateProjectionMatrix(); cam.updateMatrixWorld(true); const n = x.p.clone().project(cam), cx = (n.x + 1) / 2 * W, cy = (n.y + 1) / 2 * H, w = alto * 0.3, h = alto * 0.55;
      return (A, B, s) => { let c = 0, t = 0; for (let j = Math.max(0, cy - h | 0); j < Math.min(H, cy + h); j++) for (let i = Math.max(0, cx - w | 0); i < Math.min(W, cx + w); i++) { const k = (j * W + i) * 4; t++; if (Math.max(Math.abs(A[k] - B[k]), Math.abs(A[k + 1] - B[k + 1]), Math.abs(A[k + 2] - B[k + 2])) > s) c++; } return t ? c / t : -1; }; };
    for (const x of P) { const o = { d: x.d }; let conf = guarda(x, 165); modo(0); const a = foto(); modo(1, [200, 200, 90, 105]); const c = foto(); o.soglia = conf(a, c, 60);
      conf = guarda(x, 420); modo(0); const e = foto(); modo(1); const g = foto(); o.grande = conf(e, g, 0); modo(1, [9e9, 9e9, 9e9, 9e9]); o.forzato = conf(e, foto(), 0); out.taglie.push(o); }
    cam.quaternion.copy(q0); cam.fov = f0; cam.updateProjectionMatrix(); r.render = f; window.__CPM_NO_G2232 = 0; window.__CPM_PX2232 = null;
    const G1 = forma(); out.resa = G0.length === G1.length && G0.every((g, i) => g === G1[i]); out.prog1 = r.info.programs.length; return out; } catch (e) { return { guasto: String(e && e.stack || e).slice(0, 400) }; } }, process.env.CPM_ROSSO === '1');
  if (m.guasto || !m.taglie.length || !m.w) { di(false, `gi${gi} NON GIUDICATA ${JSON.stringify(m).slice(0, 400)}`); continue; }
  const q = m.acceso / m.spento; console.log(`gi${gi}: corpi ${m.w.corpi}, leggeri ${m.w.leggeri}; un disegno ${m.ms[0]} ms spento, ${m.ms[1]} ms acceso`);
  di(q <= (gi === 14 ? 0.72 : 0.84), `A gi${gi} triangoli ${m.spento} → ${m.acceso} (${q.toFixed(2)}, massimo ${gi === 14 ? '0,72' : '0,84'})`);
  const s = Math.max(...m.taglie.map(t => t.soglia)), g = Math.max(...m.taglie.map(t => t.grande)), z = Math.min(...m.taglie.map(t => t.forzato));
  di(m.taglie.every(t => t.soglia >= 0) && s <= 0.015, `B gi${gi} al passaggio (165 punti) cambia ${(s * 100).toFixed(2)} % del riquadro, massimo 1,5 % (${m.taglie.length} corpi)`);
  di(g === 0, `C gi${gi} corpo grande uguale punto per punto (${(g * 100).toFixed(3)} %)`);
  di(m.resa && !m.err && m.prog1 <= m.prog0, `D gi${gi} geometrie rese, programmi ${m.prog0} → ${m.prog1}${m.err ? ' ERRORE ' + m.err : ''}`);
  di(process.env.CPM_ROSSO === '1' || z > 0.01, `R gi${gi} forzando il leggero sul corpo grande cambia ${(z * 100).toFixed(1)} % (cade C)`);
}
await b.close(); srv.close(); console.log(rosso || giudicate < 10 ? `❌ leggeri-2232 ROSSO (${rosso})` : '✅ leggeri-2232 VERDE'); process.exit(rosso || giudicate < 10 ? 1 : 0);
