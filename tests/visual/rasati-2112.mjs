#!/usr/bin/env node
/* [giro 2112 · PO-2339 «migliora tutti i dettagli 3D»] GUARDIANO: LA RICRESCITA DEI RASATI NON E' UN RITAGLIO COLOR MATTONE (banco teste-470.html, cottura vera, due bracci).
   1) scheggia: teste con la cima coperta (di ogni classe), quota di punti scoperti dalla sommita' in giu' (direzione 0,72 in su, non sulla fronte). Verde: peggiore <= 2 %, rosso >= 8 %.
   2) strisce: teste rasate con la cima calva, dietro in alto: differenza media di copertura fra un punto e quello accanto alla stessa quota. Verde: peggiore <= 0,04, rosso >= 0,06.
   3) mattone: sulle stesse teste, quanto la nuca e' piu' rossa della carnagione (rosso/verde, rapporto fra i due). Verde: peggiore <= 1,03, rosso >= 1,1.
   Alle teste a passo fisso si aggiungono quattro calve note (434, 481, 589, 809). «Non giudicato» (teste non cotte, pochi casi, errori di pagina) = rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const R0 = tutti.filter(m => FIG[num(m)][8] === 'R'), A0 = tutti.filter(m => 'SDW'.includes(FIG[num(m)][8])), ogni = (a, k) => a.filter((_, i) => i % Math.floor(a.length / k) === 0).slice(0, k), calve = [434, 481, 589, 809].map(n => tutti.find(m => num(m) === n)).filter(Boolean), camp = [...calve, ...ogni(R0, 24), ...ogni(A0, 8)];
const srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 500, height: 500 } }); await installCdnRoutes(ctx);
const gira = async rosso => { const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2112 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out.push(await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n };
    const N = S.S, A = S.atl, C = U.rit.cotta.cov8, pe = U.rit.pe, t = Object.assign(document.createElement('canvas'), { width: N, height: N }), g = t.getContext('2d'); g.drawImage(U.rit.tex.image, 0, 0, N, N); const d = g.getImageData(0, 0, N, N).data;
    let sc = 0, st = 0, r = 0, v = 0; const G = new Float32Array(32 * 16), K = new Float32Array(32 * 16);
    for (const i of A.lista) { const x = A.pos[i * 3] - S.CX, y = A.pos[i * 3 + 1] - S.CY, z = A.pos[i * 3 + 2] - S.CZ, q = Math.hypot(x, y, z) || 1, uy = y / q, uz = z / q; if (A.or[i] > .05) continue;
      if (uy > .72 && uz < .4) { st++; if (C[i] < 90) sc++; }
      if (uz < -.55 && uy < .15 && uy > -.35) { r += d[i * 4]; v += d[i * 4 + 1]; }
      if (uz < -.2 && uy > .5 && uy < .9) { const a = Math.floor((x / q + .8) / 1.6 * 32), e = Math.floor((uy - .5) / .4 * 16); if (a >= 0 && a < 32) { G[e * 32 + a] += C[i] / 255; K[e * 32 + a]++; } } }
    let dl = 0, nl = 0; for (let e = 0; e < 16; e++) for (let a = 1; a < 32; a++) { const j = e * 32 + a; if (K[j] > 3 && K[j - 1] > 3) { dl += Math.abs(G[j] / K[j] - G[j - 1] / K[j - 1]); nl++; } }
    return { n, cls: U.mod.cls, cima: U.mod.cimaC || 0, scheggia: 100 * sc / st, strisce: dl / nl, nl, mattone: (r / v) / (pe[0] / pe[1]) }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]));
  await p.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
const max = a => a.length ? Math.max(...a) : NaN, uni = o => { const p = o.filter(x => x.cima >= .7), c = o.filter(x => x.cls === 'R' && x.cima < .5); return { np: p.length, nc: c.length, sch: max(p.map(x => x.scheggia)), str: max(c.map(x => x.strisce)), mat: max(c.map(x => x.mattone)) }; }, v = uni(V.out), r = uni(R.out);
if (process.env.CPM_V) V.out.forEach((o, i) => console.log(o.n, o.cls, (o.cima || 0).toFixed(2), ['scheggia', 'strisce', 'mattone'].map(k => `${k} ${(+o[k]).toFixed(3)}/${(+R.out[i][k]).toFixed(3)}`).join(' · ')));
const dire = u => `scheggia in cima ${u.sch.toFixed(1)} % (${u.np} teste) · strisce ${u.str.toFixed(3)} · mattone ×${u.mat.toFixed(2)} (${u.nc} calve)`;
console.log(`[rasati-2112] ROSSO (__CPM_NO_G2112): ${dire(r)}`); console.log(`[rasati-2112] VERDE: ${dire(v)}`);
if (V.err.length || R.err.length || v.np < 8 || v.nc < 4 || [...Object.values(v), ...Object.values(r)].some(x => !Number.isFinite(x))) { console.log('NON GIUDICATO = rosso ' + (V.err[0] || R.err[0] || '')); process.exit(1); }
const okV = v.sch <= 2 && v.str <= .04 && v.mat <= 1.03, okR = r.sch >= 8 && r.str >= .06 && r.mat >= 1.1; console.log(okV ? 'VERDE' : 'ROSSO', '·', okR ? 'rosso come atteso' : 'il rosso NON separa'); process.exit(okV && okR ? 0 : 1);
