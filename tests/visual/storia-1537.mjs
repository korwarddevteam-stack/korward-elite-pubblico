// [giro 1537 · PO-1764] presentazione del club nuovo dopo un trasferimento: col testo al 200% le card spingevano «Inizia la tua storia»
// sotto la piega (trovato giocando la carriera a 412x915). Ora il tasto sta in un piede fisso. Salvataggio vero con l'offerta ufficiale
// del FC Leuven aperta: Continua → «Accetta» dal tasto vero → la presentazione: il tasto e' a vista e scoperto (200%). Senza offerta o
// senza schermata = non giudicato (rosso). Rosso CPM_ROSSO=1 (__CPM_NO_G1537): tasto fuori schermo.
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1537-offerta.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = [];
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage(); await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; window.__CPM_G1253 = 1; window.__CPM_POP224 = 1; if (r) window.__CPM_NO_G1537 = window.__CPM_NO_G2646 = 1; /* [giro 2646] senza il riquadro della notizia il tasto starebbe a vista anche da solo */
  document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = 'html{-webkit-text-size-adjust:200%!important;text-size-adjust:200%!important}'; document.head.appendChild(st); });
  try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } } catch (e) {} }, [SAVE, ROSSO]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
let off = false; try { await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /^\s*accetta\b/i.test(x.innerText || '')), null, { timeout: 30000 }); off = true; } catch (e) {}
let m = null;
if (off) { await sleep(800); await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /^\s*accetta\b/i.test(x.innerText || '')).click());
  try { await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /inizia la tua storia/i.test(x.innerText || '')), null, { timeout: 30000 }); await sleep(2500);
    m = await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(q => /inizia la tua storia/i.test(q.innerText || '')); const q = x.getBoundingClientRect();
      const su = (yy) => { const e = document.elementFromPoint(q.left + q.width / 2, yy); return !!(e && x.contains(e)); };
      return { top: Math.round(q.top), bot: Math.round(q.bottom), scoperto: q.bottom <= innerHeight && su(q.top + q.height / 2) && su(q.bottom - 4) }; });
  } catch (e) {} }
if (process.env.CPM_FOTO) await page.screenshot({ path: `out/storia-1537-${ROSSO ? 'rosso' : 'verde'}.png` });
await b.close(); srv.close();
console.log(`offerta ${off} · tasto ${JSON.stringify(m)}`); if (errori.length) console.log('errori: ' + errori.slice(0, 3).join(' | '));
const ok = !!(m && m.scoperto), v = ok && !errori.length;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] storia-1537: ${m ? (ok ? 'a vista' : 'sotto la piega') : 'NON GIUDICATO'} → ${v ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? ((m && !ok) ? 0 : 1) : (v ? 0 : 1));
