#!/usr/bin/env node
/* [giro 2159 · PO-2386 «migliora tutti i dettagli 3D»] GUARDIANO: SULLA GUANCIA NIENTE STRISCE GRIGIE (banco teste-470.html, cottura vera, due bracci).
   Su 40 teste a passo fisso, dalla guancia alla tempia, al bordo del ritratto (22-50 gradi dal davanti; niente capelli, niente barba sotto la bocca, niente punti scuri):
   quota di pelle GRIGIA = rosso a pari luce sotto 0,85 volte quello della pelle di lato (62-75 gradi, dove il ritratto non arriva). Era il riflesso dello sfondo di studio.
   Soglie scritte dopo la prima misura, in fondo. «Non giudicato» (teste non cotte, pochi casi, errori di pagina) = rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const camp = tutti.filter((_, i) => i % Math.floor(tutti.length / 40) === 7).slice(0, 40);
const srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 500, height: 500 } }); await installCdnRoutes(ctx);
const gira = async rosso => { const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2159 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out.push(await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n };
    const N = S.S, A = S.atl, C = U.rit.cotta.cov8, pe = U.rit.pe, t = Object.assign(document.createElement('canvas'), { width: N, height: N }), g = t.getContext('2d'); g.drawImage(U.rit.tex.image, 0, 0, N, N); const d = g.getImageData(0, 0, N, N).data;
    /* rosso della pelle a pari luce, dove il ritratto non arriva (62-75 gradi) = riferimento; poi la quota di pelle grigia al bordo del ritratto (22-50 gradi, dalla guancia alla tempia) */
    const rif = [], zona = []; for (const i of A.lista) { const x = A.pos[i * 3] - S.CX, y = A.pos[i * 3 + 1], z = A.pos[i * 3 + 2] - S.CZ; if (A.or[i] > .05 || C[i] > 12 || y < S.MY + .03 || y > S.EY + .04) continue; const az = Math.atan2(Math.abs(x), z) * 180 / Math.PI, a = d[i * 4], L = a * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11, R = a / Math.max(1, L) - 1;
      if (az > 62 && az < 75) rif.push([R, L]); else if (az > 22 && az < 50) zona.push([R, L]); }
    const med = k => rif.map(v => v[k]).sort((p, q) => p - q)[rif.length >> 1], r0 = med(0), l0 = med(1), pelle2 = zona.filter(v => v[1] > l0 * .5); 
    return { n, tot: pelle2.length, grigio: 100 * pelle2.filter(v => v[0] < r0 * .85).length / Math.max(1, pelle2.length) }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]));
  await p.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
const uni = o => { const f = o.filter(x => x.tot > 400).map(x => x.grigio).sort((x, y) => x - y); return { n: f.length, media: f.reduce((a, b) => a + b, 0) / f.length, max: f[f.length - 1], alti: f.filter(x => x > 2.2).length }; }, v = uni(V.out), r = uni(R.out);
if (process.env.CPM_V) V.out.forEach((o, i) => console.log(o.n, (+o.grigio).toFixed(2), (+R.out[i].grigio).toFixed(2)));
const dire = u => `pelle grigia al bordo del viso ${u.media.toFixed(2)} % in media · peggiore ${u.max.toFixed(1)} % · teste oltre 2,2 %: ${u.alti} su ${u.n}`;
if (V.err.length || R.err.length || v.n < 36 || r.n < 36) { console.log('NON GIUDICATO = rosso ' + (V.err[0] || R.err[0] || '') + ' ' + v.n + '/' + r.n); process.exit(1); }
console.log(`[guance-2159] ROSSO (__CPM_NO_G2159): ${dire(r)}`); console.log(`[guance-2159] VERDE: ${dire(v)}`);
const okV = v.alti <= 2 && v.max <= 4, okR = r.alti >= 12 && r.max >= 10; /* misurato: verde 1 testa, peggiore 3,1 % (84); rosso 21 teste, peggiore 17,1 % */ console.log(okV ? 'VERDE' : 'ROSSO', '·', okR ? 'rosso come atteso' : 'il rosso NON separa'); process.exit(okV && okR ? 0 : 1);
