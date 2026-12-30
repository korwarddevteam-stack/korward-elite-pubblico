#!/usr/bin/env node
/* [giro 3907 · PO-4134] GUARDIANO «all'arrivo e alla presentazione c'e' il pubblico della partita, mai quello dipinto». Antonio 30/12: «Spettatori non conformi»,
   «I tifosi devono essere uguali a quelli della partita» (foto: mezzi busti quadrati e sedili vuoti = la folla dipinta di riserva).
   A · scena normale: corpi 3D, almeno 15.000 tifosi, tifosi/posti entro 0,04 dal riempimento scritto sulla schermata
   B · telefono che non disegna le istanze (__CPM_G225_NODRAW=1): stessi tifosi, folla intera, il quadro cambia con la folla accesa; mai dipinti
   C · lettura della scheda grafica rotta (readPixels a zero): si tiene la folla della partita
   D · neppure la folla intera si disegna (NODRAW=2): solo qui i dipinti
   rosso (__CPM_NO_G3907, col caso B): dipinti = la foto di Antonio. Una pagina per caso, due alla volta. Uso: node tifosi-3907.mjs */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(); const err = [], out = {};
const CASI = { A: {}, B: { __CPM_G225_NODRAW: 1 }, C: { LETTURA0: 1 }, D: { __CPM_G225_NODRAW: 2 }, rosso: { __CPM_G225_NODRAW: 1, __CPM_NO_G3907: 1 } };
async function caso(k) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, serviceWorkers: 'block' }), p = await ctx.newPage(); await installCdnRoutes(p); p.on('pageerror', e => err.push(k + ': ' + String(e.message).slice(0, 160)));
  await p.addInitScript(f => { window.__CPM_GLB = true; window.__CPM_FOLLA499 = '3d'; for (const q in f) window[q] = f[q]; }, CASI[k]);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
  await p.evaluate(() => { if (window.LETTURA0) { const O = THREE.WebGLRenderer, N = function (o) { const r = new O(o); r.readRenderTargetPixels = () => {}; return r; }; N.prototype = O.prototype; for (const q of Object.keys(O)) N[q] = O[q]; THREE.WebGLRenderer = N; }
    document.getElementById('root').style.display = 'none'; const e = document.createElement('div'); e.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(e); const club = CLUBS.find(c => c.id === 'mun');
    ReactDOM.createRoot(e).render(React.createElement(ClubPresentationScreen, { club, contractType: 'trasferimento definitivo', playerName: 'Prova Arrivo', player: { name: 'Prova Arrivo', season: 4, ovr: 93, popularity: 95, jerseyNum: 9, avatarId: 3, club }, onContinue() {} })); });
  await p.waitForFunction(() => window.__CPM_PRES225, null, { timeout: 100000 }).catch(() => {}); await sleep(1500);
  out[k] = await p.evaluate(() => { const W = window.__CPM_PRES225; if (!W) return null; const F = window.__CPM_FOLLA129 || {}, P = window.__CPM_PRES2559 || {}; let mesh = 0; window.__CPM_PRES_SCENE.traverse(o => { if (o.name === 'folla129') mesh += o.isInstancedMesh ? o.count : 1; });
    return { tifo: W.tifo, forma: W.forma, n: W.sagome, px: W.provaPx, via: W.via3907, intera: !!F.intera3907, mesh, ratio: F.ratio, riemp: P.riemp && P.riemp.ovest, dipinti: (window.__CPM_PRES192 || {}).dipinti }; });
  console.log('  ' + k + ' ' + JSON.stringify(out[k])); await ctx.close(); }
const coda = (process.env.CPM_SOLO || Object.keys(CASI).join()).split(','); await Promise.all([0, 1].map(async () => { while (coda.length) { const k = coda.shift(); try { await caso(k); } catch (e) { out[k] = null; console.log('  ' + k + ' ' + e.message); } } }));
await b.close(); srv.close(); const g = [], { A, B, C, D, rosso: R } = out, ok = (c, t) => { if (!c) g.push(t); };
if ('A' in out) ok(A && A.tifo === 'sagome' && A.forma === '3d' && A.n >= 15000 && A.mesh === A.n && A.px > 0 && Math.abs(A.ratio - A.riemp) <= 0.04, 'A · non e\' la folla 3D della partita, o gli spalti non sono pieni quanto il numero scritto');
if ('B' in out) ok(B && B.tifo === 'sagome' && B.intera && B.n >= 15000 && B.mesh === 1 && B.px > 100, 'B · senza istanze il pubblico della partita non resta');
if ('C' in out) ok(C && C.tifo === 'sagome' && C.forma === '3d' && C.px === -1, 'C · una lettura rotta butta via la folla');
if ('D' in out) ok(D && D.tifo === 'dipinti' && D.dipinti >= 1000, 'D · spalti vuoti');
if ('rosso' in out) ok(R && R.tifo === 'dipinti', 'rosso · non separa');
ok(!err.length, 'errori di pagina: ' + err.join(' | '));
for (const x of g) console.log('  ✗ ' + x); console.log(g.length ? '❌ tifosi-3907' : '✅ tifosi-3907: il pubblico e\' quello della partita, i dipinti solo se nient\'altro si disegna'); process.exit(g.length ? 1 : 0);
