// [giro 1435 · PO-1662] Club, spogliatoio, riquadro «Fascia»: a 360 col testo al 130% capitano e vice stavano su una riga sola e il nome
// del vice restava di 36 px («Jacopo R…»). Ora i due nomi sono interi (nessun taglio coi puntini), a 360x640/130% e a 412x915/100%.
// Verde + rosso (__CPM_NO_G1435). CPM_FOTO=1 → out/fascia-1435/.
import { startServer, launchBrowser, installCdnRoutes, sleep, SAVE, INIT, entraInCarriera } from './c178-graf-lib.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/fascia-1435'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[360, 640, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: process.env.CPM_FOTO ? 2 : 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1435 = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  await page.addInitScript(pc => { const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }; f(); }, pc);
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  await entraInCarriera(page, errori);
  await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('club'); }); await sleep(1400);
  for (let k = 0; k < 3 && !(await page.$('[data-cpm="fascia434"]')); k++) { await page.evaluate(() => { for (const x of document.querySelectorAll('.cpm-scroll [aria-expanded="false"]')) try { x.click(); } catch (e) {} }); await sleep(600); }
  const r = await page.evaluate(() => { const f = document.querySelector('[data-cpm="fascia434"]'); if (!f) return null; f.scrollIntoView({ block: 'center' });
    return ['cap', 'vice'].map(k => { const e = f.querySelector(`[data-cpm="fascia434-${k}"]`); return e ? { t: e.innerText, sw: e.scrollWidth, cw: e.clientWidth } : null; }); });
  if (process.env.CPM_FOTO) { const f = await page.$('[data-cpm="fascia434"]'); if (f) await f.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}.png` }); }
  const ok = !!r && r.every(x => x && x.t && x.sw <= x.cw + 1);
  if (!ok) tutteVerdi = false;
  righe.push(`${w}/${pc}%: ${r ? r.map(x => x ? `«${x.t}» ${x.cw}/${x.sw} px` : '?').join(' · ') : 'riquadro Fascia non trovato'} → ${ok ? 'ok' : 'NO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] fascia-1435: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
