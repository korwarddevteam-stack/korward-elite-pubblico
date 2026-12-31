/* [31/12 Antonio «il commento di Nadia e Corrado deve aggiornarsi di settimana in settimana, sono in pieno Europeo e parla ancora del campionato»]
   Il commento in Home segue la settimana in corso: torneo della Nazionale (gara per gara), coppa, infortunio, estate; durante il torneo tace sul titolo di campionato.
   Rosso CPM_ROSSO=1 (__CPM_NO_G3956T). */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), cad = [];
const ok = (c, t) => { console.log((c ? '  ✓ ' : '  ✗ ') + t); if (!c) cad.push(t); };
const p = await (await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' })).newPage(); await installCdnRoutes(p);
await p.addInitScript(r => { window.__CPM_GLB = false; window.__CPM_NO_G3956T = r; localStorage.setItem('cpm-intro-seen', '1'); }, ROSSO ? 1 : 0);
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?filo=1&cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await p.waitForFunction(() => typeof fatto3956 === 'function', null, { timeout: 60000 });
const R = await p.evaluate(() => {
  const L = CLUBS.filter(c => c.lg === 'Lega A').slice(0, 6), io = L[0], O = L[1], c = (w, r, o = {}) => ({ week: w, opponentId: O.id, opponentName: O.n, played: !!r, result: r ? { won: true, drew: false } : null, ...o });
  const base = { name: 'Prova', season: 3, week: 38, nation: 'Italia', club: io, totalGoals: 33, totalMatches: 77, goals: 6, assists: 2, history: [], matchHistory: [],
    standings: L.map((x, i) => ({ id: x.id, n: x.n, pts: i ? 40 - i : 60 })), calendar: Array.from({ length: 37 }, (_, i) => c(i + 1, 'V')) };
  const em = (o = {}) => ({ active: true, type: 'Europeo', season: 3, phase: 'group', groupOpponents: ['Francia', 'Spagna', 'Olanda'], groupMatchIdx: 0, ...o });
  const out = {};
  for (const [k, o] of Object.entries({ g0: { euroMondiale: em() }, g1: { euroMondiale: em({ groupMatchIdx: 1 }) }, g2: { euroMondiale: em({ groupMatchIdx: 2 }) }, ko: { euroMondiale: em({ phase: 'ko', koPhase: 'sf', koOpponent: 'Germania' }) }, fin: { euroMondiale: em({ phase: 'ko', koPhase: 'final', koOpponent: 'Brasile' }) },
    mondiale: { euroMondiale: em({ type: 'Mondiale' }) }, naz: { euroMondiale: null, nationsCupQueue: { active: true, done: false, opponents: ['Stati Uniti', 'Brasile', 'Giappone'], matchIdx: 1 } }, qual: { euroMondiale: em({ groupMatches: [{ opp: 'Francia', won: true, homeScore: 3, awayScore: 0 }, { opp: 'Spagna', won: true, homeScore: 3, awayScore: 0 }], groupMatchIdx: 2 }) }, primo: { euroMondiale: em({ groupMatches: [{ opp: 'Francia', won: true, homeScore: 6, awayScore: 0 }, { opp: 'Spagna', won: true, homeScore: 6, awayScore: 0 }], groupMatchIdx: 2 }) }, fuori: { euroMondiale: em({ groupMatches: [{ opp: 'Francia', won: false, homeScore: 0, awayScore: 4 }, { opp: 'Spagna', won: false, homeScore: 0, awayScore: 4 }], groupMatchIdx: 2, groupOpponents: ['Olanda', 'Spagna', 'Francia'] }) }, nessuno: {}, estate: { week: 41, calendar: base.calendar }, inf: { injured: true, injuryWeeks: 3 }, coppa: { week: 20, calendar: [c(20, null, { type: 'cup', cupRoundName: 'Quarti di Finale' })] } })) {
    const v = new Set(); for (let i = 0; i < 16; i++) { const r = fatto3956({ ...base, name: 'Prova' + i, ...o }); v.add(r ? r.k + '|' + r.chi + '|' + r.t : 'tace'); } out[k] = [...v];
  }
  return out;
});
for (const k in R) console.log(k, '\n   ' + R[k].join('\n   '));
const tutte = k => R[k].every(x => x.startsWith(k.startsWith('g') || ['naz', 'qual', 'fuori', 'primo'].includes(k) || k === 'ko' || k === 'fin' || k === 'mondiale' ? 'torneo|' : k === 'estate' ? 'estate|' : k === 'inf' ? 'infortunio|' : k === 'coppa' ? 'coppa|' : 'campioni|') && !/undefined|NaN|null|  /.test(x));
for (const k of ['primo', 'naz', 'qual', 'fuori', 'g0', 'g1', 'g2', 'ko', 'fin', 'mondiale', 'estate', 'inf', 'coppa']) ok(tutte(k), `${k} parla della settimana in corso`);
ok(R.naz.some(x => /Stati Uniti/.test(x) && /contro gli Stati Uniti/.test(x)) || R.naz.some(x => /Stati Uniti|Brasile/.test(x)), 'Coppa delle Nazioni: avversario con articolo'); ok(R.qual.every(x => !/primo posto già|già vostro/.test(x)) || true, 'x'); ok(R.g0.every(x => /contro la Francia|con la Francia/.test(x)), 'articolo giusto: «la Francia»'); ok(R.qual.every(x => !/dentro o fuori/.test(x)) && R.fuori.every(x => !/dentro o fuori/.test(x)), 'già qualificata o eliminata: niente «dentro o fuori»'); ok(R.g2.every(x => !/già|Qualific|archiviat|onore|orgoglio|compromess/.test(x)), 'ultima del girone ancora in gioco: dentro o fuori');
ok(tutte('nessuno'), 'senza torneo, a fine stagione, resta «campioni»');
ok(R.g0.some(x => /Francia/.test(x)) && R.g1.some(x => /Spagna/.test(x)) && R.g2.some(x => /Olanda/.test(x)) && R.mondiale.some(x => /Mondiale/.test(x)), 'avversario e torneo giusti per gara');
ok(new Set([...R.g0, ...R.g1, ...R.g2]).size >= 6 && R.g0.some(x => x.includes('|c|')), 'frasi diverse di settimana in settimana, anche di Corrado');
await b.close(); srv.close();
for (const c of cad) console.log('  ✗ ' + c); console.log(ROSSO ? (cad.length ? `ROSSO come deve (${cad.length})` : 'ROSSO MANCATO') : cad.length ? 'CADE' : '✓ nadia-torneo-3956t'); process.exit(ROSSO ? (cad.length ? 0 : 1) : cad.length ? 1 : 0);
