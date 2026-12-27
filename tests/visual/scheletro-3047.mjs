#!/usr/bin/env node
/* [giro 3047 · PO-3274] GUARDIANO: lo scheletro di riposo di un corpo (_riposo1875, regola di gomito e polso) si trova cercando nel corpo stesso, non in
   tutta la scena. Banco, corpi accesi, un highlight e la sua conclusione. Il gioco annota per ogni corpo il tempo della ricerca e se lo scheletro
   e' lo stesso che dava la ricerca dalla radice della scena.
   VERDE: almeno 15 corpi, tutti lo stesso scheletro, meno di 0,6 ms in media a corpo. ROSSO (CPM_ROSSO3047=1, regola spenta): la media sta sopra. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO3047 === '1', GI = 50, srv = await startServer(), b = await launchBrowser(), pe = []; let R = {}, esito = false;
try {
  const { page } = await apriPartita780(b, srv.address().port, { name: 'Scheletro3047' }, { pagina: { viewport: { width: 384, height: 758 } }, prepara: p => p.addInitScript(r => {
    window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_T3047 = []; if (r) window.__CPM_NO_G3047 = 1; }, ROSSO) });
  page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), GI);
  await page.waitForFunction(() => { try { return window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, null, { timeout: 60000 }).catch(() => {});
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(0); });
  await page.waitForFunction(() => window.__CPM_T3047.length >= 15, null, { timeout: 40000 }).catch(() => {}); await sleep(3000);
  const L = await page.evaluate(() => window.__CPM_T3047); const ms = L.reduce((a, x) => a + x[0], 0);
  R = { corpi: L.length, trovati: L.filter(x => x[2]).length, diversi: L.filter(x => !x[1]).length, msTot: +ms.toFixed(1), msCorpo: +(ms / Math.max(1, L.length)).toFixed(3), msMax: +Math.max(0, ...L.map(x => x[0])).toFixed(2), errori: pe };
  const basta = R.corpi >= 15 && R.trovati >= 15 && !R.diversi && !pe.length; esito = basta && (ROSSO ? R.msCorpo > 0.6 : R.msCorpo <= 0.6);
} catch (e) { R.errore = String(e.message || e).slice(0, 200); }
console.log(JSON.stringify(R)); console.log(`${esito ? '✅ PASS' : '❌ FAIL'} scheletro-3047 (${ROSSO ? 'rosso' : 'verde'})`);
await b.close(); srv.close(); process.exit(esito ? 0 : 1);
