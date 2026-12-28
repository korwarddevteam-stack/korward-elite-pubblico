// [giro 2324] Il braccio con cui l'arbitro indica la punizione sale e scende, non crolla. Misura: su due falli dell'eroe (gi31, gi137) lo scatto
// piu' grande dell'omero destro fra due fotogrammi DISEGNATI, in gradi di direzione nel mondo, a 60 fotogrammi per secondo di scena.
// Verde: massimo <= 35 su tutti e due. Rosso (__CPM_NO_G2324): >= 60 su almeno uno. Il gesto deve essersi visto (braccio verso -x), altrimenti «non giudicato» = rosso.
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const CASI = [31, 137].map(g => ({ g, o: 'fail', n: 'Id' })), ROSSI = ['__CPM_NO_G2324', '__CPM_NO_G3268', '__CPM_NO_G3303']/* [giro 3302] il giro 3268 tiene ogni braccio sotto 12 rad/s e da solo nasconde il crollo */;
const srv = await startServer(), b = await launchBrowser();

async function scena(c, rosso) {
  const prepara = p => p.addInitScript(f => {
    window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day'; for (const x of f) window[x] = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const R = T.WebGLRenderer;
      const W = function (o) { const r = new R(o), orig = r.render.bind(r);
        r.render = (S, C) => { const M = window.__M2324; if (M && !r.getRenderTarget() && S.isScene) { try { M.tick(S, C); } catch (e) { M.err = String(e); } } return M && S.isScene ? undefined : orig(S, C); }; return r; };
      W.prototype = R.prototype; Object.assign(W, R); T.WebGLRenderer = W; }, 2);
  }, rosso ? ROSSI : []);
  const { page } = await apriPartita780(b, srv.address().port, { name: c.n }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }, prepara });
  try {
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
    await page.evaluate(c => {
      window.__CPM_FORCE_OUTCOME = c.o; window.__CPM_FORCE_KIND = c.k || undefined;
      window.__M2324 = { r: 0, ch: 0, fr: [], names: null, tick(S, C) {
        const M = this, ph = window.__CPM_PHASE(); if (!/^hl_/.test(ph)) return; window.__CPM_DT60 = 1; if (ph === 'hl_result') M.r++; if (ph === 'hl_choose') M.ch++;
        if (ph !== 'hl_result') return;
        const r = window.__CPM_AV1029().find(a => a && a._isRef && a.root && a.root.visible); if (!r) { M.p = null; return; } S.updateMatrixWorld(true);
        let os = null; (r.visualRoot || r.root).traverseVisible(o => { if (!os && o.isSkinnedMesh) os = o.skeleton.bones; }); if (!os) return;
        const T = window.THREE, a = os.find(o => o.name === 'upperarm_r').getWorldPosition(new T.Vector3()), d = os.find(o => o.name === 'lowerarm_r').getWorldPosition(new T.Vector3()).sub(a).normalize();
        if (M.p && M.p.a.distanceTo(a) < 1) { const g = M.p.d.angleTo(d) * 57.2958; M.n = (M.n | 0) + 1; if (g > (M.max || 0)) { M.max = g; M.qui = M.r; } } if (d.x < -0.85) M.teso = (M.teso | 0) + 1; M.p = { a, d };
      } };
      window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_SIT(c.g, true);
    }, c);
    const t0 = Date.now();
    while (Date.now() - t0 < 170000) { await sleep(350);
      const s = await page.evaluate(() => { const f = window.__CPM_PHASE(), M = window.__M2324; if (f === 'hl_result') window.__R2324 = 1; if (!window.__R2324 && f === 'hl_choose' && M.ch >= 60) window.__CPM_RESOLVE(0); return { f, r: M.r }; });
      if (s.f !== 'hl_choose' && s.f !== 'hl_result') await page.mouse.click(200, 470).catch(() => {}); if (s.r > 600 || (s.f === 'playing' && s.r > 30)) break; }
    const m = await page.evaluate(() => ({ max: __M2324.max || 0, qui: __M2324.qui, teso: __M2324.teso | 0, n: __M2324.n | 0, err: __M2324.err }));
    if (!m.err && (m.n < 200 || m.teso < 30)) m.err = `braccio teso visto in ${m.teso} fotogrammi su ${m.n}`; return m;
  } catch (e) { return { err: String(e).slice(0, 160) }; } finally { await page.close().catch(() => {}); }
}

const motivi = []; let mr = 0;
for (const rosso of [false, true]) { const nome = rosso ? 'rosso' : 'verde', q = CASI.slice();
  await Promise.all([0, 1].map(async () => { while (q.length) { const c = q.shift(); let x = await scena(c, rosso); if (x.err) x = await scena(c, rosso);/* una ripetizione */
    console.log(`  ${nome} gi${c.g}: ${x.err ? 'NON GIUDICATA ' + x.err : `scatto massimo ${x.max.toFixed(1)} gradi (fotogramma ${x.qui}) · braccio teso ${x.teso} fotogrammi`}`);
    if (x.err) motivi.push(`${nome} gi${c.g} non giudicato`); else if (rosso) mr = Math.max(mr, x.max); else if (x.max > 35) motivi.push(`${nome} gi${c.g}: ${x.max.toFixed(1)} gradi (soglia <= 35)`); } })); }
if (mr < 60) motivi.push(`rosso: ${mr.toFixed(1)} gradi al massimo (soglia >= 60)`);
await b.close(); srv.close();
console.log(motivi.length ? '❌ arbitro-braccio-2324: ' + motivi.join(' | ') : '✅ arbitro-braccio-2324');
process.exit(motivi.length ? 1 : 0);
