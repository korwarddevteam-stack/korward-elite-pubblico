#!/usr/bin/env node
/* [giro 2036 PO-2263 · Antonio 23/12 23:31 «le parate dei portieri» irreali]
   GUARDIANO «sul gol subito il nostro portiere si tuffa». Corpi accesi, azione difensiva dell'eroe fallita con gol subito, passo fisso di 1/60 s.
   Verde, su ogni scena: tuffo montato, bacino a terra (sotto 0,45 u), dalla parte da cui passa il pallone, pallone mai a meno di 0,6 u dal corpo,
   poi il disappunto. Rosso (__CPM_NO_G2036): ogni scena bocciata, in almeno due
   manca il tuffo (in gi138 il tuffo vecchio partiva, ma il pallone attraversava il corpo: 0,31 u). Scena non giudicata = rosso (si rifa' una volta).
   CPM_CASI="gi:azione:nome,...". */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const CASI = (process.env.CPM_CASI || '33:0:Hugo,45:0:Hal,132:0:Hbc,138:1:Hfg').split(',').map(s => { const [g, a, n] = s.split(':'); return { g: +g, a: +a, n }; });
const srv = await startServer(), port = srv.address().port, b = await launchBrowser();

async function scena(c, rosso) {
  const prepara = p => p.addInitScript(r => {
    window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day'; if (r) window.__CPM_NO_G2036 = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv);
      const R = T.WebGLRenderer; const W = function (o) { const r = new R(o), orig = r.render.bind(r);
        r.render = (S, C) => { const M = window.__M2036; if (M && !r.getRenderTarget() && S.isScene) { try { M.tick(S); } catch (e) { M.err = String(e); } } return M ? undefined : orig(S, C); }; return r; };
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
      window.__M2036 = { n: 0, gesti: {}, yMin: 9, dMin: 99, tick(S) {
        const M = this, B = window.__CPM_BALL && window.__CPM_BALL(); if (!B || window.__CPM_PHASE() !== 'hl_result') return;
        window.__CPM_DT60 = 1; M.n++; if (M.n > 420) return;
        const av = window.__CPM_AV1029().filter(a => a && a._isGk && a.proc).sort((x, y) => x.root.position.x - y.root.position.x)[0]; if (!av) return;
        S.updateMatrixWorld(true); let os = null; (av.visualRoot || av.root).traverseVisible(o => { if (!os && o.isSkinnedMesh) os = o.skeleton.bones; }); if (!os) return;
        const P = re => { const e = os.find(x => re.test(x.name)).matrixWorld.elements; return [e[12], e[13], e[14]]; };
        const p = [B.x - 50, B.worldY || 0, (B.y - 50) * 0.68], pv = P(/^pelvis$|Hips$/);
        if (!M.z0) M.z0 = pv[2]; if (av._gName) M.gesti[av._gName] = (M.gesti[av._gName] || 0) + 1;
        if (pv[1] < M.yMin) { M.yMin = pv[1]; M.zGiu = pv[2]; }
        for (const q of [pv, P(/^head$|Head$/), P(/^hand_l$|LeftHand$/), P(/^hand_r$|RightHand$/), P(/^foot_l$|LeftFoot$/), P(/^foot_r$|RightFoot$/)]) M.dMin = Math.min(M.dMin, Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]));
        if (p[0] <= pv[0] + 0.3 && M.zp == null) M.zp = p[2]; if (p[0] < -48.6) M.gol = 1;
      } };
    });
    const t0 = Date.now(); let m = null;
    while (Date.now() - t0 < 80000) { await sleep(400); m = await page.evaluate(a => { const f = window.__CPM_PHASE(); if (f === 'hl_result') window.__F2036 = 1; if (!window.__F2036) window.__CPM_RESOLVE(a); const M = window.__M2036; return { f, n: M.n, gesti: M.gesti, yMin: +M.yMin.toFixed(2), dMin: +M.dMin.toFixed(2), z0: M.z0, zGiu: M.zGiu, zp: M.zp, gol: M.gol || 0, err: M.err, key: (window.__CPM_OUTCOME || {}).outKey }; }, c.a); if (m.n > 420 || (m.f === 'playing' && m.n > 60)) break; }
    out = { ...out, ...m };
    if (m.n > 200 && m.gol && m.zp != null) { out.lato = Math.sign(m.zp - m.z0) === Math.sign(m.zGiu - m.z0);
      out.tuffo = !!m.gesti.dive && m.yMin < 0.45; out.ok = out.tuffo && out.lato && m.dMin >= 0.6 && !!m.gesti.miss; }
  } catch (e) { out.err = String(e).slice(0, 160); }
  await page.close().catch(() => {});
  console.log(`  ${rosso ? 'rosso' : 'verde'} ${out.caso}: ${out.ok === null ? 'NON GIUDICATA ' + JSON.stringify(out) : `${out.ok ? 'ok' : 'NO'} · gesti ${JSON.stringify(out.gesti)} · bacino minimo ${out.yMin} · lato giusto ${out.lato} · pallone-corpo ${out.dMin}`}`);
  return out;
}
const braccio = async (r, casi) => { const o = [], q = casi.slice(); await Promise.all([0, 1].map(async () => { while (q.length) { const c = q.shift(); let x = await scena(c, r); if (x.ok === null) x = await scena(c, r); o.push(x); } })); return o; };
const V = await braccio(false, CASI), R = await braccio(true, CASI);
await b.close(); srv.close();
const okV = V.every(x => x.ok === true), okR = R.every(x => x.ok === false) && R.filter(x => !x.tuffo).length >= Math.min(2, CASI.length);
console.log(okV && okR ? 'PORTIERE-NOSTRO-2036 VERDE' : `PORTIERE-NOSTRO-2036 ROSSO (${okV ? '' : 'il verde non regge; '}${okR ? '' : 'il braccio rosso non separa'})`);
process.exit(okV && okR ? 0 : 1);
