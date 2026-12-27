#!/usr/bin/env node
/* [giro 2011 / PO-2238 «la grafica della partita come una vera diretta»] GUARDIANO — LA FESTA A FINE PARTITA NELLO STILE TV.
   Partita vera dalla carriera di prova (save-1540, l'eroe vince in trasferta: festa leggera), telefono 360x780, pilota automatico.
   verde: nella festa [data-cpm="festa47"] il titolo [data-cpm="festa2011-titolo"] sta su fascia oro (contrasto testo almeno 4,5), con lo stemma
          della squadra dell'eroe, dentro lo schermo, testo di almeno 12 px; il riquadro coi numeri resta il secondo figlio (box-fischio-169).
   rosso (FL=__CPM_NO_G2011): la fascia granata di prima, senza stemma. Foto out/festa-2011-<braccio>.png. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const ROSSO = (process.env.FL || '').includes('__CPM_NO_G2011'); const SEED = +(process.env.SEED || 7);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let esito = 1;
try {
  const ctx = await b.newContext({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => { window.__CPM_GLB = false; if (o.r) window.__CPM_NO_G2011 = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: SAVE, r: ROSSO });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 30000 });
  await page.evaluate(sd => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: sd, policy: 'seeded', tickMs: 300 }), SEED);
  /* [giro 3031] la festa c'e' solo se la squadra dell'eroe vince: le giocate dell'eroe riescono sempre, e una partita finita senza festa si dichiara subito invece di aspettare 9 minuti. Se finisce la festa si apre qualche secondo dopo il fischio */
  await page.evaluate(() => { setInterval(() => { window.__CPM_FORCE_OUTCOME = 'success'; }, 100); });
  const festa = () => page.evaluate(() => ({ ph: window.__CPM_PHASE(), f: !!document.querySelector('[data-cpm="festa47"]'), sc: window.__CPM_SCORE ? window.__CPM_SCORE() : null }));
  { const t0 = Date.now(); let fine = 0, s; for (;;) { s = await festa(); if (s.ph === 'ceremony' && s.f) break; if (s.ph === 'ended' && !fine) fine = Date.now(); if ((fine && Date.now() - fine > 20000) || Date.now() - t0 > 540000) throw new Error('NON GIUDICATO: partita senza festa ' + JSON.stringify(s)); await sleep(100); } } await sleep(900);
  const L = c => { const v = c.match(/\d+(\.\d+)?/g).slice(0, 3).map(x => +x / 255).map(x => x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
  const R = await page.evaluate(() => { const f = document.querySelector('[data-cpm="festa47"]'); const t = f.querySelector('[data-cpm="festa2011-titolo"]'); const W = document.documentElement.clientWidth;
    if (!t) return { titolo: null, secondo: (f.children[1] || {}).getAttribute ? f.children[1].getAttribute('data-cpm') : null };
    const r = t.getBoundingClientRect(), cs = getComputedStyle(t); return { titolo: t.innerText.trim(), fondo: cs.backgroundColor, ink: cs.color, fs: parseFloat(cs.fontSize), stemma: t.querySelectorAll('svg,img,canvas').length, l: r.left, r: r.right, W, secondo: f.children[1] && f.children[1].getAttribute('data-cpm') }; });
  fs.writeFileSync(`out/festa-2011-${ROSSO ? 'rosso' : 'verde'}.png`, await page.screenshot());
  console.log(`[${ROSSO ? 'rosso' : 'verde'}] ${JSON.stringify(R)} · errori ${errs.length}`);
  if (ROSSO) { const visto = !R.titolo; console.log(visto ? 'rosso visto: fascia di prima' : 'ROSSO NON VISTO'); esito = visto ? 0 : 1; }
  else { const rap = R.titolo ? (Math.max(L(R.fondo), L(R.ink)) + 0.05) / (Math.min(L(R.fondo), L(R.ink)) + 0.05) : 0;
    const ok = !!R.titolo && /FISCHIO FINALE/i.test(R.titolo) && rap >= 4.5 && R.stemma > 0 && R.fs >= 12 && R.l >= -0.5 && R.r <= R.W + 0.5 && R.secondo === 'box-fischio' && errs.length === 0;
    console.log(ok ? 'VERDE: il titolo della festa sta sulla fascia oro con lo stemma, come le altre grafiche' : 'ROSSO: titolo della festa fuori stile'); esito = ok ? 0 : 1; }
} finally { await b.close(); srv.close(); }
process.exit(esito);
