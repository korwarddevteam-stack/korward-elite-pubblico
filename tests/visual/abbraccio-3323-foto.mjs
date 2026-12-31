#!/usr/bin/env node
/* Sonda: foto ravvicinate dell'abbraccio dello scambio di maglia (corpi 3D accesi), a tempi di scena fissi e da piu' punti di vista.
   Usa la stessa messa in scena di misura-1025 (scambio armato, fischio 2-1, passo fisso 1/60 s), si ferma ai tempi chiesti (__CPM_PAUSA1944: ciclo di disegno spento; con __CPM_FROZEN le pose dopo il mixer si accumulano) e
   mette la camera libera (__CPM_CAM904). Uso: CPM_T="6.9,7.4,7.9" CPM_TAG=prima [CPM_FLAG="__CPM_NO_GXXXX"] node abbraccio-3323-foto.mjs
   Foto in out/abbraccio-3323/<tag>-<t>-<vista>.png (412x915, scala 2). */
import fs from 'node:fs'; import path from 'node:path';
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const OUT = 'out/abbraccio-3323'; fs.mkdirSync(OUT, { recursive: true });
const TS = (process.env.CPM_T || '6.9,7.4,7.9').split(',').map(Number), TAG = process.env.CPM_TAG || 'verde';
const FLAG = (process.env.CPM_FLAG || '').split(',').filter(Boolean);
export const VISTE = { lato: { x: 0, y: 1.45, z: 2.6, lx: 0, ly: 1.2, lz: 0 }, tre4: { x: 1.7, y: 1.5, z: 2.0, lx: 0, ly: 1.2, lz: 0 },
  altro: { x: -1.7, y: 1.5, z: -2.0, lx: 0, ly: 1.2, lz: 0 }, alto: { x: 0.05, y: 3.6, z: 0.6, lx: 0, ly: 1.1, lz: 0 }, gioco: null,
  vic1: { x: 0.95, y: 1.45, z: 1.05, lx: 0, ly: 1.15, lz: 0 }, vic2: { x: -0.95, y: 1.45, z: -1.05, lx: 0, ly: 1.15, lz: 0 }, vic3: { x: 1.2, y: 1.3, z: -0.9, lx: 0, ly: 1.15, lz: 0 }, vic4: { x: -1.2, y: 1.3, z: 0.9, lx: 0, ly: 1.15, lz: 0 } };/* [giro 3984] da vicino sulle mani */
const VS = (process.env.CPM_VISTE || 'gioco,lato,tre4,altro,alto').split(',');
export async function apriScambio(b, port, flag = []) {
  const prepara = p => p.addInitScript(fl => { window.__CPM_GLB = true; window.__CPM_REC = true; window.__CPM_SI868 = 1; window.__CPM_FORZA868 = 1; window.__CPM_CER_HOLD = 1;
    localStorage.setItem('cpm-match-speed', '2'); for (const k of fl) window[k] = 1; }, flag);
  const { page } = await apriPartita780(b, port, { skipLoadAll: true, name: 'Maglia868' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 2 }, prepara });
  await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 90000 });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 }));
  await page.waitForFunction(() => window.__CPM_PHASE() === 'playing', null, { timeout: 180000 });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(false)); await sleep(800);
  await page.evaluate(() => { window.__CPM_F1025 = []; window.__CPM_DT60 = 1; });
  if (!await page.evaluate(() => window.__CPM_FINE868 ? window.__CPM_FINE868(2, 1) : false)) throw new Error('varco __CPM_FINE868 assente');
  return page;
}
export async function tempo(page) { return page.evaluate(() => { const L = window.__CPM_F1025 || [], u = L[L.length - 1]; return { t: u ? u[0] : -1, ph: window.__CPM_PHASE() }; }); }
if (import.meta.url === `file://${process.argv[1]}`) {
  const srv = await startServer(); const b = await launchBrowser();
  try { const page = await apriScambio(b, srv.address().port, FLAG); const t0 = Date.now(); const fatti = new Set();
    while (Date.now() - t0 < 420000 && fatti.size < TS.length) { const o = await tempo(page);
      if (o.ph === 'ceremony' && Date.now() - t0 > 4000 && !await page.evaluate(() => !!document.querySelector('[data-cpm="maglia868"]'))) await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(e => /^Salta/.test((e.textContent || '').trim())); if (x) x.click(); });
      for (const tf of TS) if (!fatti.has(tf) && o.t >= tf) { fatti.add(tf); await page.evaluate(() => { window.__CPM_PAUSA1944 = true; }); await sleep(300);
        for (const v of VS) { await page.evaluate(c => { if (c) window.__CPM_CAM904 = c; else delete window.__CPM_CAM904; window.__CPM_PAUSA1944 = false; }, VISTE[v]);
          await page.waitForTimeout(60); await page.evaluate(() => { window.__CPM_PAUSA1944 = true; }); await sleep(250);
          await page.screenshot({ path: path.join(OUT, `${TAG}-${String(tf).replace('.', '_')}-${v}.png`) }); }
        await page.evaluate(() => { delete window.__CPM_CAM904; window.__CPM_PAUSA1944 = false; }); }
      await sleep(150); }
    console.log('foto', [...fatti].join(','));
  } finally { await b.close().catch(() => {}); srv.close(); }
}
