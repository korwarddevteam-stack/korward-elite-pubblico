#!/usr/bin/env node
/* [campo formazioni, 02/01/2027 · Antonio «Disegna meglio il campo nella scena di ingresso delle formazioni»] SONDA fotografica.
   Carriera di prova save-1540, interfaccia nuova (?filo=1 + __CPM_G2794), schermata delle formazioni: la sigla a tutto schermo
   (__CPM_REGIA3838) fotografata a passi e il campo fermo a fine sigla. DIM='[[W,H],..]' · OUT=dir · GRANDE=1 testo grande (+30%) ·
   ROSSO=1 campo di prima (__CPM_NO_G4183) · PASSI=n foto della sigla (ogni 1,2 s). Non giudica: fa le foto per l'occhio. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const DIM = process.env.DIM ? JSON.parse(process.env.DIM) : [[360, 640], [412, 915], [1366, 900]];
const OUT = process.env.OUT || 'out/foto-campo-4183', PASSI = +(process.env.PASSI || 14); fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
for (const [W, H] of DIM) {
  const mob = W < 900;
  const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: mob, hasTouch: mob, deviceScaleFactor: +(process.env.DSF || 2) }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  if (process.env.CPU) { const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: +process.env.CPU }); } /* CPU=4: telefono lento; stampa i fotogrammi della sigla */
  await page.addInitScript(() => { window.__FR4183 = []; let t0 = 0; const f = t => { if (document.querySelector('[data-cpm="regia3838"]')) { if (t0) window.__FR4183.push(t - t0); t0 = t; } else t0 = 0; requestAnimationFrame(f); }; requestAnimationFrame(f); });
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => { window.__CPM_GLB = false; window.__CPM_G2794 = 1; window.__CPM_REGIA3838 = 1; if (o.rosso) window.__CPM_NO_G4183 = 1;
    localStorage.setItem('cpm-filo', '1'); if (o.grande) localStorage.setItem('cpm-testo-grande', '1');
    if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: SAVE, rosso: !!process.env.ROSSO, grande: !!process.env.GRANDE });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  if (process.env.AVV) await page.evaluate(([id, nm]) => { const C = window.__CPM_CAREER, p = C.snapshot(); const cal = (p.calendar || []).map(m => m.played ? m : { ...m, opponentId: id, opponentName: nm }); C.patch({ calendar: cal }); }, [process.env.AVV, process.env.AVVN || process.env.AVV]); /* AVV=fenk AVVN='FC Kadıköy': avversario dal colore chiaro */
  if (process.env.COL) await page.evaluate(c => { const C = window.__CPM_CAREER, p = C.snapshot(); C.patch({ club: { ...p.club, c, color: c } }); }, process.env.COL); /* COL=#f5f5f5: il nostro club con un colore chiaro */
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'matchday', null, { timeout: 30000 }); await sleep(800);
  await page.getByText('GIOCA LA PARTITA', { exact: false }).first().click({ timeout: 8000 });
  await page.waitForFunction(() => window.__CPM_PHASE() === 'formations' && !!document.querySelector('[data-vero3838]'), null, { timeout: 20000 });
  const tag = `${mob ? 'telefono' : 'pc'}-${W}${process.env.GRANDE ? '-grande' : ''}${process.env.AVV ? '-' + process.env.AVV : ''}${process.env.ROSSO ? '-prima' : ''}${process.env.COL ? '-chiaro' : ''}`;
  for (let k = 0; k < PASSI; k++) { await sleep(1200); const f = await page.evaluate(() => { const r = document.querySelector('[data-regia3838]'); return r ? r.getAttribute('data-regia3838') : (document.querySelector('[data-cpm="regia3838"]') ? 'campo' : 'fine'); });
    await page.screenshot({ path: `${OUT}/${tag}-sigla-${String(k).padStart(2, '0')}-${f}.png` }); if (f === 'fine') break; }
  try { await page.click('[data-cpm="salta-regia3838"]', { timeout: 2000 }); } catch (e) {}
  await sleep(1800); await page.screenshot({ path: `${OUT}/${tag}-campo.png` });
  if (process.env.CPU) { const z = (await page.evaluate(() => window.__FR4183)).sort((x, y) => x - y); console.log(tag, 'CPU x' + process.env.CPU, 'fotogrammi', z.length, 'mediana', Math.round(z[z.length >> 1]), 'ms · p95', Math.round(z[Math.floor(z.length * .95)]), 'ms · sopra 50 ms', z.filter(x => x > 50).length); }
  console.log(tag, 'errori', errs.length, errs.slice(0, 2).join(' | '));
  await ctx.close();
}
await b.close(); srv.close();
