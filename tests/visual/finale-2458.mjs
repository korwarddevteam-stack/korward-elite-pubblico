#!/usr/bin/env node
/* GUARDIANO [giro 2458 · PO-2685] NELLE ULTIME TRE GIORNATE LA SCELTA PARLA DI QUELLO CHE C'E' IN BALLO DAVVERO.
   A. titolo, salvezza, Europa, promozione, gia' campioni, gia' retrocessi, classifica ferma: esce solo il momento di quella situazione
   B. i numeri del testo (posto, punti, distacco, giornate) sono quelli della classifica e del calendario
   C. effetti dentro quelli che gia' esistono; mai fuori dalle settimane 36-38, in Primavera, svincolato, infortunato, senza gara
   D. finali di stagione veri cogli handler del gioco: testo pulito, mai due uguali nella stagione
   F. la finestra di sempre a 360 (testo 130 %), 384 e 412: testo e scelte intere; nessun errore di pagina
   Uso: CPM_CHROME=... node finale-2458.mjs [--rosso] (rosso = __CPM_NO_G2458) */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const ROSSO = process.argv.includes('--rosso'), OUT = new URL('./out/finale-2458/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(), b = await launchBrowser(), err = [], S = 4;
const base = { name: 'Dino Prova', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: S, week: 30, weekLived: false, age: 24, ovr: 74, tutorialDone: true, position: 'ATT', club: { id: 'milan', n: 'AC Milano', a: 'MIL', p: 88, c: '#7f1d1d', c2: '#ffffff', nat: '🇮🇹', lg: 'Lega A' },
  stats: Object.fromEntries(['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].map(k => [k, 74])), form: 65, morale: 62, fatigue: 10, coachTrust: 62, popularity: 25, matchHistory: [], log: [],
  contract: { duration: 5, wage: 9000, expiresAtSeason: S + 5 }, estateSeason955: S, campDone: true, presidentModalSeason: S, jerseyNumSeason: S, drawSeen: S, mercatoSeen: S, presentSeason: S };
async function apri(w, zoom, pl) {
  const page = await b.newPage({ viewport: { width: w, height: 758 }, deviceScaleFactor: 2, ...(zoom ? { isMobile: true, hasTouch: true } : {}) }); await installCdnRoutes(page); page.on('pageerror', e => err.push(e.message.slice(0, 140)));
  if (zoom) await page.addInitScript(z => { const f = () => { const e = document.createElement('style'); e.id = 'testo130'; e.textContent = `html{-webkit-text-size-adjust:${z}% !important;text-size-adjust:${z}% !important}`; document.head.appendChild(e); }; document.head ? f() : addEventListener('DOMContentLoaded', f); }, Math.round(zoom * 100)); /* i testi del gioco sono in px: setFontSizes non li ingrandiva */
  await page.addInitScript(([d, r]) => { window.__CPM_GLB = false; window.__CPM_NO_G912 = 1; if (r) window.__CPM_NO_G2458 = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(d)); }, [{ phase: 'career', player: pl || base }, ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  await page.evaluate(() => { window.__CPM_CAREER.resolveOpening(); window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); }); await sleep(500); return page;
}
const esiti = {}; const ok = (k, v, m) => { (esiti[k] = esiti[k] || []).push(!!v); console.log(`  ${v ? '✓' : '✗'} ${k} ${m}`); };
let page = await apri(384);
const A = await page.evaluate((B) => {
  const nomi = Array.from({ length: 20 }, (_, i) => 'FC Squadra' + (i + 1));
  /* mp = posto dell'eroe (0-19), pt = punti per posto, R = giornate che restano a partire dalla settimana 39-R */
  const p = (pt, mp, R, o = {}) => { const w = 39 - R, cal = []; for (let k = 1; k <= 38; k++) cal.push({ matchday: k, week: k, opponentId: 'x' + (k % 19), opponentName: k === w ? 'FC Granata' : 'FC Sardo', isHome: k % 2 === 0, played: k < w, result: k < w ? { homeScore: 1, awayScore: 0, won: true } : null });
    const st = pt.map((x, i) => ({ id: i === mp ? B.club.id : 'x' + i, n: i === mp ? B.club.n : nomi[i], pts: x, played: 38 - R, wins: 5, draws: 1, losses: 2, gd: 20 - i, gf: 30, ga: 20 }));
    return { ...B, week: w, calendar: cal, standings: st, goals: 9, assists: 3, matches: 30, history: [{ season: B.season - 1, goals: 6 }], ...o }; };
  const serrata = Array.from({ length: 20 }, (_, i) => 75 - i * 2.5 | 0), bassa = [...serrata.slice(0, 14), 36, 35, 34, 32, 31, 30], fuga = [90, ...serrata.slice(1)], morta = [90, 80, 78, 76, 74, 72, 70, 50, 50, 49, 49, 48, 48, 47, 47, 47, 46, 20, 18, 12];
  const B2 = { ...B.club, lg: (LEAGUE_PAIRS.find(x => x[0] === 'Lega A') || [])[1] };
  const casi = { titolo1: p([75, 73, ...serrata.slice(2)], 0, 3), titolo2: p([75, 73, ...serrata.slice(2)], 1, 3), salvSotto: p(bassa, 17, 3), salvSopra: p(bassa, 16, 2), campioni: p(fuga, 0, 2), giu: p(morta, 19, 2), fermo: p(morta, 10, 2), europa: p([90, 80, 78, 76, 60, 59, 58, 57, 50, 50, 49, 49, 48, 48, 47, 47, 46, 20, 18, 12], 6, 2), promozione: p([90, 80, 60, 59, 50, 50, 49, 49, 48, 48, 47, 47, 46, 45, 44, 43, 40, 20, 18, 12], 3, 2, { club: B2 }), ultima: p(morta, 10, 1), carta: p([75, 68, ...serrata.slice(2)], 1, 3) };
  const esce = q => WEEKLY_IMPULSES.filter(im => im.cal2457 === 'fin' && im.cond(q)).map(im => ({ id: im.id.slice(9), t: vesti2393(im, q).im.txt }));
  const r = { d: {}, casi: {}, scelto: {} }; for (const k in casi) { r.casi[k] = esce(casi[k]); r.scelto[k] = (momento2457(casi[k]) || {}).id || null; }
  const q = casi.titolo1; r.no = [{ ...q, week: 33 }, { ...q, proStatus: 'u18' }, { ...q, contractExpired: true }, { ...q, injured: true, injuryWeeks: 2 }, { ...q, standings: [] }, { ...q, calendar: q.calendar.filter(m => m.week !== q.week) }].map(x => esce(x).length);
  r.dopo = esce({ ...q, impMem: { wi_cal58_primi: { s: B.season - 1, c: 0 } } }).map(x => x.id);
  const mass = l => { const M = {}; for (const im of l) for (const c of im.choices) for (const [k, v] of Object.entries(c.ef || {})) M[k] = Math.max(M[k] || 0, Math.abs(v)); return M; };
  const med = l => { const T = {}; let n = 0; for (const im of l) for (const c of im.choices) { n++; for (const k of ['morale', 'coachTrust', 'fatigue', 'form', 'chem', 'popularity']) T[k] = (T[k] || 0) + ((c.ef || {})[k] || 0); } for (const k in T) T[k] = +(T[k] / n).toFixed(2); return T; };
  const nu = WEEKLY_IMPULSES.filter(im => im.cal2457 === 'fin'), al = WEEKLY_IMPULSES.filter(im => im.cal2457 !== 'fin'); r.eq = [mass(nu), mass(al), med(nu), med(al), nu.length]; r.foto = { titolo: casi.titolo1, salvezza: casi.salvSotto }; return r; }, base);
const ids = k => A.casi[k].map(x => x.id).join(' '), t = (k, id) => (A.casi[k].find(x => x.id === id) || {}).t || '';
for (const k in A.casi) console.log(`    ${k}: ${ids(k)} → ${A.scelto[k]} | ${(A.casi[k][0] || {}).t || ''}`);
const att = { titolo1: 'primi bandiere annoprima', titolo2: 'caccia bandiere annoprima', salvSotto: 'porta maglia cancello annoprima', salvSopra: 'porta maglia cancello annoprima', campioni: 'campioni annoprima', giu: 'giu annoprima', fermo: 'fermo annoprima', europa: 'europa conti annoprima', promozione: 'promossi conti annoprima', ultima: 'fermo annoprima ultima', carta: 'annoprima' };
for (const k in att) ok('A', ids(k) === att[k] && (k === 'carta' || !/annoprima|ultima/.test(A.scelto[k] || 'ultima')), `${k}: ${ids(k)}`);
ok('B', /2 punti sopra FC Squadra2, e restano 3 giornate/.test(t('titolo1', 'primi')) && /FC Squadra1 è davanti di 2 punti e restano 3 giornate.*FC Granata/.test(t('titolo2', 'caccia')), 'titolo: ' + t('titolo2', 'caccia'));
ok('B', /La salvezza è a 2 punti, e restano 3/.test(t('salvSotto', 'porta')) && /La zona retrocessione è 2 punti sotto di voi, e restano 2/.test(t('salvSopra', 'porta')) && /18° posto con 32 punti/.test(t('salvSotto', 'maglia')), 'salvezza: ' + t('salvSotto', 'maglia'));
ok('B', /chiuso a 6 gol, adesso sei a 9: hai già fatto meglio/.test(t('ultima', 'annoprima')) && /Ultima giornata: FC Granata, in casa\. Ci arrivi con 30 partite e 9 gol/.test(t('ultima', 'ultima')), 'ultima: ' + t('ultima', 'ultima'));
if (!ROSSO) { ok('C', A.no.every(n => !n), 'fuori dal suo momento niente: ' + A.no.join(' ')); ok('C', !A.dopo.includes('primi') && A.dopo.includes('bandiere'), 'non torna la stagione dopo: ' + A.dopo.join(' '));
  ok('C', Object.keys(A.eq[0]).every(k => A.eq[0][k] <= (A.eq[1][k] || 0)), `${A.eq[4]} momenti, massimi ${JSON.stringify(A.eq[0])} · medie nuovi ${JSON.stringify(A.eq[2])} altri ${JSON.stringify(A.eq[3])}`); }
await page.close();
/* D: tre finali veri, dalla settimana 30 */
const visti = [], stati = []; page = await apri(384, 0, { ...base, week: 1 }); const NS = 3;
for (let i = 0; i < NS * 130; i++) { const p0 = await page.evaluate(() => window.__CPM_CAREER.snapshot()); if (p0.season >= S + NS) break;
  const giud = p0.week >= 36 && p0.week <= 38 && !p0.weekLived;
  const r = await page.evaluate((f) => { const R = Math.random; try { if (f) Math.random = () => 0.5; return String(window.__CPM_CAREER.step()); } catch (e) { return 'errore ' + e.message; } finally { Math.random = R; } }, giud);
  if (r === 'seasonEnd') { await page.evaluate(() => window.__CPM_CAREER.startNewSeason()); await sleep(500); await page.evaluate(() => { window.__CPM_CAREER.resolveOpening(); window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); }); await sleep(300); continue; }
  if (r.startsWith('blocked')) { await page.evaluate(() => window.__CPM_CAREER.clearTournaments()); await sleep(150); continue; }
  await sleep(r === 'lived' ? 200 : 80);
  if (r === 'lived' && giud) { const p1 = await page.evaluate(() => window.__CPM_CAREER.snapshot()); const id = Object.keys(p1.impulseSeen || {}).find(k => (p1.impulseSeen[k] || 0) > ((p0.impulseSeen || {})[k] || 0)) || '-';
    const x = await page.evaluate(([k, q]) => { const z = WEEKLY_IMPULSES.find(y => y.id === k), d = typeof finale2458 === 'function' ? finale2458(q) : null; return [z ? vesti2393(z, q).im.txt : '', d && d.k]; }, [id, p0]); if (/^wi_cal58_/.test(id) && stati.length < 2 && p0.week === 36) stati.push([id, p0, x[0]]); visti.push({ s: p0.season, w: p0.week, id, im: x[0], k: x[1], inj: !!p0.injured }); }
  await page.evaluate(() => { window.__CPM_CAREER.scegli(0); window.__CPM_CAREER.dismiss(); }); await sleep(50); }
await page.close(); for (const x of visti) console.log(`    s${x.s} w${x.w} [${x.k}] ${x.id} ${x.im}`);
{ const cal = visti.filter(x => /^wi_cal58_/.test(x.id)), lib = visti.filter(x => !x.inj && x.k); ok('D', visti.length >= 6 && cal.length >= Math.max(1, Math.ceil(lib.length * 0.5)), `settimane finali ${visti.length} · col momento loro ${cal.length}`);
  if (!ROSSO) ok('D', cal.every(x => x.im && !/undefined|NaN|null|\s{2,}|\{/.test(x.im)) && new Set(cal.map(x => x.s + x.id)).size === cal.length, 'testi puliti, mai due uguali nella stagione'); }
if (!ROSSO) for (const [w, z, q, id] of [[360, 1.3, 'salvezza', 'maglia'], [384, 0, 'titolo', 'primi'], [384, 0, 'salvezza', 'porta'], [412, 0, 'titolo', 'bandiere']]) { page = await apri(w, z, A.foto[q]); const k = 'wi_cal58_' + id;
  let r = null; for (let i = 0; i < 8; i++) { await page.evaluate(() => { const m = [...document.querySelectorAll('button')].filter(e => /Rimarrà nella storia/.test(e.innerText)).pop(); if (m) m.click(); }); await sleep(400); await page.evaluate(x => window.__CPM_CAREER.apriImpulso(x), k); await sleep(900);
    r = await page.evaluate((k) => { const im = WEEKLY_IMPULSES.find(x => x.id === k), bb = im.choices.map(c => [...document.querySelectorAll('button')].filter(e => e.innerText.includes(c.txt.replace(/^\S+\s/, ''))).pop()); return { n: bb.filter(Boolean).length, tot: im.choices.length, h: bb.map(e => e ? Math.round(e.getBoundingClientRect().height) : 0), giu: Math.max(...bb.map(e => e ? e.getBoundingClientRect().bottom : 9999)), dx: Math.max(...bb.map(e => e ? e.getBoundingClientRect().right : 9999)), H: innerHeight, W: innerWidth }; }, k); if (r.n === r.tot) break; }
  ok('F', r.n === r.tot && r.giu <= r.H && r.dx <= r.W && r.h.every(x => x >= 44), `${w}${z ? ' testo 130 %' : ''} ${id}: ${JSON.stringify(r)}`); await page.screenshot({ path: `${OUT}${q}-${id}-${w}.png` }); await page.close(); }
/* dal salvataggio della stagione giocata: la finestra porta il testo coi numeri veri */

if (!ROSSO) for (const q of stati) { page = await apri(384, 0, { ...q[1], weekLived: false, bondEv: null, agentCheckin: null }); let v = false, dice = null; await sleep(4000);
  for (let i = 0; i < 12 && !v; i++) { await page.evaluate(() => { const m = [...document.querySelectorAll('button')].filter(e => /Rimarrà nella storia|^\W*UMILE/i.test(e.innerText) || /^(Chiudi|Annulla)\s*$/i.test(e.innerText)).pop(); if (m) m.click(); }); await sleep(500); dice = await page.evaluate((k) => window.__CPM_CAREER.apriImpulso(k), q[0]); await sleep(900); v = await page.evaluate(t => document.body.innerText.includes(t), q[2]); if (!v) { await page.evaluate(() => { window.__CPM_CAREER.scegli(0); window.__CPM_CAREER.dismiss(); }); await sleep(600); } }
  ok('F', v, 'testo vero in finestra (' + dice + '): ' + q[2]); await page.screenshot({ path: `${OUT}vero-${q[0].slice(9)}.png` }); await page.close(); }
ok('F', !err.length, 'errori di pagina ' + err.length + ' ' + (err[0] || ''));
await b.close(); srv.close();
const giu = Object.keys(esiti).filter(k => esiti[k].some(x => !x)), bene = ROSSO ? ['A', 'B', 'D'].every(k => giu.includes(k)) : !giu.length;
console.log(`${bene ? 'PASS' : 'FAIL'} finale-2458 · ${ROSSO ? 'braccio rosso: cadono ' + giu.join(' ') : giu.length ? 'cadono ' + giu.join(' ') : 'tutto verde'}`); process.exit(bene ? 0 : 1);
