#!/usr/bin/env node
/* GUARDIANO giri 2982 e 2983 (PO-3209, PO-3210): due esultanze guardate da vicino, nella partita vera col corpo CGTrader.
   A · cup_ears (orecchie577): le mani stanno di lato alla testa, all'altezza delle orecchie: la punta delle dita a meno di 20 cm dal centro della testa, mai davanti al viso, e i gomiti sotto le mani;
   B · knee_slide (ginocchia577): a gesto pieno il punto piu' basso della pelle sta fra -3 e +4 cm dal prato (prima 13-15 cm: il corpo era sospeso).
      Il riferimento si prende al primo fotogramma del gesto e dipende dalla fase della corsa: qui si parte da quello misurato in partita coi piedi staccati (0,194).
   I tempi sono quelli del gesto, non dell'orologio. Rosso: CPM_ROSSO=1 (window.__CPM_NO_G2982 e __CPM_NO_G2983) deve uscire 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser();
async function esultanza(id, clip) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'night'; if (r) { window.__CPM_NO_G2982 = 1; window.__CPM_NO_G2983 = 1; } }, ROSSO);
  await openMatch(page, srv.address().port, { name: 'Vic2982' }); await sleep(1400);
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 60000 }).catch(() => {});
  await page.evaluate(id => { const g = window.goalContext; window.goalContext = c => { const r = g(c); return r && r.tier !== 'OWN_GOAL' ? { ...r, heat: 3, tier: 'MATCH_WINNER' } : r; }; window.pickCelebration = () => window.CELEBRATIONS.find(y => y.id === id);
    const S = window.__CPM_SITS || []; const gi = S.findIndex(s => s && s.actions && s.actions[0] && s.actions[0].rew === 'goal' && !s.def); window.__CPM_CELEB = null; window.__CPM_CELDONE84 = 0; if (id === 'knee_slide') window.__CPM_AV1029()[0]._r1406 = { ref: 0.194 }; window.__CPM_FORCED_MODE = true; window.__CPM_FORCE_SIT(gi, true); }, id);
  await sleep(700); await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; try { window.__CPM_RESOLVE(0); } catch (e) {} });
  const C = [], t0 = Date.now();
  while (Date.now() - t0 < 150000 && C.length < 14) {
    const m = await page.evaluate(clip => { const a = window.__CPM_AV1029()[0], g = a.gestures && a.gestures[clip]; if (window.__CPM_CELDONE84 === 1) return 'fine'; if (!g || a._gName !== clip || g.getEffectiveWeight() < 0.97) return null;
      const u = g.time / g.getClip().duration; if (u < 0.5 || u > 0.95) return null; const V = a.root.position.constructor, B = {}; (a.visualRoot || a.root).updateMatrixWorld(true); (a.visualRoot || a.root).traverse(o => { if (o.isBone && !B[o.name]) B[o.name] = o; });
      if (clip === 'ginocchia577') { let mi = 9; const v = new V(); a.root.traverseVisible(o => { if (!o.isSkinnedMesh) return; const P = o.geometry.attributes.position; for (let k = 0; k < P.count; k += 3) { o.boneTransform(k, v); v.applyMatrix4(o.matrixWorld); if (v.y < mi) mi = v.y; } }); return { u, giu: mi }; }
      const w = n => B[n].getWorldPosition(new V()), T = w('head'), su = new V(0, 1, 0), lx = w('upperarm_l').sub(w('upperarm_r')); lx.y = 0; lx.normalize(); const av = lx.clone().cross(su); const c = T.clone().addScaledVector(su, 0.09); const o = { u };
      for (const l of ['l', 'r']) { const d = w('middle_03_' + l).sub(c), h = w('hand_' + l).sub(c), e = w('lowerarm_' + l).sub(c), s = l === 'l' ? 1 : -1; o[l] = { dist: d.length(), lato: d.dot(lx) * s, avanti: d.dot(av), polsoLato: h.dot(lx) * s, gomSotto: h.y - e.y }; } return o; }, clip).catch(() => null);
    if (m === 'fine') break; if (m) C.push(m); await sleep(60);
  }
  await page.close(); return C;
}
let ko = 0; const dico = (ok, t) => { if (!ok) ko++; console.log((ok ? '  ok  ' : '  NO  ') + t); }, n = x => x.toFixed(2);
const O = await esultanza('cup_ears', 'orecchie577'); dico(O.length >= 3, `A mani alle orecchie giudicate: ${O.length} campioni`);
if (O.length) { const v = f => O.flatMap(m => [f(m.l), f(m.r)]); console.log('  dati', JSON.stringify(O[O.length >> 1])); dico(Math.max(...v(x => x.dist)) <= 0.20, `A punta delle dita al piu' a ${n(Math.max(...v(x => x.dist)))} m dal centro della testa`); dico(Math.min(...v(x => x.lato)) >= 0.06 && Math.min(...v(x => x.polsoLato)) >= 0.08, `A mani di lato alla testa: dita ${n(Math.min(...v(x => x.lato)))} m · polsi ${n(Math.min(...v(x => x.polsoLato)))} m`); dico(Math.max(...v(x => Math.abs(x.avanti))) <= 0.12, `A mani accanto alle orecchie, non davanti al viso: ${n(Math.max(...v(x => Math.abs(x.avanti))))} m`); dico(Math.min(...v(x => x.gomSotto)) > 0, `A gomiti sotto le mani: ${n(Math.min(...v(x => x.gomSotto)))} m`); }
const K = await esultanza('knee_slide', 'ginocchia577'); dico(K.length >= 3, `B scivolata giudicata: ${K.length} campioni`);
if (K.length) { const g = K.map(m => m.giu); dico(Math.max(...g) <= 0.04 && Math.min(...g) >= -0.03, `B ginocchia sul prato: da ${g.length ? Math.min(...g).toFixed(3) : '-'} a ${Math.max(...g).toFixed(3)} m`); }
await b.close(); srv.close(); console.log(ko ? `esultanza-vicino-2982 ROSSO (${ko})` : 'esultanza-vicino-2982 VERDE'); process.exit(ko ? 1 : 0);
