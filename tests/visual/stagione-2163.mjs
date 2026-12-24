#!/usr/bin/env node
/* [giro 2163 · PO-2390] GUARDIANO stagione-2163 — `npm run stagione-2163`. Stagione intera con «Vai al prossimo momento» a 360 px
   (24/12): alla settimana 39, a stagione finita, il tasto principale della Home diceva «Vivi la settimana · allenamento, eventi e
   crescita» e il primo tocco segnava solo la settimana vissuta; «Chiudi la stagione» arrivava al secondo tocco.
   Verde: alla W.39 il tasto dice «Chiudi la stagione» e UN tocco fa partire la chiusura (la notte del galà, o la stagione nuova).
   Rosso --rosso (__CPM_NO_G2163): il tasto dice «Vivi la settimana» e dopo un tocco si e' ancora alla W.39. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso');
const st = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1541-sett35.json', import.meta.url), 'utf8'));
st.player.week = 39; st.player.weekLived = false; st.player.injured = false; (st.player.calendar || []).forEach(c => { c.played = true; if (!c.result) c.result = { homeScore: 1, awayScore: 0 }; });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, serviceWorkers: 'block' }); const page = await ctx.newPage(); await installCdnRoutes(page);
const err = []; page.on('pageerror', e => err.push(e.message.slice(0, 160)));
await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; window.__CPM_POP224 = 1; window.__CPM_G1253 = 1; if (r) window.__CPM_NO_G2163 = 1; if (!sessionStorage.getItem('__i')) { localStorage.clear(); localStorage.setItem('cpm-v3', s); localStorage.setItem('cpm-intro-seen', '1'); localStorage.setItem('cpm-testo-grande', '30'); sessionStorage.setItem('__i', '1'); } }, [JSON.stringify(st), ROSSO]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!window.__CPM_CAREER || [...document.querySelectorAll('button')].some(b => /CONTINUA/i.test(b.innerText)), null, { timeout: 90000 }); await sleep(1500);
await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find(b => /CONTINUA/i.test(b.innerText)); b && b.click(); });
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(3000);
for (let i = 0; i < 10; i++) { const c = await page.evaluate(() => { const v = [...document.querySelectorAll('.cpm-velo150')].pop(); if (!v) return null; const b = [...v.querySelectorAll('button')].filter(b => !b.disabled).pop(); if (!b) return null; b.click(); return 1; }); if (!c) break; await sleep(1300); }
const prima = await page.evaluate(() => { const b = document.querySelector('[data-cpm="avanza23"]'); const p = window.__CPM_CAREER.snapshot(); return { t: b ? b.innerText.replace(/\s+/g, ' ').trim() : null, w: p.week, s: p.season, wl: !!p.weekLived }; });
await page.evaluate(() => { const b = document.querySelector('[data-cpm="avanza23"]'); b && b.scrollIntoView({ block: 'center' }); b && b.click(); }); await sleep(4000);
const dopo = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { w: p.week, s: p.season, wl: !!p.weekLived, testo: (document.body.innerText || '').replace(/\s+/g, ' ').slice(0, 120) }; });
if (process.env.CPM_FOTO) await page.screenshot({ path: process.env.CPM_FOTO });
await b.close(); srv.close();
console.log(ROSSO ? 'rosso' : 'verde', JSON.stringify({ prima, dopo }));
const guasti = [];
if (!prima.t || prima.w !== 39) guasti.push('non giudicato: tasto ' + prima.t + ' alla W.' + prima.w);
else { if (!/Chiudi la stagione/i.test(prima.t)) guasti.push('alla W.39 il tasto dice «' + prima.t + '»');
  if (dopo.s === prima.s && dopo.w === 39 && !/GAL[AÀ]/i.test(dopo.testo)) guasti.push('dopo un tocco la chiusura non parte: ' + dopo.testo.slice(0, 60)); }
if (err.length) guasti.push('errori: ' + err.slice(0, 2).join(' | '));
if (ROSSO) { const cade = guasti.length && !guasti.some(g => /non giudicato|errori/.test(g)); console.log(cade ? '✅ ROSSO RICONOSCIUTO: ' + guasti.join(' · ') : '❌ IL ROSSO NON CADE: ' + guasti.join(' · ')); process.exit(cade ? 0 : 1); }
console.log(guasti.length ? '❌ ROSSO: ' + guasti.join(' · ') : '✅ VERDE: alla W.39 «Chiudi la stagione», un tocco chiude'); process.exit(guasti.length ? 1 : 0);
