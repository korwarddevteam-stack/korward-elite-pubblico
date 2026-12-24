#!/usr/bin/env node
/* [giro 1988 / PO-2215 «la grafica della partita come una vera diretta»] GUARDIANO — IL MAXISCHERMO HA STEMMI E COLORI.
   Partita vera dalla carriera di prova (FC Tyneside - FC Merseyside), telefono 360x780. Si legge la tela del maxischermo (solo banco,
   __CPM_SBTELA1040) e si misura, per ciascuna squadra:
     fascia  quota di pixel della fascia sotto la sigla (124x10 a y 196 della tela da 512) uguali al colore del club (entro 40 per canale)
     stemma  quota di pixel nel riquadro dello stemma (68x75) diversi dal fondo dello schermo
   verde: fascia >= 0,9 e stemma >= 0,35 per entrambe. rosso (FL=__CPM_NO_G1988): schermo di prima, il guardiano lo deve vedere.
   Foto della tela in out/maxischermo-1988-<braccio>.png. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const ROSSO = (process.env.FL || '').includes('__CPM_NO_G1988');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let esito = 1;
try {
  const ctx = await b.newContext({ viewport: { width: 360, height: 780 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => { window.__CPM_GLB = false; if (o.r) window.__CPM_NO_G1988 = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: SAVE, r: ROSSO });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 30000 });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 7, policy: 'seeded', tickMs: 300 }));
  await page.waitForFunction(() => !!window.__CPM_SBTELA1040, null, { timeout: 240000 }); await sleep(1500);
  const R = await page.evaluate(() => { const c = window.__CPM_SBTELA1040, g = c.getContext('2d'), k = c.width / 512;
    const hx = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
    const fondo = [7, 11, 22];
    const quota = (x, y, w, h, f) => { const d = g.getImageData(Math.round(x * k), Math.round(y * k), Math.round(w * k), Math.round(h * k)).data; let n = 0, s = 0; for (let i = 0; i < d.length; i += 4) { n++; if (f(d[i], d[i + 1], d[i + 2])) s++; } return +(s / n).toFixed(3); };
    const vicino = (C, t) => (r, gg, bb) => Math.abs(r - C[0]) <= t && Math.abs(gg - C[1]) <= t && Math.abs(bb - C[2]) <= t;
    const T = window.__CPM_CAREER && null; const sq = [document.querySelector('[data-cpm="scudo-casa"]'), document.querySelector('[data-cpm="scudo-ospiti"]')];
    const club = n => (CLUBS.find(x => x.n === n) || {}).c || null;
    const cs = [club('FC Tyneside'), club('FC Merseyside')];
    return [100, 412].map((x, i) => ({ fascia: quota(x - 60, 197, 120, 8, vicino(hx(cs[i]), 40)), stemma: quota(x - 30, 62, 60, 66, (r, gg, bb) => !vicino(fondo, 18)(r, gg, bb)) }))
      .concat([{ png: c.toDataURL('image/png') }]); });
  fs.writeFileSync(`out/maxischermo-1988-${ROSSO ? 'rosso' : 'verde'}.png`, Buffer.from(R[2].png.split(',')[1], 'base64'));
  const M = R.slice(0, 2); console.log(`[${ROSSO ? 'rosso' : 'verde'}] casa ${JSON.stringify(M[0])} · ospiti ${JSON.stringify(M[1])} · errori ${errs.length}`);
  const ok = M.every(m => m.fascia >= 0.9 && m.stemma >= 0.35) && errs.length === 0;
  if (ROSSO) { console.log(!ok ? 'rosso visto: senza stemmi e fasce il guardiano lo dice' : 'ROSSO NON VISTO'); esito = ok ? 1 : 0; }
  else { console.log(ok ? 'VERDE: sul maxischermo stemmi e colori delle due squadre' : 'ROSSO: maxischermo senza stemmi o colori'); esito = ok ? 0 : 1; }
} finally { await b.close(); srv.close(); }
process.exit(esito);
