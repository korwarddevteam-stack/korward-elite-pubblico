#!/usr/bin/env node
/* [giro 3449 · PO-3676] GUARDIANO salto-passo-3449 — il passo di «Vai al prossimo momento» dura quanto deve durare.
   L'effetto che aspetta il passo dopo gira a ogni ridisegno: prima del giro ogni ridisegno faceva ripartire l'attesa da capo.
   Sul gioco vero (?cpmtest=1), da professionista: si preme il tasto e durante la corsa la pagina riceve un ridisegno ogni ~100 ms
   (__CPM_CAREER.patch senza cambiare niente), cioe' quello che fanno sul telefono contatori, avvisi e salvataggi.
   Si legge __CPM_P3449 = [passo, ora] e si guarda la distanza fra un passo e il successivo.
   VERDE: mediana <= 360 ms, almeno 12 passi, le settimane avanzano, nessun errore di pagina.
   ROSSO window.__CPM_NO_G3449: con gli stessi ridisegni la mediana supera il verde di almeno 80 ms (o i passi non arrivano: misurato, con un ridisegno ogni 100 ms la corsa di prima non faceva nemmeno un passo).
   Uscita 0 solo se il verde passa E il rosso viene bocciato. Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium npm run salto-passo-3449 */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const fails = []; const ok = (c, m) => { if (!c) fails.push(m); console.log((c ? '  ✓ ' : '  ✗ ') + m); };
const ALA = { id: 'ala', n: 'FC Alanya', a: 'ALA', p: 62, c: '#f97316', c2: '#15803d', nat: '🇹🇷', lg: 'Liga Anatolica' };
const s = 64, PL = { name: 'Guardiano Passo', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 3, week: 5, weekLived: false, age: 21, ovr: s, tutorialDone: true, position: 'ATT',
  club: ALA, stats: { 'velocità': s, tecnica: s, fisico: s, 'mentalità': s, tiro: s, passaggio: s, dribbling: s, posizionamento: s },
  form: 65, morale: 65, fatigue: 10, coachTrust: 70, popularity: 30, contract: { duration: 3, wage: 3000, expiresAtSeason: 6 }, matchHistory: [], bankBalance: 60000, u18Seasons: 1,
  history: [], worldMemory: [], rival: null, totalMatches: 50, totalGoals: 12, log: [], campDone: true, presidentModalSeason: 3, jerseyNumSeason: 3, drawSeen: 3, mercatoSeen: 3, presentSeason: 3, proSeason: 3, hasAgent: false, agent: null };
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function corsa(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 900 } }); await installCdnRoutes(page);
  const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([pl, f]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (f) window.__CPM_NO_G3449 = 1; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: pl })); }, [PL, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 25000 }); await sleep(800);
  await page.evaluate(() => { window.__CPM_CAREER.resolveOpening(); }); await sleep(700);
  await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.chiudi163(); } catch (e) {} window.__CPM_P3449 = []; }); await sleep(500);
  let premuto = false; try { await page.click('[data-cpm="salta163-tasto"]', { timeout: 8000 }); await sleep(450); await page.click('[data-cpm="salta163-vai"]', { timeout: 5000 }); premuto = true; } catch (e) {}
  if (premuto) await page.evaluate(() => { window.__RID = setInterval(() => { try { window.__CPM_CAREER.patch({}); } catch (e) { window.__RIDE = String(e); } }, 100); });
  const t0 = Date.now(); while (premuto && Date.now() - t0 < 12000) { const st = await page.evaluate(() => { const e = document.querySelector('[data-cpm="salta163"]'); return e ? e.getAttribute('data-salta163') : 'x'; }); if (st !== 'corsa') break; await sleep(300); }
  const r = await page.evaluate(() => { clearInterval(window.__RID); const P = window.__CPM_P3449 || [], D = []; for (let i = 1; i < P.length; i++) if (P[i][0] === P[i - 1][0] + 1) D.push(P[i][1] - P[i - 1][1]); D.sort((a, b) => a - b); let w = null; try { const p = window.__CPM_CAREER.snapshot(); w = [p.season, p.week]; } catch (e) {} return { n: D.length, med: D[D.length >> 1] || 0, p25: D[D.length >> 2] || 0, w, rid: window.__RIDE || null, motivo: ((window.__CPM_SALTA153 || [])[0] || {}).motivo }; });
  await page.close(); return { premuto, errors, ...r };
}
try {
  const [v, r] = [await corsa(false), await corsa(true)];
  console.log('VERDE', JSON.stringify(v)); console.log('ROSSO', JSON.stringify(r));
  ok(v.premuto && !v.rid && !r.rid, 'tasto premuto e ridisegni partiti');
  ok(v.n >= 12, `verde: almeno 12 passi misurati (${v.n})`);
  ok(v.med > 0 && v.med <= 360, `verde: passo mediano ${v.med} ms (<= 360)`);
  ok(!!v.w && (v.w[0] > 3 || v.w[1] > 5), `verde: le settimane avanzano (${JSON.stringify(v.w)})`);
  ok(!v.errors.length, `verde: nessun errore di pagina ${v.errors[0] || ''}`);
  ok(r.premuto && (r.n < 12 || r.med >= v.med + 80), `rosso bocciato: ${r.n} passi, mediana ${r.med} ms`);
} finally { await browser.close(); srv.close(); }
console.log(fails.length ? `\nROSSO salto-passo-3449: ${fails.length} — ${fails[0]}` : '\nVERDE salto-passo-3449'); process.exit(fails.length ? 1 : 0);
