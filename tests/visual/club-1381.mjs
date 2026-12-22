// [giro 1381 · PO-1608] Scheda Club: il nome del club nella fascia sta al massimo su DUE righe (prima «FC SALERNUM 1919» andava su
// tre a 360 px col testo grande, perche' il corpo guardava solo la parola piu' lunga). Salvataggio di prova (FC Salernum 1919),
// 360x740 al 130% e 412x915. Verde + rosso (__CPM_NO_G1381). CPM_FOTO=1 → out/club-1381/.
import { startServer, launchBrowser, installCdnRoutes, sleep, SAVE, INIT, entraInCarriera } from './c178-graf-lib.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/club-1381'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[360, 740, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1381 = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  await page.addInitScript(pc => { const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }; f(); }, pc);
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  await entraInCarriera(page, errori);
  await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('club'); }); await sleep(1400);
  const r = await page.evaluate(() => { const sc = document.querySelector('.cpm-scroll'); if (sc) sc.scrollTop = 0;
    const f = document.querySelector('[data-cpm="club-v2"]'); if (!f) return null;
    const sp = [...f.querySelectorAll('span')].find(x => /salernum/i.test(x.innerText || '') && !x.querySelector('span')); if (!sp) return null;
    const lh = parseFloat(getComputedStyle(sp).lineHeight) || parseFloat(getComputedStyle(sp).fontSize) * 1.2;
    return { righe: Math.round(sp.getBoundingClientRect().height / lh), t: sp.innerText.replace(/\s+/g, ' ') }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}.png` });
  const ok = !!r && r.righe <= 2;
  if (!ok) tutteVerdi = false;
  righe.push(`${w}/${pc}%: nome «${r ? r.t : '?'}» su ${r ? r.righe : '?'} righe → ${ok ? 'ok' : 'NO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] club-1381: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
