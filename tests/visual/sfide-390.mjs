/* [giro 1137 · PO-390] GUARDIANO «Sfide da grande». Verde: prima della stagione 5 nessuna sfida; dalla 5 le quattro sfide compaiono nel Profilo (412 px);
   un eroe con titolo all'estero, fascia, coppa europea con club piccolo e 100 presenze in Nazionale le ha tutte compiute, e passoSfide390 le
   chiude UNA volta (idempotente) con premio e voce nel diario. Rosso: CPM_NO_G390=1 (nessuna sfida, nessuna card). */
import { apri } from './misura-309-sonda.mjs';
import { sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G390;
const U = { name: 'Eroe Sfide', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 6, week: 3, age: 26, ovr: 80, tutorialDone: true, position: 'Attaccante', popularity: 50, morale: 60,
  history: [{ season: 2, club: 'FC Augusta', clubId: 'aug', league: 'Deutsche Liga', goals: 10 }],
  club: { id: 'aug', n: 'FC Augusta', a: 'AGS', p: 66, c: '#16a34a', c2: '#ffffff', nat: '🇩🇪', lg: 'Deutsche Liga' }, contract: { duration: 3, wage: 3000, expiresAtSeason: 8 } };
const { page, browser, srv, errors } = await apri(U);
if (ROSSO) await page.evaluate(() => { window.__CPM_NO_G390 = 1; });
const T = await page.evaluate((U) => {
  const out = {};
  const pre = { ...U, season: 3 }; out.pre = sfide390Attive(pre).length;
  out.base = sfide390Attive(U).map(a => a.id + ':' + (a.fatta ? 1 : 0)).join(',');
  const clubEstero = CLUBS.find(c => c.nat && c.nat !== '🇩🇪' && c.lg === 'Lega A');
  const clubPiccolo = CLUBS.filter(c => (c.p || 99) <= 72)[0];
  const pieno = { ...U, isCaptain: true, nationalCaps: 100, trophies: [{ season: 5, club: clubEstero.n, league: clubEstero.lg }, { season: 6, club: clubPiccolo.n, league: 'UEL', type: 'euro' }] };
  out.pieno = sfide390Attive(pieno).filter(a => a.fatta).length;
  const r1 = passoSfide390(pieno); out.passo1 = r1 ? r1.msgs.length : -1;
  out.dopo = r1 ? r1.p.sfide390.fatte.length : -1;
  out.popUp = r1 ? r1.p.popularity - pieno.popularity : -1;
  out.diary = r1 ? (r1.p.diary || []).length : -1;
  out.passo2 = r1 ? (passoSfide390(r1.p) === null ? 'null' : 'altro') : 'x';
  return out;
}, U);
await page.getByText(/^\s*continua/i).last().click().catch(() => {}); await sleep(2500);
await page.getByText(/^\s*carriera\s*$/i).last().click(); await sleep(1500);
const C = await page.evaluate(() => { const e = document.querySelector('[data-cpm="sfide-390"]'); return { has: !!e, n: e ? e.querySelectorAll('[data-sfida]').length : 0, w: e ? Math.round(e.getBoundingClientRect().width) : 0, over: document.documentElement.scrollWidth > 412 }; });
{ const el = page.locator('[data-cpm="sfide-390"]'); if (await el.count()) { await el.scrollIntoViewIfNeeded(); await page.screenshot({ path: process.env.CPM_SHOT || '/tmp/sfide-390.png' }); } }
await browser.close(); srv.close();
const err = [];
console.log(`braccio ${ROSSO ? 'ROSSO' : 'VERDE'} · ${JSON.stringify(T)} · card ${JSON.stringify(C)}`);
if (T.pre !== 0) err.push('sfide aperte prima della stagione 5');
if (T.base.split(',').length !== 4) err.push('le sfide non sono quattro: ' + T.base);
if (T.pieno !== 4) err.push('con tutto compiuto non risultano 4 sfide fatte: ' + T.pieno);
if (T.passo1 < 1 || T.dopo !== 4 || T.popUp < 20 || T.diary < 4) err.push('il passo non chiude le 4 sfide con premio e diario');
if (T.passo2 !== 'null') err.push('il passo non e idempotente');
if (!C.has || C.n !== 4) err.push('card Sfide da grande assente dal Profilo o senza le 4 voci');
if (C.over) err.push('scroll orizzontale a 412 px');
if (errors.length) err.push('errori: ' + errors.join(' | '));
console.log(err.length ? '❌ ROSSO — ' + err.join(' · ') : '✅ VERDE'); process.exit(err.length ? 1 : 0);
