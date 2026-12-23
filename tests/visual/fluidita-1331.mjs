#!/usr/bin/env node
/* [giro 1331 · PO-1558 «fluidita' degli highlights a processore x2/x4»] GUARDIANO: UN CORPO NASCOSTO NON SI RICALCOLA (dorme1331, src/12).
   Banco, corpi accesi, punizione dalla fascia (gi14) in fase di scelta, pagina nuova per braccio.
   Misura: tempo di scene.updateMatrixWorld per fotogramma (3 s, processore pieno) e nodi della scena contro nodi davvero visibili.
   Prova di correttezza (verde): (1) cambio di dettaglio forzato su un corpo (activate del lod runtime): le ossa della versione appena
   mostrata hanno, nello STESSO istante, la matrice che darebbe un ricalcolo completo; (2) un ramo nascosto spostato e rimostrato: scarto stampato, non giudicato. CPM_SENZA_SETTER=1 arma __CPM_NO_G1331S nel
   verde (niente ricalcolo al riapparire): lo scarto del cambio di dettaglio sale a ~75 e il verde cade.
   VERDE: almeno 22 rami dormienti, matrice del fotogramma <= 0,6 x rosso, (1) con scarto < 1e-4, nessun errore di pagina.
   ROSSO window.__CPM_NO_G1331: nessun ramo dormiente. CPM_ROSSO1331=1 giudica solo il rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const prepara = async p => { await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'night'; if (r === true) window.__CPM_NO_G1331 = 1; if (r === 'S') window.__CPM_NO_G1331S = 1;
    const iv = setInterval(() => { if (!window.THREE || !THREE.WebGLRenderer) return; clearInterval(iv); const O = THREE.WebGLRenderer; const N = function (o) { const x = new O(o); const R = x.render.bind(x); x.render = (sc, c) => { if (sc && sc.isScene && sc.children.length > 20) window.__SC1331 = sc; return R(sc, c); }; return x; }; N.prototype = O.prototype; THREE.WebGLRenderer = N; }, 5); }, rosso === false && process.env.CPM_SENZA_SETTER ? 'S' : rosso); };
  const { page } = await apriPartita780(b, port, { name: 'Flu1331' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
  await page.evaluate(() => window.__CPM_FORCE_SIT(14, true));
  await page.waitForFunction(() => { try { return window.__CPM_CURSIT().gi === 14 && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, null, { timeout: 90000 }).catch(() => {});
  await sleep(4000);
  const R = await page.evaluate(async () => {
    const S = window.__SC1331; if (!S) return { errore: 'scena non trovata' };
    let n = 0, eff = 0; S.traverse(() => n++); const vis = o => { if (!o.visible) return; eff++; o.children.forEach(vis); }; vis(S);
    const U = S.updateMatrixWorld; let c = 0, ms = 0, f = 0; S.updateMatrixWorld = function (x) { const a = performance.now(); c++; try { return U.call(this, x); } finally { ms += performance.now() - a; } };
    await new Promise(r => { const t0 = performance.now(); const st = () => { f++; if (performance.now() - t0 < 3000) requestAnimationFrame(st); else r(); }; requestAnimationFrame(st); });
    S.updateMatrixWorld = U;
    const P = THREE.Object3D.prototype.updateMatrixWorld, diff = (a, bb) => Math.max(...a.elements.map((x, i) => Math.abs(x - bb.elements[i])));
    const ossa = o => { const L = []; o.traverse(x => { if (x.isBone && L.length < 40) L.push(x); }); return L; };
    const scarto = (root, osso) => { const L = ossa(osso), prima = L.map(x => x.matrixWorld.clone()); P.call(root, true); return Math.max(0, ...L.map((x, i) => diff(prima[i], x.matrixWorld))); };
    const av = (typeof window.__CPM_AV1029 === 'function' ? window.__CPM_AV1029() : []).filter(a => a && a.root && a.root.visible && a._cgLodVariants && !a._isHero);
    const frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    let lod = null; const RT = window.__CPM_CGTRADER_LOD_RUNTIME;
    for (const a of av) { const k = Object.keys(a._cgLodVariants).find(x => x !== a._cgLod && a._cgLodVariants[x] && a._cgLodVariants[x].visualRoot); if (!k || !RT) continue;
      a.root.position.x += 0.7; for (let i = 0; i < 4; i++) await frame();
      const ok = RT.activate(a, k, 'prova1331'); if (ok) lod = scarto(a.root, a._cgLodVariants[k].visualRoot); a.root.position.x -= 0.7; if (ok) break; }
    let nasc = null; const cnt = o => { let k = 0; o.traverse(() => k++); return k; }; const m = S.children.find(c => !c.visible && c.isGroup && cnt(c) >= 80 && cnt(c) <= 200);
    if (m) { m.position.z += 1.3; for (let i = 0; i < 4; i++) await frame(); m.visible = true; nasc = scarto(m, m); m.visible = false; m.position.z -= 1.3; }
    return { nodi: n, visibili: eff, msFot: +(ms / Math.max(1, f)).toFixed(2), chiamate: +(c / Math.max(1, f)).toFixed(2), D: window.__CPM_D1331 || null, lod, nasc };
  });
  await page.close(); return { rosso, ...R, pageerror: pe };
}
const V = await braccio(false), Rr = await braccio(true);
await b.close(); srv.close();
console.log(JSON.stringify({ verde: V, rosso: Rr }));
const okV = V.D && V.D.rami >= 22 && V.msFot <= 0.6 * Rr.msFot && V.lod != null && V.lod < 1e-4 && V.pageerror.length === 0;
const okR = !Rr.D && Rr.pageerror.length === 0;
console.log(`fluidita-1331: verde ${okV ? '✅' : '❌'} (matrici ${V.msFot} ms a fotogramma, ${V.D && V.D.rami} rami dormienti, scarto cambio lod ${V.lod}, rimostrato ${V.nasc}) · rosso ${okR ? '✅' : '❌'} (${Rr.msFot} ms, nodi ${Rr.nodi} visibili ${Rr.visibili})`);
const esito = process.env.CPM_ROSSO1331 ? okR : okV && okR;
console.log(esito ? '✅ PASS fluidita-1331' : '❌ FAIL fluidita-1331'); process.exit(esito ? 0 : 1);
