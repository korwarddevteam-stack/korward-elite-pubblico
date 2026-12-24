/* [PO-441] GUARDIANO «Traguardi in Nazionale». Verde: con 56 presenze a 28 anni (debutto e primo gol gia' registrati) il gioco
   registra 50 presenze e la fascia di capitano, mostra il momento in Home, scrive il diario e la voce nel pannello Nazione con
   l'albo di presenze e gol di sempre (detentori inventati, deterministici); un salvataggio vecchio riceve i traguardi in silenzio;
   dai 32 anni la card «Continui con la Nazionale?» e «Lascio la Nazionale» chiude convocazioni e tornei (natTournamentPatch vero).
   Rosso: CPM_NO_G441=1. */
import { attendiSalvataggio543 } from './lib/attese-543.mjs';
import { apri } from './misura-309-sonda.mjs';
import { sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G441;
const CLUB = { id: 'aug', n: 'FC Augusta', a: 'AGS', p: 66, c: '#16a34a', c2: '#ffffff', nat: '🇩🇪', lg: 'Deutsche Liga' };
const ST = { 'velocità': 80, tecnica: 84, fisico: 78, 'mentalità': 82, tiro: 86, passaggio: 80, dribbling: 82, posizionamento: 84 };
const BASE = { name: 'Eroe Azzurro', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 7, week: 12, age: 28, ovr: 86, tutorialDone: true, position: 'Attaccante',
  club: CLUB, stats: ST, popularity: 70, morale: 60, nationalCaps: 56, nationalGoals: 21, contract: { duration: 3, wage: 12000, expiresAtSeason: 10 },
  trag441: [{ id: 'debutto', s: 2, w: 9 }, { id: 'primoGol', s: 2, w: 19 }] };
const errs = [];
const leggi = (page) => page.evaluate(() => { try { return JSON.parse(localStorage.getItem('cpm-v3')).player; } catch (e) { return null; } });
// 1) traguardi e momento
let { page, browser, srv, errors } = await apri(BASE);
if (ROSSO) await page.evaluate(() => { window.__CPM_NO_G441 = 1; });
const P = await page.evaluate(() => {
  const a = albo441('Italia'), b = _albo441c('Italia'), c = albo441('Brasile');
  const nomi = [...a.pres, ...a.gol].map(x => x.nome);
  const s = nuoviTraguardi441({ proStatus: 'pro', nation: 'Italia', nationalCaps: 130, nationalGoals: 70, age: 33 });
  return { det: JSON.stringify(a) === JSON.stringify(b), diverso: JSON.stringify(a) !== JSON.stringify(c), nomi, distinti: new Set(nomi).size === nomi.length,
    rec: [a.pres[0].n, a.gol[0].n], silenzio: s && s.silenzio, nSil: s && s.nuovi.length }; });
console.log('puro', JSON.stringify(P));
await page.getByText(/^\s*continua/i).last().click().catch(() => {}); await attendiSalvataggio543(page, { motivo: 'traguardi-441 r.26' });
let p = await leggi(page);
const A = { ids: (p.trag441 || []).map(x => x.id), nuovo: p.trag441Nuovo || null, diario: (p.diary || []).filter(d => d.type === 'trag441').map(d => d.headline) };
A.card = await page.evaluate(() => { const c = document.querySelector('[data-cpm="traguardo-441"]'); return c ? c.getAttribute('data-trag441') : null; });
{ const el = page.locator('[data-cpm="traguardo-441"]'); if (await el.count()) { await el.evaluate(e => e.scrollIntoView({ block: 'center' })); await sleep(300); await page.screenshot({ path: process.env.CPM_SHOT || '/tmp/traguardi-441.png' }); } }
await page.evaluate(() => { const b = document.querySelector('[data-cpm="traguardo441-ok"]'); if (b) b.click(); }); await sleep(1000);
A.chiusa = await page.evaluate(() => !document.querySelector('[data-cpm="traguardo-441"]'));
A.over = await page.evaluate(() => document.documentElement.scrollWidth > 412);
console.log('momento', JSON.stringify(A));
const err1 = [...errors];
await browser.close(); srv.close();
// 2) addio dai 32 anni
({ page, browser, srv, errors } = await apri({ ...BASE, age: 33, week: 3, nationalCaps: 70, trag441: [{ id: 'debutto', s: 2, w: 9 }, { id: 'primoGol', s: 2, w: 19 }, { id: 'pres50', s: 5, w: 9 }, { id: 'capitano', s: 6, w: 9 }] }));
if (ROSSO) await page.evaluate(() => { window.__CPM_NO_G441 = 1; });
await page.getByText(/^\s*continua/i).last().click().catch(() => {}); await sleep(3500);
const B = { card: await page.evaluate(() => !!document.querySelector('[data-cpm="addio-441"]')) };
{ const el = page.locator('[data-cpm="addio-441"]'); if (await el.count()) { await el.evaluate(e => e.scrollIntoView({ block: 'center' })); await sleep(300); await page.screenshot({ path: process.env.CPM_SHOT2 || '/tmp/addio-441.png' }); } }
await page.evaluate(() => { const b = document.querySelector('[data-addio441="lascio"]'); if (b) b.click(); }); await attendiSalvataggio543(page, { motivo: 'traguardi-441 r.43' });
p = await leggi(page); B.addio = p.addioNaz441 || null; B.chiusa = await page.evaluate(() => !document.querySelector('[data-cpm="addio-441"]'));
await page.waitForFunction(() => window.__CPM_CAREER && typeof window.__CPM_CAREER.natTournamentPatch === 'function', { timeout: 30000 }).catch(() => {});
B.patch = await page.evaluate((pp) => { const C = window.__CPM_CAREER; const q = { ...pp, season: 8, week: 8, euroMondiale: null, worldMemory: [], nationsCupQueue: null, cammino440: null };
  return { conAddio: C.natTournamentPatch(q) === null, senza: !!C.natTournamentPatch({ ...q, addioNaz441: null }) }; }, p);
// pannello Nazione
await page.keyboard.press('N'); await sleep(1200);
if (!(await page.evaluate(() => !!document.querySelector('[data-cpm="albo-441"]')))) { await page.evaluate(() => localStorage.setItem('cpm-active-tab', 'nazionale')); await page.reload(); await sleep(2500); await page.getByText(/^\s*continua/i).last().click().catch(() => {}); await sleep(3000); }
B.albo = await page.evaluate(() => { const c = document.querySelector('[data-cpm="albo-441"]'); return c ? { chip: c.querySelectorAll('[data-fatto441="1"]').length, io: c.querySelectorAll('[data-albo441="io"]').length, addio: !!c.querySelector('[data-cpm="addio441-fatto"]') } : null; });
{ const el = page.locator('[data-cpm="albo-441"]'); if (await el.count()) { await el.evaluate(e => e.scrollIntoView({ block: 'center' })); await sleep(300); await page.screenshot({ path: process.env.CPM_SHOT3 || '/tmp/albo-441.png' }); } }
console.log('addio', JSON.stringify(B));
await browser.close(); srv.close();
if (!(P.det && P.diverso && P.distinti && P.nomi.every(n => n && n !== '—'))) errs.push('albo di sempre non deterministico o nomi mancanti');
if (!(P.rec[0] >= 110 && P.rec[0] <= 175 && P.rec[1] >= 40 && P.rec[1] <= 80)) errs.push('record poco credibili ' + P.rec);
if (!(P.silenzio === true && P.nSil >= 5)) errs.push('salvataggio vecchio: traguardi non registrati in silenzio');
if (!(A.ids.includes('pres50') && A.ids.includes('capitano') && !A.ids.includes('pres100'))) errs.push('traguardi non registrati: ' + A.ids);
if (A.nuovo !== 'capitano' || A.card !== 'capitano') errs.push('momento della fascia assente in Home');
if (A.diario.length !== 2) errs.push('diario dei traguardi: ' + A.diario.length);
if (!A.chiusa) errs.push('il momento non si chiude');
if (A.over) errs.push('scroll orizzontale a 412 px');
if (!(B.card && B.addio && B.chiusa)) errs.push('scelta «lascio la Nazionale» assente o non salvata');
if (!(B.patch && B.patch.conAddio && B.patch.senza)) errs.push('dopo l\'addio i tornei partono lo stesso');
if (!(B.albo && B.albo.chip >= 4 && B.albo.io === 2 && B.albo.addio)) errs.push('voce «La tua Nazionale» assente nel pannello');
if (err1.length || errors.length) errs.push('errori: ' + [...err1, ...errors].join(' | '));
console.log(`braccio ${ROSSO ? 'ROSSO' : 'VERDE'}`);
console.log(errs.length ? '❌ ROSSO — ' + errs.join(' · ') : '✅ VERDE'); process.exit(errs.length ? 1 : 0);
