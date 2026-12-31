// [giro 1574 · PO-1801] i suggerimenti del primo giorno (giro 929) si chiudono anche col tasto Indietro e da tastiera.
// Prima «Tocca per continuare» era un testo: la regola Indietro del giro 1570 vedeva una finestra senza tasti, diceva «Scegli una
// risposta per chiudere la finestra» e lasciava il tester nuovo fermo sul suo primo suggerimento. Ora e' un tasto vero.
// Verde: compare «veloce» in Home (telefono 412x915), «Tocca per continuare» e' un <button> alto >= 44 px, Indietro (__CPM_BACK_APP
// come lo chiama il guardiano del giro 120) risponde 'handled' e la nuvoletta sparisce ed e' segnata nel salvataggio.
// Rosso CPM_ROSSO=1 (__CPM_NO_G1574): niente tasto, Indietro risponde 'stay' e la nuvoletta resta.
import { apriCarriera166, apriPrompt166, sleep } from './lib/partita-166.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const ROSSO = process.env.CPM_ROSSO === '1';
const init = { __CPM_TIP929: 1, __CPM_APP_TWA: true, ...(ROSSO ? { __CPM_NO_G1574: 1 } : {}) };
const { page, b, srv, errs } = await apriCarriera166({ init, nome: 'Collaudo Indietro Primo Giorno', mobile: true, patch: { suggerimenti929: {}, weekLived: false } });
let r = {};
try {
  await sleep(1500);
  await apriPrompt166(page);
  await page.evaluate(() => window.__CPM_CAREER.patch({ weekLived: true })); await sleep(1500);
  await page.evaluate(() => window.__CPM_CAREER.dismiss());
  const t0 = Date.now(); while (Date.now() - t0 < 8000 && !(await page.$('[data-cpm="sugg929"]'))) await sleep(150);
  r.tip = await page.evaluate(() => { const e = document.querySelector('[data-cpm="sugg929"]'); if (!e) return null; const c = e.querySelector('[data-cpm="sugg929-chiudi"]'); const q = c.getBoundingClientRect(); return { k: e.getAttribute('data-sugg929'), tag: c.tagName, h: Math.round(q.height) }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${process.env.CPM_FOTO}/sugg-1574-${ROSSO ? 'rosso' : 'verde'}.png` });
  r.back = await page.evaluate(() => { try { return window.__CPM_BACK_APP(); } catch (e) { return 'errore ' + e.message; } });
  await sleep(600);
  r.dopo = await page.evaluate(() => !!document.querySelector('[data-cpm="sugg929"]'));
  r.salvata = await page.evaluate(() => { try { return (window.__CPM_CAREER.snapshot().suggerimenti929 || {}).veloce === true; } catch (e) { return null; } });
} catch (e) { r.err = String(e.message).slice(0, 140); }
await b.close(); srv.close();
console.log(JSON.stringify(r)); if (errs && errs.length) console.log('errori: ' + errs.slice(0, 3).join(' | '));
const giud = !!(r.tip && r.tip.k);
const verde = giud && r.tip.tag === 'BUTTON' && r.tip.h >= 44 && r.back === 'handled' && r.dopo === false && r.salvata === true;
const vecchio = giud && r.tip.tag !== 'BUTTON' && (r.back === 'stay' || r.back === 'handled'/* [giro 4069] ora si apre la domanda «Vuoi uscire?», il suggerimento resta */) && r.dopo === true;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] sugg-1574: ${giud ? (verde ? 'Indietro chiude il suggerimento' : vecchio ? 'Indietro NON chiude il suggerimento' : 'altro: ' + JSON.stringify(r)) : 'non giudicato (nessun suggerimento)'}`);
process.exit(ROSSO ? (vecchio ? 0 : 1) : (verde && !(errs && errs.length) ? 0 : 1));
