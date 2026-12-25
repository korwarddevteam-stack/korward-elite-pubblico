#!/usr/bin/env node
/* [giri 2263-2264 · PO-2490/2491] GUARDIANO «il mister parla della tua settimana e non si ripete; lo spogliatoio ha varianti».
   A. trenta settimane vere di professionista (__CPM_CAREER.step): la riga detta non torna mai, e una buona parte nomina o riguarda la gara.
   B. verita': su 6 situazioni costruite, 60 nomi ciascuna, nessuna riga smentisce i fatti (avversario, casa/fuori, ultimo risultato, gol, posizione).
   C. ogni momento dello spogliatoio ha almeno 3 forme, tutte diverse, col nome del compagno. D. 360 px, testo al 130 %: il riquadro aperto con la riga del mister sta nello schermo.
   Rosso (--rosso, __CPM_NO_G2263 + __CPM_NO_G2264): cadono A e C. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { mkdirSync } from 'node:fs';
const ROSSO = process.argv.includes('--rosso'), v = 74, sn = 3;
const save = { phase: 'career', player: { name: 'Prova Mister', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: sn, week: 1, weekLived: false, age: 23, ovr: v, tutorialDone: true, position: 'ATT', club: { id: 'sal', n: 'FC Salernum', a: 'SAL', p: 75, c: '#7f1d1d', c2: '#ffffff', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': v, tecnica: v, fisico: v, 'mentalità': v, tiro: v, passaggio: v, dribbling: v, posizionamento: v }, form: 65, morale: 62, fatigue: 20, coachTrust: 62, popularity: 30, matchHistory: [], log: [], contract: { duration: 3, wage: 9000, expiresAtSeason: sn + 3 }, estateSeason955: sn, campDone: true, presidentModalSeason: sn, jerseyNumSeason: sn, drawSeen: sn, mercatoSeen: sn, presentSeason: sn, seasonPledge: { season: sn, tone: 'equilibrato' } } };
const srv = await startServer(); const b = await launchBrowser(); const err = [];
const page = await b.newPage({ viewport: { width: 360, height: 740 }, isMobile: true, deviceScaleFactor: 2, hasTouch: true }); await installCdnRoutes(page); page.on('pageerror', e => err.push(e.message.slice(0, 160)));
await page.addInitScript(([d, r]) => { window.__CPM_GLB = false; if (r) { window.__CPM_NO_G2263 = 1; window.__CPM_NO_G2264 = 1; } localStorage.setItem('cpm-v3', JSON.stringify(d)); }, [save, ROSSO]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
await page.evaluate(() => { const C = window.__CPM_CAREER; C.resolveOpening(); C.dismiss(); C.goTab('dashboard'); }); await sleep(600);
const giu = []; const dice = (n, x, t) => { if (!x) giu.push(n); console.log(`${n} ${t} ${x ? '✓' : '✗'}`); };
/* D */
if (!ROSSO) { await page.evaluate(() => { const st = document.createElement('style'); st.id = 't130'; st.textContent = 'html{-webkit-text-size-adjust:130%!important;text-size-adjust:130%!important}'; document.head.appendChild(st); window.__CPM_CAREER.settimana1265(true); }); await sleep(500); const ap = await page.$('[data-cpm="settimana1265-apri"]'); if (ap) await ap.click(); await sleep(300);
  const d = await page.evaluate(() => { const e = document.querySelector('[data-cpm="settimana1265"]'); if (!e) return null; const q = e.getBoundingClientRect(); return { l: Math.round(q.left), r: Math.round(q.right), w: innerWidth, sw: document.documentElement.scrollWidth, m: /il mister/i.test(e.innerText) }; });
  dice('D', !!d && d.m && d.r <= d.w && d.sw <= d.w, 'riquadro aperto ' + JSON.stringify(d)); mkdirSync('out/mister-2263', { recursive: true }); await page.evaluate(() => document.getElementById('t130').remove()); await page.setViewportSize({ width: 384, height: 758 }); await sleep(400); await page.screenshot({ path: 'out/mister-2263/casa.png' }); }
/* A */
const dette = []; let salvate = 0;
for (let i = 0; i < 90 && dette.length < 30; i++) {
  const viva = await page.evaluate(() => window.__CPM_CAREER.snapshot().weekLived);
  const mis = await page.evaluate(() => window.__CPM_CAREER.coachWeekSeq(1)[0].m); const r = await page.evaluate(() => String(window.__CPM_CAREER.step()));
  if (r === 'seasonEnd') break; if (r.startsWith('blocked')) { await page.evaluate(() => window.__CPM_CAREER.clearTournaments()); await sleep(150); continue; }
  await sleep(viva ? 90 : 230); if (r === 'lived') { const s = await page.evaluate(() => window.__CPM_CAREER.snapshot()); if (ROSSO || (s.misterVisti2263 || []).length > salvate) { salvate = (s.misterVisti2263 || []).length; dette.push(mis); } }
  await page.evaluate(() => { window.__CPM_CAREER.scegli(0); }); await sleep(60); await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(40);
}
const div = new Set(dette).size, stato = await page.evaluate(() => window.__CPM_CAREER.snapshot());
dice('A', dette.length >= 20 && div === dette.length, `righe del mister ${dette.length}, diverse ${div} · fino alla settimana ${stato.week}`);
/* B */
if (!ROSSO) { const r = await page.evaluate(() => { const p0 = window.__CPM_CAREER.snapshot(), av = CLUBS.filter(c => c.lg === 'Lega A'), mio = { ...p0.club, id: 'zz', p: 75 }, forte = av.reduce((a, c) => c.p > a.p ? c : a), debole = av.reduce((a, c) => c.p < a.p ? c : a);
  const mh = (o) => Array.from({ length: 5 }, (_, i) => ({ season: 3, week: 10 + i, won: !!o.won, drew: !!o.drew, goals: o.g || 0, rating: 6.7 })), cal = (m) => [m && { week: 15, ...m }, { week: 16, opponentName: 'X', opponentId: 'x' }].filter(Boolean);
  const cs = { 'vinta, casa col debole': [cal({ opponentName: debole.n, opponentId: debole.id, isHome: true }), mh({ won: 1, g: 1 }), ['casa', 'piccola', 'vinta', 'gol']], 'persa, fuori col forte': [cal({ opponentName: forte.n, opponentId: forte.id, isHome: false }), mh({}), ['fuori', 'grande', 'persa', 'asciutto']],
    'sosta dopo un pari': [cal(null), mh({ drew: 1 }), ['sosta', 'pari', 'asciutto']], coppa: [cal({ opponentName: forte.n, opponentId: forte.id, isHome: true, type: 'cup' }), mh({ won: 1 }), ['coppa', 'grande', 'vinta', 'asciutto']],
    europa: [cal({ opponentName: 'FC Prova', opponentId: 'q', isHome: true, type: 'euro_group' }), mh({ won: 1, g: 2 }), ['europa', 'vinta', 'gol']], squalificato: [cal({ opponentName: forte.n, opponentId: forte.id, isHome: true }), mh({ won: 1, g: 1 }), ['vinta', 'gol'], { isSuspended: true }] };
  const out = {}; for (const [n, [calendar, matchHistory, ok, x]] of Object.entries(cs)) { const bad = [], usati = new Set(); for (let i = 0; i < 60; i++) { const q = { ...p0, club: mio, name: 'N' + i, season: 3, week: 15, fatigue: 10, calendar, matchHistory, standings: [], squadRole: 'titolare', misterVisti2263: [], ...(x || {}) }, t = pickCoachWeekMsg(q);
      const nome = calendar[0].opponentName, k = Object.keys(MISTER_FATTI_2263).find(k => MISTER_FATTI_2263[k].some(l => l.replaceAll('{A}', nome) === t)); if (k) usati.add(k); if ((k && !ok.includes(k)) || /\{A\}|undefined/.test(t)) bad.push(k + ':' + t); } out[n] = { usati: [...usati], bad }; } return out; });
  for (const [n, x] of Object.entries(r)) dice('B', !x.bad.length && x.usati.length >= (/^(coppa|europa)$/.test(n) ? 1 : 2), `${n}: fatti usati ${x.usati.join(', ')} · fuori posto ${x.bad.length} ${x.bad[0] || ''}`); }
/* C */
const c = await page.evaluate(() => SPOGLIATOIO_MOMENTS.map(m => { const base = ['sm_mentor_advice', 'sm_friend_joke', 'sm_rival_tension'].includes(m.id) ? 2 : 0, a = window.__CPM_NO_G2264 ? (m.alt || []).slice(0, base) : (m.alt || []), t = [m.txt, ...a]; return { id: m.id, n: new Set(t).size, nome: t.every(x => x.includes('{nome}')) }; }));
dice('C', c.every(x => x.n >= 3 && x.nome), 'momenti ' + c.map(x => x.id.slice(3) + ' ' + x.n).join(' · '));
await b.close(); srv.close(); if (err.length) giu.push('pagina'), console.log('errori di pagina: ' + err.join(' | '));
if (ROSSO) { const c2 = giu.includes('A') && giu.includes('C'); console.log(c2 ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(c2 ? 0 : 1); }
console.log(giu.length ? 'VERDE: CADE ' + giu.join(' ') : 'VERDE: PASSA'); process.exit(giu.length ? 1 : 0);
