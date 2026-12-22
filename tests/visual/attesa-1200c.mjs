#!/usr/bin/env node
/* [giro 1200c provvisorio · Antonio 22/12 «Continua ad andare in errore, si blocca»] GUARDIANO NON-gate: la schermata «Caricamento dei giocatori»
   non resta MAI ferma. Si provoca il caso del telefono: all'ingresso in campo il controllo dei corpi risponde una volta «corpi 95%» e poi
   lancia un errore a ogni chiamata (il catch di _chk196 risponde 'attesa' e prima la schermata restava com'era, per sempre).
   VERDE: la schermata sparisce entro 30 s dal guasto e poi il cronometro arriva almeno al 3'. ROSSO (CPM_ROSSO=1 → __CPM_NO_G1200C): dopo 60 s la schermata c'e' ancora. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO;
const CLUB = { id: 'mon', n: 'FC Monaco', a: 'MCO', p: 82, c: '#dc2626', c2: '#f5f5f5', nat: '🇫🇷', lg: 'Ligue Nationale' };
const s = 78; const pl = { name: 'Mario Prova', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 6, week: 2, weekLived: false, age: 25, ovr: s, tutorialDone: true, position: 'ATT', club: CLUB, stats: { 'velocità': s, tecnica: s, fisico: s, 'mentalità': s, tiro: s, passaggio: s, dribbling: s, posizionamento: s }, form: 70, morale: 70, fatigue: 10, coachTrust: 70, teamChemistry: 60, popularity: 40, contract: { duration: 3, wage: 9000, expiresAtSeason: 8 }, matchHistory: [], matches: 0, goals: 0, assists: 0, bankBalance: 80000, history: [], worldMemory: [], rival: null, totalMatches: 140, totalGoals: 55, log: [], diary: [], sagas: {}, campDone: true, presidentModalSeason: 6, jerseyNumSeason: 6, drawSeen: 6, mercatoSeen: 6, presentSeason: 6 };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(e.message.slice(0, 200)));
await page.addInitScript(o => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_T196ON = 1; window.__CPM_WALKTEST74 = 1; if (o.r) window.__CPM_NO_G1200C = 1;
  if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', '1'); localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: o.pl })); } }, { pl, r: ROSSO });
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1200);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
let r = null; for (let k = 0; k < 20 && r !== true; k++) { r = await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} try { window.__CPM_CAREER.resolveOpening(); } catch (e) {} return window.__CPM_CAREER.playMatch(); }); if (r === 'nomatch') await page.evaluate(() => { try { window.__CPM_CAREER.avanza912(); } catch (e) {} }); if (r !== true) await sleep(1500); }
const ph = () => page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
let rotto = false, t0 = Date.now(), via = null, att = null, clk = 0, tolta = null;
while (Date.now() - t0 < 240000) {
  const f = await ph();
  if (f === 'matchday' || f === 'formations') await page.evaluate(() => { const x = [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null).find(b => /Vedi le formazioni|Ingresso in campo|Diplomatico|Siamo pronti|^Continua/i.test((b.innerText || '').trim())); if (x) x.click(); });
  if (f === 'walkout' && !rotto && await page.evaluate(() => typeof window.__CPM_PRONTI196 === 'function')) {
    await page.evaluate(() => { let n = 0; window.__CPM_PRONTI196 = () => { if (n++ < 2) return { pronti: false, motivo: 'corpi', pct: 0.95, chi: ['prova'] }; throw new Error('controllo dei corpi rotto (provocato)'); }; });
    rotto = true; t0 = Date.now(); }
  if (rotto) { att = await page.evaluate(() => !!document.querySelector('[data-cpm="attesa196"]')); clk = await page.evaluate(() => window.__CPM_CLOCK ? window.__CPM_CLOCK() : 0);
    if (att) tolta = null;
    if (!att && tolta == null) tolta = Math.round((Date.now() - t0) / 1000);
    if (!att && f === 'walkout') await page.evaluate(() => { const x = [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null).find(b => /Salta l'ingresso/i.test(b.innerText || '')); if (x) x.click(); });
    if (!att && clk >= 3) { via = Math.round((Date.now() - t0) / 1000); break; }
    if (Date.now() - t0 > (tolta == null ? 60000 : 150000)) break; }
  await sleep(500);
}
const g = await page.evaluate(() => window.__CPM_GUARDIA1200 | 0).catch(() => 0); const fF = await ph();
await b.close(); srv.close();
console.log(`[attesa-1200c] braccio ${ROSSO ? 'ROSSO' : 'VERDE'}: guasto provocato ${rotto} · schermata tolta dopo ${tolta == null ? 'MAI' : tolta + ' s'} · cronometro al 3' dopo ${via == null ? 'MAI' : via + ' s'} (attesa ${att}, fase ${fF}, minuto ${clk}) · guardia scattata ${g} · errori ${errs.length}`);
if (!rotto) { console.log('non giudicato: ingresso in campo non raggiunto'); process.exit(2); }
const verde = tolta != null && tolta <= 30 && via != null;
if (ROSSO) process.exit(verde ? 1 : 0);
process.exit(verde ? 0 : 1);
