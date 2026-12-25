#!/usr/bin/env node
/* [giro 1736 · PO-1963] GUARDIANO: LE GARE CHE CONTANO. Nel derby: bandierone copre-settore nelle due curve e tamburi in prima fila, si stende all'inizio,
   si raccoglie, e torna dopo un gol nella sola curva di chi ha segnato; costa un disegno, copre davvero il settore, e sotto la tela i tifosi stanno bassi.
   Nella gara normale non c'e'. CPM_ROSSO=1 gira con __CPM_NO_G1736 e deve uscire 1. */
import fs from 'node:fs'; import zlib from 'node:zlib';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const R = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), guai = [], errs = [];
for (const tipo of ['derby', 'normale']) await (async () => {
const ctx = await b.newContext({ viewport: { width: 412, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }), p = await ctx.newPage(); await installCdnRoutes(p);
p.on('pageerror', e => errs.push(String(e.message).slice(0, 160))); p.on('console', m => { if (m.type() === 'error' && /THREE|shader|WebGL/i.test(m.text())) errs.push(m.text().slice(0, 300)); });
await p.addInitScript(([r, t]) => { window.__CPM_GLB = false; window.__CPM_NO_G2675 = 1; /* i tamburini veri hanno il loro guardiano */ const iv = setInterval(() => { if (!window.THREE || !THREE.WebGLRenderer) return; clearInterval(iv); const O = THREE.WebGLRenderer; const N = function (x) { const r = new O(x), g = r.render.bind(r); r.render = (sc, c) => { if (sc && sc.isScene && sc.children.length > 20 && !r.__in) { window.__SC1733 = sc; window.__R1733 = r; window.__CAM1733 = c; } return g(sc, c); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N; }, 1);
   window.__CPM_TOD = 'day'; window.__CPM_TIPO206 = t; if (r) window.__CPM_NO_G1736 = 1; window.__CPM_FOLLA129_ANIM = 1; window.__CPM_STADIUM_TPL_FORCE = 'inglese'; window.__CPM_STADIUM_CAP_FORCE = 30000;
  window.__CPM_CROWD_OVERRIDE = { tier: 'league', fill: 0.9, awayFill: 0.8, intensity: 0.6, capacity: 30000, attendance: 27000, seed: 7, meteo23: '' }; }, [R, tipo]);
await openMatch(p, srv.address().port, { skipLoadAll: true, name: 'Copri1736' }); await sleep(600);
const leggi = () => p.evaluate(() => ({ W: window.__CPM_F1736 || null, err: window.__CPM_F1736ERR || null })), att = (f) => p.waitForFunction(f, null, { timeout: 40000 }).then(() => true).catch(() => false);
await p.evaluate(() => window.__CPM_FORCE_SIT(8, true)); await p.waitForFunction(() => window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }); await sleep(1500);
const L = await leggi(); console.log(tipo, JSON.stringify(L)); if (L.err) guai.push(tipo + ': ' + L.err);
if (tipo === 'normale') { if (L.W) guai.push('gara normale: il bandierone non doveva esserci'); await ctx.close(); return; }
if (!L.W || L.W.curve !== 2 || L.W.tamburi !== 8) { guai.push('derby: bandieroni o tamburi mancanti ' + JSON.stringify(L.W)); await ctx.close(); return; }
if (!await att(() => window.__CPM_F1736.ora[0] > 0.98 && window.__CPM_F1736.ora[1] > 0.98)) guai.push("all'inizio il bandierone non si stende");
/* lo stesso istante disegnato con e senza la tela */
const px = await p.evaluate(() => { const S = window.__SC1733, R = window.__R1733; if (!S || !R) return null; const cam = window.__CAM1733.clone(); cam.position.set(12, 5, 0); cam.lookAt(60, 9, 0); cam.aspect = 1; cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
  const rt = new THREE.WebGLRenderTarget(512, 512), D = () => { R.setRenderTarget(rt); R.info.reset(); R.render(S, cam); const c = R.info.render.calls, b = new Uint8Array(512 * 512 * 4); R.readRenderTargetPixels(rt, 0, 0, 512, 512, b); R.setRenderTarget(null); return { b, c }; }, out = {};
  for (const n of ['copri1736', 'tamburi1736']) { const T = []; S.traverse(o => { if (o.name === n) T.push(o); }); const v = T.map(m => m.visible); T.forEach(m => { m.visible = false; }); const A = D(); T.forEach((m, i) => { m.visible = v[i]; }); const B = D(); let k = 0;
    for (let i = 0; i < A.b.length; i += 4) if (Math.abs(A.b[i] - B.b[i]) + Math.abs(A.b[i + 1] - B.b[i + 1]) + Math.abs(A.b[i + 2] - B.b[i + 2]) > 36) k++; out[n] = { px: +(k / (512 * 512)).toFixed(4), disegni: B.c - A.c, mesh: T.length }; }
  rt.dispose(); return out; });
console.log("pixel cambiati e disegni in piu'", JSON.stringify(px)); const c = px && px.copri1736, d = px && px.tamburi1736;
if (!c || !(c.px > 0.05) || c.disegni > 2) guai.push('bandierone: ' + JSON.stringify(c)); if (!d || !(d.px > 0.0003) || d.disegni !== 1) guai.push('tamburi: ' + JSON.stringify(d));
await p.evaluate(() => { window.__CPM_F1736F = [-1, -1]; }); if (!await att(() => window.__CPM_F1736.ora[0] < 0.02 && window.__CPM_F1736.ora[1] < 0.02)) guai.push('il bandierone non si raccoglie');
await p.evaluate(() => { window.__CPM_F1736.max = [0, 0]; window.__CPM_BURST77 && window.__CPM_BURST77(true); }); await att(() => window.__CPM_F1736.max[0] > 0.9); const G = await leggi(); console.log('gol di casa', JSON.stringify(G.W.max));
if (!(G.W.max[0] > 0.9)) guai.push('gol di casa: il bandierone non torna'); if (G.W.max[1] > 0.02) guai.push('gol di casa: si stende anche quello ospite');
await ctx.close();
})();
if (errs.length) guai.push('errori: ' + [...new Set(errs)].join(' | '));
await b.close(); srv.close(); if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
