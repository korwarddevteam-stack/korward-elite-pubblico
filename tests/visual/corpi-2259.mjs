#!/usr/bin/env node
/* [giro 2259 · PO-2486] SONDA (non guardiano): QUANTO PESANO I CORPI IN PARTITA. Telefono 412x915, corpi accesi, processore rallentato 4 volte come budget-1631.
   Per ogni fotogramma di lettura e di conclusione: triangoli in tutto e dei corpi (disegno a schermo e mappa delle ombre), corpi nel quadro, triangoli di un corpo per
   distanza a parita' di ottica (distanza x tan(mezza ottica)); e i millisecondi JS spesi in animazioni (mixer), ossa e chiamate di disegno dei corpi contro il fotogramma intero.
   Uso: CPM_GI=14,50 [CPM_CPU=4] [CPM_TOD=day] [CPM_FLAGS=__CPM_NO_G...] node corpi-2259.mjs */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const E = process.env, GI = (E.CPM_GI || '14,50').split(',').map(Number), CPU = +(E.CPM_CPU || 4), srv = await startServer(), b = await launchBrowser();
const prepara = p => p.addInitScript(([tod, fl]) => { for (const k of fl) window[k] = 1; window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = tod; window.__CPM_NO_ESIT2112 = 1;
  const Z = window.__Z = { on: false, F: [], c: null }, ora = () => performance.now();
  const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const O = T.WebGLRenderer;
    const spia = (P, n, k) => { const f = P[n]; P[n] = function (...a) { const c = Z.c; if (!c) return f.apply(this, a); const t = ora(); try { return f.apply(this, a); } finally { c[k] += ora() - t; } }; };
    spia(T.AnimationMixer.prototype, 'update', 'mix'); spia(T.Skeleton.prototype, 'update', 'ossa');
    const N = function (x) { const r = new O(x), Q = r.renderBufferDirect; r.renderBufferDirect = function (cam, sc, g, m, o, gr) { const c = Z.c; if (!c) return Q.call(r, cam, sc, g, m, o, gr); const a = r.info.render.triangles, t = ora(); Q.call(r, cam, sc, g, m, o, gr); const n = r.info.render.triangles - a; c.tri += n; c.call++;
      if (o.isSkinnedMesh) { c.dis += ora() - t; c.callC++; if (!cam.isPerspectiveCamera) { c.omb += n; return; } c.corpi += n; const e = o.skeleton.bones[0].matrixWorld.elements, p = cam.matrixWorld.elements, d = Math.hypot(e[12] - p[12], e[13] - p[13], e[14] - p[14]) * Math.tan(cam.fov * Math.PI / 360), q = c.K.get(o.skeleton) || { d, n: 0 }; q.n += n; c.K.set(o.skeleton, q); } }; return r; };
    N.prototype = O.prototype; T.WebGLRenderer = N; }, 5);
  const RAF = window.requestAnimationFrame.bind(window); let ts0 = -1; window.requestAnimationFrame = cb => RAF(ts => { if (!Z.on) { Z.c = null; return cb(ts); } if (ts !== ts0) { ts0 = ts; Z.c = { js: 0, tri: 0, corpi: 0, omb: 0, call: 0, callC: 0, mix: 0, ossa: 0, dis: 0, K: new Map() }; Z.F.push(Z.c); } const t = ora(); try { cb(ts); } finally { Z.c.js += ora() - t; } }); }, [E.CPM_TOD || 'day', (E.CPM_FLAGS || '').split(',').filter(Boolean)]);
const { page } = await apriPartita780(b, srv.address().port, { name: 'Corpi2259', query: { cpmwx: 'sunny' } }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160))); const cdp = await page.context().newCDPSession(page);
await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
const coda = async () => { let ok = 0; for (let i = 0; i < 240 && ok < 6; i++) { ok = (await page.evaluate(() => { try { return _MCQ496.length; } catch (e) { return 0; } })) === 0 ? ok + 1 : 0; await sleep(500); } };
const via = () => page.evaluate(() => { const Z = window.__Z; Z.F = []; Z.on = true; });
const leggi = () => page.evaluate(() => { const Z = window.__Z; Z.on = false; const F = Z.F.filter(c => c.tri > 0), q = (k, p) => { const a = F.map(k).sort((x, y) => x - y); return a.length ? +a[Math.min(a.length - 1, Math.floor(a.length * p))].toFixed(1) : null; }, T = k => [q(k, .5), q(k, .9), q(k, 1)];
  const B = [2, 4, 7, 11, 16, 1e9], D = B.map(() => []); for (const c of F) for (const v of c.K.values()) D[B.findIndex(x => v.d < x)].push(v.n); const med = a => { a.sort((x, y) => x - y); return a.length ? a[a.length >> 1] + ' (' + a.length + ')' : '-'; };
  return { fot: F.length, triangoli: T(c => c.tri), corpi: T(c => c.corpi), ombre: T(c => c.omb), quanti: T(c => c.K.size), chiamate: q(c => c.call, .5), chiamateCorpi: q(c => c.callC, .5), ms: { js: q(c => c.js, .5), mixer: q(c => c.mix, .5), ossa: q(c => c.ossa, .5), disegno: q(c => c.dis, .5) }, unCorpo: Object.fromEntries(B.map((x, i) => ['<' + (x > 1e8 ? 'oltre' : x), med(D[i])])) }; });
await coda();
for (const gi of GI) { await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi); await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, gi, { timeout: 90000 }).catch(() => {}); await coda(); await sleep(1500);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); await via(); await sleep(5000); console.log('gi' + gi, 'lettura', JSON.stringify(await leggi()));
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; }); await via(); await page.evaluate(() => window.__CPM_RESOLVE(0)); await page.waitForFunction(() => window.__CPM_PHASE() === 'hl_result', null, { timeout: 30000 }).catch(() => {}); await page.waitForFunction(() => window.__CPM_PHASE() !== 'hl_result', null, { timeout: 40000 }).catch(() => {});
  console.log('gi' + gi, 'conclusione', JSON.stringify(await leggi())); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 }); }
if (errs.length) console.log('errori', errs); await b.close(); srv.close();
