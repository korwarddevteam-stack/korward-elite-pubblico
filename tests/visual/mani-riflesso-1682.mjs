#!/usr/bin/env node
/* [giro 1682 PO-1909 · Antonio 23/12 «le parate dei portieri» irreali e sbilenche]
   GUARDIANO «anche in piedi si para con le mani». Come mani-parata-1680 (corpi accesi, scena vera, passo fisso di 1/60 s, scheletro VISIBILE), per
   il riflesso in piedi (gk_block).
   Misura: la distanza dal pallone della mano piu' LONTANA, nel fotogramma migliore (in piedi si para a due mani). Prima: 0,65-0,73 u, e gi115
   andava 2,2 u dalla parte opposta e tornava di corsa. Verde: ogni scena <= 0,55 u e mediana <= 0,46. Rosso (__CPM_NO_G1682): mediana >= 0,55.
   [giro 2031] In entrambi i bracci il portiere parte dalla posizione avanzata di prima (__CPM_NO_G2031): con quella nuova il braccio rosso scende a
   mediana 0,54 (soglia 0,55) e non separa piu'; il verde non cambia (misurato 0,25 0,31 0,32 0,42 anche con la posizione nuova). Soglie invariate.
   [giro 3651] Le mani oggi arrivano molto meglio (0,15-0,17 u) e anche il rosso e' migliorato (0,31-0,67): soglie piu' severe, verde ogni scena <= 0,30 e
   mediana <= 0,25, rosso mediana >= 0,30.
   Meno di 2 riflessi giudicati = non giudicato = rosso. CPM_CASI="gi:azione,..." per scene nominate. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const CASI = (process.env.CPM_CASI || '115:0,88:0,165:0,9:0').split(',').map(s => s.split(':').map(Number));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const LIM = 0.3, MED = 0.25, MED_ROSSO = 0.3;

async function scena(gi, az, flag) {
  const prepara = p => p.addInitScript(f => {
    window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day';  window.__CPM_NO_G2031 = 1; if (f) window[f] = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv);
      const R = T.WebGLRenderer; const W = function (o) { const r = new R(o), orig = r.render.bind(r);
        r.render = (S, C) => { const M = window.__M1682; if (M && !r.getRenderTarget() && S.isScene) { try { M.tick(S); } catch (e) { M.err = String(e); } } return M ? undefined : orig(S, C); }; return r; };
      W.prototype = R.prototype; Object.assign(W, R); T.WebGLRenderer = W; }, 2);
  }, flag);
  const { page } = await apriPartita780(b, port, { name: 'Mani' + gi }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  let out = { gi, az, gesto: null };
  try {
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
    await page.evaluate(g => { window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_SIT(g, true); }, gi);
    await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g && /hl_intro|hl_move/.test(window.__CPM_PHASE()); } catch (e) { return false; } }, gi, { timeout: 20000 }).catch(() => {});
    for (let i = 0; i < 60 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; i++) { await page.mouse.click(206, 560).catch(() => {}); await sleep(500); }
    await sleep(1500);
    await page.evaluate(() => {
      window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'saved'; window.__CPM_SVZ410 = 1.2;/* la parata a 1,2 u di lato: un riflesso, non un tuffo */
      window.__M1682 = { n: 0, mosso: 0, min: 99, tick(S) {
        const T = THREE, M = this, B = window.__CPM_BALL && window.__CPM_BALL(); if (!B) return;
        M.b0 = M.b0 || { ...B }; if (!M.mosso && Math.hypot(B.x - M.b0.x, B.y - M.b0.y) > 1) M.mosso = 1; if (!M.mosso) return;
        window.__CPM_DT60 = 1; M.n++;
        const av = window.__CPM_AV1029().filter(a => a && a._isGk && a.proc).sort((x, y) => y.root.position.x - x.root.position.x)[0]; if (!av) return;
        if (/dive|block|catch/.test(av._gName || '')) M.gesto = M.gesto || av._gName; if (!M.gesto) return;
        const sk = []; S.updateMatrixWorld(true); (av.visualRoot || av.root).traverseVisible(o => { if (o.isSkinnedMesh) sk.push(o); }); const bs = sk[0] ? sk[0].skeleton.bones : [];
        const P = re => { const q = bs.find(x => re.test(x.name)); return q ? new T.Vector3().setFromMatrixPosition(q.matrixWorld) : null; };
        const bp = new T.Vector3(B.x - 50, B.worldY != null ? B.worldY : B.h, (B.y - 50) * 0.68);
        const h = [/^hand_l$|LeftHand$/i, /^hand_r$|RightHand$/i].map(P), pv = P(/^pelvis$|Hips$/i); if (!h[0] || !h[1]) return; M.letti = 1;
        const d = Math.max(h[0].distanceTo(bp), h[1].distanceTo(bp)); if (d < M.min) { M.min = d; M.bac = +pv.distanceTo(bp).toFixed(2); }
      } };
    });
    const t0 = Date.now(); let fine = 0;
    while (Date.now() - t0 < 60000) { await sleep(500); const s = await page.evaluate(k => { const f = window.__CPM_PHASE(); if (f === 'hl_result') window.__R = 1; if (f !== 'hl_result' && !window.__R) window.__CPM_RESOLVE(k); return { f, n: window.__M1682.n }; }, az); if (s.f === 'hl_result') fine = 1; if (fine && (s.f !== 'hl_result' || s.n > 330)) break; }
    const m = await page.evaluate(() => { const M = window.__M1682; return { gesto: M.gesto || null, letti: M.letti || 0, min: +M.min.toFixed(2), bacino: M.bac, fotogrammi: M.n, err: M.err }; });
    out = { gi, az, ...m };
  } catch (e) { out.err = String(e).slice(0, 160); }
  await page.close().catch(() => {});
  console.log(`  ${flag ? 'rosso' : 'verde'} gi${gi} az${az}: ${JSON.stringify(out)}`);
  return out;
}
const braccio = async flag => { const r = [], coda = CASI.slice(); await Promise.all([0, 1].map(async () => { while (coda.length) { const [g, a] = coda.shift(); let x = await scena(g, a, flag); if (x.gesto == null) { console.log('  (scena non partita: la rifaccio una volta)'); x = await scena(g, a, flag); } r.push(x); } })); return r.filter(x => x.gesto === 'block' && x.letti).map(x => x.min).sort((p, q) => p - q); };
const med = v => v.length ? v[v.length >> 1] : null;
const V = await braccio(''), R = await braccio('__CPM_NO_G1682');
await b.close(); srv.close();
const okV = V.length >= 2 && V[V.length - 1] <= LIM && med(V) <= MED, okR = R.length >= 2 && med(R) >= MED_ROSSO;
console.log(`verde: ${V.length} riflessi, mani-pallone ${V.join(' ')} · rosso: ${R.length} riflessi, ${R.join(' ')}`);
console.log(okV && okR ? 'MANI-RIFLESSO-1682 VERDE' : `MANI-RIFLESSO-1682 ROSSO (${okV ? '' : 'le mani non arrivano sul pallone o meno di 2 riflessi; '}${okR ? '' : 'il braccio rosso non separa'})`);
process.exit(okV && okR ? 0 : 1);
