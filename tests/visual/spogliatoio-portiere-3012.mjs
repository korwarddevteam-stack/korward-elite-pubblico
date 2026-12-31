#!/usr/bin/env node
/* [bug 31/12 · Antonio «Nei festeggiamenti dello spogliatoio il portiere ha la maglia sbagliata»]
   GUARDIANO «il portiere dello spogliatoio veste da portiere» — `npm run spogliatoio-portiere-3012`.
   Carriera vera (fixture carriera-2483), campionato vinto → festa dello spogliatoio coi corpi accesi. Dal testimone __CPM_G854.gk3012:
     · il compagno col ruolo «Portiere» della rosa e' in scena e porta il kit da portiere (nessun altro lo porta, l'eroe no);
     · la maglia VESTITA sul corpo (materiale della maglia) e' il colore della regola unica portieri3012 (lo stesso della parata e della
       partita) e non quello dei compagni di movimento.
   ROSSO window.__CPM_NO_GSPO3012: il portiere torna con la maglia dei compagni. Uscita 0 solo se verde E rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(), ko = [], testo = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
async function festa(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(), err = [];
  page.on('pageerror', e => err.push(String(e.message || e)));
  await page.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'night', __CPM_FESTA387: 1, __CPM_PASSO854: 0.05 }, r ? { __CPM_NO_GSPO3012: 1 } : {});
    try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {} }, [testo, rosso]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 120000 });
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 });
  await page.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.patch, null, { timeout: 60000 });
  await page.evaluate(() => { const C = window.__CPM_CAREER, P = C.snapshot(), lega = m => m && (!m.type || m.type === 'league'), cal = (P.calendar || []).map(m => lega(m) ? { ...m, played: true, result: '2-0' } : m), n = cal.filter(lega).length;
    C.patch({ titleCelebSeason: 0, calendar: cal, standings: (P.standings || []).map(c => c.id === P.club.id ? { ...c, played: n, wins: n, gf: 2 * n, gd: 2 * n, pts: 3 * n } : { ...c, played: n, losses: n, ga: 2, gd: -2, pts: 0 }) });
    for (const f of ['resolveOpening', 'dismiss']) try { C[f](); } catch (e) {} C.goTab('dashboard'); });
  await sleep(1500); try { await page.evaluate(() => window.__CPM_CAREER.goTab('dashboard')); } catch (e) {} await sleep(800);
  const btn = page.getByRole('button', { name: /Festeggia con la squadra/ }).first(); await btn.scrollIntoViewIfNeeded().catch(() => {}); await btn.click({ timeout: 15000 });
  const arriva = await page.waitForFunction(() => { const G = window.__CPM_G854; return G && G.festa && G.gk3012 && (G.gk3012.maglie || []).length >= 4 && G.pronta; }, null, { timeout: 90000, polling: 300 }).then(() => true).catch(() => false);
  await sleep(1500);
  const r = await page.evaluate(() => { const G = window.__CPM_G854 || {}, P = window.__CPM_CAREER.snapshot(), club = P.club || {};
    const rosa = (typeof generateTeamRoster === 'function' ? generateTeamRoster(club, P.season || 1) : []).filter(x => x && /portiere/i.test(x.role || '')).map(x => x.name);
    const regola = typeof portieri3012 === 'function' ? portieri3012(club.c, club.c).casa : null;
    return { g: G.gk3012 || null, rosa, regola, c: club.c, corpi: G.corpi | 0 }; });
  if (process.env.CPM_FOTO) { fs.mkdirSync(process.env.CPM_FOTO, { recursive: true }); await page.screenshot({ path: `${process.env.CPM_FOTO}/spogliatoio-portiere-${rosso ? 'rosso' : 'verde'}.png` }); }
  await ctx.close(); return { ...r, arriva, err };
}
const vicini = (a, b) => { if (!a || !b) return false; const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const x = p(a), y = p(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]) < 40; };
try {
  const v = await festa(false), r = await festa(true);
  const mv = (v.g && v.g.maglie) || [], gk = mv.filter(m => m[2]), mov = mv.filter(m => !m[2]);
  console.log(`  verde: corpi ${v.corpi} · regola ${v.regola} · club ${v.c} · portieri della rosa ${v.rosa.join(', ')} · vestiti ${JSON.stringify(mv)}`);
  ok('festa', v.arriva && !v.err.length, `la festa dello spogliatoio si apre coi corpi${v.err.length ? ' · ' + v.err[0] : ''}`);
  ok('chi', gk.length >= 1 && gk.every(m => v.rosa.includes(m[0])) && !gk.some(m => m[0] === 'eroe') && mov.every(m => !v.rosa.includes(m[0])), `col kit da portiere: ${gk.map(m => m[0]).join(', ') || 'nessuno'} (portieri della rosa: ${v.rosa.join(', ')})`);
  ok('colore', gk.length >= 1 && gk.every(m => vicini(m[1], v.regola)) && mov.length > 0 && mov.every(m => !vicini(m[1], v.regola)), `maglia vestita del portiere ${gk.map(m => m[1]).join(', ')} contro la regola ${v.regola}; compagni ${[...new Set(mov.map(m => m[1]))].join(', ')}`);
  const rm = (r.g && r.g.maglie) || [], rgk = rm.filter(m => r.rosa.includes(m[0]));
  console.log(`  rosso: vestiti ${JSON.stringify(rm)}`);
  ok('rosso', r.arriva && rgk.length >= 1 && rgk.every(m => !m[2] && !vicini(m[1], v.regola)), `col rosso il portiere ${rgk.map(m => m[0] + ' ' + m[1]).join(', ') || 'assente'} torna nella maglia dei compagni`);
} catch (e) { ko.push('sonda'); console.log('  ✗ errore della sonda: ' + String(e && e.message || e).slice(0, 300)); }
await b.close(); srv.close(); console.log(ko.length ? `FAIL ${ko.join()}` : 'PASS il portiere dello spogliatoio veste da portiere'); process.exit(ko.length ? 1 : 0);
