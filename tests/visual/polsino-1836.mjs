#!/usr/bin/env node
/* [giro 1836 · PO-2063 «migliora tutti i dettagli 3D»] GUARDIANO: IL POLSINO DELLA MANICA E' LARGO UGUALE TUTTO ATTORNO (telefono 384x758, gi30, corpi accesi).
   La maglia del portiere (tinta unita, polsino bianco) col suo materiale vero, a riposo, vista da 8 lati attorno a ciascun braccio: cm di polsino lungo il braccio, nella colonna di mezzo di ogni vista.
   Misurato, minima-massima: 0,8-3,7 cm -> 1,7-2,4. Verde max <= 2,6 e min >= 1,5, rosso max - min >= 1,5. Rosso FL=__CPM_NO_G1836. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const E = process.env, SC = 'gi30', FLAG = (E.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G1836'), [VW, VH] = [384, 758];
const srv = await startServer(), b = await launchBrowser();
const prepara = p => p.addInitScript(([f, tod, kit]) => { if (kit) window.__CPM_KITPAT061 = { home: kit[0], away: kit[1] }; window.__CPM_GLB = true; window.__CPM_CER_HOLD = 1; window.__CPM_TOD = tod; const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const O = T.WebGLRenderer; const N = function (o) { const rr = new O(o); const r0 = rr.render.bind(rr); rr.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) { window.__RR = rr; window.__SC = s; window.__CAM = c; } return r0(s, c); }; return rr; }; N.prototype = O.prototype; T.WebGLRenderer = N; }, 5); for (const k of f) window[k] = 1; }, [FLAG, 'day', E.KIT ? E.KIT.split(',') : null]);
const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Vicino Prova' }, { pagina: { viewport: { width: VW, height: VH }, deviceScaleFactor: 2 }, prepara });
page.on('pageerror', e => console.log('errore', String(e).slice(0, 200)));
await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 90000 });
await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 }));
await page.waitForFunction(() => window.__CPM_PHASE() === 'playing', null, { timeout: 180000 });
await page.evaluate(() => window.__CPM_AUTOPLAY(false)); await sleep(600);
if (SC === 'coppa') await page.evaluate(() => window.__CPM_FORCE_CEREMONY({ kind: 'cup', name: 'COPPA NAZIONALE' }));
else { const n = +SC.replace(/\D/g, ''); await page.evaluate(n => window.__CPM_FORCE_SIT(n, true), n); if (SC.startsWith('esito')) { await sleep(5000); await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(0); }); } }
await page.waitForFunction(() => { const A = window.__CPM_AV1029 && window.__CPM_AV1029(); const n = A ? A.filter(a => a && a.root && a.root.visible).length : 0, z = window.__z3229 = window.__z3229 || { n: -1, t: 0 }, ora = performance.now(); if (n !== z.n) { z.n = n; z.t = ora; } return !!window.__RR && (n >= 15 || (n >= 4 && ora - z.t > 6000))/* [giro 3229] oggi in questa scena se ne vedono 7-8: basta che il numero sia fermo da 6 s, prima si aspettava il tetto di 150 s */; }, null, { timeout: 150000 }).catch(() => console.log('corpi non pronti'));
await sleep(+(E.CPM_ATTESA || 9000));
const r = await page.evaluate(E0 => { const T = window.THREE, rr = window.__RR, W = rr.domElement.width, H = rr.domElement.height, im = [], out = []; window.__CPM_FROZEN = true;
  const nome = o => (Array.isArray(o.material) ? o.material[0] : o.material || {}).name, a = window.__CPM_AV1029().find(a => a && a.root && a.proc && a._isGk); if (!a) return { out, im };
  const mm = []; a.root.traverse(o => { if (o.isSkinnedMesh && nome(o) === 'HyperShirt' && !mm.some(m => m.geometry === o.geometry)) mm.push(o); });
  for (const m of mm) { const s = new T.Scene(), k = new T.Mesh(m.geometry, m.material); k.frustumCulled = false; s.background = new T.Color(0x00ff00); s.add(k, new T.AmbientLight(0xffffff, 1.2)); const L = [];
    for (const sg of [1, -1]) for (let i = 0; i < 8; i++) { /* ax: perpendicolare al piano dell'orlo (misurato sui modelli, errore 1,1 mm), cosi' la fodera non si vede */ const ax = new T.Vector3(.9406 * sg, -.3741, .121).normalize(), pe = new T.Vector3(.3741 * sg, .9406, 0).normalize(), te = new T.Vector3().crossVectors(ax, pe), an = i * Math.PI / 4, d = pe.clone().multiplyScalar(Math.cos(an)).addScaledVector(te, Math.sin(an)), p = new T.Vector3(.341 * sg, 1.34, -.037);
      const h = .09, c = new T.OrthographicCamera(-h * W / H, h * W / H, h, -h, .01, .3); c.up.copy(ax).negate(); c.position.copy(p).addScaledVector(d, .2); c.lookAt(p); c.updateMatrixWorld(); rr.render(s, c);
      const q = document.createElement('canvas'); q.width = W; q.height = H; const x = q.getContext('2d'); x.drawImage(rr.domElement, 0, 0); const D = x.getImageData(W >> 1, 0, 1, H).data; let n = 0, y = H - 1; const f = y => Math.abs(D[4 * y + 1] - 255) < 6 && D[4 * y] < 6; while (y > 0 && f(y)) y--; for (; y > 0; y--) { const o = 4 * y; if (Math.max(D[o], D[o + 1], D[o + 2]) - Math.min(D[o], D[o + 1], D[o + 2]) < 40) n++; else if (n > 8) break; }
      L.push(+(n / H * 18).toFixed(1)); if (E0) im.push([out.length + (sg > 0 ? 'd' : 's') + i, q.toDataURL('image/jpeg', .9)]); }
    out.push(L); }
  return { out, im }; }, !!E.FOTO);
if (E.FOTO) r.im.forEach(([n, u]) => fs.writeFileSync(`${E.FOTO}-${n}.jpg`, Buffer.from(u.split(',')[1], 'base64')));
await b.close(); srv.close(); const O = r.out.map(l => [Math.min(...l), Math.max(...l)]); console.log('polsino min-max cm', O.map(o => o.join('-')).join(' · '));
if (O.length < 2 || r.out.some(l => l.length !== 16)) { console.log('❌ NON GIUDICATO'); process.exit(1); }
if (ROSSO) { const ok = O.every(o => o[1] - o[0] >= 1.5); console.log(ok ? '✅ ROSSO come atteso: polsino a cuneo' : '❌ il rosso non riproduce'); process.exit(ok ? 0 : 1); }
const ok = O.every(o => o[1] <= 2.6 && o[0] >= 1.5); console.log(ok ? '✅ PASS polsino-1836' : '❌ FAIL polsino-1836'); process.exit(ok ? 0 : 1);
