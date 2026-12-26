#!/usr/bin/env node
/* [giro 2964 · PO-3191 «migliora tutti i dettagli 3D»] GUARDIANO: AGLI STEMPIATI I CAPELLI SCURI RESTANO SCURI (banco teste-470.html, cottura vera, due bracci).
   Stempiati neri o castani: la luce mediana della chioma cotta (dove la calotta e' piena, dai lati alla nuca) si confronta con quella dei capelli della figurina, letta
   qui dal file del ritratto senza passare dal gioco: fascia sopra gli orecchi, un quarto piu' scuro dei punti della testa.
   Verde: scarto al massimo 9 su ogni testa. Rosso: almeno 13 su ogni testa. Soglie fissate dopo la misura (verde 0,8-5,5, rosso 15,9-39,4). L'attaccatura non si muove: la copertura dei capelli (cov8) e' identica nei due bracci.
   Controllo: biondi, rossi, grigi e tagli non stempiati identici punto per punto. Rosso __CPM_NO_G2964. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const PELLE = J('../../tools/ritratti/pelle-225.json'), MAN = J('../../assets/portraits/ai/manifest.json');
const PIENE = [336, 812, 29, 572, 930, 80, 455, 650], FERME = [364, 606, 212, 484, 544], camp = [...PIENE, ...FERME].map(n => MAN.find(m => num(m) === n));
const srv = await startServer(), b = await launchBrowser();
const gira = async rosso => { const ctx = await b.newContext({ viewport: { width: 400, height: 400 } }); await installCdnRoutes(ctx); const p = await ctx.newPage(), err = [], out = {}; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2964 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out[num(m)] = await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 30000) await new Promise(r => setTimeout(r, 30));
    const ms = performance.now() - t0, U = c.av.userData.testa470; if (!U || !U.pronta || !U.geo) return null;
    const N = S.S, A = S.atl, t = Object.assign(document.createElement('canvas'), { width: N, height: N }), g = t.getContext('2d'); g.drawImage(U.rit.tex.image, 0, 0, N, N);
    const d = g.getImageData(0, 0, N, N).data, D = []; let h = 7, hc = 7; for (let i = 0; i < d.length; i++) h = (h * 31 + d[i]) >>> 0;
    const me = a => a.sort((p, q) => p - q)[a.length >> 1], C = U.rit.cotta.cov8; for (const i of A.lista) { hc = (hc * 31 + C[i]) >>> 0; if (C[i] < 250 || A.or[i] > .05) continue;
      const x = A.pos[i * 3] - S.CX, y = A.pos[i * 3 + 1] - S.EY, az = Math.atan2(Math.abs(x), A.pos[i * 3 + 2] - S.CZ) * 57.3; if (az > 85 && az < 150 && y > .01 && y < .07) D.push(d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11); }
    const im = new Image(); im.src = file; await im.decode(); const W = 256, k = Object.assign(document.createElement('canvas'), { width: W, height: W }).getContext('2d'); k.drawImage(im, 0, 0, W, W); const z = k.getImageData(0, 0, W, W).data, F = [];
    const lu = i => z[i] * .3 + z[i + 1] * .59 + z[i + 2] * .11; for (let y = Math.round(W * .14); y < W * .30; y++) { let a = 0, e = W - 1; while (a < W && lu((y * W + a) * 4) > 200) a++; while (e > a && lu((y * W + e) * 4) > 200) e--;
      const l = Math.round((e - a) * .07); for (let j = 2; j < l; j++) F.push(lu((y * W + a + j) * 4), lu((y * W + e - j) * 4)); }
    F.sort((p, q) => p - q); return { h, hc, ms: Math.round(ms), punti: D.length, chioma: +me(D).toFixed(1), figurina: +F[F.length >> 2].toFixed(1), foto: F.length }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]);
  await ctx.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
let ok = true; const no = t => { ok = false; return '  <- NO: ' + t; };
for (const e of [...V.err, ...R.err]) console.log(no('errore di pagina ' + e.slice(0, 160)));
for (const n of PIENE) { const v = V.out[n], r = R.out[n]; if (!v || !r || v.punti < 60 || v.foto < 200) { console.log(`  ${n}: NON GIUDICATO ${JSON.stringify([v, r])}`); ok = false; continue; }
  console.log(`  ${n}: chioma ${v.chioma} | rosso ${r.chioma} · figurina ${v.figurina} · attaccatura ${v.hc === r.hc} · ${v.ms}/${r.ms} ms${Math.abs(v.chioma - v.figurina) <= 9 ? '' : no('capelli di un altro colore')}${r.chioma - v.figurina >= 13 ? '' : no('il rosso non separa')}${v.hc === r.hc ? '' : no('l\'attaccatura si e\' mossa')}`); }
for (const n of FERME) { const v = V.out[n], r = R.out[n]; console.log(`  ${n} (controllo): ${v && r && v.h === r.h ? 'identico' : no('e\' cambiato o non e\' pronta')}`); }
console.log((ok ? 'VERDE' : 'ROSSO') + ' capelli-stempiati-2964'); process.exit(ok ? 0 : 1);
