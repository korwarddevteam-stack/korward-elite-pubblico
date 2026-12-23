#!/usr/bin/env node
/* [giro 1529 · PO-1756] SONDA (non guardiano): fine stagione, quanto aspetta «Inizia Stagione» e perche'.
   Salvataggio vero fine st. 3 (fixtures/save-1533-fine-st3.json), 412x915: «Chiudi la stagione», salta il galà, «Vai al bilancio».
   Per fotogramma: avvisi accodati (__CPM_NOTIFQ223) e mostrati (__CPM_TOAST223), stato del tasto (attesa = «Riepilogo in corso…»),
   buchi fra due fotogrammi oltre 150 ms (calcolo). Tempi in secondi dal tocco su «Vai al bilancio».
   CPU=4 processore rallentato; EXTRA=n accoda n avvisi di prova prima del bilancio (fa vedere la regola con piu' avvisi). */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1533-fine-st3.json', import.meta.url)));
const CPU = +(process.env.CPU || 1);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
await installCdnRoutes(page); const errori = []; page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
await page.addInitScript(([s]) => { window.__CPM_GLB = false; try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } } catch (e) {}
  window.__L = []; let last = performance.now(), prevB = null, nq = 0, nt = 0;
  const f = () => { const t = performance.now(); const g = t - last; last = t;
    if (g > 150) window.__L.push(['buco', Math.round(t), Math.round(g)]);
    const q = (window.__CPM_NOTIFQ223 || []), to = (window.__CPM_TOAST223 || []);
    while (nq < q.length) { window.__L.push(['accoda', Math.round(t), q[nq]]); nq++; }
    while (nt < to.length) { window.__L.push(['mostra', Math.round(t), to[nt]]); nt++; }
    const bt = [...document.querySelectorAll('button')].find(x => /Inizia Stagione|Riepilogo in corso|giorno dell'addio/.test(x.textContent || ''));
    const s = bt ? (bt.disabled ? 'attesa' : 'pronto') : null; if (s !== prevB) { window.__L.push(['tasto', Math.round(t), s]); prevB = s; }
    requestAnimationFrame(f); }; requestAnimationFrame(f); }, [SAVE]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); }); await sleep(1500);
if (CPU > 1) { const cdp = await page.context().newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); }
const clic = (re) => page.evaluate((src) => { const R = new RegExp(src, 'i'); const x = [...document.querySelectorAll('button')].reverse().find(q => R.test((q.innerText || '').trim()) && q.offsetParent); if (x) { x.click(); return true; } return false; }, re);
const T0 = await page.evaluate(() => performance.now()); await clic('chiudi la stagione'); await sleep(2500);
for (let k = 0; k < 10 && (await page.evaluate(() => !!document.querySelector('[data-cpm="salta-gala"]') || !/Premi della stagione/.test(document.body.innerText))); k++) { await page.evaluate(() => { const x = document.querySelector('[data-cpm="salta-gala"]'); if (x) x.click(); }); await sleep(1500); }
await sleep(800);
const EXTRA=+(process.env.EXTRA||0); if(EXTRA) await page.evaluate((n)=>{for(let i=0;i<n;i++)window.__CPM_CAREER.notify('prova '+i);},EXTRA);
const T1 = await page.evaluate(() => performance.now()); console.log('bilancio', await clic('vai al bilancio della stagione'));
await page.waitForFunction(() => window.__L.some(x => x[0] === 'tasto' && x[2] === 'pronto'), null, { timeout: 90000, polling: 200 }).catch(() => console.log('tasto mai pronto'));
await sleep(500);
const L = await page.evaluate(() => window.__L);
for (const [k, t, v] of L) if (t >= T0) console.log(((t - T1) / 1000).toFixed(2).padStart(7), k, String(v).slice(0, 90));
console.log('errori', errori.slice(0, 3)); await b.close(); srv.close();
