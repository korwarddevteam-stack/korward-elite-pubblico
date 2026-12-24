#!/usr/bin/env node
/* [giro 1957 · PO-2184] GUARDIANO: IL DISEGNO DELLA SCENA NON LANCIA ECCEZIONI. Nella 7.999.689 un testimone di collaudo (giro 1999) dentro
   _disegna1525 (src/12, chiamata a ogni render della partita) stava fuori dal suo controllo: lanciava e catturava un'eccezione a ogni render
   e allocava un vettore. Nessun controllo lo vedeva (try/catch muto) e costava 10 ms per fotogramma a CPU x4 (JS in scelta 64 -> 78 ms).
   Banco, corpi accesi, telefono 412x915, highlight gi14 in scelta e poi conclusione forzata: il debugger del browser si ferma su OGNI
   eccezione, anche catturata, e la sonda conta quelle lanciate dentro _disegna1525 (o in una funzione che essa chiama direttamente).
   VERDE: piu' di 20 render osservati e zero eccezioni nel disegno. ROSSO (CPM_ROSSO1957=1): __CPM_NO_G1957 = il codice della 689, il
   guardiano deve contarne almeno una per render. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO1957 === '1', GI = +(process.env.CPM_GI1957 || 14);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let esito = false, rapporto = {};
try {
  const { page } = await apriPartita780(b, port, { name: 'Dis1957' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara: async p => {
    await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_NO_ESIT2112 = 1; if (r) window.__CPM_NO_G1957 = 1; }, ROSSO); } });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), GI);
  await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, GI, { timeout: 90000 }).catch(() => {});
  await sleep(1500);
  const cdp = await page.context().newCDPSession(page);
  const conto = { disegno: 0, altre: 0, dove: {} };
  cdp.on('Debugger.paused', e => { const f = (e.callFrames || []).slice(0, 2).map(c => c.functionName); if (f.includes('_disegna1525')) { conto.disegno++; } else { conto.altre++; const k = f[0] || '(anonima)'; conto.dove[k] = (conto.dove[k] || 0) + 1; } cdp.send('Debugger.resume').catch(() => {}); });
  await cdp.send('Debugger.enable'); await cdp.send('Debugger.setPauseOnExceptions', { state: 'all' });
  const f0 = await page.evaluate(() => { try { return _FR1525; } catch (e) { return -1; } });
  await sleep(5000);
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(0); });
  await sleep(6000);
  await cdp.send('Debugger.setPauseOnExceptions', { state: 'none' }); await cdp.send('Debugger.disable');
  const f1 = await page.evaluate(() => { try { return _FR1525; } catch (e) { return -1; } });
  const render = f1 - f0;
  rapporto = { render, eccezioniNelDisegno: conto.disegno, altreEccezioni: conto.altre, altreDove: Object.entries(conto.dove).sort((a, c) => c[1] - a[1]).slice(0, 5), errori: pe.length };
  esito = ROSSO ? (render > 20 && conto.disegno >= render * 0.5) : (render > 20 && conto.disegno === 0 && pe.length === 0);
} catch (e) { rapporto.errore = String(e.message || e).slice(0, 200); }
console.log(JSON.stringify(rapporto));
console.log(ROSSO ? (esito ? '✅ PASS disegno-1957 rosso: il guardiano vede le eccezioni del disegno della 689' : '❌ FAIL disegno-1957 rosso: col codice della 689 il guardiano non vede niente')
  : (esito ? '✅ PASS disegno-1957: nessuna eccezione nel disegno della scena' : '❌ FAIL disegno-1957: eccezioni nel disegno della scena (o render non osservati)'));
await b.close(); srv.close(); process.exit(esito ? 0 : 1);
