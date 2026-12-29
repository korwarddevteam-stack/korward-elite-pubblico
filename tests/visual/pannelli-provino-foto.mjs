#!/usr/bin/env node
/* FOTO E MISURE dello stadio dei provini (strumento, non guardiano): partita vera del provino coi corpi veri, vista da PC.
   CPM_ROSSO=1 = muro di cemento di prima. Foto in out/pannelli-provino/. */
import { startServer, launchBrowser, installCdnRoutes, openMatch, matchPhase, sleep, __dirname } from './lib/harness.mjs';
import fs from 'node:fs'; import path from 'node:path';
const R = !!process.env.CPM_ROSSO, B = R ? 'prima' : 'dopo', OUT = path.join(__dirname, '..', 'out', 'pannelli-provino'); fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const page = await ctx.newPage(); await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_TOD = 'day'; window.__CPM_PRESENT = 1; window.__CPM_WALKTEST74 = 1; window.__CPM_PREP246 = 1; window.__CPM_REC = 1; if (r) window.__CPM_NO_PANNPROV = 1; window.__T = []; setInterval(() => { if (!window.__CPM_PHASE && !/PROVINO/i.test(document.body.innerText)) return; const x = [...document.querySelectorAll('button')].filter(b => b.offsetParent); window.__T = x.map(b => b.textContent.trim().slice(0, 40)); const y = x.find(b => /Vedi le formazioni|Ingresso in campo|Siamo pronti|Scendi in campo|Vai in campo|^Avanti|Ho capito/i.test(b.textContent) && !/Salta/i.test(b.textContent)); if (y) y.click(); }, 900); }, R);
const t0 = Date.now(); setTimeout(() => page.screenshot({ path: '/tmp/s' + B + '.png' }).then(() => page.evaluate(() => window.__T)).then(x => console.log('45s', x)).catch(() => {}), 45000); await openMatch(page, srv.address().port, { skipLoadAll: true, name: 'Galleria' }); console.log(B, 'aperta in', Date.now() - t0, 'ms');
const foto = async n => { await page.screenshot({ path: path.join(OUT, `${B}-${n}.png`), timeout: 90000 }); console.log('foto', n, await matchPhase(page)); };
const visto = {}; let fine = Date.now() + (+process.env.CPM_MS || 240000);
while (Date.now() < fine && !(visto.ingresso && visto.azione)) {
  const p = await matchPhase(page);
  if (p === 'walkout' && !visto.ingresso) { for (const k of [1, 2, 3]) { await sleep(k > 1 ? 7000 : 5000); if (await matchPhase(page) === 'walkout') await foto('ingresso' + k); } visto.ingresso = 1; }
  else if (/^hl_(choose|move)/.test(p || '') && !visto.azione) { await sleep(2500); await foto('azione'); visto.azione = 1; for (const [n, c] of [['angolo', { x: 25, y: 4, z: 8, lx: 52, ly: 1.5, lz: 30 }], ['curva', { x: 5, y: 6, z: -20, lx: 60, ly: 4, lz: 20 }], ['tribuna', { x: 0, y: 8, z: 10, lx: 0, ly: 3, lz: -40 }]]) { await page.evaluate(c => { window.__CPM_CAM904 = c; }, c); await sleep(3000); await foto(n); } }
  if (p !== visto.p) { visto.p = p; console.log('fase', p, Date.now() - t0); }
  await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => b.offsetParent && /Vedi le formazioni|Ingresso in campo|Siamo pronti|Scendi in campo|Inizia la partita|Calcio d.inizio|Ho capito/i.test(b.textContent)); if (x) x.click(); }).catch(() => {});
  if (visto.ingresso && p === 'playing' && !visto.forza) { visto.forza = 1; await sleep(3000); await foto('partita'); await page.evaluate(() => window.__CPM_FORCE_SIT(13, true)); }
  await sleep(700);
}
const m = await page.evaluate(() => ({ heap: Math.round(performance.memory.usedJSHeapSize / 1e6), ph: window.__CPM_PHASE() }));
console.log(B, JSON.stringify(m), 'errori', errs); await b.close(); srv.close();
