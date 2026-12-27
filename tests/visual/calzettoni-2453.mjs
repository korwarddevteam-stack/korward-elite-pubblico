#!/usr/bin/env node
/* [giro 2453 · PO-2680 «migliora tutti i dettagli 3D»] GUARDIANO: IL CALZETTONE NON PRENDE LA CARNAGIONE. Partita vera, corpi accesi, gi30: di ogni giocatore si disegna
   la sola gamba sinistra due volte, con la tinta della pelle scura (0,6) e chiara (1,6), e si legge il colore a meta' calzettone e a meta' coscia.
   VERDE: il calzettone non cambia (<= 2 livelli su 255) in nessuna gamba, mentre la coscia cambia (>= 25 in almeno 10 gambe; quelle piegate mostrano i calzoncini).
   ROSSO (FL=__CPM_NO_G2453): i calzettoni rossi o caldi cambiano di 20 o piu' (mediana).
   «Non giudicato» (meno di 12 gambe, meno di 4 calzettoni caldi, pelle ferma quasi ovunque) = rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const E = process.env, SC = 'gi30', FLAG = (E.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G2453'), [VW, VH] = [384, 758];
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
const r = await page.evaluate(() => { const T = window.THREE, rr = window.__RR, s = window.__SC, A = window.__CPM_AV1029().filter(a => a && a.root && a.proc && !a._isRef && !a.proc._isGk && a.proc._num > 0), W = rr.domElement.width, H = rr.domElement.height;
  const vis = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; }, out = [], bg = s.background; s.background = new T.Color(0x00ffff); const k = document.createElement('canvas'); k.width = W; k.height = H; const x = k.getContext('2d');
  for (const a of A) { const L = []; for (let y = a.root; y; y = y.parent) y.visible = true; a.root.traverse(o => { if (o.isSkinnedMesh) L.push(o); }); if (!L.some(vis)) for (let y = L[L.length - 1]; y && y !== a.root; y = y.parent) { y.visible = true; for (const q of y.parent.children) if (q.isSkinnedMesh) q.visible = true; }
    a.root.updateMatrixWorld(true); const g = L.find(o => vis(o) && o.material && o.material.name === 'HyperLegLeft'); if (!g || !g.material.userData.u225) continue; const spenti = []; s.traverse(o => { if (o !== g && (o.isMesh || o.isSprite || o.isPoints || o.isLine)) { spenti.push([o, o.layers.mask]); o.layers.disableAll(); } });
    g.skeleton.update(); const P = g.geometry.attributes.position, mondo = i => g.boneTransform(i, new T.Vector3()).applyMatrix4(g.matrixWorld), mu = (rr.render(s, window.__CAM), rr.properties.get(g.material).uniforms), u = mu && mu.uPelle225 && mu.uPelle225.value; if (!u) { for (const [o, z] of spenti) o.layers.mask = z; continue; } const u0 = u.clone();
    /* un anello di punti a quota y0-y1 (posa di partenza): si inquadra il suo centro */
    const legge = (y0, y1) => { const m = new T.Vector3(); let n = 0; for (let i = 0; i < P.count; i++) { const y = P.getY(i); if (y > y0 && y < y1) { m.add(mondo(i)); n++; } } if (!n) return null; m.divideScalar(n); const c = new T.PerspectiveCamera(20, W / H, .03, 300), d = window.__CAM.position.clone().sub(m); d.y = 0; d.normalize(); c.position.copy(m).addScaledVector(d, 1.2); c.lookAt(m); c.updateMatrixWorld();
      const foto = () => { rr.render(s, c); x.drawImage(rr.domElement, 0, 0); const D = x.getImageData((W >> 1) - 8, (H >> 1) - 8, 16, 16).data, v = [0, 0, 0]; let t = 0; for (let o = 0; o < D.length; o += 4) { if (D[o + 1] > 200 && D[o + 2] > 200 && D[o] < 60) continue; for (let j = 0; j < 3; j++) v[j] += D[o + j]; t++; } return t > 100 ? v.map(z => Math.round(z / t)) : null; };
      u.set(.6, .6, .6); const p = foto(); u.set(1.6, 1.6, 1.6); const q = foto(); u.copy(u0); return p && q ? { p, q, d: Math.max(...p.map((z, j) => Math.abs(z - q[j]))) } : null; };
    out.push({ num: a.proc._num, calza: legge(.22, .30), pelle: legge(.50, .54) }); for (const [o, z] of spenti) o.layers.mask = z; }
  s.background = bg; return out; });
await b.close(); srv.close();
const V = r.filter(x => x.calza && x.pelle), vivi = V.filter(x => { const M = Math.max(...x.calza.q), m = Math.min(...x.calza.q); return M > 60 && (M - m) / M > .5 && x.calza.q[0] === M; });
for (const x of V) console.log(JSON.stringify(x)); const mc = Math.max(...V.map(x => x.calza.d)), mp = V.filter(x => x.pelle.d >= 25).length;
console.log(`gambe lette ${V.length} (calzettone rosso o caldo ${vivi.length}) · cambiando carnagione il calzettone varia al massimo di ${mc}, la pelle cambia in ${mp} gambe`);
if (V.length < 12 || vivi.length < 4 || mp < 10) { console.log('❌ NON GIUDICATO'); process.exit(1); }
const caldi = vivi.map(x => x.calza.d).sort((a, c) => a - c)[vivi.length >> 1]; if (ROSSO) { const ok = caldi >= 20; console.log(ok ? '✅ ROSSO come atteso: il calzettone prende la carnagione' : '❌ il rosso non riproduce'); process.exit(ok ? 0 : 1); }
const ok = mc <= 2; console.log(ok ? '✅ PASS calzettoni-2453' : '❌ FAIL calzettoni-2453'); process.exit(ok ? 0 : 1);
