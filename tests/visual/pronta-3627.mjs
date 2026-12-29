#!/usr/bin/env node
/* [giro 3627 · PO-3854, Antonio 28/12 «il caricamento è molto lento, a volte diversi secondi»] LA PRIMA SCENA DOPO «CONTINUA» COMINCIA DAL MENU. Processore a metà, file dei corpi con RETE secondi di ritardo:
     A · al tocco di «Continua», dopo MENU secondi, i corpi sono già caricati; con un ritardo di rete la prima intervista è pronta senza aspettarli
     B · il caricamento non ferma il menu più di 250 ms di fila
     C · senza salvataggi non si scarica niente; nessun errore
   Il tempo fino alla scena pronta si stampa. Uso: npm run pronta-3627 · CPM_ROSSO=1 (__CPM_NO_G3627) deve bocciare A.
   [giro 3677 · PO-3904] CPM_GB=2 = telefono che dichiara 2 GB (prima escluso): npm run pronta-3677 · CPM_ROSSO=3677 (__CPM_NO_G3677) deve bocciare A. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
import fs from 'node:fs';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const GB = +(process.env.CPM_GB || 0), R77 = process.env.CPM_ROSSO === '3677', ROSSO = R77 || process.env.CPM_ROSSO === '1', MENU = 6, RETE = 2, FILE = /kit-adapter\.glb/, BASE = JSON.parse(fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url))); (BASE.player || BASE).weekLived = false;
const ko = [], ok = (l, c, t) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + t); }; let ec = 1; const srv = await startServer(), b = await launchBrowser();
async function apri(salvo) { const pg = await (await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' })).newPage(), D = { pe: [], chiesti: 0 }; await installCdnRoutes(pg); pg.on('pageerror', e => D.pe.push(String(e.message).slice(0, 160)));
  await pg.route(FILE, async r => { D.chiesti++; await sleep(RETE * 1000); await r.continue(); });
  await pg.addInitScript(([s, r, gb, r77]) => { if (gb) Object.defineProperty(Navigator.prototype, 'deviceMemory', { configurable: true, get: () => gb }); if (r77) window.__CPM_NO_G3677 = 1; Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_SORTE3524: true }, r && !r77 ? { __CPM_NO_G3627: 1 } : {}); if (s && !sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); }
    window.__LT = []; new PerformanceObserver(l => { for (const e of l.getEntries()) window.__LT.push([Math.round(e.startTime), Math.round(e.duration)]); }).observe({ type: 'longtask' }); }, [salvo ? BASE : null, ROSSO, GB, R77]);
  await (await pg.context().newCDPSession(pg)).send('Emulation.setCPUThrottlingRate', { rate: 2 });
  await pg.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); return { pg, D }; }
async function continua() { const { pg, D } = await apri(true), c = pg.locator('button').filter({ hasText: /^\s*Continua\b/i }).last(); await c.waitFor({ state: 'visible', timeout: 60000 }); await sleep(MENU * 1000);
  const q = await pg.evaluate(() => ({ ms: (window.__CPM_W3627 || {}).ms, t0: (window.__CPM_W3627 || {}).t0, lt: window.__LT, t: performance.now() })); await c.tap(); await sleep(1200); await pg.evaluate(() => window.__CPM_CAREER && window.__CPM_CAREER.dismiss());
  await pg.waitForFunction(() => statoScelta3437('zona') === 'pronta', null, { timeout: 40000, polling: 200 }); const z = await pg.evaluate(() => window.__CPM_W3441.zona.pronta), L = q.t0 ? q.lt.filter(x => x[0] >= q.t0 - 50 && x[0] < q.t).map(x => x[1]) : [];
  ok('A', !!q.ms, `corpi già caricati al tocco ${!!q.ms}${q.ms ? ` (${(q.ms / 1000).toFixed(1)} s, di cui ${RETE} di rete finta)` : ''}; prima scena pronta ${((z - q.t) / 1000).toFixed(1)} s dopo «Continua»`);
  if (!ROSSO) ok('B', Math.max(0, ...L) <= 250, `fermi del menu ${JSON.stringify(L)} ms`); if (D.pe.length) ok('C', false, 'errori ' + JSON.stringify(D.pe)); }
async function vuoto() { const { pg, D } = await apri(false); await pg.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 60000 }); await sleep(6000); ok('C', !D.chiesti && !D.pe.length, `senza salvataggi: file chiesti ${D.chiesti}, errori ${D.pe.length}`); }
try { await continua(); if (!ROSSO) await vuoto(); if (ROSSO) { ec = ko.includes('A') ? 0 : 1; console.log(`${ec ? 'FAIL' : 'PASS'} [rosso] senza il ${R77 ? 3677 : 3627} i corpi si chiedono solo nella Home`); } else { ec = ko.length ? 1 : 0; console.log(`${ec ? 'FAIL ' + ko : 'PASS'} [verde] la prima scena comincia dal menu`); }
} catch (e) { console.log('FAIL errore della sonda: ' + String(e.message).slice(0, 300)); }
await b.close(); srv.close(); process.exit(ec);
