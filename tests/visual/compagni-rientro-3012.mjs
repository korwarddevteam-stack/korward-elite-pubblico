// [bug carriera 30/12 · career-matrix save-restore S4 W1] Al rientro dal prestito (passaggio di stagione) i tre dello spogliatoio
// restavano quelli del club di PRESTITO; il ricaricamento li riallineava al club madre: nomi diversi fra memoria e salvataggio.
// Salvataggio vero (fixtures/save-1532-fine-prestito.json: st. 2 sett. 39 in prestito all'FC Alanya, club madre FC Cesenate).
// Si chiude la stagione dal gancio del banco, si leggono i compagni, si ricarica la pagina e si rileggono.
// Verde: club madre, stessi nomi prima e dopo il ricaricamento, nessun nome della rosa del prestito.
// Rosso CPM_ROSSO=1 (__CPM_NO_GTMRIE): i nomi cambiano col ricaricamento → il guardiano deve vederlo.
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1532-fine-prestito.json', import.meta.url)));
const PRIMA = (SAVE.player.teammates || []).map(t => t.name);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = [];
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, serviceWorkers: 'block' });
await installCdnRoutes(ctx);
const page = await ctx.newPage(); page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_GTMRIE = 1; try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } } catch (e) {} }, [SAVE, ROSSO]);
const URL_ = `http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
async function entra() {
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1500);
}
const leggi = () => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { s: p.season, club: p.club && p.club.id, tm: (p.teammates || []).map(t => t.name) }; });
await page.goto(URL_, { waitUntil: 'load', timeout: 120000 }); await entra();
const avvio = await page.evaluate(() => { try { return window.__CPM_CAREER.startNewSeason(); } catch (e) { return 'err ' + e.message; } });
await sleep(7000);
const a = await leggi();
await page.reload({ waitUntil: 'load', timeout: 120000 }); await entra(); await sleep(1500);
const d = await leggi();
await ctx.close(); await b.close(); srv.close();
console.log(`avvio ${JSON.stringify(avvio)} · st. ${a.s} club ${a.club} · in memoria ${JSON.stringify(a.tm)} · dopo ricarica ${JSON.stringify(d.tm)} · del prestito ${JSON.stringify(PRIMA)}`);
if (errori.length) console.log('errori: ' + errori.slice(0, 3).join(' | '));
const uguali = JSON.stringify(a.tm) === JSON.stringify(d.tm) && a.tm.length === 3;
const madre = a.s === 3 && a.club === 'ces' && !a.tm.some(n => PRIMA.includes(n));
const banco = a.s === 3 && a.club === 'ces' && !errori.length;
if (!banco) console.log('NON GIUDICATO: il passaggio di stagione non e\' arrivato al club madre o la pagina ha errori');
const ok = banco && uguali && madre;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] compagni-rientro-3012: ${ok ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? ((banco && !uguali) ? 0 : 1) : (ok ? 0 : 1));
