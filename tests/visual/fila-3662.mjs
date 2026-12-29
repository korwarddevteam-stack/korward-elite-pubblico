#!/usr/bin/env node
/* [giro 3662 · PO-3889, Antonio 28/12 «il caricamento è molto lento, a volte diversi secondi»] L'ARRIVO AL CLUB NUOVO NON PERDE IL POSTO. La scena di una scelta (quartiere, staff) passava davanti all'arrivo che si
   stava montando e lo buttava a meta' (robot censo-3559 su save-1537: arrivo aperto freddo, 2,5 s). Ora aspetta in fila. Si prova la fila vera con due scene di prova:
     A · arriva la scelta mentre l'arrivo si monta: l'arrivo resta, la scelta e' in fila    B · aperto e chiuso l'arrivo, la scelta si monta    C · l'ufficio (non una scelta) passa davanti come prima
   Uso: npm run fila-3662 · CPM_ROSSO=1 (__CPM_NO_G3662) deve bocciare A. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', ko = [], ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
const srv = await startServer(), b = await launchBrowser(), page = await (await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' })).newPage(); await installCdnRoutes(page); let ec = 1;
try {
  await page.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G3662 = 1; }, ROSSO);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
  const stato = () => page.evaluate(() => ({ monta: [..._PR3441.keys()].sort().join(), fila: [..._CODA3559.keys()].join() })), prepara = k => page.evaluate(k => preparaScena3441(k, React.createElement('div'), 'f'), k);
  await prepara('arrivoclub'); await prepara('scelta'); const A = await stato(); ok('A', A.monta === 'arrivoclub' && A.fila === 'scelta', JSON.stringify(A));
  await page.evaluate(() => { buttaScena3441('arrivoclub'); }); await page.waitForFunction(() => _PR3441.has('scelta'), null, { timeout: 8000 }).catch(() => {}); const B = await stato(); ok('B', B.monta === 'scelta', JSON.stringify(B));
  await page.evaluate(() => { buttaScena3441('scelta'); _CODA3559.clear(); }); await prepara('arrivoclub'); await prepara('ufficio'); const C = await stato(); ok('C', C.monta === 'ufficio' && C.fila === 'arrivoclub', JSON.stringify(C));
  ec = ROSSO ? (ko[0] === 'A' && !ko.includes('C') ? 0 : 1) : ko.length ? 1 : 0;
} catch (e) { console.log('errore della sonda: ' + String(e && e.message || e).slice(0, 300)); }
await b.close(); srv.close(); console.log(`${ec ? 'FAIL' : 'PASS'} [${ROSSO ? 'rosso' : 'verde'}] fila delle scene · falliti: ${ko.join() || 'nessuno'}`); process.exit(ec);
