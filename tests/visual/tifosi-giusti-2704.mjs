#!/usr/bin/env node
/* [giro 2704 · PO-2931 «occhio che i tifosi siano quelli giusti»] GUARDIANO: LE DUE TIFOSERIE SI DISTINGUONO E OGNUNO SIEDE AL SUO POSTO.
   A) regola (senza partita): in tutte le coppie dello stesso campionato il colore che prevale fra gli ospiti dista almeno 30 (Lab) da quello di casa;
   B) partita vera in trasferta (salvataggio Primavera, club dello stesso colore): il 3D e' costruito con due colori lontani, la Curva Sud
      ha solo gente di casa, la Curva Nord solo ospiti, la Tribuna Ovest solo casa; nessuno in borghese col colore dell'altra squadra;
   C) righe, sciarpe e bandierine della folla 3D hanno il secondo colore vero del club, non un bianco fisso. CPM_ROSSO=1 gira con __CPM_NO_G2704 e deve uscire 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-194-primavera-w38.json', import.meta.url)));
const srv = await startServer(), b = await launchBrowser(), guai = [], errs = [];
const ctx = await b.newContext({ viewport: { width: 412, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), p = await ctx.newPage(); await installCdnRoutes(p);
p.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
await p.addInitScript(([s, r]) => { window.__CPM_FOLLA_FN3398 = 1; if (r) window.__CPM_NO_G2704 = 1; window.__CPM_TOD = 'day'; window.__CPM_G171 = {}; window.__CPM_CROWD_OVERRIDE = { tier: 'league', fill: 0.8, awayFill: 0.8, intensity: 0.7, capacity: 30000, attendance: 24000, seed: 7, meteo23: '' }; window.__CPM_STADIUM_TPL_FORCE = 'inglese'; window.__CPM_STADIUM_CAP_FORCE = 30000; try { localStorage.setItem('cpm-v3', JSON.stringify(s)); } catch (e) {} }, [SAVE, ROSSO]);
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await p.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/.test(x.textContent || '')), null, { timeout: 90000 });
const A = await p.evaluate(() => { const V = window.__CPM_NO_G2704; let n = 0, simili = 0, prima = 0, min = 1e9; for (const h of CLUBS) for (const a of CLUBS) { if (h === a || h.lg !== a.lg) continue; n++; const q = tifi2704(h.c, h.c2, a.c, a.c2), d = distTifo2704(q.casa[0], q.osp[0]); if (distTifo2704(h.c, a.c) < 30) prima++; if (d < 30) simili++; min = Math.min(min, d); }
  const L = U18_CLUBS_P2.concat(U18_CLUBS); let best = null; for (const h of L) for (const a of L) if (h.id !== a.id && h.lg === a.lg) { const d = distTifo2704(h.c, a.c); if (!best || d < best.d) best = { d, h: h.id, a: a.id }; } return { n, prima, simili, min: +min.toFixed(1), best }; });
console.log('coppie', JSON.stringify(A)); if (A.simili) guai.push(`${A.simili} coppie su ${A.n} con le due tifoserie dello stesso colore`); if (!(A.n > 1000)) guai.push('coppie non giudicate');
await sleep(800); await p.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/.test(x.textContent || '')).click());
await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(2000); await p.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(500);
await p.evaluate(({ h, a, md }) => { const L = U18_CLUBS_P2.concat(U18_CLUBS), H = L.find(c => c.id === h), O = L.find(c => c.id === a); window.__CPM_CAREER.patch({ club: { ...O }, calendar: [{ ...md, opponentId: H.id, opponentName: H.n || H.name, isHome: false, played: false }], matchHistory: [] }); }, { h: A.best.h, a: A.best.a, md: SAVE.player.calendar.find(m => !m.played) }); await sleep(800);
await p.evaluate(() => window.__CPM_CAREER.playMatch()); await p.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE(), null, { timeout: 30000 }); await sleep(1500);
await p.keyboard.press('Enter'); await sleep(1500); await p.keyboard.press('Enter');
await p.waitForFunction(() => window.__CPM_TIFO && window.__CPM_TIFO() && window.__CPM_TIFO().colori171 && window.__CPM_FOLLA129 && window.__CPM_FOLLA129.abiti2704, null, { timeout: 150000 });
const B = await p.evaluate(() => { const c = window.__CPM_TIFO().colori171, T = window.__CPM_G171; const F = window.__CPM_FOLLA129, t = F.tifi2704; const s2 = T && T.tifo ? _spalti297(T.tifo.c, T.tifo.c2, T.tifo.o, T.tifo.o2) : null; return { col: c, tifi: t, secondi: F.secondi2704, d3: distTifo2704(t.casa[0], t.osp[0]), d2: s2 ? distTifo2704(s2.casa[0], s2.osp[0]) : -1, posti: F.abiti2704(t.casa[0], t.osp[0]), nomi: T && T.nomi }; });
console.log('partita', JSON.stringify(B));
if (!(B.d3 >= 30)) guai.push(`3D: colori delle due tifoserie a ${B.d3.toFixed(1)}`); if (!(B.d2 >= 30)) guai.push(`2D: colori delle due tifoserie a ${B.d2.toFixed(1)}`);
const P = B.posti, S = P.curvaSud, N = P.curvaNord, O = P.tribunaOvest; if (!S || !N || !O) guai.push('settori non giudicati'); else { if (S.osp || S.casa < 300) guai.push(`Curva Sud ${JSON.stringify(S)}`); if (N.casa || N.osp < 100) guai.push(`Curva Nord ${JSON.stringify(N)}`); if (O.osp) guai.push(`Tribuna Ovest ${JSON.stringify(O)}`); }
if (B.tifi && [B.tifi.casa, B.tifi.osp].some(q => !q[1])) guai.push('il secondo colore del club non arriva alla folla'); if (!B.secondi || B.secondi.every(v => Math.min(...v) > 0.79 && Math.max(...v) < 0.81)) guai.push(`righe, sciarpe e colletti col bianco fisso (${JSON.stringify(B.secondi)})`);
const sb = Object.values(P).reduce((t, q) => t + q.sbagliati, 0); if (sb) guai.push(`${sb} in borghese col colore dell'altra squadra`);
if (process.env.CPM_FOTO) await p.screenshot({ path: process.env.CPM_FOTO });
if (errs.length) guai.push('errori: ' + [...new Set(errs)].join(' | ')); await b.close(); srv.close(); if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
