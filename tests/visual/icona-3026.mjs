/* [giro 3026 · PO-3253] guardiano: IL SEGNO DELLO STADIO NON SEMBRA PIU' UNA TORTA (Antonio 26/12 18:15, attesa «Si entra in campo»).
   Il segno «club» (🏟 e le altre emoji di stadi ed edifici) era un cilindro di lato con un'asticella in cima: la candelina.
   Misura sul disegno vero della pagina (segnoHtml2797, quello che sostituisce l'emoji nell'attesa), reso a 96 px:
   la riga piu' alta con inchiostro e' larga quanto la figura (bordo degli spalti) e non una punta stretta al centro (la candelina),
   e la figura e' piu' larga che alta (campo visto dall'alto). Controlla anche che 🏟 vada ancora al segno «club» e che gli edifici che
   non sono stadi (🏛 🏢 🏦 🏗) vadano al palazzo «hotel» (coordinatore 26/12 18:23).
   VERDE: punta in cima larga almeno meta' della figura · larghezza/altezza >= 1,1 · 🏟 → club · nessun errore di pagina.
   ROSSO __CPM_NO_G3026: il disegno di prima, la punta in cima e' stretta (deve risultare rossa). */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apriBancoV2 } from './lib/banco-v2.mjs';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const esiti = {};
for (const rosso of [false, true]) {
  const errs = []; const { ctx, page } = await apriBancoV2(b, port, { k: 't412', w: 412, h: 915, touch: true }, { errs });
  esiti[rosso ? 'rosso' : 'verde'] = await page.evaluate(async (R0) => {
    window.__CPM_G2794 = 1; if (R0) window.__CPM_NO_G3026 = 1; else delete window.__CPM_NO_G3026;
    const mappa = (typeof SEGNI2798 !== 'undefined') ? SEGNI2798['🏟'] : null;
    const edifici = ['🏛', '🏢', '🏦', '🏗'].map(e => (typeof _ALTRI2940 !== 'undefined' ? _ALTRI2940[e] : null));
    const html = segnoHtml2797('🏟️', 96).replace(/currentColor/g, '#000');
    const svg = /<svg[\s\S]*<\/svg>/.exec(html); if (!svg) return { err: 'nessun disegno', mappa };
    const src = svg[0].includes('xmlns') ? svg[0] : svg[0].replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(src); await img.decode();
    const c = document.createElement('canvas'); c.width = c.height = 96; const g = c.getContext('2d'); g.drawImage(img, 0, 0, 96, 96);
    const d = g.getImageData(0, 0, 96, 96).data; let x0 = 96, x1 = -1, y0 = 96, y1 = -1;
    const ink = (x, y) => d[(y * 96 + x) * 4 + 3] > 100;
    for (let y = 0; y < 96; y++) for (let x = 0; x < 96; x++) if (ink(x, y)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    if (x1 < 0) return { err: 'disegno vuoto', mappa };
    let a = 96, z = -1; for (let y = y0; y < y0 + 3; y++) for (let x = 0; x < 96; x++) if (ink(x, y)) { a = Math.min(a, x); z = Math.max(z, x); }
    const W = x1 - x0 + 1, H = y1 - y0 + 1;
    return { mappa, edifici, punta: (z - a + 1) / W, rapporto: W / H, W, H };
  }, rosso);
  esiti[rosso ? 'rosso' : 'verde'].errs = errs.length;
  console.log(rosso ? 'rosso' : 'verde', JSON.stringify(esiti[rosso ? 'rosso' : 'verde']));
  await ctx.close();
}
await b.close(); srv.close();
const v = esiti.verde, r = esiti.rosso, fail = [];
if (v.err || r.err) fail.push('non giudicato: ' + (v.err || r.err));
else {
  if (!v.edifici || v.edifici.some(k => k !== 'hotel')) fail.push(`verde: le emoji di edifici (🏛 🏢 🏦 🏗) vanno a ${JSON.stringify(v.edifici)}, non al palazzo «hotel»`);
  if (v.mappa !== 'club') fail.push(`verde: 🏟 va al segno ${v.mappa}, non a «club»`);
  if (!(v.punta >= 0.5)) fail.push(`verde: in cima c'e' una punta stretta (${v.punta.toFixed(2)} della larghezza), sembra ancora la candelina`);
  if (!(v.rapporto >= 1.1)) fail.push(`verde: figura larga/alta ${v.rapporto.toFixed(2)}`);
  if (!(r.punta < 0.25)) fail.push(`rosso: punta ${r.punta.toFixed(2)}, il braccio rosso non mostra la torta di prima`);
  if (v.errs || r.errs) fail.push('errori di pagina');
}
console.log(fail.length ? '❌ icona-3026 ROSSO: ' + fail.join(' · ') : `✅ icona-3026 VERDE: punta in cima ${v.punta.toFixed(2)} (rosso ${r.punta.toFixed(2)}), larga/alta ${v.rapporto.toFixed(2)}`);
process.exit(fail.length ? 1 : 0);
