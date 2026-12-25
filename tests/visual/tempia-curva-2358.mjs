#!/usr/bin/env node
/* [giro 2358 · PO-2585 «migliora tutti i dettagli 3D»] GUARDIANO: L'ATTACCATURA ALLA TEMPIA E' UNA CURVA, SENZA TACCA (banco teste-470.html, cottura vera, due bracci).
   Quattordici teste non rasate e tre rasate. I capelli si leggono sulla testa DISEGNATA (posizioni ripulite del lod0, non quelle della trama). Fila per fila di 2,5 mm, dall'alto in basso
   e per lato, si cerca l'angolo dove cominciano i capelli (da 40 gradi verso l'orecchio): scendendo deve solo crescere.
   1) tacca: di quanti gradi torna indietro (verde: peggiore <= 1; rosso: mediana >= 2,5; misurato 0 contro 3).
   2) rasati: la trama non cambia fra i due bracci.
   «Non giudicato» (teste non cotte, file non lette, errori di pagina) = rosso. Il braccio rosso e' __CPM_NO_G2358.
   Attenzione: il banco legge src/16 direttamente, non la pagina composta. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const NR = [480, 797, 451, 162, 145, 341, 554, 870, 368, 14, 795, 94, 290, 1], RAS = [4, 142, 434], camp = [...NR, ...RAS].map(n => tutti.find(m => num(m) === n)).filter(Boolean);
const srv = await startServer(), b = await launchBrowser();
const gira = async rosso => { const ctx = await b.newContext({ viewport: { width: 500, height: 500 } }); await installCdnRoutes(ctx); const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2358 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out.push(await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n };
    const N = S.S, A = S.atl, C = U.rit.cotta.cov8, pe = U.rit.pe, tela = (im, w, h) => { const t = Object.assign(document.createElement('canvas'), { width: w, height: h }), g = t.getContext('2d'); g.drawImage(im, 0, 0, w, h); return g.getImageData(0, 0, w, h).data; }, d = tela(U.rit.tex.image, N, N);
    let somma = 0; for (const i of A.lista) somma += Math.round(d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11);
    /* copertura per lato, fila di 2,5 mm e grado, presa sui triangoli della testa disegnata */
    const geo = S.geo.lod0, I = geo.index.array, uv = geo.attributes.uv, Q = _neutro474(geo), NA = 60, NY = 28, H = [0, 1].map(() => new Float32Array(NA * NY)), K = [0, 1].map(() => new Uint16Array(NA * NY)), P = 14;
    for (let t = 0; t < I.length; t += 3) { const v = [I[t], I[t + 1], I[t + 2]]; if (v.some(i => Q[i * 3 + 1] < S.EY || Q[i * 3 + 1] > S.EY + .12)) continue;
      for (let a = 0; a <= P; a++) for (let e = 0; e <= P - a; e++) { const w = [a / P, e / P, 1 - (a + e) / P], m = q => w[0] * q(v[0]) + w[1] * q(v[1]) + w[2] * q(v[2]), x = m(i => Q[i * 3]) - S.CX, y = m(i => Q[i * 3 + 1]), z = m(i => Q[i * 3 + 2]) - S.CZ;
        const g = Math.floor(Math.atan2(Math.abs(x), z) * 180 / Math.PI - 30), q = Math.floor((y - S.EY - .02) / .0025); if (g < 0 || g >= NA || q < 0 || q >= NY) continue;
        const j = Math.min(N - 1, m(i => uv.getY(i)) * N | 0) * N + Math.min(N - 1, m(i => uv.getX(i)) * N | 0), l = x > 0 ? 1 : 0; if (A.or[j] > .05) continue; H[l][q * NA + g] += C[j] / 255; K[l][q * NA + g]++; } }
    let sc = 0, letti = 99; for (let l = 0; l < 2; l++) { let max = 0, n = 0; for (let q = NY - 1; q >= 0; q--) { let g = 10; while (g < NA && !(K[l][q * NA + g] && H[l][q * NA + g] / K[l][q * NA + g] > .5)) g++; if (g >= NA || g === 10) continue; n++; if (g > max) max = g; else sc = Math.max(sc, max - g); } letti = Math.min(letti, n); }
    return { n, somma, sc, letti }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]));
  await ctx.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
const uni = o => { const a = o.filter(x => NR.includes(x.n) && x.letti >= 6).map(x => x.sc).sort((p, q) => p - q); return { n: a.length, med: a[a.length >> 1], max: a[a.length - 1] }; }, v = uni(V.out), r = uni(R.out);
if (process.env.CPM_V) V.out.forEach((o, i) => console.log(o.n, `tacca ${(+o.sc).toFixed(1)}/${(+R.out[i].sc).toFixed(1)} · letti ${o.letti}/${R.out[i].letti}`));
const rasati = V.out.filter(o => RAS.includes(o.n)).filter(o => { const q = R.out.find(x => x.n === o.n); return q && o.somma === q.somma; }).length;
for (const [k, u] of [['ROSSO (__CPM_NO_G2358)', r], ['VERDE', v]]) console.log(`[tempia-curva-2358] ${k}: tacca mediana (gradi) ${(+u.med).toFixed(1)} · peggiore ${(+u.max).toFixed(1)} (${u.n} teste)`); console.log(`[tempia-curva-2358] rasati uguali nei due bracci: ${rasati}/3`);
if (V.err.length || R.err.length || v.n < 14 || r.n < 14) { console.log('NON GIUDICATO = rosso ' + (V.err[0] || R.err[0] || '')); process.exit(1); }
const okV = v.med <= 1 && v.max <= 1 && rasati === 3, okR = r.med >= 2.5; console.log(okV ? 'VERDE' : 'ROSSO', '·', okR ? 'rosso come atteso' : 'il rosso NON separa'); process.exit(okV && okR ? 0 : 1);
