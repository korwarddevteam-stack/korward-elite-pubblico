#!/usr/bin/env node
/* [giro 1986 / PO-2213 «la grafica della partita come una vera diretta»] GUARDIANO — LA GRAFICA DELL'INTERVALLO.
   Partita vera dalla carriera di prova (FC Tyneside - FC Merseyside), telefono 360x780, pilota automatico. Al duplice fischio:
   [giro 1986b, Antonio 24/12 «troppa accozaglia di statistiche»] verde anche: nessun dato doppio (niente riga statistiche nella grafica, pannello918
   nascosto mentre la grafica e' a schermo); con FL=__CPM_NO_G1986B i doppi devono tornare.
   verde: la grafica [data-cpm="intervallo1986"] compare entro 3 s, sta tutta nello schermo, il risultato che porta e' quello della barra
          in quel momento, ogni testo e' di almeno 12 px e nessun nome di squadra esce dal suo riquadro; dopo 7 s non c'e' piu'.
   [giro 4076 / PO-4303, Antonio 01/01 «il risultato ... in sovraimpressione a pagelle e statistiche, altrimenti è brutto lo scalino»]
   verde anche: il pannello NON si toglie (niente scalino) e la grafica gli sta sopra e lo copre tutto (striscia + tasti), quindi
   nessun dato doppio A VISTA; con FL=__CPM_NO_G4076 il pannello torna a sparire e la grafica non lo copre.
   rosso (FL=__CPM_NO_G1986): la grafica non compare mai e il guardiano lo deve dire. Foto out/intervallo-1986-<braccio>.png. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const ROSSO = /__CPM_NO_G1986(?!B)/.test(process.env.FL || ''); const ROSSO_B = (process.env.FL || '').includes('__CPM_NO_G1986B'); const ROSSO_4076 = (process.env.FL || '').includes('__CPM_NO_G4076');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let esito = 1;
try {
  const ctx = await b.newContext({ viewport: { width: 360, height: 780 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => { window.__CPM_GLB = false; if (o.r) window.__CPM_NO_G1986 = 1; if (o.rb) window.__CPM_NO_G1986B = 1; if (o.r4) window.__CPM_NO_G4076 = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: SAVE, r: ROSSO, rb: ROSSO_B, r4: ROSSO_4076 });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 30000 });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 7, policy: 'seeded', tickMs: 300 }));
  /* il duplice fischio: il cronometro arriva al 45' con o senza la grafica */
  await page.waitForFunction(() => (window.__CPM_CLOCK && window.__CPM_CLOCK() >= 45) || !!document.querySelector('[data-cpm="intervallo1986"]'), null, { timeout: 420000, polling: 100 });
  let vista = null; const t0 = Date.now();
  while (Date.now() - t0 < 3000) { vista = await page.evaluate(() => { const e = document.querySelector('[data-cpm="intervallo1986"]'); if (!e) return null; const r = e.getBoundingClientRect(); if (r.width < 10) return null;
      const testi = [...e.querySelectorAll('*')].filter(x => x.childNodes.length && [...x.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()));
      const piccoli = testi.filter(x => parseFloat(getComputedStyle(x).fontSize) < 12).length;
      const fuori = [...e.querySelectorAll('[data-cpm="barra-nome-182"], div')].filter(x => x.scrollWidth > x.clientWidth + 1 && getComputedStyle(x).overflow !== 'hidden').length;
      const pt = (e.querySelector('[data-cpm="intervallo1986-punti"]') || {}).innerText || ''; const barra = (document.querySelector('[data-cpm="risultato-v2"]') || {}).innerText || '';
      const st = document.querySelector('[data-cpm="striscia918"]'), li = document.querySelector('[data-cpm="linguette918"]');
      const copre = x => { if (!x) return true; const q = x.getBoundingClientRect(); return q.top >= r.top - 2 && q.bottom <= r.bottom + 2 && q.left >= r.left - 2 && q.right <= r.right + 2; };
      const pannello = !!document.querySelector('[data-cpm="pannello918"]'), sopra = pannello && copre(st) && copre(li);
      const doppi = (e.querySelector('[data-cpm="intervallo1986-stat"]') ? 1 : 0) + (pannello && !sopra ? 1 : 0);
      return { x: r.x, y: r.y, w: r.width, h: r.height, pannello, sopra, piccoli, fuori, doppi, pt: pt.replace(/\s/g, ''), barra: barra.replace(/\s/g, ''), dati: window.__CPM_HT1986 || null }; }); if (vista) break; await sleep(150); }
  if (vista) { await sleep(700); fs.writeFileSync(`out/intervallo-1986-${ROSSO ? 'rosso' : ROSSO_B ? 'rossoB' : ROSSO_4076 ? 'rosso4076' : 'verde'}.png`, await page.screenshot()); }
  await sleep(7000); const resta = await page.evaluate(() => !!document.querySelector('[data-cpm="intervallo1986"]'));
  console.log(`[${ROSSO ? 'rosso' : 'verde'}] grafica ${vista ? JSON.stringify(vista) : 'assente'} · dopo 7 s ${resta ? 'ancora a schermo' : 'tolta'} · errori ${errs.length}`);
  const ok = !!vista && vista.x >= 0 && vista.x + vista.w <= 360.5 && vista.y >= 0 && vista.y + vista.h <= 780 && vista.piccoli === 0 && vista.fuori === 0 && vista.pt === vista.barra && ROSSO_B === (vista.doppi > 0) && (ROSSO_4076 ? (!vista.pannello && !vista.sopra) : (ROSSO_B || (vista.pannello && vista.sopra))) && !resta && errs.length === 0;
  if (ROSSO) { console.log(!vista ? 'rosso visto: senza la grafica il guardiano non la trova' : 'ROSSO NON VISTO'); esito = !vista ? 0 : 1; }
  else if (ROSSO_4076) { console.log(ok ? 'rosso 4076 visto: il pannello sparisce di nuovo (scalino) e la grafica non gli sta sopra' : 'ROSSO 4076 NON VISTO'); esito = ok ? 0 : 1; }
  else if (ROSSO_B) { console.log(ok ? 'rosso B visto: con la grafica tornano i dati doppi' : 'ROSSO B NON VISTO'); esito = ok ? 0 : 1; }
  else { console.log(ok ? 'VERDE: al duplice fischio la grafica dell\'intervallo c\'e\', si legge e poi se ne va' : 'ROSSO: grafica dell\'intervallo assente o difettosa'); esito = ok ? 0 : 1; }
} finally { await b.close(); srv.close(); }
process.exit(esito);
