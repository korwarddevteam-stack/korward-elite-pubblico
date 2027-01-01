#!/usr/bin/env node
/* [giro 2029 PO-2256 · Antonio 24/12 «Spingi», terza passata sulle parate]
   GUARDIANO «il portiere non pattina: il piede d'appoggio resta sul prato». Corpi accesi, scena vera, passo fisso di 1/60 s, tiri parati.
   Misura sul corpo disegnato, nei fotogrammi in cui il portiere si sposta (1-9 u/s) senza gesto, in guardia o verso la presa in piedi: strada
   del piede piu' lento diviso strada del bacino (0 = piede piantato, 1 = scivola quanto il corpo). Misurato: 0,29 contro 0,65.
   Verde: <= 0,45 sull'insieme delle scene. Rosso (__CPM_NO_G2029): >= 0,55. Meno di 150 fotogrammi in moto in un braccio = rosso.
   CPM_CASI="gi:azione:nome,...". */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const CASI = (process.env.CPM_CASI || '17:0:Par,17:1:Par,16:0:Par,16:1:Par,165:0:Par'/* [giro 3304] in gi97 e gi43 ora il portiere e' gia' al suo posto e non si muove (8 e 0 fotogrammi) */).split(',').map(s => { const [g, a, nome] = s.split(':'); return [+g, +(a || 0), nome || 'Par' + g]; });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();

async function scena(gi, az, nome, flag) {
  const prepara = p => p.addInitScript(f => {
    window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day';  if (f) window[f] = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv);
      const R = T.WebGLRenderer; const W = function (o) { const r = new R(o), orig = r.render.bind(r);
        r.render = (S, C) => { const M = window.__M2029; if (M && !r.getRenderTarget() && S.isScene) { try { M.tick(S); } catch (e) { M.err = String(e); } } return M ? undefined : orig(S, C); }; return r; };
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
      window.__M2029 = { n: 0, mosso: 0, fr: [], tick(S) {
        const M = this, B = window.__CPM_BALL && window.__CPM_BALL(); if (!B) return;
        M.b0 = M.b0 || { ...B }; if (!M.mosso && Math.hypot(B.x - M.b0.x, B.y - M.b0.y) > 1) M.mosso = 1; if (!M.mosso) return;
        window.__CPM_DT60 = 1; M.n++;
        const av = window.__CPM_AV1029().filter(a => a && a._isGk && a.proc).sort((x, y) => y.root.position.x - x.root.position.x)[0]; if (!av) return;
        S.updateMatrixWorld(true); let os = null; (av.visualRoot || av.root).traverseVisible(o => { if (!os && o.isSkinnedMesh) os = o.skeleton.bones; }); if (!os) return;
        const P = re => { const q = os.find(x => re.test(x.name)); if (!q) return null; const e = q.matrixWorld.elements; return [e[12], e[13], e[14]]; };
        const g = av._gAct && av._gName && av._gName !== 'gkReady' ? av._gAct.getClip().name : ''; if (g) M.gesto = M.gesto || g;
        M.fr.push({ g, t: g ? av._gAct.time : 0, pv: P(/^pelvis$|Hips$/), hd: P(/^head$|Head$/), fl: P(/^foot_l$|LeftFoot$/), fr: P(/^foot_r$|RightFoot$/) });
      } };
    });
    const t0 = Date.now(); let fine = 0;
    while (Date.now() - t0 < 60000) { await sleep(500); const s = await page.evaluate(k => { const f = window.__CPM_PHASE(); if (f === 'hl_result') window.__R = 1; if (f !== 'hl_result' && !window.__R) window.__CPM_RESOLVE(k); return { f, n: window.__M2029.n }; }, az); if (s.f === 'hl_result') fine = 1; if (fine && (s.f !== 'hl_result' || s.n > 330)) break; }
    const m = await page.evaluate(() => { const M = window.__M2029; return { gesto: M.gesto || null, fr: M.fr, err: M.err }; });
    const F = m.fr; delete m.fr; m.fotogrammi = F.length;
    m.moto = 0; m.piede = 0; m.corpo = 0;
    for (let i = 0; i + 3 < F.length; i++) { const A = F[i], B = F[i + 3]; if (B.g && !(/catch-2/.test(B.g) && B.t < 0.05)) continue; const D = q => Math.hypot(B[q][0] - A[q][0], B[q][2] - A[q][2]) * 20, v = D('pv'); if (v < 1 || v > 9) continue;
      m.moto++; m.corpo += v / 60; m.piede += Math.min(D('fl'), D('fr')) / 60; }
    m.piede = +m.piede.toFixed(2); m.corpo = +m.corpo.toFixed(2);
    out = { gi, az, nome, ...m };
  } catch (e) { out.err = String(e).slice(0, 160); }
  await page.close().catch(() => {});
  console.log(`  ${flag ? 'rosso' : 'verde'} gi${gi} az${az}: ${JSON.stringify(out)}`);
  return out;
}
const braccio = async flag => { const r = [], coda = CASI.slice(); await Promise.all([0, 1].map(async () => { while (coda.length) { const [g, a, nm] = coda.shift(); let x = await scena(g, a, nm, flag); if (x.gesto == null) { console.log('  (scena non partita: la rifaccio una volta)'); x = await scena(g, a, nm, flag); } r.push(x); } })); return r; };
/* [giro 3430] quanto cammina il portiere cambia da una corsa all'altra (142 fotogrammi su 150 chiesti, 0,25 di scivolamento): se i passi non bastano le stesse scene si rigiocano UNA volta e si sommano; soglie invariate */
const passi = L => L.reduce((x, r) => x + (r.moto || 0), 0);
const tutto = async flag => { const r = await braccio(flag); for (let k = 0; k < 2 && passi(r) < 150; k++) { console.log(`  (solo ${passi(r)} fotogrammi in moto: rigioco le scene, volta ${k + 1} di 2)`); r.push(...await braccio(flag)); } return r;/* [giro 4074] su GitHub il rosso ne contava 143 dopo due passate (rapporto 1,03, netto): fino a due ripetizioni, soglie invariate */ };
const V = await tutto(''), R = await tutto('__CPM_NO_G2029');
await b.close(); srv.close();
const tot = L => { const n = L.reduce((x, r) => x + (r.moto || 0), 0), c = L.reduce((x, r) => x + (r.corpo || 0), 0), p = L.reduce((x, r) => x + (r.piede || 0), 0); return { n, q: c > 0 ? +(p / c).toFixed(2) : null }; };
const v = tot(V), r = tot(R), okV = v.n >= 150 && v.q <= 0.45, okR = r.n >= 150 && r.q >= 0.55;
console.log(`strada del piede d'appoggio / strada del corpo: verde ${v.q} (${v.n} fotogrammi) · rosso ${r.q} (${r.n})`);
console.log(okV && okR ? 'PIEDI-PORTIERE-2029 VERDE' : `PIEDI-PORTIERE-2029 ROSSO (${okV ? '' : 'il portiere pattina, o troppo pochi fotogrammi in moto; '}${okR ? '' : 'il braccio rosso non separa'})`);
process.exit(okV && okR ? 0 : 1);
