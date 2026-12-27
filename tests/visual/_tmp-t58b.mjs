#!/usr/bin/env node
/* [giro 2158 · PO-2385 «migliora tutti i dettagli 3D»] GUARDIANO: ALLA TEMPIA UN'ATTACCATURA SOLA (banco teste-470.html, cottura vera, due bracci).
   Su 40 teste a passo fisso, per lato e per direzione (24-66 gradi dal davanti) si legge la copertura dei capelli dal basso in su: con un'attaccatura sola sotto c'e' pelle
   e sopra ci sono capelli. FUORI POSTO = altezza (mm) di capelli sotto o di pelle sopra la quota che li separa meglio, media sulle direzioni (ciuffi staccati e insenature),
   piu' i GRADINI della linea: quanto la quota salta fra una direzione e le due accanto (differenza seconda, mm).
   Verde: mediana e peggiore bassi; rosso (__CPM_NO_G2158): alti. Soglie dopo la prima misura, scritte in fondo. «Non giudicato» = rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const camp = [35,554,37].map(k => tutti.find(m => num(m) === k));
const srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 500, height: 500 } }); await installCdnRoutes(ctx);
const gira = async rosso => { const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2961 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out.push(await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n };
    const A = S.atl, C = U.rit.cotta.cov8, NA = 21, NP = 64, P0 = S.EY - .005, st = []; let peggio = 0, col = 0;
    for (const s of [-1, 1]) { const v = new Float32Array(NA * NP), q = new Float32Array(NA * NP);
      for (const i of A.lista) { const x = A.pos[i * 3] - S.CX, y = A.pos[i * 3 + 1] - S.CY, z = A.pos[i * 3 + 2] - S.CZ; if (x * s < 0 || A.or[i] > .05 || y / (Math.hypot(x, y, z) || 1) > .86) continue; const a = Math.floor((Math.atan2(Math.abs(x), z) * 180 / Math.PI - 24) / 2), e = Math.floor((A.pos[i * 3 + 1] - P0) / .0025); if (a < 0 || a >= NA || e < 0 || e >= NP) continue; v[e * NA + a] += C[i] / 255; q[e * NA + a]++; }
      let som = 0, n = 0; const h = []; for (let a = 0; a < NA; a++) { const c = []; for (let e = 0; e < NP; e++) if (q[e * NA + a]) c.push(v[e * NA + a] / q[e * NA + a] > .5 * (U.mod.cls === 'R' ? U.mod.dens : 1) ? 1 : 0); if (c.length < 12) continue; let er = c.reduce((t, k) => t + 1 - k, 0), m = er, t = 0; c.forEach((k, j) => { er += k ? 1 : -1; if (er < m) { m = er; t = j + 1; } }); h.push(t); som += m * 2.5; n++; } col += n; let g = 0; for (let a = 1; a < h.length - 1; a++) g += Math.abs(h[a + 1] - 2 * h[a] + h[a - 1]) * 2.5; window.HH=(window.HH||[]);HH.push([n,s,h.join(' ')]);peggio = Math.max(peggio, h.length > 2 ? som / n + g / (h.length - 2) : 0); }
    return { n, cls: U.mod.cls, col, fuori: peggio }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]));
  console.log(rosso?'SENZA2961':'verde',(await p.evaluate(()=>HH.map(x=>x.join(' | ')).join('\n'))));await p.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
const uni = o => { const f = o.filter(x => x.col >= 30).map(x => x.fuori).sort((x, y) => x - y); return { n: f.length, med: f[f.length >> 1], alti: f.filter(x => x > 3).length, max: f[f.length - 1] }; }, v = uni(V.out), r = uni(R.out);
if (process.env.CPM_V) V.out.forEach((o, i) => console.log(o.n, o.cls, o.col, (+o.fuori).toFixed(2), (+R.out[i].fuori).toFixed(2)));
const dire = u => `fuori posto mediana ${u.med.toFixed(2)} mm · peggiore ${u.max.toFixed(2)} · teste oltre 3 mm: ${u.alti} su ${u.n}`;
if (V.err.length || R.err.length || v.n < 36 || r.n < 36) { console.log('NON GIUDICATO = rosso ' + (V.err[0] || R.err[0] || '') + ' ' + v.n + '/' + r.n); process.exit(1); }
console.log(`[tempia-2158] ROSSO (__CPM_NO_G2158): ${dire(r)}`); console.log(`[tempia-2158] VERDE: ${dire(v)}`);
const okV = v.alti <= 2 && v.med <= 2.4, okR = r.alti >= 12;/* misurato: verde 1 testa (678, stempiata piena: punta vera, uguale nei due bracci) e mediana 1,97; rosso 18 teste e mediana 2,93. Una linea naturale inclinata vale gia' circa 2 mm */ console.log(okV ? 'VERDE' : 'ROSSO', '·', okR ? 'rosso come atteso' : 'il rosso NON separa'); process.exit(okV && okR ? 0 : 1);
