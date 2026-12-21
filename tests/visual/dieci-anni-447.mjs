/* [giro 1137 · PO-447] GUARDIANO «Dieci anni di te». Verde: alla chiusura della stagione 10 (e 15) il riassunto nasce UNA volta con numeri veri dalla storia
   (gol/assist/presenze, stagioni migliori, trofei, compagni col legame piu' alto, messaggio del club e dei tifosi); prima della 10 non nasce; in gioco la
   modale appare da sola a 412 px senza scroll orizzontale, si chiude e il Profilo porta la card con «Rivedi». Rosso: CPM_NO_G447=1. */
import { apri } from './misura-309-sonda.mjs';
import { sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G447;
const history = Array.from({ length: 10 }, (_, i) => ({ season: i + 1, club: i < 3 ? 'Primavera Augusta' : 'FC Augusta', clubId: 'aug', league: i < 3 ? 'Primavera 1' : 'Deutsche Liga', goals: 5 + i * 2, assists: 2 + i, matches: 30 }));
const U = { name: 'Eroe Decennio', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 10, week: 38, age: 28, ovr: 84, tutorialDone: true, position: 'Attaccante', popularity: 70, morale: 70, history, seasonClosedAt: 10, bestGoalStreak: 7,
  trophies: [{ season: 6, club: 'FC Augusta', league: 'Deutsche Liga' }, { season: 8, club: 'FC Augusta', league: 'Coppa', type: 'cup' }],
  teammates: [{ name: 'Gabriele Rinaldi', archetype: 'amico', bond: 80 }, { name: 'Matteo Raimondi', archetype: 'capitano', bond: 55 }, { name: 'Gianluca Esposito', archetype: 'conflittuale', bond: 30 }, { name: 'Luca Bianchi', archetype: 'amico', bond: 65 }],
  diary: [{ season: 5, type: 'hattrick', headline: 'Hat-trick!' }],
  club: { id: 'aug', n: 'FC Augusta', a: 'AGS', p: 66, c: '#16a34a', c2: '#ffffff', nat: '🇩🇪', lg: 'Deutsche Liga' }, contract: { duration: 3, wage: 3000, expiresAtSeason: 12 } };
const { page, browser, srv, errors } = await apri(U);
await page.evaluate(() => { window.__CPM_V447 = 1; });/* [giro 1165] sul banco la modale automatica si accende solo per questo guardiano */
if (ROSSO) await page.evaluate(() => { window.__CPM_NO_G447 = 1; });
const T = await page.evaluate((U) => {
  const o = {}; o.prima = passoDieciAnni447({ ...U, seasonClosedAt: 9 }) === null;
  const q = passoDieciAnni447(U); if (!q) return { ...o, nato: false };
  const r = q.dieciAnni447[0]; o.nato = true; o.gol = r.gol; o.ast = r.ast; o.pr = r.pr; o.st = r.stagioni; o.mig = r.migliori.map(m => m.season).join(','); o.tr = r.trofei.length; o.comp = r.compagni.map(c => c.name).join(',');
  o.msg = /Eroe Decennio|10/.test(r.msgClub) && r.msgTifosi.length > 20; o.ht = r.hattrick; o.str = r.striscia;
  o.idem = passoDieciAnni447(q) === null;
  const q15 = passoDieciAnni447({ ...q, seasonClosedAt: 15, history: [...q.history, ...Array.from({ length: 5 }, (_, i) => ({ season: 11 + i, club: 'FC Augusta', goals: 10, assists: 5, matches: 30 }))] });
  o.k15 = q15 ? q15.dieciAnni447.map(x => x.season).join(',') : 'no';
  return o;
}, U);
await page.getByText(/^\s*continua/i).last().click().catch(() => {}); await sleep(3000);
const M = await page.evaluate(() => { const e = document.querySelector('[data-cpm="dieci-anni-447"]'); const c = document.querySelector('[data-cpm="dieci-anni-corpo-447"]'); return { has: !!e, corpo: !!c, txt: c ? c.innerText.slice(0, 400) : '', over: document.documentElement.scrollWidth > 412 }; });
if (!ROSSO && M.has) await page.screenshot({ path: process.env.CPM_SHOT || '/tmp/dieci-447.png' });
if (M.has) await page.getByText(/che viaggio/i).last().click().catch(() => {});
await sleep(800);
const M2 = await page.evaluate(() => !!document.querySelector('[data-cpm="dieci-anni-447"]'));
await page.getByText(/^\s*carriera\s*$/i).last().click().catch(() => {}); await sleep(1500);
const C = await page.evaluate(() => { const e = document.querySelector('[data-cpm="dieci-anni-447"]'); return { has: !!e, txt: e ? e.innerText.slice(0, 80) : '' }; });
await browser.close(); srv.close();
const err = [];
console.log(`braccio ${ROSSO ? 'ROSSO' : 'VERDE'} · ${JSON.stringify(T)} · modale ${JSON.stringify({ ...M, txt: M.txt.length })} · dopo chiusura ${M2} · card ${JSON.stringify(C)}`);
if (!T.nato) err.push('il riassunto non nasce alla chiusura della stagione 10'); else {
  if (!T.prima) err.push('il riassunto nasce prima della stagione 10');
  if (T.gol !== 140 || T.ast !== 65 || T.pr !== 300 || T.st !== 10) err.push('numeri del decennio sbagliati: ' + T.gol + '/' + T.ast + '/' + T.pr + '/' + T.st);
  if (T.mig !== '10,9,8') err.push('stagioni migliori: ' + T.mig);
  if (T.tr !== 2 || T.comp !== 'Gabriele Rinaldi,Luca Bianchi,Matteo Raimondi') err.push('trofei o compagni: ' + T.tr + ' · ' + T.comp);
  if (!T.msg || T.ht !== 1 || T.str !== 7) err.push('messaggi/triplette/striscia mancanti');
  if (!T.idem) err.push('non idempotente'); if (T.k15 !== '10,15') err.push('stagione 15 non gestita: ' + T.k15);
}
if (!M.has || !M.corpo || !/gol/.test(M.txt)) err.push('modale «Dieci anni di te» non apparsa da sola in gioco');
if (M.over) err.push('scroll orizzontale a 412 px');
if (M.has && M2) err.push('la modale non si chiude');
if (!C.has || !/dieci anni/i.test(C.txt)) err.push('card nel Profilo assente');
if (errors.length) err.push('errori: ' + errors.join(' | '));
console.log(err.length ? '❌ ROSSO — ' + err.join(' · ') : '✅ VERDE'); process.exit(err.length ? 1 : 0);
