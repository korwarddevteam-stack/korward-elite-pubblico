// [giro 1382 · PO-1609] Scheda Nazionale, riga dei numeri (Presenze · Gol · Media gol · ruolo): nessuna etichetta esce dalla sua
// colonna (a 360 px col testo grande «Presenze» e «Media gol» passavano oltre il divisore) e niente «Status» in inglese. Salvataggio
// di prova con presenze in Nazionale, 360x740 al 130% e 412x915. Verde + rosso (__CPM_NO_G1382). CPM_FOTO=1 → out/naz-1382/.
import { startServer, launchBrowser, installCdnRoutes, sleep, SAVE, INIT, entraInCarriera } from './c178-graf-lib.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/naz-1382'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[360, 740, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1382 = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  await page.addInitScript(pc => { const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }; f(); }, pc);
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  await entraInCarriera(page, errori);
  await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('nazionale'); }); await sleep(1400);
  const r = await page.evaluate(() => { const et = [...document.querySelectorAll('[data-cpm="naz1291-et"]')]; if (!et.length) return null;
    const fuori = et.filter(e => { const c = e.parentElement.getBoundingClientRect(), x = e.getBoundingClientRect(); return e.scrollWidth > e.clientWidth + 1 || x.left < c.left - 1 || x.right > c.right + 1; }).map(e => e.innerText);
    const status = [...document.querySelectorAll('.cpm-scroll div')].some(d => d.children.length === 0 && d.innerText.trim() === 'Status');
    return { n: et.length, fuori, status }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}.png` });
  const ok = !!r && r.fuori.length === 0 && !r.status;
  if (!ok) tutteVerdi = false;
  righe.push(`${w}/${pc}%: etichette ${r ? r.n : '?'} · fuori dalla colonna ${r ? (r.fuori.join(', ') || 'nessuna') : '?'} · «Status» ${r && r.status ? 'si' : 'no'} → ${ok ? 'ok' : 'NO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] naz-1382: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
