/* [PO-437] GUARDIANO «Compagni con un'eta'». Verde: ogni slot della rosa ha un'eta' plausibile (titolari 23-36, Under-21 sotto i 21) che cresce
   di un anno a stagione finche' resta lo stesso giocatore; quando uno dei tre dello spogliatoio lascia il club, il veterano si ritira e il
   giovane e' ceduto a un club della stessa lega; il nuovo titolare del ruolo non eredita il legame; l'ex ceduto si ritrova da avversario
   (exCompagno437). A 412 px: card «Lo spogliatoio cambia» nella Home, eta' nello spogliatoio e nella Rosa, riga «Ritrovi» nella Prossima.
   Rosso: CPM_NO_G437=1 (nessuna eta', nessuna partenza, nessuna card). */
import { attendiSalvataggio543 } from './lib/attese-543.mjs';
import { apri } from './misura-309-sonda.mjs';
import { sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G437;
const CLUB = { id: 'aug', n: 'FC Augusta', a: 'AGS', p: 66, c: '#16a34a', c2: '#ffffff', nat: '🇩🇪', lg: 'Deutsche Liga' };
const BASE = { name: 'Eroe Compagni', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 6, week: 2, age: 27, ovr: 78, tutorialDone: true, position: 'Attaccante',
  club: CLUB, popularity: 40, morale: 60, contract: { duration: 3, wage: 3000, expiresAtSeason: 9 } };
// 1) le regole pure, su una pagina qualsiasi
let { page, browser, srv, errors } = await apri(BASE);
if (ROSSO) await page.evaluate(() => { window.__CPM_NO_G437 = 1; });
const T = await page.evaluate((CLUB) => {
  const out = { eta: [], cresce: 0, salti: 0, rit: null, ced: null, bondOk: null, ex: null, u21max: 0 };
  if (typeof etaRosa437 !== 'function') return out;
  for (let s = 1; s <= 20; s++) { const R = generateTeamRoster(CLUB, s), R2 = generateTeamRoster(CLUB, s + 1);
    for (let i = 0; i < R.length; i++) { const e = etaRosa437(CLUB, s, i); if (e == null) continue; out.eta.push(e); if (i === 22) out.u21max = Math.max(out.u21max, e);
      if (i !== 22 && R2[i] && R2[i].name === R[i].name && anniClub871(CLUB, s + 1, i) === anniClub871(CLUB, s, i) + 1) {/* stesso giocatore (non un omonimo della generazione dopo) */ const e2 = etaRosa437(CLUB, s + 1, i); if (e2 === e + 1) out.cresce++; else out.salti++; } } }
  // cerca, su piu' club e stagioni, un ritiro e una cessione dei tre dello spogliatoio
  const clubs = [CLUBS.find(c => c.id === CLUB.id) || CLUB, ...CLUBS.filter(c => c && !c.isU18 && c.id !== CLUB.id && !/-nt$/.test(String(c.id || ''))).slice(0, 40)];
  for (const c of clubs) { for (let s = 2; s <= 16 && !(out.rit && out.ced); s++) {
    const p = { name: 'X', proStatus: 'pro', season: s, club: c, teammates: generateTeammates({ club: c, season: s }).map(t => ({ ...t, bond: 70 })) };
    const L = partenze437(p, s + 1);
    for (const x of L) { if (x.tipo === 'ritiro' && !out.rit) out.rit = { ...x, cl: c.id }; if (x.tipo === 'ceduto' && !out.ced) {
      const dest = CLUBS.find(k => k.id === x.clubId); out.ced = { ...x, cl: c.id, stessaLega: !!dest && dest.lg === c.lg && dest.id !== c.id };
      const nt = portaLegame(p.teammates, generateTeammates({ ...p, season: s + 1 }), 1); const A = applicaPartenze437(p, s + 1, nt);
      const succ = A.teammates.find(t => t.archetype === x.arch); out.bondOk = !succ || succ.name === x.nome ? null : succ.bond === 40;
      const p2 = { ...p, season: s + 1, ...A }; out.ex = exCompagno437(p2, { id: x.clubId, n: x.club }); out.salvati = !!(A.saluti437 && A.exCompagni437 && A.diario && A.diario.length); } } } }
  return out;
}, CLUB);
await browser.close(); srv.close();
// 2) la Home e la Rosa a 412 px con un saluto e un ex da affrontare
const rit = T.rit || { nome: 'Rocco Landi', arch: 'mentore', eta: 34, tipo: 'ritiro', s: 5, da: CLUB.n };
const ced = T.ced || { nome: 'Luca Bassi', arch: 'amico', eta: 26, tipo: 'ceduto', s: 5, da: CLUB.n, clubId: 'x', club: 'X' };
const U = { ...BASE, saluti437: { s: 6, list: [rit, ced], letto: false }, exCompagni437: [ced] };
({ page, browser, srv, errors } = await apri(U));
if (ROSSO) await page.evaluate(() => { window.__CPM_NO_G437 = 1; });
await page.getByText(/^\s*continua/i).last().click().catch(() => {}); await attendiSalvataggio543(page, { motivo: 'compagni-437 r.40' });
// la prossima avversaria diventa il club dell'ex (solo per la prova della riga «Ritrovi»)
const opp = await page.evaluate(() => { try { const p = JSON.parse(localStorage.getItem('cpm-v3')).player; const md = (p.calendar || []).find(m => m && !m.played && m.week >= (p.week || 1)); return md ? { id: md.opponentId, n: md.opponentName } : null; } catch (e) { return null; } });
const H = await page.evaluate(() => { const c = document.querySelector('[data-cpm="saluti-437"]'); return { card: !!c, voci: c ? c.querySelectorAll('[data-saluto437]').length : 0, over: document.documentElement.scrollWidth > 412 }; });
{ const el = page.locator('[data-cpm="saluti-437"]'); if (await el.count()) { await el.evaluate(e => e.scrollIntoView({ block: 'center' })); await sleep(300); await page.screenshot({ path: process.env.CPM_SHOT || '/tmp/saluti-437.png' }); } }
await browser.close(); srv.close();
let P = { riga: false, eta: 0, rosaEta: 0 };
if (opp) {
  const U2 = { ...U, saluti437: { ...U.saluti437, letto: true }, exCompagni437: [{ ...ced, clubId: opp.id, club: opp.n }] };
  ({ page, browser, srv, errors: errors } = await apri(U2));
  if (ROSSO) await page.evaluate(() => { window.__CPM_NO_G437 = 1; });
  await page.getByText(/^\s*continua/i).last().click().catch(() => {}); await sleep(2500);
  P.riga = await page.evaluate(() => !!document.querySelector('[data-cpm="excompagno437"],[data-cpm="ritrovi4027-home"]'));
  { const el = page.locator('[data-cpm="excompagno437"],[data-cpm="ritrovi4027-home"]'); if (await el.count()) { await el.evaluate(e => e.scrollIntoView({ block: 'center' })); await sleep(300); await page.screenshot({ path: process.env.CPM_SHOT2 || '/tmp/excompagno-437.png' }); } }
  await page.getByText(/^\s*club\s*$/i).last().click().catch(() => {}); await sleep(1500);
  await page.getByText(/^\s*rosa\s*$/i).first().click().catch(() => {}); await sleep(800);
  P.eta = await page.evaluate(() => document.querySelectorAll('[data-cpm="eta437"]').length);
  P.rosaEta = await page.evaluate(() => document.querySelectorAll('[data-cpm="rosa-eta437"]').length);
  { const el = page.locator('[data-cpm="rosa-eta437"]').first(); if (await el.count()) { await el.evaluate(e => e.scrollIntoView({ block: 'center' })); await sleep(300); await page.screenshot({ path: process.env.CPM_SHOT3 || '/tmp/rosa-437.png' }); } }
  await browser.close(); srv.close();
}
const err = [];
const mn = T.eta.length ? Math.min(...T.eta) : 0, mx = T.eta.length ? Math.max(...T.eta) : 0;
console.log(`braccio ${ROSSO ? 'ROSSO' : 'VERDE'} · eta ${mn}-${mx} (u21 max ${T.u21max}) · cresce ${T.cresce} salti ${T.salti} · ritiro ${T.rit ? T.rit.nome + ' ' + T.rit.arch + ' ' + T.rit.eta : '-'} · ceduto ${T.ced ? T.ced.nome + ' ' + T.ced.eta + ' -> ' + T.ced.club + (T.ced.stessaLega ? ' (stessa lega)' : '') : '-'} · legame ${T.bondOk} · ex ${!!T.ex} · home ${JSON.stringify(H)} · prossima ${JSON.stringify(P)}`);
if (!T.eta.length || mn < 17 || mx > 37) err.push('eta della rosa assenti o fuori scala');
if (T.u21max > 20) err.push('Under-21 oltre i 20 anni');
if (T.cresce < 50 || T.salti > 0) err.push('l eta non cresce di un anno a stagione');
if (!T.rit || !(T.rit.eta >= 31)) err.push('nessun veterano che si ritira');
if (!T.ced || !T.ced.stessaLega || !(T.ced.eta < 33)) err.push('nessun compagno ceduto a un club della stessa lega');
if (T.bondOk === false) err.push('il nuovo titolare eredita il legame di chi e partito');
if (!T.ex || !T.salvati) err.push('l ex compagno non si ritrova da avversario o il passaggio non salva');
if (!H.card || H.voci !== 2) err.push('card «Lo spogliatoio cambia» assente');
if (H.over) err.push('scroll orizzontale a 412 px');
if (!opp || !P.riga) err.push('riga «Ritrovi» assente nella Prossima');
if (P.eta < 1 || P.rosaEta < 10) err.push('eta assenti nello spogliatoio o nella Rosa');
if (errors.length) err.push('errori: ' + errors.join(' | '));
console.log(err.length ? '❌ ROSSO — ' + err.join(' · ') : '✅ VERDE'); process.exit(err.length ? 1 : 0);
