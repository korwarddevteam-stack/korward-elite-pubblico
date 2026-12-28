#!/usr/bin/env node
/* [giro 2022 · PO-2249] GUARDIANO: la fascia sul polsino del portiere ha i bordi dritti. Partita, corpi accesi, tre scene ferme. Il guanto di ogni mano si disegna da solo, di lato
   all'avambraccio, da otto lati e senza prospettiva; due disegni col colore della fascia cambiato danno i suoi punti. Colonna per colonna si legge dove comincia e dove finisce la
   fascia: dentatura = quanto il bordo si scosta dalla curva liscia piu' vicina (mm, media). Verde: ogni mano <= 0,25 mm, la mano peggiore del rosso >= 0,4, e la fascia si vede in
   almeno 7 lati su 8. [giro 2113] il corpo medio ha ora il polso fitto come l'eroe e i denti li' non si formano piu' nemmeno col rosso: il rosso si
   provoca col polso rado del corpo leggero al posto del medio, e il verde ha anche un tetto suo, 0,14 mm (meta' del rosso di prima). Meno di 3 mani misurate = non giudicato.
   [giro 3229] il quadro era rimasto dove il polso stava prima e la fascia ne era uscita. Centrato di nuovo, ha fatto vedere la pelle che bucava la fascia su una mano su due
   (0,57-0,89 mm su quella mano, 0,15 dopo). Il rosso e' __CPM_NO_G3229 (il polsino di prima del 2022, sul corpo di oggi, i denti non li fa piu': 0,13 mm); il verde ha un tetto per mano, 0,25 mm. */
import fs from 'node:fs';
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(); let ok = true; const no = t => { ok = false; console.log('  ✗ ' + t); };
function misura() {
  if (typeof window.__CPM_AV1029 !== 'function' || !window.__CPM_AV1029()) return []; /* fra due scene la vista si rimonta */
  const T = THREE, rr = window.__RR, s = window.__SC, vc = window.__CAM, L = 200, rt = new T.WebGLRenderTarget(L, L), out = [];
  for (const a of window.__CPM_AV1029()) { if (!a || !a.root || !a._isGk) continue; const M = []; a.root.updateMatrixWorld(true); a.root.traverse(m => { if (!m.isSkinnedMesh || !Array.isArray(m.material) || !m.geometry.attributes.verso1792) return; for (let q = m; q; q = q.parent) if (!q.visible) return; M.push(m); });
    for (const t of M) { const la = t.geometry.attributes.position.getX(0) > 0 ? '_l' : '_r', O = n => t.skeleton.bones.find(b => b.name === n + la), H = O('hand').getWorldPosition(new T.Vector3()), E = O('lowerarm').getWorldPosition(new T.Vector3()), ax = H.clone().sub(E).normalize(), c = H.clone().addScaledVector(ax, -.068)/* [giro 3229] il polso dei corpi si e' allungato e la fascia, ferma sul guanto, era uscita dal quadro (a 26 mm dalla mano si leggeva solo il disegno del dorso): ora il quadro e' centrato 68 mm sotto la mano */, u = rr.properties.get(t.material[1]).uniforms; if (!u || !u.g1792) continue; const col = u.g1792.value[1], c0 = col.clone();
      const b1 = new T.Vector3(0, 1, 0).cross(ax).normalize(), b2 = ax.clone().cross(b1), sp = []; s.traverse(m => { if ((m.isMesh || m.isSprite || m.isPoints || m.isLine) && m !== t && m.visible) { sp.push(m); m.visible = false; } }); for (let q = t.parent; q; q = q.parent) if (sp.includes(q)) q.visible = true;
      let som = 0, n = 0, lati = 0; for (let k = 0; k < 8; k++) { const d = b1.clone().multiplyScalar(Math.cos(k * Math.PI / 4)).addScaledVector(b2, Math.sin(k * Math.PI / 4)), cam = new T.OrthographicCamera(-.05, .05, .05, -.05, .01, .4); cam.position.copy(c).addScaledVector(d, .2); cam.up.copy(ax); cam.lookAt(c); cam.updateMatrixWorld();
        const pr = [0, 1].map(w => { w ? col.setRGB(1, 0, 1) : col.setRGB(0, 1, 0); const px = new Uint8Array(L * L * 4), r0 = rr.getRenderTarget(); rr.setRenderTarget(rt); rr.clear(); rr.render(s, cam); rr.readRenderTargetPixels(rt, 0, 0, L, L, px); rr.setRenderTarget(r0); return px; }); col.copy(c0); window.__CAM = vc;
        const lo = [], hi = []; for (let x = 0; x < L; x++) { let p = -1, q = -1, i = -1; for (let y = 30; y <= 170; y++) { const f = y < 170 && Math.abs(pr[0][4 * (y * L + x)] - pr[1][4 * (y * L + x)]) > 40; if (f && i < 0) i = y; if (!f && i >= 0) { if (y - 1 - i > q - p) { p = i; q = y - 1; } i = -1; } } /* il tratto continuo piu' lungo: un puntino isolato non e' il bordo */ lo.push(p); hi.push(q); }
        let viste = 0; for (const e of [lo, hi]) { let P = []; for (let x = 0; x < L; x++) if (e[x] >= 0) P.push([x, e[x]]); const f = P.length * .12 | 0; P = P.slice(f, P.length - f); viste += P.length; if (P.length < 40) continue;
          /* la curva liscia piu' vicina (parabola, minimi quadrati): quello che avanza sono i denti */
          const A = [0, 1, 2].map(() => [0, 0, 0, 0]), m = P[P.length >> 1][0]; for (const [x, y] of P) { const v = [1, (x - m) / 50, ((x - m) / 50) ** 2, y]; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) A[i][j] += v[i] * v[j]; }
          for (let i = 0; i < 3; i++) for (let r = 0; r < 3; r++) if (r !== i) { const q = A[r][i] / A[i][i]; for (let j = 0; j < 4; j++) A[r][j] -= q * A[i][j]; }
          const c3 = A.map((r, i) => r[3] / r[i]); for (const [x, y] of P) { const t = (x - m) / 50; som += Math.abs(y - c3[0] - c3[1] * t - c3[2] * t * t); n++; } }
        if (viste > 60) lati++; }
      sp.forEach(m => { m.visible = true; }); if (n) out.push({ d: som / n * 100 / L, lati }); } }
  rt.dispose(); return out;
}
async function braccio(rosso) {
  const prepara = async p => { await p.addInitScript(r => { if (r) window.__CPM_NO_G3229 = 1; window.__CPM_GLB = true; window.__CPM_TOD = 'day'; const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const O = T.WebGLRenderer; const N = function (o) { const rr = new O(o); const r0 = rr.render.bind(rr); rr.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) { window.__RR = rr; window.__SC = s; window.__CAM = c; } return r0(s, c); }; return rr; }; N.prototype = O.prototype; T.WebGLRenderer = N; }, 5); }, rosso); };
  const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Guanti Prova' }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }, prepara });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 })); await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 120000 }); await page.evaluate(() => window.__CPM_AUTOPLAY(false));
  const R = []; for (const g of [13, 0, 50]) { await page.evaluate(n => window.__CPM_FORCE_SIT(n, true), g); let q = []; for (let k = 0; k < 8 && q.length < 2; k++) { await sleep(2000); q = await page.evaluate(misura); } R.push(...q); } await page.context().close(); return R;
}
const [v, r] = await Promise.all([braccio(false), braccio(true)]); await b.close(); srv.close();
const M = (a, f) => a.reduce((s, x) => s + f(x), 0) / a.length, E = {};
for (const [n, a] of [['verde', v], ['rosso', r]]) { if (a.length < 3) { no(`${n}: non giudicato, ${a.length} mani`); continue; } E[n] = M(a, x => x.d); console.log(`${n}: ${a.length} mani · dentatura ${E[n].toFixed(2)} mm   [${a.map(x => x.d.toFixed(2) + '/' + x.lati).join(' ')}]`); }
if (ok) { if (!(Math.max(...v.map(x => x.d)) <= 0.25 && Math.max(...r.map(x => x.d)) >= 0.4)) no('la fascia ha ancora i denti'); if (Math.min(...v.map(x => x.lati)) < 7) no('la fascia non gira attorno al polso'); }
console.log(`polsino-2022: ${ok ? 'PASS' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
