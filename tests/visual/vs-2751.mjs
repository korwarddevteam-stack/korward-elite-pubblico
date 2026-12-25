// [giro 2751 · PO-2978] Il tasto principale della card «Prossima», accanto a «Simula», col testo grande tagliava il nome dell'avversario
// coi tre puntini («⚽ GIOCA / VS FC EMP…»). Ora la riga «vs …» scende la scala dei nomi del giro 182 finche' il nome ci sta.
// VERDE: fixture save-1457 (settimana vissuta, Gioca + Simula), Home a 360x640 +30% e +100%, 384x758, 412x915: la riga [data-cpm=vs2751]
// non trabocca (scrollWidth <= clientWidth) e dice un gradino del nome della squadra. ROSSO (--rosso, __CPM_NO_G2751): trabocca → CADE.
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso'); const BR = ROSSO ? 'ROSSO' : 'VERDE';
const SAVE = fs.readFileSync(new URL('./fixtures/save-1457-sett5-chiave.json', import.meta.url), 'utf8');
const TAGLIE = [[360, 640, '30'], [360, 640, '100'], [384, 758, ''], [412, 915, '30']];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const guasti = []; let giud = 0, taglie = 0;
for (const [w, h, tg] of TAGLIE) {
  const tag = `${w}x${h}${tg ? '+' + tg : ''}`;
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }); await installCdnRoutes(page);
  await page.addInitScript(([s, r, tg]) => { window.__CPM_G1253 = 1; window.__CPM_GLB = false; if (r) window.__CPM_NO_G2751 = 1; if (!sessionStorage.getItem('pl')) { localStorage.setItem('cpm-v3', s); if (tg) localStorage.setItem('cpm-testo-grande', tg); sessionStorage.setItem('pl', '1'); } }, [SAVE, ROSSO, tg]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 6000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.goTab('dashboard')); await sleep(1500);
  const m = await page.evaluate(() => { const e = document.querySelector('[data-cpm="vs2751"]'); if (!e) return null; e.scrollIntoView({ block: 'center' });
    return { t: e.textContent, tit: e.getAttribute('title'), sw: e.scrollWidth, cw: e.clientWidth, g: e.dataset.g2751 || null }; });
  if (!m) { guasti.push(`${tag}: riga «vs» del tasto Gioca non trovata (non giudicato)`); await page.close(); continue; }
  taglie++; giud++;
  const parola = (m.tit || '').replace(/^vs\s+/i, '').split(/\s+/).filter(x => x.length > 3 && !/^(FC|AC|Primavera)$/i.test(x))[0] || '';
  console.log(tag, JSON.stringify(m));
  if (m.sw > m.cw + 1) guasti.push(`${tag}: «${m.t}» trabocca (${m.sw} > ${m.cw}): tre puntini sul nome`);
  else if (parola && !m.t.toLowerCase().includes(parola.toLowerCase().slice(0, 4)) && m.g !== 'x') guasti.push(`${tag}: «${m.t}» non dice piu' la squadra (${m.tit})`);
  if (tg === '30' && w === 360) await page.screenshot({ path: `out/vs-2751-${tag}${ROSSO ? '-rosso' : ''}.png` });
  await page.close();
}
await b.close(); srv.close();
console.log(guasti.join('\n'));
const cade = guasti.length > 0 || taglie < 3;
if (ROSSO) { console.log(`${BR}: ${cade ? 'CADE come atteso' : 'NON CADE'} (taglie ${taglie})`); process.exit(cade && taglie >= 3 ? 0 : 1); }
console.log(`${BR}: ${cade ? 'CADE' : 'PASSA'} (taglie ${taglie})`); process.exit(cade ? 1 : 0);
