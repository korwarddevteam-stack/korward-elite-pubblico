#!/usr/bin/env node
/* GUARDIANO chiamata-1697 — giro 1697, PO-1924 (Antonio 24/12 «mi raccomando alla naturalezza dei gesti, in particolare delle
   braccia...sembrano sempre un po' storte»). Nella chiamata ai compagni (chiamata582, base corsetta) il braccio alzato si portava dietro
   l'oscillazione della corsa: gomito da 54 a 112 gradi a ogni passo, avambraccio che sventolava sopra la testa. _tieni1697 (src/12)
   tiene ferme le ossa del braccio alzato fra u 0,12 e 0,80.
   Misura sul corpo vero in campo: clip del gioco (chiamata582 e lo specchio ~m) + _braccia1693 + postura, come nel ciclo dei corpi;
   piega del gomito del braccio alzato (omero oltre 100 gradi dal busto) a 11 istanti fra u 0,2 e 0,7.
   VERDE: escursione del gomito <= 15 gradi su entrambe le clip; nessun errore in pagina. ROSSO (__CPM_NO_G1697): escursione >= 30.
   Clip non trovata o braccio alzato in meno di 6 istanti = non giudicato = rosso.
   USO: CPM_CHROME=/opt/pw-browsers/chromium node chiamata-1697.mjs */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
function misura(CL) { const T = THREE; const AV = window.__CPM_AV1029 && window.__CPM_AV1029(); if (!AV) return null; const out = {};
  const av = AV.find(a => a && !a._isGk && a._hyper && a.visualRoot && a.root && a.root.visible); if (!av) return null; const root = av.visualRoot;
  let sk = null; root.traverseVisible(x => { if (x.isSkinnedMesh && x.skeleton && (!sk || x.skeleton.bones.length > sk.bones.length)) sk = x.skeleton; }); if (!sk) return null;
  const B = {}; sk.bones.forEach(b => B[b.name] = b); const P = n => B[n].getWorldPosition(new T.Vector3());
  for (const cn of CL) { let clip = null; for (const x of AV) { if (x && x.mx) for (const y of x.mx._actions) if (y.getClip().name === cn) clip = y.getClip(); }
    if (!clip) continue; const mx = new T.AnimationMixer(root); const act = mx.clipAction(clip); act.play(); let lo = 999, hi = 0, n = 0;
    for (let u = 0.2; u <= 0.7001; u += 0.05) { mx.setTime(u * clip.duration); root.updateMatrixWorld(true); try { _braccia1693(av); _corrPostura23(_ossa23(root)); } catch (e) {} root.updateMatrixWorld(true);
      const up = P('neck_01').sub(P('spine_01')).normalize().negate();
      for (const k of ['l', 'r']) { const U = P('upperarm_' + k), E = P('lowerarm_' + k), H = P('hand_' + k); const ua = E.clone().sub(U); if (ua.angleTo(up) * 57.3 < 100) continue;
        const f = ua.angleTo(H.clone().sub(E)) * 57.3; lo = Math.min(lo, f); hi = Math.max(hi, f); n++; } }
    act.stop(); mx.uncacheAction(clip); out[cn] = [n, Math.round(lo), Math.round(hi)]; }
  return out; }
async function braccio(rosso) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); let err = 0; page.on('pageerror', () => err++);
  await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; if (r) window.__CPM_NO_G1697 = 1; }, rosso);
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(1200);
  const M = await page.evaluate(misura, ['chiamata582', 'chiamata582~m']).catch(e => ({ e: String(e) })); await page.close().catch(() => {});
  const nome = rosso ? 'ROSSO' : 'VERDE'; const v = M && !M.e ? Object.values(M) : [];
  if (v.length < 2 || v.some(x => x[0] < 6)) { console.log(`${nome}: NON GIUDICATO: clip della chiamata non trovate o braccio non alzato ${JSON.stringify(M)}`); return false; }
  const esc = Math.max(...v.map(x => x[2] - x[1]));
  console.log(`${nome}: errori ${err} · [istanti col braccio alzato, gomito min, gomito max] ${JSON.stringify(M)}`);
  const ok = rosso ? esc >= 30 : (esc <= 15 && err === 0);
  console.log(`${nome}: escursione del gomito ${esc} → ${ok ? 'come atteso' : (rosso ? 'il rosso non si vede' : 'il braccio alzato sventola ancora')}`); return ok; }
let ok = true;
if (!process.env.CPM_SOLO_ROSSO) ok = (await braccio(false)) && ok;
if (!process.env.CPM_SOLO_VERDE) ok = (await braccio(true)) && ok;
await b.close().catch(() => {}); srv.close();
console.log(ok ? '✅ chiamata-1697 VERDE (verde col verde, rosso col rosso)' : '❌ chiamata-1697 ROSSO');
process.exit(ok ? 0 : 1);
