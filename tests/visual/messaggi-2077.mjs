#!/usr/bin/env node
/* [giro 2077 / PO-2304 «un messaggio alla volta sul campo»] GUARDIANO — QUANDO C'E' UN MESSAGGIO GRANDE, I PICCOLI ASPETTANO.
   Partita intera dalla carriera di prova (save-190, Tyneside - Merseyside), telefono 360x780, pilota automatico, un'istantanea del DOM
   ogni ~0,7 s. Messaggi grandi: grafica del gol [grafica1704], «Fine primo tempo» [intervallo1986], scheda del mister [pop919].
   Piccoli: pillola [pillola-esito], riga di cronaca [com661], linguetta [sovra1987], cartello del recupero [recupero2009].
   verde: nessuna istantanea con un grande e un piccolo insieme, e almeno un grande visto (altrimenti NON GIUDICATO).
   rosso (FL=__CPM_NO_G2077): le istantanee con grande + piccolo tornano (misurato prima: gol + pillola + riga, mister + linguetta). */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const ROSSO = (process.env.FL || '').includes('__CPM_NO_G2077');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let esito = 1;
try {
  const ctx = await b.newContext({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => { window.__CPM_GLB = false; if (o.r) window.__CPM_NO_G2077 = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: SAVE, r: ROSSO });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 30000 });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 7, policy: 'seeded', tickMs: 300 }));
  let n = 0, grandi = 0, insieme = 0, ese = null, foto = false; const visti = {}; const t0 = Date.now();
  while (Date.now() - t0 < 520000) {
    const r = await page.evaluate(() => { const ph = window.__CPM_PHASE && window.__CPM_PHASE(); if (ph === 'ended' || ph === 'ceremony') return { fine: 1 };
      const vis = s => [...document.querySelectorAll(s)].filter(e => { const q = e.getBoundingClientRect(); const cs = getComputedStyle(e); return q.width > 20 && q.height > 8 && cs.visibility !== 'hidden' && (e.innerText || '').trim(); }).length > 0;
      const G = ['grafica1704', 'intervallo1986', 'pop919'].filter(k => vis(`[data-cpm="${k}"]`)), P = ['pillola-esito', 'com661', 'sovra1987', 'recupero2009'].filter(k => vis(`[data-cpm="${k}"]`));
      return { c: window.__CPM_CLOCK && window.__CPM_CLOCK(), G, P }; }).catch(() => null);
    if (!r) { await sleep(500); continue; } if (r.fine) break; n++;
    if (r.G.length) { grandi++; r.G.forEach(k => visti[k] = 1); if (r.P.length) { insieme++; ese = ese || r; if (!foto) { foto = true; fs.writeFileSync(`out/messaggi-2077-${ROSSO ? 'rosso' : 'verde'}.png`, await page.screenshot()); } } }
    await sleep(700);
  }
  console.log(`[${ROSSO ? 'rosso' : 'verde'}] istantanee ${n} · con un grande ${grandi} (${Object.keys(visti).join(',')}) · grande+piccolo ${insieme} ${ese ? JSON.stringify(ese) : ''} · errori ${errs.length}`);
  if (!grandi) { console.log('NON GIUDICATO: nessun messaggio grande in partita'); esito = 1; }
  else if (ROSSO) { console.log(insieme ? 'rosso visto: messaggi grandi e piccoli insieme' : 'ROSSO NON VISTO'); esito = insieme ? 0 : 1; }
  else { const ok = insieme === 0 && errs.length === 0; console.log(ok ? 'VERDE: un messaggio alla volta, il grande davanti' : 'ROSSO: messaggi sovrapposti'); esito = ok ? 0 : 1; }
} finally { await b.close(); srv.close(); }
process.exit(esito);
