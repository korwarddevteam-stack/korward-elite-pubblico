#!/usr/bin/env node
/* [giro 1482 · PO-1712] GUARDIANO testi-1482 — una gara della Nazionale simulata mentre sei infortunato si gioca SENZA DI TE
   (sonda misura-racconti-1480 INFORT=2:34:8: l'eroe ai box giocava qualificazione e gironi dell'Europeo con gol, presenza e la zona mista
   «Oggi l'assist l'hai fatto tu»). Due gare vere, dal percorso vero (C.step con __CPM_SIM_NAT): girone dell'Europeo e Coppa delle Nazioni.
   Verde: presenze ferme, nessun gol/assist/voto, voce dello storico «assente», nessuna intervista, il torneo va avanti (gara contata).
   Rosso window.__CPM_NO_G1482: torna il comportamento di prima (presenza +1). Esce 0 solo se il verde e' giusto E il rosso vede. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const CLUB = { id: 'bol', n: 'FC Felsineo', a: 'FEL', p: 74, c: '#dc2626', c2: '#1d4ed8', nat: '🇮🇹', lg: 'Lega A' };
const save = { phase: 'career', player: { name: 'Collaudo Infortunio', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 30, age: 23, ovr: 80,
  tutorialDone: true, club: CLUB, coachTrust: 70, stats: { 'velocità': 80, tecnica: 80, fisico: 78, 'mentalità': 80, tiro: 82, passaggio: 78, dribbling: 80, posizionamento: 80 },
  form: 70, morale: 72, fatigue: 10, contract: { duration: 3, wage: 9000, expiresAtSeason: 5 }, matches: 25, totalMatches: 25, goals: 12, totalGoals: 12, assists: 4,
  matchHistory: [], bankBalance: 50000, sessionsThisWeek: 3, yellAccum: 0, seasonCards: { y: 0, r: 0 }, popularity: 50, value: 12, nationalCaps: 6, history: [] } };
const EM = { active: true, done: false, type: 'Europeo', season: 1, phase: 'group', qualDone: true, groupOpponents: ['Spagna', 'Croazia', 'Albania'], groupMatchIdx: 0, groupPts: 0, groupResults: [] };
const NC = { active: true, done: false, season: 1, opponents: ['Francia', 'Olanda', 'Belgio'], matchIdx: 0, pts: 0, matches: [] };
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function gara(rosso, extra) {
  const s = JSON.parse(JSON.stringify(save)); Object.assign(s.player, { week: 39, injured: true, injuryWeeks: 5, originalInjuryWeeks: 8, injuryType: 'distorsione', natHistory: [], nationalGoals: 2 }, extra);
  const page = await browser.newPage(); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(({ s, r }) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (r) window.__CPM_NO_G1482 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, { s, r: rosso });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1000);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER && typeof window.assente1482 === 'function', null, { timeout: 60000 }); await sleep(800);
  const prima = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { caps: p.nationalCaps | 0, em: p.euroMondiale && p.euroMondiale.groupMatchIdx, nc: p.nationsCupQueue && p.nationsCupQueue.matchIdx, inj: !!p.injured }; });
  const st = await page.evaluate(() => window.__CPM_CAREER.step());
  await sleep(2500);
  const dopo = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const h = (p.natHistory || []).slice(-1)[0] || null;
    return { caps: p.nationalCaps | 0, gol: p.nationalGoals | 0, em: p.euroMondiale && p.euroMondiale.groupMatchIdx, nc: p.nationsCupQueue && p.nationsCupQueue.matchIdx, h, iv: (window.__CPM_FILA1130 || {}).ivCtx || null }; });
  await page.close(); return { prima, st, dopo, err };
}
const giudica = x => x.st && /^nat:/.test(String(x.st)) && x.prima.inj && x.dopo.caps === x.prima.caps && x.dopo.gol === 2 && x.dopo.h && x.dopo.h.assente === true
  && !(x.dopo.h.goals) && !(x.dopo.h.assists) && x.dopo.h.rating == null && !x.dopo.iv && !x.err.length;
const avanti = (x, k) => (x.dopo[k] | 0) === (x.prima[k] | 0) + 1;
const out = {};
for (const [nome, extra, k] of [['girone Europeo', { euroMondiale: EM, nationsCupQueue: null }, 'em'], ['Coppa delle Nazioni', { euroMondiale: null, nationsCupQueue: NC }, 'nc']]) {
  const V = await gara(false, extra), R = await gara(true, extra);
  out[nome] = { v: giudica(V) && avanti(V, k), r: R.dopo.caps === R.prima.caps + 1 };
  console.log(`  ${nome}: verde ${out[nome].v} (step ${V.st} · presenze ${V.prima.caps}→${V.dopo.caps} · torneo ${V.prima[k]}→${V.dopo[k]} · storico ${JSON.stringify(V.dopo.h)} · intervista ${V.dopo.iv} · errori ${V.err.join(' | ')})`);
  console.log(`  ${nome}: rosso __CPM_NO_G1482 presenza contata ${out[nome].r} (presenze ${R.prima.caps}→${R.dopo.caps} · intervista ${R.dopo.iv})`);
}
await browser.close(); srv.close();
const ok = Object.values(out).every(o => o.v && o.r);
console.log(ok ? '✅ testi-1482 VERDE (e il rosso vede)' : '❌ testi-1482 ROSSO'); process.exit(ok ? 0 : 1);
