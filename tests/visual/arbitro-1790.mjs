#!/usr/bin/env node
/* [giro 1790 · PO-2017 «migliora tutti i dettagli 3D»] GUARDIANO: L'ARBITRO E' VESTITO DA ARBITRO (telefono 384x758, punizione gi13, corpi accesi).
   Si disegna solo il suo corpo, da vicino:
   maglia = luce mediana del petto: verde < 45 (nera), rosso > 60 (grigia)      stemma = punti blu sul petto: verde >= 60, rosso 0
   scarpe = quota di punti chiari sullo scarpino: verde < 3%, rosso > 20%       volto = la testa ha la tinta della sua figurina (rosso: no)
   Rosso FL=__CPM_NO_G1790. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const E = process.env, SC = 'gi13', FLAG = (E.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G1790'), [VW, VH] = [384, 758];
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
const r = await page.evaluate(() => { const T = window.THREE, rr = window.__RR, s = window.__SC, a = window.__CPM_AV1029().find(a => a && a.root && a.proc && a._isRef); if (!a) return { err: 'arbitro assente' };
  const vis = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; }, W = rr.domElement.width, H = rr.domElement.height, L = [];
  for (let y = a.root; y; y = y.parent) y.visible = true; a.root.traverse(o => { if (o.isSkinnedMesh) L.push(o); }); if (!L.some(vis)) for (let y = L[L.length - 1]; y && y !== a.root; y = y.parent) { y.visible = true; for (const q of y.parent.children) if (q.isSkinnedMesh) q.visible = true; }
  a.root.updateMatrixWorld(true); const mio = new Set(); a.root.traverse(o => mio.add(o)); s.traverse(o => { if ((o.isMesh || o.isSprite || o.isPoints || o.isLine) && !mio.has(o)) o.layers.disableAll(); });/* gli altri fuori dalla foto */ const bg = s.background; s.background = new T.Color(0xff00ff);
  const sk = L.find(vis).skeleton, osso = n => sk.bones.find(q => new RegExp(n, 'i').test(q.name)).getWorldPosition(new T.Vector3()), fw = new T.Vector3(0, 0, 1).applyQuaternion(a.root.getWorldQuaternion(new T.Quaternion())); fw.y = 0; fw.normalize();
  const foto = (p, d, ang) => { const c = new T.PerspectiveCamera(32, W / H, .03, 300); c.position.copy(p).addScaledVector(fw.clone().applyAxisAngle(new T.Vector3(0, 1, 0), ang * Math.PI / 180), d); c.lookAt(p); c.updateMatrixWorld(); rr.render(s, c); const k = document.createElement('canvas'); k.width = 300; k.height = Math.round(300 * H / W); const x = k.getContext('2d'); x.drawImage(rr.domElement, 0, 0, k.width, k.height); const D = x.getImageData(0, 0, k.width, k.height).data, P = []; for (let i = 0; i < D.length; i += 4) if (!(D[i] > 120 && D[i + 2] > 120 && D[i + 1] < 60)) P.push([D[i], D[i + 1], D[i + 2]]); return P; };
  const lu = p => 0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2], petto = foto(osso('^spine_03$|^spine_02$'), .75, 0), lp = petto.map(lu).sort((x, y) => x - y), piede = foto(osso('^foot_l$'), .55, 60).concat(foto(osso('^ball_l$|^foot_l$'), .55, 60)).filter(p => Math.max(...p) - Math.min(...p) < 60);
  let volto = 0; L.forEach(o => { const m = o.material; if (m && m.userData && (m.userData.pelle225 || /t470/.test(m.customProgramCacheKey ? m.customProgramCacheKey() : ''))) volto++; }); s.background = bg;
  return { maglia: Math.round(lp[lp.length >> 1]), stemma: petto.filter(p => p[2] > 70 && p[2] > 2 * p[0] && p[2] > 1.7 * p[1]).length, scarpe: +(100 * piede.filter(p => Math.min(...p) > 140).length / Math.max(1, piede.length)).toFixed(1), punti: [petto.length, piede.length], volto }; });
if (E.FOTO) await page.screenshot({ path: E.FOTO });
await b.close(); srv.close(); console.log(JSON.stringify(r)); const visto = !r.err && r.punti[0] > 5000 && r.punti[1] > 1500;
if (ROSSO) { const ok = visto && r.maglia > 60 && !r.stemma && r.scarpe > 20 && !r.volto; console.log(ok ? '✅ ROSSO come atteso: grigio, senza stemma, scarpe bianche' : '❌ il rosso non riproduce'); process.exit(ok ? 0 : 1); }
const ok = visto && r.maglia < 45 && r.stemma >= 60 && r.scarpe < 3 && r.volto > 0; console.log(ok ? '✅ PASS arbitro-1790' : '❌ FAIL arbitro-1790'); process.exit(ok ? 0 : 1);
