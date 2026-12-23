#!/usr/bin/env node
/* [giro 1341 · PO-1568] GUARDIANO DEI TAGLI del piano vicino della camera di partita (_near1341, src/12). Negli highlight il piano vicino si allontana
   fino a 50 cm per dare precisione alle tribune su una profondita' a 16 bit: questo controllo dimostra che non taglia niente. Forza CPM_N scene (passo
   regolare su tutte le situations), in ogni scena campiona 6 pose vere della regia e ridisegna la stessa posa due volte, col piano vicino del gioco e
   con 10 cm: un pixel che cambia e' qualcosa tagliato. Stampa anche quanto spesso il piano vicino si e' allontanato (se mai: il guardiano non guarda).
   Verde: zero pixel tagliati (tetto CPM_TAGLI_MAX, 0) e piano allontanato in almeno meta' dei campioni. Braccio rosso: __CPM_NEAR1341X=3 (piano a 3 m)
   deve tagliare. Uso: node near-1341.mjs · CPM_N=24 · CPM_FLAGS='{"__CPM_NEAR1341X":3}' */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
import { CATTURA } from './lib/zfight-1341.mjs';
process.env.CPM_CHROME = process.env.CPM_CHROME || '/opt/pw-browsers/chromium';
const N = +(process.env.CPM_N || 24), MAXT = +(process.env.CPM_TAGLI_MAX || 0), FLAGS = process.env.CPM_FLAGS ? JSON.parse(process.env.CPM_FLAGS) : null;
const srv = await startServer(), b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 140)));
await page.addInitScript(CATTURA);
await page.addInitScript(f => { window.__CPM_GLB = true; window.__CPM_TOD = 'night'; if (f) Object.assign(window, f); }, FLAGS);
await openMatch(page, srv.address().port, { skipLoadAll: true, name: 'Near1341' }); await sleep(600);
const nSit = await page.evaluate(() => (typeof SITUATIONS !== 'undefined' ? SITUATIONS.length : 190));
let camp = 0, alzati = 0, tagliati = 0, peggio = null, nMax = 0; const fuoriBox = { n: 0 };
for (let k = 0; k < N; k++) {
  const gi = Math.floor(k * nSit / N);
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
  for (let s = 0; s < 6; s++) {
    await sleep(450);
    const r = await page.evaluate(() => { const R = window.__ZR, S = window.__ZS, C = window.__ZC; if (!R || !S || !C || !window.__CPM_NEAR1341F) return null; const ph = window.__CPM_PHASE && window.__CPM_PHASE(); if (!ph || ph.indexOf('hl_') !== 0) return { ph };
      const gl = R.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight; window.__CPM_NEAR1341F(); const n = C.near; const fuori = Math.abs(C.position.z) >= 35 || Math.abs(C.position.x) >= 50;
      const shot = v => { C.near = v; C.updateProjectionMatrix(); R.render(S, C); const px = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px); return px; };
      const a = shot(0.1), bb = shot(n); C.near = n; C.updateProjectionMatrix(); let d = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - bb[i]) + Math.abs(a[i + 1] - bb[i + 1]) + Math.abs(a[i + 2] - bb[i + 2]) > 90) d++;
      /* un pixel diverso e' un taglio solo se davanti alla camera c'e' davvero qualcosa piu' vicino del piano: distanza dalla scatola di ogni oggetto visibile */
      const T = THREE, bx = new T.Box3(), cp = C.position, fr = new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(C.projectionMatrix, C.matrixWorldInverse)); let dmin = 1e9, chi = null;
      S.traverseVisible(o => { if (!o.isMesh || !o.geometry) return; const g = o.geometry; if (!g.boundingBox) g.computeBoundingBox(); if (!g.boundingBox || o.isInstancedMesh) return; bx.copy(g.boundingBox).applyMatrix4(o.matrixWorld); if (o.isSkinnedMesh) bx.expandByScalar(0.3); if (!fr.intersectsBox(bx)) return; let v = bx.distanceToPoint(cp); if (v === 0 && !o.isSkinnedMesh) { /* la camera sta dentro la scatola (cupola, fascio di luce, tribuna intera): distanza dai triangoli */ const P = g.attributes.position, ix = g.index, nt = ix ? ix.count / 3 : P.count / 3, A = new T.Vector3(), B = new T.Vector3(), Cc = new T.Vector3(), tr = new T.Triangle(), q = new T.Vector3(); v = 1e9; for (let t = 0; t < nt && t < 20000; t++) { A.fromBufferAttribute(P, ix ? ix.getX(3 * t) : 3 * t).applyMatrix4(o.matrixWorld); B.fromBufferAttribute(P, ix ? ix.getX(3 * t + 1) : 3 * t + 1).applyMatrix4(o.matrixWorld); Cc.fromBufferAttribute(P, ix ? ix.getX(3 * t + 2) : 3 * t + 2).applyMatrix4(o.matrixWorld); tr.set(A, B, Cc); tr.closestPointToPoint(cp, q); const e = q.distanceTo(cp); if (e < v) v = e; } } if (v < dmin) { dmin = v; chi = (o.name || g.type) + '<' + ((o.parent && (o.parent.name || o.parent.type)) || ''); } });
      if (dmin >= n) d = 0;
      return { ph, n: +n.toFixed(3), d, dmin: +dmin.toFixed(2), chi, fuori, cam: [C.position.x, C.position.y, C.position.z].map(v => +v.toFixed(1)) }; });
    if (!r || r.n == null) continue; camp++; if (r.n > 0.11) alzati++; if (r.fuori) fuoriBox.n++; nMax = Math.max(nMax, r.n); tagliati += r.d; if (r.d > 0 && (!peggio || r.d > peggio.d)) peggio = { gi, ...r };
  }
}
await b.close(); srv.close();
console.log(`campioni ${camp} · piano vicino allontanato in ${alzati} (max ${nMax} m) · camera fuori dal rettangolo del campo in ${fuoriBox.n} · pixel tagliati ${tagliati}${peggio ? ' · peggiore ' + JSON.stringify(peggio) : ''}${pe.length ? ' · errori ' + pe.slice(0, 3).join(' | ') : ''}`);
const cieco = camp < N * 2 || alzati < camp / 2;
if (cieco) { console.log(`ROSSO: non giudicato (campioni ${camp}, piano allontanato ${alzati})`); process.exit(1); }
if (tagliati > MAXT || pe.length) { console.log(`ROSSO: ${tagliati} pixel tagliati dal piano vicino`); process.exit(1); }
console.log('VERDE: nessun pixel tagliato'); process.exit(0);
