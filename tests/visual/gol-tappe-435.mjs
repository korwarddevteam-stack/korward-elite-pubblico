/* [giro 1137 · PO-435] GUARDIANO «Traguardi fino a 500 gol». Verde: i traguardi 150/200/300/400/500 esistono (grandi, a soglia giusta); aggiungiTappa435 scrive
   per ciascuno maglia (colori del club), voce nell'albo, diario, festa dei tifosi (popolarita'+morale) UNA volta sola; il punto di chiamata esiste nella
   partita; la card «Albo dei gol» compare nel Profilo a 412 px con le 5 maglie; la modale del traguardo mostra maglia e festa. Rosso: CPM_NO_G435=1. */
import { readFileSync } from 'node:fs';
import { apri } from './misura-309-sonda.mjs';
import { sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G435;
const html = readFileSync(new URL('../../CARRIER-MANAGER-AV.html', import.meta.url), 'utf8');
const siti = html.split('setPlayer(q=>aggiungiTappa435(q,m))').length - 1;
const U = { name: 'Eroe Gol', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 12, week: 3, age: 31, ovr: 85, tutorialDone: true, position: 'Attaccante', popularity: 50, morale: 60, totalGoals: 120,
  club: { id: 'aug', n: 'FC Augusta', a: 'AGS', p: 66, c: '#16a34a', c2: '#ffffff', nat: '🇩🇪', lg: 'Deutsche Liga' }, contract: { duration: 3, wage: 3000, expiresAtSeason: 14 } };
const { page, browser, srv, errors } = await apri(U);
if (ROSSO) await page.evaluate(() => { window.__CPM_NO_G435 = 1; });
const T = await page.evaluate((U) => {
  const o = {}; const M = [150, 200, 300, 400, 500].map(g => CAREER_MILESTONES.find(m => m.gol === g));
  o.def = M.map(m => m ? (m.big ? 1 : 0) + ':' + (m.check({ totalGoals: m.gol - 1 }) ? 'x' : 'ok') + (m.check({ totalGoals: m.gol }) ? 'ok' : 'x') : 'manca').join(',');
  let p = { ...U }; M.forEach(m => { if (m) p = aggiungiTappa435(p, m); });
  o.n = (p.golTappe435 || []).length; o.pop = p.popularity - U.popularity; o.mor = p.morale - U.morale; o.diary = (p.diary || []).filter(d => /Maglia dei/.test(d.headline)).length;
  o.col = (p.golTappe435 || []).every(t => t.c === '#16a34a' && t.c2 === '#ffffff'); o.msg = (p.golTappe435 || []).every(t => /Augusta/.test(t.msg));
  o.idem = aggiungiTappa435(p, M[0]) === p; o.p = p; return o;
}, U);
const P = T.p; delete T.p;
await browser.close(); srv.close();
const B = await apri(P); const page2 = B.page; errors.push(...B.errors);
if (ROSSO) await page2.evaluate(() => { window.__CPM_NO_G435 = 1; });
await page2.getByText(/^\s*continua/i).last().click().catch(() => {}); await sleep(2500);
await page2.getByText(/^\s*carriera\s*$/i).last().click(); await sleep(1500);
const C = await page2.evaluate(() => { const e = document.querySelector('[data-cpm="gol-tappe-435"]'); return { has: !!e, n: e ? e.querySelectorAll('[data-tappa]').length : 0, svg: e ? e.querySelectorAll('svg').length : 0, over: document.documentElement.scrollWidth > 412 }; });
{ const el = page2.locator('[data-cpm="gol-tappe-435"]'); if (await el.count()) { await el.scrollIntoViewIfNeeded(); await page2.screenshot({ path: process.env.CPM_SHOT || '/tmp/gol-435.png' }); } }
// la modale del traguardo, montata a mano con i dati veri di una tappa
const D = await page2.evaluate(({ p }) => { const m = CAREER_MILESTONES.find(x => x.gol === 300); const d = document.createElement('div'); d.id = 'prova435'; document.body.appendChild(d);
  ReactDOM.createRoot(d).render(React.createElement(MilestoneCelebrationModal, { milestone: { ...m, festa: festaMsg435(p, 300), maglia: { c: p.club.c, c2: p.club.c2 } }, onDismiss: () => {} })); return true; }, { p: P });
await sleep(800);
const F = await page2.evaluate(() => { const e = document.querySelector('[data-cpm="festa-435"]'); return { has: !!e, txt: e ? e.innerText.slice(0, 60) : '', svg: e ? e.querySelectorAll('svg').length : 0 }; });
if (!ROSSO) await page2.screenshot({ path: process.env.CPM_SHOT2 || '/tmp/gol-435-modale.png' });
await B.browser.close(); B.srv.close();
const err = [];
console.log(`braccio ${ROSSO ? 'ROSSO' : 'VERDE'} · ${JSON.stringify(T)} · siti ${siti} · card ${JSON.stringify(C)} · festa ${JSON.stringify(F)}`);
if (T.def !== '1:okok,1:okok,1:okok,1:okok,1:okok') err.push('definizione dei traguardi: ' + T.def);
if (T.n !== 5 || T.pop < 20 || T.mor !== 30 || T.diary !== 5) err.push('albo/festa incompleti: ' + JSON.stringify(T));
if (!T.col || !T.msg) err.push('maglie nei colori del club o messaggio col nome del club mancanti');
if (!T.idem) err.push('la tappa non e idempotente');
if (siti !== 1) err.push('punto di chiamata nella partita: ' + siti + ' invece di 1');
if (!C.has || C.n !== 5 || C.svg < 5) err.push('card Albo dei gol assente dal Profilo o senza 5 maglie');
if (C.over) err.push('scroll orizzontale a 412 px');
if (!F.has || F.svg < 1) err.push('modale senza festa/maglia');
if (errors.length) err.push('errori: ' + errors.join(' | '));
console.log(err.length ? '❌ ROSSO — ' + err.join(' · ') : '✅ VERDE'); process.exit(err.length ? 1 : 0);
