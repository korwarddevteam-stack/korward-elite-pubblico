#!/usr/bin/env node
/* FOTO del giro 1053 (non e' un guardiano): partita su telefono (412x915, densita' 2), primo highlight, clip ferme, lo STESSO fotogramma
   con la correzione (dopo) e senza (prima: interruttore condiviso _W1053 a 0, che e' tutta la differenza del rosso). Ritaglia ×4 i visi
   delle teste cotte piu' grandi sullo schermo (proiezione della testa con la camera vera).
   Uso: node foto-1053.mjs · CPM_ORE=day,dusk · OUT=cartella */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const OUT = process.env.OUT || '/tmp/g1053/foto', ORE = (process.env.CPM_ORE || 'day,dusk').split(','); fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
for (const tod of ORE) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const p = await ctx.newPage();
  await p.addInitScript(([o, tod]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_TOD = tod; localStorage.setItem('cpm-v3', JSON.stringify(o)); localStorage.setItem('cpm-intro-seen', '1'); }, [SAVE, tod]);
  await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&cpmwx=partly`, { waitUntil: 'load', timeout: 120000 });
  await p.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await p.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(1200); try { await p.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await p.evaluate(() => window.__CPM_CAREER.playMatch());
  const ph = () => p.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
  const clic = (re) => p.evaluate((s) => { const bs = [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null); const x = bs.find(q => new RegExp(s, 'i').test(q.textContent || '')); if (x) x.click(); return !!x; }, re).catch(() => false);
  for (let k = 0; k < 400; k++) { const f = await ph(); if (/^hl_/.test(f || '')) break; await clic('Vedi le formazioni|Ingresso in campo|Diplomatico|Siamo pronti|Continua'); await sleep(700); }
  await p.waitForFunction(() => { let n = 0, ok = 0; const s = window.__CPM3D && window.__CPM3D.scene; if (!s) return false; s.traverse(o => { const u = o.userData; if (u && u.chi240 && u.chi240.nome) { n++; if (u.testa470 && u.testa470.pronta) ok++; } }); return n >= 20 && ok >= n - 1; }, null, { timeout: 120000 }).catch(() => {});
  for (let k = 0; k < 60; k++) { const ok = await p.evaluate(() => { const c = window.__CPM3D && window.__CPM3D.renderer && window.__CPM3D.renderer.domElement; if (!c || !c.isConnected) return false; const r = c.getBoundingClientRect(); const s = getComputedStyle(c); return r.width > 300 && r.height > 300 && s.visibility !== 'hidden' && +s.opacity > 0.9 && /^hl_/.test(window.__CPM_PHASE()); }).catch(() => false); if (ok) break; if (!/^hl_/.test(await ph() || '')) await clic('Continua'); await sleep(500); }
  await sleep(2500); await p.evaluate(() => { const M = THREE.AnimationMixer.prototype; M.update = function () { return this; }; const C = THREE.Clock.prototype; C.getDelta = function () { return 0; }; const t = performance.now() / 1000; C.getElapsedTime = function () { return t; }; }); await sleep(1500);/* clip, corpi e camera fermi: prima e dopo sullo stesso fotogramma */
  await p.evaluate(() => { const R = window.__CPM3D, r = R.renderer, o = r.render; r.render = function (s, c) { if (s === R.scene) window.__CAM1053 = { p: c.projectionMatrix.clone(), w: c.matrixWorldInverse.clone(), pos: c.getWorldPosition(new THREE.Vector3()) }; return o.apply(this, arguments); }; }); await sleep(1500);
  const teste = await p.evaluate(() => { const R = window.__CPM3D, C = window.__CAM1053, cv = R.renderer.domElement.getBoundingClientRect(), v = new THREE.Vector3(), out = [];
    R.scene.traverse(o => { if (!o.isMesh || !o.userData.chioma470 || !o.visible) return; let vis = true; for (let x = o; x; x = x.parent) if (x.visible === false) vis = false; if (!vis) return;
      const sk = o.skeleton; const osso = sk && sk.bones.find(x => /head$/i.test(x.name)); if (!osso) return; osso.updateMatrixWorld(true);
      const pts = []; for (const dy of [0.02, 0.26]) { v.set(0, 0, 0); osso.localToWorld(v); const s = new THREE.Vector3(); osso.getWorldScale(s); v.y += dy; let av = o; while (av && !(av.userData && av.userData.chi240)) av = av.parent; const fw = (av || o).getWorldDirection(new THREE.Vector3()), vc = C.pos.clone().sub(v).normalize(); if (dy === 0.02 && fw.dot(vc) < 0.2) { pts.push([0, 0, 9]); continue; } v.applyMatrix4(C.w).applyMatrix4(C.p); pts.push([(v.x + 1) / 2 * cv.width + cv.left, (1 - v.y) / 2 * cv.height + cv.top, v.z]); }
      if (pts.some(q => q[2] > 1 || q[2] < -1)) return; out.push({ x: pts[1][0], y: (pts[0][1] + pts[1][1]) / 2, h: Math.abs(pts[0][1] - pts[1][1]) }); });
    return out.filter(t => t.x > 0 && t.x < innerWidth && t.y > 0 && t.y < innerHeight).sort((a, b) => b.h - a.h).slice(0, 3); });
  console.log(tod, 'teste a schermo (px css)', JSON.stringify(teste.map(t => ({ x: Math.round(t.x), y: Math.round(t.y), alt: +t.h.toFixed(1) }))));
  for (const [k, w] of [['dopo', 1], ['prima', 0]]) { await p.evaluate((w) => new Promise(ok => { _W1053.value = w; requestAnimationFrame(() => requestAnimationFrame(() => ok())); }), w);
    await p.screenshot({ path: `${OUT}/${tod}-${k}-schermo.png` });
    for (let i = 0; i < teste.length; i++) { const t = teste[i], r = Math.max(12, t.h * 1.3); await p.screenshot({ path: `${OUT}/${tod}-${k}-viso${i}.png`, clip: { x: Math.max(0, t.x - r), y: Math.max(0, t.y - r), width: 2 * r, height: 2 * r } }); } }
  await ctx.close(); }
await b.close(); srv.close();
