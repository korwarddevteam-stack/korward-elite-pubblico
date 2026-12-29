#!/usr/bin/env node
/* [giro 3597 · PO-3824, Antonio 28/12 «Spingi tutta la notte!»] LA SCENA DELLA SCELTA NON SI BUTTA SE I DATI CAMBIANO MENTRE ASPETTA.
   La scena aspetta dietro una finestra aperta (a inizio stagione il percorso d'apertura) e intanto cambia il numero di maglia. Processore CPU volte più lento:
     A · alla chiusura della finestra la scena si vede entro TETTO secondi, dalla copia pronta
     B · la copia ha i dati nuovi ed è una sola; nessun errore
   Uso: npm run pronta-3597 · CPM_ROSSO=1 (__CPM_NO_G3597) deve bocciare A. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
import fs from 'node:fs';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), TETTO = +(process.env.CPM_TETTO || 1.2), BASE = JSON.parse(fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url)));
const ko = [], ok = (l, c, t) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + t); }; let ec = 1; const srv = await startServer(), b = await launchBrowser();
async function apri(patch) { const pg = await (await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' })).newPage(), pe = []; await installCdnRoutes(pg); pg.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  const s = structuredClone(BASE); Object.assign(s.player || s, patch || {});
  await pg.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_POP224: 1, __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_SCENE2569: 1 }, r ? { __CPM_NO_G3597: 1 } : {}); if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } }, [s, ROSSO]);
  await pg.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  const c = pg.locator('button').filter({ hasText: /^\s*Continua\b/i }); await c.last().waitFor({ state: 'visible', timeout: 60000 }); await c.last().tap(); await (await pg.context().newCDPSession(pg)).send('Emulation.setCPUThrottlingRate', { rate: CPU });
  await pg.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); return { pg, pe }; }
const pronta = (pg, ms) => pg.waitForFunction(() => statoScelta3437('scelta') === 'pronta', null, { timeout: ms, polling: 200 });
try { const { pg, pe } = await apri(); await sleep(3000); await pg.evaluate(() => { window.__CPM_CAREER.dismiss(); }); await sleep(1000);
  const m = await pg.evaluate(() => { const C = window.__CPM_CAREER; const f = C.forceMoment(CAREER_MOMENTS.find(x => /Rigore della Vita/i.test(JSON.stringify(x))).id), a = C.apriScelta3437('inv', 'su', { tipo: 'inv', liv: 2, inv: { amt: 20000, gain: 9000 } }); return [f, a]; }); await pronta(pg, 40000);
  const f0 = await pg.evaluate(() => { const f = _PR3441.get('scelta').firma; window.__CPM_CAREER.patch({ jerseyNum: 77 }); return f; }); await sleep(ROSSO ? 6000 : 400); if (!ROSSO) await pronta(pg, 30000);
  const q = await pg.evaluate(f => [_PR3441.get('scelta').firma !== f, document.querySelectorAll('[data-k3441=scelta]').length, !!document.querySelector('[data-cpm=scelta2569]') && !document.querySelector('[data-cpm=scelta2569]').closest('[data-pronta3441="attesa"]')], f0);
  await pg.evaluate(() => { const T = window.__A97 = { s: 0, presa: null }, d = '[data-pronta3441="attesa"]'; let da = 0; const g = () => { if (T.s) return; requestAnimationFrame(g); const e = [...document.querySelectorAll('[data-cpm=scelta2569]')].find(x => !x.closest(d)); if (!e) return; if (!da) da = performance.now();
    const c = [...document.querySelectorAll('canvas')].find(x => !x.closest(d) && x.getBoundingClientRect().height > 250), att = [...document.querySelectorAll('[data-att2756],.a1029v')].some(x => { const q = getComputedStyle(x); return !x.closest(d) && q.display !== 'none' && q.visibility !== 'hidden' && +q.opacity > .5; });
    if (c && !att && !/brightness\(0\)/.test(c.style.filter || '')) { T.s = performance.now() - da; T.presa = !!(_PR3441.get('scelta') || {}).preso; } }; g(); [...document.querySelectorAll('button')].find(x => x.textContent.includes('Corro verso')).click(); });
  for (let i = 0; i < 25 && !await pg.evaluate(() => { if (document.querySelector('[data-cpm=scelta2569]:not([data-pronta3441] *)')) return true; const d = [...document.querySelectorAll('[role=dialog]')].pop(), t = d && [...d.querySelectorAll('button')].pop(); if (t) t.click(); return false; }); i++) await sleep(700);/* le altre finestre in coda */
  await pg.waitForFunction(() => window.__A97.s, null, { timeout: 60000 }); const a = await pg.evaluate(() => window.__A97);
  ok('A', a.presa && a.s <= TETTO * 1000, `finestra e scena ${m}, coperta dalla finestra ${!q[2]}; chiusa la finestra visibile dopo ${(a.s / 1000).toFixed(2)} s (tetto ${TETTO}), copia pronta ${a.presa}`);
  if (!ROSSO) ok('B', q[0] && q[1] === 1 && !q[2] && !pe.length, `copia coi dati nuovi ${q[0]}, copie ${q[1]}, errori ${JSON.stringify(pe)}`);
  if (ROSSO) { ec = ko.includes('A') ? 0 : 1; console.log(`${ec ? 'FAIL' : 'PASS'} [rosso] senza il 3597 la copia si butta e si guarda il caricamento`); } else { ec = ko.length ? 1 : 0; console.log(`${ec ? 'FAIL ' + ko : 'PASS'} [verde] la scena della scelta resta pronta`); }
} catch (e) { console.log('FAIL errore della sonda: ' + String(e.message).slice(0, 300)); if (process.env.CPM_FOTO) for (const c of b.contexts()) for (const p of c.pages()) await p.screenshot({ path: process.env.CPM_FOTO }).catch(() => {}); }
await b.close(); srv.close(); process.exit(ec);
