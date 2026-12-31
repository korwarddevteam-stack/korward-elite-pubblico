#!/usr/bin/env node
/* [giro 1601] GUARDIANO testi-1601 — la Primavera e il primo anno da professionista raccontati per quello che sono
   (riprodotti con misura-primavera-1601 → misura-racconti-1480, tre carriere nuove).
   A · condizioni degli eventi della settimana (WEEKLY_IMPULSES, src/03) su un ragazzo della Primavera (u18, nessun contratto, 0 € sul
       conto) e su un professionista al primo anno con lo stipendio:
       «La prima busta paga vera della tua vita» e l'orologio che «costa quanto un mese del tuo ingaggio» solo a chi ha un ingaggio;
       l'opinionista TV non stronca un ragazzo della Primavera; il giorno libero «al mare» non cade a dicembre (settimana 20).
   B · il salto da pro a fine Primavera (fixture primavera-1601, stagione 1 giocata col banco): proSeason = la stagione nuova
       (prima: quella appena chiusa, e gli eventi del primo anno da pro non uscivano mai) e il ruolo non e' piu' «primavera»
       (per un pro si legge «fuori rosa», fino alla settimana 10, mentre giocava tutte le partite).
   Verde: tutto giusto. Rosso window.__CPM_NO_G1601: A e B tornano come prima. Esce 0 solo se il verde e' giusto E il rosso vede. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/primavera-1601.json', import.meta.url), 'utf8'));
SAVE.player.tutorialDone = true;
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(({ s, r }) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (r) window.__CPM_NO_G1601 = window.__CPM_NO_G4050 = 1; /* [giro 4050] il percorso di prima: chi restava nel suo club aveva il ruolo «primavera» */
    if (!sessionStorage.getItem('g1601')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g1601', '1'); } }, { s: SAVE, r: rosso });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1000);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(500);
  /* A — le condizioni lette dalla tabella vera */
  const A = await page.evaluate(() => {
    const ev = id => WEEKLY_IMPULSES.find(e => e.id === id); const c = (id, p) => { try { return !!ev(id).cond(p); } catch (e) { return 'err:' + e.message; } };
    const club = { id: 'juve', n: 'FC Zebre', a: 'ZBR', p: 80, lg: 'Lega A', nat: '🇮🇹' };
    const brutta = [{ season: 1, week: 3, won: false, drew: false, rating: 5.6, goals: 0 }], vinta = [{ season: 1, week: 19, won: true, drew: false, rating: 7, goals: 1 }];
    const prim = { name: 'Sonda Primavera', season: 1, week: 8, age: 17, proStatus: 'u18', isU18: true, squadRole: 'primavera', club: { ...club, n: 'FC Zebre Primavera', isU18: true, lg: 'Primavera 1' }, bankBalance: 0, hasAgent: true, history: [], matchHistory: brutta, isCaptain: false };
    const pro = { ...prim, proStatus: 'pro', isU18: false, squadRole: 'riserva', season: 2, proSeason: 2, age: 18, week: 3 /* [giro 1602] la prima busta esce nelle prime 6 settimane */, club, contract: { duration: 3, wage: 6400, expiresAtSeason: 4 }, bankBalance: 25000 };
    return {
      bustaPrim: c('wi_es_busta', prim), bustaPro: c('wi_es_busta', pro), bustaPro2: c('wi_es_busta', { ...pro, season: 3 }),
      orologioPrim: c('wi_orologio', prim), orologioPro: c('wi_orologio', pro),
      opinPrim: c('wi_opinionista', prim), opinPro: c('wi_opinionista', pro),
      mareDic: c('wi_giornata_libera', { ...pro, week: 20, matchHistory: vinta }), mareSet: c('wi_giornata_libera', { ...pro, week: 4, matchHistory: [{ ...vinta[0], week: 3 }] }) };
  });
  /* B — la stagione di Primavera giocata col banco fino al salto da pro, come chi gioca (firma con Invio, poi «Inizia la tua storia») */
  let B = null;
  for (let i = 0; i < 140 && !B; i++) {
    const st = await page.evaluate(() => window.__CPM_CAREER.step()); await sleep(250);
    if (st === 'seasonEnd') { await page.evaluate(() => window.__CPM_CAREER.startNewSeason()); await sleep(1500); }
    const sc = await page.evaluate(() => window.__CPM_CAREER.screen());
    if (process.env.DBG) console.log(i, st, sc, await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return [p.season, p.week, p.proStatus].join(' '); }));
    if (sc === 'proTransition') {
      await page.keyboard.press('Enter'); await sleep(1800);
      try { const ini = page.getByRole('button', { name: /inizia la tua storia/i }).first(); if (await ini.isVisible({ timeout: 800 })) { await ini.click(); await sleep(1200); } } catch (e) {}
      B = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { pro: p.proStatus, season: p.season, proSeason: p.proSeason, ruolo: p.squadRole, club: p.club && p.club.n }; });
      break;
    }
    await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(100);
  }
  await page.close(); return { A, B, err };
}
const V = await braccio(false), R = await braccio(true);
await browser.close(); srv.close();
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
const okA = a => a.bustaPrim === false && a.bustaPro === true && a.bustaPro2 === false && a.orologioPrim === false && a.orologioPro === true
  && a.opinPrim === false && a.opinPro === true && a.mareDic === false && a.mareSet === true;
const okB = b => !!b && b.pro === 'pro' && b.proSeason === b.season && b.ruolo !== 'primavera';
const vedeA = a => a.bustaPrim === true && a.orologioPrim === true && a.opinPrim === true && a.mareDic === true;
const vedeB = b => !!b && b.pro === 'pro' && b.proSeason === b.season - 1 && b.ruolo === 'primavera';
const esiti = { verdeA: okA(V.A), verdeB: okB(V.B), rossoA: vedeA(R.A), rossoB: vedeB(R.B), errori: V.err.length + R.err.length };
console.log(JSON.stringify(esiti));
const ok = esiti.verdeA && esiti.verdeB && esiti.rossoA && esiti.rossoB && esiti.errori === 0;
console.log(ok ? '✅ testi-1601 VERDE (e il rosso vede)' : '❌ testi-1601 ROSSO'); process.exit(ok ? 0 : 1);
