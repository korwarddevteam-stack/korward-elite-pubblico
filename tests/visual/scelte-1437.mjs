// [giro 1437 · PO-1664] Scelta dell'azione a 360x640 col testo al 130%: le righe delle scelte crescono a 99 px (rischio e vantaggio del
// giro 1138 su due righe) e la terza restava sotto il bordo della scheda (lista 213 px su 310). Ora tutte le scelte sono intere a vista
// senza scorrere. A 412x915 la scheda resta quella di prima (tetto 44vh/400 px). Partita vera dal salvataggio 194, scena forzata (gi 4),
// corpi spenti. Verde + rosso (__CPM_NO_G1437).
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const S194 = JSON.parse(fs.readFileSync(new URL('./fixtures/save-194-primavera-w38.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[360, 640, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page);
  page.on('pageerror', e => errori.push(w + ': ' + String(e.message).slice(0, 140)));
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1437 = 1; try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-match-speed', '1'); } catch (e) {} }, [S194, ROSSO]);
  await page.addInitScript(pc => { const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }; f(); }, pc);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/.test(x.textContent || '')).click());
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(2000);
  await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.playMatch(); });
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE(), null, { timeout: 30000 }); await sleep(1500);
  for (let i = 0; i < 60; i++) { const ph = await page.evaluate(() => window.__CPM_PHASE()); if (ph === 'playing') break;
    if (ph === 'matchday' || ph === 'formations') await page.keyboard.press('Enter');
    await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(q => q.offsetParent && /Salta ingresso/.test(q.textContent || '')); if (x) x.click(); }); await sleep(700); }
  await sleep(1500);
  await page.evaluate(() => window.__CPM_FORCE_SIT(4, true));
  await page.waitForFunction(() => window.__CPM_PHASE() === 'hl_choose' && [...document.querySelectorAll('[data-cpm="scelte-righe"] > button')].some(b => getComputedStyle(b).visibility === 'visible'), null, { timeout: 30000 }).catch(() => {});
  await sleep(1200);
  const r = await page.evaluate(() => { const l = document.querySelector('[data-cpm="scelte-righe"]'), c = document.querySelector('[data-cpm="scelte"]'); if (!l || !c) return null;
    const bs = [...l.children]; const lr = l.getBoundingClientRect();
    return { n: bs.length, intere: bs.filter(x => { const q = x.getBoundingClientRect(); return q.top >= lr.top - 1 && q.bottom <= lr.bottom + 1 && q.bottom <= innerHeight; }).length, sh: l.scrollHeight, ch: l.clientHeight, card: Math.round(c.getBoundingClientRect().height) }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `out/scelte-1437-${ROSSO ? 'rosso' : 'verde'}-${w}.png` });
  let ok = !!r && r.n >= 2 && r.intere === r.n && r.sh <= r.ch + 2;
  if (ok && h >= 760) ok = r.card <= 403;
  if (!ok) tutteVerdi = false;
  righe.push(`${w}x${h}/${pc}%: scelte ${r ? r.intere + '/' + r.n : '?'} intere · lista ${r ? r.ch + '/' + r.sh : '?'} px · scheda ${r ? r.card : '?'} px → ${ok ? 'ok' : 'NO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] scelte-1437: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
