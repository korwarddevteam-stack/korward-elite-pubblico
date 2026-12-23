// [giro 1452 · PO-1679] Partita col telefono in orizzontale (844x390, 740x360): la scheda della partita aveva minHeight 500 e la vista 3D
// finiva 125 px sotto il bordo, con «Salta ingresso» fuori dallo schermo; la scheda d'ingresso (270 px) non entrava nella vista e copriva
// la testata. Misura all'ingresso in campo: vista 3D dentro lo schermo, «Salta ingresso» a vista, scheda dentro la vista e sopra il tasto;
// a 1280x720 tutto com'era (vista e tasto a vista). Partita vera dal salvataggio 194, corpi spenti. Verde + rosso (__CPM_NO_G1452).
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const S194 = JSON.parse(fs.readFileSync(new URL('./fixtures/save-194-primavera-w38.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[844, 390, 100], [740, 360, 100], [1280, 720, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page);
  page.on('pageerror', e => errori.push(w + ': ' + String(e.message).slice(0, 140)));
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1452 = 1; try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-match-speed', '1'); } catch (e) {} }, [S194, ROSSO]);
  await page.addInitScript(pc => { const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }; f(); }, pc);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/.test(x.textContent || '')).click());
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(2000);
  await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.playMatch(); });
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE(), null, { timeout: 30000 }); await sleep(1500);
  for (let i = 0; i < 60; i++) { const ph = await page.evaluate(() => window.__CPM_PHASE()); if (ph === 'walkout') break;
    if (ph === 'matchday' || ph === 'formations') await page.keyboard.press('Enter'); await sleep(700); }
  await page.waitForSelector('[data-cpm="tv225"]', { timeout: 20000 }); await sleep(1000);
  const d = await page.evaluate(() => { const R = e => { const q = e.getBoundingClientRect(); return { t: Math.round(q.top), b: Math.round(q.bottom) }; };
    const box = document.querySelector('[data-cpm="vista3d-box"]'); const k = document.querySelector('[data-cpm="tv225"]').firstElementChild;
    const salta = [...document.querySelectorAll('button')].find(q => q.offsetParent && /Salta ingresso/.test(q.textContent || ''));
    return { box: R(box), card: R(k), salta: R(salta), H: innerHeight }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/orizzontale-1452-${ROSSO ? 'rosso' : 'verde'}-${w}.png` });
  const ok = d.box.b <= d.H + 0.5 && d.salta.b <= Math.min(d.H, d.box.b) + 0.5 && d.card.t >= d.box.t - 0.5 && d.card.b <= d.salta.t;
  if (!ok) tutteVerdi = false;
  righe.push(`${w}x${h}: vista ${d.box.t}-${d.box.b} su ${d.H} · tasto ${d.salta.t}-${d.salta.b} · scheda ${d.card.t}-${d.card.b} → ${ok ? 'ok' : 'NO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] orizzontale-1452: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
