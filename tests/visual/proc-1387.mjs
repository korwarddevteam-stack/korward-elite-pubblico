// [giro 1387 · PO-1614] Agente, «Il tuo procuratore»: la colonna col nome e' larga almeno 160 px (il riquadro «Mercato» scende sotto
// se non c'e' posto) e «Licenzia il procuratore» sta su una riga. 360x740 al 130% e 412x915. Verde + rosso (__CPM_NO_G1387).
import { startServer, launchBrowser, installCdnRoutes, sleep, SAVE, INIT, entraInCarriera } from './c178-graf-lib.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/proc-1387'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[360, 740, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1387 = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  await page.addInitScript(pc => { const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }; f(); }, pc);
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  await entraInCarriera(page, errori);
  await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('agente'); }); await sleep(1400);
  const r = await page.evaluate(() => { const row = document.querySelector('[data-cpm="proc1387"]'); const bt = document.querySelector('[data-cpm="licenzia1387"]'); if (!row || !bt) return null;
    row.scrollIntoView({ block: 'center' }); const z = parseFloat(getComputedStyle(document.querySelector('.cpm-scroll') || document.body).zoom) || 1;
    const col = row.firstElementChild.getBoundingClientRect().width / z; const fs = parseFloat(getComputedStyle(bt).fontSize); const pad = parseFloat(getComputedStyle(bt).paddingTop) + parseFloat(getComputedStyle(bt).paddingBottom);
    const righe = Math.round((bt.getBoundingClientRect().height / z - pad - 2) / (fs * 1.25));
    return { col: Math.round(col), righe }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}.png` });
  const ok = !!r && r.col >= 160 && r.righe <= 1;
  if (!ok) tutteVerdi = false;
  righe.push(`${w}/${pc}%: colonna del procuratore ${r ? r.col : '?'} px · tasto Licenzia ${r ? r.righe : '?'} riga/e → ${ok ? 'ok' : 'NO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] proc-1387: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
