// [giro 1541 · PO-1768] Home: la conferma di «Vai al prossimo momento» restava aperta dopo «Avanza settimana». A sett. 36, con la
// partita chiave ormai questa settimana, diceva «0 partite simulate» con il tasto spento e spingeva la card «Gioca» lontano (trovato
// giocando la carriera a 412x915, testo 200%). Salvataggio vero a sett. 35: apro la conferma, poi «Avanza settimana» dal tasto vero:
// a sett. 36 la conferma non c'e' piu' e torna il collegamento «giocala qui sotto». Senza conferma aperta o senza avanzare = non
// giudicato (rosso). Rosso CPM_ROSSO=1 (__CPM_NO_G1541): la conferma resta.
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1541-sett35.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = [];
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage(); await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; window.__CPM_G1253 = 1; window.__CPM_POP224 = 1; if (r) window.__CPM_NO_G1541 = 1;
  document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = 'html{-webkit-text-size-adjust:200%!important;text-size-adjust:200%!important}'; document.head.appendChild(st); });
  try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } } catch (e) {} }, [SAVE, ROSSO]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
const sett = () => page.evaluate(() => { const m = (document.body.innerText || '').match(/Sett\.\s*(\d+)/); return m ? +m[1] : 0; });
let aperta = false, w0 = 0, w1 = 0, m = null;
try { await page.waitForSelector('[data-cpm="salta163-tasto"]', { timeout: 30000 }); await sleep(2000); w0 = await sett();
  await page.evaluate(() => document.querySelector('[data-cpm="salta163-tasto"]').click());
  await page.waitForSelector('[data-cpm="salta163-conferma"]', { timeout: 10000 }); aperta = true;
  await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(q => /avanza settimana/i.test(q.innerText || '')); x.scrollIntoView({ block: 'center' }); x.click(); });
  await page.waitForFunction((w) => { const mm = (document.body.innerText || '').match(/Sett\.\s*(\d+)/); return mm && +mm[1] > w; }, w0, { timeout: 30000 }); await sleep(2500); w1 = await sett();
  m = await page.evaluate(() => ({ conferma: !!document.querySelector('[data-cpm="salta163-conferma"]'), link: !!document.querySelector('[data-g1531="vai"]'), card: !!document.querySelector('[data-cpm="salta163-tasto"]') }));
} catch (e) {}
if (process.env.CPM_FOTO) await page.screenshot({ path: `out/conferma-1541-${ROSSO ? 'rosso' : 'verde'}.png` });
await b.close(); srv.close();
console.log(`sett ${w0} → ${w1} · conferma aperta ${aperta} · dopo ${JSON.stringify(m)}`); if (errori.length) console.log('errori: ' + errori.slice(0, 3).join(' | '));
const giud = !!(aperta && m && w1 > w0);
const ok = giud && !m.conferma && m.card, v = ok && !errori.length;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] conferma-1541: ${giud ? (ok ? 'chiusa al cambio di settimana' : 'resta aperta') : 'NON GIUDICATO'} → ${v ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? ((giud && !ok) ? 0 : 1) : (v ? 0 : 1));
