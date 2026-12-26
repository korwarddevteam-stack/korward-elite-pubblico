#!/usr/bin/env node
/* [giro 2768 · PO-2995 «migliora tutti i dettagli 3D»] GUARDIANO: LA BARBA SEGUE LA MANDIBOLA E NON SPORCA IL COLLO (banco teste-470.html, cottura vera, due bracci).
   Teste con la barba piena. Sul lato del collo subito dietro la mandibola (55-88 gradi, da 20 mm sotto a 10 mm sopra il mento) si conta la quota di texel scuri (luce sotto il 60 % della pelle):
   verde: mediana <= 6 %, peggiore <= 15 %; rosso (__CPM_NO_G2768): mediana >= 25 %. E la barba deve restare: davanti, sulla mandibola (30-50 gradi, 15-40 mm sopra il mento), la luce mediana
   sta sotto l'80 % della pelle in entrambi i bracci. «Non giudicato» (teste non cotte, meno di 8 casi, errori di pagina) = rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const B0 = tutti.filter(m => FIG[num(m)][10]), camp = [...new Set([...[807, 609, 299, 990].map(n => tutti.find(m => num(m) === n)).filter(Boolean), ...B0.filter((_, i) => i % 22 === 5)])];
const srv = await startServer(), b = await launchBrowser();
const gira = async rosso => { const ctx = await b.newContext({ viewport: { width: 400, height: 400 } }); await installCdnRoutes(ctx); const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2768 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out.push(await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n, manca: 1 };
    const N = S.S, A = S.atl, t = Object.assign(document.createElement('canvas'), { width: N, height: N }), g = t.getContext('2d'); g.drawImage(U.rit.tex.image, 0, 0, N, N);
    const d = g.getImageData(0, 0, N, N).data, pe = U.rit.pm488 || U.rit.pe, yp = pe[0] * .3 + pe[1] * .59 + pe[2] * .11, col = [], man = [];
    for (const i of A.lista) { const x = A.pos[i * 3] - S.CX, y = A.pos[i * 3 + 1] - S.MENTO, z = A.pos[i * 3 + 2] - S.CZ; if (A.or[i] > .05 || y < -.02 || y > .04) continue; const az = Math.atan2(Math.abs(x), z) * 57.3, Y = d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11;
      if (az > 55 && az < 88 && y < .01) col.push(Y / yp); else if (az > 30 && az < 50 && y > .015) man.push(Y / yp); }
    if (col.length < 40 || man.length < 40) return { n, pochi: 1 }; man.sort((a, b) => a - b); return { n, s: 100 * col.filter(v => v < .6).length / col.length, barba: man[man.length >> 1] }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]));
  await ctx.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
const gi = X => X.out.filter(o => o.s !== undefined), med = a => a.slice().sort((x, y) => x - y)[a.length >> 1], sv = gi(V).map(o => o.s), sr = gi(R).map(o => o.s), f = x => x === undefined ? '-' : x.toFixed(1);
const B = X => med(gi(X).filter(o => o.barba !== undefined).map(o => o.barba)); for (const o of gi(V)) { const r = R.out.find(x => x.n === o.n); console.log(`  figurina ${o.n}: verde ${f(o.s)} % · rosso ${f(r && r.s)} % · barba ${o.barba.toFixed(2)}/${r && r.barba.toFixed(2)}`); }
const ng = []; for (const [k, X] of [['verde', V], ['rosso', R]]) { if (X.err.length) ng.push(`${k}: errore di pagina ${X.err[0]}`); if (X.out.some(o => o.manca)) ng.push(`${k}: teste non cotte`); if (gi(X).length < 8) ng.push(`${k}: ${gi(X).length} teste misurate, meno di 8`); }
const okV = med(sv) <= 6 && Math.max(...sv) <= 15 && B(V) < .8, okR = med(sr) >= 25 && B(R) < .8;
console.log(ng.length ? 'NON GIUDICATO: ' + ng.join(' · ') : (okV && okR ? 'VERDE' : 'ROSSO') + ` · collo sporco di barba: braccio verde mediana ${f(med(sv))} % (<= 6), peggiore ${f(Math.max(...sv))} % (<= 15) · braccio rosso mediana ${f(med(sr))} % (>= 25) · barba sulla mandibola ${B(V).toFixed(2)}/${B(R).toFixed(2)} (< 0.80) · ${sv.length} teste`);
process.exit(!ng.length && okV && okR ? 0 : 1);
