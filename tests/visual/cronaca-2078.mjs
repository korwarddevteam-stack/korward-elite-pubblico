#!/usr/bin/env node
/* [giro 2078 / PO-2305 «un messaggio alla volta sul campo»] GUARDIANO — IL RISULTATO NELLA CRONACA E' QUELLO DELLA BARRA.
   Partita dalla carriera di prova (save-190: l'eroe gioca in TRASFERTA a Tyneside), telefono 360x780, pilota automatico fino alla prima riga
   di cronaca «… segna…! a-b.» (o al fischio finale).
   verde: «a-b» e' uguale al risultato della barra nel primo tempo (casa prima). rosso (FL=__CPM_NO_G2078): la riga lo scrive al contrario. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const ROSSO = (process.env.FL || '').includes('__CPM_NO_G2078');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let esito = 1;
try {
  const ctx = await b.newContext({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => { window.__CPM_GLB = false; if (o.r) window.__CPM_NO_G2078 = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: SAVE, r: ROSSO });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 30000 });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 7, policy: 'seeded', tickMs: 300 }));
  let R = null; const t0 = Date.now();
  while (Date.now() - t0 < 480000 && !R) { R = await page.evaluate(() => { const ph = window.__CPM_PHASE && window.__CPM_PHASE(); if (ph === 'ended' || ph === 'ceremony') return { fine: 1 };
      const c = document.querySelector('[data-cpm="com661"]'); const t = c ? (c.innerText || '').replace(/\s+/g, ' ') : ''; const m = /segna[^!]*! (\d+)-(\d+)\./.exec(t); if (!m) return null;
      return { t, riga: m[1] + '–' + m[2], barra: (()=>{ const b = document.querySelector('[data-cpm="barra"]'); const m = b && /(\d+)\s*[-–:]\s*(\d+)/.exec((b.innerText || '').replace(/\n/g, ' ')); return m ? m[1] + '–' + m[2] : (b ? 'testo:' + (b.innerText || '').replace(/\s+/g, ' ').slice(0, 60) : ''); })(), c: window.__CPM_CLOCK() }; }).catch(() => null); if (!R) await sleep(150); }
  console.log(`[${ROSSO ? 'rosso' : 'verde'}] ${JSON.stringify(R)} · errori ${errs.length}`);
  if (!R || R.fine || R.c > 45) { console.log('NON GIUDICATO: nessuna riga di gol nel primo tempo'); esito = 1; }
  else if (ROSSO) { const v = R.riga !== R.barra; console.log(v ? 'rosso visto: la riga scrive il risultato al contrario' : 'ROSSO NON VISTO'); esito = v ? 0 : 1; }
  else { const ok = R.riga === R.barra && errs.length === 0; console.log(ok ? 'VERDE: la cronaca scrive il risultato come la barra' : 'ROSSO: risultato della cronaca diverso dalla barra'); esito = ok ? 0 : 1; }
} finally { await b.close(); srv.close(); }
process.exit(esito);
