// [giro 1544 · PO-1771] Home a 360x640: da INFORTUNATO (o squalificato) nella settimana della partita chiave «Vai al prossimo
// momento» restava spento col motivo «la partita chiave è questa settimana: giocala qui sotto» (giro 1457), ma qui sotto c'era solo
// «Avanza (infortunato)»: la partita si simula da sola e non si gioca. Ora il motivo vale solo se la partita la giochi tu.
// Anche l'anteprima del tasto non annuncia piu' «stop alla partita chiave» di questa settimana.
// Caso A infortunato: tasto acceso. Caso B squalificato: acceso. Caso C sano: resta spento col motivo del 1457 (niente regressione).
// Rosso CPM_ROSSO=1 (__CPM_NO_G1544): A e B spenti.
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const BASE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const INF = { injured: true, injuryWeeks: 3, originalInjuryWeeks: 4, injuryType: 'Stiramento muscolare', injurySeverity: 'medio', returnPenaltyWeeks: 0, justRecovered: false };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = [];
/* [giro 2547] spento, il tasto resta nella pagina ma non si vede: il motivo e' la riga «Salto in pausa: prima gioca questa partita ↑» */
async function caso(patch) {
  const S = { ...BASE, player: { ...BASE.player, ...patch } };
  const ctx = await b.newContext({ viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const page = await ctx.newPage(); await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; window.__CPM_G1253 = 1; window.__CPM_POP224 = 1; if (r) window.__CPM_NO_G1544 = 1;
    try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } } catch (e) {} }, [S, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
  let m = null;
  try { await page.waitForSelector('[data-cpm="salta163-tasto"]', { state: 'attached', timeout: 30000 }); await sleep(4000);
    m = await page.evaluate(() => { const x = document.querySelector('[data-cpm="salta163-tasto"]'); const mo = document.querySelector('[data-cpm="salta163-motivo"]');
      return { spento: !!x.disabled, sotto: (x.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 80), motivo: mo ? (mo.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 80) : '' }; });
  } catch (e) {}
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/infortunio-1544-${Object.keys(patch).length ? (patch.injured ? 'inf' : 'squ') : 'sano'}-${ROSSO ? 'rosso' : 'verde'}.png` });
  await ctx.close(); return m;
}
const A = await caso(INF), B = await caso({ isSuspended: true }), C = await caso({});
await b.close(); srv.close();
console.log(`A infortunato ${JSON.stringify(A)}\nB squalificato ${JSON.stringify(B)}\nC sano ${JSON.stringify(C)}`); if (errori.length) console.log('errori: ' + errori.slice(0, 3).join(' | '));
const giud = A && B && C, cOk = !!(C && C.spento && /giocala|prima gioca questa partita/.test(C.motivo));
const anteprimaOk = giud && !/sett\. 30/.test(A.sotto) && !/sett\. 30/.test(B.sotto);
const ok = giud && !A.spento && !B.spento && cOk && anteprimaOk && !errori.length;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] infortunio-1544: ${giud ? (ok ? 'tasto acceso da infortunato e squalificato, spento da sano' : 'difetto') : 'NON GIUDICATO'} → ${ok ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? ((giud && A.spento && B.spento && cOk) ? 0 : 1) : (ok ? 0 : 1));
