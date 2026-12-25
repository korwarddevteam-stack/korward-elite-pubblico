#!/usr/bin/env node
/* [giro 2326 PO-2553] GUARDIANO: DOPO LA PARATA IL PORTIERE REAGISCE, SENZA SCATTI.
   Misurato prima: 9 parate su 9 finivano con la posa di guardia, come se nulla fosse. Scene a passo fisso (1/60 s di scena), corpi accesi.
   Verde (gi55 e gi90, parata): dopo il gesto parte una reazione (grinta577 · ordina577 · calma577), dura 1,5-2,6 s, il bacino resta fermo
   (< 0,35 u) e nessuna mano si sposta di piu' di 0,30 u in un fotogramma. gi0 riuscito (gol): nessuna reazione di quelle.
   Rosso (__CPM_NO_G2326): nessuna reazione su gi55. Scena che non arriva in fondo = non giudicata = rosso. Durata ~2 min. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(), FM = 460;
async function scena(gi, esito, kind, rosso) {
  const prepara = p => p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day'; window.__CPM_REALWAIT = 1; if (r) window.__CPM_NO_G2326 = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const R = T.WebGLRenderer;
      const W = function (o) { const r = new R(o), orig = r.render.bind(r); r.render = (S, C) => { const M = window.__M; if (M && !r.getRenderTarget() && S.isScene) { try { M.tick(S); } catch (e) { M.err = String(e); } return; } return orig(S, C); }; return r; };
      W.prototype = R.prototype; Object.assign(W, R); T.WebGLRenderer = W; }, 2); }, rosso);
  const { page } = await apriPartita780(b, srv.address().port, { name: 'Id' }, { pagina: { viewport: { width: 384, height: 480 }, deviceScaleFactor: 1 }, prepara });
  try {
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
    await page.evaluate(([g, o, k]) => { window.__CPM_FORCE_OUTCOME = o; window.__CPM_FORCE_KIND = k || undefined;
      window.__M = { ch: 0, fr: [], tick(S) { const ph = window.__CPM_PHASE(); if (!/^hl_/.test(ph)) return; window.__CPM_DT60 = 1; if (ph === 'hl_choose') this.ch++; if (ph !== 'hl_result') return;
        S.updateMatrixWorld(true); const av = window.__CPM_AV1029().filter(a => a && a._isGk && a.proc).sort((x, y) => y.root.position.x - x.root.position.x)[0]; if (!av) return;
        let os = null; (av.visualRoot || av.root).traverseVisible(q => { if (!os && q.isSkinnedMesh) os = q.skeleton.bones; }); if (!os) return;
        const P = n => { const q = os.find(z => z.name === n); return q ? q.getWorldPosition(new window.THREE.Vector3()).toArray() : [0, 0, 0]; };
        this.fr.push([av._gName || '-', P('pelvis'), P('hand_l'), P('hand_r')]); } };
      window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_SIT(g, true); }, [gi, esito, kind]);
    const t0 = Date.now();
    while (Date.now() - t0 < 170000) { await sleep(300);
      const s = await page.evaluate(() => { const f = window.__CPM_PHASE(), M = window.__M; if (f === 'hl_result') window.__R = 1; if (!window.__R && f === 'hl_choose' && M.ch >= 40) window.__CPM_RESOLVE(0); return { f, n: M.fr.length }; });
      if (s.f !== 'hl_choose' && s.f !== 'hl_result') await page.mouse.click(200, 300).catch(() => {}); if (s.n > FM || (s.f === 'playing' && s.n > 30)) break; }
    const fr = await page.evaluate(() => window.__M.fr);
    const D = (a, c) => Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2]), I = fr.map((f, i) => /^(grinta|ordina|calma)577$/.test(f[0]) ? i : -1).filter(i => i >= 0);
    let sc = 0; if (I.length) for (let i = I[0]; i <= Math.min(fr.length - 1, I[I.length - 1] + 25); i++) sc = Math.max(sc, D(fr[i][2], fr[i - 1][2]), D(fr[i][3], fr[i - 1][3]));
    return { n: fr.length, g: I.length ? fr[I[0]][0] : null, s: +(I.length / 60).toFixed(2), passi: I.length ? +Math.hypot(fr[I[I.length - 1]][1][0] - fr[I[0]][1][0], fr[I[I.length - 1]][1][2] - fr[I[0]][1][2]).toFixed(2) : 0, sc: +sc.toFixed(2) };
  } catch (e) { return { n: 0, err: String(e).slice(0, 120) }; } finally { await page.close().catch(() => {}); }
}
const L = [[55, 'fail', 'saved', 0], [90, 'fail', 'saved', 0], [0, 'success', '', 0], [55, 'fail', 'saved', 1]], R = [];
await Promise.all([0, 1].map(async () => { while (L.length) { const c = L.shift(); let q = await scena(...c); if (q.n < 200) q = await scena(...c); /* una sola ripetizione, solo se la scena non e' arrivata in fondo */ R.push([c, q]); } }));
await b.close(); srv.close(); let male = 0;
for (const [c, q] of R) { const vuole = !c[3] && c[1] === 'fail', ok = q.n >= 200 && (vuole ? !!q.g && q.s >= 1.5 && q.s <= 2.6 && q.passi < 0.35 && q.sc < 0.30 : !q.g); if (!ok) male++;
  console.log(`${ok ? '✓' : '✗'} ${c[3] ? 'ROSSO' : 'verde'} gi${c[0]} ${c[2] || 'gol'}: ${q.n < 200 ? 'NON GIUDICATA (' + q.n + ' fotogrammi) ' + (q.err || '') : q.g ? `${q.g} per ${q.s} s, bacino ${q.passi} u, mano piu' svelta ${q.sc} u a fotogramma` : 'nessuna reazione'}`); }
console.log(male ? `✗ reazione-portiere-2326: ${male} misure sbagliate` : '✓ reazione-portiere-2326'); process.exit(male ? 1 : 0);
