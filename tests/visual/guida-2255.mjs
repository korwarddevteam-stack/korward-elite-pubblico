#!/usr/bin/env node
/* [giro 2255 · PO-2482] GUARDIANO guida-2255 — dopo le offerte la guida del primo giorno chiede al massimo 4 «Avanti».
   Legge TUTORIAL_STEPS dalla pagina (come guida-1640) e conta le schede: verde = 4, ognuna entro 240 caratteri, e i nomi dei tasti
   che servono il primo giorno ci sono tutti. Con --rosso si arma window.__CPM_NO_G2255 (le 8 schede del giro 1365): il guardiano DEVE
   vedere il difetto. Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node guida-2255.mjs [--rosso] */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso');
const TASTI = ['Avvia Stagione', 'Vivi la Settimana', 'Avanza Settimana', 'Gioca solo i momenti salienti', 'Simula e avanza la settimana', 'Vai al prossimo momento'];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(page);
await page.addInitScript(r => { if (r) window.__CPM_NO_G2255 = 1; }, ROSSO);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => typeof TUTORIAL_STEPS !== 'undefined', null, { timeout: 90000 });
const passi = await page.evaluate(() => TUTORIAL_STEPS.map(s => s.text));
await b.close(); srv.close();
const tutto = passi.join(' '); const mot = [];
if (passi.length > 4) mot.push(`${passi.length} schede (tetto 4)`);
passi.forEach((t, i) => { if (t.length > 240) mot.push(`scheda ${i + 1}: ${t.length} caratteri`); });
for (const t of TASTI) if (!tutto.includes(t)) mot.push(`manca «${t}»`);
console.log(`${ROSSO ? 'rosso' : 'verde'}: schede ${passi.length} · caratteri ${passi.map(t => t.length).join('/')}`);
if (ROSSO) { console.log(mot.length ? '✅ guida-2255 --rosso: il difetto si vede (' + mot.join(' · ') + ')' : '❌ guida-2255 --rosso: cieco'); process.exit(mot.length ? 0 : 1); }
console.log(mot.length ? '❌ guida-2255: ' + mot.join(' · ') : '✅ guida-2255: 4 schede corte, nessun tasto del primo giorno perso');
process.exit(mot.length ? 1 : 0);
