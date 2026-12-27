#!/usr/bin/env node
/* [giro 1992 · PO-2219] GUARDIANO: lo stemma sul petto ha la forma del disegno. Partita, corpi accesi, tre scene ferme. Per ogni maglia a dettaglio pieno una
   camera guarda lo stemma di fronte alla stoffa, senza prospettiva; due disegni, con e senza stemma: la differenza e' lo stemma. Dai momenti dei suoi
   punti si leggono larghezza, altezza e inclinazione (rispetto al busto) e si confrontano con quelli della tela. Errore = quanto e' stretto o largo
   (logaritmo) e quanto e' inclinato. Verde: media dei corpi <= 0,7 x il rosso __CPM_NO_G1992 e larghezza media entro il 10% dal disegno.
   Meno di 5 corpi misurati = non giudicato.
   [giro 3161] In queste scene a dettaglio pieno (2009 vertici) c'e' ormai solo l'eroe, tre corpi in tutto: si misurano anche le maglie medie (988). */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(); let ok = true; const no = t => { ok = false; console.log('  ✗ ' + t); };
function misura() {
  if (typeof window.__CPM_AV1029 !== 'function' || !window.__CPM_AV1029()) return []; /* fra due scene la vista si rimonta */
  const T = THREE, rr = window.__RR, s = window.__SC, vc = window.__CAM, L = 256, rt = new T.WebGLRenderTarget(L, L), out = [];
  const mom = f => { let n = 0, x = 0, y = 0, a = 0, c = 0, d = 0; for (let j = 0; j < L; j++) for (let i = 0; i < L; i++) if (f(i, j)) { n++; x += i; y += j; a += i * i; c += j * j; d += i * j; } x /= n; y /= n; return { n, xx: a / n - x * x, yy: c / n - y * y, xy: d / n - x * y }; };
  for (const a of window.__CPM_AV1029()) { if (!a || !a.root) continue; let o = null; a.root.updateMatrixWorld(true); a.root.traverse(m => { if (!m.isSkinnedMesh || !m.material || m.material.name !== 'HyperShirt' || !m.material.userData.stemma1838) return; for (let v = m; v; v = v.parent) if (!v.visible) return; if (m.geometry.attributes.position.count > 900) o = m; }); if (!o) continue;
    const P = o.geometry.attributes.position, V = [], G = P.count > 1500 ? .05 : .08/* la maglia media ha meno vertici: finestra piu' larga */, M = o.skeleton.bones.find(q => q.name === 'spine_03'), i0 = o.skeleton.bones.indexOf(M), R = new T.Matrix4().multiplyMatrices(M.matrixWorld, o.skeleton.boneInverses[i0]); o.skeleton.update();
    for (let i = 0; i < P.count; i++) if (P.getZ(i) > 0 && Math.abs(P.getX(i) - .085) < G && Math.abs(P.getY(i) - 1.345) < G) { const v = new T.Vector3().fromBufferAttribute(P, i); o.boneTransform(i, v); V.push(v.applyMatrix4(o.matrixWorld)); } if (V.length < 4) continue;
    const c = V.reduce((p, q) => p.add(q), new T.Vector3()).multiplyScalar(1 / V.length), su = new T.Vector3(0, 1, 0).transformDirection(R), dx = new T.Vector3(1, 0, 0).transformDirection(R), av = new T.Vector3(0, 0, 1).transformDirection(R);
    /* normale della stoffa: piano ai minimi quadrati nel riferimento del busto */
    let A = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], B = [0, 0, 0]; for (const v of V) { const q = v.clone().sub(c), r = [q.dot(dx), q.dot(su), 1], z = q.dot(av); for (let i = 0; i < 3; i++) { B[i] += r[i] * z; for (let j = 0; j < 3; j++) A[i][j] += r[i] * r[j]; } } const D = new T.Matrix3().set(...A.flat()).invert(), k = new T.Vector3(...B).applyMatrix3(D), nn = av.clone().addScaledVector(dx, -k.x).addScaledVector(su, -k.y).normalize();
    const cam = new T.OrthographicCamera(-.09, .09, .09, -.09, .01, .5); cam.position.copy(c).addScaledVector(nn, .2); cam.up.copy(su); cam.lookAt(c); cam.updateMatrixWorld(); const pr = [], spenti = []; s.traverse(m => { if ((m.isMesh || m.isSprite || m.isPoints || m.isLine) && m !== o && m.visible) { spenti.push(m); m.visible = false; } }); for (let v = o.parent; v; v = v.parent) if (spenti.includes(v)) v.visible = true;
    let un = null; for (const w of [1, 0]) { _V1838.value = w; const px = new Uint8Array(L * L * 4), r0 = rr.getRenderTarget(); rr.setRenderTarget(rt); rr.clear(); rr.render(s, cam); rr.readRenderTargetPixels(rt, 0, 0, L, L, px); rr.setRenderTarget(r0); pr.push(px); } _V1838.value = 1; spenti.forEach(m => { m.visible = true; }); window.__CAM = vc;
    const m = mom((i, j) => { const q = 4 * (j * L + i); return Math.abs(pr[0][q] - pr[1][q]) + Math.abs(pr[0][q + 1] - pr[1][q + 1]) + Math.abs(pr[0][q + 2] - pr[1][q + 2]) > 12; });
    const sh = o.material, tq = sh.userData.stemma1838, cv = _TELE1838.get(tq).image, g = document.createElement('canvas'); g.width = g.height = L; g.getContext('2d').drawImage(cv, 0, 0, L * .076 / .083, L); const e = g.getContext('2d').getImageData(0, 0, L, L).data, t = mom((i, j) => e[4 * (j * L + i) + 3] > 128);
    out.push({ gk: !!a._isGk, n: m.n, largo: Math.sqrt(m.xx / m.yy) / Math.sqrt(t.xx / t.yy), storto: m.xy / Math.sqrt(m.xx * m.yy) }); }
  rt.dispose(); return out;
}
async function braccio(rosso) {
  const prepara = p => p.addInitScript(r => { if (r) window.__CPM_NO_G1992 = 1; window.__CPM_GLB = true; window.__CPM_TOD = 'day'; const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const O = T.WebGLRenderer; const N = function (o) { const rr = new O(o); const r0 = rr.render.bind(rr); rr.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) { window.__RR = rr; window.__SC = s; window.__CAM = c; } return r0(s, c); }; return rr; }; N.prototype = O.prototype; T.WebGLRenderer = N; }, 5); }, rosso);
  const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Stemma Prova' }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }, prepara });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 })); await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 120000 }); await page.evaluate(() => window.__CPM_AUTOPLAY(false));
  const R = []; for (const g of [13, 0, 50]) { await page.evaluate(n => window.__CPM_FORCE_SIT(n, true), g); await sleep(5000); R.push(...await page.evaluate(misura)); } await page.context().close(); return R.filter(x => x.n > 2000);
}
const [v, r] = await Promise.all([braccio(false), braccio(true)]); await b.close(); srv.close();
const M = (a, f) => a.reduce((s, x) => s + f(x), 0) / a.length, err = x => Math.hypot(Math.log(x.largo), x.storto), E = {};
for (const [n, a] of [['verde', v], ['rosso', r]]) { if (a.length < 5) { no(`${n}: non giudicato, ${a.length} corpi`); continue; } E[n] = M(a, err); console.log(`${n}: ${a.length} corpi · larghezza ${M(a, x => x.largo).toFixed(3)} del disegno · inclinazione ${M(a, x => x.storto).toFixed(3)} · errore ${E[n].toFixed(3)}   [${a.map(x => x.largo.toFixed(2)).join(' ')}]`); }
if (ok) { if (!(E.verde <= 0.7 * E.rosso)) no('la forma non e\' migliore del rosso'); if (Math.abs(M(v, x => x.largo) - 1) > 0.1) no('lo stemma e\' stretto o largo piu\' del 10%'); }
console.log(`stemma-1992: ${ok ? 'PASS' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
