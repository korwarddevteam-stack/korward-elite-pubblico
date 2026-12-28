#!/usr/bin/env node
/* [giro 1799 · PO-2026 «migliora tutti i dettagli 3D»] GUARDIANO: LA MANICA NON E' STRAPPATA E LE CUCITURE NON HANNO FILI SCURI (telefono 384x758, gi30, corpi accesi, posa vera).
   A. fodera rimasta in cima alla spalla sui corpi leggeri, cm2 (le sue corde uscivano dalla stoffa: confine seghettato fra spalla e manica). Misurato 274 e 251 -> 0. Verde <= 5, rosso >= 100.
   B. maglia del portiere (tinta unita), da 6 lati: punti piu' scuri del 62% dei due vicini opposti, lontano da scritte, colletto e polsini. Misurato 262-273 -> 8-10. Verde <= 60, rosso >= 150. Rosso FL=__CPM_NO_G1799. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const E = process.env, SC = 'gi30', FLAG = (E.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G1799'), [VW, VH] = [384, 758];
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
const r = await page.evaluate(E0 => { const T = window.THREE, rr = window.__RR, s = window.__SC, W = rr.domElement.width, H = rr.domElement.height, out = [], im = []; window.__CPM_FROZEN = true;
  const nome = o => (Array.isArray(o.material) ? o.material[0] : o.material || {}).name, A = window.__CPM_AV1029().filter(a => a && a.root && a.proc && !a._isRef);
  /* A. geometria: ogni maglia leggera, triangoli che guardano verso il braccio in cima alla spalla (1,42 m in su, 11-24 cm dal centro) */
  const visti = new Set(), geo = [];
  for (const a of A) a.root.traverse(o => { if (!o.isSkinnedMesh || nome(o) !== 'HyperShirt' || visti.has(o.geometry)) return; visti.add(o.geometry); const g = o.geometry, P = g.attributes.position, I = g.index; if (I.count > 12000) return; let ar = 0, n = 0;
    const v = i => new T.Vector3(P.getX(i), P.getY(i), P.getZ(i)); for (let t = 0; t < I.count; t += 3) { const p = v(I.getX(t)), q = v(I.getX(t + 1)), u = v(I.getX(t + 2)), c = p.clone().add(q).add(u).multiplyScalar(1 / 3), x = Math.abs(c.x); if (c.y < 1.42 || x < .11 || x > .24) continue;
      const m = q.sub(p).cross(u.sub(p)), l = m.length(); if (l < 1e-10) continue; const e = new T.Vector3(0, c.y - (1.36 - .55 * (x - .1)), c.z + .04).normalize(); if (m.dot(e) / l < -.3) { ar += l / 2 * 1e4; n++; } } geo.push({ tri: I.count / 3, n, cm2: +ar.toFixed(1) }); });
  /* B. foto: la maglia da sola col suo materiale vero, spalle e fianchi da 6 lati: punti molto piu' scuri dei due vicini opposti (fili larghi 1-2 punti) */
  const fili = [];
  for (const a of A.filter(a => a._isGk)) { a.root.updateMatrixWorld(true); let m = null, best = 0; a.root.traverse(o => { if (o.isSkinnedMesh && nome(o) === 'HyperShirt' && o.geometry.index.count <= 12000 && o.geometry.index.count > best) { best = o.geometry.index.count; m = o; } }); if (!m) continue;
    const sp = [], vs = [], au = [], bg = s.background, fg = s.fog; s.background = new T.Color(0x808080); s.fog = null; s.traverse(o => { if (o.isLOD) { au.push([o, o.autoUpdate]); o.autoUpdate = false; } if ((o.isMesh || o.isSprite || o.isPoints || o.isLine) && o !== m) { sp.push([o, o.layers.mask]); o.layers.disableAll(); } }); for (let y = m; y; y = y.parent) { vs.push([y, y.visible]); y.visible = true; }
    const fc = m.frustumCulled; m.frustumCulled = false; m.skeleton.update(); const os = m.skeleton.bones.find(b => /^neck/i.test(b.name)) || m.skeleton.bones[0], p = os.getWorldPosition(new T.Vector3()); p.y -= .2; let n = 0;
    for (let i = 0; i < 6; i++) { const c = new T.PerspectiveCamera(32, W / H, .05, 20), an = i * Math.PI / 3 + .4; c.position.set(p.x + Math.sin(an) * 1.3, p.y + .15, p.z + Math.cos(an) * 1.3); c.lookAt(p); c.updateMatrixWorld(); rr.render(s, c); const q = document.createElement('canvas'); q.width = W; q.height = H; const x = q.getContext('2d'); x.drawImage(rr.domElement, 0, 0); const D = x.getImageData(0, 0, W, H).data, L = new Float32Array(W * H), F = new Uint8Array(W * H);
      for (let k = 0; k < W * H; k++) { L[k] = .3 * D[4 * k] + .59 * D[4 * k + 1] + .11 * D[4 * k + 2]; F[k] = Math.abs(D[4 * k] - D[4 * k + 1]) < 6 && Math.abs(D[4 * k + 1] - D[4 * k + 2]) < 6 ? 1 : 0; }
      const sat = k => Math.max(D[4 * k], D[4 * k + 1], D[4 * k + 2]) - Math.min(D[4 * k], D[4 * k + 1], D[4 * k + 2]) > 60 || F[k], scritta = (X, Y) => { for (let y = -12; y <= 12; y += 3) for (let x = -12; x <= 12; x += 3) { const k = Math.min(H - 1, Math.max(0, Y + y)) * W + Math.min(W - 1, Math.max(0, X + x)); if (!sat(k)) return true; } return false; };
      const col = (k, h) => Math.abs(D[4 * k] - D[4 * h]) + Math.abs(D[4 * k + 1] - D[4 * h + 1]) + Math.abs(D[4 * k + 2] - D[4 * h + 2]);
      for (let Y = 4; Y < H - 4; Y++) for (let X = 4; X < W - 4; X++) { const k = Y * W + X; if (F[k]) continue; for (const d of [3, 3 * W]) { const u = k - d, w = k + d; if (F[u] || F[w] || L[u] < 40 || L[w] < 40) continue; if (L[k] < .62 * Math.min(L[u], L[w]) && col(u, w) < 40 && !scritta(X, Y)) { n++; if (E0) { x.fillStyle = '#f0f'; x.fillRect(X, Y, 1, 1); } break; } } }
      if (E0) im.push([fili.length + '-' + i, q.toDataURL('image/jpeg', .9)]); }
    m.frustumCulled = fc; for (const [o, v] of sp) o.layers.mask = v; for (const [o, v] of vs) o.visible = v; for (const [o, v] of au) o.autoUpdate = v; s.background = bg; s.fog = fg; fili.push(n); }
  return { geo, fili, im }; }, !!E.FOTO);
if (E.FOTO) r.im.forEach(([n, u]) => fs.writeFileSync(`${E.FOTO}-${n}.jpg`, Buffer.from(u.split(',')[1], 'base64')));
await b.close(); srv.close(); const G = r.geo.map(g => g.cm2), B = r.fili; console.log('fodera in cima alla spalla', G.join(' · '), 'cm2; fili scuri', B.join(' · '), 'punti');
if (G.length < 2 || !B.length) { console.log('❌ NON GIUDICATO'); process.exit(1); }
if (ROSSO) { const ok = Math.min(...G) >= 100 && Math.max(...B) >= 150; console.log(ok ? '✅ ROSSO come atteso: manica strappata e fili scuri' : '❌ il rosso non riproduce'); process.exit(ok ? 0 : 1); }
const ok = Math.max(...G) <= 5 && Math.max(...B) <= 60; console.log(ok ? '✅ PASS maniche-1799' : '❌ FAIL maniche-1799'); process.exit(ok ? 0 : 1);
