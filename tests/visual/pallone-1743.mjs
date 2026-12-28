#!/usr/bin/env node
/* [giro 1743 · PO-1970 «migliora tutti i dettagli 3D»] GUARDIANO: IL PALLONE FERMO DA VICINO (telefono 384x758, scena gi30 in lettura, corpi accesi).
   Tre misure sulla stessa scena ferma, ognuna confronta due disegni che differiscono di una cosa sola:
   nuvola = punti che cambiano togliendo i pallini della scia (da fermo la scia non deve coprire il pallone)
   quadrato = punti di prato che cambiano togliendo l'ombra vera del pallone (sul telefono e' un quadrato nero: mappa con punti da 0,28 u)
   dettaglio = scalino medio fra punti vicini dentro il pallone (cuciture, grana). Verde: nuvola 0, quadrato 0, dettaglio >= DET. Rosso FL=__CPM_NO_G1743. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const E = process.env, SC = 'gi30', FLAG = (E.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G1743'), [VW, VH] = [384, 758], DET = +(E.DET || 2.2);
/* [giro 2259 · PO-2486] dal giro 1701 i pallini della vecchia scia non si accendono piu': il braccio rosso li rimette (senza, la nuvola non puo' nascere e il
   rosso era cieco); il verde pretende che a pallone fermo sia spenta anche la scia nuova. FL=__CPM_NO_G1701 = verde coi pallini accesi: e' li' che si prova la regola del 1743. */
const VECCHIA = ROSSO || FLAG.includes('__CPM_NO_G1701'); if (ROSSO && !FLAG.includes('__CPM_NO_G1701')) FLAG.push('__CPM_NO_G1701');
const srv = await startServer(), b = await launchBrowser();
const prepara = p => p.addInitScript(([f, tod, kit]) => { if (kit) window.__CPM_KITPAT061 = { home: kit[0], away: kit[1] }; window.__CPM_GLB = true; window.__CPM_CER_HOLD = 1; window.__CPM_TOD = tod; const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const O = T.WebGLRenderer; const N = function (o) { const rr = new O(o); const r0 = rr.render.bind(rr); rr.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) { window.__RR = rr; window.__SC = s; window.__CAM = c; } return r0(s, c); }; return rr; }; N.prototype = O.prototype; T.WebGLRenderer = N; }, 5); for (const k of f) window[k] = 1; }, [FLAG, 'day', E.KIT ? E.KIT.split(',') : null]);
const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Vicino Prova' }, { pagina: { viewport: { width: VW, height: VH }, deviceScaleFactor: 2 }, prepara });
page.on('pageerror', e => console.log('errore', String(e).slice(0, 200)));
await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 90000 });
await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 }));
await page.waitForFunction(() => window.__CPM_PHASE() === 'playing', null, { timeout: 180000 });
await page.evaluate(() => window.__CPM_AUTOPLAY(false)); await sleep(600);
if (SC === 'coppa') await page.evaluate(() => window.__CPM_FORCE_CEREMONY({ kind: 'cup', name: 'COPPA NAZIONALE' }));
else { const n = +SC.replace(/\D/g, ''); await page.evaluate(n => window.__CPM_FORCE_SIT(n, true), n); if (SC.startsWith('esito')) { await sleep(5000); await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(0); }); } }
await page.waitForFunction(() => { const A = window.__CPM_AV1029 && window.__CPM_AV1029(); const n = A ? A.filter(a => a && a.root && a.root.visible).length : 0, z = window.__z3229 = window.__z3229 || { n: -1, t: 0 }, ora = performance.now(); if (n !== z.n) { z.n = n; z.t = ora; } return !!window.__RR && (n >= 15 || (n >= 4 && ora - z.t > 6000))/* [giro 3229] oggi in questa scena se ne vedono 7-8: basta che il numero sia fermo da 6 s, prima si aspettava il tetto di 150 s */; }, null, { timeout: 150000 }).catch(() => console.log('corpi non pronti'));
await sleep(+(E.CPM_ATTESA || 9000));
const r = await page.evaluate(() => { const T = THREE, rr = window.__RR, s = window.__SC, W = rr.domElement.width, H = rr.domElement.height; window.__CPM_FROZEN = true; let bl = null; const scia = [];
  s.traverse(o => { if (o.name === 'pallone') bl = o; const g = o.isMesh && o.geometry.type === 'SphereGeometry' && o.geometry.parameters; if (g && g.radius === 0.2 && g.widthSegments === 8 && o.material.type === 'MeshBasicMaterial') scia.push(o); });
  if (!bl || scia.length !== 14) return { male: 'pallone ' + !!bl + ' scia ' + scia.length };
  const p = bl.getWorldPosition(new T.Vector3()), c = new T.PerspectiveCamera(32, W / H, .03, 300); c.position.set(p.x + .5, 1.7, p.z + .5); c.lookAt(p.x, .1, p.z); c.updateMatrixWorld();
  const nas = []; s.traverse(o => { if (o.visible && o.isSkinnedMesh) { nas.push(o); o.visible = false; } }); /* via le gambe: si guarda il pallone */
  const foto = () => { rr.shadowMap.needsUpdate = true; rr.render(s, c); rr.render(s, c); const k = document.createElement('canvas'); k.width = W; k.height = H; const x = k.getContext('2d', { willReadFrequently: true }); x.drawImage(rr.domElement, 0, 0); return { d: x.getImageData(0, 0, W, H).data, u: k.toDataURL('image/jpeg', .92) }; };
  const diff = (a, b) => { let n = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 24) n++; return n; };
  const A = foto(), vis = scia.map(o => o.visible); scia.forEach(o => o.visible = false); const B = foto(), cs = bl.castShadow; bl.castShadow = false; const C = foto(); bl.castShadow = cs;
  const mt = bl.material; bl.material = new T.MeshBasicMaterial({ color: 0xff00ff, toneMapped: false }); const M = foto().d; bl.material = mt; bl.visible = false; const N = foto().d; bl.visible = true;
  const dentro = i => Math.abs(M[i] - N[i]) + Math.abs(M[i + 1] - N[i + 1]) + Math.abs(M[i + 2] - N[i + 2]) > 60; let n = 0, g = 0; const L = i => .3 * C.d[i] + .59 * C.d[i + 1] + .11 * C.d[i + 2];
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 3; x++) { const i = 4 * (y * W + x); if (!dentro(i) || !dentro(i + 8) || !dentro(i - 4)) continue; n++; g += Math.abs(L(i + 4) - L(i)); }
  nas.forEach(o => o.visible = true); return { accesi: vis.filter(Boolean).length, nastro: window.__CPM_FX1701 ? window.__CPM_FX1701.scia : -1, nuvola: diff(A.d, B.d), quadrato: diff(B.d, C.d), pallone: n, det: +(g / Math.max(n, 1)).toFixed(2), foto: A.u }; });
await b.close(); srv.close();
if (r.male || r.pallone < 3000) { console.log('❌ NON GIUDICATO', r.male || 'pallone troppo piccolo ' + r.pallone); process.exit(1); }
if (E.FOTO) fs.writeFileSync(E.FOTO, Buffer.from(r.foto.split(',')[1], 'base64'));
console.log(`pallini accesi ${r.accesi} · scia nuova ${r.nastro} · nuvola ${r.nuvola} px · quadrato ${r.quadrato} px · dettaglio ${r.det} (pallone ${r.pallone} px)`);
const ok = ROSSO ? r.nuvola > 500 && r.quadrato > 200 && r.det < DET : r.nuvola === 0 && r.quadrato === 0 && r.det >= DET && (VECCHIA || r.nastro === 0);
console.log(ROSSO ? (ok ? '✅ ROSSO come atteso: nuvola sul pallone, quadrato nero sul prato, superficie piatta' : '❌ il rosso non riproduce') : (ok ? '✅ PASS pallone-1743' : '❌ FAIL pallone-1743')); process.exit(ok ? 0 : 1);
