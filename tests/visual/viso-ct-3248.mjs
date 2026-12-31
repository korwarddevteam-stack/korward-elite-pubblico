#!/usr/bin/env node
/* [giro 3248 · PO-3475] GUARDIANO: il viso del CT quando legge la lista (Antonio 28/12: «Tutto ok, tranne il viso deforme del CT»).
   A forma: la testa dei mister ha mento e bocca allungati come nella figurina, quella dell'eroe non si tocca
   B postura: nello studio il viso sta dritto (di lato <= 4 gradi) e verso la camera (in giu' <= 15 gradi) in ogni momento misurato
   C [giro 3990 · PO-4217] braccia e mani: le due mani stanno sui bordi della lista, davanti al petto (Antonio 31/12: «non si vedono le braccia e mani»), al Mondiale e all'Europeo
   Braccio rosso: window.__CPM_NO_G3248 (A, B). La C cade solo con la scena preparata dietro la Home: il suo rosso sta in mani-ct-3990. CPM_BRACCIO=verde|rosso per girarne uno solo. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const TEMPI = [5.6, 7, 8.4, 9.5, 12.6, 13.2], srv = await startServer(), b = await launchBrowser();
async function giro(rosso, torneo = 'Mondiale') {
  const page = await (await b.newContext({ viewport: { width: 384, height: 758 } })).newPage(); await installCdnRoutes(page); const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 200)));
  await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_G2794 = 1; window.__CPM_TIENI1095 = 1; window.__CPM_TETTO1050 = 90000; window.__CPM_T3246 = 5.6; if (r) window.__CPM_NO_G3248 = 1; }, rosso);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
  await page.evaluate(torneo => { document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;z-index:9999'; document.body.appendChild(el);
    const p = { name: 'Marco Ferrante', avatarId: 3, nation: 'Italia', position: 'Attaccante', season: 8, age: 24, jerseyNum: 9, club: CLUBS[0], nationalCaps: 0, matches: 31, goals: 14, life: {} };
    ReactDOM.createRoot(el).render(React.createElement(Salotto3246, { player: p, sc: scena2461(p, { opp: 'Belgio' }, { torneo, host: 'Germania', gruppo: ['Belgio', 'Croazia', 'Scozia'] }), onFine: () => {} })); }, torneo);
  await page.waitForFunction(() => { const v = window.__CPM_VELO1029, s = window.__CPM_VITA2570; return s && (s.errore || s.pronta) && v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 120000 });
  const righe = [];
  for (const t of TEMPI) { await page.evaluate(t => { window.__CPM_T3246 = t; }, t); await sleep(2200);
    righe.push(await page.evaluate(() => { const T = THREE, av = window.__CPM_CT3248; if (!av) return null; let sk = null, forma = 0; av.updateMatrixWorld(true);
      av.traverse(o => { if (o.isSkinnedMesh && !sk && o.skeleton.bones.some(x => /^head$/i.test(x.name))) sk = o; const m = o.geometry && o.geometry.userData.my3248; if (m) forma = Math.max(forma, Math.abs(m - TESTE470.MY)); });
      const i = sk.skeleton.bones.findIndex(x => /^head$/i.test(x.name)), p = new T.Vector3(), q = new T.Quaternion(), s = new T.Vector3(); sk.skeleton.boneInverses[i].clone().decompose(p, q, s);
      const r = sk.skeleton.bones[i].getWorldQuaternion(new T.Quaternion()).normalize().multiply(q.normalize()), g = v => +(Math.asin(Math.max(-1, Math.min(1, v))) * 57.3).toFixed(1);
      const u = window.__CPM_VITA2570._chi.ct, fo = u.foglio.getWorldPosition(new T.Vector3()), N = {}; u.av.traverse(o => { if (o.isBone && !N[o.name]) N[o.name] = o; }); const w = n => N[n].getWorldPosition(new T.Vector3());
      const mani = +Math.max(...['l', 'r'].map(l => w('middle_01_' + l).distanceTo(fo))).toFixed(3), avanti = +Math.min(...['l', 'r'].map(l => w('hand_' + l).z - w('upperarm_' + l).z)).toFixed(3);
      return { mani, avanti, lato: Math.abs(g(new T.Vector3(1, 0, 0).applyQuaternion(r).y)), giu: -g(new T.Vector3(0, 0, 1).applyQuaternion(r).y), forma: +forma.toFixed(4) }; })); }
  await page.close(); const v = righe.filter(Boolean), M = k => Math.max(...v.map(x => x[k]));
  console.log(`${rosso ? 'ROSSO' : 'VERDE'} ${torneo} · mani a ${M('mani')} m dal centro della lista, avanti di ${Math.min(...v.map(x => x.avanti))} m · letture ${v.length}/${TEMPI.length} · di lato max ${M('lato')} gradi · in giu' max ${M('giu')} gradi · bocca spostata ${M('forma')} · ${JSON.stringify(v)} ${pe.join(' | ')}`);
  return { letture: v.length === TEMPI.length && !pe.length, A: M('forma') > 0.002, B: M('lato') <= 4 && M('giu') <= 15, C: M('mani') <= 0.18 && Math.min(...v.map(x => x.avanti)) >= 0.10 };
}
const B = process.env.CPM_BRACCIO, V = B === 'rosso' ? null : await giro(false), E = B === 'rosso' ? null : await giro(false, 'Europeo'), R = B === 'verde' ? null : await giro(true); await b.close(); srv.close();
const ok = (!V || (V.letture && V.A && V.B && V.C && E.letture && E.B && E.C)) && (!R || (R.letture && !R.A && !R.B)); console.log(`verde ${JSON.stringify(V)} · rosso ${JSON.stringify(R)}`); console.log(ok ? 'viso-ct-3248: VERDE' : 'viso-ct-3248: ROSSO'); process.exit(ok ? 0 : 1);
