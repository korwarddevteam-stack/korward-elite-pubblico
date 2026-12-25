#!/usr/bin/env node
/* [giro 2160 · PO-2387 «migliora tutti i dettagli 3D»] GUARDIANO: SOTTO LA MANDIBOLA NIENTE TRATTINO NERO (banco teste-470.html, cottura vera, due bracci).
   Su 40 teste a passo fisso (giudicate quelle senza barba di lato: sulla barba piena la fascia finisce sul bordo della barba), di lato al mento (24-60 mm dal centro), nella fascia dove finisce il ritratto (da 4 mm sotto a 6 sopra il contorno del mento):
   quota di punti con luce sotto 0,72 volte quella della pelle (o della barba) appena sotto, 6-14 mm piu' in basso, alla stessa distanza dal centro.
   Soglie scritte dopo la prima misura, in fondo. «Non giudicato» (teste non cotte, pochi casi, errori di pagina) = rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const camp = tutti.filter((_, i) => i % Math.floor(tutti.length / 40) === 7).slice(0, 40);
const srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 500, height: 500 } }); await installCdnRoutes(ctx);
const gira = async rosso => { const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2160 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out.push(await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n }; const barba = !!U.rit.riga[10];
    const N = S.S, A = S.atl, C = U.rit.cotta.cov8, pe = U.rit.pe, t = Object.assign(document.createElement('canvas'), { width: N, height: N }), g = t.getContext('2d'); g.drawImage(U.rit.tex.image, 0, 0, N, N); const d = g.getImageData(0, 0, N, N).data;
    const sotto = Array.from({ length: 24 }, () => []), zona = []; for (const i of A.lista) { const x = A.pos[i * 3] - S.CX, y = A.pos[i * 3 + 1] - S.MENTO, z = A.pos[i * 3 + 2] - S.CZ, ax = Math.abs(x); if (z < 0 || ax < .024 || ax > .06 || y < -.014 || y > .006) continue; const L = d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11, k = Math.floor((ax - .024) / .003) + (x > 0 ? 12 : 0);
      if (y < -.006) sotto[k] && sotto[k].push(L); else if (y > -.004) zona.push([k, L]); }
    const rif = sotto.map(v => v.length > 5 ? v.sort((p, q) => p - q)[v.length >> 1] : 0), buoni = zona.filter(v => rif[v[0]] > 0);
    return { n, barba, tot: buoni.length, grigio: 100 * buoni.filter(v => v[1] < rif[v[0]] * .72).length / Math.max(1, buoni.length) }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]));
  await p.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
const uni = o => { const f = o.filter(x => !x.barba && x.tot > 150).map(x => x.grigio).sort((x, y) => x - y); return { n: f.length, media: f.reduce((a, b) => a + b, 0) / f.length, max: f[f.length - 1], alti: f.filter(x => x > 2.2).length }; }, v = uni(V.out), r = uni(R.out);
if (process.env.CPM_V) V.out.forEach((o, i) => console.log(o.n, o.barba, (+o.grigio).toFixed(2), (+R.out[i].grigio).toFixed(2)));
const dire = u => `punti neri sotto la mandibola ${u.media.toFixed(2)} % in media · peggiore ${u.max.toFixed(1)} % · teste oltre 2,2 %: ${u.alti} su ${u.n}`;
if (V.err.length || R.err.length || v.n < 22 || r.n < 22) { console.log('NON GIUDICATO = rosso ' + (V.err[0] || R.err[0] || '') + ' ' + v.n + '/' + r.n); process.exit(1); }
console.log(`[mandibola-2160] ROSSO (__CPM_NO_G2160): ${dire(r)}`); console.log(`[mandibola-2160] VERDE: ${dire(v)}`);
const okV = v.alti <= 5 && v.media <= 2, okR = r.alti >= 14 && r.media >= 3.5; /* misurato su 25 teste: verde 3 (pizzetti), rosso 17 */ console.log(okV ? 'VERDE' : 'ROSSO', '·', okR ? 'rosso come atteso' : 'il rosso NON separa'); process.exit(okV && okR ? 0 : 1);
