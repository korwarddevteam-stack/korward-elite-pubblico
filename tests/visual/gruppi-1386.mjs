// [giro 1386 · PO-1613] I gruppi richiudibili (Profilo, ...): il titolo del gruppo sta su una riga e «N sezioni» e' nella riga
// di spiegazione. Tutte le schede con gruppi, 360x740 al 130% e 412x915. Verde + rosso (__CPM_NO_G1386). CPM_FOTO=1 → out/gruppi-1386/.
import { startServer, launchBrowser, installCdnRoutes, sleep, SAVE, INIT, entraInCarriera } from './c178-graf-lib.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/gruppi-1386'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[360, 740, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1386 = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  await page.addInitScript(pc => { const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }; f(); }, pc);
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  await entraInCarriera(page, errori);
  let tot = 0, due = [], senza = 0;
  for (const tab of ['dashboard', 'club', 'profile', 'agente', 'ufficio', 'career', 'standings', 'calendar', 'nazionale']) {
    await page.evaluate(t => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab(t); }, tab); await sleep(1100);
    const r = await page.evaluate(() => [...document.querySelectorAll('[data-gruppo235]')].filter(x => x.offsetParent).map(g => {
      const h = g.querySelector('[role=heading]'); const lh = parseFloat(getComputedStyle(h).lineHeight) || parseFloat(getComputedStyle(h).fontSize) * 1.2;
      return { t: g.getAttribute('data-gruppo235'), righe: Math.round(h.getBoundingClientRect().height / lh), conto: /\d+ sezion[ei]/.test(g.querySelector('button').innerText) }; }));
    for (const g of r) { tot++; if (g.righe > 1) due.push(tab + ':' + g.t); if (!g.conto) senza++; }
    if (process.env.CPM_FOTO && tab === 'profile') { await page.evaluate(() => { const g = [...document.querySelectorAll('[data-gruppo235]')].pop(); if (g) g.scrollIntoView({ block: 'end' }); }); await sleep(300); await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}.png` }); }
  }
  const ok = tot >= 3 && due.length === 0;/* [giro 1325] dal giro 2648 (PO-2875) il conto «N sezioni» non c'e' piu' nel braccio verde: non e' piu' una condizione */
  if (!ok) tutteVerdi = false;
  righe.push(`${w}/${pc}%: gruppi ${tot} · titoli su due righe ${due.length ? due.join(', ') : 'nessuno'} · senza conto ${senza} → ${ok ? 'ok' : 'NO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] gruppi-1386: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
