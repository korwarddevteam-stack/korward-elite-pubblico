#!/usr/bin/env node
/* [qualificazioni 27/12 · Antonio 27/12 «Non è il mondiale, ma le qualificazioni mondiali»] GUARDIANO qualif-nome — `npm run qualif-nome`.
   Telefono 360x640 col testo grande. A) sotto il minuto la riga dice «Qualif. Mondiale» per il girone (euroMondiale_qualif) e per la gara
   della sosta (contesto national con q440), e il nome ci sta. B) la grafica «Fine primo tempo» (foto di Antonio: ancora sul campo al 59')
   non si vede mai oltre il 48' ne' sopra un'azione, sia nei soli momenti salienti sia a 2x. Rosso CPM_RED=1 -> __CPM_NO_GQUALIF: le due cose devono cadere. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const RED = process.env.CPM_RED === '1';
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
const PAGINA = `http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1`;
const errori = [];
async function apri(ctx, fn, arg) { const page = await ctx.newPage(); await installCdnRoutes(page);
  page.on('pageerror', e => errori.push(String(e.message).slice(0, 160)));
  if (fn) await page.addInitScript(fn, arg);
  await page.goto(PAGINA, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200); return page; }
const ctx0 = await browser.newContext({ viewport: { width: 360, height: 640 } }); const p0 = await apri(ctx0, () => { window.__CPM_GLB = false; });
const SAVES = await p0.evaluate(() => {
  const lg = CLUBS.filter(c => c.lg === 'Premier Division' && !c.isU18).slice(0, 18); const me = lg[0]; const season = 4, week = 39;
  const cal = generateSeasonCalendar(me, lg, 4242 + season).map(m => ({ ...m, played: true, result: { homeScore: 2, awayScore: 1, won: true, drew: false } }));
  const base = () => { const p = { name: 'Test Ko', nation: 'Italia', avatarId: 0, proStatus: 'pro', season, week, weekLived: true, age: 27, ovr: 92, tutorialDone: true, hasAgent: true, bankBalance: 50000, popularity: 60, coachTrust: 80, position: 'Attaccante',
    nationalCaps: 12, stats: { 'velocità': 92, tecnica: 92, fisico: 92, 'mentalità': 92, tiro: 92, passaggio: 92, dribbling: 92, posizionamento: 92 }, club: me, calendar: cal, matchHistory: [], worldMemory: [], contract: { duration: 3, wage: 150000, expiresAtSeason: season + 3 }, log: [], leagueOverrides: {},
    cup: { active: false, eliminated: true, results: [], season }, euroMondiale: null, nationsCupQueue: null };
    p.standings = rebuildStandingsFromCalendar(p); return p; };
  const Q = base(); Q.week = 9; Q.weekLived = true;
  Q.euroMondiale = { active: true, type: 'Mondiale', season, phase: 'qualificazioni', host: 'Brasile', qualOpponents: ['Australia', 'Francia', 'Spagna', 'Olanda'], qualMatchIdx: 0, qualPts: 0, qualDone: false, qualWeeks: [9, 19, 28, 35], groupOpponents: [], groupMatchIdx: 0, groupPts: 0, groupMatches: [], koPhase: null, koOpponent: null, koResults: [], qualified: false, champion: false, eliminated: false, done: false };
  Q.calendar = Q.calendar.map(m => m.week >= 9 ? { ...m, played: false, result: null } : m);
  return { Q: { phase: 'career', player: Q } }; });
await ctx0.close();
const ko = [];
async function partita(nome, sosta, salienti, vel) {
  const s = JSON.parse(JSON.stringify(SAVES.Q));
  if (sosta) { s.player.euroMondiale = null; s.player.calendar.push({ matchday: 1479, week: 9, opponentId: 'nt-fra', opponentName: 'Francia', isHome: true, played: false, result: null, type: 'national', competition: 'Qualificazioni Mondiale · giornata 3 di 8', q440: 3, s440: 5 }); }
  const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true });
  const page = await apri(ctx, ([s, r, v]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_GQUALIF = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-testo-grande', '30'); localStorage.setItem('cpm-match-speed', String(v));
    const R = window.__RQUALIF = { n: 0, max: 0, tag: null, taglio: 0, sal: 0, sopra: 0 }; setInterval(() => { const c = window.__CPM_CLOCK ? window.__CPM_CLOCK() | 0 : 0;
      if (document.querySelector('[data-cpm="intervallo1986"]')) { R.n++; R.max = Math.max(R.max, c); if (String((window.__CPM_PHASE && window.__CPM_PHASE()) || '').startsWith('hl_')) R.sopra++; }
      if (document.querySelector('[data-cpm="solo-166-velo"]')) R.sal++; const e = document.querySelector('[data-cpm="comp1373"]'); if (e && !R.tag && window.__CPM_PHASE && window.__CPM_PHASE() === 'playing') { R.tag = e.textContent; R.taglio = e.scrollWidth - e.clientWidth; } }, 40); }, [s, RED, vel]);
  const premi = r => page.evaluate(r => { const x = [...document.querySelectorAll('button')].find(q => q.offsetParent && !q.disabled && new RegExp(r, 'i').test((q.innerText || '').trim())); if (x) x.click(); return !!x; }, r);
  for (let k = 0; k < 8; k++) { await premi('^Continua'); await sleep(900); if (await page.evaluate(() => !!window.__CPM_CAREER)) break; }
  await sleep(1500); await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); }); await sleep(800);
  const t0 = Date.now(); let auto = false, scelto = false, m = 0;
  while (Date.now() - t0 < 420000) { const [f, c] = await page.evaluate(() => [window.__CPM_PHASE && window.__CPM_PHASE(), window.__CPM_CLOCK ? window.__CPM_CLOCK() | 0 : 0]); m = c;
    if (f === 'ended' || c >= 55) break;
    if (salienti && !scelto && await premi('^Gioca solo i momenti salienti')) { scelto = true; await sleep(800); continue; }
    if (['playing', 'hl_choose'].includes(f) && !auto) { auto = await page.evaluate(() => !!(window.__CPM_AUTOPLAY && (window.__CPM_AUTOPLAY(true, { seed: 7, policy: 'seeded', tickMs: 300 }), true))); }
    if (!auto) await premi('^(Salta l|Chiudi|Annulla|Rimanda a dopo|Avanti|Scendi in campo|Ho capito|Continua|Inizia|Entra|Vai in campo)') || (!(salienti && !scelto) && await premi('^Gioca')) || await page.evaluate(() => { const x = document.querySelector('[data-cpm="gioca2794"],[data-cpm="salta163-gioca"]'); if (x) x.click(); });
    await sleep(auto ? 400 : 900); }
  const r = await page.evaluate(() => window.__RQUALIF); await ctx.close();
  console.log(`${nome}: riga «${r.tag}» (fuori di ${r.taglio} px) · intervallo visto ${r.n} volte, fino al ${r.max}' (sopra un'azione ${r.sopra}) · minuto ${m}' · soli salienti ${r.sal > 0 ? 'sì' : 'no'}`);
  if (r.tag !== 'Qualif. Mondiale' || r.taglio > 0) ko.push(nome + ': riga sotto il minuto');
  if (!r.n || r.max > 48 || r.sopra || m < 50 || (salienti && !r.sal)) ko.push(nome + ': grafica dell\'intervallo (vista ' + r.n + ', fino al ' + r.max + "', sopra un'azione " + r.sopra + ", minuto " + m + ')');
}
await partita('girone, momenti salienti', false, true, 1);
await partita('sosta, partita intera a 2x', true, false, 2);
await browser.close(); srv.close();
if (errori.length) ko.push('errori: ' + errori.slice(0, 3).join(' | '));
if (RED) { const t = ko.some(k => /riga/.test(k)), i = ko.some(k => /intervallo/.test(k)); console.log(t && i ? '✅ il rosso torna: nome sbagliato e grafica che resta' : '❌ il rosso non si distingue: ' + ko.join(' · ')); process.exit(t && i ? 0 : 1); }
console.log(ko.length ? '❌ ' + ko.join(' · ') : '✅ la qualificazione ha il suo nome e la grafica dell\'intervallo se ne va prima del gioco'); process.exit(ko.length ? 1 : 0);
