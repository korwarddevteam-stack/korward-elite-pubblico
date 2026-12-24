#!/usr/bin/env node
/* [giro 2080 / PO-2307] GUARDIANO — NEL PASSO «VOTO E GIOCATE» OGNI DATO UNA VOLTA SOLA.
   Partita vera (save-1540: l'eroe fa 3 assist), telefono 360x780, passo 2 del dopo partita.
   verde: il tuo tabellino ha gol, assist e tiri (niente possesso, che e' della squadra ed e' nel tabellino della gara); «Le connessioni»
   non c'e' e ogni compagno servito e' nominato nei momenti chiave. rosso (FL=__CPM_NO_G2080): quattro riquadri e «Le connessioni» di nuovo.
   Foto out/passo2-2080-<braccio>.png. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const ROSSO = (process.env.FL || '').includes('__CPM_NO_G2080'); const SEED = +(process.env.SEED || 7);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let esito = 1;
try {
  const ctx = await b.newContext({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => { window.__CPM_GLB = false; if (o.r) window.__CPM_NO_G2080 = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: SAVE, r: ROSSO });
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
  await page.getByText('Avanti', { exact: false }).last().click({ timeout: 5000 }); await sleep(1500);
  const R = await page.evaluate(() => { const vis = e => { if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 20 && r.height > 6; };
    const tuo = document.querySelector('[data-cpm="tuo2080"]'); const mom = (document.querySelector('[data-cpm="momenti202"]') || {}).innerText || '';
    const conn = [...document.querySelectorAll('[data-scheda200="2"]')].some(e => vis(e) && /LE CONNESSIONI/i.test(e.innerText || ''));
    return { riquadri: tuo ? tuo.children.length : 0, tuo: tuo ? tuo.innerText.replace(/\s+/g, ' ') : '', conn, stato: window.__CPM_CONN2080 || null, mom: mom.replace(/\s+/g, ' ').slice(0, 300) }; });
  fs.writeFileSync(`out/passo2-2080-${ROSSO ? 'rosso' : 'verde'}.png`, await page.screenshot());
  console.log(`[${ROSSO ? 'rosso' : 'verde'}] ${JSON.stringify(R)} · errori ${errs.length}`);
  if (ROSSO) { const v = R.riquadri === 4 && R.conn; console.log(v ? 'rosso visto: possesso e connessioni ripetuti' : 'ROSSO NON VISTO'); esito = v ? 0 : 1; }
  else { const ok = R.riquadri === 3 && !/Poss/.test(R.tuo) && !R.conn && R.stato === 'nei-momenti' && /Assist per/.test(R.mom) && errs.length === 0;
    console.log(ok ? 'VERDE: gol, assist e tiri una volta sola, i compagni serviti nei momenti chiave' : 'ROSSO: dati ripetuti nel passo 2'); esito = ok ? 0 : 1; }
} finally { await b.close(); srv.close(); }
process.exit(esito);
