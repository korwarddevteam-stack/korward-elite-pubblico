#!/usr/bin/env node
/* [giro 2360 · PO-2587 «migliora tutti i dettagli 3D»] GUARDIANO: I CAPELLI GIRANO ATTORNO ALL'ORECCHIO (banco teste-470.html, cottura vera, due bracci).
   Quattordici figurine non rasate e tre rasate. Sulla maschera dei capelli cotta (cov8), quota di punti coperti in tre riquadri vuoti prima del giro:
   1) sopra il padiglione: 94-108 gradi, 8-11 mm sopra gli occhi; 2) dietro il padiglione: 112-116 gradi, 4-12 mm sotto; pieni di capelli (verde: ogni testa >= 75 %; rosso: mediana <= 25 %).
   3) sotto il lobo, sul collo (100-112 gradi, 55-75 mm sotto): resta pelle (<= 2 % in ogni testa).
   «Non giudicato» (teste non cotte, punti non letti, errori di pagina) = rosso. Il braccio rosso e' __CPM_NO_G2360.
   Attenzione: il banco legge src/16 direttamente, non la pagina composta. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const NR = [25, 162, 197, 237, 257, 295, 435, 476, 554, 607, 668, 709, 766, 807], RAS = [45, 480, 797], camp = [...NR, ...RAS].map(n => tutti.find(m => num(m) === n)).filter(Boolean);
const srv = await startServer(), b = await launchBrowser();
const gira = async rosso => { const ctx = await b.newContext({ viewport: { width: 500, height: 500 } }); await installCdnRoutes(ctx); const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2360 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out.push(await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n };
    const A = S.atl, C = U.rit.cotta.cov8, Z = [[94, 108, .008, .011], [112.5, 116, -.012, -.004], [100, 112, -.075, -.055]], H = [0, 0, 0], K = [0, 0, 0];
    for (const i of A.lista) { const h = A.pos[i * 3 + 1] - S.EY; if (A.or[i] > .05) continue; const az = Math.atan2(Math.abs(A.pos[i * 3] - S.CX), A.pos[i * 3 + 2] - S.CZ) * 180 / Math.PI; Z.forEach((q, z) => { if (az >= q[0] && az < q[1] && h >= q[2] && h < q[3]) { K[z]++; if (C[i] > 128) H[z]++; } }); }
    return { n, q: H.map((h, k) => h / Math.max(1, K[k]) * 100), letti: Math.min(...K) }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]));
  await ctx.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
if (process.env.CPM_V) V.out.forEach((o, i) => console.log(o.n, (o.q || []).map(x => x.toFixed(0)).join(' '), '|', (R.out[i].q || []).map(x => x.toFixed(0)).join(' '), '| letti', o.letti));
const uni = o => { const a = o.filter(x => x.letti >= 20), col = k => a.map(x => x.q[k]).sort((p, q) => p - q); return { n: a.length, min: [0, 1].map(k => col(k)[0]), med: [0, 1].map(k => col(k)[a.length >> 1]), collo: col(2).pop() }; }, v = uni(V.out), r = uni(R.out), f = x => (+x).toFixed(0);
for (const [k, u] of [['ROSSO (__CPM_NO_G2360)', r], ['VERDE', v]]) console.log(`[orecchio-2360] ${k}: coperto sopra mediana ${f(u.med[0])} % minimo ${f(u.min[0])} · dietro mediana ${f(u.med[1])} % minimo ${f(u.min[1])} · collo massimo ${f(u.collo)} % (${u.n} teste)`);
if (V.err.length || R.err.length || v.n < 17 || r.n < 17) { console.log('NON GIUDICATO = rosso ' + (V.err[0] || R.err[0] || '')); process.exit(1); }
const okV = v.min.every(x => x >= 75) && v.collo <= 2, okR = r.med.every(x => x <= 25); console.log(okV ? 'VERDE' : 'ROSSO', '·', okR ? 'rosso come atteso' : 'il rosso NON separa'); process.exit(okV && okR ? 0 : 1);
