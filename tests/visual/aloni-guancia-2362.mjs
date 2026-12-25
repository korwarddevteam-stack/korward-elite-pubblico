#!/usr/bin/env node
/* [giro 2362 · PO-2589 «migliora tutti i dettagli 3D»] GUARDIANO: NIENTE ALONI SULLA GUANCIA (banco teste-470.html, cottura vera, due bracci), sulla trama cotta:
   1) ALONI: conche chiuse, cioe' caselle (2 gradi x 4 mm, 26-62 gradi, da 0 a 56 mm sotto gli occhi) piu' scure di oltre il 5 % di quello che hanno intorno da ognuno degli otto
      lati; si sommano le percentuali di un lato del viso e conta il lato peggiore (verde: ogni testa <= 16; rosso: mediana delle otto teste con l'alone >= 25).
   2) RESTO FERMO: luce media del davanti della guancia (16-25 gradi) e della barba bassa (40-62 gradi, 66-80 mm sotto gli occhi) uguale nei due bracci entro il 2 %.
   «Non giudicato» (teste non cotte, punti non letti, errori di pagina) = rosso. Il braccio rosso e' __CPM_NO_G2362.
   Attenzione: il banco legge src/16 direttamente, non la pagina composta. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const MAC = [160, 476, 793, 261, 568, 84, 899, 886], ALTRE = [257, 162, 434, 1], camp = [...MAC, ...ALTRE].map(n => tutti.find(m => num(m) === n)).filter(Boolean);
const srv = await startServer(), b = await launchBrowser();
const gira = async rosso => { const ctx = await b.newContext({ viewport: { width: 500, height: 500 } }); await installCdnRoutes(ctx); const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r === 1) window.__CPM_NO_G2362 = 1; if (r === 2) window.__CPM_NO_G2503 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out.push(await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n };
    const N = S.S, A = S.atl, C = U.rit.cotta.cov8, g = Object.assign(document.createElement('canvas'), { width: N, height: N }).getContext('2d'); g.drawImage(U.rit.tex.image, 0, 0, N, N); const d = g.getImageData(0, 0, N, N).data, lu = i => d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11;
    const NH = 14, NA = 18, Z = [0, 1].map(() => Array.from({ length: NH }, () => Array.from({ length: NA }, () => [0, 0]))), F = [[0, 0], [0, 0]];
    for (const i of A.lista) { const h = A.pos[i * 3 + 1] - S.EY, dx = A.pos[i * 3] - S.CX, az = Math.atan2(Math.abs(dx), A.pos[i * 3 + 2] - S.CZ) * 180 / Math.PI, l = lu(i);
      if (C[i] <= 20 && az >= 26 && az < 62 && h >= -.056 && h < 0) { const q = Z[dx > 0 ? 1 : 0][(h + .056) * 250 | 0][(az - 26) / 2 | 0]; q[0] += l; q[1]++; }
      const k = az >= 16 && az < 25 && h >= -.050 && h < -.012 ? 0 : az >= 40 && az < 62 && h >= -.080 && h < -.066 ? 1 : -1; if (k >= 0) { F[k][0] += l; F[k][1]++; } }
    const V8 = [[-1, 0], [1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]; let alone = 0, caselle = 0;
    for (const z of Z) { const v = (y, x) => z[y] && z[y][x] && z[y][x][1] ? z[y][x][0] / z[y][x][1] : null; let t = 0;
      for (let y = 3; y < NH - 3; y++) for (let x = 3; x < NA - 3; x++) { const c = v(y, x); if (c === null) continue; caselle++; const e = Math.min(...V8.map(([i, j]) => { let m = 0; for (let k = 1; k <= 4; k++) m = Math.max(m, v(y + j * k, x + i * k) || 0); return m; })), D = 1 - c / Math.max(1, e); if (D > .05) t += D * 100; }
      alone = Math.max(alone, t); }
    return { n, alone, dav: F[0][0] / F[0][1], bar: F[1][0] / F[1][1], letti: Math.min(F[0][1], F[1][1], caselle) }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]));
  await ctx.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(0), gira(1)]), T = await gira(2)/* [giro 2503] terzo braccio: il 2503 cambia apposta il tono di guancia e tempia; che QUESTO giro lasci fermo il resto si misura senza di lui */; await b.close(); srv.close();
const f = x => (+x).toFixed(1), tr = (o, l) => o.filter(x => !l || l.includes(x.n)), ord = a => a.slice().sort((p, q) => p - q), med = a => ord(a)[a.length >> 1], max = a => ord(a).pop();
if (process.env.CPM_V) V.out.forEach((o, i) => { const q = R.out[i]; console.log(o.n, `alone ${f(o.alone)}/${f(q.alone)} · davanti ${f(o.dav)}/${f(q.dav)} · barba ${f(o.bar)}/${f(q.bar)} · letti ${o.letti}`); });
const v = max(V.out.map(x => x.alone)), r = med(tr(R.out, MAC).map(x => x.alone)), sc = k => max(T.out.map((o, i) => Math.abs(o[k] / R.out[i][k] - 1) * 100)), sd = sc('dav'), sb = sc('bar');
console.log(`[aloni-guancia-2362] ROSSO (__CPM_NO_G2362): mediana ${f(r)}`); console.log(`[aloni-guancia-2362] VERDE: peggiore ${f(v)} · davanti della guancia ${f(sd)} % · barba bassa ${f(sb)} %`);
if (V.err.length || R.err.length || T.err.length || camp.length < 12 || [...V.out, ...R.out, ...T.out].some(x => !(x.letti >= 30))) { console.log('NON GIUDICATO = rosso ' + (V.err[0] || R.err[0] || '')); process.exit(1); }
const okV = v <= 16 && sd <= 2 && sb <= 2, okR = r >= 25; console.log(okV ? 'VERDE' : 'ROSSO', '·', okR ? 'rosso come atteso' : 'il rosso NON separa'); process.exit(okV && okR ? 0 : 1);
