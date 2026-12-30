#!/usr/bin/env node
/* [giro 1793 · PO-2020 «migliora tutti i dettagli 3D»] GUARDIANO: I PANTALONCINI NON BUCANO LA MAGLIA (telefono 384x758, gi30, corpi accesi, posa vera).
   Per ogni corpo e ogni suo livello: solo maglia e pantaloncini, a tinta unita, da 8 lati all'altezza dell'orlo.
   buco = cm2 di pantaloncini davanti alla maglia (il punto e' maglia se si disegna la maglia da sola), nei 6 cm sopra l'orlo della colonna, somma degli 8 lati; mediana dei corpi per livello.
   Misurato (mediana dei corpi): corpo leggero 24,8 -> 2,2 cm2, corpo medio 11,9 -> 1,7. Verde <= 5 e <= 1,5, rosso >= 12 e >= 3. Rosso FL=__CPM_NO_G1793.
   [giro 3229] corpo medio da fermo, tre corse per braccio: verde 0,37-0,43, rosso 3,5-4,2 (era <= 4 e >= 6: il verde e' piu' stretto). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const E = process.env, SC = 'gi30', FLAG = (E.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G1793'), [VW, VH] = [384, 758];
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
await sleep(+(E.CPM_ATTESA || 20000));
/* [giro 3942] FERMI DAVVERO: 20 s d'orologio a computer carico sono pochi fotogrammi e i corpi leggeri correvano ancora (3,5 · 5,4 · 8,2 cm2 in tre giri uguali). Si aspetta che nessun corpo si muova per 1 s di scena, al massimo 60 s (di solito si arriva al massimo: 2,1 e 2,5 cm2) */
const fermi = () => page.evaluate(() => new Promise(ok => { const t0 = performance.now(); let P = null, s0 = 0, da = null; const f = () => { const s = window.__CPM_SCENET || 0, A = window.__CPM_AV1029().filter(a => a && a.root && a.proc && !a._isRef).slice(0, 12).map(a => [a.root.position.x, a.root.position.z]); if (P && s > s0) { const v = Math.max(...A.map((q, i) => P[i] ? Math.hypot(q[0] - P[i][0], q[1] - P[i][1]) / (s - s0) : 9)); if (v > 0.4) da = null; else if (da == null) da = s; } if (s > s0 || !P) { P = A; s0 = s; } if (da != null && s - da > 1) return ok(1); if (performance.now() - t0 > 60000) return ok(0); requestAnimationFrame(f); }; f(); }));
console.log('corpi fermi: ' + await fermi());/* [giro 3229] a corpi fermi: appena arrivano corrono ancora e il corpo leggero (quello lontano) segna 7-10 cm2, da fermo 2-2,6 in tre corse */
/* [giro 1799] la posa cambia da una corsa all'altra e una foto sola oscillava fra 1,6 e 5,7 cm2: tre momenti, 36 misure per livello, stessa soglia */
const r = { out: [], im: [] };
for (let giro = 0; giro < 3; giro++) { if (giro) { await page.evaluate(() => { window.__CPM_FROZEN = false; }); await sleep(4000); await fermi(); }
const r1 = await page.evaluate(E0 => { const T = window.THREE, rr = window.__RR, s = window.__SC, W = rr.domElement.width, H = rr.domElement.height, out = [], bg = s.background, fg = s.fog; window.__CPM_FROZEN = true; s.background = new T.Color(0x000000); s.fog = null; const im = [];
  const A = window.__CPM_AV1029().filter(a => a && a.root && a.proc && !a._isRef).slice(0, 12), nome = o => (Array.isArray(o.material) ? o.material[0] : o.material || {}).name, mk = c => new T.MeshBasicMaterial({ color: c, skinning: true, side: T.DoubleSide }), MR = mk(0xff0000), MV = mk(0x00ff00);
  for (const a of A) { a.root.updateMatrixWorld(true); const L = []; a.root.traverse(o => { if (o.isSkinnedMesh && nome(o) === 'HyperShirt') { let k = null; o.parent.traverse(q => { if (!k && q.isSkinnedMesh && nome(q) === 'HyperShorts') k = q; }); if (k) L.push([o, k]); } });
    for (const [m, k] of L) { const sp = [], vs = [], au = []; s.traverse(o => { if (o.isLOD) { au.push([o, o.autoUpdate]); o.autoUpdate = false; } if ((o.isMesh || o.isSprite || o.isPoints || o.isLine) && o !== m && o !== k) { sp.push([o, o.layers.mask]); o.layers.disableAll(); } }); for (const g of [m, k]) for (let y = g; y; y = y.parent) { vs.push([y, y.visible]); y.visible = true; }
      const mm = m.material, mk0 = k.material, fc = [m.frustumCulled, k.frustumCulled]; m.material = MR; k.material = MV; m.frustumCulled = k.frustumCulled = false; m.skeleton.update(); k.skeleton.update();
      const pv = m.skeleton.bones.find(b => /^pelvis$/i.test(b.name)).getWorldPosition(new T.Vector3()); let px = 0; const D = 1.2, F = 40, cm = H / (2 * D * Math.tan(F * Math.PI / 360) * 100); let b = 0;
      for (let i = 0; i < 8; i++) { const c = new T.PerspectiveCamera(F, W / H, .05, D - .02)/* solo la meta' davanti: la fodera dall'altra parte non conta */, an = i * Math.PI / 4; c.position.set(pv.x + Math.sin(an) * D, pv.y, pv.z + Math.cos(an) * D); c.lookAt(pv); c.updateMatrixWorld();
        const foto = v => { k.visible = v; rr.render(s, c); const q = document.createElement('canvas'); q.width = W; q.height = H; const x = q.getContext('2d'); x.drawImage(rr.domElement, 0, 0); if (v && E0) im.push([out.length + '-' + i, q.toDataURL('image/jpeg')]); return x.getImageData(0, 0, W, H).data; }, S = foto(false), Z = foto(true);
        for (let X = 0; X < W; X++) { let y0 = -1; for (let Y = H - 1; Y >= 0; Y--) if (S[4 * (Y * W + X)] > 120) { y0 = Y; break; } if (y0 < 0) continue; for (let Y = y0 - 1; Y > Math.max(0, y0 - 6 * cm); Y--) { const o = 4 * (Y * W + X); if (S[o] > 120 && Z[o + 1] > 120 && Z[o] < 100) b++; } } }
      out.push({ punti: k.geometry.attributes.position.count, buco: +(b / cm / cm).toFixed(2) }); m.material = mm; k.material = mk0; m.frustumCulled = fc[0]; k.frustumCulled = fc[1]; for (const [o, v] of sp) o.layers.mask = v; for (const [o, v] of vs) o.visible = v; for (const [o, v] of au) o.autoUpdate = v; } }
  s.background = bg; s.fog = fg; return { out, im }; }, !!E.FOTO);
r.out.push(...r1.out); r.im.push(...r1.im.map(([n, u]) => [giro + '-' + n, u])); }
if (E.FOTO) r.im.forEach(([n, u]) => fs.writeFileSync(`${E.FOTO}-${n}.jpg`, Buffer.from(u.split(',')[1], 'base64')));
await b.close(); srv.close(); const G = {}; for (const x of r.out) (G[x.punti < 700 ? 'leggero' : 'medio'] = G[x.punti < 700 ? 'leggero' : 'medio'] || []).push(x.buco);
const med = l => l && l.length >= 6 ? [...l].sort((a, b) => a - b)[l.length >> 1] : null, L = med(G.leggero), M = med(G.medio); console.log(`corpi leggeri ${(G.leggero || []).length}: ${L} cm2 · corpi medi ${(G.medio || []).length}: ${M} cm2`);
if (L === null || M === null) { console.log('❌ NON GIUDICATO'); process.exit(1); }
if (ROSSO) { const ok = L >= 12 && M >= 3; console.log(ok ? '✅ ROSSO come atteso: i pantaloncini bucano la maglia' : '❌ il rosso non riproduce'); process.exit(ok ? 0 : 1); }
const ok = L <= 5 && M <= 1.5; console.log(ok ? '✅ PASS orlo-1793' : '❌ FAIL orlo-1793'); process.exit(ok ? 0 : 1);
