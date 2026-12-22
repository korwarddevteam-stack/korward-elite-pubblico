// [giro 1290 · PO-1517] Stagione leggibile sul telefono col testo grande. Calendario: nessuna casella va a capo (sigla+sede e risultato
// su una riga ciascuno, la casella non trabocca). Classifica: la tabella sta nella scheda (niente scorrimento di lato), i punti si vedono
// interi e le intestazioni non si toccano. Verde + rosso (__CPM_NO_G1290). Taglie 360x740 al 130% e 412x915 al 100%. CPM_FOTO=1 → out/stagione-1290/.
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/stagione-1290'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[360, 740, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1290 = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(pc => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}*{transition:none!important}`; document.head.appendChild(st); }, pc);
  // il testo grande si applica prima del disegno della scheda: la misura della tabella lo vede
  await page.evaluate(() => window.__CPM_CAREER.goTab('calendar')); await sleep(1200);
  const cal = await page.evaluate(() => {
    const celle = [...document.querySelectorAll('[data-cpm="cella647"]')].filter(c => c.getBoundingClientRect().width);
    const cap = []; let a = 0;
    for (const c of celle) {
      const lh = parseFloat(getComputedStyle(c).fontSize) * 1.7;
      for (const d of c.querySelectorAll('[data-cpm="avv195"], .cpm-num')) { if (d.getBoundingClientRect().height > lh) cap.push(c.dataset.sett); }
      if (c.scrollWidth > c.clientWidth + 1) a++;
    }
    return { n: celle.length, aCapo: [...new Set(cap)], trabocca: a };
  });
  if (process.env.CPM_FOTO) { const g = await page.$('[data-cpm="cella647"]'); if (g) { await g.evaluate(e => e.parentElement.scrollIntoView({ block: 'start' })); await sleep(300); await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}-calendario.png` }); } }
  await page.evaluate(() => window.__CPM_CAREER.goTab('standings')); await sleep(1400);
  const cl = await page.evaluate(() => {
    const tab = [...document.querySelectorAll('table')].find(t => /Diff/i.test(t.innerText)); if (!tab) return null;
    const box = tab.parentElement, br = box.getBoundingClientRect();
    const th = [...tab.querySelectorAll('th')].filter(x => x.getBoundingClientRect().width).map(x => ({ t: x.innerText.trim(), r: x.getBoundingClientRect() }));
    let tocca = 0; for (let i = 1; i < th.length; i++) if (th[i].t && th[i - 1].t && th[i].r.left < th[i - 1].r.right - 1) tocca++;
    // la cella dei punti deve stare dentro la scheda visibile
    const pt = [...tab.querySelectorAll('tbody tr')].map(r => r.lastElementChild.getBoundingClientRect()).filter(r => r.width);
    const fuori = pt.filter(r => r.right > br.right + 1).length;
    return { lato: box.scrollWidth - box.clientWidth, tocca, fuori, righe: pt.length };
  });
  if (process.env.CPM_FOTO) { await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}-classifica.png` }); }
  const tag = `${w}/${pc}%`;
  const ok = cal.n >= 30 && !cal.aCapo.length && !cal.trabocca && cl && cl.righe >= 10 && cl.lato <= 0 && !cl.fuori && !cl.tocca;
  if (!ok) tutteVerdi = false;
  righe.push(`${tag}: calendario ${cal.n} caselle, a capo ${cal.aCapo.length}${cal.aCapo.length ? ' (sett. ' + cal.aCapo.slice(0, 6).join(',') + ')' : ''}, traboccano ${cal.trabocca} · classifica ${cl ? `scorrimento di lato ${cl.lato} px, punti fuori ${cl.fuori}/${cl.righe}, intestazioni accavallate ${cl.tocca}` : 'non trovata'} · ${ok ? 'VERDE' : 'ROSSO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] stagione-1290: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
