#!/usr/bin/env node
/* [giro 2010 / PO-2237 «la grafica della partita come una vera diretta»] GUARDIANO — LE FORMAZIONI COME IN TV.
   Carriera di prova (save-1540, FC Istanbul Ovest - FC Trabzon), telefono 360x780: «Gioca la partita» -> schermata delle formazioni.
   verde: ogni formazione ha la testata [data-cpm="formaz2010"] sul colore del club con lo stemma, il nome in contrasto almeno 4,5 sul fondo,
          dentro lo schermo; l'altezza della testata non supera quella di prima (36 px) e il tasto «Ingresso in campo» resta nello schermo.
   rosso (FL=__CPM_NO_G2010): la testata di prima (pallino e nome), nessuna formaz2010. Foto out/formazioni-2010-<braccio>.png. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const ROSSO = (process.env.FL || '').includes('__CPM_NO_G2010');
const L = c => { const v = c.match(/\d+(\.\d+)?/g).slice(0, 3).map(x => +x / 255).map(x => x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
const rap = (a, b2) => { const x = L(a), y = L(b2); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let esito = 1;
try {
  const ctx = await b.newContext({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => { window.__CPM_GLB = false; if (o.r) window.__CPM_NO_G2010 = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: SAVE, r: ROSSO });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'matchday', null, { timeout: 30000 }); await sleep(800);
  await page.getByText('GIOCA LA PARTITA', { exact: false }).first().click({ timeout: 8000 });
  await page.waitForFunction(() => window.__CPM_PHASE() === 'formations' && !!document.querySelector('[data-cpm="formazioni23"]'), null, { timeout: 20000 }); await sleep(1200);
  const R = await page.evaluate(() => { const W = document.documentElement.clientWidth, H = window.innerHeight;
    const t = [...document.querySelectorAll('[data-cpm="formaz2010"]')].map(e => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); const nm = e.querySelector('[data-cpm="barra-nome-182"]') || e.children[1];
      return { nome: (nm.innerText || '').trim(), fondo: cs.backgroundColor, ink: getComputedStyle(nm).color, stemma: e.querySelectorAll('svg,img,canvas').length, l: r.left, r: r.right, h: r.height }; });
    const tasto = [...document.querySelectorAll('button')].find(x => /INGRESSO IN CAMPO/i.test(x.innerText)); const tr = tasto ? tasto.getBoundingClientRect() : null;
    return { t, W, tasto: tr ? { top: tr.top, bottom: tr.bottom } : null, H, scroll: document.scrollingElement.scrollHeight }; });
  fs.writeFileSync(`out/formazioni-2010-${ROSSO ? 'rosso' : 'verde'}.png`, await page.screenshot());
  console.log(`[${ROSSO ? 'rosso' : 'verde'}] ${JSON.stringify(R)} · errori ${errs.length}`);
  if (ROSSO) { const visto = R.t.length === 0; console.log(visto ? 'rosso visto: testate di prima' : 'ROSSO NON VISTO'); esito = visto ? 0 : 1; }
  else { const ok = R.t.length === 2 && R.t.every(x => x.stemma > 0 && x.nome && rap(x.fondo, x.ink) >= 4.5 && x.l >= -0.5 && x.r <= R.W + 0.5 && x.h <= 36.5) && R.tasto && R.tasto.bottom <= R.H + 0.5 && errs.length === 0;
    console.log(ok ? 'VERDE: le due formazioni hanno la testata TV col colore e lo stemma del club' : 'ROSSO: testate delle formazioni fuori stile'); esito = ok ? 0 : 1; }
} finally { await b.close(); srv.close(); }
process.exit(esito);
