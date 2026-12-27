/* [giro 1430 · PO-1657] Apertura veloce: «⚡ Avvia la stagione» sta su UNA riga e dentro lo schermo, anche su un telefono basso
   (360x640 col testo al 130%) e a 412x915. Prima stava accanto a «Completa» e a 360/130 andava su tre righe.
   Verde + rosso (CPM_ROSSO=1 → __CPM_NO_G1430). CPM_FOTO=1 → out/apertura-1430/. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { EROE } from './misura-309-sonda.mjs';
import fs from 'node:fs';
const ROSSO = !!process.env.CPM_ROSSO; const OUT = 'out/apertura-1430'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const U = { ...EROE, season: 2, week: 1, age: 20, jerseyNum: 9, campDone: false, injured: false,
  history: [{ season: 1, club: 'FC Augusta', clubId: 'aug', goals: 8, assists: 3, matches: 30, ovr: 66 }] };
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
let tutteVerdi = true; const righe = [];
for (const [w, h, pc] of [[360, 640, 130], [412, 915, 100]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true }); await installCdnRoutes(page);
  await page.addInitScript(([pl, r, pc]) => { window.__CPM_GLB = false; window.__CPM_V425 = 1; if (r) window.__CPM_NO_G1430 = 1;
    localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: pl }));
    const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }; f(); }, [U, ROSSO, pc]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root')?.children.length, null, { timeout: 90000 }); await sleep(1500);
  await page.getByText(/^\s*continua/i).last().click().catch(() => {}); await sleep(3000);
  await page.getByText(/avvia\s*stagione/i).last().click().catch(() => {}); await sleep(1200);
  await page.locator('[data-cpm="apertura3086-veloce"]').first().click({ timeout: 8000 }).catch(() => {});/* [giro 3086] predefinita la completa: la schermata veloce si apre col suo tasto */
  await page.waitForSelector('[data-cpm="apertura-425-avvia"]', { timeout: 8000 }).catch(() => {}); await sleep(300); /* [giro 2654] si apre subito */
  const r = await page.evaluate(() => { const b = document.querySelector('[data-cpm="apertura-425-avvia"]'); if (!b) return null;
    const cs = getComputedStyle(b); const fs = parseFloat(cs.fontSize); const lh = parseFloat(cs.lineHeight) || fs * 1.25;
    const rr = b.getBoundingClientRect(); const pad = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    const z = parseFloat(getComputedStyle(b.closest('[style*="zoom"]') || document.body).zoom) || 1;
    return { righe: Math.round((rr.height / z - pad - 2) / lh), basso: Math.round(rr.bottom), vh: innerHeight }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}.png` });
  const ok = !!r && r.righe <= 1 && r.basso <= r.vh;
  if (!ok) tutteVerdi = false;
  righe.push(`${w}x${h}/${pc}%: «Avvia la stagione» su ${r ? r.righe : '?'} riga/e, fondo a ${r ? r.basso : '?'} su ${r ? r.vh : '?'} → ${ok ? 'ok' : 'NO'}`);
  await page.close();
}
await browser.close(); srv.close();
console.log(righe.join('\n')); const esito = tutteVerdi ? 'VERDE' : 'ROSSO'; console.log(`[${ROSSO ? 'rosso' : 'verde'}] apertura-1430: ${esito}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
