#!/usr/bin/env node
/* GUARDIANO giro 3960 (PO-4187): le braccia dei calciatori sono da calciatore, su ogni livello del corpo.
   Stessa pagina, modello caricato due volte (con e senza il giro): giri misurati sulla pelle nella posa di costruzione, in % della forma di prima.
   A · avambraccio (ventre) +15% o piu' e braccio sopra il gomito +9% o piu' (nei corpi leggeri gli anelli della pelle sono pochi e cadono dove il muscolo finisce); B · polso uguale (2%) e gomito entro il 12%;
   C · la manica resta fuori dalla pelle: nessun punto di pelle sotto la manica oltre la stoffa, a braccia basse, alzate e davanti al petto (non peggio di prima); D · il ritocco costa meno di 250 ms in tutto a modello.
   Rosso: CPM_ROSSO=1 (window.__CPM_NO_G3960) deve uscire 1 su A. */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser();
const giro = async no => { const page = await b.newPage(); await installCdnRoutes(page); if (no) await page.addInitScript(() => { window.__CPM_NO_G3960 = 1; });
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => { try { return typeof loadGLB === 'function' && typeof corpoCG23 === 'function'; } catch (e) { return false; } }, null, { timeout: 60000 });
  const r = await page.evaluate(async () => { const T = THREE, out = {}, G4 = ['getX', 'getY', 'getZ', 'getW'], roh = await loadGLB('./assets/cgtrader-clip-rohr.glb');
    for (const liv of ['lod0', 'lod1', 'lod2']) { const pkg = await loadGLB(`./assets/cgtrader-review-${liv}-kit-adapter.glb`), q = out[liv] = { giri: {}, buchi: {} };
      for (const nome of ['idle', 'rohr-fist-up-cheering', 'rohr-clapping-hands-up']) { const clip = pkg.animations.concat(roh.animations).find(c => c.name === nome), av = corpoCG23(pkg, { shirt: '#c22', shorts: '#eee', socks: '#c22', altezza: 1.8 }), mx = new T.AnimationMixer(av); mx.clipAction(clip).play(); mx.setTime(0.5); av.updateMatrixWorld(true);
        const B = {}; av.traverse(o => { if (o.isBone && !B[o.name]) B[o.name] = o; }); const P = n => B[n].getWorldPosition(new T.Vector3()); let buchi = 0, sotto = 0;
        for (const l of ['l', 'r']) { const J = ['upperarm_', 'lowerarm_', 'hand_'].map(n => P(n + l)), pelle = [[], []], stoffa = [];
          av.traverse(m => { if (!m.isSkinnedMesh) return; const mg = /Shirt/.test([].concat(m.material).map(x => x.name).join()), F = m.geometry.attributes, sk = m.skeleton, v = new T.Vector3();
            for (let i = 0; i < F.position.count; i++) { const w = [0, 0]; for (const f of G4) { const n = sk.bones[F.skinIndex[f](i)].name; if (n.endsWith('_' + l)) { if (/^upperarm/.test(n)) w[0] += F.skinWeight[f](i); else if (/^lowerarm/.test(n)) w[1] += F.skinWeight[f](i); } } if (w[0] + w[1] < 0.7) continue; const k = w[0] >= w[1] ? 0 : 1;
              v.fromBufferAttribute(F.position, i); m.boneTransform(i, v); v.applyMatrix4(m.matrixWorld); const a = J[k + 1].clone().sub(J[k]), L = a.length(); a.normalize(); const d = v.clone().sub(J[k]), t = d.dot(a) / L; d.addScaledVector(a, -t * L); if (mg) { if (!k) stoffa.push({ t, d }); } else pelle[k].push({ t, d }); } });
          if (nome === 'idle') for (const [n, k, t0, t1] of [['braccio', 0, 0.68, 0.88], ['gomito', 0, 0.93, 1.1], ['ventre', 1, 0.12, 0.45], ['polso', 1, 0.82, 1.02]]) { const S = pelle[k].filter(x => x.t >= t0 && x.t < t1); if (S.length < 3) continue; const c = S.reduce((a, x) => a.add(x.d), new T.Vector3()).divideScalar(S.length); (q.giri[n] = q.giri[n] || []).push(S.reduce((a, x) => a + x.d.distanceTo(c), 0) / S.length * 100); }
          if (!stoffa.length) continue; const orlo = Math.max(...stoffa.map(x => x.t)); for (const x of pelle[0]) { if (x.t > orlo - 0.03 || x.t < 0.3) continue; sotto++; const vic = stoffa.map(s => [s.d.angleTo(x.d) + Math.abs(s.t - x.t) * 3, s]).sort((a, b) => a[0] - b[0]).slice(0, 3); const R = vic.reduce((a, y) => a + y[1].d.length(), 0) / vic.length; if (vic[0][0] < 0.5 && x.d.length() > R + 0.002) buchi++; } }
        q.buchi[nome] = [buchi, sotto]; } }
    return { out, w: window.__CPM_G3960W || [], err: window.__CPM_E3960 || null }; }); await page.close(); return r; };
const [R, Z] = await Promise.all([giro(ROSSO), giro(true)]); await b.close(); srv.close(); let ko = 0; const dico = (ok, t) => { if (!ok) ko++; console.log((ok ? '  ok  ' : '  NO  ') + t); };
for (const liv of ['lod0', 'lod1', 'lod2']) { const r = R.out[liv], z = Z.out[liv], m = (o, n) => (o.giri[n] || []).reduce((a, x) => a + x, 0) / ((o.giri[n] || []).length || 1), k = n => m(z, n) ? m(r, n) / m(z, n) - 1 : NaN, pc = n => `${n} ${m(z, n).toFixed(2)}→${m(r, n).toFixed(2)} cm (${(k(n) * 100).toFixed(0)}%)`;
  dico(k('ventre') >= 0.15, `A ${liv} ${pc('ventre')}`); dico(k('braccio') >= 0.09, `A ${liv} ${pc('braccio')}`); dico(Math.abs(k('polso')) <= 0.02, `B ${liv} ${pc('polso')}`); dico(Math.abs(k('gomito')) <= 0.12, `B ${liv} ${pc('gomito')}`);
  for (const n in r.buchi) dico(r.buchi[n][0] <= z.buchi[n][0] + 1, `C ${liv} ${n}: pelle fuori dalla manica ${r.buchi[n][0]} su ${r.buchi[n][1]} (prima ${z.buchi[n][0]})`); }
if (!ROSSO) { const ms = Math.max(...R.w.map(x => x.ms)); dico(R.w.length > 0 && ms < 250, `D ritocco piu' lento ${ms} ms · ${R.w.map(x => x.n + '/' + x.ms).join(' ')}`); } dico(!R.err, 'nessun errore ' + (R.err || ''));
console.log(ko ? `muscoli-3960 ROSSO (${ko})` : 'muscoli-3960 VERDE'); process.exit(ko ? 1 : 0);
