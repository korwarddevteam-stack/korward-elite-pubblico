#!/usr/bin/env node
/* [giro 2963 · PO-3190 «migliora tutti i dettagli 3D»] GUARDIANO: DI LATO LA BARBA RESTA FOLTA E DEL SUO COLORE (banco teste-470.html, cottura vera, due bracci).
   Barbe piene: la luce mediana (rapporto con la pelle) davanti all'orecchio (62-80 gradi, da 5 a 30 mm sopra la bocca) si confronta con quella della barba
   che il ritratto mostra davanti (20-42 gradi, da 4 a 20 mm sotto la bocca): «folta» = quanto scuro resta di lato, in percento di quello davanti.
   Verde: almeno 71 % su ogni testa e almeno 12 punti sopra il rosso. Rosso: al massimo 68 % su almeno cinque teste su sei. Soglie fissate dopo la misura (verde 74-86, rosso 55-65; basetta-620 vuole la basetta un po' piu' chiara della guancia).
   Controllo: rasati, baffi e pizzetti identici nei due bracci punto per punto. Rosso __CPM_NO_G2963. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const PELLE = J('../../tools/ritratti/pelle-225.json'), MAN = J('../../assets/portraits/ai/manifest.json');
const PIENE = [37, 975, 228, 312, 336, 286], FERME = [872, 484, 544, 809], camp = [...PIENE, ...FERME].map(n => MAN.find(m => num(m) === n));
const srv = await startServer(), b = await launchBrowser();
const gira = async rosso => { const ctx = await b.newContext({ viewport: { width: 400, height: 400 } }); await installCdnRoutes(ctx); const p = await ctx.newPage(), err = [], out = {}; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2963 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out[num(m)] = await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 30000) await new Promise(r => setTimeout(r, 30));
    const ms = performance.now() - t0, U = c.av.userData.testa470; if (!U || !U.pronta || !U.geo) return null;
    const N = S.S, A = S.atl, t = Object.assign(document.createElement('canvas'), { width: N, height: N }), g = t.getContext('2d'); g.drawImage(U.rit.tex.image, 0, 0, N, N);
    const d = g.getImageData(0, 0, N, N).data, pe = U.rit.pm488 || U.rit.pe, D = [], F = [], C = []; let h = 7; for (let i = 0; i < d.length; i++) h = (h * 31 + d[i]) >>> 0;
    const me = a => a.sort((p, q) => p - q)[a.length >> 1], v = i => (d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11) / (pe[0] * .3 + pe[1] * .59 + pe[2] * .11), rb = i => (d[i * 4] / Math.max(1, d[i * 4 + 2])) / (pe[0] / Math.max(1, pe[2]));
    for (const i of A.lista) { if (A.or[i] > .05) continue; const x = A.pos[i * 3] - S.CX, y = A.pos[i * 3 + 1] - S.MY, az = Math.atan2(Math.abs(x), A.pos[i * 3 + 2] - S.CZ) * 57.3;
      if (az > 62 && az < 80 && y > .005 && y < .030) { D.push(v(i)); C.push(rb(i)); } else if (az > 20 && az < 42 && y < -.004 && y > -.020) F.push(v(i)); }
    return { h, ms: Math.round(ms), punti: Math.min(D.length, F.length), lato: +me(D).toFixed(3), davanti: +me(F).toFixed(3), rb: +me(C).toFixed(2) }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]);
  await ctx.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
const q = o => 100 * (1 - o.lato) / (1 - o.davanti); const VERDE_MIN = 71, ROSSO_MAX = 68; let ok = true, basse = 0; const no = t => { ok = false; return '  <- NO: ' + t; };
for (const e of [...V.err, ...R.err]) console.log(no('errore di pagina ' + e.slice(0, 160)));
for (const n of PIENE) { const v = V.out[n], r = R.out[n]; if (!v || !r || v.punti < 60) { console.log(`  ${n}: NON GIUDICATO ${JSON.stringify([v, r])}`); ok = false; continue; }
  const a = q(v), z = q(r); if (z <= ROSSO_MAX) basse++; console.log(`  ${n}: folta ${a.toFixed(0)} % | rosso ${z.toFixed(0)} % · luce davanti ${v.davanti} lato ${v.lato}/${r.lato} · arancio ${v.rb}/${r.rb} · ${v.ms}/${r.ms} ms${a >= VERDE_MIN && a - z >= 12 ? '' : no('barba rada di lato')}`); }
for (const n of FERME) { const v = V.out[n], r = R.out[n]; console.log(`  ${n} (controllo): ${v && r && v.h === r.h ? 'identico' : no('e\' cambiato o non e\' pronta')}`); }
if (basse < 5) console.log(no('il rosso non separa'));
console.log((ok ? 'VERDE' : 'ROSSO') + ' barba-lato-2963'); process.exit(ok ? 0 : 1);
