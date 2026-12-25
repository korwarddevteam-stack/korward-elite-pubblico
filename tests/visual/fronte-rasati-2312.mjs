#!/usr/bin/env node
/* [giro 2312 · PO-2539 «migliora tutti i dettagli 3D»] GUARDIANO: SULLA FRONTE DEI RASATI NIENTE RIGHINE NE' ISOLE (banco teste-470.html, cottura vera, due bracci).
   Dodici rasati con la cima coperta e tre calvi veri. Sulla trama cotta, davanti (fino a 36 gradi per lato), fra 6 cm sopra gli occhi e la cima, caselle di 1,5 gradi per 2 mm:
   1) strappo: salto di luce fra due caselle vicine alla STESSA quota (percentile 99,5, in livelli su 255; verde: mediana <= 10 e peggiore <= 13, rosso: mediana >= 12). Un'attaccatura sfumata cambia salendo, non di lato:
      un'isola o una righina sono un salto di lato.
   2) calvi: la trama non cambia fra i due bracci.
   «Non giudicato» (teste non cotte, caselle non lette, errori di pagina) = rosso. Il braccio rosso e' __CPM_NO_G2312.
   Attenzione: il banco legge src/16 direttamente, non la pagina composta. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const RAS = [4, 56, 82, 142, 152, 185, 197, 228, 319, 518, 686, 738], CALVI = [434, 479, 753], camp = [...RAS, ...CALVI].map(n => tutti.find(m => num(m) === n)).filter(Boolean);
const srv = await startServer(), b = await launchBrowser();
const gira = async rosso => { const ctx = await b.newContext({ viewport: { width: 500, height: 500 } }); await installCdnRoutes(ctx); const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2312 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out.push(await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n };
    const N = S.S, A = S.atl, C = U.rit.cotta.cov8, pe = U.rit.pe, tela = (im, w, h) => { const t = Object.assign(document.createElement('canvas'), { width: w, height: h }), g = t.getContext('2d'); g.drawImage(im, 0, 0, w, h); return g.getImageData(0, 0, w, h).data; }, d = tela(U.rit.tex.image, N, N);
    let somma = 0; const NB = 48, NY = 40, H = new Float32Array(NB * NY), K = new Uint16Array(NB * NY);
    for (const i of A.lista) { if (A.or[i] > .05) continue; const L = d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11; somma += Math.round(L); const x = A.pos[i * 3] - S.CX, y = A.pos[i * 3 + 1], z = A.pos[i * 3 + 2] - S.CZ, b = Math.floor((Math.atan2(x, z) * 180 / Math.PI + 36) / 1.5), q = Math.floor((y - S.EY - .06) / .002); if (b < 0 || b >= NB || q < 0 || q >= NY) continue; H[q * NB + b] += L; K[q * NB + b]++; }
    const salti = []; for (let q = 0; q < NY; q++) for (let b = 1; b < NB; b++) { const j = q * NB + b; if (K[j] > 1 && K[j - 1] > 1) salti.push(Math.abs(H[j] / K[j] - H[j - 1] / K[j - 1])); }
    salti.sort((p, q) => p - q); const letti = salti.length, sc = salti[Math.floor(letti * .995)] || 0; return { n, somma, sc, letti }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]));
  await ctx.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
const uni = o => { const a = o.filter(x => RAS.includes(x.n) && x.letti >= 400).map(x => x.sc).sort((p, q) => p - q); return { n: a.length, med: a[a.length >> 1], max: a[a.length - 1] }; }, v = uni(V.out), r = uni(R.out);
if (process.env.CPM_V) V.out.forEach((o, i) => console.log(o.n, `strappo ${(+o.sc).toFixed(1)}/${(+R.out[i].sc).toFixed(1)} · letti ${o.letti}/${R.out[i].letti}`));
const calvi = V.out.filter(o => CALVI.includes(o.n)).filter(o => { const q = R.out.find(x => x.n === o.n); return q && o.somma === q.somma; }).length;
for (const [k, u] of [['ROSSO (__CPM_NO_G2312)', r], ['VERDE', v]]) console.log(`[fronte-rasati-2312] ${k}: strappo mediana ${(+u.med).toFixed(1)} · peggiore ${(+u.max).toFixed(1)} (${u.n} teste)`); console.log(`[fronte-rasati-2312] calvi veri uguali nei due bracci: ${calvi}/3`);
if (V.err.length || R.err.length || v.n < 12 || r.n < 12) { console.log('NON GIUDICATO = rosso ' + (V.err[0] || R.err[0] || '')); process.exit(1); }
const okV = v.med <= 10 && v.max <= 13 && calvi === 3, okR = r.med >= 12; console.log(okV ? 'VERDE' : 'ROSSO', '·', okR ? 'rosso come atteso' : 'il rosso NON separa'); process.exit(okV && okR ? 0 : 1);
