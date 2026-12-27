// [giro 1433 · PO-1660] Barra in basso: col testo grande «☕ Sostieni il progetto» va su due righe; la striscia non deve superare
// 60 px (era 72: barre + schede 155 px su 640). Testo normale: striscia uguale a prima (45 px). La striscia resta dov'e' (sopra le schede).
// 360x640 al 130% e 412x915 al 100%. Verde + rosso (__CPM_NO_G1433).
import { startServer, launchBrowser, installCdnRoutes, sleep, SAVE, INIT, entraInCarriera } from './c178-graf-lib.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc, max] of [[360, 640, 130, 60], [412, 915, 100, 46]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1433 = 1; window.__CPM_NO_G1575 = 1;/* [giro 3068] dal giro 1575 la scritta si rimpicciolisce per stare su una riga e nasconde il difetto: il rosso toglie anche quella */ });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  await page.addInitScript(pc => { const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }; f(); }, pc);
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  await entraInCarriera(page, errori);
  await page.evaluate(() => { window.__CPM_CAREER.dismiss(); }); await sleep(1000);
  const r = await page.evaluate(() => { const st = document.querySelector('.cpm-nav-strisce'), tb = document.querySelector('.cpm-nav-tabs'); if (!st || !tb) return null;
    const bs = [...st.querySelectorAll('button')]; const q = st.getBoundingClientRect(), t = tb.getBoundingClientRect();
    return { h: Math.round(q.height), sopra: q.bottom <= t.top + 1, bt: bs.map(x => Math.round(Math.max(x.getBoundingClientRect().height, parseFloat(getComputedStyle(x, '::after').height) || 0)))/* [giro 2234] area di tocco = riquadro ∪ ::after di .cpm-t40 */, testo: bs.map(x => x.innerText.replace(/\s+/g, ' ').trim()) }; });
  const ok = !!r && r.h <= max && r.sopra && r.bt.every(x => x >= 44) && /Sostieni il progetto/.test(r.testo[0] || '');
  if (!ok) tutteVerdi = false;
  righe.push(`${w}x${h}/${pc}%: striscia ${r ? r.h : '?'} px (tetto ${max}) · tasti ${r ? r.bt.join('/') : '?'} px · sopra le schede ${r ? r.sopra : '?'} → ${ok ? 'ok' : 'NO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] strisce-1433: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
