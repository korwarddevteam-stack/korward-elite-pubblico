#!/usr/bin/env node
/* [giro 1688 PO-1915 · Antonio 23/12 «le parate dei portieri» irreali e sbilenche; seconda passata sulla 7.999.685]
   GUARDIANO «dopo la parata il portiere si rialza dove sta e ricade col suo tempo». Corpi accesi, scena vera, passo fisso di 1/60 s.
   Misura sul corpo disegnato, da mezzo secondo dopo l'inizio del gesto: il passo piu' lungo del bacino in un fotogramma (tuffi: prima 1 u, cioe' un
   salto di un metro abbondante a rialzo finito) e la velocita' con cui scende la testa su tre fotogrammi (presa alta sul cross, gi17: prima 12-14 u/s).
   Verde: salto <= 0,4 u e discesa <= 7 u/s. Rosso (__CPM_NO_G1688): almeno un tuffo con salto >= 0,7 u e la presa alta con discesa >= 9 u/s (il gesto
   dipende da dove sta il portiere: in una corsa lo stesso tiro e' un tuffo, in un'altra una presa in piedi). Tutte le scene giudicate o rosso.
   CPM_CASI="gi:azione:nome,...". */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const CASI = (process.env.CPM_CASI || '3:0:Par30,53:0:Par530,3:0:Par31,90:0:Par900,17:0:Par170').split(',').map(s => { const [g, a, nome] = s.split(':'); return [+g, +(a || 0), nome || 'Par' + g]; });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();

async function scena(gi, az, nome, flag) {
  const prepara = p => p.addInitScript(f => {
    window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day';  if (f) window[f] = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv);
      const R = T.WebGLRenderer; const W = function (o) { const r = new R(o), orig = r.render.bind(r);
        r.render = (S, C) => { const M = window.__M1688; if (M && !r.getRenderTarget() && S.isScene) { try { M.tick(S); } catch (e) { M.err = String(e); } } return M ? undefined : orig(S, C); }; return r; };
      W.prototype = R.prototype; Object.assign(W, R); T.WebGLRenderer = W; }, 2);
  }, flag);
  const { page } = await apriPartita780(b, port, { name: nome }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  let out = { gi, az, gesto: null };
  try {
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
    await page.evaluate(g => { window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_SIT(g, true); }, gi);
    await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g && /hl_intro|hl_move/.test(window.__CPM_PHASE()); } catch (e) { return false; } }, gi, { timeout: 20000 }).catch(() => {});
    for (let i = 0; i < 60 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; i++) { await page.mouse.click(206, 560).catch(() => {}); await sleep(500); }
    await sleep(1500);
    await page.evaluate(() => {
      window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'saved';
      window.__M1688 = { n: 0, mosso: 0, fr: [], tick(S) {
        const M = this, B = window.__CPM_BALL && window.__CPM_BALL(); if (!B) return;
        M.b0 = M.b0 || { ...B }; if (!M.mosso && Math.hypot(B.x - M.b0.x, B.y - M.b0.y) > 1) M.mosso = 1; if (!M.mosso) return;
        window.__CPM_DT60 = 1; M.n++;
        const av = window.__CPM_AV1029().filter(a => a && a._isGk && a.proc).sort((x, y) => y.root.position.x - x.root.position.x)[0]; if (!av) return;
        S.updateMatrixWorld(true); let os = null; (av.visualRoot || av.root).traverseVisible(o => { if (!os && o.isSkinnedMesh) os = o.skeleton.bones; }); if (!os) return;
        const P = re => { const q = os.find(x => re.test(x.name)); if (!q) return null; const e = q.matrixWorld.elements; return [e[12], e[13], e[14]]; };
        const g = av._gAct && av._gName && av._gName !== 'gkReady' ? av._gAct.getClip().name : ''; if (g) M.gesto = M.gesto || g;
        M.fr.push({ g, pv: P(/^pelvis$|Hips$/), hd: P(/^head$|Head$/), fl: P(/^foot_l$|LeftFoot$/), fr: P(/^foot_r$|RightFoot$/) });
      } };
    });
    const t0 = Date.now(); let fine = 0;
    while (Date.now() - t0 < 60000) { await sleep(500); const s = await page.evaluate(k => { const f = window.__CPM_PHASE(); if (f === 'hl_result') window.__R = 1; if (f !== 'hl_result' && !window.__R) window.__CPM_RESOLVE(k); return { f, n: window.__M1688.n }; }, az); if (s.f === 'hl_result') fine = 1; if (fine && (s.f !== 'hl_result' || s.n > 330)) break; }
    const m = await page.evaluate(() => { const M = window.__M1688; return { gesto: M.gesto || null, fr: M.fr, err: M.err }; });
    const F = m.fr; delete m.fr; m.fotogrammi = F.length;
    const i0 = F.findIndex(f => f.g); m.salto = 0; m.caduta = 0;
    for (let i = i0 + 30; i0 >= 0 && i + 3 < F.length; i++) { const A = F[i], B = F[i + 1], C = F[i + 3]; m.salto = Math.max(m.salto, +Math.hypot(B.pv[0] - A.pv[0], B.pv[2] - A.pv[2]).toFixed(2)); m.caduta = Math.max(m.caduta, +((A.hd[1] - C.hd[1]) * 20).toFixed(1)); }
    out = { gi, az, nome, ...m };
  } catch (e) { out.err = String(e).slice(0, 160); }
  await page.close().catch(() => {});
  console.log(`  ${flag ? 'rosso' : 'verde'} gi${gi} az${az}: ${JSON.stringify(out)}`);
  return out;
}
const braccio = async flag => { const r = [], coda = CASI.slice(); await Promise.all([0, 1].map(async () => { while (coda.length) { const [g, a, nm] = coda.shift(); let x = await scena(g, a, nm, flag); if (x.gesto == null) { console.log('  (scena non partita: la rifaccio una volta)'); x = await scena(g, a, nm, flag); } r.push(x); } })); return r; };
const V = await braccio(''), R = await braccio('__CPM_NO_G1688');
await b.close(); srv.close();
const coppie = V.map(v => [v, R.find(r => r.gi === v.gi && r.nome === v.nome)]).filter(c => c[1] && c[0].fotogrammi > 200 && c[1].fotogrammi > 200);
const alta = v => /catch-3/.test(v.gesto || '');
const okV = coppie.length === CASI.length && coppie.every(([v]) => v.salto <= 0.4 && v.caduta <= 7), okR = coppie.length === CASI.length && coppie.some(([, r]) => alta(r) && r.caduta >= 9) && coppie.some(([, r]) => !alta(r) && r.salto >= 0.7);
console.log(`salto del bacino in un fotogramma / discesa della testa, verde e rosso: ${coppie.map(([v, r]) => `gi${v.gi} ${v.salto} u ${v.caduta} u/s / ${r.salto} u ${r.caduta} u/s`).join(' · ')}`);
console.log(okV && okR ? 'RIALZO-PORTIERE-1688 VERDE' : `RIALZO-PORTIERE-1688 ROSSO (${okV ? '' : 'il portiere salta o ricade di colpo, o scene non giudicate; '}${okR ? '' : 'il braccio rosso non separa'})`);
process.exit(okV && okR ? 0 : 1);
