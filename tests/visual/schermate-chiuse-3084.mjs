#!/usr/bin/env node
/* [giro 3084 · PO-3311] GUARDIANO: una Home chiusa non resta in memoria, e chi e' aperto si rimisura ancora al cambio di finestra.
   Dalla carriera si torna al menu dalle Opzioni e si riprende con «Continua», cinque volte, a testo 200%. Alla fine:
     1. ascoltatori di 'resize' su window non piu' di quelli della prima apertura (+1 di tolleranza); 2. dopo la raccolta, delle testate e barre
     chiuse ne resta viva al massimo una coppia (quella appena chiusa, che React tiene fino al disegno dopo); 3. stringendo la finestra da 900 a 412
     la barra delle sezioni si rimpicciolisce da sola (l'elenco unico funziona).
   ROSSO (__CPM_NO_G3084): ascoltatori che crescono a ogni giro e Home chiuse tutte vive. I due bracci girano insieme.
   Uso: CPM_CHROME=... node schermate-chiuse-3084.mjs */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1534-apertura-fatta.json', import.meta.url))), GIRI = 5;
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(), errori = [];
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), page = await ctx.newPage(), cdp = await ctx.newCDPSession(page);
  await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; window.__CPM_G1253 = 1; window.__CPM_POP224 = 1; if (r) window.__CPM_NO_G3084 = 1; window.__deb3084 = [];
    document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = 'html{-webkit-text-size-adjust:200%!important;text-size-adjust:200%!important}'; document.head.appendChild(st); });
    localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [SAVE, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  const premi = re => page.evaluate(r => { const x = [...document.querySelectorAll('button')].filter(e => new RegExp(r, 'i').test((e.innerText || '').trim()) && e.getBoundingClientRect().height > 0)[0]; if (x) x.click(); return !!x; }, re);
  const apri = async () => { await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 60000 }); await sleep(400); await premi('Continua');
    await page.waitForFunction(() => !!document.querySelector('.cpm-nav-tabs button'), null, { timeout: 30000 });/* non waitForSelector: la maniglia che restituisce terrebbe viva la barra */ await sleep(1600); await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} for (const q of ['[data-cpm="testata-nome106"]', '.cpm-nav-tabs']) { const e = document.querySelector(q); if (e) window.__deb3084.push(new WeakRef(e)); } }); await sleep(200); };
  const asc = async () => { const w = await cdp.send('Runtime.evaluate', { expression: 'window' }); return (await cdp.send('DOMDebugger.getEventListeners', { objectId: w.result.objectId })).listeners.filter(l => l.type === 'resize').length; };
  const o = { ok: true };
  try { await apri(); o.prima = await asc();
    for (let i = 0; i < GIRI; i++) { await page.evaluate(() => { const c = [...document.querySelectorAll('button')].filter(e => { const r = e.getBoundingClientRect(); return r.height > 0 && r.top < 80 && r.left > innerWidth * 0.8; }); c[0] && c[0].click(); }); await sleep(900);
      if (!(await premi('Torna al menu'))) { o.ok = false; o.perche = 'Torna al menu non trovato'; break; } await apri(); }
    await sleep(1800); await cdp.send('HeapProfiler.collectGarbage'); await cdp.send('HeapProfiler.collectGarbage');
    o.dopo = await asc(); Object.assign(o, await page.evaluate(() => { const v = window.__deb3084.map(r => r.deref()).filter(Boolean); return { segnati: window.__deb3084.length, vivi: v.length, chiusi: v.filter(e => !e.isConnected).length, elenco: window.__CPM_W3084 }; }));
    if (process.env.SNAP3084) { const ws = fs.createWriteStream(process.env.SNAP3084 + (rosso ? 'r' : 'v')); cdp.on('HeapProfiler.addHeapSnapshotChunk', e => ws.write(e.chunk)); await cdp.send('HeapProfiler.takeHeapSnapshot', { reportProgress: false }); await new Promise(r => ws.end(r)); }
    const k = () => page.evaluate(() => document.querySelector('.cpm-nav-tabs').style.getPropertyValue('--k1538')); await page.setViewportSize({ width: 900, height: 915 }); await sleep(700); o.k900 = await k(); await page.setViewportSize({ width: 412, height: 915 }); await sleep(700); o.k412 = await k();
  } catch (e) { o.ok = false; o.perche = String(e.message).slice(0, 160); }
  if (!o.ok) await page.screenshot({ path: 'out/schermate-chiuse-3084.png' }).catch(() => {});
  await ctx.close(); return o;
}
const [V, R] = await Promise.all([braccio(false), braccio(true)]); await b.close(); srv.close();
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
const ko = [], no = m => ko.push(m);
for (const [n, x] of [['verde', V], ['rosso', R]]) if (!x.ok || x.segnati !== 2 * (GIRI + 1)) no(`${n}: NON GIUDICATO ${x.perche || 'segnati ' + x.segnati}`);
if (!ko.length) { if (V.dopo > V.prima + 1) no(`ascoltatori ${V.prima} -> ${V.dopo}`); if (V.chiusi > 2) no(`Home chiuse ancora vive: ${V.chiusi} pezzi`); if (!(V.k412 && V.k412 !== V.k900)) no(`la barra non si rimisura: ${V.k900} -> ${V.k412}`);
  if (R.dopo < R.prima + GIRI || R.chiusi < GIRI) no('il braccio rosso non mostra il difetto'); }
if (errori.length) no('errori di pagina: ' + errori[0]);
console.log(ko.length ? 'ROSSO schermate-chiuse-3084\n - ' + ko.join('\n - ') : 'VERDE schermate-chiuse-3084'); process.exit(ko.length ? 1 : 0);
