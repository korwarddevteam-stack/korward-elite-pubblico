/* [giro 2423] guardiano: la telecronaca ricorda la storia dell'eroe (storia2423, src/15).
   A  i fatti: con carriere sintetiche il commento d'apertura dice il fatto vero (ex squadra, rientro, traguardo, digiuno, gol di fila,
      serie di risultati utili) e al gol dell'eroe la voce dice cio' che quel gol cambia; nessun fatto = nessuna riga.
   B  partita vera dalla carriera (save-190 con 5 partite senza gol in coda): dopo il fischio d'inizio il commento tecnico dice
      «non segna da 5 partite». Rosso window.__CPM_NO_G2423: nessuna riga di storia. */
import fs from 'fs';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const fail = []; const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
async function braccio(rosso) {
  const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  const sv = JSON.parse(JSON.stringify(save)); const pl = sv.player; pl.name = 'Marco Ferri'; pl.goals = 3; pl.matches = 8;
  const mh = (n, g, o) => ({ season: pl.season, week: n, opponent: o, homeScore: 0, awayScore: 1, goals: g, assists: 0, rating: 6, won: false, drew: false, isHome: true });
  pl.matchHistory = [mh(30, 1, 'FC Prova Uno'), mh(31, 0, 'FC Prova Due'), mh(32, 0, 'FC Prova Tre'), mh(33, 0, 'FC Prova Quattro'), mh(34, 0, 'FC Prova Cinque'), mh(35, 0, 'FC Prova Sei')];
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; window.__CPM_REC = true; if (r) { window.__CPM_NO_G2423 = 1; window.__CPM_NO_G2425 = 1; window.__CPM_NO_G2426 = 1; } localStorage.setItem('cpm-match-speed', '2');
    if (!sessionStorage.getItem('g2423')) { sessionStorage.setItem('g2423', '1'); localStorage.setItem('cpm-v3', JSON.stringify(s)); } }, [sv, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER && typeof window.storia2423 === 'function', null, { timeout: 30000 }); await sleep(1000);
  /* A: fatti sintetici */
  const A = await page.evaluate(() => {
    const club = { id: 'c1', n: 'FC Arancio' }, opp = { id: 'c9', n: 'FC Vecchio' };
    const m = (g, x) => ({ season: 3, week: 1, opponent: 'FC Altro', goals: g, assists: 0, rating: 6.5, won: false, drew: false, ...(x || {}) });
    const base = { name: 'Marco Ferri', proStatus: 'pro', season: 3, week: 10, club, goals: 2, assists: 0, matches: 6, totalGoals: 40, totalAssists: 3, totalMatches: 80 };
    const C = {
      ex: { ...base, history: [{ club: 'FC Vecchio', clubId: 'c9', goals: 12, assists: 4, matches: 40 }], matchHistory: [m(0)] },
      rientro: { ...base, matchHistory: [m(1), m(0, { injured: true }), m(0, { injured: true }), m(0, { injured: true })] },
      trag: { ...base, totalGoals: 49, matchHistory: [m(0)] },
      digiuno: { ...base, matchHistory: [m(1, { opponent: 'FC Primo' }), m(0), m(0), m(0), m(0), m(0)] },
      striscia: { ...base, matchHistory: [m(0), m(1), m(2), m(1)] },
      serie: { ...base, matchHistory: [m(0, { won: true }), m(0, { drew: true }), m(0, { won: true }), m(0, { won: true }), m(0, { drew: true })] },
      niente: { ...base, totalGoals: 41, matchHistory: [m(0, { won: false })] } };
    const out = {}; for (const [k, P] of Object.entries(C)) { const s = window.storia2423(P, opp, 'career'); out[k] = s ? { pre: s.pre, k: s.k, g1: s.gol(1) } : null; }
    /* D [giro 2426] record stagionale vicino (Deutsche Liga 2: 31 gol): a 30 lo dice e al gol lo eguaglia; mai in coppa */
    const rc = { ...base, club: { id: 'c1', n: 'FC Arancio', lg: 'Deutsche Liga 2' }, matchHistory: [m(10), m(10), m(10)] };
    const sR = window.storia2423(rc, opp, 'career'), sC = window.storia2423(rc, opp, 'cup');
    out.rec = sR ? { pre: sR.pre, g1: sR.gol(1), g2: sR.gol(2) } : null; out.recCup = sC && /record/i.test(sC.pre) ? sC.pre : null;
    /* C [giro 2425] l'intervallo: almeno tre forme su dodici giocatori, una sola col rosso */
    out.int2425 = [...new Set(['A','B','C','D','E','F','G','H','I','L','M','N'].map(x => window.intervallo2425({ name: 'Giocatore ' + x, season: 2, week: 7 })))].length;
    return out; });
  /* B: partita vera */
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 90000 }).catch(() => {});
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 2423, policy: 'seeded', tickMs: 150 }));
  const t0 = Date.now(); let B = [], clk = 0;
  while (Date.now() - t0 < 300000) { const r = await page.evaluate(() => ({ s: window.__CPM_STORIA2423 || [], c: window.__CPM_CLOCK ? window.__CPM_CLOCK() : 0 })); B = r.s; clk = r.c; if (B.length || clk >= 30) break; await sleep(1000); }
  await page.close(); return { A, B, clk };
}
const V = await braccio(false), R = await braccio(true);
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
const a = V.A, want = { ex: /contro la sua ex squadra: 12 gol e 4 assist in 40 presenze/, rientro: /torna in campo dopo l'infortunio: 3 partite saltate/, trag: /a 1 gol dai 50 in carriera/, digiuno: /non segna da 5 partite: l'ultimo contro FC Primo/, striscia: /da 3 partite di fila in gol/, serie: /Risultati utili di fila .*: 5\./ };
for (const [k, re] of Object.entries(want)) if (!a[k] || !re.test(a[k].pre)) fail.push(`A ${k}: «${a[k] && a[k].pre}»`);
const g1 = { ex: /gol dell'ex/, rientro: /Al rientro/, trag: /Gol numero 50 in carriera/, digiuno: /Finisce il digiuno: .* non segnava da 5 partite/, striscia: /E sono 4 partite di fila in gol/ };
for (const [k, re] of Object.entries(g1)) if (!a[k] || !re.test(a[k].g1 || '')) fail.push(`A gol ${k}: «${a[k] && a[k].g1}»`);
if (a.niente) fail.push('A: senza fatti non deve uscire niente («' + a.niente.pre + '»)');
if (!(a.rec && /30 gol in campionato: il record stagionale è 31, di Lukas Steinbach/.test(a.rec.pre) && /eguagliato: 31/.test(a.rec.g1) && /battuto: 32/.test(a.rec.g2))) fail.push('D record: ' + JSON.stringify(a.rec));
if (a.recCup) fail.push('D: il record di campionato detto in coppa «' + a.recCup + '»');
if (V.A.int2425 < 3) fail.push('C: intervallo in ' + V.A.int2425 + ' forme su 12 giocatori (servono almeno 3)');
if (R.A.int2425 !== 1) fail.push('C rosso: senza il giro 2425 l\'intervallo ha una forma sola, misurate ' + R.A.int2425);
if (!(V.B.length && /non segna da 5 partite/.test(V.B[0].t))) fail.push('B: nella partita vera nessuna riga «non segna da 5 partite» (clock ' + V.clk + ')');
if (R.B.length || Object.entries(R.A).some(([k, x]) => k !== 'int2425' && k !== 'recCup' && x)) fail.push('rosso: senza il giro 2423 non deve uscire nessuna riga di storia');
await br.close(); srv.close();
if (fail.length) { console.log('ROSSO\n' + fail.join('\n')); process.exit(1); } console.log('VERDE storia-2423');
