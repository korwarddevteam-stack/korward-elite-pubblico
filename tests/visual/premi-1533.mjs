// [giro 1533 · PO-1760] «Premi della stagione»: il tasto «Vai al bilancio della stagione →» stava in fondo all'elenco dei premi e a
// 412x915, con «Tutti i podi della lega» aperto e i premi europei, finiva oltre la piega (trovato giocando tre stagioni di una carriera
// nuova: la schermata non diceva come uscire). Salvataggio vero, fine st. 3: «Chiudi la stagione» dal tasto vero, «Salta il galà», poi
// si misura il tasto. Verde: tutto dentro lo schermo sia all'apertura sia dopo aver scorso a meta' elenco. Rosso CPM_ROSSO=1 (__CPM_NO_G1533).
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1533-fine-st3.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const errori = [];
const page = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1533 = 1; try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } } catch (e) {} }, [SAVE, ROSSO]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); }); await sleep(1500);
const clic = (re) => page.evaluate((src) => { const R = new RegExp(src, 'i'); const x = [...document.querySelectorAll('button')].reverse().find(q => R.test((q.innerText || '').trim())); if (x) { x.click(); return true; } return false; }, re);
let passi = [];
passi.push(await clic('chiudi la stagione')); await sleep(2500);
for (let k = 0; k < 10 && (await page.evaluate(() => !!document.querySelector('[data-cpm="salta-gala"]') || !/Premi della stagione/.test(document.body.innerText))); k++) { await page.evaluate(() => { const x = document.querySelector('[data-cpm="salta-gala"]'); if (x) x.click(); }); await sleep(1500); }
const galaVia = await page.evaluate(() => !document.querySelector('[data-cpm="salta-gala"]'));
await sleep(1500);
const misura = () => page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(q => /vai al bilancio della stagione/i.test(q.innerText || '') && q.offsetParent); if (!x) return null; const r = x.getBoundingClientRect(); return { top: Math.round(r.top), bot: Math.round(r.bottom), h: innerHeight }; });
const apertura = await misura();
await page.evaluate(() => { const t = [...document.querySelectorAll('button')].find(q => /tutti i podi/i.test(q.innerText || '')); if (t && t.getAttribute('aria-expanded') !== 'true') t.click(); }); await sleep(800);
await page.evaluate(() => { const els = [...document.querySelectorAll('*')].filter(e => e.scrollHeight > e.clientHeight + 40 && /auto|scroll/.test(getComputedStyle(e).overflowY)); const s = els.sort((a, b) => b.scrollHeight - a.scrollHeight)[0] || document.scrollingElement; s.scrollTop = (s.scrollHeight - s.clientHeight) / 2; }); await sleep(800);
const meta = await misura();
if (process.env.CPM_FOTO) await page.screenshot({ path: `out/premi-1533-${ROSSO ? 'rosso' : 'verde'}.png` });
await b.close(); srv.close();
const dentro = m => m && m.top >= 0 && m.bot <= m.h;
const ok = dentro(apertura) && dentro(meta);
console.log(`tasto «Vai al bilancio» · apertura ${JSON.stringify(apertura)} · a meta' elenco ${JSON.stringify(meta)}`);
if (errori.length) console.log('errori: ' + errori.slice(0, 3).join(' | '));
const v = ok && !errori.length && !!apertura && galaVia;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] premi-1533: ${v ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? ((!ok && !!apertura && galaVia) ? 0 : 1) : (v ? 0 : 1));
