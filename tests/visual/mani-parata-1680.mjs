#!/usr/bin/env node
/* [giro 1680 PO-1907 · Antonio 23/12 «i tiri sbagliati li vede sempre un po' irreali e sbilenchi ed anche ... le parate dei portieri»]
   GUARDIANO «il tuffo para con le mani». Corpi accesi, scena vera (intro, scelta, costruzione), passo fisso di 1/60 s dal momento in cui il
   pallone si muove. Per ogni fotogramma si leggono dallo scheletro VISIBILE del portiere le due mani e il bacino, e il pallone.
   Misura: la distanza minima mano-pallone dell'intera scena, solo se il gesto e' un tuffo.
   Prima (25 parate filmate da vicino): 9 tuffi su 9 fra 0,86 e 2,25 u, il pallone rimbalzava su bacino e ginocchia.
   Verde: ogni scena giudicata <= 0,55 u e mediana <= 0,42. Rosso (__CPM_NO_G1680): mediana >= 0,7.
   CPM_CASI="gi:azione,..." per scene nominate. Meno di 3 tuffi giudicati = non giudicato = rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const CASI = (process.env.CPM_CASI || '3:0,100:2,53:0,8:1').split(',').map(s => s.split(':').map(Number));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const LIM = 0.55, MED = 0.42, MED_ROSSO = 0.7;

async function scena(gi, az, flag) {
  const prepara = p => p.addInitScript(f => {
    window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day'; if (f) window[f] = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv);
      const R = T.WebGLRenderer; const W = function (o) { const r = new R(o), orig = r.render.bind(r);
        r.render = (S, C) => { const M = window.__M1680; if (M && !r.getRenderTarget() && S.isScene) { try { M.tick(S); } catch (e) { M.err = String(e); } } return M ? undefined : orig(S, C); }; return r; };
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
      window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'saved';
      window.__M1680 = { n: 0, mosso: 0, min: 99, tick(S) {
        const T = THREE, M = this, B = window.__CPM_BALL && window.__CPM_BALL(); if (!B) return;
        M.b0 = M.b0 || { ...B }; if (!M.mosso && Math.hypot(B.x - M.b0.x, B.y - M.b0.y) > 1) M.mosso = 1; if (!M.mosso) return;
        window.__CPM_DT60 = 1; M.n++;
        const av = window.__CPM_AV1029().filter(a => a && a._isGk && a.proc).sort((x, y) => y.root.position.x - x.root.position.x)[0]; if (!av) return;
        if (/dive|block|catch/.test(av._gName || '')) { M.gesto = M.gesto || av._gName; } else return;
        const sk = []; S.updateMatrixWorld(true); (av.visualRoot || av.root).traverseVisible(o => { if (o.isSkinnedMesh) sk.push(o); }); const bs = sk[0] ? sk[0].skeleton.bones : [];
        const P = re => { const q = bs.find(x => re.test(x.name)); return q ? new T.Vector3().setFromMatrixPosition(q.matrixWorld) : null; };
        const bp = new T.Vector3(B.x - 50, B.worldY != null ? B.worldY : B.h, (B.y - 50) * 0.68);
        for (const re of [/^hand_l$|LeftHand$/i, /^hand_r$|RightHand$/i]) { const h = P(re); if (h) { M.letti = 1; const d = h.distanceTo(bp); if (d < M.min) { M.min = d; const pv = P(/^pelvis$|Hips$/i); M.bac = pv ? +pv.distanceTo(bp).toFixed(2) : null; } } }
      } };
    });
    const t0 = Date.now(); let fine = 0;
    while (Date.now() - t0 < 60000) { await sleep(500); const s = await page.evaluate(k => { const f = window.__CPM_PHASE(); if (f === 'hl_result') window.__R = 1; if (f !== 'hl_result' && !window.__R) window.__CPM_RESOLVE(k); return { f, n: window.__M1680.n }; }, az); if (s.f === 'hl_result') fine = 1; if (fine && (s.f !== 'hl_result' || s.n > 330)) break; }
    const m = await page.evaluate(() => { const M = window.__M1680; return { gesto: M.gesto || null, letti: M.letti || 0, min: +M.min.toFixed(2), bacino: M.bac, fotogrammi: M.n, err: M.err }; });
    out = { gi, az, ...m };
  } catch (e) { out.err = String(e).slice(0, 160); }
  await page.close().catch(() => {});
  console.log(`  ${flag ? 'rosso' : 'verde'} gi${gi} az${az}: ${JSON.stringify(out)}`);
  return out;
}
const braccio = async flag => { const r = []; for (const [g, a] of CASI) { const t0 = Date.now(); let x = await scena(g, a, flag); if (x.gesto == null) { console.log('  (scena non partita: la rifaccio una volta)'); x = await scena(g, a, flag); } r.push(x); console.log('    ' + Math.round((Date.now() - t0) / 1000) + ' s'); } return r.filter(x => x.gesto === 'dive' && x.letti).map(x => x.min).sort((p, q) => p - q); };
const med = v => v.length ? v[v.length >> 1] : null;
const V = await braccio(''), R = await braccio('__CPM_NO_G1680');
await b.close(); srv.close();
const okV = V.length >= 3 && V[V.length - 1] <= LIM && med(V) <= MED, okR = R.length >= 3 && med(R) >= MED_ROSSO;
console.log(`verde: ${V.length} tuffi, mani-pallone ${V.join(' ')} · rosso: ${R.length} tuffi, ${R.join(' ')}`);
console.log(okV && okR ? 'MANI-PARATA-1680 VERDE' : `MANI-PARATA-1680 ROSSO (${okV ? '' : 'le mani non arrivano sul pallone o meno di 3 tuffi; '}${okR ? '' : 'il braccio rosso non separa'})`);
process.exit(okV && okR ? 0 : 1);
