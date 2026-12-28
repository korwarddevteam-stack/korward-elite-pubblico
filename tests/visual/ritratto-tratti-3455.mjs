#!/usr/bin/env node
/* [giro 3455 · PO-3682] GUARDIANO ritratto-tratti-3455 — scontornare un ritratto non ferma la schermata. Pagina del banco, CPU x3: quattro figurine vere, nelle tre forme in cui le usa il gioco
   (tinta unita, maglia a strisce, contorno morbido a tutto schermo), scontornate nei due bracci.
   A: le immagini sono identiche al pixel (stesso PNG). B: il tratto piu' lungo del verde e' al massimo meta' di quello del rosso (__CPM_NO_G3455 = un colpo solo con la sfocatura di prima).
   «Non giudicato» (figurine non arrivate) = rosso. Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium npm run ritratto-tratti-3455 */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); let R, errs = [];
try {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => typeof ritaglia2797 === 'function' && document.getElementById('root').children.length, null, { timeout: 60000 });
  await page.evaluate(() => { _caricaVolti23(); }); await page.waitForFunction(() => !!VOLTI23.idx, null, { timeout: 20000 }); await sleep(1500);
  const cdp = await page.context().newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 3 });
  R = await page.evaluate(async () => {
    const U = ['Marco Ferrara', 'Luca Bianchi', 'Paulo Mendes', 'Tariq Diallo'].map(n => voltoUrl('giocatore', n)).filter(Boolean), F = [['#8e1f33', null, 1], ['#0f3d8c', 'stripes|#f4f1ea', 1], ['#1b7f4b', null, 4]];
    const giro = async rosso => { window.__CPM_NO_G3455 = rosso ? 1 : 0; _RIT2797.clear(); window.__CPM_W3455 = []; const o = []; for (const u of U) for (const f of F) o.push(await ritaglia2797(u, f[0], f[1], f[2])); return { o, w: window.__CPM_W3455.slice() }; };
    await giro(true); await giro(false);/* a freddo i due bracci pagano la traduzione del codice: si misura al secondo giro */
    const v = await giro(false), r = await giro(true); window.__CPM_NO_G3455 = 0; const med = a => a.map(x => x[1]).sort((x, y) => x - y)[a.length >> 1];
    return { n: U.length, img: v.o.filter(Boolean).length, tot: v.o.length, diversi: v.o.filter((x, i) => x !== r.o[i]).length, verde: med(v.w), rosso: med(r.w), tratti: v.w.map(x => x[0]) };
  });
} catch (e) { errs.push(String(e.message || e).slice(0, 200)); }
await b.close(); srv.close(); console.log(JSON.stringify(R || null));
const fails = []; const ok = (c, m) => { if (!c) fails.push(m); console.log((c ? '✓ ' : '✗ ') + m); };
ok(!!R && R.n >= 2 && R.img >= 6, `figurine scontornate: ${R ? R.img + ' su ' + R.tot : 'nessuna'} (almeno 6)`);
ok(!!R && R.diversi === 0, `A immagini identiche al pixel (${R ? R.diversi : '?'} diverse)`);
ok(!!R && R.verde > 0 && R.verde <= 0.5 * R.rosso, `B tratto piu' lungo: verde ${R && R.verde} ms, rosso ${R && R.rosso} ms (<= meta')`);
ok(!errs.length, `nessun errore ${errs[0] || ''}`);
console.log(fails.length ? `\n❌ FAIL ritratto-tratti-3455: ${fails[0]}` : '\n✅ PASS ritratto-tratti-3455'); process.exit(fails.length ? 1 : 0);
