// [giro 1389 · PO-1616] Club, «La stagione N»: le etichette Ambizione del club / Obiettivo / Adesso stanno su una riga e la media
// voto e' scritta «6,85 · 7 partite». 360x740 al 130% e 412x915. Verde + rosso (__CPM_NO_G1389). CPM_FOTO=1 → out/stagione-1389/.
import { startServer, launchBrowser, installCdnRoutes, sleep, SAVE, INIT, entraInCarriera } from './c178-graf-lib.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/stagione-1389'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[360, 740, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1389 = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  await page.addInitScript(pc => { const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }; f(); }, pc);
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  await entraInCarriera(page, errori);
  await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('club'); }); await sleep(1400);
  const r = await page.evaluate(() => { const sec = document.querySelector('[data-cpm="stagione337"]'); if (!sec) return null; sec.scrollIntoView({ block: 'start' });
    const et = [...sec.querySelectorAll('span')].filter(x => /^(Ambizione del club|Obiettivo|Adesso)$/.test(x.innerText.trim()));
    const righe = et.map(x => { const lh = parseFloat(getComputedStyle(x).lineHeight) || parseFloat(getComputedStyle(x).fontSize) * 1.3; return Math.round(x.getBoundingClientRect().height / lh); });
    const voto = [...sec.querySelectorAll('span')].filter(x => x.classList.contains('cpm-num')).map(x => x.innerText.trim()).find(t => /partit|gare/.test(t)) || '';
    return { righe, voto }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}.png` });
  const ok = !!r && r.righe.length >= 2 /* [giro 2550] l'ambizione uguale all'obiettivo non fa piu' riga a se' */ && r.righe.every(n => n <= 1) && /^\d+,\d+ · \d+ partit[ae]$/.test(r.voto);
  if (!ok) tutteVerdi = false;
  righe.push(`${w}/${pc}%: righe delle etichette ${r ? r.righe.join('/') : '?'} · media voto «${r ? r.voto : '?'}» → ${ok ? 'ok' : 'NO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] stagione-1389: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
