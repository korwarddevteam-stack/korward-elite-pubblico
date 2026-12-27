#!/usr/bin/env node
/* [giro 1835 · PO-2062 «migliora tutti i dettagli 3D»] GUARDIANO: LA FASCIA DEL COLLETTO E' LARGA UGUALE TUTTO ATTORNO (telefono 384x758, gi30, corpi accesi, posa vera).
   La maglia da sola vista dall'alto, 48 direzioni dal centro della scollatura: cm di colletto (bianco sul portiere, tinta unita) lungo ogni direzione, dalla scollatura in fuori.
   Misurato, larghezza massima: 4,0-4,2 cm (spigoli sulle spalle) -> 2,7-2,9; minima 1,4. Verde max <= 3,2 e min >= 0,8, rosso max >= 3,7. Rosso FL=__CPM_NO_G1835. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const E = process.env, SC = 'gi30', FLAG = (E.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G1835'), [VW, VH] = [384, 758];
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
const r = await page.evaluate(E0 => { const T = window.THREE, rr = window.__RR, s = window.__SC, W = rr.domElement.width, H = rr.domElement.height, im = [], out = []; window.__CPM_FROZEN = true;
  const nome = o => (Array.isArray(o.material) ? o.material[0] : o.material || {}).name, a = window.__CPM_AV1029().find(a => a && a.root && a.proc && a._isGk); if (!a) return { out, im }; a.root.updateMatrixWorld(true);
  const mm = []; a.root.traverse(o => { if (o.isSkinnedMesh && nome(o) === 'HyperShirt' && !mm.some(m => m.geometry === o.geometry)) mm.push(o); });
  for (const m of mm) { const sp = [], vs = [], au = [], bg = s.background, fg = s.fog; s.background = new T.Color(0x00ff00); s.fog = null; s.traverse(o => { if (o.isLOD) { au.push([o, o.autoUpdate]); o.autoUpdate = false; } if ((o.isMesh || o.isSprite || o.isPoints || o.isLine) && o !== m) { sp.push([o, o.layers.mask]); o.layers.disableAll(); } }); for (let y = m; y; y = y.parent) { vs.push([y, y.visible]); y.visible = true; }
    const fc = m.frustumCulled; m.frustumCulled = false; m.skeleton.update(); const p = (m.skeleton.bones.find(b => /^neck/i.test(b.name)) || m.skeleton.bones[0]).getWorldPosition(new T.Vector3()), c = new T.PerspectiveCamera(20, W / H, .1, 4), D = 1.6; c.up.set(0, 0, -1); c.position.set(p.x, p.y + D, p.z); c.lookAt(p); c.updateMatrixWorld(); rr.render(s, c);
    const q = document.createElement('canvas'); q.width = W; q.height = H; const x = q.getContext('2d'); x.drawImage(rr.domElement, 0, 0); const I = x.getImageData(0, 0, W, H).data, cm = H / (2 * D * Math.tan(20 * Math.PI / 360) * 100), L = [];
    const bianco = k => Math.max(I[k], I[k + 1], I[k + 2]) - Math.min(I[k], I[k + 1], I[k + 2]) < 40 && I[k] > 90; let sx = 0, sy = 0, n = 0; for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) if (Math.hypot(X - W / 2, Y - H / 2) < 16 * cm && bianco(4 * (Y * W + X))) { sx += X; sy += Y; n++; }
    if (n) { sx /= n; sy /= n; for (let d = 0; d < 48; d++) { let l = 0; for (let t = 0; t < 18 * cm; t++) { const X = Math.round(sx + Math.cos(d * Math.PI / 24) * t), Y = Math.round(sy + Math.sin(d * Math.PI / 24) * t); if (X >= 0 && Y >= 0 && X < W && Y < H && bianco(4 * (Y * W + X))) l++; } L.push(+(l / cm).toFixed(1)); } }
    if (E0) im.push([String(out.length), q.toDataURL('image/jpeg', .9)]); out.push({ tri: m.geometry.index.count / 3, L });
    m.frustumCulled = fc; for (const [o, v] of sp) o.layers.mask = v; for (const [o, v] of vs) o.visible = v; for (const [o, v] of au) o.autoUpdate = v; s.background = bg; s.fog = fg; }
  return { out, im }; }, !!E.FOTO);
if (E.FOTO) r.im.forEach(([n, u]) => fs.writeFileSync(`${E.FOTO}-${n}.jpg`, Buffer.from(u.split(',')[1], 'base64')));
await b.close(); srv.close(); const O = r.out.filter(o => o.L.length === 48).map(o => [Math.min(...o.L), Math.max(...o.L)]); console.log('colletto min-max cm', O.map(o => o.join('-')).join(' · '));
if (O.length < 2) { console.log('❌ NON GIUDICATO'); process.exit(1); }
if (ROSSO) { const ok = O.every(o => o[1] >= 3.7); console.log(ok ? '✅ ROSSO come atteso: il colletto si allarga sulle spalle' : '❌ il rosso non riproduce'); process.exit(ok ? 0 : 1); }
const ok = O.every(o => o[1] <= 3.2 && o[0] >= .8); console.log(ok ? '✅ PASS colletto-1835' : '❌ FAIL colletto-1835'); process.exit(ok ? 0 : 1);
