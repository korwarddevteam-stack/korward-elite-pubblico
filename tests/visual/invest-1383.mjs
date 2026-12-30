// [giro 1383 · PO-1610] Ufficio, «Investi un quarto del patrimonio»: i tre profili (Prudente · Bilanciato · Rischioso) stanno su
// UNA riga in tre colonne uguali (prima andavano a capo due sopra e uno sotto a 360 px col testo grande). Salvataggio di prova col
// patrimonio, 360x740 al 130% e 412x915. Verde + rosso (__CPM_NO_G1383). CPM_FOTO=1 → out/invest-1383/.
import { startServer, launchBrowser, installCdnRoutes, sleep, SAVE, INIT, entraInCarriera } from './c178-graf-lib.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/invest-1383'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[360, 740, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1383 = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  await page.addInitScript(pc => { const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }; f(); }, pc);
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  await entraInCarriera(page, errori);
  await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('ufficio'); }); await sleep(1400);
  // apre la fisarmonica che contiene i tasti, se chiusa, e li porta in vista
  await page.evaluate(() => { if (!document.querySelector('[data-cpm="invest24-prudente"]')) { const h = [...document.querySelectorAll('button')].find(x => /acquisti e investimenti/i.test(x.innerText || '')); if (h) h.click(); } });
  await sleep(800);
  const r = await page.evaluate(() => { const bt = ['prudente', 'bilanciato', 'rischioso'].map(k => document.querySelector(`[data-cpm="invest24-${k}"]`)); if (bt.some(x => !x)) return null;
    bt[0].scrollIntoView({ block: 'center' }); const R = bt.map(x => x.getBoundingClientRect());
    const tops = R.map(x => Math.round(x.top)), wid = R.map(x => Math.round(x.width));
    return { tops, wid, fuori: bt.filter(x => x.scrollWidth > x.clientWidth + 1).length }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}.png` });
  /* [giro 1325] dal giro 2525 un tasto per riga (colonna unica, __CPM_NO_G2525A rimette le tre colonne): vale una riga sola o tre righe, mai «due sopra e uno sotto» */ const _ordini = r ? new Set(r.tops.map(x => Math.round(x / 3))).size : 0; const ok = !!r && _ordini !== 2 && Math.max(...r.wid) - Math.min(...r.wid) <= 2 && r.fuori === 0;
  if (!ok) tutteVerdi = false;
  righe.push(`${w}/${pc}%: tasti in alto a ${r ? r.tops.join('/') : '?'} · larghi ${r ? r.wid.join('/') : '?'} · testo che esce ${r ? r.fuori : '?'} → ${ok ? 'ok' : 'NO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] invest-1383: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
