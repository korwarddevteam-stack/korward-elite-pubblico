#!/usr/bin/env node
/* GUARDIANO [giri 4103-4105 · PO-4330-4332] L'ARRIVO NEL CLUB NUOVO: sette capitoli di testo nelle prime 14 settimane dopo un cambio di club da professionista.
   A. ogni capitolo esce col suo fatto e tace senza; fuori dall'arrivo (Primavera, primo club, oltre 14 settimane, primo anno in seconda serie, svincolato) niente
   B. le due scale: club piccolo/grande cambia centro sportivo, stadio, museo; la città (solo quelle verificate) e il calore dei tifosi cambiano la parte fuori,
      a prescindere dal club; famiglia (solo, in coppia, con un figlio), prestito, ritorno in un ex club, estero
   C. le scelte tornano: palestra → il mister lo sa; casa in centro/fuori → dove ti fermano i tifosi; risposta allo spogliatoio → come va col rivale;
      la memoria vale per questo arrivo (una scelta di un arrivo vecchio non blocca); effetti dentro quelli del racconto della Lega B
   D. settimane vere cogli handler del gioco: i due capitoli chiave sempre, almeno 4 capitoli, mai due uguali
   E. in inglese non resta italiano
   F. finestre a 360 col testo al 130 % e 412: tasti interi e da 44; nessun errore di pagina
   Uso: node arrivo-4103.mjs [--rosso] (rosso = __CPM_NO_G4103) ; CPM_TESTI=1 stampa i testi */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const ROSSO = process.argv.includes('--rosso'), OUT = new URL('./out/arrivo-4103/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(), b = await launchBrowser(), err = [], S = 4;
const esiti = {}, ok = (k, v, m) => { (esiti[k] = esiti[k] || []).push(!!v); console.log(`  ${v ? '✓' : '✗'} ${k} ${m}`); };
const URL0 = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
let page = await b.newPage(); if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G4103 = 1; }); await installCdnRoutes(page); page.on('pageerror', e => err.push(e.message.slice(0, 140)));
await page.goto(URL0, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => typeof CLUBS !== 'undefined' && !!window.__CPM_P4059, null, { timeout: 90000 });
const A = await page.evaluate(([S, ROSSO]) => {
  const P = window.__CPM_P4103 || { CAP: [], dati: () => null, cap: () => null }, C = id => CLUBS.find(c => c.id === id);
  const sal = C('sal'), big = CLUBS.filter(c => c.lg === 'Lega A').sort((a, b) => b.p - a.p)[0], small = CLUBS.filter(c => c.lg === 'Lega A' && !P.CITTA?.[c.id]).sort((a, b) => a.p - b.p)[0];
  const estero = CLUBS.find(c => c.id === 'rma') || CLUBS.find(c => c.lg && !/Lega/.test(c.lg)), ex = CLUBS.filter(c => c.lg === 'Lega A').find(c => c.id !== sal.id && c.id !== big.id && c.id !== small.id);
  const g = (w, o = {}) => ({ season: S, week: w, opponent: 'Avversario', homeScore: 1, awayScore: 0, goals: 0, assists: 0, rating: 6.6, won: true, ...o });
  const base = (club, o = {}) => ({ name: 'Dino Prova', nation: 'Italia', proStatus: 'pro', proSeason: 1, season: S, week: 10, age: 23, ovr: 72, position: 'Attaccante', club,
    clubArrivo409: { id: club.id, s: S, w: 8 }, history: [1, 2, 3].map(s => ({ season: s, club: ex.n, clubId: ex.id, league: ex.lg, goals: 5 })), matchHistory: [], teammates: [
      { name: 'Aldo Capo', archetype: 'capitano', bond: 40 }, { name: 'Rino Rivale', archetype: 'conflittuale', bond: 40 }, { name: 'Tito Amico', archetype: 'amico', bond: 40 }],
    seasonObjectives: [{ type: 'standing', target: 4, label: 'Finisci nei primi 4' }], coach: { name: 'Mister Bruni' }, impMem: {}, ...o });
  const mem = (o, a = (S - 1) * 38 + 9) => ({ impMem: Object.fromEntries(Object.entries(o).map(([k, c]) => ['wi_arr_' + k, { c, s: S, w: 9, a }])) });
  const F = { ds: { week: 9 }, spogliatoio: { week: 9 }, mister: { week: 10 }, stadio: { week: 10 }, citta: { week: 11 }, tifosi: { week: 12, matchHistory: [g(9), g(10, { goals: 1 })] }, rivale: { week: 16, matchHistory: [g(9), g(10), g(12)], ...mem({ spogliatoio: 0 }) } };
  const Z = { tifosi: { week: 12 }, rivale: { week: 16, matchHistory: [g(9), g(10), g(12)] } };/* senza il fatto: nessuna partita / nessuna risposta allo spogliatoio */
  const txt = (x, p) => x.cond(p) ? vesti2393(x, p).im.txt : '';
  const out = {}; for (const x of P.CAP) { const k = x.id.slice(7), p = base(sal, F[k] || {}); out[k] = { v: x.cond(p), t: txt(x, p), senza: Z[k] ? x.cond(base(sal, Z[k])) : false, n: x.choices.length, chiave: x.chiave }; }
  const K = k => P.CAP.find(x => x.id === 'wi_arr_' + k) || { cond: () => false, choices: [] }, T = (k, p) => txt(K(k), p);
  /* fuori dall'arrivo */
  const no = [{ proStatus: 'u18' }, { history: [] }, { week: 30 }, { contractExpired: true }, { season: S + 1, week: 20 }, { clubArrivo409: null }].map(o => !!P.dati(base(sal, o)));
  const b4059 = (() => { const lb = CLUBS.find(c => c.lg === 'Lega B'); return !!P.dati(base(lb, { proSeason: S, history: [{ season: S - 1, club: 'Primavera', clubId: 'x-u18', league: 'Primavera' }], loan: false })); })();
  /* scale */
  const ds = c => T('ds', base(c, { week: 9 })), st = c => T('stadio', base(c, { week: 10 })), ci = (c, o = {}) => T('citta', base(c, { week: 11, ...o })), tf = (c, o = {}) => T('tifosi', base(c, { week: 12, matchHistory: [g(9), g(10)], ...o }));
  const sc = { dsBig: ds(big), dsSmall: ds(small), stBig: st(big), stSmall: st(small), ciSal: ci(sal), ciSmall: ci(small), ciCoppia: ci(sal, { life: { stage: 'coppia', name: 'Sara' } }), ciFiglio: ci(sal, { life: { stage: 'genitore', name: 'Sara' } }),
    ciEstero: estero ? ci(estero, { nation: 'Italia' }) : '', prestito: T('ds', base(sal, { week: 9, loan: { from: ex.id } })), ritornoDs: T('ds', base(ex, { week: 9 })), ritornoSt: T('stadio', base(ex, { week: 10 })), ritornoCi: T('citta', base(ex, { week: 11 })),
    tfSal: tf(sal), tfSmall: tf(small), profSal: clubProfile(sal).passion, profSmall: clubProfile(small).passion, bigN: big.n, smallN: small.n, esteroN: estero && estero.n };
  /* le scelte tornano */
  const co = { misterPal: T('mister', base(sal, { week: 10, ...mem({ ds: 0 }) })), misterNo: T('mister', base(sal, { week: 10, ...mem({ ds: 1 }) })),
    tfCentro: T('tifosi', base(sal, { week: 12, matchHistory: [g(9), g(10)], ...mem({ citta: 0 }) })), tfFuori: T('tifosi', base(sal, { week: 12, matchHistory: [g(9), g(10)], ...mem({ citta: 1 }) })),
    riv0: T('rivale', base(sal, { week: 16, matchHistory: [g(9), g(10), g(12)], ...mem({ spogliatoio: 0 }) })), riv1: T('rivale', base(sal, { week: 16, matchHistory: [g(9), g(10), g(12)], ...mem({ spogliatoio: 1 }) })),
    vecchio: K('ds').cond(base(sal, { week: 9, ...mem({ ds: 0 }, (S - 3) * 38 + 5) })), nuovo: K('ds').cond(base(sal, { week: 9, ...mem({ ds: 0 }) })),
    veloce: (() => { const p = base(sal, { week: 10, ...mem({ ds: 0, spogliatoio: 0 }) }); const c = P.cap(p, true); return c ? c.id : null; })() };
  const mass = l => { const M = {}; for (const i of l) for (const c of i.choices) for (const [q, w] of Object.entries(c.ef || {})) M[q] = Math.max(M[q] || 0, Math.abs(w)); return M; };
  return { out, no, b4059, sc, co, ma: mass(P.CAP), mb: mass(window.__CPM_P4059.CAP), sal: sal.id, fotoP: base(sal, { week: 9, life: { stage: 'coppia', name: 'Sara' } }) };
}, [S, ROSSO]);
await page.close();
const E = Object.entries(A.out), non = f => E.filter(([, v]) => !f(v)).map(e => e[0]).join(' '), pul = t => t.length > 60 && t.length < 420 && !/undefined|NaN|null|\bfalse\b|\{|\$|\s{2,}/.test(t);
if (process.env.CPM_TESTI) { for (const [k, v] of E) console.log(`    ${k}: ${v.t}`); for (const [k, v] of Object.entries({ ...A.sc, ...A.co })) console.log(`    ${k}: ${v}`); }
ok('A', E.length === 7 && !non(v => v.v), `${E.length} capitoli col loro fatto; mancano: ${non(v => v.v)}`);
if (!ROSSO) {
  ok('A', !non(v => !v.senza) && !non(v => pul(v.t)) && E.filter(([, v]) => v.chiave).map(e => e[0]).join() === 'ds,spogliatoio', `senza il fatto tacciono, testi puliti (${non(v => pul(v.t)) || 'tutti'}), chiave ds+spogliatoio`);
  ok('A', A.no.every(x => !x) && !A.b4059, `fuori dall'arrivo niente ${A.no.join(' ')} · primo anno in seconda serie ${A.b4059}`);
  const s = A.sc;
  ok('B', s.dsBig.includes('dieci campi') && s.dsSmall.includes('seminterrato') && /museo del club/.test(s.stBig) && !/museo del club/.test(s.stSmall) && /custode|magazziniere/.test(s.stSmall), 'club grande e piccolo: centro sportivo, stadio, museo');
  ok('B', /castello di Arechi/.test(s.ciSal) && /lungomare/.test(s.ciSal) && /la città/.test(s.ciSmall) && !/lungomare/.test(s.ciSmall) && /i tuoi arrivano/.test(s.ciSal) && /con Sara\./.test(s.ciCoppia) && /con Sara e il piccolo/.test(s.ciFiglio) && (!s.esteroN || /cartelli/.test(s.ciEstero)), 'città vera o no, da solo/in coppia/con un figlio, estero');
  const caldo = (t) => /duecento/.test(t) ? 2 : /ventina/.test(t) ? 1 : /signora/.test(t) ? 0 : -1, lv = p => p >= 85 ? 2 : p >= 68 ? 1 : 0;
  ok('B', caldo(s.tfSal) === lv(s.profSal) && caldo(s.tfSmall) === lv(s.profSmall), `tifosi secondo il calore: Salerno ${s.profSal}→${caldo(s.tfSal)}, ${s.smallN} ${s.profSmall}→${caldo(s.tfSmall)}`);
  ok('B', /prestito/.test(s.prestito) && /La strada la conosci/.test(s.ritornoDs) && !s.ritornoSt && !s.ritornoCi, 'prestito, ritorno in un ex club (niente stadio e città da scoprire)');
  const c = A.co;
  ok('C', /palestra/.test(c.misterPal) && !/palestra/.test(c.misterNo) && /primi quattro/.test(c.misterPal) && /Al bar sotto casa/.test(c.tfCentro) && /Al cancello del centro sportivo/.test(c.tfFuori) && /presentato a tutti/.test(c.riv0) && /conosciuti in campo/.test(c.riv1), 'le scelte tornano');
  ok('C', c.vecchio && !c.nuovo && (c.veloce === null || /wi_arr_(ds|spogliatoio)/.test(c.veloce)), `memoria per arrivo (vecchio ${c.vecchio}, questo ${c.nuovo}), veloce ${c.veloce}`);
  ok('C', Object.keys(A.ma).every(k => A.ma[k] <= (A.mb[k] || 0)), 'effetti ' + JSON.stringify(A.ma));
  /* E: inglese */
  page = await b.newPage(); await page.goto('about:blank'); await page.addScriptTag({ path: '../../assets/lingua/en.js' });
  const TT = [...E.map(([, v]) => v.t), ...Object.values(A.sc).filter(x => typeof x === 'string' && x.length > 40), ...Object.values(A.co).filter(x => typeof x === 'string' && x.length > 40), ...E.map(([k]) => k)].filter(Boolean);
  const TIT = await (async () => { const p2 = await b.newPage(); await installCdnRoutes(p2); await p2.goto(URL0, { waitUntil: 'load', timeout: 120000 }); await p2.waitForFunction(() => !!window.__CPM_P4103, null, { timeout: 90000 }); const r = await p2.evaluate(() => window.__CPM_P4103.CAP.flatMap(c => [c.txt, ...c.choices.map(x => x.txt)])); await p2.close(); return r; })();
  const EN = await page.evaluate(t => t.map(x => ({ x, e: window.__LINGUA.tr(x), r: window.__LINGUA.resti(window.__LINGUA.tr(x)) })), [...TT.filter(x => x.length > 20), ...TIT]);
  if (process.env.CPM_TESTI) for (const e of EN) console.log('      EN ' + e.r + ' ' + e.e); const m = EN.filter(e => e.r || e.e === e.x); await page.close();
  ok('E', !m.length, `${EN.length} testi in inglese, restano in italiano ${m.length} ${m.slice(0, 3).map(e => e.e.slice(0, 90)).join(' ¦ ')}`);
}
/* D e F: il gioco vero */
async function apri(w, zoom, pl) {
  const page = await b.newPage({ viewport: { width: w, height: 758 }, deviceScaleFactor: 2 }); await installCdnRoutes(page); page.on('pageerror', e => err.push(e.message.slice(0, 140)));
  await page.addInitScript(([d, r, z]) => { window.__CPM_GLB = false; window.__CPM_NO_G912 = 1; window.__CPM_G2794 = 1; localStorage.setItem('cpm-filo', '1'); if (z) localStorage.setItem('cpm-testo-grande', '30'); if (r) window.__CPM_NO_G4103 = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(d)); }, [{ phase: 'career', player: pl }, ROSSO, zoom]);
  await page.goto(URL0 + '&filo=1', { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  await page.evaluate(() => { window.__CPM_CAREER.resolveOpening(); window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); }); await sleep(600); return page;
}
const PL = { ...A.fotoP, avatarId: 0, weekLived: false, tutorialDone: true, popularity: 30, squadRole: 'titolare', stats: Object.fromEntries(['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].map(k => [k, 72])),
  form: 65, morale: 62, fatigue: 10, coachTrust: 62, log: [], goals: 0, matches: 0, trophies: [], contract: { duration: 3, wage: 20000, expiresAtSeason: S + 2 }, week: 8,
  ...Object.fromEntries(['estateSeason955', 'presidentModalSeason', 'jerseyNumSeason', 'drawSeen', 'mercatoSeen', 'presentSeason'].map(k => [k, S])) };
{ page = await apri(384, 0, PL); const visti = [];
  for (let i = 0; i < 80; i++) { const p0 = await page.evaluate(() => window.__CPM_CAREER.snapshot()); if (p0.week > 23 || p0.season > S) break;
    const r = await page.evaluate(() => { try { return String(window.__CPM_CAREER.step()); } catch (e) { return 'errore ' + e.message; } }); await sleep(r === 'lived' ? 180 : 80);
    if (r.startsWith('blocked')) { await page.evaluate(() => window.__CPM_CAREER.clearTournaments()); await sleep(150); continue; }
    if (r === 'lived') { const f = await page.evaluate(() => { const x = window.__CPM_CAREER.finestra2393() || {}; return { id: x.id, txt: x.txt }; }); if (/^wi_arr_/.test(f.id || '')) visti.push({ id: f.id.slice(7), w: p0.week, txt: f.txt }); }
    await page.evaluate(() => { window.__CPM_CAREER.scegli(0); window.__CPM_CAREER.dismiss(); }); await sleep(50); }
  const ids = visti.map(v => v.id); if (process.env.CPM_TESTI) console.log('    visti', visti.map(v => v.w + ' ' + v.id).join(' · '));
  ok('D', ids.includes('ds') && ids.includes('spogliatoio') && ids.length >= 4 && new Set(ids).size === ids.length, `settimane 8-23 col club nuovo: ${visti.map(v => v.w + ' ' + v.id).join(' · ') || 'niente'}`); await page.close(); }
if (!ROSSO) for (const [w, z, id] of [[360, 1, 'ds'], [412, 0, 'citta'], [360, 0, 'stadio']]) { page = await apri(w, z, { ...PL, week: 11 });
  await page.evaluate(x => window.__CPM_CAREER.apriImpulso(x), 'wi_arr_' + id); await sleep(1200);
  const r = await page.evaluate(id => { const im = window.__CPM_P4103.CAP.find(x => x.id === 'wi_arr_' + id), bb = im.choices.map(c => [...document.querySelectorAll('button')].filter(e => e.innerText.includes(c.txt.replace(/^\S+\s/, ''))).pop()); return { n: bb.filter(Boolean).length, tot: bb.length, h: bb.map(e => e ? Math.round(e.getBoundingClientRect().height) : 0), giu: Math.round(Math.max(...bb.map(e => e ? e.getBoundingClientRect().bottom : 9999))), dx: Math.round(Math.max(...bb.map(e => e ? e.getBoundingClientRect().right : 9999))), H: innerHeight, W: innerWidth }; }, id);
  ok('F', r.n === r.tot && r.giu <= r.H && r.dx <= r.W && r.h.every(x => x >= 44), `${w}${z ? ' testo grande' : ''} finestra ${id} ${JSON.stringify(r)}`); await page.screenshot({ path: `${OUT}${id}-${w}${z ? '-grande' : ''}.png` }); await page.close(); }
ok('F', !err.length, 'errori di pagina ' + err.length + ' ' + (err[0] || '')); await b.close(); srv.close();
const giu = Object.keys(esiti).filter(k => esiti[k].some(x => !x)), bene = ROSSO ? ['A', 'D'].every(k => giu.includes(k)) : !giu.length;
console.log(`${bene ? 'PASS' : 'FAIL'} arrivo-4103 · ${ROSSO ? 'braccio rosso: cadono ' + giu.join(' ') : giu.length ? 'cadono ' + giu.join(' ') : 'tutto verde'}`); process.exit(bene ? 0 : 1);
