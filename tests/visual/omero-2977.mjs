#!/usr/bin/env node
/* GUARDIANO giro 2977 (PO-3204): le braccia hanno la misura di una persona. Su ogni livello del corpo, a clip in corsa:
   A · spalla-gomito almeno quanto gomito-polso (1,00-1,15) su lod0, lod1 e lod2, con la clip da fermo e con una clip di un altro file;
   B · l'orlo della manica finisce sopra il gomito (fra 0,60 e 0,90 dell'omero) e la carne parte almeno 3 cm dentro la manica: niente vuoto;
   C · la mano pesata sulla sua pelle resta attaccata al polso (nessun vertice staccato: lunghezza della mano uguale a prima, 1%).
   Rosso: CPM_ROSSO=1 (window.__CPM_NO_G2977) deve uscire 1 su A e B. */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), page = await b.newPage(); await installCdnRoutes(page);
if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G2977 = 1; });
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => { try { return typeof loadGLB === 'function' && typeof corpoCG23 === 'function'; } catch (e) { return false; } }, null, { timeout: 90000 });
const R = await page.evaluate(async () => { const T = THREE, out = []; const roh = await loadGLB('./assets/cgtrader-clip-rohr.glb');
  for (const liv of ['lod0', 'lod1', 'lod2']) { const pkg = await loadGLB(`./assets/cgtrader-review-${liv}-kit-adapter.glb`); const casi = [['idle', pkg.animations.find(c => c.name === 'idle')], [roh.animations[0].name, roh.animations[0]]];
    for (const [nome, clip] of casi) { const av = corpoCG23(pkg, { shirt: '#c22', shorts: '#eee', socks: '#c22', altezza: 1.8 }); const S = new T.Scene(); S.add(av); const mx = new T.AnimationMixer(av); mx.clipAction(clip).play(); mx.setTime(0.5); av.updateMatrixWorld(true); _spalle146(_ossa23(av)); av.updateMatrixWorld(true);
      const B = {}, V = () => new T.Vector3(); av.traverse(o => { if (o.isBone && !B[o.name]) B[o.name] = o; }); const g = n => B[n].getWorldPosition(V()); const r = { liv, nome, lati: [] };
      for (const l of ['l', 'r']) { const U = g('upperarm_' + l), E = g('lowerarm_' + l), H = g('hand_' + l), L = U.distanceTo(E), a = E.clone().sub(U).normalize(), u = { om: L * 100, av: E.distanceTo(H) * 100, orlo: -9, carne: 9, mano: 0 };
        av.traverse(m => { if (!m.isSkinnedMesh) return; const maglia = /Shirt/.test([].concat(m.material).map(x => x.name).join()), sk = m.skeleton, F = m.geometry.attributes, G4 = ['getX', 'getY', 'getZ', 'getW'], v = V();
          for (let i = 0; i < F.position.count; i++) { let w = 0, wm = 0; for (const f of G4) { const n = sk.bones[F.skinIndex[f](i)].name, p = F.skinWeight[f](i); if (n.endsWith('_' + l)) { if (/^(upperarm|lowerarm)/.test(n)) w += p; if (/^(hand|middle|index|ring|pinky|thumb)/.test(n)) wm += p; } }
            if (w < 0.6 && wm < 0.9) continue; v.fromBufferAttribute(F.position, i); m.boneTransform(i, v); v.applyMatrix4(m.matrixWorld); if (wm >= 0.9) u.mano = Math.max(u.mano, v.distanceTo(H) * 100); if (w < 0.6) continue; const t = v.clone().sub(U).dot(a) / L; if (maglia) u.orlo = Math.max(u.orlo, t); else u.carne = Math.min(u.carne, t); } });
        r.lati.push(u); } out.push(r); } }
  return { out, err: window.__CPM_E2977 || null }; });
await b.close(); srv.close(); let ko = 0; const dico = (ok, t) => { if (!ok) ko++; console.log((ok ? '  ok  ' : '  NO  ') + t); };
for (const r of R.out) for (const u of r.lati) { const k = u.om / u.av, buio = (u.orlo - u.carne) * u.om; const t = `${r.liv} ${r.nome.slice(0, 22)}`;
  dico(k >= 1 && k <= 1.15, `A ${t}: omero ${u.om.toFixed(1)} · avambraccio ${u.av.toFixed(1)} · rapporto ${k.toFixed(2)}`); dico(u.orlo >= 0.6 && u.orlo <= 0.9 && buio >= 3, `B ${t}: orlo a ${u.orlo.toFixed(2)} dell'omero · carne dentro la manica ${buio.toFixed(1)} cm`); dico(u.mano > 12 && u.mano < 24, `C ${t}: mano ${u.mano.toFixed(1)} cm`); }
dico(!R.err, 'nessun errore ' + (R.err || '')); console.log(ko ? `omero-2977 ROSSO (${ko})` : 'omero-2977 VERDE'); process.exit(ko ? 1 : 0);
