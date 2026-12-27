#!/usr/bin/env node
/* [giro 1744 · PO-1971 «migliora tutti i dettagli 3D»] GUARDIANO: I PIEDI SUL PRATO (telefono 384x758, scena gi30 in lettura, corpi accesi).
   pendenza = punta meno tallone della suola dell'eroe e del portiere fermi, in altezza (metri), mediana di dodici istanti. Verde: |.| <= 0,025 e nessun punto sotto -0,03
   passo    = la stessa pendenza nella clip «walk», media degli otto istanti con la suola piu' bassa (vale per tutto il pacchetto)
   scarpa   = punti del corpo che cambiano togliendo righe e ombre dal prato (devono stare sotto la scarpa, non sopra). Verde <= 60
   Rosso FL=__CPM_NO_G1744: pendenza circa -0,08, scarpa coperta. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const E = process.env, SC = 'gi30', FLAG = (E.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G1744'), [VW, VH] = [384, 758];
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
const r = await page.evaluate(async () => { const T = THREE, rr = window.__RR, s = window.__SC, W = rr.domElement.width, H = rr.domElement.height, v = new T.Vector3();
  const viva = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
  const suola = av => { const G = []; av.root.traverse(m => { if (!m.isSkinnedMesh || !/^HyperLeg(Left|Right)$/.test(m.material.name) || !viva(m)) return; const P = m.geometry.attributes.position, h = [], t = []; for (let k = 0; k < P.count; k++) { if (P.getY(k) > .012) continue; const z = P.getZ(k); if (z < -.1) h.push(k); else if (z > .02 && z < .08) t.push(k); } G.push([m, h, t]); }); return G; };
  const my = (m, I, y0) => { let a = 0; for (const k of I) { v.fromBufferAttribute(m.geometry.attributes.position, k); m.boneTransform(k, v); v.applyMatrix4(m.matrixWorld); a += v.y; } return a / I.length - y0; };
  const A = window.__CPM_AV1029().filter(a => a && a.root && viva(a.root)), er = A.find(a => a._isHero), gk = A.find(a => a._isGk), S = [], med = a => [...a].sort((x, y) => x - y)[a.length >> 1];
  /* dodici istanti in circa 3 s, mediana per piede: chi aspetta sposta il peso e per un istante solleva un tallone */
  for (const [n, a] of [['eroe', er], ['portiere', gk]]) if (a) for (const [m, h, t] of suola(a)) S.push([n, m, h, t, [], []]);
  for (let i = 0; i < 12; i++) { for (const q of S) { q[4].push(my(q[1], q[2], 0)); q[5].push(my(q[1], q[3], 0)); } await new Promise(k => setTimeout(k, 250)); await new Promise(k => requestAnimationFrame(k)); }
  window.__CPM_FROZEN = true; const fermi = S.map(q => [q[0], med(q[4]), med(q[5])]), istanti = S.map(q => q[4].map((h, i) => +(q[5][i] - h).toFixed(3)));
  /* righe e ombre contro la scarpa */
  const f = suola(er)[0][0], c = new T.PerspectiveCamera(30, W / H, .03, 300); const p = er.root.getWorldPosition(new T.Vector3()); c.position.set(p.x + 1.4, .7, p.z + 1.4); c.lookAt(p.x, .1, p.z); c.updateMatrixWorld();
  const foto = () => { rr.render(s, c); const k = document.createElement('canvas'); k.width = W; k.height = H; const x = k.getContext('2d', { willReadFrequently: true }); x.drawImage(rr.domElement, 0, 0); return { d: x.getImageData(0, 0, W, H).data, u: k.toDataURL('image/jpeg', .92) }; };
  const cambia = (a, b, i) => Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 24;
  const piani = [], corpi = []; s.children.forEach(o => { if (o.isMesh && o.visible && !o.isSkinnedMesh && o.material.depthWrite === false && o.geometry.type !== 'SphereGeometry') { if (o.name === 'ombre2112') { piani.push(o); return; } o.geometry.computeBoundingBox(); const B = o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld); if (B.max.y < .04 && B.min.y > .025) piani.push(o); } });
  foto(); const F0 = foto(); piani.forEach(o => o.visible = false); const F1 = foto(); s.traverse(o => { if (o.isSkinnedMesh && o.visible) { corpi.push(o); o.visible = false; } }); const F2 = foto(); corpi.forEach(o => o.visible = true); piani.forEach(o => o.visible = true);
  let scarpa = 0, corpo = 0, prato = 0; const px = (x, y) => 4 * (y * W + x); for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) { const i = px(x, y), k = cambia(F1.d, F2.d, i); if (k && cambia(F1.d, F2.d, px(x - 2, y)) && cambia(F1.d, F2.d, px(x + 2, y)) && cambia(F1.d, F2.d, px(x, y + 2)) && cambia(F1.d, F2.d, px(x, y - 2))) { corpo++; if (cambia(F0.d, F1.d, i)) scarpa++; } else if (!k && cambia(F0.d, F1.d, i)) prato++; }
  /* il passo: la clip walk del pacchetto sul corpo dell'eroe */
  const G = suola(er), sk = G[0][0].skeleton, w = (er._pkg1592.animations || []).find(q => q.name === 'walk'); let passo = null; if (w) { const mx = new T.AnimationMixer(sk.bones[0].parent), ac = mx.clipAction(w); ac.play(); const R = []; for (let i = 0; i < 16; i++) { ac.time = w.duration * i / 16; mx.update(0); er.root.updateMatrixWorld(true); sk.update(); for (const [m, h, t] of G) if (m.skeleton === sk) R.push([my(m, h, p.y), my(m, t, p.y)]); } R.sort((a, b) => Math.min(...a) - Math.min(...b)); passo = R.slice(0, 8).reduce((q, x) => q + x[1] - x[0], 0) / 8; }
  return { fermi, istanti, passo, scarpa, corpo, prato, piani: piani.length, foto: F0.u }; });
await b.close(); srv.close();
if (r.fermi.length < 4 || r.passo === null || r.corpo < 3000 || r.piani < 4 || r.prato < 300) { console.log('❌ NON GIUDICATO', JSON.stringify({ ...r, foto: 0 })); process.exit(1); }
if (E.FOTO) fs.writeFileSync(E.FOTO, Buffer.from(r.foto.split(',')[1], 'base64'));
const pend = r.fermi.map(x => x[2] - x[1]), max = Math.max(...pend.map(Math.abs)), giu = Math.min(...r.fermi.flatMap(x => [x[1], x[2]]));
console.log(`pendenza ${pend.map(x => x.toFixed(3)).join(' ')} · punto piu' basso ${giu.toFixed(3)} · passo ${r.passo.toFixed(3)} · scarpa coperta ${r.scarpa} px su ${r.corpo} (ombra e righe sul prato ${r.prato} px)`);
if (E.TUTTI) console.log(r.istanti.map(x => x.join(' ')).join('\n'));
const ok = ROSSO ? max > .06 && giu < -.04 && r.passo < -.06 && r.scarpa > 300 : max <= .025 && giu >= -.03 && Math.abs(r.passo) <= .025 && r.scarpa <= 60;
console.log(ROSSO ? (ok ? '✅ ROSSO come atteso: tutti in punta di piedi dentro il prato, scarpa coperta' : '❌ il rosso non riproduce') : (ok ? '✅ PASS piedi-1744' : '❌ FAIL piedi-1744')); process.exit(ok ? 0 : 1);
