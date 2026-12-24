#!/usr/bin/env node
/* [giro 2079 / PO-2306] GUARDIANO — IL TABELLINO DEL DOPO PARTITA SI APRE CON POCHE VOCI, IL RESTO DIETRO UN TOCCO.
   Partita vera dalla carriera di prova (save-1540), telefono 360x780, fino al «Risultato» del dopo partita.
   verde: nessuna riga «Gol» (il risultato e' gia' scritto grande sopra), al massimo 6 voci in vista, «Tutte le statistiche» presente;
   aperta con un tocco mostra tutte le altre, e vista + nascoste = tutte le voci di prima tranne il Gol (nessun dato perso).
   rosso (FL=__CPM_NO_G2079): la lista intera di prima, Gol compreso, tutta aperta. Foto out/tabellino-2079-<braccio>[-aperto].png. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const ROSSO = (process.env.FL || '').includes('__CPM_NO_G2079'); const SEED = +(process.env.SEED || 7);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let esito = 1;
try {
  const ctx = await b.newContext({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => { window.__CPM_GLB = false; if (o.r) window.__CPM_NO_G2079 = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: SAVE, r: ROSSO });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 30000 });
  await page.evaluate(sd => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: sd, policy: 'seeded', tickMs: 300 }), SEED);
  await page.waitForFunction(() => { const ph = window.__CPM_PHASE && window.__CPM_PHASE(); return ph === 'ended' || ph === 'ceremony'; }, null, { timeout: 540000, polling: 500 });
  for (let i = 0; i < 12 && await page.evaluate(() => window.__CPM_PHASE() !== 'ended'); i++) { try { await page.getByText('Salta', { exact: false }).first().click({ timeout: 1500 }); } catch (e) {} await sleep(1500); }
  await page.waitForSelector('[data-cpm="post-v2"]', { timeout: 20000 }); await sleep(1200);
  const conta = () => page.evaluate(() => { const t = document.querySelector('[data-cpm="tabellino202"]'); if (!t) return null;
    const vis = e => { const r = e.getBoundingClientRect(); return r.width > 20 && r.height > 6 && (e.innerText || '').trim().length > 0; };
    const V = [...t.querySelectorAll('[data-cpm="tab202-voce"]')].filter(vis).map(v => (v.innerText || '').split('\n').map(x => x.trim()).filter(Boolean)[1] || '');
    return { voci: V, tutte: t.querySelectorAll('[data-cpm="tab202-voce"]').length, apri: !!t.querySelector('[data-cpm="tab2079-apri"]'), dato: window.__CPM_TAB2079 || null }; });
  const t0 = await page.$('[data-cpm="tabellino202"]'); if (t0) await t0.scrollIntoViewIfNeeded().catch(() => {}); await sleep(500);
  const A = await conta(); fs.writeFileSync(`out/tabellino-2079-${ROSSO ? 'rosso' : 'verde'}.png`, await page.screenshot());
  let B = null; if (A && A.apri) { await page.click('[data-cpm="tab2079-apri"]'); await sleep(600); B = await conta(); fs.writeFileSync('out/tabellino-2079-verde-aperto.png', await page.screenshot()); }
  console.log(`[${ROSSO ? 'rosso' : 'verde'}] chiuso ${JSON.stringify(A)} · aperto ${B ? B.voci.length + ' voci' : '-'} · errori ${errs.length}`);
  if (!A) { console.log('NON GIUDICATO: tabellino assente'); esito = 1; }
  else if (ROSSO) { const v = A.voci.length > 10 && A.voci.includes('Gol') && !A.apri; console.log(v ? 'rosso visto: lista intera col Gol' : 'ROSSO NON VISTO'); esito = v ? 0 : 1; }
  else { const ok = !A.voci.includes('Gol') && A.voci.length >= 3 && A.voci.length <= 6 && A.apri && B && B.voci.length === A.tutte && !B.voci.includes('Gol') && A.dato && A.dato.vis.length + A.dato.altre.length === A.tutte && errs.length === 0;
    console.log(ok ? 'VERDE: poche voci in vista, le altre a un tocco, nessun dato perso' : 'ROSSO: tabellino del dopo partita non alleggerito'); esito = ok ? 0 : 1; }
} finally { await b.close(); srv.close(); }
process.exit(esito);
