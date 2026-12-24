#!/usr/bin/env node
/* [giro 1733 · PO-1960] GUARDIANO: FUMO COLORATO E TORCE DEI TELEFONI. Di notte: un gol di casa accende il fumo della curva (testimone oltre 0,8 e
   pixel della curva cambiati), le torce sono sui posti veri (piu' di 100) e si vedono; ognuno costa UN disegno in piu' da acceso e zero da spento;
   nessun errore di shader. Di giorno: nessuna torcia. CPM_ROSSO=1 gira con __CPM_NO_G1733 e deve uscire 1. */
import fs from 'node:fs'; import zlib from 'node:zlib';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const R = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), guai = [], errs = [];
for (const tod of ['night', 'day']) await (async () => {
const ctx = await b.newContext({ viewport: { width: 412, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }), p = await ctx.newPage(); await installCdnRoutes(p);
p.on('pageerror', e => errs.push(String(e.message).slice(0, 160))); p.on('console', m => { if (m.type() === 'error' && /THREE|shader|WebGL/i.test(m.text())) errs.push(m.text().slice(0, 300)); });
await p.addInitScript(([r, t]) => { window.__CPM_GLB = false; const iv = setInterval(() => { if (!window.THREE || !THREE.WebGLRenderer) return; clearInterval(iv); const O = THREE.WebGLRenderer; const N = function (x) { const r = new O(x), g = r.render.bind(r); r.render = (sc, c) => { if (sc && sc.isScene && sc.children.length > 20 && !r.__in) { window.__SC1733 = sc; window.__R1733 = r; window.__CAM1733 = c; } return g(sc, c); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N; }, 1);
   window.__CPM_TOD = t; if (r) window.__CPM_NO_G1733 = 1; window.__CPM_FOLLA129_ANIM = 1; window.__CPM_STADIUM_TPL_FORCE = 'inglese'; window.__CPM_STADIUM_CAP_FORCE = 30000;
  window.__CPM_CROWD_OVERRIDE = { tier: 'league', fill: 0.9, awayFill: 0.8, intensity: 0.8, capacity: 30000, attendance: 27000, seed: 7, meteo23: '' }; }, [R, tod]);
await openMatch(p, srv.address().port, { skipLoadAll: true, name: 'Fumo1733' }); await sleep(600);
const leggi = () => p.evaluate(() => ({ W: window.__CPM_F1733 || {}, err: window.__CPM_F1733ERR || null }));
await p.evaluate(() => window.__CPM_FORCE_SIT(8, true)); await p.waitForFunction(() => window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }); await sleep(2500);
const L = await leggi(); console.log(tod, JSON.stringify(L)); if (L.err) guai.push(tod + ': ' + L.err);
if (tod === 'day') { if (L.W.torce !== 0) guai.push('di giorno ci sono torce (o testimone assente): ' + L.W.torce); await ctx.close(); return; }
if (!(L.W.torce > 100)) guai.push('torce: ' + L.W.torce); if (!(L.W.fonti >= 2)) guai.push('fumogeni: ' + L.W.fonti);
/* lo stesso istante disegnato due volte, con e senza il pezzo: cosi' cambia solo lui */
const px = await p.evaluate(() => { const S = window.__SC1733, R = window.__R1733; if (!S || !R) return null; const cam = window.__CAM1733.clone(); cam.position.set(12, 5, 0); cam.lookAt(60, 9, 0); cam.aspect = 1; cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
  const rt = new THREE.WebGLRenderTarget(512, 512), D = () => { R.setRenderTarget(rt); R.info.reset(); R.render(S, cam); const c = R.info.render.calls, b = new Uint8Array(512 * 512 * 4); R.readRenderTargetPixels(rt, 0, 0, 512, 512, b); R.setRenderTarget(null); return { b, c }; }, out = {};
  for (const [n, nome] of [['fumo', 'fumo1733'], ['torce', 'torce1733']]) { const m = S.getObjectByName(nome); if (!m) { out[n] = null; continue; } const v0 = m.visible, U = m.material.uniforms, a0 = n === 'fumo' ? U.uA.value.clone() : U.uA.value;
    m.visible = false; const A = D(); m.visible = true; if (n === 'fumo') U.uA.value.set(1, 0); else U.uA.value = 1; if (U.uH) U.uH.value = 512; U.uT.value = 7; const B = D(); m.visible = v0; U.uA.value = a0; let k = 0; for (let i = 0; i < A.b.length; i += 4) if (Math.abs(A.b[i] - B.b[i]) + Math.abs(A.b[i + 1] - B.b[i + 1]) + Math.abs(A.b[i + 2] - B.b[i + 2]) > 36) k++; out[n] = { px: +(k / (512 * 512)).toFixed(4), disegni: B.c - A.c }; }
  rt.dispose(); return out; });
console.log('pixel cambiati e disegni in piu\'', JSON.stringify(px)); for (const [n, m] of [['fumo', 0.015], ['torce', 0.004]]) { const q = px && px[n]; if (!q || !(q.px > m)) guai.push(`${n}: non si vede (${JSON.stringify(q)})`); else if (q.disegni !== 1) guai.push(`${n}: ${q.disegni} disegni invece di uno`); }
await p.evaluate(() => window.__CPM_BURST77 && window.__CPM_BURST77(true)); await p.waitForFunction(() => window.__CPM_F1733 && window.__CPM_F1733.fumoMax > 0.8, null, { timeout: 30000 }).catch(() => {}); const G = await leggi(); console.log('gol di casa: fumo', G.W.fumoMax); if (!(G.W.fumoMax > 0.8)) guai.push('gol di casa: niente fumo');
await ctx.close();
})();
if (errs.length) guai.push('errori: ' + [...new Set(errs)].join(' | '));
await b.close(); srv.close(); if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
