#!/usr/bin/env node
/* [giro 2161 · PO-2388 «migliora tutti i dettagli 3D»] GUARDIANO: IL BORDO DELLA BARBA SEGUE LA MANDIBOLA (banco teste-470.html, cottura vera, due bracci).
   Teste con la barba di lato, su 60 a passo fisso. SPIGOLO: sotto l'angolo della mandibola (80-98 gradi, da 6 mm sotto a 14 sopra la quota del mento) quota di punti
   scuri (luce sotto 0,75 volte la pelle del collo dietro, 108-125 gradi). BARBA: sulla guancia (56-70 gradi, attorno alla bocca) la barba deve restare: stessa quota nei due bracci.
   Soglie scritte dopo la prima misura, in fondo. «Non giudicato» (teste non cotte, pochi casi, errori di pagina) = rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const camp = tutti.filter((_, i) => i % Math.floor(tutti.length / 60) === 7).slice(0, 60);
const srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 500, height: 500 } }); await installCdnRoutes(ctx);
const gira = async rosso => { const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2161 = window.__CPM_NO_G2963 = 1;/* il 2963 ridipinge la stessa zona */ }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out.push(await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n }; const barba = !!U.rit.riga[10];
    const N = S.S, A = S.atl, C = U.rit.cotta.cov8, pe = U.rit.pe, t = Object.assign(document.createElement('canvas'), { width: N, height: N }), g = t.getContext('2d'); g.drawImage(U.rit.tex.image, 0, 0, N, N); const d = g.getImageData(0, 0, N, N).data;
    const collo = [], spig = [], gua = []; for (const i of A.lista) { const x = A.pos[i * 3] - S.CX, y = A.pos[i * 3 + 1], z = A.pos[i * 3 + 2] - S.CZ; if (A.or[i] > .05 || C[i] > 12) continue; const az = Math.atan2(Math.abs(x), z) * 180 / Math.PI, m = y - S.MENTO, L = d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11;
      if (m > -.006 && m < .014) { if (az > 108 && az < 125) collo.push(L); else if (az > 80 && az < 98) spig.push(L); } if (az > 56 && az < 70 && Math.abs(y - S.MY + .008) < .010) gua.push(L); }
    const l0 = collo.sort((p, q) => p - q)[collo.length >> 1], quota = v => 100 * v.filter(L => L < l0 * .75).length / Math.max(1, v.length);
    return { n, barba, tot: Math.min(collo.length, spig.length, gua.length), grigio: quota(spig), gua: quota(gua) }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]));
  await p.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
const uni = o => { const f = o.filter(x => x.barba && x.tot > 100 && x.gua > 50), m = k => f.reduce((a, x) => a + x[k], 0) / f.length; return { n: f.length, spig: m('grigio'), max: Math.max(...f.map(x => x.grigio)), gua: m('gua') }; }, v = uni(V.out), r = uni(R.out);
if (process.env.CPM_V) V.out.forEach((o, i) => o.barba && console.log(o.n, o.tot, 'spigolo', o.grigio.toFixed(1), R.out[i].grigio.toFixed(1), 'guancia', o.gua.toFixed(1), R.out[i].gua.toFixed(1)));
const dire = u => `barba dipinta sotto l'angolo della mandibola ${u.spig.toFixed(1)} % in media (peggiore ${u.max.toFixed(1)}) · barba sulla guancia ${u.gua.toFixed(1)} % · ${u.n} teste`;
if (V.err.length || R.err.length || v.n < 8 || r.n < 8) { console.log('NON GIUDICATO = rosso ' + (V.err[0] || R.err[0] || '') + ' ' + v.n + '/' + r.n); process.exit(1); }
console.log(`[barba-bordo-2161] ROSSO (__CPM_NO_G2161): ${dire(r)}`); console.log(`[barba-bordo-2161] VERDE: ${dire(v)}`);
const okV = v.spig <= 5 && v.gua >= r.gua - 5, okR = r.spig >= 25; /* misurato su 17 teste: verde 2,5 %, rosso 35,9 % */ console.log(okV ? 'VERDE' : 'ROSSO', '·', okR ? 'rosso come atteso' : 'il rosso NON separa'); process.exit(okV && okR ? 0 : 1);
