#!/usr/bin/env node
/* [giro 3045 · PO-3272] GUARDIANO: MENO PIXEL SOLO QUANDO SERVONO. Banco, highlight in scelta, telefono 384x758 a densita' 2 (partenza 1,5). Il tempo
   del fotogramma e la quota presa dal conto si dichiarano (__CPM_FT547, __CPM_CONTO3045, solo collaudo): il banco non ha un telefono vero.
   A lento per i pixel (10 al secondo, conto 30%): scende fino a 0,75; tornato fluido risale a 1,5.
   B lento per il conto (10 al secondo, conto 90%): resta a 1,5, togliere pixel non aiuterebbe.
   C un po' lento (22 al secondo, conto 30%): si ferma a 1,0 come prima.
   D fluido: nessun passo.
   E il conto vero si misura (fra 0 e 1, maggiore di zero) quando non lo dichiara la sonda.
   F la partita dopo parte dalla definizione lasciata dall'ultima (qui dichiarata 1,0 prima che la scena nasca) e, col telefono fluido, risale.
   Dal giro 3142 gira con __CPM_NO_G3142 (pavimento 0,75 e risalita a 45 al secondo del 3045): il comportamento nuovo lo giudica pixel-3142.
   ROSSO (CPM_ROSSO3045=1, __CPM_NO_G3045): A si ferma a 1,0 e B scende a 1,0, com'era prima; F parte da 1,5. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO3045 === '1', srv = await startServer(), b = await launchBrowser(); let ok = false; const R = {};
try {
  const { page } = await apriPartita780(b, srv.address().port, { name: 'Pixel3045' }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, prepara: p => p.addInitScript(r => { window.__CPM_GLB = false; window.__CPM_PRESENT = 1; window.__CPM_ADATTA547 = 1; window.__CPM_NO_G3216D = 1/* [giro 3216] qui si prova la regola del 547/3045/3142 da sola: il cambio allo stacco e il gradino in su per partita li prova definizione-3216 */; window.__CPM_FT547 = 1 / 60; window.__CPM_CONTO3045 = 0.3; window.__CPM_NO_G3142 = 1; if (r) window.__CPM_NO_G3045 = 1; const iv = setInterval(() => { try { if (_FINE3045) { _FINE3045.pr = 1; clearInterval(iv); } } catch (e) {} }, 5); }, ROSSO) });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.evaluate(() => window.__CPM_FORCE_SIT(50, true)); await page.waitForFunction(() => window.__CPM_PHASE() === 'hl_choose' && window.__CPM_ADA547.n > 5, null, { timeout: 60000 });
  /* si aspetta l'evento (passi fermi per 6 s dopo almeno un tempo minimo), mai un tempo fisso soltanto */
  const prova = async (ft, conto, meta) => { await page.evaluate(([f, c]) => { const A = window.__CPM_ADA547; window.__CPM_FT547 = f; window.__CPM_CONTO3045 = c; A.attesa = 1; A.tSu = -1e9; A.lento = A.fluido = 0; A.ft = f; }, [ft, conto]);
    let u = null, da = Date.now(), t0 = da, m = 9; while (Date.now() - t0 < 30000) { const A = await page.evaluate(() => ({ pr: __CPM_ADA547.pr })); m = Math.min(m, A.pr); if (A.pr !== u) { u = A.pr; da = Date.now(); } if (Date.now() - da > (u === meta ? 2500 : 6000)) break; await sleep(250); } return { fine: u, minimo: m }; };
  R.F = await page.evaluate(() => ({ ripreso: __CPM_ADA547.ripreso || 0 })); Object.assign(R.F, await prova(1 / 60, 0.3, 1.5)); R.D = await prova(1 / 60, 0.3, 1.5); R.A = await prova(0.1, 0.3, 0.75); R.A2 = await prova(1 / 60, 0.3, 1.5); R.B = await prova(0.1, 0.9, 1.5); if (ROSSO) await prova(1 / 60, 0.3, 1.5); R.C = await prova(1 / 22, 0.3, 1.0);
  R.E = await page.evaluate(async () => { window.__CPM_CONTO3045 = null; await new Promise(r => setTimeout(r, 1500)); const A = window.__CPM_ADA547; return { conto: +(A.conto || 0).toFixed(3), js: +(A.js * 1000).toFixed(1), fermato: A.fermato }; }); R.errori = pe;
  const base = R.F.fine === 1.5 && R.F.ripreso === (ROSSO ? 0 : 1) && R.D.fine === 1.5 && R.D.minimo === 1.5 && R.A2.fine === 1.5 && R.C.fine === 1 && !pe.length;
  ok = ROSSO ? base && R.A.fine === 1 && R.B.fine === 1 : base && R.A.fine === 0.75 && R.B.minimo === 1.5 && R.E.fermato > 0 && R.E.js > 0 && R.E.conto > 0;
} catch (e) { R.errore = String(e.message || e).slice(0, 200); }
console.log(JSON.stringify(R)); console.log(`${ok ? '✅ PASS' : '❌ FAIL'} pixel-3045 (${ROSSO ? 'rosso' : 'verde'})`);
await b.close(); srv.close(); process.exit(ok ? 0 : 1);
