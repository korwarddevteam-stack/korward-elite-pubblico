#!/usr/bin/env node
/* GUARDIANO [giro 2457 · PO-2684] NELLE SOSTE E A CAMPIONATO FINITO LA SCELTA E' DI QUELLA SETTIMANA, SU FATTI VERI.
   A. i momenti escono solo nella loro settimana, senza gare, da professionista, e solo se il loro fatto c'e'
   B. i numeri del testo sono quelli della carriera (gol, posto, partite in casa che restano, voto, andata)
   C. gli effetti stanno nella misura degli altri impulsi (nessun cambio di equilibrio)
   D. stagioni vere cogli handler del gioco: nelle soste esce il momento, testo pulito, mai due uguali nella stagione
   E. un avviso corto non si ferma a meta' parola
   F. la finestra di sempre a 360 (testo 130 %), 384 e 412: testo e scelte intere, niente fuori dallo schermo; nessun errore di pagina
   Uso: CPM_CHROME=... node momenti-2457.mjs [--rosso] (rosso = __CPM_NO_G2457) */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const ROSSO = process.argv.includes('--rosso'), OUT = new URL('./out/momenti-2457/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(), b = await launchBrowser(), err = [], S = 4;
const base = { name: 'Dino Prova', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: S, week: 1, weekLived: false, age: 24, ovr: 74, tutorialDone: true, position: 'ATT', club: { id: 'milan', n: 'AC Milano', a: 'MIL', p: 88, c: '#7f1d1d', c2: '#ffffff', nat: '🇮🇹', lg: 'Lega A' },
  stats: Object.fromEntries(['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].map(k => [k, 74])), form: 65, morale: 62, fatigue: 10, coachTrust: 62, popularity: 25, matchHistory: [], log: [],
  contract: { duration: 5, wage: 9000, expiresAtSeason: S + 5 }, estateSeason955: S, campDone: true, presidentModalSeason: S, jerseyNumSeason: S, drawSeen: S, mercatoSeen: S, presentSeason: S };
async function apri(w, zoom, pl) {
  const page = await b.newPage({ viewport: { width: w, height: 758 }, deviceScaleFactor: 2, ...(zoom ? { isMobile: true, hasTouch: true } : {}) }); await installCdnRoutes(page); page.on('pageerror', e => err.push(e.message.slice(0, 140)));
  if (zoom) await page.addInitScript(z => { const f = () => { const e = document.createElement('style'); e.id = 'testo130'; e.textContent = `html{-webkit-text-size-adjust:${z}% !important;text-size-adjust:${z}% !important}`; document.head.appendChild(e); }; document.head ? f() : addEventListener('DOMContentLoaded', f); }, Math.round(zoom * 100)); /* i testi del gioco sono in px: setFontSizes non li ingrandiva */
  await page.addInitScript(([d, r]) => { window.__CPM_GLB = false; window.__CPM_NO_G912 = 1; if (r) window.__CPM_NO_G2457 = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(d)); }, [{ phase: 'career', player: pl || base }, ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  await page.evaluate(() => { window.__CPM_CAREER.resolveOpening(); window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); }); await sleep(500); return page;
}
const esiti = {}; const ok = (k, v, m) => { (esiti[k] = esiti[k] || []).push(!!v); console.log(`  ${v ? '✓' : '✗'} ${k} ${m}`); };
let page = await apri(384);
const SOSTE = [9, 19, 28, 35, 39];
const A = await page.evaluate(([B, SOSTE]) => { const N = ['aa', 'bb', 'cc', 'dd'], nm = i => 'FC ' + ['Granata', 'Sardo', 'Salento', 'Friulano'][i % 4];
  const p = (w, o = {}) => { const cal = []; for (let k = 1, i = 0; k <= 38; k++) { if (SOSTE.includes(k)) continue; const g = k < w; cal.push({ matchday: ++i, week: k, opponentId: N[i % 4], opponentName: nm(i), isHome: i % 2 === 0, played: g, result: g ? { homeScore: 2, awayScore: 1, won: true, drew: false } : null }); }
    const gio = cal.filter(m => m.played); return { ...B, week: w, calendar: cal, goals: 7, assists: 2, matches: gio.length, standings: ['aa', 'milan', 'bb', 'cc'].map((id, i) => ({ id, n: id, pts: 30 - i * 4, played: gio.length, wins: 5, draws: 1, losses: 2, gd: 0, gf: 0, ga: 0 })), history: [{ season: B.season - 1, goals: 11 }],
      matchHistory: gio.map((m, i) => ({ season: B.season, week: m.week, opponent: m.opponentName, goals: i % 3 ? 0 : 1, rating: i === 1 ? 5.4 : i === 2 ? 8.1 : 6.8 })), ...o }; };
  const esce = q => WEEKLY_IMPULSES.filter(im => im.cal2457 && im.cond(q)).map(im => ({ id: im.id.slice(9), t: vesti2393(im, q).im.txt }));
  const r = { per: {}, casa: 0 }; for (const w of SOSTE) r.per[w] = esce(p(w)); r.casa = p(35).calendar.filter(m => m.isHome && !m.played).length;
  r.no = [p(10), p(9, { proStatus: 'u18' }), p(9, { contractExpired: true }), p(9, { injured: true, injuryWeeks: 2 }), p(9, { standings: [] })].map(q => esce(q).length + (momento2457(q) ? 1 : 0));
  { const q = p(9); q.calendar.push({ week: 9, type: 'national', opponentName: 'Francia', played: false }); const e = esce(q); r.no.push(e.filter(x => !/^n_/.test(x.id)).length); r.naz = [e, esce({ ...q, age: 29, nationalCaps: 5, nationalGoals: 2 }), esce({ ...q, nationalCaps: 5, impMem: { wi_cal57_n_inno: { s: B.season - 1, c: 0 } } })]; }
  r.senza = esce(p(9, { goals: 0, matchHistory: [] })).map(x => x.id); r.senza35 = esce(p(35, { matchHistory: [] })).map(x => x.id); r.sceglie = SOSTE.map(w => (momento2457(p(w)) || {}).id || null);
  const somma = l => { const T = {}; let n = 0; for (const im of l) for (const c of im.choices) { n++; for (const k of ['morale', 'coachTrust', 'fatigue', 'form', 'chem', 'popularity']) T[k] = (T[k] || 0) + ((c.ef || {})[k] || 0); } for (const k in T) T[k] = +(T[k] / n).toFixed(2); return T; };
  const mass = l => { const M = {}; for (const im of l) for (const c of im.choices) for (const [k, v] of Object.entries(c.ef || {})) M[k] = Math.max(M[k] || 0, Math.abs(v)); return M; };
  const nuovi = WEEKLY_IMPULSES.filter(im => im.cal2457), altri = WEEKLY_IMPULSES.filter(im => !im.cal2457); r.eq = { nuovi: somma(nuovi), altri: somma(altri), mn: mass(nuovi), ma: mass(altri), n: nuovi.length };
  r.corti = [corto2457('💪 Grazie, mister. Non mi fermo qui.', 30), corto2457('Resto dopo gli allenamenti finché serve davvero', 30), corto2457('Va bene, mister', 30)]; return r; }, [base, SOSTE]);
const T1 = SOSTE.map(w => `${w}: ${A.per[w].map(x => x.id).join(' ')}`).join(' · '); console.log('  ' + T1);
ok('A', SOSTE.every(w => A.per[w].length === 3), 'tre momenti per ogni sosta'); ok('A', A.sceglie.every(Boolean), 'il gioco ne sceglie uno: ' + A.sceglie.join(' '));
if (!ROSSO) { ok('A', A.no.every(n => !n), 'mai in settimana di gara, Primavera, svincolato, infortunato, senza classifica, con la Nazionale: ' + A.no.join(' '));
  ok('A', !A.senza.includes('campetto') && !A.senza.includes('video') && !A.senza35.includes('lettera'), 'senza il fatto il momento non esce: ' + A.senza.join(' ') + ' | ' + A.senza35.join(' ')); }
{ const i = k => A.naz[k].map(x => x.id).join(' '); ok('A', i(0) === 'n_prima n_saluto n_inno' && i(1) === 'n_saluto n_contagol n_inno n_cancello' && i(2) === 'n_saluto n_digiuno n_cancello', 'settimana di Nazionale: ' + [0, 1, 2].map(i).join(' | '));
  ok('B', A.naz[1].some(x => /5 presenze e 2 gol/.test(x.t)) && /contro la Francia/.test((A.naz[0][0] || {}).t || ''), 'Nazionale: ' + ((A.naz[0][0] || {}).t)); }
const te = (w, id) => (A.per[w].find(x => x.id === id) || {}).t || '';
ok('B', /sei a 7 gol/.test(te(9, 'campetto')) && /al 2° posto con 26 punti/.test(te(9, 'pochi')) && /voto 5,4/.test(te(9, 'video')) && /voto 8,1/.test(te(9, 'video')), 'sosta 9: ' + te(9, 'video'));
ok('B', /17 partite, 7 gol, 2 assist/.test(te(19, 'frigo')) && /finì 2–1/.test(te(28, 'andata')) && /chiuso a 11 gol, adesso sei a 7/.test(te(28, 'annoprima')), 'soste 19 e 28: ' + te(19, 'frigo'));
ok('B', new RegExp(`ancora ${A.casa === 1 ? 'una volta' : A.casa + ' volte'}`).test(te(35, 'stadio')) && /finito con 2–1/.test(te(39, 'grigliata')), 'sosta 35 e fine: ' + te(35, 'stadio'));
if (!ROSSO) { ok('C', Object.keys(A.eq.mn).every(k => A.eq.mn[k] <= (A.eq.ma[k] || 0)), 'nessun effetto oltre quelli che gia\' esistono: ' + JSON.stringify(A.eq.mn)); ok('C', true, `media per scelta, nuovi ${JSON.stringify(A.eq.nuovi)} · altri ${JSON.stringify(A.eq.altri)}`); }
ok('E', A.corti[0] === '💪 Grazie, mister.' && A.corti[1] === 'Resto dopo gli allenamenti…' && A.corti[2] === 'Va bene, mister', 'avvisi corti: ' + JSON.stringify(A.corti));
/* D: stagioni vere */
const visti = [], NS = 2, stati = [];
for (let i = 0; i < NS * 130; i++) { const p0 = await page.evaluate(() => window.__CPM_CAREER.snapshot()); if (p0.season >= S + NS) break;
  /* nelle settimane giudicate il caso e' fermo a 0,5: niente intervista (15 %), vita privata (15 %) o spogliatoio (12 %), che restano com'erano */
  const r = await page.evaluate((f) => { const R = Math.random; try { if (f) Math.random = () => 0.5; return String(window.__CPM_CAREER.step()); } catch (e) { return 'errore ' + e.message; } finally { Math.random = R; } }, SOSTE.includes(p0.week) && !p0.weekLived);
  if (r === 'seasonEnd') { await page.evaluate(() => window.__CPM_CAREER.startNewSeason()); await sleep(500); await page.evaluate(() => { window.__CPM_CAREER.resolveOpening(); window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); }); await sleep(300); continue; }
  if (r.startsWith('blocked')) { await page.evaluate(() => window.__CPM_CAREER.clearTournaments()); await sleep(150); continue; }
  await sleep(r === 'lived' ? 200 : 80);
  if (r === 'lived' && SOSTE.includes(p0.week)) { const p1 = await page.evaluate(() => window.__CPM_CAREER.snapshot()); const id = Object.keys(p1.impulseSeen || {}).find(k => (p1.impulseSeen[k] || 0) > ((p0.impulseSeen || {})[k] || 0)) || (p1.lastMonthlyReview !== p0.lastMonthlyReview ? 'verifica del mister' : '-');
    const im = await page.evaluate(([k, q]) => { const x = WEEKLY_IMPULSES.find(z => z.id === k); return x ? vesti2393(x, q).im.txt : ''; }, [id, p0]); if (/^wi_cal57_/.test(id)) stati.push([id, p0]); visti.push({ s: p0.season, w: p0.week, id, im, gara: (p0.calendar || []).some(m => m.week === p0.week && m.type !== 'national'), inj: !!p0.injured }); }
  await page.evaluate(() => { window.__CPM_CAREER.scegli(0); window.__CPM_CAREER.dismiss(); }); await sleep(50); }
const lib = visti.filter(x => !x.gara && !x.inj), cal = lib.filter(x => /^wi_cal57_/.test(x.id));
for (const x of visti) console.log(`    s${x.s} w${x.w} ${x.id} ${x.im}`);
ok('D', lib.length >= 7 && cal.length >= Math.ceil(lib.length * 0.5) /* i seguiti e la verifica del mister passano davanti */, `soste ${lib.length} · col momento loro ${cal.length} (il resto: seguiti di una scelta, verifica del mister)`);
if (!ROSSO) ok('D', cal.every(x => x.im && !/undefined|NaN|null|\s{2,}|\{/.test(x.im)) && new Set(cal.map(x => x.s + x.id)).size === cal.length, 'testi puliti, mai due uguali nella stagione');
await page.close();
/* F: la finestra di sempre */
if (!ROSSO) for (const [w, z] of [[360, 1.3], [384, 0], [412, 0]]) { page = await apri(w, z); const id = 'wi_cal57_lettera';
  await page.evaluate((k) => { window.__CPM_CAREER.apriImpulso(k); }, id); await sleep(900);
  const r = await page.evaluate((k) => { const im = WEEKLY_IMPULSES.find(x => x.id === k), bb = im.choices.map(c => [...document.querySelectorAll('button')].filter(e => e.innerText.includes(c.txt.replace(/^\S+\s/, ''))).pop()); return { n: bb.filter(Boolean).length, tot: im.choices.length, h: bb.map(e => e ? Math.round(e.getBoundingClientRect().height) : 0), giu: Math.max(...bb.map(e => e ? e.getBoundingClientRect().bottom : 9999)), dx: Math.max(...bb.map(e => e ? e.getBoundingClientRect().right : 9999)), H: innerHeight, W: innerWidth }; }, id);
  ok('F', r.n === r.tot && r.giu <= r.H && r.dx <= r.W && r.h.every(x => x >= 44), `${w}${z ? ' testo 130 %' : ''}: ${JSON.stringify(r)}`); await page.screenshot({ path: `${OUT}finestra-${w}.png` }); await page.close(); }
/* le due foto col testo vero, dal salvataggio della stagione giocata: una sosta del club e una settimana di Nazionale */
if (!ROSSO) for (const [n, f] of [['sosta', x => !/_n_/.test(x[0])], ['nazionale', x => /_n_/.test(x[0])]]) { const q = stati.find(f); if (!q) continue; page = await apri(384, 0, { ...q[1], weekLived: false, bondEv: null }); await sleep(4000); for (let i = 0; i < 8; i++) { await page.evaluate(() => { const m = [...document.querySelectorAll('button')].filter(e => /Rimarrà nella storia/.test(e.innerText)).pop(); if (m) m.click(); }); await sleep(500); await page.evaluate((k) => window.__CPM_CAREER.apriImpulso(k), q[0]); await sleep(900); if (await page.evaluate(() => /Impulso della settimana/i.test(document.body.innerText) && !/Un momento che ricorderai/i.test(document.body.innerText))) break; await page.evaluate(() => { window.__CPM_CAREER.scegli(0); window.__CPM_CAREER.dismiss(); }); await sleep(700); } await page.screenshot({ path: `${OUT}vera-${n}.png` }); await page.close(); }
ok('F', !err.length, 'errori di pagina ' + err.length + ' ' + (err[0] || ''));
await b.close(); srv.close();
const giu = Object.keys(esiti).filter(k => esiti[k].some(x => !x)), bene = ROSSO ? ['A', 'B', 'D', 'E'].every(k => giu.includes(k)) : !giu.length;
console.log(`${bene ? 'PASS' : 'FAIL'} momenti-2457 · ${ROSSO ? 'braccio rosso: cadono ' + giu.join(' ') : giu.length ? 'cadono ' + giu.join(' ') : 'tutto verde'}`); process.exit(bene ? 0 : 1);
