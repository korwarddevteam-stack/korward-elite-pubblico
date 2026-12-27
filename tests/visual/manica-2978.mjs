#!/usr/bin/env node
/* GUARDIANO giro 2978 (PO-3205): la manica corta poggia sul braccio. Modello a riposo, lod0, tratto fra 0,60 e 0,76 dell'omero (l'orlo): distanza media dall'asse
   dell'osso di stoffa e pelle nello spicchio di sopra (45 gradi per parte). VERDE: la stoffa sta fra 0,2 e 1,5 cm sopra la pelle, sui due lati. Misurato: verde 0,6-1,0, prima 2,1-2,6.
   ROSSO (window.__CPM_NO_G2978): oltre 1,5. Uso: npm run manica-2978 */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext(), page = await ctx.newPage(); await installCdnRoutes(page); if (rosso) await page.addInitScript(() => { window.__CPM_NO_G2978 = 1; });
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => { try { return typeof loadGLB === 'function'; } catch (e) { return false; } }, null, { timeout: 90000 });
  const r = await page.evaluate(async () => { const T = THREE, g = await loadGLB('./assets/cgtrader-review-lod0-kit-adapter.glb'), M = [], out = {}; g.scene.traverse(m => { if (m.isSkinnedMesh) M.push(m); });
    for (const l of ['l', 'r']) { const s = M[0].skeleton, P = n => new T.Vector3().setFromMatrixPosition(s.boneInverses[s.bones.findIndex(x => x.name === n)].clone().invert()), U = P('upperarm_' + l), a = P('lowerarm_' + l).sub(U), L = a.length(); a.normalize(); const su = new T.Vector3(0, 1, 0).addScaledVector(a, -a.y).normalize(), D = { stoffa: [0, 0], pelle: [0, 0] };
      for (const m of M) { const F = m.geometry.attributes, k = /Shirt/i.test([].concat(m.material).map(x => x.name).join()) ? 'stoffa' : 'pelle';
        for (let i = 0; i < F.position.count; i++) { let w = 0; for (const f of ['getX', 'getY', 'getZ', 'getW']) if (new RegExp('^(upperarm|lowerarm)\\w*_' + l + '$').test(m.skeleton.bones[F.skinIndex[f](i)].name)) w += F.skinWeight[f](i); if (w < 0.7) continue;
          const v = new T.Vector3().fromBufferAttribute(F.position, i).applyMatrix4(m.bindMatrix).sub(U), t = v.dot(a) / L; if (t < 0.6 || t > 0.76) continue; v.addScaledVector(a, -t * L); const d = v.length(); if (v.dot(su) / d < 0.707) continue; D[k][0] += d * 100; D[k][1]++; } }
      out[l] = { gioco: +(D.stoffa[0] / D.stoffa[1] - D.pelle[0] / D.pelle[1]).toFixed(2), n: [D.stoffa[1], D.pelle[1]] }; } return out; });
  await ctx.close(); return r; }
const V = await braccio(false), R = await braccio(true); await b.close(); srv.close(); console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
const bene = r => ['l', 'r'].every(l => r[l].gioco >= 0.2 && r[l].gioco <= 1.5), letto = [V, R].every(r => ['l', 'r'].every(l => Math.min(...r[l].n) >= 5)), ok = letto && bene(V) && !bene(R);
console.log(ok ? '✅ manica-2978: verde col verde, rosso col rosso' : `❌ manica-2978${letto ? '' : ': non giudicato'}`); process.exit(ok ? 0 : 1);
