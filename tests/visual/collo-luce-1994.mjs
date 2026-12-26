#!/usr/bin/env node
/* [giro 1994 · PO-2221] GUARDIANO: ai lati del collo, dentro il colletto, niente striscia di pelle piu' chiara. Partita, corpi accesi, tre scene ferme. Per ogni corpo a dettaglio
   pieno la testa si disegna da sola, di fronte al busto e senza prospettiva, con le luci della scena; si confronta la luce della pelle che scende verso la spalla (4,8-7 cm
   dal centro, 2-4,5 cm dietro) con quella del davanti del collo alla stessa quota. Verde: rapporto mediano <= 1,08 e almeno 0,1 sotto il rosso __CPM_NO_G1994.
   Meno di 5 corpi = non giudicato. */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(); let ok = true; const no = t => { ok = false; console.log('  ✗ ' + t); };
function misura() {
  if (typeof window.__CPM_AV1029 !== 'function' || !window.__CPM_AV1029()) return []; /* fra due scene la vista si rimonta */
  const T = THREE, rr = window.__RR, s = window.__SC, vc = window.__CAM, L = 256, rt = new T.WebGLRenderTarget(L, L), out = [], v = new T.Vector3(); rt.texture.encoding = T.sRGBEncoding;
  for (const a of window.__CPM_AV1029()) { if (!a || !a.root) continue; try { window.__CPM_CGTRADER_LOD_RUNTIME.activate(a, 'lod1', 'prova'); } catch (_e) { } /* [giro 3071] a macchina carica la camera resta lontana e il gioco passa quasi tutti al dettaglio basso: 0-1 corpi misurati. Il dettaglio che si giudica lo chiede la prova, il gioco lo rimette al fotogramma dopo */ let o = null, t = null; a.root.updateMatrixWorld(true); a.root.traverse(m => { if (!m.isSkinnedMesh || !m.material) return; for (let q = m; q; q = q.parent) if (!q.visible) return; if (m.material.name === 'HyperShirt' && m.geometry.attributes.position.count > 1500) o = m; if (m.geometry.userData.lod470 !== undefined) t = m; }); if (!o || !t) continue;
    const B = o.skeleton.bones.find(b => b.name === 'spine_03'), W = B.matrixWorld.clone().multiply(o.skeleton.boneInverses[o.skeleton.bones.indexOf(B)]), P = t.geometry.attributes.position; t.skeleton.update();
    const su = new T.Vector3(0, 1, 0).transformDirection(W), av = new T.Vector3(0, 0, 1).transformDirection(W), c = new T.Vector3(0, 1.48, 0).applyMatrix4(W);
    const cam = new T.OrthographicCamera(-.12, .12, .12, -.12, .01, 1); cam.position.copy(c).addScaledVector(av, .5); cam.up.copy(su); cam.lookAt(c); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
    const spenti = []; s.traverse(m => { if ((m.isMesh || m.isSprite || m.isPoints || m.isLine) && m !== t && m.visible) { spenti.push(m); m.visible = false; } }); for (let q = t.parent; q; q = q.parent) if (spenti.includes(q)) q.visible = true;
    const px = new Uint8Array(L * L * 4), r0 = rr.getRenderTarget(); rr.setRenderTarget(rt); rr.clear(); rr.render(s, cam); rr.readRenderTargetPixels(rt, 0, 0, L, L, px); rr.setRenderTarget(r0); spenti.forEach(m => { m.visible = true; }); window.__CAM = vc;
    const S = [], F = []; for (let i = 0; i < P.count; i++) { const x = Math.abs(P.getX(i)), y = P.getY(i), z = P.getZ(i); if (y < 1.465 || y > 1.505) continue; const l = x > .048 && x < .07 && z < -.02 && z > -.045, f = x < .04 && z > .005 && z < .035; if (!l && !f) continue;
      v.fromBufferAttribute(P, i); t.boneTransform(i, v); v.applyMatrix4(t.matrixWorld).project(cam); const X = Math.round((v.x + 1) * L / 2), Y = Math.round((v.y + 1) * L / 2); if (X < 0 || Y < 0 || X >= L || Y >= L) continue; const q = 4 * (Y * L + X), k = .3 * px[q] + .6 * px[q + 1] + .1 * px[q + 2]; if (px[q] > 0) (l ? S : F).push(k); }
    const m = b => b.sort((p, q) => p - q)[b.length >> 1]; if (S.length > 3 && F.length > 3) out.push(m(S) / m(F)); }
  rt.dispose(); return out;
}
async function braccio(rosso) {
  const prepara = p => p.addInitScript(r => { if (r) window.__CPM_NO_G1994 = 1; window.__CPM_GLB = true; window.__CPM_TOD = 'day'; const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const O = T.WebGLRenderer; const N = function (o) { const rr = new O(o); const r0 = rr.render.bind(rr); rr.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) { window.__RR = rr; window.__SC = s; window.__CAM = c; } return r0(s, c); }; return rr; }; N.prototype = O.prototype; T.WebGLRenderer = N; }, 5); }, rosso);
  const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Collo Prova' }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }, prepara });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 })); await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 120000 }); await page.evaluate(() => window.__CPM_AUTOPLAY(false));
  const R = []; for (const g of [13, 0, 50, 31, 8, 3, 21]) { /* [giro 2088] dalle prime tre scene a volte escono meno di 5 corpi a dettaglio pieno: si continua finche' bastano */ if (R.length >= 6 && ![13, 0, 50].includes(g)) break; await page.evaluate(n => window.__CPM_FORCE_SIT(n, true), g); let q = []; for (let k = 0; k < 12 && q.length < 3; k++) { await sleep(2000); q = await page.evaluate(misura); } R.push(...q); } await page.context().close(); return R;
}
const [v, r] = await Promise.all([braccio(false), braccio(true)]); await b.close(); srv.close();
const med = a => a.slice().sort((x, y) => x - y)[a.length >> 1], E = {};
for (const [n, a] of [['verde', v], ['rosso', r]]) { if (a.length < 5) { no(`${n}: non giudicato, ${a.length} corpi`); continue; } E[n] = med(a); console.log(`${n}: ${a.length} corpi · luce ai lati / davanti ${E[n].toFixed(2)}   [${a.map(x => x.toFixed(2)).join(' ')}]`); }
if (ok) { if (E.verde > 1.08) no('ai lati del collo la pelle e\' piu\' chiara'); if (E.rosso - E.verde < 0.1) no('il rosso non si distingue'); }
console.log(`collo-luce-1994: ${ok ? 'PASS' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
