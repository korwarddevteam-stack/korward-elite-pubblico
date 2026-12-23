// [giro 1532 · PO-1759] Fine del prestito: l'avviso «Contratto scaduto! Rinnova o cerca un nuovo club» guardava il contratto del
// prestito (durata 1) e usciva anche quando si rientra al club madre con un contratto valido (scadenza st. 4): a inizio stagione 3,
// in mezzo all'apertura col club madre (trovato giocando una carriera nuova a 412 px). Salvataggio vero: st. 2 sett. 39, in prestito
// all'FC Alanya fino alla st. 3, contratto col club madre fino alla st. 4. Si chiude la stagione dal gancio del banco e si
// raccolgono gli avvisi accodati (__CPM_NOTIFQ223, la sorgente: a schermo escono dopo l'apertura). Verde: nessun «Contratto scaduto» e contractExpired falso. Controllo: lo stesso salvataggio SENZA prestito
// e con contratto di durata 1 deve dare l'avviso (scadenza vera). Rosso CPM_ROSSO=1 (__CPM_NO_G1532): l'avviso falso torna.
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const BASE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1532-fine-prestito.json', import.meta.url)));
const CTRL = JSON.parse(JSON.stringify(BASE)); delete CTRL.player.loan; CTRL.player.contract = { duration: 1, expiresAtSeason: 2, wage: 4372 };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = [];
async function prova(SAVE) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, serviceWorkers: 'block' });
  await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1532 = 1; try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } } catch (e) {}
    window.__AVVISI1532 = []; setInterval(() => { const t = document.body ? document.body.innerText : ''; const m = t.match(/Contratto scaduto! Rinnova[^\n]*/); if (m && !window.__AVVISI1532.includes(m[0])) window.__AVVISI1532.push(m[0]); }, 100); }, [SAVE, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1500);
  const avvio = await page.evaluate(() => { try { return window.__CPM_CAREER.startNewSeason(); } catch (e) { return 'err ' + e.message; } });
  await sleep(7000);
  const r = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { s: p.season, club: p.club && p.club.n, exp: !!p.contractExpired, c: p.contract, avvisi: (window.__CPM_NOTIFQ223 || []).filter(m => /Contratto scaduto! Rinnova/.test(m)) }; });
  await page.close(); return { avvio, ...r };
}
const v = await prova(BASE), c = await prova(CTRL);
await b.close(); srv.close();
console.log(`rientro dal prestito: st. ${v.s} · ${v.club} · contratto fino st. ${v.c && v.c.expiresAtSeason} · scaduto ${v.exp} · avvisi ${JSON.stringify(v.avvisi)}`);
console.log(`controllo (contratto che scade davvero): st. ${c.s} · scaduto ${c.exp} · avvisi ${JSON.stringify(c.avvisi)}`);
if (errori.length) console.log('errori: ' + errori.slice(0, 3).join(' | '));
const ctrlOk = c.s === 3 && c.exp && c.avvisi.length > 0;
const ok = v.s === 3 && !v.exp && v.avvisi.length === 0;
if (!ctrlOk) console.log('controllo NON valido: lo strumento non vede l\'avviso vero');
const esito = ok && ctrlOk && !errori.length;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] contratto-1532: ${esito ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? ((!ok && ctrlOk) ? 0 : 1) : (esito ? 0 : 1));
