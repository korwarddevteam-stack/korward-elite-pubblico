#!/usr/bin/env node
/* [giro 1985 / PO-2212 «la grafica della partita come una vera diretta»] GUARDIANO — IL RIQUADRO DELLA SQUADRA NELLA BARRA SI VEDE.
   1) Partita vera dalla carriera di prova (FC Tyneside in casa, nero #0f0f0f), telefono 360x780: foto della barra, e dentro il riquadro
      di ciascuna squadra si misura il contrasto fra il bordo che si vede (fascia in basso) e il fondo della barra subito sotto il riquadro.
   2) Tutti i club del gioco: il bordo del riquadro (il piu' visibile fra colore sociale e fascia del secondo colore) contro il fondo.
   verde: contrasto misurato >= 1,6 per entrambe le squadre e per tutti i club. rosso (FL=__CPM_NO_G1985, eseguito da `npm run barra-1985`):
   il Tyneside torna sotto 1,6 (riquadro invisibile) e il guardiano deve dirlo. Foto out/barra-1985-<braccio>.png. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const ROSSO = (process.env.FL || '').includes('__CPM_NO_G1985'); const MIN = 1.6;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let esito = 1;
try {
  const ctx = await b.newContext({ viewport: { width: 360, height: 780 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(o => { window.__CPM_GLB = false; if (o.r) window.__CPM_NO_G1985 = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: SAVE, r: ROSSO });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 30000 });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 7, policy: 'seeded', tickMs: 300 }));
  await page.waitForFunction(() => window.__CPM_PHASE() === 'playing' && document.querySelector('[data-cpm="barra"] [data-cpm="scudo-casa"]'), null, { timeout: 120000 });
  await sleep(1500); await page.evaluate(() => window.__CPM_AUTOPLAY(false)).catch(() => {});
  const R = await page.evaluate(() => { const q = s => document.querySelector('[data-cpm="barra"] [data-cpm="' + s + '"]').getBoundingClientRect(); const B = document.querySelector('[data-cpm="barra"]').getBoundingClientRect();
    const g = r => ({ x: r.x, y: r.y, w: r.width, h: r.height }); return { casa: g(q('scudo-casa')), osp: g(q('scudo-ospiti')), barra: g(B) }; });
  const png = await page.screenshot({ clip: { x: 0, y: R.barra.y, width: 360, height: R.barra.h } });
  fs.writeFileSync(`out/barra-1985-${ROSSO ? 'rosso' : 'verde'}.png`, png);
  /* lettura dei pixel nella pagina stessa: la foto torna come immagine */
  const mis = await page.evaluate(async ({ b64, R }) => { const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0);
    const k = im.width / 360, lum = (r, gg, bb) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(gg) + 0.0722 * f(bb); };
    const media = (x0, x1, y) => { const d = g.getImageData(Math.round(x0 * k), Math.round(y * k), Math.max(1, Math.round((x1 - x0) * k)), 1).data; let r = 0, gg = 0, bb = 0, n = 0; for (let i = 0; i < d.length; i += 4) { r += d[i]; gg += d[i + 1]; bb += d[i + 2]; n++; } return lum(r / n, gg / n, bb / n); };
    const rap = (a, b2) => (Math.max(a, b2) + 0.05) / (Math.min(a, b2) + 0.05);
    const uno = r => { const y0 = r.y - R.barra.y, x0 = r.x + r.w * 0.3, x1 = r.x + r.w * 0.7; const bordo = media(x0, x1, y0 + r.h - 1.5), fondo = media(x0, x1, y0 + r.h + 3); return +rap(bordo, fondo).toFixed(2); };
    return { casa: uno(R.casa), osp: uno(R.osp) }; }, { b64: png.toString('base64'), R });
  const tutti = await page.evaluate(() => { const bg = TINTE.bg; let peggio = null; for (const t of CLUBS) { const s = bordoStriscia1985(t.c, t.c2); const m = /inset 0 -3px 0 (#[0-9a-f]{6})/i.exec(s.boxShadow || ''); const v = Math.max(_rap944(t.c, bg), m ? _rap944(m[1], bg) : 0); if (!peggio || v < peggio.v) peggio = { n: t.n, v: +v.toFixed(2) }; } return peggio; });
  console.log(`[${ROSSO ? 'rosso' : 'verde'}] riquadro casa ${mis.casa} · ospiti ${mis.osp} · club peggiore ${tutti.n} ${tutti.v} (soglia ${MIN})`);
  const ok = mis.casa >= MIN && mis.osp >= MIN && tutti.v >= MIN;
  if (ROSSO) { console.log(ok ? 'ROSSO NON VISTO: il guardiano non distingue' : 'rosso visto: senza la fascia il riquadro scuro sparisce'); esito = ok ? 1 : 0; }
  else { console.log(ok ? 'VERDE: i riquadri delle due squadre si staccano dal fondo' : 'ROSSO: un riquadro non si vede'); esito = ok ? 0 : 1; }
} finally { await b.close(); srv.close(); }
process.exit(esito);
