#!/usr/bin/env node
/* [giro 2407 PO-2634] GUARDIANO: LA PRESA A TERRA SUL TIRO DEBOLE.
   Misurato prima: «Tiro debole, para comodo» finiva sempre nella presa al petto in piedi (pallone a quota 1,3-1,6), uguale al tiro centrale. Passo fisso (1/60 s), corpi accesi;
   la frase la impone __CPM_SEME_TX. Verde (gi67, gi72): quando il pallone arriva nelle mani sta a quota <= 0,6 e a <= 0,35 u dalle mani; 0,6 s dopo e' al petto
   (quota >= 0,95) ancora fra le mani (<= 0,35 u); nessun salto (<= 0,9 u in un fotogramma). Rosso (__CPM_NO_G2407): preso a quota >= 1,0.
   Scena non arrivata in fondo o con un'altra frase = non giudicata = rosso (una ripetizione). ~2 min. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(), FM = 330;
async function scena(gi, az, esito, kind, rosso) {
  const prepara = p => p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day'; window.__CPM_REALWAIT = 1; window.__CPM_SEME_TX = 3; if (r) window.__CPM_NO_G2407 = 1;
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
        if (!this.b) S.traverse(o => { if (!this.b && o.isMesh && o.visible && o.geometry && o.geometry.type === 'SphereGeometry') { const q = o.geometry.parameters.radius; if (q > 0.1 && q < 0.35) this.b = o; } }); const B = this.b ? this.b.getWorldPosition(new window.THREE.Vector3()).toArray() : null; if (!B) return; this.fr.push([av._gName || '-', B, P('hand_l'), P('hand_r')]); } };
      window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_SIT(g, true); }, [gi, esito, kind]);
    const t0 = Date.now();
    while (Date.now() - t0 < 170000) { await sleep(300);
      const s = await page.evaluate(az => { const f = window.__CPM_PHASE(), M = window.__M; if (f === 'hl_result') { window.__R = 1; if (/Tiro debole/.test(document.body.innerText + (window.__CPM_TXT_ESITO || '') + ((window.__CPM_O2112 || []).slice(-1)[0] || {}).txt)) window.__TX = 1; } if (!window.__R && f === 'hl_choose' && M.ch >= 40) window.__CPM_RESOLVE(az); return { f, n: M.fr.length }; }, az);
      if (s.f !== 'hl_choose' && s.f !== 'hl_result') await page.mouse.click(200, 300).catch(() => {}); if (s.n > FM || (s.f === 'playing' && s.n > 30)) break; }
    const { fr, tx } = await page.evaluate(() => ({ fr: window.__M.fr, tx: !!window.__TX }));
    const D = (a, c) => Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2]), mm = f => [0, 1, 2].map(k => (f[2][k] + f[3][k]) / 2), C = fr.map((f, i) => f[0] === 'catch' && i > 5 ? D(f[1], mm(f)) : 99);
    const i0 = C.findIndex(d => d < 0.35); if (i0 < 0) return { n: fr.length, tx, dm: +Math.min(...C).toFixed(2) };
    const F = fr[i0], G = fr[Math.min(fr.length - 1, i0 + 36)]; let sc = 0; for (let i = Math.max(1, i0 - 40); i < Math.min(fr.length, i0 + 60); i++) sc = Math.max(sc, D(fr[i][1], fr[i - 1][1]));
    return { n: fr.length, tx, i0, dm: +C[i0].toFixed(2), q: +F[1][1].toFixed(2), qd: +G[1][1].toFixed(2), dd: +D(G[1], mm(G)).toFixed(2), sc: +sc.toFixed(2) };
  } catch (e) { return { n: 0, err: String(e).slice(0, 120) }; } finally { await page.close().catch(() => {}); }
}
const L = [[67, 0, 'fail', 'saved', 0], [72, 1, 'fail', 'saved', 0], [67, 0, 'fail', 'saved', 1]], R = [], buona = q => q.n >= 200 && q.tx;
await Promise.all([0, 1].map(async () => { while (L.length) { const c = L.shift(); let q = await scena(...c); if (!buona(q)) q = await scena(...c); /* una sola ripetizione, solo se la scena non e' arrivata in fondo o la frase non e' quella */ R.push([c, q]); } }));
await b.close(); srv.close(); let male = 0;
for (const [c, q] of R) { const ok = buona(q) && q.i0 != null && (c[4] ? q.q >= 1 : q.q <= 0.6 && q.qd >= 0.95 && q.dd <= 0.35 && q.sc <= 0.9); if (!ok) male++;
  console.log(`${ok ? '✓' : '✗'} ${c[4] ? 'ROSSO' : 'verde'} gi${c[0]}: ${buona(q) ? '' : 'NON GIUDICATA (' + q.n + ' fotogrammi, frase ' + !!q.tx + ') ' + (q.err || '')}preso a quota ${q.q} (${q.dm} u dalle mani), 0,6 s dopo a quota ${q.qd} (${q.dd} u), passo piu' lungo ${q.sc} u`); }
console.log(male ? `✗ terra-2407: ${male} misure sbagliate` : '✓ terra-2407'); process.exit(male ? 1 : 0);
