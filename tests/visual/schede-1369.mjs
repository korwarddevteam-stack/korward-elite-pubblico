// [giro 1369 · PO-1596] Coerenza delle schede di Stagione: le schede Classifica · Calendario · Coppe stanno allo STESSO posto in
// tutte e tre (prima in Classifica la riga «+N sull'obiettivo · forma» le spingeva giu' di ~32 px e la barra saltava sotto il dito),
// e la riga dell'obiettivo sta sotto le schede. Salvataggio di prova a meta' stagione (la riga c'e'). Taglie 360x740 al 130% e
// 412x915 al 100%. Anche la testata: finita la dissolvenza il chip «v x.y.z» non occupa piu' posto (a 360/130% faceva andare a capo
// l'ora sotto «CALENDARIO»). Verde + rosso (__CPM_NO_G1369). CPM_FOTO=1 → out/schede-1369/.
import { startServer, launchBrowser, installCdnRoutes, sleep, SAVE, INIT, entraInCarriera } from './c178-graf-lib.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/schede-1369'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[360, 740, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1369 = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  await page.addInitScript(pc => { const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }; f(); }, pc);
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  await entraInCarriera(page, errori);
  await sleep(10500); // il chip della versione finisce la sua dissolvenza (9 s): si giudica la testata a regime
  const misura = {};
  for (const t of ['standings', 'calendar', 'coppe']) {
    await page.evaluate(t => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab(t); }, t); await sleep(1300);
    misura[t] = await page.evaluate(() => {
      const sc = document.querySelector('.cpm-scroll'); if (sc) sc.scrollTop = 0;
      const bt = [...document.querySelectorAll('button')].find(x => /^\W*Classifica$/.test((x.innerText || '').trim()) && x.offsetParent);
      const riga = document.querySelector('[data-cpm="vetta-riga260"]');
      return { tab: bt ? Math.round(bt.getBoundingClientRect().top) : null, riga: riga ? Math.round(riga.getBoundingClientRect().top) : null };
    });
    if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}-${t}.png` });
  }
  const tops = Object.values(misura).map(m => m.tab);
  const ferme = tops.every(x => x != null) && Math.max(...tops) - Math.min(...tops) <= 2;
  const rigaC = misura.standings.riga;
  const sotto = rigaC != null && rigaC > misura.standings.tab;
  const ok = ferme && sotto;
  if (!ok) tutteVerdi = false;
  righe.push(`${w}/${pc}%: schede a ${tops.join(' · ')} px (${ferme ? 'ferme' : 'SALTANO'}) · riga obiettivo a ${rigaC ?? '—'} px (${sotto ? 'sotto le schede' : 'NON sotto'}) → ${ok ? 'ok' : 'NO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] schede-1369: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
