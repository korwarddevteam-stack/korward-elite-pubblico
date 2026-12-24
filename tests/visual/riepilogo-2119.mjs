#!/usr/bin/env node
/* [giro 2119 · PO-2346] GUARDIANO riepilogo-2119 — `npm run riepilogo-2119`. Stagione intera con «Vai al prossimo momento» a 360 px
   (24/12): alla fermata per il confronto col procuratore il riepilogo diceva «Mercato · C'è una proposta da guardare: decidi tu.»,
   ma non c'era nessuna proposta: il procuratore chiede del tuo futuro.
   Verde: alla fermata «mercato» del controllo del procuratore il riepilogo dice «procuratore» e non «proposta».
   Rosso --rosso (__CPM_NO_G2119): torna «C'è una proposta da guardare». */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso');
const st = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1534-apertura-fatta.json', import.meta.url), 'utf8'));
st.player.week = 2; st.player.weekLived = false; st.player.transferSaga = null;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, serviceWorkers: 'block' }); const page = await ctx.newPage(); await installCdnRoutes(page);
const err = []; page.on('pageerror', e => err.push(e.message.slice(0, 160)));
await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; window.__CPM_POP224 = 1; window.__CPM_G1253 = 1; if (r) window.__CPM_NO_G2119 = 1; if (!sessionStorage.getItem('__i')) { localStorage.clear(); localStorage.setItem('cpm-v3', s); localStorage.setItem('cpm-intro-seen', '1'); localStorage.setItem('cpm-testo-grande', '30'); sessionStorage.setItem('__i', '1'); } }, [JSON.stringify(st), ROSSO]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => /CONTINUA/i.test(b.innerText)) || !!window.__CPM_CAREER, null, { timeout: 90000 }); await sleep(1500);
await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find(b => /CONTINUA/i.test(b.innerText)); b && b.click(); });
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(3000);
const chiudi = async () => { for (let i = 0; i < 10; i++) { const c = await page.evaluate(() => { const v = [...document.querySelectorAll('.cpm-velo150')].pop(); if (!v) return null; const b = [...v.querySelectorAll('button')].filter(b => !b.disabled).pop(); if (!b) return null; b.click(); return 1; }); if (!c) break; await sleep(1300); } };
let esito = null;
for (let giro = 0; giro < 4 && !esito; giro++) {
  await chiudi();
  const n0 = await page.evaluate(() => (window.__CPM_SALTA153 || []).length);
  const ok = await page.evaluate(() => { const b = document.querySelector('[data-cpm="salta163-tasto"]'); if (!b || b.disabled) return false; b.scrollIntoView({ block: 'center' }); b.click(); return true; });
  if (!ok) { await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find(b => /^\s*(⏩\s*)?Simula/i.test(b.innerText) && !b.disabled); b && b.click(); }); await sleep(4000); continue; }
  await sleep(900); await page.evaluate(() => { const b = document.querySelector('[data-cpm="salta163-vai"]'); b && b.click(); });
  for (let t = 0; t < 120; t++) { await sleep(500); const f = await page.evaluate(n0 => { const L = window.__CPM_SALTA153 || []; return L.length > n0 ? L[L.length - 1] : null; }, n0);
    if (f) { await sleep(800); if (f.motivo === 'mercato' && f.chi === 'controllo del procuratore') esito = await page.evaluate(() => (document.querySelector('[data-cpm="riepilogo1243-perche"]') || {}).innerText || ''); else console.log('   fermata', f.motivo, f.chi || '', 'w' + f.w); break; } } }
if (process.env.CPM_FOTO) await page.screenshot({ path: process.env.CPM_FOTO });
await b.close(); srv.close();
const testo = String(esito || '').replace(/\s+/g, ' ');
console.log(ROSSO ? 'rosso' : 'verde', JSON.stringify(testo));
const guasti = [];
if (!esito) guasti.push('non giudicato: nessuna fermata per il procuratore');
else { if (!/procuratore/i.test(testo)) guasti.push('il riepilogo non nomina il procuratore'); if (/proposta da guardare/i.test(testo)) guasti.push('il riepilogo parla di una proposta che non c\'e\''); }
if (err.length) guasti.push('errori: ' + err.slice(0, 2).join(' | '));
if (ROSSO) { const cade = guasti.length && !guasti.some(g => /non giudicato|errori/.test(g)); console.log(cade ? '✅ ROSSO RICONOSCIUTO: ' + guasti.join(' · ') : '❌ IL ROSSO NON CADE: ' + guasti.join(' · ')); process.exit(cade ? 0 : 1); }
console.log(guasti.length ? '❌ ROSSO: ' + guasti.join(' · ') : '✅ VERDE: il riepilogo dice che e\' il procuratore'); process.exit(guasti.length ? 1 : 0);
