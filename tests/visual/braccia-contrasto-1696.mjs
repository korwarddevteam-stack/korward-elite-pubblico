#!/usr/bin/env node
/* GUARDIANO braccia-contrasto-1696 — giro 1696, PO-1923 (Antonio 24/12 «mi raccomando alla naturalezza dei gesti, in particolare delle
   braccia...sembrano sempre un po' storte»). Nel contrasto in piedi (contrasto582: duello in piedi, scelte «Contrasto…» e «di spalla»)
   le braccia salivano orizzontali, 82-86 gradi dal busto, col gomito quasi teso: un aeroplano. _ritocca1696 (src/12, dopo CHIAVI582)
   le porta a meta' altezza coi gomiti piegati.
   Misura sul corpo vero in campo: clip del gioco (contrasto582 e lo specchio ~m) + _braccia1693 + postura, come nel ciclo dei corpi;
   per ogni braccio l'angolo dell'omero dal busto (0 = lungo il fianco) e la piega del gomito, a 11 istanti della clip.
   VERDE: apertura massima <= 66 gradi e, nel colmo (apertura >= 45), gomito piegato >= 52 gradi; nessun errore in pagina.
   ROSSO (__CPM_NO_G1696): apertura massima >= 78. Clip non trovata = non giudicato = rosso.
   USO: CPM_CHROME=/opt/pw-browsers/chromium node braccia-contrasto-1696.mjs */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
function misura(CL) { const T = THREE; const AV = window.__CPM_AV1029 && window.__CPM_AV1029(); if (!AV) return null; const out = {};
  const av = AV.find(a => a && !a._isGk && a._hyper && a.visualRoot && a.root && a.root.visible); if (!av) return null; const root = av.visualRoot;
  let sk = null; root.traverseVisible(x => { if (x.isSkinnedMesh && x.skeleton && (!sk || x.skeleton.bones.length > sk.bones.length)) sk = x.skeleton; }); if (!sk) return null;
  const B = {}; sk.bones.forEach(b => B[b.name] = b); const P = n => B[n].getWorldPosition(new T.Vector3());
  for (const cn of CL) { let clip = null; for (const x of AV) { if (x && x.mx) for (const y of x.mx._actions) if (y.getClip().name === cn) clip = y.getClip(); }
    if (!clip) continue; const mx = new T.AnimationMixer(root); const act = mx.clipAction(clip); act.play(); let ab = 0, flMin = 999;
    for (let u = 0; u <= 1.0001; u += 0.1) { mx.setTime(u * clip.duration); root.updateMatrixWorld(true); try { _braccia1693(av); _corrPostura23(_ossa23(root)); } catch (e) {} root.updateMatrixWorld(true);
      const up = P('neck_01').sub(P('spine_01')).normalize().negate();
      for (const k of ['l', 'r']) { const U = P('upperarm_' + k), E = P('lowerarm_' + k), H = P('hand_' + k); const ua = E.clone().sub(U); const a = ua.angleTo(up) * 57.3, f = ua.angleTo(H.clone().sub(E)) * 57.3;
        ab = Math.max(ab, a); if (a >= 45) flMin = Math.min(flMin, f); } }
    act.stop(); mx.uncacheAction(clip); out[cn] = [Math.round(ab), flMin === 999 ? null : Math.round(flMin)]; }
  return out; }
async function braccio(rosso) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); let err = 0; page.on('pageerror', () => err++);
  await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; if (r) window.__CPM_NO_G1696 = 1; }, rosso);
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(1200);
  const M = await page.evaluate(misura, ['contrasto582', 'contrasto582~m']).catch(e => ({ e: String(e) })); await page.close().catch(() => {});
  const nome = rosso ? 'ROSSO' : 'VERDE'; const v = M && !M.e ? Object.values(M) : [];
  if (v.length < 2) { console.log(`${nome}: NON GIUDICATO: clip del contrasto non trovate ${JSON.stringify(M)}`); return false; }
  const ab = Math.max(...v.map(x => x[0])), fl = Math.min(...v.map(x => x[1] == null ? 999 : x[1]));
  console.log(`${nome}: errori ${err} · [apertura massima, gomito minimo nel colmo] ${JSON.stringify(M)}`);
  const ok = rosso ? ab >= 78 : (ab <= 66 && fl >= 52 && err === 0);
  console.log(`${nome}: apertura ${ab} gomito ${fl} → ${ok ? 'come atteso' : (rosso ? 'il rosso non si vede' : 'braccia ancora ad aeroplano')}`); return ok; }
let ok = true;
if (!process.env.CPM_SOLO_ROSSO) ok = (await braccio(false)) && ok;
if (!process.env.CPM_SOLO_VERDE) ok = (await braccio(true)) && ok;
await b.close().catch(() => {}); srv.close();
console.log(ok ? '✅ braccia-contrasto-1696 VERDE (verde col verde, rosso col rosso)' : '❌ braccia-contrasto-1696 ROSSO');
process.exit(ok ? 0 : 1);
