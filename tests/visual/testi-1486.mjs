#!/usr/bin/env node
/* [giro 1486 · PO-1716] GUARDIANO testi-1486 — la testata della Home non dice «10° posto» a classifica vuota (sonda misura-racconti-1480:
   a ogni inizio stagione «Lega A · St. 3 · G. 0/34 · Sett. 1 · 10° posto», che era solo l'ordine dei nomi).
   Pagina vera, salvataggio a inizio stagione con la classifica azzerata: verde nessun «° posto» nella testata; dopo una giornata
   giocata (classifica con played 1) la posizione torna. Rosso window.__CPM_NO_G1486: «° posto» anche a classifica vuota. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const CLUB = { id: 'bol', n: 'FC Felsineo', a: 'FEL', p: 74, c: '#dc2626', c2: '#1d4ed8', nat: '🇮🇹', lg: 'Lega A' };
const save = { phase: 'career', player: { name: 'Collaudo Testata', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 2, season: 2, week: 1, age: 23, ovr: 80,
  tutorialDone: true, club: CLUB, coachTrust: 70, stats: { 'velocità': 80, tecnica: 80, fisico: 78, 'mentalità': 80, tiro: 82, passaggio: 78, dribbling: 80, posizionamento: 80 },
  form: 70, morale: 72, fatigue: 10, contract: { duration: 3, wage: 9000, expiresAtSeason: 5 }, matches: 0, totalMatches: 30, goals: 0, totalGoals: 12, assists: 0,
  matchHistory: [], bankBalance: 50000, popularity: 50, value: 12, history: [] } };
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function testata(page) { return page.evaluate(() => { const h = document.querySelector('[data-cpm="testata-v2"]'); return h ? h.innerText.replace(/\s+/g, ' ') : null; }); }
async function braccio(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(({ s, r }) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1486 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, { s: save, r: rosso });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1000);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER && !!document.querySelector('[data-cpm="testata-v2"]'), null, { timeout: 60000 }); await sleep(800);
  const st0 = await page.evaluate(() => (window.__CPM_CAREER.snapshot().standings || []).map(x => x.played || 0).reduce((a, b) => a + b, 0));
  const vuota = await testata(page);
  await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); window.__CPM_CAREER.patch && window.__CPM_CAREER.patch({ standings: (p.standings || []).map((x, i) => ({ ...x, played: 1, pts: i % 3 === 0 ? 3 : 0 })) }); });
  await sleep(800);
  const giocata = await testata(page);
  const haPatch = await page.evaluate(() => typeof window.__CPM_CAREER.patch === 'function');
  await page.close(); return { st0, vuota, giocata, haPatch, err };
}
const V = await braccio(false), R = await braccio(true);
await browser.close(); srv.close();
const pos = t => /°\s*posto/.test(t || '');
const fv = V.st0 === 0 && V.vuota && !pos(V.vuota) && (!V.haPatch || pos(V.giocata)) && !V.err.length;
const fr = pos(R.vuota);
console.log('  verde:', fv, '· vuota «' + V.vuota + '» · dopo una giornata «' + V.giocata + '»', V.haPatch ? '' : '(patch assente)', V.err.join(' | '));
console.log('  rosso __CPM_NO_G1486:', fr, '· «' + R.vuota + '»');
const ok = fv && fr;
console.log(ok ? '✅ testi-1486 VERDE (e il rosso vede)' : '❌ testi-1486 ROSSO'); process.exit(ok ? 0 : 1);
