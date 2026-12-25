#!/usr/bin/env node
/* [giro 2404 PO-2631] GUARDIANO: LA RESPINTA COI PUGNI SUL CROSS.
   Misurato prima: 3 cross parati su 3 finivano con la stessa presa alta, anche quando la frase diceva «Pugni del portiere». Scene a passo fisso (1/60 s), corpi accesi.
   Verde (gi46 e gi16, cross parato, frase dei pugni): al colpo le mani stanno vicine fra loro (<= 0,45 u) e al pallone (<= 0,6 u), a quota >= 2,0;
   1,2 s dopo il pallone e' ad almeno 7 u dalle mani ed e' salito di almeno 0,3 u. Nessun salto del pallone (<= 0,9 u in un fotogramma).
   Rosso (__CPM_NO_G2404): il pallone resta in mano (1,2 s dopo a meno di 1,5 u). Scena non arrivata in fondo o senza frase = non giudicata = rosso. ~3 min. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(), FM = 330;
async function scena(gi, esito, kind, rosso) {
  const prepara = p => p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day'; window.__CPM_REALWAIT = 1; if (r) window.__CPM_NO_G2404 = 1;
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
      const s = await page.evaluate(() => { const f = window.__CPM_PHASE(), M = window.__M; if (f === 'hl_result') { window.__R = 1; if (/[Pp]ugni/.test(document.body.innerText)) window.__TX = 1; } if (!window.__R && f === 'hl_choose' && M.ch >= 40) window.__CPM_RESOLVE(0); return { f, n: M.fr.length }; });
      if (s.f !== 'hl_choose' && s.f !== 'hl_result') await page.mouse.click(200, 300).catch(() => {}); if (s.n > FM || (s.f === 'playing' && s.n > 30)) break; }
    const { fr, tx } = await page.evaluate(() => ({ fr: window.__M.fr, tx: !!window.__TX }));
    const D = (a, c) => Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2]), mm = f => [0, 1, 2].map(k => (f[2][k] + f[3][k]) / 2), C = fr.map((f, i) => f[0] === 'catch' && i > 5 ? D(f[1], mm(f)) : 99);
    let i0 = C.findIndex(d => d < 0.7); if (i0 < 0) return { n: fr.length, tx, dm: +Math.min(...C).toFixed(2) };
    while (i0 + 1 < C.length && C[i0 + 1] < C[i0]) i0++; /* il punto piu' vicino = il colpo */
    const F = fr[i0], G = fr[Math.min(fr.length - 1, i0 + 72)]; let su = 0, sc = 0;
    for (let i = i0; i < Math.min(fr.length, i0 + 72); i++) su = Math.max(su, fr[i][1][1] - F[1][1]); for (let i = Math.max(1, i0 - 60); i < Math.min(fr.length, i0 + 72); i++) sc = Math.max(sc, D(fr[i][1], fr[i - 1][1]));
    return { n: fr.length, tx, i0, dm: +C[i0].toFixed(2), mani: +D(F[2], F[3]).toFixed(2), q: +F[1][1].toFixed(2), via: +D(G[1], mm(G)).toFixed(2), su: +su.toFixed(2), sc: +sc.toFixed(2) };
  } catch (e) { return { n: 0, err: String(e).slice(0, 120) }; } finally { await page.close().catch(() => {}); }
}
const L = [[46, 'fail', 'saved', 0], [16, 'fail', 'saved', 0], [46, 'fail', 'saved', 1]], R = [], buona = q => q.n >= 200 && q.tx;
await Promise.all([0, 1].map(async () => { while (L.length) { const c = L.shift(); let q = await scena(...c); if (!buona(q)) q = await scena(...c); /* una sola ripetizione, solo se la scena non e' arrivata in fondo o la frase non e' quella */ R.push([c, q]); } }));
await b.close(); srv.close(); let male = 0;
for (const [c, q] of R) { const ok = buona(q) && q.i0 != null && (c[3] ? q.via < 1.5 : q.dm <= 0.6 && q.mani <= 0.45 && q.q >= 2 && q.via >= 7 && q.su >= 0.3 && q.sc <= 0.9); if (!ok) male++;
  console.log(`${ok ? '✓' : '✗'} ${c[3] ? 'ROSSO' : 'verde'} gi${c[0]}: ${buona(q) ? '' : 'NON GIUDICATA (' + q.n + ' fotogrammi, frase ' + !!q.tx + ') ' + (q.err || '')}mani-pallone ${q.dm} u, mani fra loro ${q.mani} u, quota ${q.q}, dopo 1,2 s a ${q.via} u, sale ${q.su} u, passo piu' lungo ${q.sc} u`); }
console.log(male ? `✗ pugni-2404: ${male} misure sbagliate` : '✓ pugni-2404'); process.exit(male ? 1 : 0);
