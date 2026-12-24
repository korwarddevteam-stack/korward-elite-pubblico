#!/usr/bin/env node
/* [giro 1683 PO-1910 · Antonio 23/12 «le parate dei portieri» irreali e sbilenche]
   GUARDIANO «il portiere aspetta il tiro in guardia». Corpi accesi, scena vera ferma sulla scelta, scheletro VISIBILE del portiere avversario.
   Misura, a passo fisso di 1/60 s per 90 fotogrammi: angolo del ginocchio (180 = gamba tesa) e quanto le mani stanno avanti al bacino.
   Verde: in ogni scena ginocchio piu' piegato di LIM. Rosso (__CPM_NO_G1683): mediana sopra ROS. Meno di 3 scene lette = non giudicato = rosso.
   CPM_CASI="58,5,..." per scene nominate. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const CASI = (process.env.CPM_CASI || '58,13,0,3').split(',').map(Number);
const LIM = 140, ROS = 155;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();

async function scena(gi, flag) {
  const prepara = p => p.addInitScript(f => {
    window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day'; if (f) window[f] = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv);
      const R = T.WebGLRenderer; const W = function (o) { const r = new R(o), orig = r.render.bind(r);
        r.render = (S, C) => { const M = window.__M1683; if (M && !r.getRenderTarget() && S.isScene) { try { M.tick(S); } catch (e) { M.err = String(e); } return undefined; } return orig(S, C); }; return r; };
      W.prototype = R.prototype; Object.assign(W, R); T.WebGLRenderer = W; }, 2);
  }, flag);
  const { page } = await apriPartita780(b, port, { name: 'Guardia' + gi }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  let out = { gi };
  try {
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
    await page.evaluate(g => { window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_SIT(g, true); }, gi);
    await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g && /hl_intro|hl_move/.test(window.__CPM_PHASE()); } catch (e) { return false; } }, gi, { timeout: 20000 }).catch(() => {});
    for (let i = 0; i < 60 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; i++) { await page.mouse.click(206, 560).catch(() => {}); await sleep(500); }
    await page.evaluate(() => {
      window.__CPM_DT60 = 1;
      window.__M1683 = { n: 0, g: [], m: [], tick(S) {
        const T = THREE, M = this; M.f = window.__CPM_PHASE(); if (!/^hl_(intro|move|choose)$/.test(M.f)) return; M.n++; if (M.n < 60) return;/* un secondo di scena per assestarsi */
        const av = window.__CPM_AV1029().filter(a => a && a._isGk && a.proc).sort((x, y) => y.root.position.x - x.root.position.x)[0]; if (!av) return;
        const sk = []; S.updateMatrixWorld(true); (av.visualRoot || av.root).traverseVisible(o => { if (o.isSkinnedMesh) sk.push(o); }); const bs = sk[0] ? sk[0].skeleton.bones : [];
        const P = re => { const q = bs.find(x => re.test(x.name)); return q ? new T.Vector3().setFromMatrixPosition(q.matrixWorld) : null; };
        const pv = P(/^pelvis$|Hips$/i); const gin = [['l', 'Left'], ['r', 'Right']].map(([k, K]) => { const a = P(new RegExp(`^thigh_${k}$|${K}UpLeg$`, 'i')), g = P(new RegExp(`^calf_${k}$|${K}Leg$`, 'i')), f = P(new RegExp(`^foot_${k}$|${K}Foot$`, 'i')); return a && g && f ? a.sub(g).angleTo(f.sub(g)) * 180 / Math.PI : null; });
        const mani = [P(/^hand_l$|LeftHand$/i), P(/^hand_r$|RightHand$/i)]; if (!pv || gin.some(x => x == null) || mani.some(x => !x)) return;
        const y = av.root.rotation.y, av2 = v => (v.x - pv.x) * Math.sin(y) + (v.z - pv.z) * Math.cos(y);
        M.g.push((gin[0] + gin[1]) / 2); M.m.push((av2(mani[0]) + av2(mani[1])) / 2); const B = window.__CPM_BALL(); M.d = Math.hypot(B.x - 50 - pv.x, (B.y - 50) * 0.68 - pv.z);
      } };
    });
    await page.waitForFunction(() => window.__M1683.n > 150, null, { timeout: 90000 }).catch(() => {});
    out = { gi, ...await page.evaluate(() => { const M = window.__M1683, med = v => v.length ? v.slice().sort((a, b) => a - b)[v.length >> 1] : null; return { letti: M.g.length, ginocchio: M.g.length ? +med(M.g).toFixed(1) : null, maniAvanti: M.m.length ? +med(M.m).toFixed(2) : null, pallone: M.d && +M.d.toFixed(0), fase: M.f, n: M.n, err: M.err }; }) };
  } catch (e) { out.err = String(e).slice(0, 160); }
  await page.close().catch(() => {});
  console.log(`  ${flag ? 'rosso' : 'verde'} gi${gi}: ${JSON.stringify(out)}`);
  return out;
}
const braccio = async flag => { const r = [], coda = CASI.slice(); await Promise.all([0, 1].map(async () => { while (coda.length) { const g = coda.shift(); let x = await scena(g, flag); if (!(x.letti >= 60)) { console.log('  (scena non letta: la rifaccio una volta)'); x = await scena(g, flag); } r.push(x); } })); return r.filter(x => x.letti >= 60).map(x => x.ginocchio).sort((p, q) => p - q); };
const V = await braccio(''), R = await braccio('__CPM_NO_G1683');
await b.close(); srv.close();
const okV = V.length >= 3 && V[V.length - 1] <= LIM, okR = R.length >= 3 && R[R.length >> 1] >= ROS;
console.log(`verde: ginocchio ${V.join(' ')} · rosso: ${R.join(' ')}`);
console.log(okV && okR ? 'GUARDIA-1683 VERDE' : `GUARDIA-1683 ROSSO (${okV ? '' : 'il portiere aspetta a gambe tese o meno di 3 scene; '}${okR ? '' : 'il braccio rosso non separa'})`);
process.exit(okV && okR ? 0 : 1);
