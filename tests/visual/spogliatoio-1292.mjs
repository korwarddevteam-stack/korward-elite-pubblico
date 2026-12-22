// [giro 1292 · PO-1519] Club > Lo spogliatoio leggibile col testo grande: il nome del compagno sta su una riga (l'eta' non va a capo da
// sola), il legame occupa meno di un quarto della riga e il testo del compagno almeno meta'. Verde + rosso (__CPM_NO_G1292).
// Taglie 360x740 al 130% e 412x915 al 100%. CPM_FOTO=1 → out/spogliatoio-1292/.
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/spogliatoio-1292'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[360, 740, 130], [412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1292 = 1; });
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(pc => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}*{transition:none!important}`; document.head.appendChild(st); }, pc);
  await page.evaluate(() => window.__CPM_CAREER.goTab('club')); await sleep(1300);
  const m = await page.evaluate(() => {
    const nomi = [...document.querySelectorAll('[data-cpm="eta437"]')].map(e => e.closest('div[style*="flex-direction: column"]')).filter(Boolean);
    const out = [];
    for (const blocco of nomi) {
      const riga = blocco.firstElementChild; if (!riga) continue; const rr = riga.getBoundingClientRect(); if (!rr.width) continue;
      const kids = [...riga.children]; const testo = kids[1], legame = kids[kids.length - 1];
      const nome = testo && testo.firstElementChild; if (!nome) continue;
      const fs = parseFloat(getComputedStyle(nome).fontSize);
      out.push({ nomeRighe: nome.getBoundingClientRect().height > fs * 1.7 ? 2 : 1, quotaLegame: +(legame.getBoundingClientRect().width / rr.width).toFixed(2), quotaTesto: +(testo.getBoundingClientRect().width / rr.width).toFixed(2) });
    }
    return { righe: out, oriz: document.documentElement.scrollWidth - document.documentElement.clientWidth };
  });
  if (process.env.CPM_FOTO) { await page.evaluate(() => { const e = document.querySelector('[data-cpm="eta437"]'); if (e) e.scrollIntoView({ block: 'center' }); }); await sleep(300); await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}.png` }); }
  const male = m.righe.filter(r => r.nomeRighe > 1 || r.quotaLegame > 0.25 || r.quotaTesto < 0.5);
  const ok = m.righe.length >= 3 && !male.length && m.oriz <= 0;
  if (!ok) tutteVerdi = false;
  righe.push(`${w}/${pc}%: compagni ${m.righe.length}, righe strette ${male.length}${male.length ? ' ' + JSON.stringify(male[0]) : ''} · ${ok ? 'VERDE' : 'ROSSO'}`);
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] spogliatoio-1292: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
