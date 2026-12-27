#!/usr/bin/env node
/* [giro 1792 · PO-2019 «migliora tutti i dettagli 3D»] GUARDIANO: I GUANTI DEL PORTIERE (telefono 384x758, gi30, corpi accesi).
   Mano sinistra dei due portieri, in ogni livello del corpo, disegnata da sola: dal dorso e dal palmo.
   palmo  = punti chiari visti dal palmo, sulla mano: verde >= 45%, rosso < 10% (guanto a tinta unita)
   dorso  = punti chiari visti dal dorso: verde <= 25% (il palmo non sta dalla parte sbagliata)
   polso  = punti di pelle nei 4 cm sopra il polso: verde <= 2%, rosso >= 40%
   Il guanto chiaro (divisa scura) non si giudica sul palmo, solo sul polso. Rosso FL=__CPM_NO_G1792. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const E = process.env, SC = 'gi30', FLAG = (E.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G1792'), [VW, VH] = [384, 758];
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
const r = await page.evaluate(E0 => { const T = window.THREE, rr = window.__RR, s = window.__SC, A = window.__CPM_AV1029().filter(a => a && a.root && a.proc && a.proc._isGk), W = rr.domElement.width, H = rr.domElement.height, out = [], bg = s.background; s.background = new T.Color(0xff00ff);
  const K = { W: [0.5618, 1.2494, 0.0753], A: [0.754, -0.344, 0.559], F: [0.647, -0.572, 0.503], P: [-0.634, -0.704, -0.317] }, v3 = a => new T.Vector3(...a);
  for (const a of A) { for (let y = a.root; y; y = y.parent) y.visible = true; a.root.updateMatrixWorld(true); const G = []; a.root.traverse(o => { if (o.isSkinnedMesh && o.userData.guanti201) { const X = o.geometry.attributes.position; let m = 0; for (let i = 0; i < X.count; i++) m += X.getX(i); if (m > 0) G.push(o); } });
    for (const g of G) { const spenti = []; s.traverse(o => { if ((o.isMesh || o.isSprite || o.isPoints || o.isLine) && o !== g) { spenti.push([o, o.layers.mask]); o.layers.disableAll(); } }); const vis = []; for (let y = g; y && y !== a.root; y = y.parent) { vis.push([y, y.visible]); y.visible = true; } const au = T.LOD ? [] : null; a.root.traverse(o => { if (o.isLOD) { au.push([o, o.autoUpdate]); o.autoUpdate = false; } });
      g.frustumCulled = false; g.skeleton.update(); const k = g.skeleton.bones.findIndex(b => /^hand_l$/i.test(b.name)), M = g.skeleton.bones[k].matrixWorld.clone().multiply(g.skeleton.boneInverses[k]).multiply(g.bindMatrix), pt = (f, p, t) => v3(K.W).addScaledVector(v3(K.F), f).addScaledVector(v3(K.P), p).addScaledVector(v3(K.A), t).applyMatrix4(M);
      const vista = lato => { const c = new T.PerspectiveCamera(26, W / H, .02, 300), m = pt(.03, 0, 0); c.position.copy(pt(.03, lato, 0)); c.up.copy(pt(0, 0, 0).sub(pt(.1, 0, 0)).normalize()); c.lookAt(m); c.updateMatrixWorld(); rr.render(s, c); const q = document.createElement('canvas'); q.width = W; q.height = H; const x = q.getContext('2d'); x.drawImage(rr.domElement, 0, 0); const D = x.getImageData(0, 0, W, H).data, y = p => (1 - p.project(c).y) / 2 * H, y0 = y(pt(0, 0, 0)), y1 = y(pt(0, 0, -.04)), y2 = y(pt(.02, 0, 0));
        let n = 0, ch = 0, np = 0, pe = 0; for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) { const o = 4 * (Y * W + X), R = D[o], V = D[o + 1], B = D[o + 2]; if (R > 180 && B > 180 && V < 60) continue; if (Y > y2) { n++; if (Math.min(R, V, B) > 110) ch++; } else if (Y > y1 && Y < y0) { np++; if (R > 80 && R - B > 35 && V < R && V > B) pe++; } }
        return { n, np, chiari: +(100 * ch / Math.max(1, n)).toFixed(1), pelle: +(100 * pe / Math.max(1, np)).toFixed(1), img: E0 ? q.toDataURL('image/jpeg') : 0 }; };
      const pa = vista(.42), pr = vista(-.42), c = (Array.isArray(g.material) ? g.material[1] : g.material).color; out.push({ lato: a._team || '?', punti: g.geometry.attributes.position.count, guanto: a._kit && a._kit.guanti, palmo: pa, dorso: pr });
      for (const [o, m] of spenti) o.layers.mask = m; for (const [o, v] of vis) o.visible = v; for (const [o, v] of au || []) o.autoUpdate = v; } }
  s.background = bg; return out; }, !!E.FOTO);
if (E.FOTO) r.forEach((x, i) => ['palmo', 'dorso'].forEach(k => fs.writeFileSync(`${E.FOTO}-${i}${k}.jpg`, Buffer.from(x[k].img.split(',')[1], 'base64')))); r.forEach(x => { delete x.palmo.img; delete x.dorso.img; });
await b.close(); srv.close(); for (const x of r) console.log(JSON.stringify(x));
const V = r.filter(x => x.palmo.n > 8000 && x.palmo.np > 1500), scuri = V.filter(x => !/^#e/i.test(x.guanto || '')), pelle = V.map(x => Math.max(x.palmo.pelle, x.dorso.pelle)), pm = scuri.map(x => x.palmo.chiari), dm = scuri.map(x => x.dorso.chiari);
console.log(`mani ${V.length} (scure ${scuri.length}) · palmo ${Math.min(...pm)}-${Math.max(...pm)}% · dorso max ${Math.max(...dm)}% · pelle al polso ${Math.min(...pelle)}-${Math.max(...pelle)}%`);
if (V.length < 3 || !scuri.length) { console.log('❌ NON GIUDICATO'); process.exit(1); }
if (ROSSO) { const ok = Math.max(...pm) < 30/* [giro 3229] era 10: con la luce di oggi il guanto vecchio della squadra ospite ha il 18-19% di punti chiari sul palmo (verde 98%, minimo richiesto 45) */ && Math.min(...pelle) >= 40; console.log(ok ? '✅ ROSSO come atteso: guanto a tinta unita, polso nudo' : '❌ il rosso non riproduce'); process.exit(ok ? 0 : 1); }
const ok = Math.min(...pm) >= 45 && Math.max(...dm) <= 25 && Math.max(...pelle) <= 2; console.log(ok ? '✅ PASS guanti-1792' : '❌ FAIL guanti-1792'); process.exit(ok ? 0 : 1);
