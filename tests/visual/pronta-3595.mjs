#!/usr/bin/env node
/* [giro 3595 · PO-3822, Antonio 28/12 «Spingi tutta la notte!»] L'INTERVISTA DOPO LA GARA DELLA NAZIONALE SIMULATA È PRONTA.
   Settimana con una gara della Nazionale, si guarda la Home, si tocca «Simula». Processore CPU volte più lento:
     A · la sala stampa si monta dietro la Home e l'intervista si vede entro TETTO secondi, dalla copia pronta
     B · chi è infortunato non fa l'intervista: niente sala montata per la Nazionale
     C · chiusa l'intervista non resta una copia nascosta della sala già usata; nessun errore
   Uso: npm run pronta-3595 · CPM_ROSSO=1 (__CPM_NO_G3595) deve bocciare A. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
import fs from 'node:fs';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), TETTO = +(process.env.CPM_TETTO || 1.2), BASE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-2729-nazionale.json', import.meta.url)));
const ko = [], ok = (l, c, t) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + t); }; let ec = 1; const srv = await startServer(), b = await launchBrowser();
async function apri(patch) { const pg = await (await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' })).newPage(), pe = []; await installCdnRoutes(pg); pg.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  const s = structuredClone(BASE); Object.assign(s.player, { scelte201: null }, patch || {});
  await pg.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_POP224: 1, __CPM_DISCO502: 1, __CPM_DISCO3034: 1 }, r ? { __CPM_NO_G3595: 1 } : {}); if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } }, [s, ROSSO]);
  await pg.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  const c = pg.locator('button').filter({ hasText: /^\s*Continua\b/i }); await c.last().waitFor({ state: 'visible', timeout: 60000 }); await c.last().tap(); await (await pg.context().newCDPSession(pg)).send('Emulation.setCPUThrottlingRate', { rate: CPU });
  await pg.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); return { pg, pe }; }
const stato = pg => pg.evaluate(() => { const P = _PR3441.get('stampa'); return [statoScelta3437('stampa'), P ? P.firma.slice(0, 160) : '']; });
try { const A = await apri(), pg = A.pg, t0 = Date.now(); await pg.waitForFunction(() => statoScelta3437('stampa') === 'pronta', null, { timeout: ROSSO ? 15000 : 40000, polling: 250 }).catch(() => {}); const prima = await stato(pg), attesa = (Date.now() - t0) / 1000;
  for (let i = 0; i < 12; i++) { const f = await pg.evaluate(() => { const d = [...document.querySelectorAll('[role=dialog]')].filter(x => x.getBoundingClientRect().height > 100).pop(); if (!d) return ''; const q = [...d.querySelectorAll('button')].pop(); if (q) q.click(); return d.innerText.slice(0, 40); }); if (!f && i > 1) break; await sleep(700); }/* le finestre della settimana si chiudono come farebbe chi gioca */
  await pg.evaluate(() => { const T = window.__A95 = { s: 0, presa: null, ctx: '' }, d = '[data-pronta3441="attesa"]'; let da = 0; const g = () => { if (T.s) return; requestAnimationFrame(g); const e = [...document.querySelectorAll('[data-cpm=intervista231]')].find(x => !x.closest(d)); if (!e) return; if (!da) da = performance.now();
    const c = [...e.querySelectorAll('canvas')].find(x => !x.closest(d) && x.getBoundingClientRect().width > 250), att = [...document.querySelectorAll('[data-att2756],.a1029v')].some(x => { const q = getComputedStyle(x); return !x.closest(d) && q.display !== 'none' && q.visibility !== 'hidden' && +q.opacity > .5; });
    if (c && !att && !/brightness\(0\)/.test(c.style.filter || '')) { T.s = performance.now() - da; T.presa = !!(_PR3441.get('stampa') || {}).preso; T.ctx = e.dataset.ctx; } }; g(); });
  const sim = pg.locator('button').filter({ hasText: /Simula/ }); await sim.first().waitFor({ state: 'visible', timeout: 20000 }); await sim.first().tap();
  await pg.waitForFunction(() => window.__A95.s, null, { timeout: 60000 }); const a = await pg.evaluate(() => window.__A95);
  ok('A', a.presa && a.s <= TETTO * 1000, `dopo ${attesa.toFixed(1)} s di Home ${prima}; intervista (${a.ctx}) visibile dopo ${(a.s / 1000).toFixed(2)} s (tetto ${TETTO}), copia pronta ${a.presa}`);
  if (!ROSSO) { for (let i = 0; i < 20 && await pg.evaluate(() => { const d = document.querySelector('[data-cpm=intervista231]'); if (!d) return false; const q = [...d.querySelectorAll('button')].filter(x => !x.disabled).pop(); if (q) q.click(); return true; }); i++) await sleep(900); await sleep(1500); const r = await pg.evaluate(() => [!!document.querySelector('[data-cpm=intervista231]'), !!(_PR3441.get('stampa') || {}).preso]); ok('C', !r[0] && !r[1], `intervista chiusa: a schermo ${r[0]}, copia presa ${r[1]}`); await pg.close();
    const B = await apri({ injured: true, injuryWeeks: 3 }); await sleep(8000); const q = await stato(B.pg); ok('B', !q[1], `infortunato: sala ${JSON.stringify(q)}`); ok('E', !A.pe.length && !B.pe.length, `errori ${JSON.stringify([...A.pe, ...B.pe])}`); }
  if (ROSSO) { ec = ko.includes('A') ? 0 : 1; console.log(`${ec ? 'FAIL' : 'PASS'} [rosso] senza il 3595 l'intervista della Nazionale si apre fredda (caduti ${ko})`); } else { ec = ko.length ? 1 : 0; console.log(`${ec ? 'FAIL ' + ko : 'PASS'} [verde] l'intervista della Nazionale simulata è pronta`); }
} catch (e) { console.log('FAIL errore della sonda: ' + String(e.message).slice(0, 300)); if (process.env.CPM_FOTO) for (const c of b.contexts()) for (const p of c.pages()) await p.screenshot({ path: process.env.CPM_FOTO }).catch(() => {}); }
await b.close(); srv.close(); process.exit(ec);
