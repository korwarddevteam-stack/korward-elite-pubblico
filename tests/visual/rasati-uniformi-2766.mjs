#!/usr/bin/env node
/* [giro 2766 · PO-2993 «migliora tutti i dettagli 3D»] GUARDIANO: LA CIMA DEI RASATI E' UNIFORME, SENZA STRISCE COLOR PELLE (banco teste-470.html, cottura vera, due bracci).
   Teste rasate con la cima coperta. Sulla cima e sulla nuca, dove il ritratto non arriva, si misura quanto cambia la luce della ricrescita: scarto fra il 90° e il 10° percentile, in percento
   della luce mediana. Verde: mediana <= 5 e nessuna testa oltre 7. Rosso (__CPM_NO_G2766): mediana >= 10. «Non giudicato» (teste non cotte, meno di 8 casi, errori di pagina) = rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const R0 = tutti.filter(m => FIG[num(m)][8] === 'R'), camp = [...new Set([...[86, 999, 807, 628].map(n => tutti.find(m => num(m) === n)).filter(Boolean), ...R0.filter((_, i) => i % 6 === 2)])];
const srv = await startServer(), b = await launchBrowser();
const gira = async rosso => { const ctx = await b.newContext({ viewport: { width: 400, height: 400 } }); await installCdnRoutes(ctx); const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2766 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out.push(await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n, manca: 1 };
    const N = S.S, A = S.atl, C = U.rit.cotta.cov8, t = Object.assign(document.createElement('canvas'), { width: N, height: N }), g = t.getContext('2d'); g.drawImage(U.rit.tex.image, 0, 0, N, N); const d = g.getImageData(0, 0, N, N).data, v = []; let area = 0;
    for (const i of A.lista) { const x = A.pos[i * 3] - S.CX, y = A.pos[i * 3 + 1] - S.CY, z = A.pos[i * 3 + 2] - S.CZ, q = Math.hypot(x, y, z) || 1; if (A.or[i] > .05 || z / q > .15 || y / q < .45) continue; area++; if (C[i] < 90) continue; v.push(d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11); }
    if (v.length < area * .6 || v.length < 500) return { n, calvo: 1 }; v.sort((a, b) => a - b); const q = k => v[Math.floor(v.length * k)]; return { n, s: 100 * (q(.9) - q(.1)) / Math.max(1, q(.5)) }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]));
  await ctx.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
const gi = X => X.out.filter(o => o.s !== undefined), med = a => a.slice().sort((x, y) => x - y)[a.length >> 1], sv = gi(V).map(o => o.s), sr = gi(R).map(o => o.s), f = x => x === undefined ? '-' : x.toFixed(1);
for (const o of gi(V)) { const r = R.out.find(x => x.n === o.n); console.log(`  figurina ${o.n}: verde ${f(o.s)} % · rosso ${f(r && r.s)} %`); }
const ng = []; for (const [k, X] of [['verde', V], ['rosso', R]]) { if (X.err.length) ng.push(`${k}: errore di pagina ${X.err[0]}`); if (X.out.some(o => o.manca)) ng.push(`${k}: teste non cotte`); if (gi(X).length < 8) ng.push(`${k}: ${gi(X).length} teste misurate, meno di 8`); }
const okV = med(sv) <= 5 && Math.max(...sv) <= 7, okR = med(sr) >= 10;
console.log(ng.length ? 'NON GIUDICATO: ' + ng.join(' · ') : (okV && okR ? 'VERDE' : 'ROSSO') + ` · luce che cambia sulla cima: braccio verde mediana ${f(med(sv))} % (<= 5), peggiore ${f(Math.max(...sv))} % (<= 7) · braccio rosso mediana ${f(med(sr))} % (>= 10) · ${sv.length} teste`);
process.exit(!ng.length && okV && okR ? 0 : 1);
