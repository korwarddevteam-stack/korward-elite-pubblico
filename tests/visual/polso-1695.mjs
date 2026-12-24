#!/usr/bin/env node
/* GUARDIANO polso-1695 — giro 1695, PO-1922 (Antonio 24/12 08:40 «mi raccomando alla naturalezza dei gesti, in particolare delle
   braccia...sembrano sempre un po' storte»). Nel tuffo del portiere il guanto si piegava all'indietro sul polso: piega (angolo fra
   avambraccio e mano verso la nocca del medio, a riposo 15-30 gradi) 128-143 al banco. Due cause: le CHIAVI delle clip (gk-dive /
   diving-save 94, tackle-3 92, body-block-2 90, standing-up 89, overhand-throw 84) e la regola delle spalle a gesto in corso (giro 1875/1878,
   altro thread). Qui la prima: _polsi1695 (src/12, al caricamento dei gesti) porta ogni chiave della mano a non piu' di 75 gradi.
   Misura in pagina, sulle chiavi delle clip VERE del gioco (azioni dei mixer + pacchetto), coi vettori della posa di riposo del portiere.
   VERDE: nessuna clip oltre 76 gradi, gk-dive compreso, e il testimone __CPM_G1695 dichiara almeno 5 clip corrette. ROSSO (__CPM_NO_G1695):
   gk-dive >= 90. Senza gk-dive fra le clip = non giudicato = rosso. Poi stampa (non giudica) la piega piu' alta nella scena gi12 azione 1
   parata (tuffo a sinistra): li' il picco breve e' della regola delle spalle.
   Esce 0 solo con verde verde e rosso rosso. USO: CPM_CHROME=/opt/pw-browsers/chromium node polso-1695.mjs */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
function misura() { const T = THREE; const AV = window.__CPM_AV1029 && window.__CPM_AV1029(); if (!AV) return null; const g = AV.find(a => a && a._isGk && a.visualRoot); if (!g) return null;
  let sk = null; g.visualRoot.traverse(x => { if (x.isSkinnedMesh && x.skeleton && (!sk || x.skeleton.bones.length > sk.bones.length)) sk = x.skeleton; }); if (!sk) return null;
  const W = n => { const i = sk.bones.findIndex(b => b.name === n); return i < 0 ? null : new T.Matrix4().copy(sk.boneInverses[i]).invert(); };
  const V = {}; for (const k of ['l', 'r']) { const hw = W('hand_' + k), mw = W('middle_01_' + k), h = sk.bones.find(b => b.name === 'hand_' + k); if (!hw || !mw || !h) return null;
    V[k] = { v: new T.Vector3().setFromMatrixPosition(mw).applyMatrix4(hw.clone().invert()).normalize(), a: h.position.clone().normalize() }; }
  const seen = new Set(), out = {}; const clips = []; for (const x of AV) { if (x && x.mx) for (const y of x.mx._actions) clips.push(y.getClip()); }
  for (const c of clips) { if (!c || seen.has(c) || !c.tracks) continue; seen.add(c); let mx = 0;
    for (const k of ['l', 'r']) { const t = c.tracks.find(t => t.name === 'hand_' + k + '.quaternion'); if (!t) continue; const q = new T.Quaternion(), d = new T.Vector3();
      for (let i = 0; i + 3 < t.values.length; i += 4) { q.fromArray(t.values, i).normalize(); mx = Math.max(mx, d.copy(V[k].v).applyQuaternion(q).angleTo(V[k].a) * 57.2958); } }
    out[c.name] = Math.max(out[c.name] || 0, Math.round(mx)); }
  return out; }
function scenaPolso() { const T = THREE; const AV = window.__CPM_AV1029 && window.__CPM_AV1029(); let mx = 0; if (!AV) return 0;
  for (const a of AV) { if (!a || !a._isGk || !a.visualRoot || !a.root || !a.root.visible) continue; let sk = null; a.root.traverseVisible(x => { if (x.isSkinnedMesh && x.skeleton && (!sk || x.skeleton.bones.length > sk.bones.length)) sk = x.skeleton; }); if (!sk) continue;
    const B = {}; sk.bones.forEach(b => B[b.name] = b); a.root.updateMatrixWorld(true); const P = n => B[n].getWorldPosition(new T.Vector3());
    for (const k of ['l', 'r']) { if (!B['middle_01_' + k]) continue; const E = P('lowerarm_' + k), H = P('hand_' + k), M = P('middle_01_' + k); mx = Math.max(mx, H.clone().sub(E).angleTo(M.clone().sub(H)) * 57.2958); } }
  return Math.round(mx); }
async function braccio(rosso) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); let err = 0; page.on('pageerror', () => err++);
  await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'night'; window.__CPM_G1695 = {}; if (r) window.__CPM_NO_G1695 = 1; }, rosso);
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  const scena = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
  await page.evaluate(() => window.__CPM_FORCE_SIT(12, true)).catch(() => {});
  { const s0 = await scena(), t0 = Date.now(); while (Date.now() - t0 < 20000 && (await scena()) - s0 < 1.6) await sleep(80); }
  await page.mouse.click(206, 560).catch(() => {});
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'saved'; });
  await page.evaluate(() => window.__CPM_RESOLVE(1)).catch(() => {});
  const c0 = await scena(); let pk = 0; { const t0 = Date.now(); while ((await scena()) - c0 < 4.6 && Date.now() - t0 < 150000) { pk = Math.max(pk, await page.evaluate(scenaPolso).catch(() => 0)); await sleep(60); } }
  const C = await page.evaluate(misura).catch(() => null), T = await page.evaluate(() => window.__CPM_G1695 || {}).catch(() => ({}));
  await page.close().catch(() => {});
  const nome = rosso ? 'ROSSO' : 'VERDE'; if (!C || C['gk-dive'] == null) { console.log(`${nome}: NON GIUDICATO: clip del tuffo non trovata (${C ? Object.keys(C).length : 0} clip)`); return false; }
  const top = Object.entries(C).sort((x, y) => y[1] - x[1]).slice(0, 6), mx = top[0][1], corr = Object.values(T).filter(v => v && v[2] > 0).length;
  console.log(`${nome}: errori ${err} · clip ${Object.keys(C).length} · piega piu' alta nelle chiavi ${JSON.stringify(top)} · clip corrette ${corr} · picco in scena gi12 (non giudicato) ${pk}`);
  const ok = rosso ? C['gk-dive'] >= 90 : (mx <= 76 && corr >= 5 && err === 0);
  console.log(`${nome}: gk-dive ${C['gk-dive']} → ${ok ? 'come atteso' : (rosso ? 'il rosso non si vede' : 'polso oltre il credibile nelle clip')}`);
  return ok; }
let ok = true;
if (!process.env.CPM_SOLO_ROSSO) ok = (await braccio(false)) && ok;
if (!process.env.CPM_SOLO_VERDE) ok = (await braccio(true)) && ok;
await b.close().catch(() => {}); srv.close();
console.log(ok ? '✅ polso-1695 VERDE (verde col verde, rosso col rosso)' : '❌ polso-1695 ROSSO');
process.exit(ok ? 0 : 1);
