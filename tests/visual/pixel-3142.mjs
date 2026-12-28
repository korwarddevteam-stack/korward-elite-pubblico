#!/usr/bin/env node
/* [giro 3142 · PO-3369] GUARDIANO: LA DEFINIZIONE NON SCENDE SOTTO 1,0 E TORNA SU A 30 AL SECONDO. Antonio 27/12 «Sbaglio o la qualita' del 3d e' minore
   e piu' scattosa?» (foto dell'inno, 3D a ~260-300 punti su 412 = gradino 0,75 del giro 3045, che poi non risaliva: la risalita voleva 45 al secondo).
   Stesso banco del giro 3045 (highlight in scelta, telefono 384x758 a densita' 2, partenza 1,5, tempo del fotogramma e quota del conto dichiarati;
   la partita parte dalla definizione 1,0 lasciata da una partita prima, come sul telefono).
   S0 telefono da 35 al secondo: risale da 1,0 a 1,5.
   A lento per i pixel (10 al secondo, conto 30%): scende ma non sotto 1,0.
   S  di nuovo 35 al secondo: torna a 1,5.
   ROSSO (CPM_ROSSO3142=1, __CPM_NO_G3142 = la 768): S0 resta a 1,0, A scende a 0,75, S resta a 0,75. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO3142 === '1', srv = await startServer(), b = await launchBrowser(); let ok = false; const R = {};
try {
  const { page } = await apriPartita780(b, srv.address().port, { name: 'Pixel3142' }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, prepara: p => p.addInitScript(r => { window.__CPM_GLB = false; window.__CPM_PRESENT = 1; window.__CPM_ADATTA547 = 1; window.__CPM_NO_G3216D = 1/* [giro 3216] qui si prova la regola del 547/3045/3142 da sola: il cambio allo stacco e il gradino in su per partita li prova definizione-3216 */; window.__CPM_FT547 = 1 / 60; window.__CPM_CONTO3045 = 0.3; if (r) window.__CPM_NO_G3142 = 1; const iv = setInterval(() => { try { if (_FINE3045) { _FINE3045.pr = 1; clearInterval(iv); } } catch (e) {} }, 5); }, ROSSO) });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.evaluate(() => window.__CPM_FORCE_SIT(50, true)); await page.waitForFunction(() => window.__CPM_PHASE() === 'hl_choose' && window.__CPM_ADA547.n > 5, null, { timeout: 60000 });
  /* si aspetta l'evento (passi fermi per 6 s dopo almeno un tempo minimo), mai un tempo fisso soltanto */
  const prova = async (ft, conto, meta) => { await page.evaluate(([f, c]) => { const A = window.__CPM_ADA547; window.__CPM_FT547 = f; window.__CPM_CONTO3045 = c; A.attesa = 1; A.tSu = -1e9; A.lento = A.fluido = 0; A.ft = f; }, [ft, conto]);
    let u = null, da = Date.now(), t0 = da, m = 9; while (Date.now() - t0 < 30000) { const A = await page.evaluate(() => ({ pr: __CPM_ADA547.pr })); m = Math.min(m, A.pr); if (A.pr !== u) { u = A.pr; da = Date.now(); } if (Date.now() - da > (u === meta ? 2500 : 6000)) break; await sleep(250); } return { fine: u, minimo: m }; };
  R.S0 = await prova(1 / 35, 0.3, 1.5); R.A = await prova(0.1, 0.3, 1.0); R.S = await prova(1 / 35, 0.3, 1.5); R.errori = pe;
  ok = !pe.length && (ROSSO ? R.S0.fine === 1 && R.A.fine === 0.75 && R.S.fine === 0.75 : R.S0.fine === 1.5 && R.A.minimo === 1 && R.A.fine === 1 && R.S.fine === 1.5);
} catch (e) { R.errore = String(e.message || e).slice(0, 200); }
console.log(JSON.stringify(R)); console.log(`${ok ? '✅ PASS' : '❌ FAIL'} pixel-3142 (${ROSSO ? 'rosso' : 'verde'})`);
await b.close(); srv.close(); process.exit(ok ? 0 : 1);
