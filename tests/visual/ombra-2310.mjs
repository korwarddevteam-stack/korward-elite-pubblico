#!/usr/bin/env node
/* [giro 2310 · PO-2537 «migliora tutti i dettagli 3D»] GUARDIANO: L'OMBRA IN CIMA AI RASATI CHIARI (banco teste-470.html, cottura vera, due bracci).
   Sei volti che nella figurina hanno un'ombra di ricrescita in cima e sei calvi veri (scelti guardando le figurine):
   1) ombra: quota coperta della sommita' sui primi sei. Verde: peggiore >= 85 %, rosso: media <= 40 %.
   2) calvi: quota coperta della sommita' sui calvi veri. Verde: peggiore <= 10 %.
   3) tono: la sommita' dei primi sei e' piu' scura della pelle (luce <= 0,88) e non piu' rossa (rosso/blu contro la pelle <= 1,15).
   4) chiazza: sul davanti, la fascia centrale dell'ombra ha lo stesso colore di quella accanto (il ritratto schiarito riaffiorava in mezzo). Verde: <= 4 % (senza la correzione 5-16 %).
   «Non giudicato» (teste non cotte, errori di pagina) = rosso. Il braccio rosso e' __CPM_NO_G2310. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const OMBRA = [72, 238, 437, 682, 920, 921], CALVI = [67, 434, 479, 481, 753, 809], camp = [...OMBRA, ...CALVI].map(n => tutti.find(m => num(m) === n)).filter(Boolean);
const srv = await startServer(), b = await launchBrowser();
const gira = async rosso => { const ctx = await b.newContext({ viewport: { width: 500, height: 500 } }); await installCdnRoutes(ctx); const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2310 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out.push(await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n };
    const N = S.S, A = S.atl, C = U.rit.cotta.cov8, pe = U.rit.pe, tela = (im, w, h) => { const t = Object.assign(document.createElement('canvas'), { width: w, height: h }), g = t.getContext('2d'); g.drawImage(im, 0, 0, w, h); return g.getImageData(0, 0, w, h).data; }, d = tela(U.rit.tex.image, N, N);
    let c0 = 0, q0 = 0; const mz = [0, 0, 0, 0], la = [0, 0, 0, 0]; const t = [0, 0, 0]; for (const i of A.lista) { const x = A.pos[i * 3] - S.CX, y = A.pos[i * 3 + 1] - S.CY, z = A.pos[i * 3 + 2] - S.CZ, q = Math.hypot(x, y, z) || 1; if (A.or[i] > .05) continue; if (C[i] > 200 && y / q > .55 && z > 0) { const ax = Math.abs(x), S2 = ax < .018 ? mz : ax > .035 && ax < .06 ? la : null; if (S2) { S2[3]++; for (let k = 0; k < 3; k++) S2[k] += d[i * 4 + k]; } } if (y / q < .80) continue; q0++; if (C[i] > 90) c0++; for (let k = 0; k < 3; k++) t[k] += d[i * 4 + k]; }
    const Y = c => c[0] * .3 + c[1] * .59 + c[2] * .11; return { n, q0, cop: 100 * c0 / q0, chiazza: mz[3] > 20 && la[3] > 20 ? 100 * Math.max(...[0, 1, 2].map(k => Math.abs(mz[k] / mz[3] / (la[k] / la[3]) - 1))) : 0, luce: Y(t) / q0 / Y(pe), rosso: (t[0] / t[2]) / (pe[0] / pe[2]) }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]));
  await ctx.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
const uni = o => { const a = o.filter(x => OMBRA.includes(x.n) && x.q0), c = o.filter(x => CALVI.includes(x.n) && x.q0); return { na: a.length, nc: c.length, min: Math.min(...a.map(x => x.cop)), med: a.reduce((s, x) => s + x.cop, 0) / a.length, chiazza: Math.max(...a.map(x => x.chiazza)), calvi: Math.max(...c.map(x => x.cop)), luce: Math.max(...a.map(x => x.luce)), rosso: Math.max(...a.map(x => x.rosso)) }; }, v = uni(V.out), r = uni(R.out);
if (process.env.CPM_V) V.out.forEach((o, i) => console.log(o.n, ['cop', 'chiazza', 'luce', 'rosso'].map(k => `${k} ${(+o[k]).toFixed(2)}/${(+R.out[i][k]).toFixed(2)}`).join(' · ')));
const dire = u => `ombra in cima ${u.med.toFixed(0)} % (peggiore ${u.min.toFixed(0)}) · calvi veri ${u.calvi.toFixed(0)} % · stacco in mezzo alla fronte ${u.chiazza.toFixed(1)} % · luce ${u.luce.toFixed(2)} · rosso ×${u.rosso.toFixed(2)}`;
console.log(`[ombra-2310] ROSSO (__CPM_NO_G2310): ${dire(r)}`); console.log(`[ombra-2310] VERDE: ${dire(v)}`);
if (V.err.length || R.err.length || v.na < 6 || v.nc < 6 || r.na < 6 || [...Object.values(v), ...Object.values(r)].some(x => !Number.isFinite(x))) { console.log('NON GIUDICATO = rosso ' + (V.err[0] || R.err[0] || '')); process.exit(1); }
const okV = v.min >= 85 && v.calvi <= 10 && v.chiazza <= 4 && v.luce <= .88 && v.rosso <= 1.15, okR = r.med <= 40; console.log(okV ? 'VERDE' : 'ROSSO', '·', okR ? 'rosso come atteso' : 'il rosso NON separa'); process.exit(okV && okR ? 0 : 1);
