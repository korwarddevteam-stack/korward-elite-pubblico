// [giro 1543 · PO-1770] Home, conferma di «Vai al prossimo momento»: col testo al 200% la spiegazione spingeva «Simula fino alla
// sett. N» sotto la striscia in basso (trovato giocando la carriera a 412x915, inizio stagione 6). Ora i tasti della conferma restano
// attaccati al fondo visibile. Salvataggio vero: tocco il tasto del salto, il tasto «Simula fino…» e' a vista e scoperto. Senza
// conferma = non giudicato (rosso). Rosso CPM_ROSSO=1 (__CPM_NO_G1543): tasto coperto.
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1543-inizio-st6.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = [];
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage(); await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; window.__CPM_G1253 = 1; window.__CPM_POP224 = 1; if (r) window.__CPM_NO_G1543 = 1;
  document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = 'html{-webkit-text-size-adjust:200%!important;text-size-adjust:200%!important}'; document.head.appendChild(st); });
  try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } } catch (e) {} }, [SAVE, ROSSO]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
let m = null;
try { await page.waitForSelector('[data-cpm="salta163-tasto"]:not([disabled])', { timeout: 30000 }); await sleep(2000);
  await page.evaluate(() => document.querySelector('[data-cpm="salta163-tasto"]').click());
  await page.waitForSelector('[data-cpm="salta163-vai"]', { timeout: 10000 }); await sleep(1500);
  m = await page.evaluate(() => { const x = document.querySelector('[data-cpm="salta163-vai"]'); const q = x.getBoundingClientRect();
    const su = (yy) => { const e = document.elementFromPoint(q.left + q.width / 2, yy); return !!(e && x.contains(e)); };
    return { top: Math.round(q.top), bot: Math.round(q.bottom), testo: (x.innerText || '').replace(/\s+/g, ' ').trim(), scoperto: q.bottom <= innerHeight && su(q.top + q.height / 2) && su(q.bottom - 4) }; });
} catch (e) {}
if (process.env.CPM_FOTO) await page.screenshot({ path: `out/piede-1543-${ROSSO ? 'rosso' : 'verde'}.png` });
await b.close(); srv.close();
console.log(`tasto ${JSON.stringify(m)}`); if (errori.length) console.log('errori: ' + errori.slice(0, 3).join(' | '));
const ok = !!(m && m.scoperto), v = ok && !errori.length;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] piede-1543: ${m ? (ok ? 'a vista' : 'coperto') : 'NON GIUDICATO'} → ${v ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? ((m && !ok) ? 0 : 1) : (v ? 0 : 1));
