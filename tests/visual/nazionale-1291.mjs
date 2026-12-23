// [giro 1291 · PO-1518] Carriera > Nazionale leggibile col testo grande: le etichette dei numeri (Presenze, Gol, Media gol) stanno su
// una riga, e nella lista del CT la riga sotto il nome si legge intera (club, OVR, gol, presenze: niente «31 prese…»).
// Verde + rosso (__CPM_NO_G1291). Taglie 360x740 al 130% e 412x915 al 100%. CPM_FOTO=1 → out/nazionale-1291/.
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/nazionale-1291'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[360, 740, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1291 = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(pc => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}*{transition:none!important}`; document.head.appendChild(st); }, pc);
  await page.evaluate(() => window.__CPM_CAREER.goTab('nazionale')); await sleep(1300);
  const m = await page.evaluate(() => {
    // le tre etichette dei numeri: il testo sotto la cifra grande nella scheda della Nazionale
    const et = [...document.querySelectorAll('div')].filter(d => /^(Presenze|Gol|Gol in Naz\.|Media gol|Gol a partita)$/.test((d.innerText || '').trim()) && !d.children.length && d.getBoundingClientRect().width);
    const etCapo = et.filter(d => d.getBoundingClientRect().height > parseFloat(getComputedStyle(d).fontSize) * 1.7).map(d => d.innerText.trim());
    const ct = [...document.querySelectorAll('div.cpm-num')].filter(d => /OVR \d+/.test(d.innerText) && /presenz/.test(d.innerText) && d.getBoundingClientRect().width);
    const tagliate = ct.filter(d => d.scrollWidth > d.clientWidth + 1 || getComputedStyle(d).textOverflow === 'ellipsis' && d.scrollWidth > d.clientWidth).length;
    return { et: et.length, etCapo, ct: ct.length, tagliate, oriz: document.documentElement.scrollWidth - document.documentElement.clientWidth };
  });
  if (process.env.CPM_FOTO) { await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}-0.png` }); const c = await page.$('div.cpm-num'); await page.evaluate(() => { const d = [...document.querySelectorAll('div.cpm-num')].find(d => /OVR \d+/.test(d.innerText) && /presenz/.test(d.innerText)); if (d) d.scrollIntoView({ block: 'center' }); }); await sleep(300); await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}-1.png` }); }
  const ok = m.et >= 3 && !m.etCapo.length && m.ct >= 3 && !m.tagliate && m.oriz <= 0;
  if (!ok) tutteVerdi = false;
  righe.push(`${w}/${pc}%: etichette ${m.et}, a capo ${m.etCapo.length ? m.etCapo.join(', ') : 'nessuna'} · lista del CT ${m.ct} righe, tagliate ${m.tagliate} · ${ok ? 'VERDE' : 'ROSSO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] nazionale-1291: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
