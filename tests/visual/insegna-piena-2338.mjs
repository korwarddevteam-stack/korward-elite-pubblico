/* Giro 2338 / PO-2565 — l'insegna luminosa col nome dello stadio e' piena: per il nome di ogni club la striscia che scorre non ha tratti neri
   piu' lunghi di un terzo di quello che si vede, e la giunta non taglia lettere. Rosso: __CPM_NO_G2338 (nome scritto una volta sola). */
import { startServer, launchBrowser, installCdnRoutes, openMatch } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser();
async function braccio(rosso) {
  const page = await b.newPage({ viewport: { width: 384, height: 758 } }), err = []; page.on('pageerror', e => err.push(String(e))); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G2338 = 1; }, rosso);
  await openMatch(page, srv.address().port, { skipLoadAll: true, name: 'Insegna' });
  await page.waitForFunction(() => typeof window.__CPM_LED2338 === 'function', null, { timeout: 60000 });
  const r = await page.evaluate(() => {
    const nomi = [...new Set(CLUBS.map(c => String(getStadiumName(c) || '').toUpperCase()).filter(Boolean))]; let peggio = 0, chi = '', giunte = 0;
    for (const n of nomi) { const t = window.__CPM_LED2338(n + '   •   ', '#ffb020'), W = 2048, d = t.image.getContext('2d').getImageData(0, 0, W, 128).data, acc = [];
      for (let x = 0; x < W; x++) { let m = 0; for (let y = 34; y < 100; y++) m = Math.max(m, d[(y * W + x) * 4]); acc.push(m > 150); }
      let run = 0, max = 0; for (let x = 0; x < W * 2; x++) { if (acc[x % W]) run = 0; else max = Math.max(max, ++run); } if (acc[0] && acc[W - 1]) giunte++;
      const q = Math.min(1, max / (W * t.repeat.x)); if (q > peggio) { peggio = q; chi = n; } t.dispose(); }
    return { nomi: nomi.length, peggio: +peggio.toFixed(2), chi, giunte }; });
  await page.close(); return { ...r, errori: err.length };
}
const [v, r] = await Promise.all([braccio(false), braccio(true)]); await b.close(); srv.close();
console.log('verde', JSON.stringify(v), '\nrosso', JSON.stringify(r));
const ok = v.nomi > 100 && v.peggio <= .34 && !v.giunte && !v.errori, x = r.peggio > .5;
console.log(ok && x ? 'VERDE: insegna piena per tutti gli stadi; braccio rosso visto rosso' : `ROSSO: verde=${ok} rosso visto=${x}`); process.exit(ok && x ? 0 : 1);
