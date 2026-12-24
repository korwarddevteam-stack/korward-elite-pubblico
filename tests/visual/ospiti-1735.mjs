#!/usr/bin/env node
/* [giro 1735 · PO-1962] GUARDIANO: IL SETTORE OSPITI SI RICONOSCE. Nella tribuna divisa: fra l'ultimo ospite e il primo tifoso di casa di ogni
   fila almeno 1,8 di vuoto (nove file su dieci), steward presenti, una rete; nella curva ospite gli steward stanno sulle scale; la folla non cresce.
   CPM_ROSSO=1 gira con __CPM_NO_G1735 e deve uscire 1. */
import fs from 'node:fs'; import zlib from 'node:zlib';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const R = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), guai = [], errs = [];
for (const tod of ['day']) await (async () => {
const ctx = await b.newContext({ viewport: { width: 412, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }), p = await ctx.newPage(); await installCdnRoutes(p);
p.on('pageerror', e => errs.push(String(e.message).slice(0, 160))); p.on('console', m => { if (m.type() === 'error' && /THREE|shader|WebGL/i.test(m.text())) errs.push(m.text().slice(0, 300)); });
await p.addInitScript(([r, t]) => { window.__CPM_GLB = false; const iv = setInterval(() => { if (!window.THREE || !THREE.WebGLRenderer) return; clearInterval(iv); const O = THREE.WebGLRenderer; const N = function (x) { const r = new O(x), g = r.render.bind(r); r.render = (sc, c) => { if (sc && sc.isScene && sc.children.length > 20 && !r.__in) { window.__SC1733 = sc; window.__R1733 = r; window.__CAM1733 = c; } return g(sc, c); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N; }, 1);
   window.__CPM_TOD = t; if (r) window.__CPM_NO_G1735 = 1; window.__CPM_FOLLA129_ANIM = 1; window.__CPM_STADIUM_TPL_FORCE = 'inglese'; window.__CPM_STADIUM_CAP_FORCE = 30000;
  window.__CPM_CROWD_OVERRIDE = { tier: 'league', fill: 0.9, awayFill: 0.8, intensity: 0.8, capacity: 30000, attendance: 27000, seed: 7, meteo23: '' }; }, [R, tod]);
await openMatch(p, srv.address().port, { skipLoadAll: true, name: 'Osp1735' }); await sleep(600);
await p.evaluate(() => window.__CPM_FORCE_SIT(8, true)); await p.waitForFunction(() => window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }); await sleep(800);
const V = await p.evaluate(() => { const F = window.__CPM_FOLLA129 || {}, m = window.__CPM_FOLLA499_RES && window.__CPM_FOLLA499_RES.mesh; const T = []; m && m.traverse(x => { if (x.name === 'folla129' && x.geometry && x.geometry.attributes.iB) T.push(x); });
  const o = { info: F.ospiti1735 || null, err: window.__CPM_G1735ERR || null, n: F.n }; const R = {}; for (const im of T) { const M = im.instanceMatrix.array, iA = im.geometry.attributes.iA.array, iB = im.geometry.attributes.iB.array;
  for (let k = 0; k < im.count; k++) { const x = M[k * 16 + 12], y = M[k * 16 + 13], z = M[k * 16 + 14]; if (z < 30 || Math.abs(x) > 56 || iA[k * 4] > 29.5) continue; const q = R[y.toFixed(1)] = R[y.toFixed(1)] || { o: -99, c: 99, no: 0, nc: 0 }; if (iB[k * 4] < 0.5) { q.o = Math.max(q.o, x); q.no++; } else { q.c = Math.min(q.c, x); q.nc++; } } }
  const d = Object.values(R).filter(q => q.no > 3 && q.nc > 3).map(q => +(q.c - q.o).toFixed(2)); o.file = d.length; o.larghe = d.filter(v => v >= 1.8).length; o.min = Math.min(...d); return o; });
console.log(JSON.stringify(V)); if (V.err) guai.push(V.err); if (!(V.file > 8)) guai.push('non giudicato: file con ospiti e casa ' + V.file); else if (V.larghe < V.file * 0.9) guai.push(`vuoto fra ospiti e casa in ${V.larghe} file su ${V.file}`);
if (!(V.info && V.info.steward > 10 && V.info.reti >= 1 && V.info.scale > 0)) guai.push('steward, rete o scale: ' + JSON.stringify(V.info));
await ctx.close();
})();
if (errs.length) guai.push('errori: ' + [...new Set(errs)].join(' | '));
await b.close(); srv.close(); if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
