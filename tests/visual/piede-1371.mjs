#!/usr/bin/env node
/* [giro 1371 · PO-1598] GUARDIANO «sotto il tasto di fine partita non scorre niente».
   Misura 1371: nella Zona Mista il piede (piede202, fermo in basso dal giro 1304) si ferma 28 px SOPRA il fondo, perche' lo scorritore
   (.cpm-scroll) ha 28 px di imbottitura sotto; in quella striscia passavano tabellino, statistiche e rassegna mentre si scorre.
   Gioca la partita vera del provino (pilota automatico seedato) a 412x915 col testo +30% e a 360x740, poi scorre la Zona Mista in tre
   punti e fotografa la striscia fra il piede e il fondo dello schermo: pretende che sia a tinta unita (scarto massimo dei pixel dal
   colore di fondo sotto 12 su 255 per canale, al piu' 1% di pixel fuori). Rosso (--rosso, __CPM_NO_G1371): deve cadere.
   CPM_FOTO=1 scrive le strisce in out/piede-1371/. Uso: node piede-1371.mjs [--rosso] */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso');
const OUT = 'out/piede-1371'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const CONF = [['412g', 412, 915, true], ['360n', 360, 740, false]];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const esiti = await Promise.all(CONF.map(async ([nome, w, h, grande]) => {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(e.message));
  await page.addInitScript((r) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1371 = 1; }, ROSSO);
  await openMatch(page, port, { skipLoadAll: true, name: 'Piede' + w });
  if (grande) await page.evaluate(() => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:130%!important;text-size-adjust:130%!important}`; document.head.appendChild(st); });
  await page.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 1300, policy: 'seeded', tickMs: 300 }));
  const fine = await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'ended', null, { timeout: 300000 }).then(() => true).catch(() => false);
  const righe = []; let sporche = 0, viste = 0;
  if (fine) { await sleep(3000);
    for (const y of [300, 900, 1800]) {
      const m = await page.evaluate(y => { const p = document.querySelector('[data-cpm="piede202"]'); if (!p) return null; let s = p.parentElement; while (s && !(s.scrollHeight > s.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(s).overflowY))) s = s.parentElement; if (!s) return null;
        s.scrollTop = Math.min(y, s.scrollHeight - s.clientHeight - 40); const r = p.getBoundingClientRect(), sr = s.getBoundingClientRect(); return { pb: Math.ceil(r.bottom), fondo: Math.floor(Math.min(sr.bottom, innerHeight)), st: s.scrollTop }; }, y);
      if (!m) { righe.push('piede non trovato'); continue; } await sleep(500);
      const alt = m.fondo - m.pb - 2; if (alt < 4) { righe.push(`striscia ${alt} px`); viste++; continue; }
      const buf = await page.screenshot({ clip: { x: 0, y: m.pb + 1, width: w, height: alt } }); const png = PNG.sync.read(buf); viste++;
      if (process.env.CPM_FOTO) fs.writeFileSync(`${OUT}/${ROSSO ? 'rosso' : 'verde'}-${nome}-${y}.png`, buf);
      const d = png.data; const ref = [d[0], d[1], d[2]]; let fuori = 0; const tot = png.width * png.height;
      for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - ref[0]) > 12 || Math.abs(d[i + 1] - ref[1]) > 12 || Math.abs(d[i + 2] - ref[2]) > 12) fuori++;
      const q = fuori / tot; if (q > 0.01) sporche++; righe.push(`scorrimento ${m.st}: striscia ${alt} px, pixel non di fondo ${(q * 100).toFixed(1)}%`);
    } }
  await ctx.close();
  console.log(`${nome}: ${fine ? righe.join(' · ') : 'partita non finita'}${err.length ? ' · errori ' + err[0].slice(0, 100) : ''}`);
  return { ok: fine && viste === 3 && !sporche && !err.length, cade: sporche > 0 };
}));
await b.close(); srv.close();
if (ROSSO) { const cade = esiti.some(e => e.cade); console.log(cade ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const n = esiti.filter(e => e.ok).length; console.log(n === CONF.length ? `VERDE: PASSA (${n}/${CONF.length})` : `VERDE: CADE (${n}/${CONF.length})`); process.exit(n === CONF.length ? 0 : 1);
