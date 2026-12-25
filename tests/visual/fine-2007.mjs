#!/usr/bin/env node
/* [giro 2007 / PO-2234 «la grafica della partita come una vera diretta»] GUARDIANO — LA TESTATA DEL FISCHIO FINALE COME IN TV.
   Partita vera dalla carriera di prova (salvataggio save-1540, FC Istanbul Ovest - FC Trabzon), telefono 360x780, pilota automatico fino
   al fischio finale, festa saltata come farebbe il giocatore, prima scheda della rassegna.
   verde: nella testata [data-cpm="post-v2"] due stemmi, i marcatori di ciascuna squadra (tante righe quanti i gol di quel lato del
          risultato), il migliore in campo con nome e voto; tutto dentro lo schermo, testi di almeno 12 px.
   rosso (FL=__CPM_NO_G2007): la testata di prima, senza stemmi, marcatori e migliore in campo.
   Foto out/fine-2007-<braccio>.png. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const ROSSO = (process.env.FL || '').includes('__CPM_NO_G2007'); const SEED = +(process.env.SEED || 7);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let esito = 1;
try {
  const ctx = await b.newContext({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => { window.__CPM_GLB = false; if (o.r) window.__CPM_NO_G2007 = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: SAVE, r: ROSSO });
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
  const R = await page.evaluate(() => { const t = document.querySelector('[data-cpm="post-v2"]'); const W = document.documentElement.clientWidth;
    const q = s => [...t.querySelectorAll(s)]; const ris = (t.querySelector('[data-cpm="post-risultato-v2"]') || {}).innerText.replace(/\s/g, '').split(/[–-]/).map(Number);
    const fuori = q('[data-cpm^="fin2007"]').filter(e => { const r = e.getBoundingClientRect(); return r.left < -0.5 || r.right > W + 0.5; }).length;
    const piccoli = q('[data-cpm^="fin2007"] *').filter(x => [...x.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(x).fontSize) < 12).length;
    const gl = s => { const e = t.querySelector(s); return e ? e.children.length : 0; };
    return { ris, stemmi: q('[data-cpm^="fin2007-stemma"] svg, [data-cpm^="fin2007-stemma"] img, [data-cpm^="fin2007-stemma"] canvas').length, gsx: gl('[data-cpm="fin2007-gol-sx"]'), gdx: gl('[data-cpm="fin2007-gol-dx"]'),
      mvp: (t.querySelector('[data-cpm="fin2007-mvp"]') || {}).innerText || '', fuori, piccoli, dato: window.__CPM_FIN2007 || null }; });
  fs.writeFileSync(`out/fine-2007-${ROSSO ? 'rosso' : 'verde'}.png`, await page.screenshot());
  console.log(`[${ROSSO ? 'rosso' : 'verde'}] ${JSON.stringify(R)} · errori ${errs.length}`);
  if (ROSSO) { const visto = R.stemmi === 0 && !R.mvp && R.gsx + R.gdx === 0; console.log(visto ? 'rosso visto: testata senza stemmi, marcatori e migliore in campo' : 'ROSSO NON VISTO'); esito = visto ? 0 : 1; }
  else { const ok = R.stemmi >= 2 && R.gsx === (R.ris[0] | 0) && R.gdx === (R.ris[1] | 0) && /MIGLIORE IN CAMPO/.test(R.mvp) && /\d,\d/.test(R.mvp) && R.fuori === 0 && R.piccoli === 0 && errs.length === 0;
    console.log(ok ? 'VERDE: stemmi, marcatori uguali al risultato e migliore in campo nella testata del fischio finale' : 'ROSSO: testata del fischio finale incompleta'); esito = ok ? 0 : 1; }
} finally { await b.close(); srv.close(); }
process.exit(esito);
