#!/usr/bin/env node
/* [giro 3456 · PO-3683] GUARDIANO salto-attese-3456 — «Vai al prossimo momento» non aspetta piu' del necessario, e aspetta quando serve.
   Gioco vero (?cpmtest=1), da professionista, sulla lista dei trasferimenti, dalla settimana 7.
   A · tempo: dalla settimana 8 alla 18 si misura quanto dura una settimana (mediana, orologio della pagina).
   B · offerta in ritardo: alla settimana 19 il mercato di gennaio apre l'offerta DOPO 600 ms. La corsa deve fermarsi alla 19 con l'offerta
       davanti, non una settimana dopo.
   VERDE: B vero e mediana almeno 120 ms sotto il rosso. ROSSO window.__CPM_NO_G3456 = passo di 220 ms (il tempo di prima).
   ROTTO window.__CPM_ROTTO3456 = passo corto SENZA attesa: B deve fallire (prova che B guarda davvero).
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium npm run salto-attese-3456 */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const fails = []; const ok = (c, m) => { if (!c) fails.push(m); console.log((c ? '  ✓ ' : '  ✗ ') + m); };
const ALA = { id: 'ala', n: 'FC Alanya', a: 'ALA', p: 62, c: '#f97316', c2: '#15803d', nat: '🇹🇷', lg: 'Liga Anatolica' };
const s = 64, PL = { name: 'Guardiano Attese', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 3, week: 7, transferListed: true, transferRequest: { pref: null }, weekLived: false, age: 21, ovr: s, tutorialDone: true, position: 'ATT',
  club: ALA, stats: { 'velocità': s, tecnica: s, fisico: s, 'mentalità': s, tiro: s, passaggio: s, dribbling: s, posizionamento: s },
  form: 65, morale: 65, fatigue: 10, coachTrust: 70, popularity: 30, contract: { duration: 3, wage: 3000, expiresAtSeason: 6 }, matchHistory: [], bankBalance: 60000, u18Seasons: 1,
  history: [], worldMemory: [], rival: null, totalMatches: 50, totalGoals: 12, log: [], campDone: true, presidentModalSeason: 3, jerseyNumSeason: 3, drawSeen: 3, mercatoSeen: 3, presentSeason: 3, proSeason: 3, hasAgent: false, agent: null };
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function corsa(flag) {
  const page = await browser.newPage({ viewport: { width: 412, height: 900 } }); await installCdnRoutes(page);
  const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([pl, f]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (f) window[f] = 1; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: pl })); }, [PL, flag]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 25000 }); await sleep(800);
  await page.evaluate(() => { window.__CPM_CAREER.resolveOpening(); window.__CPM_SALTA153 = []; window.__S = []; let u = 0;
    const f = () => { try { const w = window.__CPM_CAREER.snapshot().week; if (w !== u) { u = w; window.__S.push([w, performance.now()]); } } catch (e) {} requestAnimationFrame(f); }; f(); }); await sleep(700);
  const st = () => page.evaluate(() => { const e = document.querySelector('[data-cpm="salta163"]'); return e ? e.getAttribute('data-salta163') : 'x'; });
  const fermate = [], t0 = Date.now(); let w = 7;
  /* le fermate prima della 19 (partita chiave, saga…) si chiudono e si riparte: qui interessa solo il tempo di corsa e la 19 */
  while (Date.now() - t0 < 60000 && w < 19) {
    await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.chiudi163(); } catch (e) {} }); await sleep(350);
    const t = await page.$('[data-cpm="salta163-tasto"]');
    if (!t || await t.isDisabled().catch(() => true)) { await page.evaluate(() => { try { window.__CPM_CAREER.step(); } catch (e) {} }); await sleep(900); w = await page.evaluate(() => window.__CPM_CAREER.snapshot().week); continue; }
    const i0 = await page.evaluate(() => performance.now());
    try { await t.click({ timeout: 4000 }); await page.click('[data-cpm="salta163-vai"]', { timeout: 4000 }); } catch (e) { continue; }
    await sleep(100); while (Date.now() - t0 < 60000 && await st() === 'corsa') await sleep(80);
    const r = await page.evaluate(() => { const L = window.__CPM_SALTA153 || []; return { w: window.__CPM_CAREER.snapshot().week, m: (L[L.length - 1] || {}).motivo }; });
    fermate.push([i0, r.w, r.m]); w = r.w;
  }
  const S = await page.evaluate(() => window.__S), d = []; for (let i = 2; i < S.length; i++) if (S[i][0] === S[i - 1][0] + 1 && !fermate.some(f => f[0] > S[i - 1][1] && f[0] < S[i][1])) d.push(S[i][1] - S[i - 1][1]);
  d.sort((a, b) => a - b); await page.close();
  return { med: Math.round(d[d.length >> 1] || 0), n: d.length, fine: fermate[fermate.length - 1] || [], fermate: fermate.map(f => f[1] + ' ' + f[2]).join(', '), errors };
}
const [V, R, X] = await Promise.all([corsa(null), corsa('__CPM_NO_G3456'), corsa('__CPM_ROTTO3456')]);
for (const [n, q] of [['verde', V], ['rosso', R], ['rotto', X]]) console.log(`  ${n}: settimana ${q.med} ms (mediana di ${q.n}) · fermate: ${q.fermate}`);
ok(V.n >= 5 && R.n >= 5, 'A · settimane misurate a sufficienza nei due bracci');
ok(V.med > 0 && V.med <= R.med - 120, `A · una settimana dura meno di prima: ${V.med} ms contro ${R.med}`);
ok(V.fine[1] === 19 && V.fine[2] === 'mercato', `B · l'offerta che arriva dopo 600 ms ferma la corsa alla sua settimana (19): ${V.fine[1]} «${V.fine[2]}»`);
ok(!(X.fine[1] === 19 && X.fine[2] === 'mercato'), `B · senza l'attesa la prova se ne accorge: ${X.fine[1]} «${X.fine[2]}»`);
ok(!V.errors.length, 'nessun errore di pagina' + (V.errors.length ? ': ' + V.errors.join(' | ') : ''));
await browser.close(); srv.close(); console.log(fails.length ? 'FAIL: ' + fails.join(' · ') : 'PASS salto-attese-3456'); process.exit(fails.length ? 1 : 0);
