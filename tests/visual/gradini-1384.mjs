// [giro 1384 · PO-1611] Le due caselle a gradini (Fiducia del mister · Popolarita') in Club e in Home: tacche alla stessa altezza
// anche quando un'etichetta va su due righe. 360x740 al 130% e 412x915. Verde + rosso (__CPM_NO_G1384). CPM_FOTO=1 → out/gradini-1384/.
import { startServer, launchBrowser, installCdnRoutes, sleep, SAVE, INIT, entraInCarriera } from './c178-graf-lib.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/gradini-1384'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[360, 740, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1384 = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  await page.addInitScript(pc => { const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }; f(); }, pc);
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  await entraInCarriera(page, errori);
  for (const tab of ['dashboard'] /* [giro 2550] nel Club non sono piu' ripetute */) {
    await page.evaluate(t => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab(t); }, tab); await sleep(1400);
    const r = await page.evaluate(() => { const g = [...document.querySelectorAll('[data-gradini235]')].filter(x => x.offsetParent); if (g.length < 2) return null;
      g[0].scrollIntoView({ block: 'center' });
      const t = g.slice(0, 2).map(x => Math.round(x.querySelector('[data-cpm="tacche1384"]').getBoundingClientRect().top));
      const lab = g.slice(0, 2).map(x => Math.round(x.firstElementChild.getBoundingClientRect().height));
      return { t, lab }; });
    if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${tab}-${w}.png` });
    const ok = !!r && Math.abs(r.t[0] - r.t[1]) <= 1;
    if (!ok) tutteVerdi = false;
    righe.push(`${tab} ${w}/${pc}%: tacche in alto a ${r ? r.t.join('/') : '?'} (etichette alte ${r ? r.lab.join('/') : '?'}) → ${ok ? 'ok' : 'NO'}`);
  }
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] gradini-1384: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
