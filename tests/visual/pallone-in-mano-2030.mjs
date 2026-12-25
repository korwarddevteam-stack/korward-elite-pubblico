#!/usr/bin/env node
/* [giro 2030 PO-2257 · Antonio 24/12 «Spingi», terza passata sulle parate]
   GUARDIANO «col pallone in mano il portiere non torna di corsa al suo posto». Corpi accesi, scena vera, passo fisso di 1/60 s, tiri parati e
   trattenuti. Misura sul corpo disegnato, da quando la clip della presa e' finita: velocita' piu' alta del bacino (su tre fotogrammi).
   Misurato: 1,0 contro 5,4-6,8 u/s. Verde: <= 2 in ogni scena. Rosso (__CPM_NO_G2030): >= 3 di media.
   Meno di 2 scene giudicate (pallone in mano, almeno 40 fotogrammi dopo la presa) in un braccio = rosso. CPM_CASI="gi:azione:nome,...". */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const CASI = (process.env.CPM_CASI || '7:0:Par,43:0:Par,17:0:Par,97:0:Par').split(',').map(s => { const [g, a, nome] = s.split(':'); return [+g, +(a || 0), nome || 'Par' + g]; });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();

async function scena(gi, az, nome, flag) {
  const prepara = p => p.addInitScript(f => {
    window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day'; window.__CPM_NO_G2188 = 1;/* [giro 2272] in entrambi i bracci: col 2188 la parata comoda parte gia' sul pallone, il portiere si sposta poco e la misura non ha piu' materia (gi97: 16 fotogrammi invece di 58). Soglie invariate */  if (f) window[f] = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv);
      const R = T.WebGLRenderer; const W = function (o) { const r = new R(o), orig = r.render.bind(r);
        r.render = (S, C) => { const M = window.__M2030; if (M && !r.getRenderTarget() && S.isScene) { try { M.tick(S); } catch (e) { M.err = String(e); } } return M ? undefined : orig(S, C); }; return r; };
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
      window.__M2030 = { n: 0, mosso: 0, fr: [], tick(S) {
        const M = this, B = window.__CPM_BALL && window.__CPM_BALL(); if (!B) return;
        M.b0 = M.b0 || { ...B }; if (!M.mosso && Math.hypot(B.x - M.b0.x, B.y - M.b0.y) > 1) M.mosso = 1; if (!M.mosso) return;
        window.__CPM_DT60 = 1; M.n++; M.by = B.worldY;
        const av = window.__CPM_AV1029().filter(a => a && a._isGk && a.proc).sort((x, y) => y.root.position.x - x.root.position.x)[0]; if (!av) return;
        S.updateMatrixWorld(true); let os = null; (av.visualRoot || av.root).traverseVisible(o => { if (!os && o.isSkinnedMesh) os = o.skeleton.bones; }); if (!os) return;
        const P = re => { const q = os.find(x => re.test(x.name)); if (!q) return null; const e = q.matrixWorld.elements; return [e[12], e[13], e[14]]; };
        const g = av._gAct && av._gName && av._gName !== 'gkReady' ? av._gAct.getClip().name : ''; if (g) M.gesto = M.gesto || g;
        M.fr.push({ g, t: g ? av._gAct.time : 0, pv: P(/^pelvis$|Hips$/), hd: P(/^head$|Head$/), fl: P(/^foot_l$|LeftFoot$/), fr: P(/^foot_r$|RightFoot$/) });
      } };
    });
    const t0 = Date.now(); let fine = 0;
    while (Date.now() - t0 < 60000) { await sleep(500); const s = await page.evaluate(k => { const f = window.__CPM_PHASE(); if (f === 'hl_result') window.__R = 1; if (f !== 'hl_result' && !window.__R) window.__CPM_RESOLVE(k); return { f, n: window.__M2030.n }; }, az); if (s.f === 'hl_result') fine = 1; if (fine && (s.f !== 'hl_result' || s.n > 330)) break; }
    const m = await page.evaluate(() => { const M = window.__M2030; return { gesto: M.gesto || null, fr: M.fr, by: M.by, err: M.err }; });
    const F = m.fr; delete m.fr; m.fotogrammi = F.length;
    let e = -1; for (let i = 1; i < F.length; i++) if (F[i - 1].g && !F[i].g) e = i;
    m.dopo = e < 0 ? 0 : F.length - e; m.vmax = 0;
    for (let i = e + 3; e > 0 && i < F.length; i++) m.vmax = Math.max(m.vmax, Math.hypot(F[i].pv[0] - F[i - 3].pv[0], F[i].pv[2] - F[i - 3].pv[2]) * 20);
    m.vmax = +m.vmax.toFixed(1); m.ok = m.dopo >= 40 && m.by > 0.8;
    out = { gi, az, nome, ...m };
  } catch (e) { out.err = String(e).slice(0, 160); }
  await page.close().catch(() => {});
  console.log(`  ${flag ? 'rosso' : 'verde'} gi${gi} az${az}: ${JSON.stringify(out)}`);
  return out;
}
const braccio = async flag => { const r = [], coda = CASI.slice(); await Promise.all([0, 1].map(async () => { while (coda.length) { const [g, a, nm] = coda.shift(); let x = await scena(g, a, nm, flag); if (x.gesto == null) { console.log('  (scena non partita: la rifaccio una volta)'); x = await scena(g, a, nm, flag); } r.push(x); } })); return r; };
const V = (await braccio('')).filter(r => r.ok), R = (await braccio('__CPM_NO_G2030')).filter(r => r.ok);
await b.close(); srv.close();
const media = R.reduce((x, r) => x + r.vmax, 0) / Math.max(1, R.length);
const okV = V.length >= 2 && V.every(r => r.vmax <= 2), okR = R.length >= 2 && media >= 3;
console.log(`velocita' massima col pallone in mano: verde ${V.map(r => `gi${r.gi} ${r.vmax}`).join(' · ')} | rosso ${R.map(r => `gi${r.gi} ${r.vmax}`).join(' · ')}`);
console.log(okV && okR ? 'PALLONE-IN-MANO-2030 VERDE' : `PALLONE-IN-MANO-2030 ROSSO (${okV ? '' : 'il portiere corre col pallone in mano, o meno di 2 scene giudicate; '}${okR ? '' : 'il braccio rosso non separa'})`);
process.exit(okV && okR ? 0 : 1);
