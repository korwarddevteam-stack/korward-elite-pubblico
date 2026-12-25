#!/usr/bin/env node
/* [giro 2473 · PO-2700] GUARDIANO: LA PREMIAZIONE E' UNA FESTA ANCHE SUGLI SPALTI. Finale di coppa vera di carriera, folla accesa, corpi spenti, telefono 384x758.
   VERDE: 1) nelle finali ogni meta' di tribuna lunga sta accanto alla curva della sua stessa tifoseria; 2) mentre la coppa aspetta si applaude in piedi; 3) dall'alzata la tifoseria dell'eroe
   esulta (tempo del gol fra 4 e 6,9 s, mai oltre: non ci si risiede a meta' festa) dal lato giusto; 4) nello scambio di maglia nessuna festa nuova; 5) nessun errore.
   CPM_ROSSO=1 gira con __CPM_NO_G2473 e deve uscire 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs'); const { settori2473 } = await import('./lib/settori-2473.mjs');
const R = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), guai = [], errs = [];
const sv = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url))), pl = sv.player, w = pl.week | 0;
pl.cup = Object.assign({}, pl.cup || {}, { active: true, eliminated: false, champion: false, results: [], round: 4 }); pl.calendar = [{ matchday: 1300 + w, week: w, opponentName: 'FC Tyneside', opponentId: 'new', isHome: true, played: false, type: 'cup', cupRound: 4, cupRoundName: 'Finale' }].concat(pl.calendar);
const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), p = await ctx.newPage(); await installCdnRoutes(p);
p.on('pageerror', e => errs.push(String(e.message).slice(0, 160))); p.on('console', m => { if (m.type() === 'error' && /THREE|shader|WebGL/i.test(m.text())) errs.push(m.text().slice(0, 300)); });
await p.addInitScript(o => { window.__CPM_PRESENT = 1; window.__CPM_GLB = false; window.__CPM_FOLLA499 = '3d'; window.__CPM_FOLLA129_ANIM = 1; window.__CPM_CER_HOLD = true; window.__CPM_TOD = 'day'; if (o.r) window.__CPM_NO_G2473 = 1; localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: sv, r: R });
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1&cpmwx=partly`, { waitUntil: 'load' }); await sleep(1500); await p.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }).catch(() => {});
await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1200); await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.playMatch(); });
const ph = () => p.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
for (let k = 0; k < 160 && (await ph()) !== 'playing'; k++) { await p.evaluate(() => { const x = [...document.querySelectorAll('button')].filter(b => b.offsetParent).find(b => /Vedi le formazioni|Ingresso in campo|Diplomatico|Siamo pronti|Continua|Salta/i.test(b.textContent || '')); if (x) x.click(); }); await sleep(500); }
if (await ph() !== 'playing') guai.push('non giudicato: la finale non e\' cominciata');
const Q = await settori2473(p); console.log('posti [casa, ospiti]', JSON.stringify(Q)); const quota = k => Q[k] ? Q[k][0] / (Q[k][0] + Q[k][1]) : -1;
for (const v of ['x+', 'x-']) { const c = quota('curva ' + v) > 0.5; for (const z of ['z+', 'z-']) { const q = quota(`tribuna ${z} ${v}`); if (q < 0) guai.push('non giudicato: tribuna vuota ' + z + v); else if ((q > 0.5) !== c) guai.push(`tribuna ${z} ${v}: tifosi della squadra opposta accanto alla curva (${q.toFixed(2)} di casa)`); } }
const g = () => p.evaluate(() => window.__CPM_G2473 || {}), durata = [];
await p.evaluate(() => window.__CPM_FORCE_CEREMONY({ name: 'COPPA NAZIONALE', kind: 'cup' })); await p.waitForFunction(() => window.__CPM_CER425 && window.__CPM_CER425.beatsD, null, { timeout: 60000 }).catch(() => guai.push('non giudicato: niente premiazione')); const sc = await p.evaluate(() => window.__CPM_CER425), inizio = n => sc.beats.slice(0, sc.beats.indexOf(n)).reduce((a, _, i) => a + sc.beatsD[i], 0);
/* il tempo della scena lo tiene la sonda: sul banco corre a un decimo del vero */
const tieni = async (t, fino, max = 90000) => { const t0 = Date.now(); while (Date.now() - t0 < max) { await p.evaluate(t => { window.__CPM_CERT_SET = t; }, t); await sleep(250); const G = await g(); if (fino(G)) return G; } return g(); };
const foto = async () => { const s = await p.screenshot({ type: 'png', clip: { x: 0, y: 190, width: 384, height: 140 }, timeout: 90000 }); return s.toString('base64'); };
const G0 = await tieni(0.3, G => G.applauso, R ? 12000 : 90000), fA = await foto(); if (G0.bk !== 'present') guai.push('non giudicato: momento ' + G0.bk); if (!G0.applauso) guai.push('mentre la coppa aspetta la tribuna resta seduta');
const tL = inizio('lift') + 0.8, G1 = await tieni(tL, G => G.festa > 6.5, R ? 12000 : 240000), G2 = await tieni(tL, () => false, 5000); durata.push(G1.festa, G2.g); const fL = await foto();
console.log('applauso', G0.applauso, '· festa', G1.festa, '· dopo altri 5 s', G2.g, '· lato', G2.s, '·', G2.bk); if (!(G1.festa > 4)) guai.push('all\'alzata della coppa nessuno esulta'); if (!R && !(G2.g > 4 && G2.g <= 7)) guai.push('la festa si spegne a meta\' scena: ' + G2.g); if (!R && G2.s !== 1) guai.push('esulta la tifoseria sbagliata');
if (process.env.CPM_USCITA) { fs.writeFileSync(process.env.CPM_USCITA + '/attesa.png', Buffer.from(fA, 'base64')); fs.writeFileSync(process.env.CPM_USCITA + '/alzata.png', Buffer.from(fL, 'base64')); }
await p.evaluate(() => window.__CPM_FORCE_CEREMONY({ name: 'Scambio', kind: 'maglia', light: true })); await sleep(4000); await p.evaluate(() => { window.__CPM_G2473 = null; }); await sleep(4000); const G3 = await g(); console.log('scambio di maglia', JSON.stringify(G3)); if (G3.festa) guai.push('festa anche nello scambio di maglia');
if (errs.length) guai.push('errori: ' + [...new Set(errs)].join(' | ')); await b.close(); srv.close(); if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
