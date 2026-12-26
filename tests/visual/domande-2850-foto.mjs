#!/usr/bin/env node
/* [giro 2850 · PO-3078] FOTO (strumento, non guardiano): il caso di Antonio, conferenza dopo Valenciano-Atletico 1-2 col titolo vinto proprio in
   quella gara. La domanda la sceglie la decisione vera (intervista183) su una classifica di prova; la finestra la apre forceIv183 (solo sonde).
   Viewport 384x758, corpi accesi. Braccio «prima» = __CPM_NO_G2850. Uso: node domande-2850-foto.mjs <cartella> */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const DIR = process.argv[2] || '/tmp/foto2850'; fs.mkdirSync(DIR, { recursive: true });
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(); const b = await launchBrowser();
const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
let clubs = null;
{ const c0 = await b.newContext({ viewport: { width: 384, height: 758 } }); const p0 = await c0.newPage(); await installCdnRoutes(p0);
  await p0.addInitScript(() => { window.__CPM_GLB = false; });
  await p0.goto(url, { waitUntil: 'load', timeout: 90000 }); await p0.waitForFunction(() => typeof CLUBS !== 'undefined', null, { timeout: 60000 });
  clubs = await p0.evaluate(() => ({ atm: CLUBS.find(c => c.id === 'atm' || c.a === 'ATM'), val: CLUBS.find(c => c.a === 'VLN') })); await c0.close(); }
const sv = JSON.parse(JSON.stringify(save)); const pl = sv.player || sv; pl.club = clubs.atm; pl.age = 27;
for (const rosso of [true, false]) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 2 }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(([s, r]) => { if (r) window.__CPM_NO_G2850 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [sv, rosso]);
  await page.goto(url, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  const q = await page.evaluate(([atm, val]) => {
    const tm = (id, n, pts) => ({ id, n, pts, played: 30, wins: 0, draws: 0, losses: 0, gf: 30, ga: 30, gd: 0, p: 60, prestige: 60 });
    const cal = Array.from({ length: 34 }, (_, i) => ({ week: i + 1, type: 'league', played: i + 1 < 32, opponentId: val.id }));
    const st = [tm(atm.id, atm.n, 70), tm('a1', 'A1', 61), tm('a2', 'A2', 55), tm('a3', 'A3', 50), tm(val.id, val.n, 40), tm('a5', 'A5', 20)];
    const p = { season: 1, week: 32, club: atm, proStatus: 'pro', age: 27, ovr: 80, matchHistory: [], history: [], calendar: cal, standings: st };
    const r = { context: 'career', won: true, drew: false, homeScore: 1, awayScore: 2, opponent: val.n, opponentId: val.id, goals: 0, assists: 0, rating: 6.8, isHome: false };
    const d = intervista183(p, { type: 'league', opponentId: val.id, opponentName: val.n, week: 32 }, r);
    const i = d && d.si ? IV_FATTI183.indexOf(d.q) : -1;
    if (i < 0) return null;
    window.__CPM_CAREER.forceIv183(i, 'win', { hs: 2, as: 1, casa: false, voto: 6.8, gol: 0, opp: val.n, casa1360: val });
    return d.q.q;
  }, [clubs.atm, clubs.val]);
  await sleep(16000);
  const f = `${DIR}/conferenza-titolo-${rosso ? 'prima' : 'dopo'}.png`;
  await page.screenshot({ path: f });
  console.log((rosso ? 'PRIMA' : 'DOPO') + ': «' + q + '» → ' + f);
  await ctx.close();
}
await b.close(); srv.close();
