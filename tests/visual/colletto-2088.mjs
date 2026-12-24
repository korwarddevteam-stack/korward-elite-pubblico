#!/usr/bin/env node
/* [giro 2088 · PO-2315] GUARDIANO: sul retro del colletto non spunta la fodera. Scena vera (gi13, corpi in posa): per ogni corpo in campo si tirano raggi da dietro, un poco dall'alto, sulla
   fascia di 10 mm sotto il bordo del colletto; se la prima cosa colpita della maglia e' il rovescio della stoffa, li' la fodera sta davanti (lo strappo scuro). Quota sui raggi andati a segno, percento.
   Verde: media di tutti i corpi <= 0,1% e corpo peggiore <= 1% (misurato 0,00 e 0,00). Rosso (CPM_ROSSO=1, __CPM_NO_G2088): media >= 0,25% e peggiore >= 2% (misurato 0,38-0,52 e 3,1-3,8). */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser();
const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Colletto Prova' }, { pagina: { viewport: { width: 384, height: 758 } }, prepara: p => p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_CER_HOLD = 1; window.__CPM_TOD = 'day'; if (r) window.__CPM_NO_G2088 = 1; }, ROSSO) });
await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 90000 });
await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 }));
await page.waitForFunction(() => window.__CPM_PHASE() === 'playing', null, { timeout: 180000 });
await page.evaluate(() => window.__CPM_AUTOPLAY(false)); await sleep(600); await page.evaluate(() => window.__CPM_FORCE_SIT(13, true));
await page.waitForFunction(() => { const A = window.__CPM_AV1029 && window.__CPM_AV1029(); return !!A && A.filter(a => a && a.root && a.root.visible).length >= 15; }, null, { timeout: 150000 }).catch(() => {}); await sleep(6000);
const R = await page.evaluate(() => { const T = THREE, out = [], fatti = new Set(); window.__CPM_FROZEN = true;
  for (const a of window.__CPM_AV1029()) { if (!a || !a.root || !a.proc) continue; const M = []; a.root.traverse(o => { if (o.isSkinnedMesh && o.material && o.material.name === 'HyperShirt') M.push(o); });
    for (const m of M) { const g = m.geometry, P = g.attributes.position, I = g.index; if (P.count > 3000 && fatti.has(P.count)) continue; a.root.updateMatrixWorld(true); m.skeleton.update();
      const v = new T.Vector3(), W = new Map(), w = i => { let q = W.get(i); if (!q) { v.fromBufferAttribute(P, i); m.boneTransform(i, v); q = v.clone().applyMatrix4(m.matrixWorld); W.set(i, q); } return q; };
      const F = []; let cima = null; for (let t = 0; t < I.count; t += 3) { const k = [I.getX(t), I.getX(t + 1), I.getX(t + 2)]; if (k.every(i => P.getY(i) < 1.40 || P.getZ(i) > -0.02)) continue; F.push(k.map(w)); }
      const bordo = []; for (let i = 0; i < P.count; i++) if (P.getY(i) > 1.514 && P.getZ(i) < -0.055) bordo.push(w(i)); if (bordo.length < 6 || F.length < 20) { out.push({ n: P.count, q: null }); continue; }
      /* asse: dal davanti della maglia al bordo dietro, in orizzontale */ let c = new T.Vector3(); let nc = 0; for (let i = 0; i < P.count; i++) if (P.getY(i) > 1.40 && P.getZ(i) > 0.03) { c.add(w(i)); nc++; } c.multiplyScalar(1 / nc); const d = new T.Vector3(); bordo.forEach(p => d.add(p)); d.multiplyScalar(1 / bordo.length); const av = c.clone().sub(d); av.y = 0; av.normalize(); const lato = new T.Vector3(av.z, 0, -av.x);
      const S = bordo.map(p => ({ s: p.clone().sub(d).dot(lato), y: p.y })).sort((x, y) => x.s - y.s), alto = s => { let y = -9; for (let i = 0; i < S.length; i++) if (Math.abs(S[i].s - s) < .02) y = Math.max(y, S[i].y); return y; };
      let hit = 0, rov = 0; const ray = new T.Ray(), dir = av.clone().add(new T.Vector3(0, -.3, 0)).normalize(), h = new T.Vector3(), n = new T.Vector3(), e = new T.Vector3();
      const s0 = S[0].s, s1 = S[S.length - 1].s; for (let q = 0; q < 160; q++) { const s = s0 + (s1 - s0) * (q + .5) / 160, y = alto(s); if (y < 0) continue; for (let r = 0; r < 20; r++) { const p = d.clone().addScaledVector(lato, s); p.y = y - .0005 - r * .0005; ray.origin.copy(p).addScaledVector(dir, -.4); ray.direction.copy(dir); let best = 9, segno = 0;
        for (const [A, B, C] of F) { if (!ray.intersectTriangle(A, B, C, false, h)) continue; const l = h.distanceTo(ray.origin); if (l < best) { best = l; n.subVectors(B, A).cross(e.subVectors(C, A)); segno = n.dot(dir); } } if (best < 9) { hit++; if (segno > 0) rov++; } } }
      fatti.add(P.count); out.push({ n: P.count, q: hit > 800 ? 100 * rov / hit : null }); } } return out; });
await b.close(); srv.close(); const G = R.filter(r => r.q !== null && r.n < 3000), media = G.reduce((s, r) => s + r.q, 0) / (G.length || 1), max = Math.max(0, ...G.map(r => r.q));
console.log(`${ROSSO ? '[rosso]' : '[verde]'} maglie ${G.length} (tipi ${[...new Set(R.map(r => r.n))].join(', ')}) · fodera davanti: media ${media.toFixed(2)}% · peggiore ${max.toFixed(2)}% · non lette ${R.filter(r => r.q === null).length}`);
let ok; if (G.length < 12) { ok = false; console.log('  ✗ non giudicato: troppe poche maglie'); } else ok = ROSSO ? media >= .25 && max >= 2 : media <= .1 && max <= 1;
console.log(`colletto-2088: ${ok ? (ROSSO ? 'il rosso vede il difetto' : 'PASS') : (ROSSO ? 'NON SEPARA' : 'ROSSO')}`); process.exit(ok ? 0 : 1);
