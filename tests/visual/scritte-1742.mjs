#!/usr/bin/env node
/* [giro 1742 · PO-1969 «migliora tutti i dettagli 3D»] GUARDIANO — LE SCRITTE DELLE MAGLIE SONO NETTE E INTERE.
   Premiazione e highlight gi30 (motivi forzati: righe in casa, banda verticale fuori), corpi accesi, telefono 384x758: la schiena di ogni corpo con un numero,
   camera a 1,5 m. Bordo = il salto di luce fra due punti vicini (99,5 percentile nel riquadro del numero) sul contrasto del riquadro: 1 = passa da chiaro a
   scuro in un punto solo. Fodera = triangoli rivolti verso dentro rimasti nel busto (quelli che coprivano meta' numero sulle schiene curve), da 1,00 m in su: sotto c'e' la fodera dell'orlo, che dal giro 1749 arriva a 0,99.
   Verde: mediana >= VERDE e fodera 0. Rosso FL=__CPM_NO_G1742: mediana <= ROSSO. Meno di 6 corpi = non giudicato. */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const VERDE = 0.5, ROSSO = 0.35;
const FLAG = (process.env.FL || '').split(',').filter(Boolean), ATTESO_ROSSO = FLAG.includes('__CPM_NO_G1742');
const srv = await startServer(), b = await launchBrowser();
async function scena(SC) {
  const prepara = p => p.addInitScript(f => { window.__CPM_GLB = true; window.__CPM_KITPAT061 = { home: 'stripes', away: 'vband' }; window.__CPM_CER_HOLD = 1; window.__CPM_TOD = 'day'; const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const O = T.WebGLRenderer; const N = function (o) { const rr = new O(o); const r0 = rr.render.bind(rr); rr.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) { window.__RR = rr; window.__SC = s; } return r0(s, c); }; return rr; }; N.prototype = O.prototype; T.WebGLRenderer = N; }, 5); for (const k of f) window[k] = 1; }, FLAG);
  const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Scritte Prova' }, { pagina: { viewport: { width: 384, height: 758 } }, prepara });
  await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 90000 });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 }));
  await page.waitForFunction(() => window.__CPM_PHASE() === 'playing', null, { timeout: 180000 });
  await page.evaluate(() => window.__CPM_AUTOPLAY(false)); await sleep(600);
  if (SC === 'coppa') await page.evaluate(() => window.__CPM_FORCE_CEREMONY({ kind: 'cup', name: 'COPPA NAZIONALE' })); else await page.evaluate(n => window.__CPM_FORCE_SIT(n, true), 30);
  await page.waitForFunction(() => { const A = window.__CPM_AV1029 && window.__CPM_AV1029(); const n = A ? A.filter(a => a && a.root && a.root.visible).length : 0, z = window.__z3229 = window.__z3229 || { n: -1, t: 0 }, ora = performance.now(); if (n !== z.n) { z.n = n; z.t = ora; } return !!window.__RR && (n >= 15 || (n >= 4 && ora - z.t > 6000))/* [giro 3229] oggi in questa scena se ne vedono 7-8: basta che il numero sia fermo da 6 s, prima si aspettava il tetto di 150 s */; }, null, { timeout: 150000 }).catch(() => {});
  await sleep(6000);
  const r = await page.evaluate(() => {
    const T = THREE, rr = window.__RR, sc = window.__SC, W = rr.domElement.width, H = rr.domElement.height; window.__CPM_FROZEN = true; window.__FOTO = 1;
    const vis = x => { for (let y = x; y; y = y.parent) if (!y.visible) return false; return true; }, out = [];
    for (const a of window.__CPM_AV1029()) { if (!a || !a.root || !a.proc || a._isRef || !a.proc._num || !vis(a.root) || out.length >= 8) continue;
      let mg = null; a.root.traverse(m => { if (m.isSkinnedMesh && vis(m) && m.material && m.material.name === 'HyperShirt') mg = m; }); if (!mg) continue;
      const P = mg.geometry.attributes.position, N = mg.geometry.attributes.normal, I = mg.geometry.index.array; let fodera = 0;
      const dentro = i => { const x = P.getX(i), y = P.getY(i), z = P.getZ(i) + .015; return y > 1.00 && y < 1.41 && Math.abs(x) < .15 && (x * N.getX(i) + z * N.getZ(i)) / Math.hypot(x, z) < -.3; };
      for (let t = 0; t < I.length; t += 3) if (dentro(I[t]) && dentro(I[t + 1]) && dentro(I[t + 2])) fodera++;
      const q = a.root.getWorldQuaternion(new T.Quaternion()), p = a.root.getWorldPosition(new T.Vector3()), fw = new T.Vector3(0, 0, -1).applyQuaternion(q); fw.y = 0; fw.normalize();
      let sp = null; a.root.traverse(o => { if (!sp && o.isBone && /^spine_03$/i.test(o.name)) sp = o; }); if (sp) { const w = sp.getWorldPosition(new T.Vector3()); p.x = w.x; p.z = w.z; }
      const altri = window.__CPM_AV1029().filter(o => o && o !== a && o.root && o.root.visible); altri.forEach(o => { o.root.visible = false; });
      const cam = new T.PerspectiveCamera(30, W / H, .4, 60); cam.position.copy(p).addScaledVector(fw, 1.5); cam.position.y = 1.35; cam.lookAt(p.x, 1.2, p.z); cam.updateMatrixWorld();
      rr.render(sc, cam); altri.forEach(o => { o.root.visible = true; }); const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.drawImage(rr.domElement, 0, 0); const L = g.getImageData(0, 0, W, H).data;
      if (window.__FOTO) (window.__FT = window.__FT || []).push(c.toDataURL('image/jpeg'));
      const lu = (x, y) => { const o = 4 * (y * W + x); return .3 * L[o] + .59 * L[o + 1] + .11 * L[o + 2]; }, v = [], d = [];
      for (let y = Math.round(H * .42); y < H * .62; y++) for (let x = Math.round(W * .32); x < W * .68; x++) { const k = lu(x, y); v.push(k); d.push(Math.abs(k - lu(x + 1, y))); }
      v.sort((a, b) => a - b); d.sort((a, b) => a - b); const contr = v[Math.floor(v.length * .98)] - v[Math.floor(v.length * .02)]; if (contr < 60) continue;
      out.push({ num: a.proc._num, bordo: d[Math.floor(d.length * .995)] / contr, fodera }); }
    return out; });
  if (process.env.FOTO) { const F = await page.evaluate(() => window.__FT || []); const fs = await import('fs'); F.forEach((u, i) => fs.writeFileSync(`${process.env.FOTO}-${SC}-${i}.jpg`, Buffer.from(u.split(',')[1], 'base64'))); }
  await page.close(); return r.map(x => ({ ...x, SC }));
}
let res; try { res = (await Promise.all(['coppa', 'gi30'].map(scena))).flat(); } finally { await b.close(); srv.close(); }
for (const r of res) console.log(`${r.SC} ${r.num}: bordo ${r.bordo.toFixed(2)} · fodera ${r.fodera}`);
const v = res.map(r => r.bordo).sort((a, b) => a - b), m = v[v.length >> 1] || 0, fod = Math.max(0, ...res.map(r => r.fodera));
console.log(`corpi ${res.length} · bordo mediano ${m.toFixed(2)} · fodera ${fod}`);
if (res.length < 6) { console.log('❌ NON GIUDICATO: meno di 6 corpi guardati'); process.exit(1); }
const ok = ATTESO_ROSSO ? m <= ROSSO /* la fodera dal giro 1749 non torna: i corpi leggeri nascono senza */ : m >= VERDE && fod === 0;
console.log(ATTESO_ROSSO ? (ok ? '✅ ROSSO come atteso: senza il 1742 le scritte sono sfocate' : '❌ il rosso non riproduce') : (ok ? '✅ PASS scritte-1742' : '❌ FAIL scritte-1742')); process.exit(ok ? 0 : 1);
