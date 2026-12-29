#!/usr/bin/env node
/* [giro 3626 · PO-3853, Antonio 28/12 «il caricamento è molto lento, a volte diversi secondi»] INFORTUNATO: L'INFERMERIA SI MONTA NELLA HOME, prima del tocco. Processore CPU volte più lento:
     A · nella Home la scena è pronta entro 15 s; vissuta la settimana si vede entro TETTO secondi dalla chiusura del racconto, dalla copia pronta
     B · una copia sola, nessun errore, e a scena chiusa non ne resta nessuna
     C · se guarisci prima di vivere la settimana la copia si butta
   Uso: npm run pronta-3626 · CPM_ROSSO=1 (__CPM_NO_G3626) deve bocciare A. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
import fs from 'node:fs';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), TETTO = +(process.env.CPM_TETTO || 1), BASE = JSON.parse(fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url)));
const ko = [], ok = (l, c, t) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + t); }; let ec = 1; const srv = await startServer(), b = await launchBrowser();
async function apri(patch) { const pg = await (await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' })).newPage(), pe = []; await installCdnRoutes(pg); pg.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  const s = structuredClone(BASE); Object.assign(s.player || s, patch || {});
  await pg.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_POP224: 1, __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_SCENE2569: 1, __CPM_INFERMERIA1018: 1 }, r ? { __CPM_NO_G3626: 1 } : {}); if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } }, [s, ROSSO]);
  await pg.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  const c = pg.locator('button').filter({ hasText: /^\s*Continua\b/i }); await c.last().waitFor({ state: 'visible', timeout: 60000 }); await c.last().tap(); await (await pg.context().newCDPSession(pg)).send('Emulation.setCPUThrottlingRate', { rate: CPU });
  await pg.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); return { pg, pe }; }
const D = '[data-pronta3441="attesa"]', conta = pg => pg.evaluate(() => document.querySelectorAll('[data-k3441=infermeria]').length);
const FERITO = { injured: true, injuryType: 'stiramento', injuryWeeks: 5, originalInjuryWeeks: 5, weekLived: false };
async function casa() { const { pg, pe } = await apri(FERITO); await sleep(1500); await pg.evaluate(() => window.__CPM_CAREER.dismiss()); const t = Date.now(); const p = await pg.waitForFunction(() => statoScelta3437('infermeria') === 'pronta', null, { timeout: ROSSO ? 6000 : 15000, polling: 200 }).then(() => true).catch(() => false); return { pg, pe, p, s: (Date.now() - t) / 1000 }; }
async function vera() { const { pg, pe, p, s } = await casa(), n0 = await conta(pg);
  await pg.evaluate(d => { window.__CPM_CAREER.step(); const T = window.__A26 = { s: 0, presa: null }; let t0 = 0; const g = () => { if (T.s) return; requestAnimationFrame(g);
    if (!t0) { const m = [...document.querySelectorAll('[role=dialog]')].filter(x => !x.closest(d)).pop(), t = m && [...m.querySelectorAll('button')].pop(); if (t) { t.click(); t0 = performance.now(); } return; }
    const e = [...document.querySelectorAll('[data-cpm=infermeria1018]')].find(x => !x.closest(d)); if (!e) return; const c = e.querySelector('canvas'), v = [...document.querySelectorAll('[data-att2756],.a1029v')].some(x => { const q = getComputedStyle(x); return !x.closest(d) && q.display !== 'none' && q.visibility !== 'hidden' && +q.opacity > .5; });
    if (c && !v && !/brightness\(0\)/.test(c.style.filter || '')) { T.s = performance.now() - t0; T.presa = !!(_PR3441.get('infermeria') || {}).preso; } }; g(); }, D);
  await pg.waitForFunction(() => window.__A26.s, null, { timeout: 50000 }); const a = await pg.evaluate(() => window.__A26);
  ok('A', p && a.presa && a.s <= TETTO * 1000, `pronta nella Home ${p} (${s.toFixed(1)} s); chiuso il racconto si vede dopo ${(a.s / 1000).toFixed(2)} s (tetto ${TETTO}), copia pronta ${a.presa}`);
  if (ROSSO) return; await pg.locator('[data-cpm=infermeria1018] button').filter({ hasText: /Salta/ }).first().click(); await sleep(1500); const n1 = await conta(pg); ok('B', n0 === 1 && !n1 && !pe.length, `copie prima ${n0}, dopo ${n1}, errori ${JSON.stringify(pe)}`); }
async function guarito() { const { pg, p } = await casa(); await pg.evaluate(() => window.__CPM_CAREER.patch({ injured: false, injuryWeeks: 0 })); await sleep(1500); const n = await conta(pg); ok('C', p && !n, `pronta ${p}, copie dopo la guarigione ${n}`); }
try { await vera(); if (!ROSSO) await guarito(); if (ROSSO) { ec = ko.includes('A') ? 0 : 1; console.log(`${ec ? 'FAIL' : 'PASS'} [rosso] senza il 3626 la scena si monta dopo il tocco`); } else { ec = ko.length ? 1 : 0; console.log(`${ec ? 'FAIL ' + ko : 'PASS'} [verde] da infortunato l'infermeria è pronta nella Home`); }
} catch (e) { console.log('FAIL errore della sonda: ' + String(e.message).slice(0, 300)); }
await b.close(); srv.close(); process.exit(ec);
