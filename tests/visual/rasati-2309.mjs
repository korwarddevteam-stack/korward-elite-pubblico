#!/usr/bin/env node
/* [giro 2309 · PO-2536 «migliora tutti i dettagli 3D»] GUARDIANO: LA RICRESCITA DEI RASATI E' UNA SOLA, COL TONO DELLA FIGURINA (banco teste-470.html, cottura vera, due bracci).
   Teste rasate con la cima coperta (due rosse fisse, due con l'ombra di studio sulla fronte, le altre a passo fisso):
   1) tono: distanza fra il colore dei lati in 3D e quello della ricrescita nella figurina (letto qui dal ritratto, appena sotto la cima), in percento della pelle. Verde: mediana <= 8, rosso >= 15.
   2) fronte: quota di punti coperti sotto l'attaccatura, sopra il sopracciglio (12-45 gradi, almeno 16 mm sotto la linea): l'ombra di studio non e' ricrescita. Verde: peggiore <= 1 %, rosso >= 5 %.
   «Non giudicato» (teste non cotte, pochi casi, errori di pagina) = rosso. Il braccio rosso e' __CPM_NO_G2309. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const R0 = tutti.filter(m => FIG[num(m)][8] === 'R'), fissi = [19, 112, 681, 699].map(n => tutti.find(m => num(m) === n)).filter(Boolean), camp = [...new Set([...fissi, ...R0.filter((_, i) => i % 6 === 0)])];
const srv = await startServer(), b = await launchBrowser();
const gira = async rosso => { const ctx = await b.newContext({ viewport: { width: 500, height: 500 } }); await installCdnRoutes(ctx); const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2309 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out.push(await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n };
    const N = S.S, A = S.atl, C = U.rit.cotta.cov8, pe = U.rit.pe, tela = (im, w, h) => { const t = Object.assign(document.createElement('canvas'), { width: w, height: h }), g = t.getContext('2d'); g.drawImage(im, 0, 0, w, h); return g.getImageData(0, 0, w, h).data; }, d = tela(U.rit.tex.image, N, N);
    /* la figurina: dalla cima della testa (prima riga non bianca al centro) in giu' fra il 2 e il 7 % dell'altezza */
    const im = new Image(); im.src = file; await im.decode(); const L = 512, f = tela(im, L, L), cx = Math.round(U.rit.cxo * L / 1000); let cima = 0; while (cima < L && f[(cima * L + cx) * 4 + 1] > 200) cima++; const v = [];
    for (let y = cima + 10; y < cima + 32; y++) for (let x = cx - 28; x <= cx + 28; x++) { const i = (y * L + x) * 4; v.push([f[i] * .3 + f[i + 1] * .59 + f[i + 2] * .11, f[i], f[i + 1], f[i + 2]]); } v.sort((p, q) => p[0] - q[0]); const fig = v[v.length >> 1].slice(1);
    const M = U.mod.linea2158 && U.mod.linea2158.filter(Boolean); if (!M || !M.length) return { n, cima: U.mod.cimaC || 0 }; const h = M.map(l => { const w = Array.from(l.slice(0, 8)).sort((p, q) => p - q); return w[4]; }).reduce((p, q) => p + q) / M.length;
    let fr = 0, ft = 0; const lati = [0, 0, 0]; let nl = 0;
    for (const i of A.lista) { const x = A.pos[i * 3] - S.CX, yy = A.pos[i * 3 + 1], y = yy - S.CY, z = A.pos[i * 3 + 2] - S.CZ, q = Math.hypot(x, y, z) || 1, uy = y / q, az = Math.atan2(Math.abs(x), z) * 180 / Math.PI; if (A.or[i] > .05) continue;
      if (az > 12 && az < 45 && yy > S.YSOPR + .006 && yy < h - .016) { ft++; if (C[i] > 40) fr++; }
      if (az > 95 && az < 150 && uy > .35 && uy < .75) { for (let k = 0; k < 3; k++) lati[k] += d[i * 4 + k]; nl++; } }
    const Yp = pe[0] * .3 + pe[1] * .59 + pe[2] * .11, tono = 100 * Math.hypot(...fig.map((q, k) => q - lati[k] / nl)) / Math.sqrt(3) / Yp;
    return { n, cima: U.mod.cimaC || 0, tono, fronte: 100 * fr / ft, ft }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]));
  await ctx.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
const uni = o => { const p = o.filter(x => x.cima >= .5 && x.tono !== undefined), t = p.map(x => x.tono).sort((a, c) => a - c); return { np: p.length, tono: t[t.length >> 1], fr: Math.max(...p.map(x => x.fronte)) }; }, v = uni(V.out), r = uni(R.out);
if (process.env.CPM_V) V.out.forEach((o, i) => o.tono !== undefined && console.log(o.n, o.cima.toFixed(2), ['tono', 'fronte'].map(k => `${k} ${(+o[k]).toFixed(1)}/${(+R.out[i][k]).toFixed(1)}`).join(' · ')));
const dire = u => `tono a ${u.tono.toFixed(1)} dalla figurina · macchie sulla fronte ${u.fr.toFixed(1)} % (${u.np} teste)`;
console.log(`[rasati-2309] ROSSO (__CPM_NO_G2309): ${dire(r)}`); console.log(`[rasati-2309] VERDE: ${dire(v)}`);
if (V.err.length || R.err.length || v.np < 10 || r.np < 10 || [...Object.values(v), ...Object.values(r)].some(x => !Number.isFinite(x))) { console.log('NON GIUDICATO = rosso ' + (V.err[0] || R.err[0] || '')); process.exit(1); }
const okV = v.tono <= 8 && v.fr <= 1, okR = r.tono >= 15 && r.fr >= 5; console.log(okV ? 'VERDE' : 'ROSSO', '·', okR ? 'rosso come atteso' : 'il rosso NON separa'); process.exit(okV && okR ? 0 : 1);
