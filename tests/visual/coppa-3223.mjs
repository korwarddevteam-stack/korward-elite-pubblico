#!/usr/bin/env node
/* [giro 3223 · PO-3450 «sembra un calice di vino», Antonio 27/12 13:36] GUARDIANO DEL SEGNO DELLA COPPA.
   Il segno «coppe» (tutte le 🏆 del gioco) reso a 96 px dalla pagina vera, a 360 e 412 px di larghezza.
   VERDE: 🏆 va a «coppe» · in alto due manici staccati dalla coppa (righe con quattro tratti d'inchiostro) · larga quasi quanto alta.
   ROSSO __CPM_NO_G3223: il calice di prima, nessun manico e figura stretta. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apriBancoV2 } from './lib/banco-v2.mjs';
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(), fail = [];
for (const w of [360, 412]) { const errs = [], { ctx, page } = await apriBancoV2(b, port, { k: 't' + w, w, h: 915, touch: true }, { errs });
  const [v, r] = await page.evaluate(async () => { window.__CPM_G2794 = 1; const out = [];
    for (const rosso of [0, 1]) { window.__CPM_NO_G3223 = rosso; const m = /<svg[\s\S]*<\/svg>/.exec(segnoHtml2797('🏆', 96).replace(/currentColor/g, '#000')); if (!m) { out.push(null); continue; }
      const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(m[0].includes('xmlns') ? m[0] : m[0].replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')); await img.decode();
      const c = document.createElement('canvas'); c.width = c.height = 96; const g = c.getContext('2d'); g.drawImage(img, 0, 0, 96, 96); const d = g.getImageData(0, 0, 96, 96).data, ink = (x, y) => d[(y * 96 + x) * 4 + 3] > 100;
      let x0 = 96, x1 = -1, y0 = 96, y1 = -1, righe = 0; for (let y = 0; y < 96; y++) { let tr = 0, p = false; for (let x = 0; x < 96; x++) { const k = ink(x, y); if (k) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } if (k && !p) tr++; p = k; } if (tr >= 4) righe++; }
      out.push({ mappa: SEGNI2798['🏆'], manici: righe, rapporto: +((x1 - x0 + 1) / (y1 - y0 + 1)).toFixed(2) }); } return out; });
  console.log(w + ' px · verde ' + JSON.stringify(v) + ' · rosso ' + JSON.stringify(r)); await ctx.close();
  if (!v || !r) { fail.push(w + ': non giudicato'); continue; }
  if (v.mappa !== 'coppe') fail.push(`${w}: 🏆 va a ${v.mappa}`); if (v.manici < 5) fail.push(`${w}: manici non visibili (${v.manici} righe)`); if (v.rapporto < 0.85) fail.push(`${w}: figura stretta ${v.rapporto}`);
  if (r.manici > 0 || r.rapporto > 0.8) fail.push(`${w}: il braccio rosso non mostra il calice`); if (errs.length) fail.push('errori di pagina'); }
await b.close(); srv.close(); console.log(fail.length ? '❌ coppa-3223 ROSSO: ' + fail.join(' · ') : '✅ coppa-3223 VERDE'); process.exit(fail.length ? 1 : 0);
