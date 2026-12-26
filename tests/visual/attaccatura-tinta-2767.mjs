#!/usr/bin/env node
/* [giro 2767 · PO-2994 «migliora tutti i dettagli 3D»] GUARDIANO: NIENTE ORLO ARANCIONE SOTTO L'ATTACCATURA (banco teste-470.html, cottura vera, due bracci).
   Teste coi capelli di ogni taglio. Sul davanti, dove la chioma sfuma nella fronte (copertura 12-98 %, texel piu' scuri della pelle), si confronta il rosso/blu della trama con quello atteso a
   parita' di luce fra capelli e pelle dello STESSO ritratto: quota di texel oltre 1,25 volte l'atteso. Verde: mediana <= 2 % e nessuna testa oltre 6 %. Rosso (__CPM_NO_G2767): mediana >= 10 %.
   Le teste sono quelle con capelli distinguibili dalla pelle (luce a piu' di 40). «Non giudicato» (teste non cotte, meno di 10 casi, errori di pagina) = rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const camp = [609, 783, 717].map(n => tutti.find(m => num(m) === n)).filter(Boolean);
for (const c of 'SDWLFCMA') camp.push(...tutti.filter(m => FIG[num(m)][8] === c && !camp.includes(m)).filter((_, i, a) => i % Math.ceil(a.length / 3) === 1));
const srv = await startServer(), b = await launchBrowser();
const gira = async rosso => { const ctx = await b.newContext({ viewport: { width: 400, height: 400 } }); await installCdnRoutes(ctx); const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2767 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out.push(await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n, manca: 1 };
    const N = S.S, A = S.atl, C = U.rit.cotta.cov8, t = Object.assign(document.createElement('canvas'), { width: N, height: N }), g = t.getContext('2d'); g.drawImage(U.rit.tex.image, 0, 0, N, N);
    const d = g.getImageData(0, 0, N, N).data, ca = U.rit.ca, pe = U.rit.pe, lu = (a, b, c) => a * .3 + b * .59 + c * .11, yc = lu(...ca), yp = lu(...pe); if (yp - yc < 40) return { n, simili: 1 }; let tot = 0, fuori = 0;
    for (const i of A.lista) { const x = A.pos[i * 3] - S.CX, y = A.pos[i * 3 + 1] - S.EY, z = A.pos[i * 3 + 2] - S.CZ; if (z < .03 || Math.abs(x) > .045 || y < .035 || A.or[i] > .05 || C[i] < 30 || C[i] > 250) continue;
      const r = d[i * 4], b = Math.max(1, d[i * 4 + 2]), Y = lu(r, d[i * 4 + 1], b); if (Y > yp * .9) continue; const k = Math.min(1, Math.max(0, (Y - yc) / (yp - yc))); tot++; if (r / b > 1.25 * (ca[0] * (1 - k) + pe[0] * k) / Math.max(1, ca[2] * (1 - k) + pe[2] * k)) fuori++; }
    return tot < 40 ? { n, pochi: 1 } : { n, s: 100 * fuori / tot, tot }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]));
  await ctx.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
const gi = X => X.out.filter(o => o.s !== undefined), med = a => a.slice().sort((x, y) => x - y)[a.length >> 1], sv = gi(V).map(o => o.s), sr = gi(R).map(o => o.s), f = x => x === undefined ? '-' : x.toFixed(1);
for (const o of gi(V)) { const r = R.out.find(x => x.n === o.n); console.log(`  figurina ${o.n}: verde ${f(o.s)} % · rosso ${f(r && r.s)} %`); }
const ng = []; for (const [k, X] of [['verde', V], ['rosso', R]]) { if (X.err.length) ng.push(`${k}: errore di pagina ${X.err[0]}`); if (X.out.some(o => o.manca)) ng.push(`${k}: teste non cotte`); if (gi(X).length < 10) ng.push(`${k}: ${gi(X).length} teste misurate, meno di 10`); }
const okV = med(sv) <= 2 && Math.max(...sv) <= 6, okR = med(sr) >= 10;
console.log(ng.length ? 'NON GIUDICATO: ' + ng.join(' · ') : (okV && okR ? 'VERDE' : 'ROSSO') + ` · orlo arancione, texel fuori tinta: braccio verde mediana ${f(med(sv))} % (<= 2), peggiore ${f(Math.max(...sv))} % (<= 6) · braccio rosso mediana ${f(med(sr))} % (>= 10) · ${sv.length} teste`);
process.exit(!ng.length && okV && okR ? 0 : 1);
