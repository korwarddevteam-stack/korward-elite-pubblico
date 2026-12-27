#!/usr/bin/env node
/* [giro 2824 · PO-3051 «migliora tutti i dettagli 3D»] GUARDIANO: SOTTO L'ORECCHIO LA BARBA NON TORNA SCURA DI COLPO (banco teste-470.html, cottura vera, due bracci).
   Teste con la barba piena. Di lato (64-82 gradi) si confronta la luce mediana della barba appena sotto la bocca (da 0 a 12 mm) con quella appena sopra (da 12 a 25 mm): stacco in percento.
   Verde: mediana <= 6 e nessuna testa oltre 9. Rosso (__CPM_NO_G2824): mediana >= 13. Soglie fissate dopo la misura (verde 4,1 e 6,2 · rosso 19,9);
   chi di lato ha la barba rada (oltre il 78 % della luce della pelle) non si conta: li' il ritocco si ferma apposta. «Non giudicato» (teste non cotte, meno di 8 casi, errori di pagina) = rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const B0 = tutti.filter(m => FIG[num(m)][10]), camp = [...new Set([...[807, 609, 299, 990].map(n => tutti.find(m => num(m) === n)).filter(Boolean), ...B0.filter((_, i) => i % 22 === 5)])];
const srv = await startServer(), b = await launchBrowser();
const gira = async rosso => { const ctx = await b.newContext({ viewport: { width: 400, height: 400 } }); await installCdnRoutes(ctx); const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2824 = window.__CPM_NO_G2963 = 1;/* il 2963 ridipinge la stessa zona: spento anche lui, o il difetto del 2824 resta coperto */ }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out.push(await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n, manca: 1 };
    const N = S.S, A = S.atl, t = Object.assign(document.createElement('canvas'), { width: N, height: N }), g = t.getContext('2d'); g.drawImage(U.rit.tex.image, 0, 0, N, N);
    const d = g.getImageData(0, 0, N, N).data, pe = U.rit.pm488 || U.rit.pe, yp = pe[0] * .3 + pe[1] * .59 + pe[2] * .11, sotto = [], sopra = [];
    for (const i of A.lista) { const x = A.pos[i * 3] - S.CX, y = A.pos[i * 3 + 1] - S.MY, z = A.pos[i * 3 + 2] - S.CZ; if (A.or[i] > .05 || y < -.012 || y > .025) continue; const az = Math.atan2(Math.abs(x), z) * 57.3;
      if (az < 64 || az > 82) continue; const Y = (d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11) / yp; if (y < 0) sotto.push(Y); else if (y > .012) sopra.push(Y); }
    const me = a => a.sort((p, q) => p - q)[a.length >> 1]; if (sotto.length < 40 || sopra.length < 40) return { n, pochi: 1 }; const a1 = me(sotto), a2 = me(sopra); if (a2 > .78) return { n, pochi: 1 }; return { n, s: 100 * (1 - a1 / a2), barba: a2 }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]));
  await ctx.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
const gi = X => X.out.filter(o => o.s !== undefined), med = a => a.slice().sort((x, y) => x - y)[a.length >> 1], sv = gi(V).map(o => o.s), sr = gi(R).map(o => o.s), f = x => x === undefined ? '-' : x.toFixed(1);
const B = X => med(gi(X).filter(o => o.barba !== undefined).map(o => o.barba)); for (const o of gi(V)) { const r = R.out.find(x => x.n === o.n); console.log(`  figurina ${o.n}: verde ${f(o.s)} % · rosso ${f(r && r.s)} % · barba ${o.barba.toFixed(2)}/${r && r.barba ? r.barba.toFixed(2) : "rada"}`); }
const ng = []; for (const [k, X] of [['verde', V], ['rosso', R]]) { if (X.err.length) ng.push(`${k}: errore di pagina ${X.err[0]}`); if (X.out.some(o => o.manca)) ng.push(`${k}: teste non cotte`); if (gi(X).length < 8) ng.push(`${k}: ${gi(X).length} teste misurate, meno di 8`); }
const okV = med(sv) <= 6 && Math.max(...sv) <= 9, okR = med(sr) >= 13;
console.log(ng.length ? 'NON GIUDICATO: ' + ng.join(' · ') : (okV && okR ? 'VERDE' : 'ROSSO') + ` · barba piu' scura sotto l'orecchio: braccio verde mediana ${f(med(sv))} % (<= 6), peggiore ${f(Math.max(...sv))} % (<= 9) · braccio rosso mediana ${f(med(sr))} % (>= 13) · ${sv.length} teste`);
process.exit(!ng.length && okV && okR ? 0 : 1);
