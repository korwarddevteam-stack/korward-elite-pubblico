// [giro 1294 · PO-1521] Club > Rosa col testo grande: nessun nome di compagno finisce coi puntini («Diego D'Ami…», «Bernard …»):
// se non ci sta va su due righe. Verde + rosso (__CPM_NO_G1294). Taglie 360x740 al 130% e 412x915 al 100%. CPM_FOTO=1 → out/rosa-1294/.
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/rosa-1294'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[360, 740, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1294 = 1; });
  await page.addInitScript(() => { window.__CPM_FIS_APERTE = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(pc => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}*{transition:none!important}`; document.head.appendChild(st); }, pc);
  await page.evaluate(() => window.__CPM_CAREER.goTab('club')); await sleep(1500);
  const m = await page.evaluate(() => {
    const out = [];
    for (const r of document.querySelectorAll('[data-cpm="rosa-ruolo228"]')) {
      const riga = r.parentElement; if (!riga.getBoundingClientRect().width) continue;
      const nome = [...riga.children].find(x => x.tagName === 'SPAN' && getComputedStyle(x).flexGrow === '1'); if (!nome) continue;
      out.push({ n: nome.innerText.trim(), tagliato: nome.scrollWidth > nome.clientWidth + 1 || nome.scrollHeight > nome.clientHeight + 1 });
    }
    return { righe: out, oriz: document.documentElement.scrollWidth - document.documentElement.clientWidth };
  });
  if (process.env.CPM_FOTO) { await page.evaluate(() => { const e = document.querySelector('[data-cpm="rosa-eta437"]'); if (e) e.scrollIntoView({ block: 'start' }); }); await sleep(300); await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}.png` }); }
  const male = m.righe.filter(r => r.tagliato);
  const ok = m.righe.length >= 18 && !male.length && m.oriz <= 0;
  if (!ok) tutteVerdi = false;
  righe.push(`${w}/${pc}%: nomi in rosa ${m.righe.length}, coi puntini ${male.length}${male.length ? ' (' + male.slice(0, 4).map(r => r.n).join(', ') + ')' : ''} · ${ok ? 'VERDE' : 'ROSSO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] rosa-1294: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
