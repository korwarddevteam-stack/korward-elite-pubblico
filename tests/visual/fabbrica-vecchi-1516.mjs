#!/usr/bin/env node
/* [giro 1516] FABBRICA dei salvataggi delle versioni vecchie (sonda, non guardiano). Apre una versione VECCHIA del gioco
   (CPM_RADICE = cartella con il suo CARRIER-MANAGER-AV.html, ricostruito dalla storia del repo) e ci gioca dentro sei momenti
   di carriera coi gestori veri di quella versione, poi scrive cio' che quella versione ha salvato in localStorage in
   tests/visual/fixtures/vecchi-1516/<versione>-<momento>.json. Il guardiano salvataggi-1516 li riapre con il gioco di oggi.
   Momenti: inizio (Primavera S1) · avanzata (pro S3, meta' stagione) · nazionale (convocabile, soste delle qualificazioni) ·
   svincolato (contratto scaduto) · ritiro (fine carriera, stesso doRetire del gioco) · figlio (solo dove la versione ha il tasto).
   Uso: CPM_RADICE=/tmp/vecchie/r_c4b57c5 node fabbrica-vecchi-1516.mjs */
import fs from 'node:fs'; import path from 'node:path';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep, ROOT } = await import('./lib/harness.mjs');
const RAD = process.env.CPM_RADICE; if (!RAD) { console.error('serve CPM_RADICE'); process.exit(2); }
const VER = (fs.readFileSync(path.join(RAD, 'CARRIER-MANAGER-AV.html'), 'utf8').match(/const GAME_VERSION="([0-9.]+)"/) || [])[1];
const OUT = path.join(ROOT, 'tests/visual/fixtures/vecchi-1516'); fs.mkdirSync(OUT, { recursive: true });
const SOLO = (process.env.SOLO || '').split(',').filter(Boolean);
const ST = (v) => Object.fromEntries(['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].map(k => [k, v]));
const BOL = { id: 'bol', n: 'FC Bologna', a: 'BOL', p: 74, c: '#1e3a8a', c2: '#dc2626', nat: '🇮🇹', lg: 'Lega A' };
const base = (x) => ({ name: 'Collaudo Vecchio', nation: 'Italia', avatarId: 2, position: 'ATT', foot: 'R', tutorialDone: true, form: 70, morale: 70, fatigue: 10,
  coachTrust: 65, popularity: 40, stats: ST(x.ovr || 70), ...x });
const MOMENTI = {
  inizio: { p: base({ proStatus: 'u18', season: 1, week: 1, age: 16, ovr: 58, stats: ST(58), club: { ...BOL, isU18: true, name: 'FC Bologna U18', prestige: 64 } }), passi: 4 },
  avanzata: { p: base({ proStatus: 'pro', proSeason: 1, season: 3, week: 18, age: 21, ovr: 74, club: BOL, contract: { duration: 3, wage: 25000, expiresAtSeason: 5 }, goals: 6, matches: 16, totalGoals: 30, totalMatches: 80 }), passi: 6 },
  nazionale: { p: base({ proStatus: 'pro', proSeason: 1, season: 2, week: 7, age: 22, ovr: 85, stats: ST(85), club: { ...BOL, p: 84 }, contract: { duration: 3, wage: 60000, expiresAtSeason: 4 }, natCaps: 6, natGoals: 2 }), passi: 5, simNat: true },
  svincolato: { p: base({ proStatus: 'pro', proSeason: 1, season: 4, week: 3, age: 24, ovr: 70, club: BOL, contract: { duration: 0, wage: 20000, expiresAtSeason: 3 }, contractExpired: true }), passi: 3 },
  ritiro: { p: base({ proStatus: 'pro', proSeason: 1, season: 18, week: 37, age: 36, ovr: 76, club: BOL, contract: { duration: 1, wage: 40000, expiresAtSeason: 18 }, totalGoals: 210, totalMatches: 560, retireAnnounced: 18 }), passi: 0, ritiro: true },
};
const srv = await startServer(RAD); const port = srv.address().port; const browser = await launchBrowser();
async function apri(p, simNat) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, serviceWorkers: 'block' }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(({ p, simNat }) => { window.__CPM_GLB = false; if (simNat) window.__CPM_SIM_NAT = 1;
    if (!sessionStorage.getItem('f1516')) { sessionStorage.setItem('f1516', '1'); localStorage.clear(); localStorage.setItem('cpm-intro-seen', '1'); localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: p })); } }, { p, simNat });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1000);
  return { ctx, page, err };
}
const dump = (page) => page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(k => /^cpm-/.test(k)).map(k => [k, localStorage.getItem(k)])));
const scrivi = (nome, ls, extra) => { const f = path.join(OUT, `${VER}-${nome}.json`); fs.writeFileSync(f, JSON.stringify({ versione: VER, momento: nome, ...extra, localStorage: ls }, null, 0)); console.log('scritto', path.basename(f), Math.round(fs.statSync(f).size / 1024) + ' KB'); };
for (const [nome, m] of Object.entries(MOMENTI)) {
  if (SOLO.length && !SOLO.includes(nome)) continue;
  const { ctx, page, err } = await apri(m.p, m.simNat); let ultimo = '';
  for (let i = 0; i < m.passi; i++) { ultimo = await page.evaluate(() => window.__CPM_CAREER.step()); await sleep(300); await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(150); }
  if (m.ritiro) { await page.evaluate(() => window.__CPM_CAREER.apriFine302('carriera')); await sleep(4000); }
  await sleep(1500);
  const ls = await dump(page);
  scrivi(nome, ls, { passi: m.passi, ultimo, errori: err });
  if (m.ritiro && process.env.FIGLIO !== '0') {
    /* figlio: dalla schermata del ritiro, il tasto della carriera del figlio se la versione lo ha */
    let figlio = false;
    try { for (let k = 0; k < 6; k++) { const b = page.locator('[data-cpm="figlio850"]'); if (await b.count()) { await b.first().click(); figlio = true; break; }
        try { await page.getByText(/^(Continua|Rivivi la carriera)/).first().click({ timeout: 1500 }); } catch (e) {} await sleep(800); } } catch (e) {}
    if (figlio) { await sleep(1500);
      try { const n = page.locator('input').first(); if (await n.count()) await n.fill('Luca'); } catch (e) {}
      for (let k = 0; k < 6; k++) { const av = page.locator('[data-cpm="crea-avanti-v2"]'); if (await av.count()) { try { await av.first().click({ timeout: 2000 }); } catch (e) {} } else break; await sleep(1500); }
      await sleep(2000); scrivi('figlio', await dump(page), { errori: err }); }
    else console.log('figlio: tasto assente in', VER);
  }
  await ctx.close();
}
await browser.close(); srv.close();
