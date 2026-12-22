// [giro 1258 · PO-1485] Ufficio leggibile sul telefono col testo grande: la descrizione di staff, accademia, beni e investimento sta a tutta
// larghezza sotto il titolo (il tasto resta accanto al titolo), i tasti − / + dello staff sono da 44 px, la cifra del conto sta su una riga.
// Verde + rosso (__CPM_NO_G1258: la disposizione di prima). Taglie 360x740 al 130% e 412x915 al 100%. CPM_FOTO=1 → out/ufficio-1258/.
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/ufficio-1258'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[360, 740, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1258 = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(pc => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}*{transition:none!important}`; document.head.appendChild(st); }, pc);
  await page.evaluate(() => window.__CPM_CAREER.goTab('ufficio')); await sleep(1000);
  const m = await page.evaluate(() => {
    const out = { righe: [], tasti: [], conto: null };
    const sel = ['[data-cpm^="staff24-perk"]', '[data-cpm="accademia24"][data-stato="assente"]', '[data-cpm^="bene24-"]:not([data-cpm*="compra"])', '[data-cpm="invest24"][data-stato="attivo"]'];
    for (const s of sel) for (const r of document.querySelectorAll(s)) {
      const rr = r.getBoundingClientRect(); if (!rr.width) continue;
      // la descrizione: il testo grigio piu' lungo dentro la riga (non il titolo, non i tasti)
      const desc = [...r.querySelectorAll('div')].filter(d => !d.querySelector('div,button') && (d.innerText || '').length > 25 && !d.closest('button') && +getComputedStyle(d).fontWeight < 650).sort((a, b) => b.innerText.length - a.innerText.length)[0];
      if (!desc) continue; const dr = desc.getBoundingClientRect();
      const bt = [...r.querySelectorAll('button')].filter(x => !x.closest('[data-cpm="trainer281-piano"]') && x.offsetParent).map(x => x.getBoundingClientRect());
      const tasto = bt.length ? bt[0] : null;
      out.righe.push({ k: r.dataset.cpm, quota: +(dr.width / rr.width).toFixed(2), tastoSopra: tasto ? tasto.bottom <= dr.top + 2 : true });
      if ((r.dataset.cpm || '').startsWith('staff24-')) for (const x of bt) out.tasti.push(Math.round(Math.min(x.width, x.height)));
    }
    const c = [...document.querySelectorAll('.cpm-num')].find(e => /mln|mila|€/.test(e.innerText) && parseFloat(getComputedStyle(e).fontSize) > 30);
    if (c) { const lh = parseFloat(getComputedStyle(c).fontSize) * 1.6; out.conto = { righe: c.getBoundingClientRect().height > lh ? 2 : 1 }; }
    out.oriz = document.documentElement.scrollWidth - document.documentElement.clientWidth;
    return out;
  });
  const tag = `${w}/${pc}%`;
  const strette = m.righe.filter(r => r.quota < 0.85 || !r.tastoSopra);
  const tastiPiccoli = m.tasti.filter(x => x < 44);
  const ok = m.righe.length >= 6 && !strette.length && m.tasti.length >= 6 && !tastiPiccoli.length && m.conto && m.conto.righe === 1 && m.oriz <= 0;
  if (!ok) tutteVerdi = false;
  righe.push(`${tag}: ${m.righe.length} righe giudicate, descrizione stretta o tasto sotto: ${strette.length ? strette.map(r => r.k + ' ' + r.quota).slice(0, 4).join(', ') : 'nessuna'} · tasti − / + ${m.tasti.length} (sotto 44 px: ${tastiPiccoli.length}) · cifra del conto su ${m.conto ? m.conto.righe : '?'} riga · ${ok ? 'VERDE' : 'ROSSO'}`);
  if (process.env.CPM_FOTO) { await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}.png` }); }
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] ufficio-1258: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
