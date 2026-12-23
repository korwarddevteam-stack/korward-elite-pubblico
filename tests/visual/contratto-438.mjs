/* [PO-438] GUARDIANO «L'ultimo contratto». Verde: dai 32 anni ogni offerta (mercato e rinnovo) dura al massimo 2 anni, dai 34 uno; con l'ultimo
   anno di contratto o da svincolato la card «L'ultimo contratto» propone tre strade con un club vero (cuore = stagioni piu' lunghe, estero =
   altro paese, casa = club della tua nazione, il primo se e' li'); da svincolato la strada scelta porta subito l'offerta di quel club; sotto
   contratto la scelta resta in attesa; nella stagione d'addio la card «Il dopo» salva la scelta e il fine carriera ne scrive «Un anno dopo».
   Rosso: CPM_NO_G438=1 (durate di prima, nessuna card). */
import { attendiSalvataggio543 } from './lib/attese-543.mjs';
import { apri } from './misura-309-sonda.mjs';
import { sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G438;
const CLUB = { id: 'aug', n: 'FC Augusta', a: 'AGS', p: 66, c: '#16a34a', c2: '#ffffff', nat: '🇩🇪', lg: 'Deutsche Liga' };
const HIST = [{ season: 2, club: 'X', clubId: 'ITA1', league: 'Lega A', goals: 8, matches: 30 }, { season: 3, club: 'FC Augusta', clubId: 'aug', league: 'Deutsche Liga', goals: 12, matches: 30 },
  { season: 4, club: 'FC Augusta', clubId: 'aug', league: 'Deutsche Liga', goals: 10, matches: 30 }, { season: 5, club: 'FC Augusta', clubId: 'aug', league: 'Deutsche Liga', goals: 9, matches: 30 }];
const BASE = { name: 'Eroe Contratto', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 10, week: 3, age: 33, ovr: 78, tutorialDone: true, position: 'Attaccante',
  club: CLUB, popularity: 50, morale: 60, coachTrust: 70, contract: { duration: 0, wage: 9000, expiresAtSeason: 9 }, contractExpired: true, history: HIST };
const giro = async (U, fn) => { const r = await apri(U); if (ROSSO) await r.page.evaluate(() => { window.__CPM_NO_G438 = 1; }); try { return await fn(r.page, r.errors); } finally { await r.browser.close(); r.srv.close(); } };
const errs = [];
// 1) regole pure
const T = await giro(BASE, async (page) => page.evaluate((B) => {
  const o = {}; if (typeof durata438 !== 'function') return { manca: 1 };
  const ita = CLUBS.find(c => c.nat === '🇮🇹' && !c.isU18 && !/-nt$/.test(c.id) && (c.p || 0) < 80);
  const P = { ...B, history: B.history.map(h => h.clubId === 'ITA1' ? { ...h, clubId: ita.id, club: ita.n } : h) };
  o.d = [30, 32, 34].map(a => durata438({ proStatus: 'pro', age: a }, 3));
  const dur = a => { const L = []; for (let k = 0; k < 40; k++) { const x = generateTransferOffer({ ...P, age: a, contractExpired: false, contract: { duration: 2, wage: 9000 } }); if (x) L.push(x.duration); } return Math.max(...L); };
  o.max33 = dur(33); o.max35 = dur(35); o.max28 = dur(28);
  o.aperto = [ultimo438Aperto(P), ultimo438Aperto({ ...P, age: 31 }), ultimo438Aperto({ ...P, contractExpired: false, contract: { duration: 1 }, week: 30 }), ultimo438Aperto({ ...P, contractExpired: false, contract: { duration: 2 }, week: 30 })];
  const S = strade438(P); o.strade = S.map(x => x.id + ':' + (x.club ? x.club.n + '/' + x.club.nat : '-'));
  o.cuoreAug = S[0].club && S[0].club.id === 'aug'; o.esteroOk = !!S[1].club && S[1].club.nat !== '🇮🇹' && S[1].club.nat !== '🇩🇪'; o.casaPrimo = !!S[2].club && S[2].club.id === ita.id;
  const off = offerta438(P, 'estero'); o.off = off ? { club: off.club.n, dur: off.duration, tipo: off.type, s: off.strada438 } : null; o.offOk = !!off && off.club.id === S[1].club.id && off.duration <= 2;
  o.dopo = !!dopo438Aperto({ ...P, retireAnnounced: P.season, week: 10 }); const pg = paginaDopo438({ ...P, dopo438: { ruolo: 'giovanili', dove: 'FC Augusta', s: 10 } }); o.pagina = pg ? pg.testo.slice(0, 40) : null;
  o.itaId = ita.id; o.itaN = ita.n; return o; }, BASE));
console.log('regole', JSON.stringify(T));
if (!T.d || T.d.join() !== '3,2,1') errs.push('durata438 non accorcia (30/32/34 → 3/2/1): ' + (T.d || []).join());
if (!(T.max33 <= 2) || T.max35 !== 1 || !(T.max28 >= 3)) errs.push('offerte di mercato non accorciate con l eta: 33→' + T.max33 + ' 35→' + T.max35 + ' 28→' + T.max28);
if (!T.aperto || T.aperto.join() !== 'true,false,true,false') errs.push('card aperta nei casi sbagliati: ' + (T.aperto || []).join());
if (!T.cuoreAug || !T.esteroOk || !T.casaPrimo) errs.push('le tre strade non puntano ai club giusti: ' + (T.strade || []).join(' '));
if (!T.offOk) errs.push('la strada estero non porta l offerta del suo club');
if (!T.dopo || !T.pagina) errs.push('Il dopo o la pagina «Un anno dopo» assenti');
// 2) Home a 412 px: card, scelta estero da svincolato → offerta del club scelto
const H = BASE.history.map(h => h.clubId === 'ITA1' ? { ...h, clubId: T.itaId || 'juve', club: T.itaN || 'X' } : h);
const U = await giro({ ...BASE, history: H }, async (page, errors) => {
  await page.getByText(/^\s*continua/i).last().click().catch(() => {}); await sleep(2500);
  await page.getByText(/^\s*ho capito\s*$/i).last().click().catch(() => {}); await sleep(800);
  const r = await page.evaluate(() => { const c = document.querySelector('[data-cpm="ultimo-438"]'); return { card: !!c, n: c ? c.querySelectorAll('[data-strada438]').length : 0, over: document.documentElement.scrollWidth > 412 }; });
  { const el = page.locator('[data-cpm="ultimo-438"]'); if (await el.count()) { await el.evaluate(e => e.scrollIntoView({ block: 'center' })); await sleep(300); await page.screenshot({ path: process.env.CPM_SHOT || '/tmp/ultimo-438.png' }); } }
  const est = await page.evaluate(() => { const b = document.querySelector('[data-strada438="estero"]'); if (!b) return null; const t = b.getAttribute('data-club438'); b.click(); return t; });
  await sleep(1500);
  r.counter = await page.evaluate(() => { const m = document.body.innerText.match(/Durata:\s*(\d+) stagion/); return m ? +m[1] : null; });
  r.estero = est; r.offerta = await page.evaluate((est) => { return !!est && document.body.innerText.indexOf(est) >= 0 && /offerta|trasferimento|firma/i.test(document.body.innerText); }, est);
  await page.screenshot({ path: process.env.CPM_SHOT3 || '/tmp/offerta-438.png' });
  r.salvato = await page.evaluate(() => { try { const p = JSON.parse(localStorage.getItem('cpm-v3')).player; return p.ultimo438 ? p.ultimo438.strada : null; } catch (e) { return null; } });
  r.errors = errors.slice(); return r; });
console.log('home', JSON.stringify(U));
if (!U.card || U.n !== 3) errs.push('card «L ultimo contratto» assente o senza tre strade');
if (U.counter != null && U.counter > 2) errs.push('la controproposta del procuratore allunga oltre 2 anni: ' + U.counter);
if (U.over) errs.push('scroll orizzontale a 412 px');
if (!U.offerta || U.salvato !== 'estero') errs.push('la strada estero non apre l offerta del suo club');
// 3) stagione d'addio: card «Il dopo»
const D = await giro({ ...BASE, history: H, contractExpired: false, contract: { duration: 1, wage: 9000, expiresAtSeason: 10 }, retireAnnounced: 10, retireAskedSeason: 10, week: 12, age: 35 }, async (page, errors) => {
  await page.getByText(/^\s*continua/i).last().click().catch(() => {}); await sleep(2500);
  const r = await page.evaluate(() => { const c = document.querySelector('[data-cpm="dopo-438"]'); return { card: !!c, n: c ? c.querySelectorAll('[data-dopo438]').length : 0 }; });
  { const el = page.locator('[data-cpm="dopo-438"]'); if (await el.count()) { await el.evaluate(e => e.scrollIntoView({ block: 'center' })); await sleep(300); await page.screenshot({ path: process.env.CPM_SHOT2 || '/tmp/dopo-438.png' }); } }
  await page.evaluate(() => { const b = document.querySelector('[data-dopo438="giovanili"]'); if (b) b.click(); }); await attendiSalvataggio543(page, { motivo: 'contratto-438 r.61' });
  r.salvato = await page.evaluate(() => { try { const p = JSON.parse(localStorage.getItem('cpm-v3')).player; return p.dopo438 ? p.dopo438.ruolo : null; } catch (e) { return null; } });
  r.errors = errors.slice(); return r; });
console.log('dopo', JSON.stringify(D));
if (!D.card || D.n !== 3 || D.salvato !== 'giovanili') errs.push('card «Il dopo» assente o scelta non salvata');
const pe = [...(U.errors || []), ...(D.errors || [])]; if (pe.length) errs.push('errori: ' + pe.join(' | '));
console.log(`braccio ${ROSSO ? 'ROSSO' : 'VERDE'}`);
console.log(errs.length ? '❌ ROSSO — ' + errs.join(' · ') : '✅ VERDE'); process.exit(errs.length ? 1 : 0);
