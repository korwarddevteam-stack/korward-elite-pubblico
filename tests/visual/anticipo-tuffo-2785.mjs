#!/usr/bin/env node
/* [giro 2785 PO-3012 · Antonio 23/12 23:31 «le parate dei portieri» irreali]
   GUARDIANO «sul gol subito il portiere stacca in tempo». Corpi accesi, azione difensiva dell'eroe fallita con gol subito, passo fisso di 1/60 s.
   Verde, su ogni scena: quando il pallone passa la linea di porta il portiere e' in volo (clip del tuffo a 0,85 s o piu': i piedi si staccano a 0,8),
   il bacino e' gia' andato di almeno 0,6 u dalla parte del pallone, il pallone non passa mai a meno di 0,6 u dal corpo, il tuffo finisce a terra e
   poi c'e' il disappunto. Rosso (__CPM_NO_G2785): il pallone e' in porta e lui non ha ancora staccato (clip sotto 0,85 s) ne' si e' spostato (bacino sotto 0,45 u).
   [giro 3697] prima bastava la clip a 0,78 s o meno: col tiro a velocita' vera da 11 m vale 0,80, col bacino a 0,39 u contro 1,41 del verde.
   Scena non giudicata = rosso (si rifa' una volta). CPM_CASI="gi:azione:nome,..."; CPM_LOG=1 stampa i fotogrammi. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const CASI = (process.env.CPM_CASI || '33:0:Hugo,132:0:Hbc').split(',').map(s => { const [g, a, n] = s.split(':'); return { g: +g, a: +a, n }; });
const srv = await startServer(), port = srv.address().port, b = await launchBrowser();

async function scena(c, rosso) {
  const prepara = p => p.addInitScript(r => {
    window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day'; if (r) window.__CPM_NO_G2785 = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv);
      const R = T.WebGLRenderer; const W = function (o) { const r = new R(o), orig = r.render.bind(r);
        r.render = (S, C) => { const M = window.__M2785; if (M && !r.getRenderTarget() && S.isScene) { try { M.tick(S); } catch (e) { M.err = String(e); } } return M ? undefined : orig(S, C); }; return r; };
      W.prototype = R.prototype; Object.assign(W, R); T.WebGLRenderer = W; }, 2);
  }, rosso);
  const { page } = await apriPartita780(b, port, { name: c.n }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }, prepara });
  let out = { caso: `gi${c.g} az${c.a}`, ok: null };
  try {
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
    await page.evaluate(g => { window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_SIT(g, true); }, c.g);
    for (let i = 0; i < 60 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; i++) { await page.mouse.click(200, 470).catch(() => {}); await sleep(400); }
    await sleep(1200);
    await page.evaluate(() => {
      window.__CPM_FORCE_OUTCOME = 'fail';
      window.__M2785 = { n: 0, gesti: {}, yMin: 9, dMin: 99, tick(S) {
        const M = this, B = window.__CPM_BALL && window.__CPM_BALL(); if (!B || window.__CPM_PHASE() !== 'hl_result') return;
        window.__CPM_DT60 = 1; M.n++; if (M.n > 420) return;
        const av = window.__CPM_AV1029().filter(a => a && a._isGk && a.proc).sort((x, y) => x.root.position.x - y.root.position.x)[0]; if (!av) return;
        S.updateMatrixWorld(true); let os = null; (av.visualRoot || av.root).traverseVisible(o => { if (!os && o.isSkinnedMesh) os = o.skeleton.bones; }); if (!os) return;
        const P = re => { const e = os.find(x => re.test(x.name)).matrixWorld.elements; return [e[12], e[13], e[14]]; };
        const p = [B.x - 50, B.worldY || 0, (B.y - 50) * 0.68], pv = P(/^pelvis$|Hips$/);
        if (!M.z0) M.z0 = pv[2]; if (av._gName) M.gesti[av._gName] = (M.gesti[av._gName] || 0) + 1;
        if (pv[1] < M.yMin) { M.yMin = pv[1]; M.zGiu = pv[2]; }
        for (const q of [pv, P(/^head$|Head$/), P(/^hand_l$|LeftHand$/), P(/^hand_r$|RightHand$/), P(/^foot_l$|LeftFoot$/), P(/^foot_r$|RightFoot$/)]) M.dMin = Math.min(M.dMin, Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]));
        /* istante (fotogrammi di 1/60 s) in cui il pallone passa la linea di porta, e quello in cui il bacino si e' spostato di 0,35 u dalla sua parte */
        if (p[0] <= -48.6 && M.nPassa == null) { M.nPassa = M.n; M.zPassa = Math.abs(p[2] - M.z0); M.clip = av._gAct ? +av._gAct.time.toFixed(2) : null; M.dzPassa = Math.abs(pv[2] - M.z0); }
        if (Math.abs(pv[2] - M.z0) > 0.35 && M.nStacca == null) M.nStacca = M.n;
        (M.log = M.log || []).push([M.n, +p[0].toFixed(1), +p[2].toFixed(2), +(pv[2] - M.z0).toFixed(2), +pv[1].toFixed(2), av._gAct ? +av._gAct.time.toFixed(2) : -1]);
        if (p[0] <= pv[0] + 0.3 && M.zp == null) M.zp = p[2]; if (p[0] < -48.6) M.gol = 1;
      } };
    });
    const t0 = Date.now(); let m = null;
    while (Date.now() - t0 < 80000) { await sleep(400); m = await page.evaluate(a => { const f = window.__CPM_PHASE(); if (f === 'hl_result') window.__F2785 = 1; if (!window.__F2785) window.__CPM_RESOLVE(a); const M = window.__M2785; return { f, n: M.n, gesti: M.gesti, yMin: +M.yMin.toFixed(2), dMin: +M.dMin.toFixed(2), z0: M.z0, zGiu: M.zGiu, zp: M.zp, nPassa: M.nPassa, nStacca: M.nStacca, zPassa: M.zPassa, clip: M.clip, dzPassa: M.dzPassa, gol: M.gol || 0, err: M.err, key: (window.__CPM_OUTCOME || {}).outKey }; }, c.a); if (m.n > 420 || (m.f === 'playing' && m.n > 60)) break; }
    out = { ...out, ...m };
    if (m.n > 200 && m.gol && m.zp != null) { out.lato = Math.sign(m.zp - m.z0) === Math.sign(m.zGiu - m.z0);
      out.tuffo = !!m.gesti.dive && m.yMin < 0.45; out.ok = out.tuffo && out.lato && m.dMin >= 0.6 && !!m.gesti.miss && m.dzPassa >= 0.6 && m.clip >= 0.85; }
  } catch (e) { out.err = String(e).slice(0, 160); }
  if (process.env.CPM_LOG && page) console.log(JSON.stringify(await page.evaluate(() => window.__CPM_G2036 || 0)), JSON.stringify(await page.evaluate(() => window.__M2785 && window.__M2785.log.filter((x, i) => i % 3 === 0 && i < 240)).catch(() => 0)));
  await page.close().catch(() => {});
  console.log(`  ${rosso ? 'rosso' : 'verde'} ${out.caso}: ${out.ok === null ? 'NON GIUDICATA ' + JSON.stringify(out) : `${out.ok ? 'ok' : 'NO'} · sulla linea bacino spostato ${(+out.dzPassa).toFixed(2)} u, clip a ${out.clip} s · gesti ${JSON.stringify(out.gesti)} · bacino minimo ${out.yMin} · lato giusto ${out.lato} · pallone-corpo ${out.dMin}`}`);
  return out;
}
const braccio = async (r, casi) => { const o = [], q = casi.slice(); await Promise.all([0, 1].map(async () => { while (q.length) { const c = q.shift(); let x = await scena(c, r); if (x.ok === null) x = await scena(c, r); o.push(x); } })); return o; };
const V = await braccio(false, CASI), R = process.env.CPM_SOLO_VERDE ? [] : await braccio(true, CASI);
await b.close(); srv.close();
const okV = V.every(x => x.ok === true), okR = R.every(x => x.ok === false && x.clip != null && x.clip < 0.85 && x.dzPassa < 0.45);
console.log(okV && okR ? 'ANTICIPO-TUFFO-2785 VERDE' : `ANTICIPO-TUFFO-2785 ROSSO (${okV ? '' : 'il verde non regge; '}${okR ? '' : 'il braccio rosso non separa'})`);
process.exit(okV && okR ? 0 : 1);
