#!/usr/bin/env node
/* [giro 2823 · PO-3050 «migliora tutti i dettagli 3D»] GUARDIANO: NEI RASATI LA CIMA DELLA BASETTA NON E' UNA TOPPA SCURA (banco teste-470.html, cottura vera, due bracci).
   Dieci teste rasate con la barba, le piu' colpite in un censimento di tutte e 27. Accanto all'orecchio, dentro la chioma rasata (72-88 gradi, da 22 mm sotto a 6 mm sopra gli occhi), quota di
   texel sotto il 92 % della luce della ricrescita appena sopra: verde mediana <= 2 % e peggiore <= 4 %; rosso (__CPM_NO_G2823) mediana >= 12 %.
   «Non giudicato» (teste non cotte, meno di 8 casi, errori di pagina) = rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const camp = [228, 251, 299, 319, 441, 555, 604, 641, 807, 75].map(n => tutti.find(m => num(m) === n)).filter(Boolean);
const srv = await startServer(), b = await launchBrowser();
const gira = async rosso => { const ctx = await b.newContext({ viewport: { width: 400, height: 400 } }); await installCdnRoutes(ctx); const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2823 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out.push(await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n, manca: 1 };
    const N = S.S, A = S.atl, t = Object.assign(document.createElement('canvas'), { width: N, height: N }), g = t.getContext('2d'); g.drawImage(U.rit.tex.image, 0, 0, N, N);
    const d = g.getImageData(0, 0, N, N).data, ca = U.rit.ca, yc = ca[0] * .3 + ca[1] * .59 + ca[2] * .11, C8 = U.rit.cotta.cov8, v = [], su = [];
    for (const i of A.lista) { const x = A.pos[i * 3] - S.CX, y = A.pos[i * 3 + 1] - S.EY, z = A.pos[i * 3 + 2] - S.CZ; if (A.or[i] > .05 || y < -.022 || y > .03 || C8[i] < 100) continue; const az = Math.atan2(Math.abs(x), z) * 57.3;
      if (y > .018 && az > 74 && az < 86) su.push((d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11) / yc); if (y < .006 && az > 72 && az < 88) v.push((d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11) / yc); }
    if (v.length < 40) return { n, pochi: 1 }; v.sort((a, b) => a - b); su.sort((a, b) => a - b); const u = su[su.length >> 1]; return { n, s: 100 * v.filter(q => q < .92 * u).length / v.length, yc, p: [.05, .5].map(k => +v[Math.floor(v.length * k)].toFixed(2)), q: v.length }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]));
  await ctx.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
const gi = X => X.out.filter(o => o.s !== undefined), med = a => a.slice().sort((x, y) => x - y)[a.length >> 1], sv = gi(V).map(o => o.s), sr = gi(R).map(o => o.s), f = x => x === undefined ? '-' : x.toFixed(1);
for (const o of gi(V)) { const r = R.out.find(x => x.n === o.n); console.log(`  figurina ${o.n}: verde ${f(o.s)} % · rosso ${f(r && r.s)} % · ${o.p}/${r && r.p} capelli ${o.yc.toFixed(0)}`); }
const ng = []; for (const [k, X] of [['verde', V], ['rosso', R]]) { if (X.err.length) ng.push(`${k}: errore di pagina ${X.err[0]}`); if (X.out.some(o => o.manca)) ng.push(`${k}: teste non cotte`); if (gi(X).length < 8) ng.push(`${k}: ${gi(X).length} teste misurate, meno di 8`); }
const okV = med(sv) <= 2 && Math.max(...sv) <= 4, okR = med(sr) >= 12;
console.log(ng.length ? 'NON GIUDICATO: ' + ng.join(' · ') : (okV && okR ? 'VERDE' : 'ROSSO') + ` · toppa scura in cima alla basetta: braccio verde mediana ${f(med(sv))} % (<= 2), peggiore ${f(Math.max(...sv))} % (<= 4) · braccio rosso mediana ${f(med(sr))} % (>= 12) · ${sv.length} teste`);
process.exit(!ng.length && okV && okR ? 0 : 1);
