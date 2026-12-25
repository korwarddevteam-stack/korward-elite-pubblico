#!/usr/bin/env node
/* [giro 2311 · PO-2538 «migliora tutti i dettagli 3D»] GUARDIANO: L'ATTACCATURA DEI RASATI NON HA SPIGOLI ALLA TEMPIA (banco teste-470.html, cottura vera, due bracci).
   Dieci rasati con la cima coperta e tre calvi veri. Per ogni lato, la quota piu' bassa coperta dalla ricrescita ogni 2 gradi, dalla fronte (20) all'orecchio (76):
   1) insenatura: quanto la linea sta sopra la retta che unisce la fronte (23) all'orecchio (75), in mm. Verde: peggiore <= 27, rosso: mediana >= 30.
   2) calvi: la copertura non cambia fra i due bracci.
   «Non giudicato» (teste non cotte, linea non letta, errori di pagina) = rosso. Il braccio rosso e' __CPM_NO_G2311.
   Attenzione: il banco legge src/16 direttamente, non la pagina composta. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const RAS = [4, 56, 133, 152, 234, 357, 388, 415, 448, 727], CALVI = [434, 479, 753], camp = [...RAS, ...CALVI].map(n => tutti.find(m => num(m) === n)).filter(Boolean);
const srv = await startServer(), b = await launchBrowser();
const gira = async rosso => { const ctx = await b.newContext({ viewport: { width: 500, height: 500 } }); await installCdnRoutes(ctx); const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2311 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out.push(await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n };
    const N = S.S, A = S.atl, C = U.rit.cotta.cov8, pe = U.rit.pe, tela = (im, w, h) => { const t = Object.assign(document.createElement('canvas'), { width: w, height: h }), g = t.getContext('2d'); g.drawImage(im, 0, 0, w, h); return g.getImageData(0, 0, w, h).data; }, d = tela(U.rit.tex.image, N, N);
    let somma = 0; const h = [0, 1].map(() => new Float32Array(29).fill(9)); for (const i of A.lista) { if (A.or[i] > .05) continue; somma += C[i]; if (C[i] < 128) continue; const x = A.pos[i * 3] - S.CX, y = A.pos[i * 3 + 1], z = A.pos[i * 3 + 2] - S.CZ, b = Math.floor((Math.atan2(Math.abs(x), z) * 180 / Math.PI - 20) / 2); if (y < S.EY || b < 0 || b > 28) continue; const H = h[x > 0 ? 1 : 0]; H[b] = Math.min(H[b], y); }
    let sc = 0, letti = 0; for (const H of h) for (let b = 1; b < 28; b++) if (H[b] < 9 && H[1] < 9 && H[27] < 9) { letti++; sc = Math.max(sc, (H[b] - (H[1] + (H[27] - H[1]) * (b - 1) / 26)) * 1000); } return { n, somma, sc, letti }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]));
  await ctx.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
const uni = o => { const a = o.filter(x => RAS.includes(x.n) && x.letti >= 40).map(x => x.sc).sort((p, q) => p - q); return { n: a.length, med: a[a.length >> 1], max: a[a.length - 1] }; }, v = uni(V.out), r = uni(R.out);
if (process.env.CPM_V) V.out.forEach((o, i) => console.log(o.n, `insenatura ${(+o.sc).toFixed(1)}/${(+R.out[i].sc).toFixed(1)} mm · letti ${o.letti}/${R.out[i].letti}`));
const calvi = V.out.filter(o => CALVI.includes(o.n)).filter(o => { const q = R.out.find(x => x.n === o.n); return q && o.somma === q.somma; }).length;
for (const [k, u] of [['ROSSO (__CPM_NO_G2311)', r], ['VERDE', v]]) console.log(`[tempia-rasati-2311] ${k}: insenatura mediana ${(+u.med).toFixed(1)} mm · peggiore ${(+u.max).toFixed(1)} mm (${u.n} teste)`); console.log(`[tempia-rasati-2311] calvi veri uguali nei due bracci: ${calvi}/3`);
if (V.err.length || R.err.length || v.n < 10 || r.n < 10) { console.log('NON GIUDICATO = rosso ' + (V.err[0] || R.err[0] || '')); process.exit(1); }
const okV = v.max <= 27 && calvi === 3, okR = r.med >= 30; console.log(okV ? 'VERDE' : 'ROSSO', '·', okR ? 'rosso come atteso' : 'il rosso NON separa'); process.exit(okV && okR ? 0 : 1);
