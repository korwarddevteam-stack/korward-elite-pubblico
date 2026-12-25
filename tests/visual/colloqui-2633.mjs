#!/usr/bin/env node
/* GUARDIANO [giri 2633-2634 · PO-2860/2861] il colloquio col mister e lo spogliatoio parlano della carriera vera, dalla terza stagione da professionista.
   A. ogni argomento esce solo col suo fatto (salvataggio fatto apposta), coi numeri giusti; senza fatti, resta il mazzo di sempre
   B. lo stesso argomento non torna prima di due stagioni; ogni momento di spogliatoio una volta sola; niente in Primavera, nelle prime stagioni, col mister freddo
   C. tre risposte diverse per colloquio, due per lo spogliatoio; effetti dentro quelli del mazzo di sempre
   D. quattro stagioni vere cogli handler del gioco: gli argomenti non si ripetono e la risposta data resta in memoria
   F. la finestra di sempre a 360 col testo al 130 %: battuta e risposte intere, tasti da 44 px; nessun errore di pagina
   Uso: CPM_CHROME=... node colloqui-2633.mjs [--rosso] (rosso = __CPM_NO_G2633 e __CPM_NO_G2634) ; CPM_TESTI=1 stampa i testi */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const ROSSO = process.argv.includes('--rosso'), OUT = new URL('./out/colloqui-2633/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(), b = await launchBrowser(), err = [], S = 7;
const camp = (s) => ({ estateSeason955: s, campDone: true, presidentModalSeason: s, jerseyNumSeason: s, drawSeen: s, mercatoSeen: s, presentSeason: s });
const base = { name: 'Dino Prova', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 4, season: S, week: 24, weekLived: false, age: 25, ovr: 78, tutorialDone: true, position: 'ATT', club: { id: 'milan', n: 'AC Milano', a: 'MIL', p: 88, c: '#7f1d1d', c2: '#111', nat: '🇮🇹', lg: 'Lega A' }, coach: { name: 'Mister Prova' },
  stats: Object.fromEntries(['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].map(k => [k, 78])), form: 65, morale: 62, fatigue: 10, coachTrust: 62, matchHistory: [], log: [], goals: 0, matches: 0, trophies: [], squadRole: 'titolare',
  history: [4, 5, 6].map(s => ({ season: s, club: 'AC Milano', clubId: 'milan', goals: 9, matches: 30, league: 'Lega A' })), contract: { duration: 5, wage: 9000, expiresAtSeason: S + 5 }, ...camp(S) };
async function apri(w, zoom, pl) {
  const page = await b.newPage({ viewport: { width: w, height: 758 }, deviceScaleFactor: 2, ...(zoom ? { isMobile: true, hasTouch: true } : {}) }); await installCdnRoutes(page); page.on('pageerror', e => err.push(e.message.slice(0, 140)));
  if (zoom) await page.addInitScript(z => { document.addEventListener('DOMContentLoaded', () => { const e = document.createElement('style'); e.textContent = `html{-webkit-text-size-adjust:${z}% !important;text-size-adjust:${z}% !important}`; document.head.appendChild(e); }); }, Math.round(zoom * 100));
  await page.addInitScript(([d, r]) => { window.__CPM_GLB = false; window.__CPM_NO_G912 = 1; window.__CPM_SIM_NAT = 1; if (r) window.__CPM_NO_G2633 = window.__CPM_NO_G2634 = 1; let x = 23761; Math.random = () => { x = (x * 48271) % 2147483647; return x / 2147483647; };
    if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(d)); }, [{ phase: 'career', player: pl || base }, ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  await page.evaluate(() => { window.__CPM_CAREER.resolveOpening(); window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); }); await sleep(500); return page;
}
const esiti = {}; const ok = (k, v, m) => { (esiti[k] = esiti[k] || []).push(!!v); console.log(`  ${v ? '✓' : '✗'} ${k} ${m}`); };
let page = await apri(384);
const A = await page.evaluate((B) => { const S = B.season;
  const g = (s, n, f) => Array.from({ length: n }, (_, i) => ({ season: s, week: 24 - n + i, opponent: 'FC X' + i, goals: 0, assists: 0, rating: 6.4, won: i % 2 === 0, drew: false, ...(typeof f === 'function' ? f(i) : f) }));
  const cl = (mio) => ({ standings: Array.from({ length: 20 }, (_, i) => ({ id: i === mio ? 'milan' : 'x' + i, n: i === mio ? 'AC Milano' : 'FC Q' + i, pts: 60 - i * 2, played: 20, gf: 0, ga: 0 })) }), un = generateTeamRoster(B.club, S)[22];
  const C = { piugol: ['excellent', { matchHistory: [...g(S - 1, 10, i => ({ goals: i < 3 ? 1 : 0 })), ...g(S, 10, i => ({ goals: i % 2 ? 2 : 0 }))] }, /avevi 3 gol, oggi 10/], menogol: ['medium', { matchHistory: [...g(S - 1, 10, { goals: 1 }), ...g(S, 10, i => ({ goals: i === 8 ? 1 : 0 }))] }, /avevi 10 gol, oggi 1\./],
    striscia: ['excellent', { matchHistory: g(S, 5, i => ({ goals: i > 1 ? 1 : 0 })) }, /da 3 partite di fila/], digiuno: ['bad', { matchHistory: [...g(S - 1, 9, { goals: 1 }), ...g(S, 7, {})] }, /Sono 7 partite che non segni/],
    votisu: ['excellent', { matchHistory: g(S, 8, i => ({ rating: i < 4 ? 6 : 7.2 })) }, /quattro: 6,0 di media.*quattro: 7,2\./], votigiu: ['bad', { matchHistory: g(S, 8, i => ({ rating: i < 4 ? 7 : 5.8 })) }, /quattro: 7,0 di media.*quattro: 5,8\./],
    vetta: ['medium', cl(2), /al 3° posto, a 4 punti dalla prima/], fondo: ['bad', cl(17), /al 18° posto su 20/], assist: ['excellent', { matchHistory: g(S, 8, i => ({ assists: i < 5 ? 1 : 0, goals: i === 0 ? 1 : 0 })) }, /5 assist e un gol/],
    precedente: ['medium', { matchHistory: g(S - 1, 1, { opponent: 'FC Granata', rating: 7.1, goals: 1, won: true }), calendar: [{ matchday: 20, week: 24, opponentId: 'gra', opponentName: 'FC Granata', isHome: true, played: false }] }, /Granata.*7,1 in pagella e un gol, partita vinta/],
    trentenne: ['medium', { age: 33, matchHistory: g(S, 12, {}) }, /33 anni, e 12 partite/], trofeo: ['excellent', { trophies: [{ season: S - 1, club: 'AC Milano', league: 'Coppa', type: 'cup' }] }, /coppa dell'anno scorso/],
    primoanno: ['medium', { history: [4, 5, 6].map(s => ({ season: s, club: 'FC Vecchia', clubId: 'old', goals: 5, matches: 20, league: 'Lega A' })), worldMemory: [{ type: 'ex_club', clubId: 'old', club: 'FC Vecchia', season: S - 1, lg: 'Lega A' }], matchHistory: g(S, 9, {}) }, /già giocato 9 partite.*Vecchia/],
    bandiera: ['bad', {}, /tua 4ª stagione qui/], risposta: ['medium', { rev2633: { e: {}, u: [{ s: S - 2, w: 8, r: 'Dormo di più, mister. Sul serio.', m: 'Mister Prova' }] } }, /^Due anni fa, seduto lì, mi avevi risposto: «Dormo di più/], piccolo: ['medium', { age: 34 }, null] };
  const tutti = COLLOQUI_2633.map(x => x[0]), blocca = (k) => Object.fromEntries(tutti.filter(x => x !== k).map(x => [x, (S - 1) * 38 + 20])), out = {}, ch = {};
  for (const k of tutti) { const c = C[k]; if (!c) { out[k] = { f: 0 }; continue; } const [pf, o, re] = c, rv = o.rev2633 || {}, p = { ...B, ...o, rev2633: { ...rv, e: blocca(k) } }, r = pickCoachReview(p, pf, 24), z = pickCoachReview({ ...B, history: [], rev2633: { e: blocca(k) } }, pf, 24); ch[k] = r.choices;
    out[k] = { f: 1, id: r.arg2633, t: r.line, re: !re || re.test(r.line), z: k === 'piccolo' || !z.arg2633, n: new Set(r.choices.map(x => x.txt)).size }; }
  out.piccolo.salta = !(un && etaRosa437(B.club, S, 22) <= 21);
  const q = { ...B, ...C.fondo[1] }, r = (o, pf) => pickCoachReview({ ...q, ...o }, pf || 'bad', 24).arg2633 || null;
  const no = [r({ proStatus: 'u18' }), r({ season: 2, proSeason: 1, history: [] }), r({ proSeason: S - 1 }), r({ coachTrust: 40 })], rip = [r({ rev2633: { e: { ...blocca('fondo'), fondo: (S - 3) * 38 + 30 } } }), r({ rev2633: { e: { ...blocca('fondo'), fondo: (S - 3) * 38 + 20 } } })];
  const M = l => { const m = {}; for (const c of l) for (const [k, v] of Object.entries(c.ef || {})) m[k] = Math.max(m[k] || 0, Math.abs(v)); return m; }, media = l => +(l.reduce((t, c) => t + ['morale', 'coachTrust', 'form', 'popularity', 'chem'].reduce((a, k) => a + ((c.ef || {})[k] || 0), 0), 0) / l.length).toFixed(2);
  const mio = COLLOQUI_2633.flatMap(x => x[4]), vec = MONTHLY_COACH_REVIEWS.flatMap(x => x.choicePool);
  /* spogliatoio */
  const sm = { musica: {}, regole: {}, classifica: cl(1), quaderno: { totalGoals: 44 }, riposino: { age: 28 }, anticipo: { age: 31 }, bacheca: { trophies: [{ season: S - 3, club: 'AC Milano', league: 'Coppa', type: 'cup' }] }, casa: { proSeason: 2 }, cena: { goals: 6 }, posto: {}, mezzovoto: { matchHistory: g(S, 3, { rating: 8 }) }, borraccia: { matchHistory: g(S, 3, { rating: 5.2 }) }, conta: { goals: 9 }, giornalista: { history: [3, 4, 5, 6].map(s => ({ season: s, club: 'AC Milano', clubId: 'milan', goals: 9, matches: 30, league: 'Lega A' })) }, ghiaccio: { age: 29 }, cancello: { week: 33, matches: 27 }, video: { totalGoals: 63 },
    fascia: { isCaptain: true }, doppietta: { matchHistory: g(S, 2, { goals: 2 }) }, torta: { totalMatches: 151 }, calzini: { matchHistory: g(S, 5, { won: true }) }, daccapo: { matchHistory: g(S, 3, { won: false }) }, giugno: { contract: { duration: 1, wage: 9000, expiresAtSeason: S } } };
  const spo = {}, sch = []; for (const [k, a] of SPOGLIATOIO_2634) { const m = { name: 'Ivo Sardi', archetype: a || 'amico' }, p = { ...B, ...(sm[k] || {}) }, x = momenti2634(p, m).find(y => y.id === 'sm_st_' + k), z = momenti2634({ ...p, smSeen: { ['sm_st_' + k]: 3 } }, m).find(y => y.id === 'sm_st_' + k), u = momenti2634({ ...p, proStatus: 'u18' }, m).length; spo[k] = { t: x ? x.txt : '', z: !z, u: !u, n: x ? x.choices.length : 0 }; if (x) sch.push(...x.choices); }
  return { out, no, rip, ma: M(mio), mb: M(vec), sa: media(mio), sb: media(vec), spo, ca: M(sch), cb: M(SPOGLIATOIO_MOMENTS.flatMap(x => x.choices).concat(WEEKLY_IMPULSES.flatMap(x => x.choices || []))), da: media(sch), db: media(SPOGLIATOIO_MOMENTS.flatMap(x => x.choices)) }; }, base);
const E = Object.entries(A.out).filter(([, v]) => !v.salta), P = Object.entries(A.spo), man = (l, f) => l.filter(([, v]) => !f(v)).map(e => e[0]).join(' ') || '-', pul = v => v.t.length > 50 && v.t.length < 260 && !/undefined|NaN|null|\bfalse\b|\{|\s{2,}/.test(v.t);
if (process.env.CPM_TESTI) for (const [k, v] of [...E, ...P]) console.log(`    ${k}: ${v.t}`);
ok('A', E.length >= 15 && E.every(([k, v]) => v.f && v.id === k && v.re), `${E.length} argomenti di colloquio, mancano: ${man(E.map(([k, v]) => [k, { ...v, id2: v.id === k }]), v => v.id2 && v.re)}`);
ok('A', P.length >= 23 && P.every(([, v]) => v.t), `${P.length} momenti di spogliatoio, mancano: ${man(P, v => v.t)}`);
if (!ROSSO) { ok('A', E.every(([, v]) => v.z && pul(v)) && P.every(([, v]) => pul(v)), `senza fatti tacciono, testi puliti: ${man(E, v => v.z && pul(v))} ${man(P, pul)}`);
  ok('B', A.no.every(x => !x) && !A.rip[0] && A.rip[1] === 'fondo' && P.every(([, v]) => v.z && v.u), `fuori dai casi giusti niente (${A.no.join(' ')}), torna solo dopo due stagioni (${A.rip.join(' ')})`);
  ok('C', E.every(([, v]) => v.n === 3) && P.every(([, v]) => v.n === 2) && Object.keys(A.ma).every(k => A.ma[k] <= (A.mb[k] || 0)) && A.sa <= A.sb + .3 && Object.keys(A.ca).every(k => A.ca[k] <= (A.cb[k] || 0)) && A.da <= A.db + .3, `massimi ${JSON.stringify(A.ma)} ≤ ${JSON.stringify(A.mb)} · medie ${A.sa}/${A.sb} · spogliatoio ${JSON.stringify(A.ca)} ${A.da}/${A.db}`); }
await page.close();
/* D: quattro stagioni vere */
const NS = 4, D0 = 3, vis = [], spo = []; let fin = null; page = await apri(384, 0, { ...base, season: D0, proSeason: 1, week: 1, age: 22, history: [1, 2].map(s => ({ season: s, club: 'AC Milano', clubId: 'milan', goals: 6, matches: 25, league: 'Lega A' })), contract: { duration: 9, wage: 9000, expiresAtSeason: D0 + 9 }, ...camp(D0) });
for (let i = 0; i < NS * 140; i++) { const p0 = await page.evaluate(() => window.__CPM_CAREER.snapshot()); if (p0.season >= D0 + NS) break;
  const r = await page.evaluate(() => { try { return String(window.__CPM_CAREER.step()); } catch (e) { return 'errore ' + e.message; } });
  if (r === 'seasonEnd') { await page.evaluate(() => window.__CPM_CAREER.startNewSeason()); await sleep(500); await page.evaluate(() => { window.__CPM_CAREER.resolveOpening(); window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); }); await sleep(300); continue; }
  await sleep(r === 'lived' ? 200 : 80); if (r.startsWith('blocked')) { await page.evaluate(() => window.__CPM_CAREER.clearTournaments()); await sleep(150); continue; }
  if (r === 'lived') { const f = await page.evaluate(() => (window.__CPM_CAREER.finestra2393() || {}).id || ''); if (/^sm_/.test(f)) spo.push(f); const ch = await page.evaluate(k => window.__CPM_CAREER.verifica2394(k), i); if (ch) { await sleep(80); const s = await page.evaluate(() => window.__CPM_CAREER.snapshot()); vis.push({ s: p0.season, w: p0.week, ch, q: s.rev2633 || null }); } }
  await page.evaluate(() => { window.__CPM_CAREER.scegli(0); window.__CPM_CAREER.dismiss(); }); await sleep(50); }
fin = await page.evaluate(() => window.__CPM_CAREER.snapshot()); await page.close();
{ const ar = vis.map((x, i) => { const e = (x.q || {}).e || {}, z = (i && (vis[i - 1].q || {}).e) || {}; return Object.keys(e).find(k => e[k] !== z[k]) || null; }), n = ar.filter(Boolean).length, ult = (vis[vis.length - 1] || {}).q, st = spo.filter(x => /^sm_st_/.test(x));
  console.log(`    colloqui: ${vis.map((x, i) => x.s + '.' + x.w + ' ' + (ar[i] || '·')).join(' | ')}\n    spogliatoio: ${spo.join(' ')}`);
  ok('D', vis.length >= 10 && n >= vis.length * .6 && st.length >= 3, `${vis.length} colloqui, ${n} su un fatto vero; ${st.length} momenti di spogliatoio nuovi su ${spo.length}`);
  if (!ROSSO) ok('D', new Set(st).size === st.length && vis.every((x, i) => !ar[i] || !vis.some((y, j) => j < i && ar[j] === ar[i] && (x.s - y.s) * 38 + x.w - y.w < 76)) && ult && ult.u.length === 4 && vis[vis.length - 1].ch.includes(ult.u[3].r), `nessun doppione, ultima risposta ricordata: ${ult && ult.u.length && ult.u[ult.u.length - 1].r}`); }
if (!ROSSO) { page = await apri(360, 1.3, { ...base, week: 24, lastMonthlyReview: 16, form: 60, matchHistory: Array.from({ length: 8 }, (_, i) => ({ season: S, week: 14 + i, opponent: 'FC X' + i, goals: 0, assists: 0, rating: i < 4 ? 7 : 5.8, won: i % 2 === 0, drew: false })), bondEv: null, agentCheckin: null, rev2633: { e: { bandiera: 246, piccolo: 246 } } });
  let r = null; for (let i = 0; i < 8; i++) { await page.evaluate(() => { const m = [...document.querySelectorAll('button')].filter(e => /Rimarrà nella storia/.test(e.innerText)).pop(); if (m) m.click(); }); await sleep(300); await page.evaluate(() => { if (!document.querySelector('[data-cpm="uscita1248"]')) window.__CPM_CAREER.step(); }); await sleep(900);
    r = await page.evaluate(() => { const u = document.querySelector('[data-cpm="uscita1248"]'); if (!u) return null; const bb = [...u.parentElement.querySelectorAll('button')].filter(x => x !== u).map(x => x.getBoundingClientRect()), U = u.getBoundingClientRect(); return { n: bb.length, h: bb.map(x => Math.round(x.height)), giu: Math.round(U.bottom), H: innerHeight, dx: Math.round(Math.max(...bb.map(x => x.right))), W: innerWidth, t: u.parentElement.innerText.slice(0, 230).replace(/\n/g, ' ') }; }); if (r) break; }
  ok('F', r && r.n === 3 && r.h.every(x => x >= 44) && r.dx <= r.W && r.giu <= r.H && /ultime otto partite/.test(r.t), `360 testo 130 %: ${JSON.stringify(r)}`); await page.screenshot({ path: `${OUT}colloquio-360.png` }); await page.close(); }
ok('F', !err.length, 'errori di pagina ' + err.length + ' ' + (err[0] || ''));
await b.close(); srv.close();
const giu = Object.keys(esiti).filter(k => esiti[k].some(x => !x)), bene = ROSSO ? ['A', 'D'].every(k => giu.includes(k)) : !giu.length;
console.log(`${bene ? 'PASS' : 'FAIL'} colloqui-2633 · ${ROSSO ? 'braccio rosso: cadono ' + giu.join(' ') : giu.length ? 'cadono ' + giu.join(' ') : 'tutto verde'}`); process.exit(bene ? 0 : 1);
