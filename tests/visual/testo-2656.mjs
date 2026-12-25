#!/usr/bin/env node
/* [giri 2656-2657 · PO-2883/2884] Home col testo di sistema al 200% a 360 px: «La tua stagione» (Partite/Gol/Assist/Voto medio)
   e le tacche di Fiducia/Popolarità non tagliano piu' i loro testi. Misura: ogni foglia di testo dentro [data-cpm=stagione2656]
   e [data-gradini235] deve stare dentro il primo antenato che taglia (overflow non visible) e dentro lo schermo.
   Verde 0 tagli a 360/200, 412/200, 360/100. Rosso (__CPM_NO_G2656 + __CPM_NO_G2657): tagli su entrambe le zone a 360/200. */
import fs from 'node:fs';
import path from 'node:path';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep, ROOT } = await import('./lib/harness.mjs');
import { SAVE, INIT } from './lib/banco-g0.mjs';
const OUT = path.join(ROOT, 'tests/visual/out/testo-2656'); fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function caso(w, ts, rosso) {
  const page = await browser.newPage({ viewport: { width: w, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  await page.addInitScript(INIT, { seme: 2656, tema: 'chiaro', rossi: [], save: SAVE });
  await page.addInitScript(([t, r]) => { if (r) { window.__CPM_NO_G2656 = true; window.__CPM_NO_G2657 = true; }
    document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = `html{-webkit-text-size-adjust:${t}%!important;text-size-adjust:${t}%!important}`; document.head.appendChild(s); }); }, [ts, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await sleep(1500); try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (_e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1200);
  try { await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); }); } catch (_e) {} await sleep(1500);
  const m = await page.evaluate(() => { const W = innerWidth, res = {}; const zone = { stagione: '[data-cpm=stagione2656]', gradini: '[data-gradini235]' };
    for (const [k, sel] of Object.entries(zone)) { const els = [...document.querySelectorAll(sel)]; if (!els.length) { res[k] = null; continue; } let n = 0, max = 0;
      for (const z of els) for (const e of z.querySelectorAll('*')) { if (e.children.length || !(e.textContent || '').trim()) continue; const r = e.getBoundingClientRect(); if (!r.width) continue;
        const zr = z.getBoundingClientRect(); let p = e.parentElement, d = Math.max(0, r.right - W, r.right - zr.right); while (p && p !== document.body) { const cs = getComputedStyle(p); if (cs.overflowX !== 'visible') { const q = p.getBoundingClientRect(); d = Math.max(d, r.right - q.right, q.left - r.left); break; } p = p.parentElement; }
        if (d > 1) { n++; max = Math.max(max, Math.round(d)); } }
      res[k] = { n, max }; } return res; });
  const nome = `${rosso ? 'rosso' : 'verde'}-${w}-${ts}`;
  for (const [k, sel] of [['stagione', '[data-cpm=stagione2656]'], ['gradini', '[data-gradini235]']]) { try { const l = page.locator(sel).first(); await l.evaluate(e => e.scrollIntoView({ block: 'center' })); await sleep(300); await page.evaluate(() => document.querySelectorAll('[role=status],[aria-live]').forEach(x => { x.style.visibility = 'hidden'; })); const b = await l.boundingBox(); const y = Math.max(0, Math.round(b.y - 40)); await page.screenshot({ path: path.join(OUT, `${nome}-${k}.png`), clip: { x: 0, y, width: w, height: Math.min(758 - y, Math.round(b.height + 80)) } }); } catch (_e) {} }
  await page.close(); return m;
}
const esiti = [];
for (const [w, ts] of [[360, 200], [412, 200], [360, 100]]) { const m = await caso(w, ts, false); const ok = m.stagione && m.gradini && m.stagione.n === 0 && m.gradini.n === 0; esiti.push(ok); console.log(`verde ${w}/${ts}`, JSON.stringify(m), ok ? 'ok' : 'NO'); }
const r = await caso(360, 200, true); const cade = r.stagione && r.gradini && r.stagione.n > 0 && r.gradini.n > 0; console.log('rosso 360/200', JSON.stringify(r), cade ? 'cade' : 'NON CADE');
const passa = esiti.every(Boolean);
console.log(`ESITO testo-2656: VERDE ${passa ? 'PASSA' : 'NO'} · ROSSO ${cade ? 'CADE' : 'NON CADE'}`);
await browser.close(); srv.close(); process.exit(passa && cade ? 0 : 1);
