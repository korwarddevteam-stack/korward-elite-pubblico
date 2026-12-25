#!/usr/bin/env node
/* [giro 2459 · PO-2686] GUARDIANO «la settimana senza niente di speciale dice un fatto vero, nella riga che c'era gia'».
   A. catalogo: su una carriera costruita con fatti noti escono i segni attesi, coi numeri giusti, righe entro 38 caratteri, nessun segnaposto.
   B. flusso vero: settimana vissuta che lasciava la riga vuota → la riga c'e' e porta un segno; racconto gia' letto → segno sopra, racconto intero aperto.
   C. memoria: stessa settimana stesso segno, mai la stessa chiave nella stagione, mai la stessa famiglia due volte di fila, chiusa non torna.
   D. freni: Primavera, infortunato e svincolato niente segno; la scelta fatta dal giocatore resta la notizia.
   E. 360 px, testo al 130 %: una riga sola, alta quanto quella di sempre, nessuna scritta tagliata.
   Rosso (--rosso, __CPM_NO_G2459): cadono A, B e C. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { mkdirSync } from 'node:fs';
const ROSSO = process.argv.includes('--rosso'), v = 74, sn = 3;
const save = { phase: 'career', player: { name: 'Prova Segno', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: sn, week: 6, weekLived: false, age: 23, ovr: v, tutorialDone: true, position: 'ATT', club: { id: 'sal', n: 'FC Salernum', a: 'SAL', p: 75, c: '#7a1f1f', c2: '#fff', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': v, tecnica: v, fisico: v, 'mentalità': v, tiro: v, passaggio: v, dribbling: v, posizionamento: v }, form: 65, morale: 62, fatigue: 20, coachTrust: 62, popularity: 50, matchHistory: [], log: [], contract: { duration: 9, wage: 9000, expiresAtSeason: sn + 9 },
  estateSeason955: sn, campDone: true, presidentModalSeason: sn, jerseyNumSeason: sn, drawSeen: sn, mercatoSeen: sn, presentSeason: sn } };
const srv = await startServer(); const b = await launchBrowser(); const err = [];
const page = await b.newPage({ viewport: { width: 384, height: 758 }, isMobile: true, deviceScaleFactor: 2, hasTouch: true }); await installCdnRoutes(page); page.on('pageerror', e => err.push(e.message.slice(0, 160)));
await page.addInitScript(([d, r]) => { window.__CPM_GLB = false; window.__CPM_NO_G912 = 1; if (r) window.__CPM_NO_G2459 = 1; localStorage.setItem('cpm-v3', JSON.stringify(d)); }, [save, ROSSO]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
await page.evaluate(() => { const C = window.__CPM_CAREER; C.resolveOpening(); C.dismiss(); C.goTab('dashboard'); }); await sleep(600);
const giu = []; const dice = (n, x, t) => { if (!x) giu.push(n); console.log(`${n} ${t} ${x ? '✓' : '✗'}`); };
const box = () => page.evaluate(() => { const e = document.querySelector('[data-cpm="settimana1265"]'); if (!e) return null; const z = e.querySelector('[data-cpm="settimana1265-apri"] span:nth-child(2)'); return { k: e.dataset.segno2459 || null, t: z.innerText.trim(), tutto: e.innerText, h: Math.round(e.getBoundingClientRect().height * 10) / 10, tr: z.scrollWidth > z.clientWidth + 1, w: document.documentElement.scrollWidth, r: Math.round(e.getBoundingClientRect().right) }; });
const patch = (o) => page.evaluate((o) => window.__CPM_CAREER.patch(o), o), snap = () => page.evaluate(() => window.__CPM_CAREER.snapshot());
const vissuta = async (w, o = {}) => { await page.evaluate(() => { window.__CPM_CAREER.chiudi163(); window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); }); await patch({ week: w, weekLived: false, ...o }); await sleep(250); await patch({ weekLived: true }); await sleep(1100); return box(); };
mkdirSync('out/segno-2459', { recursive: true });
/* A */
const A = await page.evaluate(() => { const P = window.__CPM_CAREER.snapshot(), g = [], tutti = []; const casi = [
  ['gc', { totalGoals: 48 }, /^A 2 gol dai 50/, /48 gol/], ['ac', { totalAssists: 29 }, /sono 30$/, /29 assist/], ['pc', { totalMatches: 99 }, /^99 partite: 100/, /una/], ['na', { nationalCaps: 19 }, /^20ª in Nazionale/, /19 presenze/],
  ['se', { social: { n: 48500 } }, /Quasi 50 mila/, /48,5 mila/], ['va', { value: 8.8 }, /Vali quasi 9 milioni/, /8,8 milioni/], ['at_', { stats: { ...P.stats, tiro: 79 } }, /^Tiro 79: uno e fanno 80/, /arrivi a 80/]];
  for (const [f, o, rb, rd] of casi) { const x = segni2459({ ...P, totalGoals: 0, totalAssists: 0, totalMatches: 0, nationalCaps: 0, value: 5.2, ...o }).find(y => y.k.startsWith(f)); if (window.__CPM_NO_G2459 || !x) { g.push(f + ' manca'); continue; } if (!rb.test(x.b) || !rd.test(x.d)) g.push(f + ' «' + x.b + '» «' + x.d + '»'); tutti.push(x); }
  const lontano = segni2459({ ...P, totalGoals: 41, totalAssists: 21, totalMatches: 60, nationalCaps: 12, value: 5.2, social: { n: 30000 } }).filter(x => /^(gc|ac|pc|na|se|va)/.test(x.k)).map(x => x.k); if (lontano.length) g.push('lontani: ' + lontano);
  for (const x of tutti.concat(segni2459(P))) if (x.b.length > 38 || /[{}]|undefined|null|NaN/.test(x.b + x.d) || x.b === x.d) g.push('forma ' + x.k); return { n: tutti.length, g }; });
dice('A', A.n === 7 && !A.g.length, `segni con fatti noti ${A.n}/7 · guasti ${A.g.join(', ') || 'nessuno'}`);
/* B */
const F = { totalGoals: 48, totalAssists: 29, totalMatches: 99, nationalCaps: 19, value: 8.8, segno2459: null };
const b1 = await vissuta(9, F); if (!ROSSO) await page.screenshot({ path: 'out/segno-2459/home.png' });
await page.evaluate(() => { window.__CPM_CAREER.chiudi163(); window.__CPM_CAREER.dismiss(); }); await patch({ week: 10, weekLived: false, vitaNext: null, vitaSeen: await page.evaluate(() => Object.fromEntries(VITA_EVENTS.map(e => [e.id, { n: 1, at: 101 }]))) }); await sleep(250);
await page.evaluate(() => { const m = Math.random; Math.random = () => 0.1; try { window.__CPM_CAREER.step(); } finally { setTimeout(() => { Math.random = m; }, 300); } }); await sleep(1300);
const b2 = await box(), log = (await snap()).weekLived; if (b2) { await page.locator('[data-cpm="settimana1265-apri"]').click(); await sleep(300); } const b2a = await box();
console.log(`   vuota → «${b1 && b1.t}» · racconto gia' letto → «${b2 && b2.t}» · aperta «${b2a && b2a.tutto.replace(/\n+/g, ' / ').slice(0, 260)}»`);
if (!ROSSO) await page.screenshot({ path: 'out/segno-2459/aperta.png' });
dice('B', !!b1 && !!b1.k && !!b2 && !!b2.k && log && b2.k !== b1.k && !!b2a && b2a.tutto.length > b2.tutto.length + 60, 'riga vuota e racconto gia\' letto portano un segno');
/* C */
const visti = []; let cOk = true; for (const w of [20, 21, 22, 23, 25]) { const x = await vissuta(w, w === 20 ? F : {}); if (!x || !x.k) { cOk = false; continue; } visti.push(x.k); const v = (await snap()).segno2459; const ancora = await page.evaluate(() => { const s = segno2459(window.__CPM_CAREER.snapshot()); return s && s.k; }); if (ancora !== x.k || v.v[v.v.length - 1] !== x.k) cOk = false; }
const fam = await page.evaluate((v) => v.map(_fam2459), visti); if (new Set(visti).size !== visti.length || fam.some((f, i) => i && f === fam[i - 1])) cOk = false;
await page.evaluate(() => { const e = document.querySelector('[data-cpm="settimana1265-chiudi"]'); if (e) e.click(); }); await sleep(1100); const chiusa = await box(); dice('C', cOk && visti.length === 5 && !chiusa, `${visti.join(' · ')} · chiusa e non tornata ${!chiusa}`);
/* D */
const D = await page.evaluate((F) => { const P = { ...window.__CPM_CAREER.snapshot(), ...F }, n = (o) => segno2459({ ...P, ...o }) === null; return { primavera: n({ proStatus: 'u18' }), infortunato: n({ injured: true }), svincolato: n({ contractExpired: true }) }; }, F);
await page.evaluate(() => { window.__CPM_CAREER.chiudi163(); window.__CPM_CAREER.dismiss(); }); await patch({ week: 28, weekLived: false, impMem: {} }); await sleep(250); await page.evaluate(() => window.__CPM_CAREER.apriImpulso('wi_viaggio')); await sleep(400); await page.evaluate(() => window.__CPM_CAREER.scegli(0)); await sleep(1300); const sc = await box(); D.scelta = !!sc && !sc.k;
dice('D', Object.values(D).every(Boolean), JSON.stringify(D) + ` «${sc && sc.t.slice(0, 50)}»`);
/* E */
await page.setViewportSize({ width: 360, height: 740 }); await page.evaluate(() => { const st = document.createElement('style'); st.textContent = 'html{-webkit-text-size-adjust:130%!important;text-size-adjust:130%!important}'; document.head.appendChild(st); }); await sleep(400);
const rif = await box(); const E = []; for (const [w, o] of [[30, { ...F, totalGoals: 0, totalAssists: 0, totalMatches: 99, nationalCaps: 0, value: 5.2 }], [31, { ...F, totalGoals: 0, totalAssists: 0, totalMatches: 0, nationalCaps: 19, value: 5.2 }], [33, { ...F, totalGoals: 48 }]]) E.push(await vissuta(w, o)); await page.screenshot({ path: `out/segno-2459/g360-${ROSSO ? 'rosso' : 'verde'}.png` });
console.log('   ' + JSON.stringify(E.map(x => x && [x.t, x.h, x.tr])) + ' riferimento ' + (rif && rif.h));
dice('E', ROSSO || E.every(x => x && x.k && rif && Math.abs(x.h - rif.h) <= 1 && !x.tr && x.w <= 360 && x.r <= 360), 'una riga, stessa altezza, niente tagli');
dice('F', !err.length, `errori ${err.length} ${err[0] || ''}`);
await b.close(); srv.close();
if (ROSSO) { const visto = giu.join('') === 'ABC'; console.log(visto ? 'PASS segno-2459 · braccio rosso: il difetto si vede (A B C)' : 'FAIL segno-2459 · braccio rosso: caduti ' + giu.join(' ')); process.exit(visto ? 0 : 1); }
console.log(giu.length ? 'FAIL segno-2459 · braccio verde: ' + giu.join(' ') : 'PASS segno-2459 · braccio verde'); process.exit(giu.length ? 1 : 0);
