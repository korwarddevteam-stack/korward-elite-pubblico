#!/usr/bin/env node
/* [giro 3460 · PO-3687] GUARDIANO aspetto-bimbi-3460 — `npm run aspetto-bimbi-3460`. UN BAMBINO SEMBRA UN BAMBINO (Antonio 28/12 «il bimbo sembra una scimmietta in tutte le scene 3D»).
   Gli stessi corpi delle scene (bimbo2570) a 2, 4, 6, 8 e 11 anni, misurati sulla pelle disegnata e sulle ossa:
   A) la testa: altezza totale / altezza della testa cresce con l'eta' e sta fra 4,5 e 5,4 a 2 anni, fra 5,9 e 6,8 a 11 (tabelle di crescita: circa 5 e 6,5);
   B) le braccia: dalla spalla al polso, sull'altezza, sotto 0,28 a ogni eta' (prima 0,287, «troppo lunghe rispetto al corpo»);
   C) il viso: occhio (sfera) piu' grande di almeno il 12% rispetto alla testa di prima, orecchie che sporgono meno, bocca meno sporgente rispetto al naso;
   D) il peso: triangoli e disegni non oltre quelli di prima, un corpo pronto in non piu' di 250 ms oltre il braccio rosso (mediana), secondo corpo della stessa eta' e dello stesso viso senza geometrie nuove;
   F) la stoffa non si strappa: nessun punto del corpo scavalca quello accanto o la meta' del corpo (i calzoncini corti lasciavano vedere la pelle);
   E) nessun errore in pagina, forma applicata a tutti.
   ROSSO window.__CPM_NO_G3460, girato qui dentro: A e B cadono. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ETA = [2, 4, 6, 8, 11], srv = await startServer(), b = await launchBrowser(), guai = [], dice = (ok, t) => { console.log(`  ${ok ? 'ok' : 'NO'} ${t}`); if (!ok) guai.push(t); };
async function giro(rosso) { const p = await (await b.newContext({ viewport: { width: 400, height: 400 } })).newPage(), err = []; await installCdnRoutes(p); p.on('pageerror', e => err.push(e.message)); p.on('console', m => m.type() === 'error' && /3460/.test(m.text()) && err.push(m.text()));
  await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_NO_G3462 = 1; window.__CPM_NO_G3462M = 1; window.__CPM_NO_G3462S = 1; /* [giro 3462] qui si provano le teste di riserva; quelle nuove le prova bimbi-3462 */ if (r) window.__CPM_NO_G3460 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load' });
  await p.waitForFunction(() => typeof bimbo2570 === 'function' && !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(500);
  const R = await p.evaluate(async eta => { const T = THREE, q = await carica2570({ clip: true, bimbo: true }), s = new T.Scene(), K = kitCG489(new Map()), r = new T.WebGLRenderer(); r.setSize(200, 200); const ms = [], F = [];
    const fa = (a, i, seme) => { const h = 0.78 + a * 0.065, t = performance.now(), o = bimbo2570(s, q.pkg, q.pkgB, K, { x: 0, z: 0, ry: 0, h, seme, viso: 0, pelle: 1, capelli: '#3a2614', clips: q.clips, clip: 'idle', vel: 0.3 }); ms.push(performance.now() - t); return [o, h]; };
    const geo = o => { const L = []; o.rig.kid.traverse(x => { if (x.isMesh) L.push(x.geometry.uuid); }); return L.sort().join(); };
    for (const [i, a] of eta.entries()) { const [o, h] = fa(a, i, 'asp' + i), kid = o.rig.kid, g = {}, B = {}; kid.traverse(x => { if (x.isMesh) { const n = ([].concat(x.material)[0] || {}).name || ''; g[/Skin_Head/.test(n) ? 'viso' : /Scalp/.test(n) ? 'capo' : /Eyelash|Cornea/.test(n) ? 'altro' : /Eye/.test(n) ? 'occhi' : 'x' + n] = x.geometry; for (const z of (x.skeleton ? x.skeleton.bones : [])) if (!B[z.name]) B[z.name] = z; } });
      const box = (G, f) => { const P = G.attributes.position, P0 = ((G.userData || {}).base3460 || G).attributes.position, m = new T.Box3(), v = new T.Vector3(), w = new T.Vector3(); for (let j = 0; j < P.count; j++) { w.fromBufferAttribute(P0, j); if (!f || f(w)) m.expandByPoint(v.fromBufferAttribute(P, j)); } return m; };
      /* a riposo, in cm del modello: il piede sta a 0 */const cima = Math.max(box(g.viso).max.y, 0), mento = box(g.viso, v => Math.abs(v.x) < 1.5 && v.y > 131.5 && v.z > 4).min.y, d = (x, y) => B[x].getWorldPosition(new T.Vector3()).distanceTo(B[y].getWorldPosition(new T.Vector3()));
      const oc = box(g.occhi, v => v.x > 0), or = box(g.viso, v => v.x > 7.4 && v.y > 139 && v.y < 147 && v.z < 0), cr = box(g.viso, v => v.y > 148), bo = box(g.viso, v => Math.abs(v.x) < 1.2 && v.y > 135.6 && v.y < 137.4 && v.z > 6), na = box(g.viso, v => Math.abs(v.x) < 1.2 && v.y > 139 && v.y < 141);
      s.children.forEach(x => { x.visible = x === kid; }); const c = new T.PerspectiveCamera(40, 1, 0.05, 50); c.position.set(0, h * 0.6, 3); c.lookAt(0, h * 0.5, 0); r.render(s, c); const tri = r.info.render.triangles, calls = r.info.render.calls;
      /* il corpo non passa mai la meta': da dentro a fuori le distanze crescono sempre */let strappi = 0; const fm = kid.userData.forma3460; if (fm) for (let y = 4; y < 124; y += 4) { let px = -1e-6; for (let x = 0; x < 12; x += 0.4) { const X = fm.F([x, y, 0])[0]; if (X < px) strappi++; px = X; } }
      F.push({ a, strappi, forma: !!kid.userData.forma3460, teste: 155 / (cima - mento), braccio: (d('R_Upperarm', 'R_Forearm') + d('R_Forearm', 'R_Hand')) / h, occhio: (oc.max.y - oc.min.y) / (cima - mento), orecchie: or.max.x / cr.max.x, muso: (bo.max.z - na.max.z) / (cima - mento), tri, calls }); }
    const n1 = geo(fa(6, 0, 'asp2')[0]), n2 = geo(fa(6, 0, 'asp2')[0]); return { F, ms: ms.slice(1, 5).sort((x, y) => x - y)[2], primo: ms[0], uguali: n1 === n2 }; }, ETA); await p.context().close(); return { ...R, err }; }
const V = await giro(0), R = await giro(1); await b.close(); srv.close();
const f = (x, k, n = 2) => x.F.map(v => v[k].toFixed(n)).join(' '), a = V.F, r = R.F, ta = F => F.every((v, i) => !i || v.teste > F[i - 1].teste) && F[0].teste >= 4.5 && F[0].teste <= 5.4 && F[4].teste >= 5.9 && F[4].teste <= 6.8, br = F => F.every(v => v.braccio < 0.28);
dice(ta(a), `A) teste nell'altezza a ${ETA.join(', ')} anni: ${f(V, 'teste')} (prima ${f(R, 'teste')})`);
dice(br(a), `B) braccio / altezza: ${f(V, 'braccio', 3)} (prima ${f(R, 'braccio', 3)})`);
dice(a.every((v, i) => v.occhio >= r[i].occhio * 1.12 && v.orecchie < r[i].orecchie && v.muso < r[i].muso), `C) occhio ${f(V, 'occhio', 3)} (prima ${f(R, 'occhio', 3)}) · orecchie ${f(V, 'orecchie')} (${f(R, 'orecchie')}) · bocca oltre il naso ${f(V, 'muso', 3)} (${f(R, 'muso', 3)})`);
dice(a.every((v, i) => v.tri <= r[i].tri && v.calls <= r[i].calls) && V.ms - R.ms <= 250 && V.uguali, `D) triangoli ${a[2].tri} (${r[2].tri}), disegni ${a[2].calls} (${r[2].calls}), un corpo in ${V.ms.toFixed(0)} ms (${R.ms.toFixed(0)}), il primo ${V.primo.toFixed(0)} (${R.primo.toFixed(0)}), secondo uguale senza geometrie nuove: ${V.uguali}`);
dice(a.every(v => v.strappi === 0), `F) punti che scavalcano la meta' o il vicino: ${a.map(v => v.strappi).join(' ')}`);
dice(!V.err.length && !R.err.length && a.every(v => v.forma) && r.every(v => !v.forma), 'E) forma applicata, nessun errore ' + [...V.err, ...R.err].slice(0, 2).join(' '));
dice(!ta(r) && !br(r), 'ROSSO __CPM_NO_G3460: testa e braccia cadono');
console.log(`${guai.length ? 'ROSSO' : 'VERDE'} aspetto-bimbi-3460`); process.exit(guai.length ? 1 : 0);
