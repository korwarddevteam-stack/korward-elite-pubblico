#!/usr/bin/env node
/* [giro 2247 · PO-2474] GUARDIANO «Duello capocannoniere solo se il primo si può ancora prendere».
   Home vera da professionista; i gol di campionato dell'eroe si fissano rispetto al PRIMO della classifica marcatori del gioco:
   sett. 34 a -13 niente card · sett. 20 a -3 card · alla pari card · davanti card; sett. 34 a -3 niente card · a -1 card.
   Rosso (--rosso, __CPM_NO_G2247): i due casi «niente card» devono cadere. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso'); const v = 74, sn = 3;
const save = { phase: 'career', player: { name: 'Prova Bomber', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: sn, week: 20, weekLived: false, age: 23, ovr: v, tutorialDone: true, position: 'ATT', club: { id: 'sal', n: 'FC Salernum', a: 'SAL', p: 75, c: '#7f1d1d', c2: '#ffffff', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': v, tecnica: v, fisico: v, 'mentalità': v, tiro: v, passaggio: v, dribbling: v, posizionamento: v }, form: 65, morale: 62, fatigue: 20, coachTrust: 62, popularity: 30, matchHistory: [], log: [], contract: { duration: 3, wage: 9000, expiresAtSeason: sn + 3 }, estateSeason955: sn, campDone: true, presidentModalSeason: sn, jerseyNumSeason: sn, drawSeen: sn, mercatoSeen: sn, presentSeason: sn, seasonPledge: { season: sn, tone: 'equilibrato' } } };
const srv = await startServer(); const b = await launchBrowser(); const err = [];
const page = await b.newPage({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true }); await installCdnRoutes(page); page.on('pageerror', e => err.push(e.message.slice(0, 160)));
await page.addInitScript(([d, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G2247 = 1; localStorage.setItem('cpm-v3', JSON.stringify(d)); }, [save, ROSSO]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
await page.evaluate(() => { const C = window.__CPM_CAREER; C.resolveOpening(); C.dismiss(); C.goTab('dashboard'); }); await sleep(600);
let ok = true, giu = 0;
for (const [wk, scarto, atteso] of [[34, -13, false], [20, -3, true], [20, 0, true], [20, 2, true], [34, -3, false], [34, -1, true]]) {
  const r = await page.evaluate(async ([wk, scarto]) => { const C = window.__CPM_CAREER, p = C.snapshot(); const primo = generateLeagueScorers({ ...p, week: wk, matchHistory: [] }, { all: true }).filter(x => !x.isPlayer)[0].goals; const gol = Math.max(0, primo + scarto);
    const n = wk - 1, mh = Array.from({ length: n }, (_, i) => ({ season: p.season, week: i + 1, opponent: 'FC Prova', isHome: true, goals: Math.floor(gol / n) + (i < gol % n ? 1 : 0), assists: 0, rating: 6.8, won: true, homeScore: 2, awayScore: 1 }));
    C.patch({ week: wk, matchHistory: mh, goals: gol }); await new Promise(f => setTimeout(f, 600)); C.dismiss(); C.chiudi163(); await new Promise(f => setTimeout(f, 300)); const q = window.__CPM_CAREER.snapshot(), tb = generateLeagueScorers(q, { all: true });
    return { primo: tb.filter(x => !x.isPlayer)[0].goals, io: tb.find(x => x.isPlayer).goals, resta: typeof giornateResta2247 === 'function' ? giornateResta2247(q) : null, card: /duello capocannoniere/i.test(document.body.textContent.replace(/<script[\s\S]*?<\/script>/g, '')) && [...document.querySelectorAll('#root *')].some(e => e.children.length === 0 && /duello capocannoniere/i.test(e.textContent)), week: q.week }; }, [wk, scarto]);
  const x = r.io - r.primo === scarto && r.week === wk && r.card === atteso; if (!x) { ok = false; if (!atteso) giu++; }
  console.log(`sett. ${r.week} · eroe ${r.io}, primo ${r.primo} (${scarto}) · giornate che restano ${r.resta} · card ${r.card ? 'sì' : 'no'} (attesa ${atteso ? 'sì' : 'no'}) ${x ? '✓' : '✗'}`);
}
await b.close(); srv.close(); if (err.length) { ok = false; console.log('errori di pagina: ' + err.join(' | ')); }
if (ROSSO) { console.log(giu === 2 ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(giu === 2 ? 0 : 1); }
console.log(ok ? 'VERDE: PASSA' : 'VERDE: CADE'); process.exit(ok ? 0 : 1);
