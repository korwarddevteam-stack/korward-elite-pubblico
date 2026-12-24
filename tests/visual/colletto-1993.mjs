#!/usr/bin/env node
/* [giro 1993 · PO-2220] GUARDIANO: il colletto non fa gradini. Partita, corpi accesi, tre scene ferme. Per ogni maglia a dettaglio pieno si prende il bordo della
   scollatura (punti che guardano in su attorno al collo), si mette in posa coi pesi veri e si guarda di quanto si sposta rispetto al busto: due punti vicini (meno di
   20 gradi) devono spostarsi quasi uguale. Gradino = differenza piu' grande fra vicini. Verde: gradino mediano <= 0,6 x il rosso __CPM_NO_G1993, e i punti
   nello stesso posto restano insieme (niente fessure). Meno di 5 corpi = non giudicato. */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(); let ok = true; const no = t => { ok = false; console.log('  ✗ ' + t); };
function misura() {
  if (typeof window.__CPM_AV1029 !== 'function' || !window.__CPM_AV1029()) return []; /* fra due scene la vista si rimonta */
  const T = THREE, out = [], v = new T.Vector3(), W = new T.Matrix4();
  for (const a of window.__CPM_AV1029()) { if (!a || !a.root) continue; let o = null; a.root.updateMatrixWorld(true); a.root.traverse(m => { if (!m.isSkinnedMesh || !m.material || m.material.name !== 'HyperShirt' || m.geometry.attributes.position.count < 1500) return; for (let q = m; q; q = q.parent) if (!q.visible) return; o = m; }); if (!o) continue;
    const P = o.geometry.attributes.position, N = o.geometry.attributes.normal, B = o.skeleton.bones.find(b => b.name === 'spine_03'); W.copy(B.matrixWorld).multiply(o.skeleton.boneInverses[o.skeleton.bones.indexOf(B)]).invert(); o.skeleton.update();
    const K = new Map(), R = []; let fess = 0;
    for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), r = Math.hypot(x, z + .03); if (r > .15 || y < 1.38) continue; v.fromBufferAttribute(P, i); o.boneTransform(i, v); v.applyMatrix4(o.matrixWorld).applyMatrix4(W); const p = [v.x - x, v.y - y, v.z - z], k = [x, y, z].map(c => Math.round(c * 1e5)).join(), u = K.get(k); if (u) { fess = Math.max(fess, Math.hypot(p[0] - u[0], p[1] - u[1], p[2] - u[2])); continue; } K.set(k, p); if (r < .085 && y > 1.46 && N.getY(i) > .75) R.push([Math.atan2(x, z + .03) * 57.3, p]); }
    R.sort((a, b) => a[0] - b[0]); let g = 0; for (let i = 1; i < R.length; i++) if (R[i][0] - R[i - 1][0] < 20) g = Math.max(g, Math.hypot(...[0, 1, 2].map(k => R[i][1][k] - R[i - 1][1][k]))); out.push({ n: R.length, g: g * 1000, fess: fess * 1000 }); }
  return out;
}
async function braccio(rosso) {
  const prepara = p => p.addInitScript(r => { if (r) window.__CPM_NO_G1993 = window.__CPM_NO_G2109 = 1;/* [giro 2109] anche i pesi di tutto il busto lisciano il bordo: il rosso li spegne tutti e due */ window.__CPM_GLB = true; window.__CPM_TOD = 'day'; const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const O = T.WebGLRenderer; const N = function (o) { const rr = new O(o); const r0 = rr.render.bind(rr); rr.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) { window.__RR = rr; window.__SC = s; window.__CAM = c; } return r0(s, c); }; return rr; }; N.prototype = O.prototype; T.WebGLRenderer = N; }, 5); }, rosso);
  const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Colletto Prova' }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }, prepara });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 })); await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 120000 }); await page.evaluate(() => window.__CPM_AUTOPLAY(false));
  const R = []; for (const g of [13, 0, 50, 31, 8, 3, 21]) { /* [giro 2088] dalle prime tre scene a volte escono meno di 5 corpi a dettaglio pieno: si continua finche' bastano */ if (R.length >= 6 && ![13, 0, 50].includes(g)) break; await page.evaluate(n => window.__CPM_FORCE_SIT(n, true), g); let q = []; for (let k = 0; k < 12 && q.length < 3; k++) { await sleep(2000); q = await page.evaluate(misura); } R.push(...q); } await page.context().close(); return R;
}
const [v, r] = await Promise.all([braccio(false), braccio(true)]); await b.close(); srv.close();
if (process.env.CPM_DETT) console.log(JSON.stringify([v, r]));
const med = a => a.slice().sort((x, y) => x - y)[a.length >> 1], E = {};
for (const [n, a] of [['verde', v], ['rosso', r]]) { if (a.length < 5) { no(`${n}: non giudicato, ${a.length} corpi`); continue; } E[n] = med(a.map(x => x.g)); console.log(`${n}: ${a.length} corpi · gradino mediano ${E[n].toFixed(1)} mm, massimo ${Math.max(...a.map(x => x.g)).toFixed(1)} · fessure ${Math.max(...a.map(x => x.fess)).toFixed(2)} mm`); }
if (ok) { if (!(E.verde <= 0.6 * E.rosso)) no('il bordo fa ancora gradini'); if (Math.max(...v.map(x => x.fess)) > Math.max(0.05, ...r.map(x => x.fess))) no('il bordo si apre'); }
console.log(`colletto-1993: ${ok ? 'PASS' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
