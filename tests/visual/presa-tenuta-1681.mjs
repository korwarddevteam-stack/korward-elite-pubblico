#!/usr/bin/env node
/* [giro 1681 PO-1908 · Antonio 23/12 «le parate dei portieri» irreali e sbilenche]
   GUARDIANO «il pallone preso resta fra le mani». Corpi accesi, scena vera, passo fisso di 1/60 s dal momento in cui il pallone si muove.
   Da 0,7 s dopo il contatto (mano entro 0,45 u) si legge, dallo scheletro VISIBILE del portiere, la distanza del pallone dalla mano piu' LONTANA
   e la quota del pallone sotto le mani. Prima: 0,32-0,50 u e 0,3 u sotto le mani (all'inguine) per tutta la scena, su 5 prese su 5.
   Verde: mediana di ogni presa <= 0,27 u e il pallone mai piu' di 0,2 u sotto le mani. Rosso (__CPM_NO_G1681): mediana > 0,3.
   [giro 3857 · PO-4084] sulla presa alta (gi9, gi12) le mani si aprono e il pallone non resta a mezz'aria: fotogrammi con la mano oltre 0,27 u: verde al massimo 10
   (misurati 6-8), rosso __CPM_NO_G3857 in gi12 almeno 14 (misurati 18-19).
   Meno di 2 prese giudicate = non giudicato = rosso. CPM_CASI="gi:azione,..." per scene nominate. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const CASI = (process.env.CPM_CASI || '0:0,9:0,12:0').split(',').map(s => s.split(':').map(Number));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const LIM = 0.27, GIU = 0.2, ROSSO = 0.3, LARGHI = 10;

async function scena(gi, az, flag) {
  const prepara = p => p.addInitScript(f => {
    window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day'; if (f) window[f] = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv);
      const R = T.WebGLRenderer; const W = function (o) { const r = new R(o), orig = r.render.bind(r);
        r.render = (S, C) => { const M = window.__M1681; if (M && !r.getRenderTarget() && S.isScene) { try { M.tick(S); } catch (e) { M.err = String(e); } } return M ? undefined : orig(S, C); }; return r; };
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
      window.__M1681 = { n: 0, mosso: 0, D: [], Q: [], tick(S) {
        const T = THREE, M = this, B = window.__CPM_BALL && window.__CPM_BALL(); if (!B) return;
        M.b0 = M.b0 || { ...B }; if (!M.mosso && Math.hypot(B.x - M.b0.x, B.y - M.b0.y) > 1) M.mosso = 1; if (!M.mosso) return;
        window.__CPM_DT60 = 1; M.n++;
        const av = window.__CPM_AV1029().filter(a => a && a._isGk && a.proc).sort((x, y) => y.root.position.x - x.root.position.x)[0]; if (!av) return;
        if (av._gName === 'catch') M.gesto = 'catch';
        const sk = []; S.updateMatrixWorld(true); (av.visualRoot || av.root).traverseVisible(o => { if (o.isSkinnedMesh) sk.push(o); }); const bs = sk[0] ? sk[0].skeleton.bones : [];
        const P = re => { const q = bs.find(x => re.test(x.name)); return q ? new T.Vector3().setFromMatrixPosition(q.matrixWorld) : null; };
        const bp = new T.Vector3(B.x - 50, B.worldY != null ? B.worldY : B.h, (B.y - 50) * 0.68);
        const h = [/^hand_l$|LeftHand$/i, /^hand_r$|RightHand$/i].map(P); if (!h[0] || !h[1]) return;
        const d = h.map(x => x.distanceTo(bp)); if (!M.tocco && Math.min(...d) < 0.45) M.tocco = M.n;
        if (M.tocco && M.n > M.tocco + 42) { M.D.push(Math.max(...d)); M.Q.push((h[0].y + h[1].y) / 2 - bp.y); }
      } };
    });
    const t0 = Date.now(); let fine = 0;
    while (Date.now() - t0 < 60000) { await sleep(500); const s = await page.evaluate(k => { const f = window.__CPM_PHASE(); if (f === 'hl_result') window.__R = 1; if (f !== 'hl_result' && !window.__R) window.__CPM_RESOLVE(k); return { f, n: window.__M1681.n, nd: window.__M1681.D.length }; }, az); if (s.f === 'hl_result') fine = 1; if (fine && (s.f !== 'hl_result' || s.nd >= 70)) break; }
    const m = await page.evaluate(() => { const M = window.__M1681, me = v => v.length ? +v.slice().sort((x, y) => x - y)[v.length >> 1].toFixed(2) : null; return { gesto: M.gesto || null, n: M.D.length, mano: me(M.D), sotto: me(M.Q), larghi: M.D.filter(v => v > 0.27).length, err: M.err }; });
    out = { gi, az, ...m };
  } catch (e) { out.err = String(e).slice(0, 160); }
  await page.close().catch(() => {});
  console.log(`  ${flag ? 'rosso' : 'verde'} gi${gi} az${az}: ${JSON.stringify(out)}`);
  return out;
}
const braccio = async flag => { let r = await Promise.all(CASI.map(([g, a]) => scena(g, a, flag))); for (const x of r.filter(x => x.gesto == null || !(x.n >= 40))) { console.log('  (scena non giudicata: la rifaccio una volta da sola)'); r[r.indexOf(x)] = await scena(x.gi, x.az, flag); } return r.filter(x => x.gesto && x.n >= 40); };
const V = await braccio(''), R = await braccio('__CPM_NO_G1681'), R2 = (await braccio('__CPM_NO_G3857')).filter(x => x.gi !== 0);/* gi0 e' la presa comoda: le mani non si aprono */
await b.close(); srv.close();
const okV = V.length >= 2 && V.every(x => x.mano <= LIM && x.sotto <= GIU && x.larghi <= LARGHI), mR = R.map(x => x.mano).sort((p, q) => p - q), okR = R.length >= 2 && mR[mR.length >> 1] > ROSSO;
const okR2 = R2.some(x => x.gi === 12 && x.larghi >= 14);
console.log(`verde: ${V.map(x => x.mano + ' (' + x.sotto + ' sotto)').join(' · ')} — rosso: ${R.map(x => x.mano + ' (' + x.sotto + ' sotto)').join(' · ')}`);
console.log(okV && okR && okR2 ? 'PRESA-TENUTA-1681 VERDE' : `PRESA-TENUTA-1681 ROSSO (${okV ? '' : 'il pallone preso non sta fra le mani o meno di 2 prese; '}${okR ? '' : 'il braccio rosso non separa; '}${okR2 ? '' : 'il rosso 3857 non separa'})`);
process.exit(okV && okR && okR2 ? 0 : 1);
