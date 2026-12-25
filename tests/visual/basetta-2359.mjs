#!/usr/bin/env node
/* [giro 2359 · PO-2586 «migliora tutti i dettagli 3D»] GUARDIANO: LA BASETTA STA ACCANTO ALL'ORECCHIO (banco teste-470.html, cottura vera, due bracci).
   Quattordici figurine con la barba e tre senza. Sulla trama cotta, per lato, fra 10 e 35 mm sotto gli occhi: quanto e' piu' scura della guancia (48-60 gradi) la striscia accanto all'orecchio
   (80-88 gradi) e quella davanti (66-71 gradi, dove cadeva la colonna).
   1) posto: scuro accanto all'orecchio meno scuro davanti, in punti percentuali di luce (verde: mediana >= 12 e peggiore > 0; misurato 34 e 19; rosso: mediana <= 0).
   2) senza barba: la trama non cambia fra i due bracci.
   «Non giudicato» (teste non cotte, punti non letti, errori di pagina) = rosso. Il braccio rosso e' __CPM_NO_G2359.
   Attenzione: il banco legge src/16 direttamente, non la pagina composta. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const NR = [25, 162, 197, 237, 257, 295, 435, 476, 554, 607, 668, 709, 766, 807], RAS = [45, 480, 797], camp = [...NR, ...RAS].map(n => tutti.find(m => num(m) === n)).filter(Boolean);
const srv = await startServer(), b = await launchBrowser();
const gira = async rosso => { const ctx = await b.newContext({ viewport: { width: 500, height: 500 } }); await installCdnRoutes(ctx); const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2359 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out.push(await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n };
    const N = S.S, A = S.atl, C = U.rit.cotta.cov8, pe = U.rit.pe, tela = (im, w, h) => { const t = Object.assign(document.createElement('canvas'), { width: w, height: h }), g = t.getContext('2d'); g.drawImage(im, 0, 0, w, h); return g.getImageData(0, 0, w, h).data; }, d = tela(U.rit.tex.image, N, N);
    let somma = 0; for (const i of A.lista) somma += Math.round(d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11);
    const Z = [[48, 60], [66, 71], [80, 88]], H = [0, 0, 0], K = [0, 0, 0];
    for (const i of A.lista) { const h = A.pos[i * 3 + 1] - S.EY; if (h > -.010 || h < -.035 || A.or[i] > .05) continue; const az = Math.atan2(Math.abs(A.pos[i * 3] - S.CX), A.pos[i * 3 + 2] - S.CZ) * 180 / Math.PI, z = Z.findIndex(q => az >= q[0] && az < q[1]); if (z < 0) continue; H[z] += d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11; K[z]++; }
    const m = H.map((q, k) => q / Math.max(1, K[k])), sc = (m[1] - m[2]) / m[0] * 100, letti = Math.min(...K);
    return { n, somma, sc, letti }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]));
  await ctx.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
const uni = o => { const a = o.filter(x => NR.includes(x.n) && x.letti >= 60).map(x => x.sc).sort((p, q) => p - q); return { n: a.length, med: a[a.length >> 1], max: a[0] }; }, v = uni(V.out), r = uni(R.out);
if (process.env.CPM_V) V.out.forEach((o, i) => console.log(o.n, `posto ${(+o.sc).toFixed(1)}/${(+R.out[i].sc).toFixed(1)} · letti ${o.letti}/${R.out[i].letti}`));
const rasati = V.out.filter(o => RAS.includes(o.n)).filter(o => { const q = R.out.find(x => x.n === o.n); return q && o.somma === q.somma; }).length;
for (const [k, u] of [['ROSSO (__CPM_NO_G2359)', r], ['VERDE', v]]) console.log(`[basetta-2359] ${k}: posto mediana ${(+u.med).toFixed(1)} · peggiore ${(+u.max).toFixed(1)} (${u.n} teste)`); console.log(`[basetta-2359] senza barba uguali nei due bracci: ${rasati}/3`);
if (V.err.length || R.err.length || v.n < 14 || r.n < 14) { console.log('NON GIUDICATO = rosso ' + (V.err[0] || R.err[0] || '')); process.exit(1); }
const okV = v.med >= 12 && v.max > 0 && rasati === 3, okR = r.med <= 0; console.log(okV ? 'VERDE' : 'ROSSO', '·', okR ? 'rosso come atteso' : 'il rosso NON separa'); process.exit(okV && okR ? 0 : 1);
