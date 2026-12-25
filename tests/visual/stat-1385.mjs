// [giro 1385 · PO-1612] Profilo, «Questa stagione»: in ogni riga di tre caselle i numeri stanno alla stessa altezza e ogni etichetta
// sta su una riga sola. 360x740 al 130% e 412x915. Verde + rosso (__CPM_NO_G1385). CPM_FOTO=1 → out/stat-1385/.
import { startServer, launchBrowser, installCdnRoutes, sleep, SAVE, INIT, entraInCarriera } from './c178-graf-lib.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/stat-1385'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[360, 740, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1385 = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  await page.addInitScript(pc => { const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }; f(); }, pc);
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  await entraInCarriera(page, errori);
  await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('profile'); }); await sleep(1400);
  const r = await page.evaluate(() => { const v = [...document.querySelectorAll('[data-cpm="stat1293"]')].filter(x => x.offsetParent); if (v.length < 3) return null;/* [giro 2551] gol e assist di carriera stanno nella striscia sotto la figurina: qui tre caselle e il valore */
    v[0].scrollIntoView({ block: 'center' });
    const top = v.map(x => Math.round(x.getBoundingClientRect().top));
    const lab = v.map(x => { const l = x.previousElementSibling; const lh = parseFloat(getComputedStyle(l).lineHeight) || parseFloat(getComputedStyle(l).fontSize) * 1.3; return Math.round(l.getBoundingClientRect().height / lh); });
    return { top, lab }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}.png` });
  const ok = !!r && [0, 3].filter(i => r.top.length > i).every(i => Math.max(...r.top.slice(i, i + 3)) - Math.min(...r.top.slice(i, i + 3)) <= 1) && r.lab.every(n => n <= 1);
  if (!ok) tutteVerdi = false;
  righe.push(`${w}/${pc}%: numeri in alto a ${r ? r.top.join('/') : '?'} · righe delle etichette ${r ? r.lab.join('/') : '?'} → ${ok ? 'ok' : 'NO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] stat-1385: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
