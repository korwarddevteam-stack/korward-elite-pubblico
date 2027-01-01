#!/usr/bin/env node
/* SONDA misura-pari — riproduce il caso di Antonio 1/1: eroe a pari gol col primo della classifica marcatori di lega. */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const srv = await startServer(); const port = srv.address().port;
const browser = await launchBrowser(); const page = await browser.newPage();
await installCdnRoutes(page);
const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => typeof window.generateSeasonAwards === 'function', null, { timeout: 90000 });
const v = await page.evaluate(() => {
  const out = [];
  for (const lg of ['Lega A', 'Premier Division', 'Deutsche Liga']) for (const season of [1, 2, 3, 5, 8]) {
    const clubs = CLUBS.filter(c => c && !c.isU18 && c.lg === lg).sort((a, b) => b.p - a.p);
    const hero = clubs[3];
    const mk = g => ({ name: 'Eroe Prova', season, week: 38, age: 25, ovr: 84, proStatus: 'pro', club: hero, goals: g, assists: 6, matches: 34,
      matchHistory: Array.from({ length: 34 }, (_, i) => ({ goals: i < g ? 1 : 0, assists: i < 6 ? 1 : 0 })), leagueRecordOverrides: {}, totalGoals: g, cup: { champion: false }, euro: null });
    const top = generateLeagueScorers(mk(0), { week: 38, all: true }).filter(x => !x.isPlayer)[0].goals;
    const aw = generateSeasonAwards(mk(top), [hero, ...clubs.filter(c => c.id !== hero.id)]);
    const t = aw.leagueTopScorer;
    out.push({ lg, season, top, pos: t.playerPos, vince: t.playerWins, premiato: t.winner.name, pari: t.pari ? t.pari.map(x => x.name) : null });
  }
  return out;
});
await browser.close(); srv.close();
v.forEach(r => console.log(`${r.lg} S.${r.season}: primo a ${r.top} gol, eroe ${r.top} gol → posizione ${r.pos + 1}, premio all'eroe ${r.vince ? 'SI' : 'NO'} (premiato ${r.premiato})${r.pari ? ' · pari: ' + r.pari.join(', ') : ''}`));
if (errs.length) console.log('errori pagina: ' + errs.join(' | '));
