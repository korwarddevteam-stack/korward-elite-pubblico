#!/usr/bin/env node
/* [giro 3960] SONDA FOTOGRAFICA: braccia da vicino in partita (corpi accesi), esultanza dell'eroe e portiere. Uso: node foto-3960.mjs <cartella> [prima] */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const OUT = process.argv[2] || 'out/g3960', prima = process.argv[3] === 'prima'; fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(), b = await launchBrowser(), page = await b.newPage({ viewport: { width: 412, height: 700 } }); await installCdnRoutes(page);
await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'day'; window.__CPM_G152W = []; if (r) window.__CPM_NO_G3960 = 1; }, prima);
await openMatch(page, srv.address().port, { name: 'Foto152' }); await sleep(1400);
await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 60000 }).catch(() => {});
const gi = await page.evaluate(() => { const S = window.__CPM_SITS || []; return Math.max(0, S.findIndex(s => s && s.actions && s.actions[0] && s.actions[0].rew === 'goal' && !s.def)); });
await page.evaluate(g => { const o = window.pickCelebration; window.pickCelebration = (c, opt) => (window.CELEBRATIONS || []).find(y => y.id === 'run_wide') || o(c, opt); window.__CPM_FORCED_MODE = true; window.__CPM_FORCE_SIT(g, true); }, gi);
await sleep(4000);
const scatta = async nome => { const R = await page.evaluate(() => { const T = THREE, D = window.__CPM3D, V = () => new T.Vector3(), C = []; D.scene.updateMatrixWorld(true);
  D.scene.traverse(o => { if (!o.isBone || o.name !== 'upperarm_l') return; let r = o, vis = true; while (r.parent && r.parent !== D.scene) { if (!r.visible) vis = false; r = r.parent; } if (!vis) return; let top = o; while (top.parent && top.parent.isBone) top = top.parent; const q = {}; top.traverse(z => { if (z.isBone) q[z.name] = z; }); if (!q.upperarm_r || !q.hand_l || !q.head) return;
    const p = n => q[n].getWorldPosition(V()); C.push({ a: p('upperarm_l'), b: p('upperarm_r'), t: p('head'), h: p('hand_l'), k: p('hand_r') }); });
  C.sort((x, y) => (y.h.y + y.k.y - y.t.y * 2) - (x.h.y + x.k.y - x.t.y * 2)); const cam = new T.PerspectiveCamera(24, 412 / 700, 0.05, 400), out = [];
  const pick = C.slice(0, 4).concat(C.slice().sort((x, y) => y.a.x - x.a.x).slice(0, 1), C.slice(8, 9));
  for (const c of pick) { const cen = c.a.clone().add(c.b).multiplyScalar(.5), dx = c.a.clone().sub(c.b), sc = dx.length() / .36, av = new T.Vector3().crossVectors(dx, c.t.clone().sub(cen)).normalize(); cam.position.copy(cen).addScaledVector(av, 3.9 * sc); cam.position.addScaledVector(dx.normalize(), 1.1 * sc); cam.lookAt(cen); cam.updateProjectionMatrix(); for (let i = 0; i < 2; i++) D.renderer.render(D.scene, cam); out.push(D.renderer.domElement.toDataURL('image/png')); }
  D.renderer.render(D.scene, D.camera); return { n: C.length, out }; }); R.out.forEach((u, i) => fs.writeFileSync(`${OUT}/${nome}-${i}.png`, Buffer.from(u.split(',')[1], 'base64'))); console.log(nome, 'corpi', R.n); };
await scatta('fermi');
await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; try { window.__CPM_RESOLVE(0); } catch (e) {} });
await page.waitForFunction(() => { const W = window.__CPM_G152W || [], f = W[W.length - 1]; return f && f.c === 'cel' && f.g === 'lift' && f.gw > .8; }, null, { timeout: 90000 }).catch(() => console.log('esultanza non vista'));
await sleep(600); await scatta('esulta'); await sleep(2500); await scatta('esulta2');
await Promise.race([b.close(), sleep(5000)]); srv.close(); process.exit(0);
