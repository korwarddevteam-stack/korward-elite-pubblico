#!/usr/bin/env node
/* [giro 3193 · PO-3420, Antonio 28/12 «Nella partita 2D è uscito un messaggio uno a zero ma era il gol del 4 a 0»] GUARDIANO.
   1) FRASI: i cori di ogni lega non dicono mai un risultato, e le frasi che nominano vantaggio, pareggio o rimonta passano (__CPM_PUO3193) solo coi punteggi in cui sono vere.
   2) PARTITE VERE, club in casa, club fuori e Nazionale (qualificazione): il banco cambia il punteggio ogni 4 secondi (4-0, 0-4, 3-1, 1-1, 1-2, 2-0 ...) e l'eroe segna; ogni riga di cronaca, coro, consiglio
      del mister e scheda a schermo si confronta col tabellone di quell'istante. I risultati in cifre si leggono in ordine casa-trasferta.
   ROSSO --rosso (__CPM_NO_G3193): le frasi false tornano a passare.  Uso: npm run punteggio-3193 [CPM_RIGHE=1 stampa ogni riga che parla di punteggio] */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso'), RIGHE = process.env.CPM_RIGHE;
/* regole del banco, scritte a parte da quelle del gioco: h = gol nostri, a = loro */
const VERO = [
  [/uno a zero/i, (h, a) => h + a === 1], [/sotto di un gol/i, (h, a) => a - h === 1], [/sotto di due/i, (h, a) => a - h === 2], [/due gol di vantaggio|sul doppio vantaggio/i, (h, a) => h - a === 2],
  [/un gol di vantaggio/i, (h, a) => h - a === 1], [/raddoppio/i, (h, a) => h === 2 || a === 2], [/la sblocc|sbloccare/i, (h, a) => h + a === 0],
  [/(siamo|squadra) in vantaggio|difende il vantaggio|gestire il vantaggio/i, (h, a) => h > a], [/un gol e torniamo|ricerca del pareggio|serve il pareggio/i, (h, a) => a - h === 1],
  [/sul pari\b|siamo pari/i, (h, a) => h === a], [/accorciamo/i, (h, a) => h < a]];
const falsa = (t, h, a) => { const r = VERO.find(([r, ok]) => r.test(t) && !ok(h, a)); return r ? String(r[0]) : null; };
const guai = [], nong = []; const srv = await startServer(), port = srv.address().port, b = await launchBrowser();
const sorg = fs.readdirSync(new URL('../../src/', import.meta.url)).filter(f => /^08-/.test(f)).map(f => fs.readFileSync(new URL('../../src/' + f, import.meta.url), 'utf8')).join('\n');
const cori = sorg.slice(sorg.indexOf('const CROWD_CHANTS={'), sorg.indexOf('const CROWD_CHANTS={') + 16000).split('\n').map(r => r.replace(/\/\*.*?\*\//g, '')).filter(r => /^\s*(goal|winning|comeback|losing|near_miss|away_goal|urgenza)\s*:/.test(r));
if (cori.length < 7) nong.push('cori non trovati nel sorgente'); cori.forEach(r => { const m = /\b(uno|due|tre|quattro) a (zero|uno|due|tre)\b|\b\d ?- ?\d\b/i.exec(r); if (m) guai.push('un coro dice un risultato: ' + m[0]); });
const TAB = [['Uno a zero: palla al centro.', 1, 0], ['Siamo sotto di un gol, su la testa.', 0, 1], ['La squadra spinge alla ricerca del pareggio.', 1, 2], ['Serve un gol per sbloccare la partita.', 0, 0], ['Siamo in vantaggio, gestite il pallone.', 3, 1], ['Un gol e torniamo in partita.', 0, 1]];
const PUNTI = [[4, 0], [0, 4], [3, 1], [1, 1], [1, 2], [2, 0], [0, 1], [1, 0], [0, 0], [2, 2], [4, 1]];
const legge = f => JSON.parse(fs.readFileSync(new URL('./fixtures/' + f, import.meta.url)));
const A = (() => { const j = legge('save-1540-partita-chiave.json'); const s = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j }; s.player.coachPactSeason = s.player.season; s.player.tutorialDone = true; return s; })();
{ const m = A.player.calendar.find(m => !m.played); m.played = true; m.result = { homeScore: 1, awayScore: 0, won: true, drew: false }; A.player.week = A.player.calendar.find(m => !m.played).week; A.player.weekLived = true; } /* si salta la trasferta: la prossima e' in casa */
const BB = legge('save-190-s12-ovr93.json'), ordini = new Set(); let cifre = 0, tab = 0;
/* carriera sintetica del giro 768: da li' si arriva alla prima qualificazione della Nazionale */
const NAZ = () => {
  const lg = CLUBS.filter(c => c.lg === 'Premier Division' && !c.isU18).slice(0, 18); const me = lg[0]; const season = 4, week = 8;
  const cal = generateSeasonCalendar(me, lg, 4242 + season).map(m => m.week < week ? { ...m, played: true, result: { homeScore: 2, awayScore: 1, won: true, drew: false } } : m);
  const p = { name: 'Test Estate', nation: 'Italia', avatarId: 0, proStatus: 'pro', season, week, weekLived: true, age: 27, ovr: 92, tutorialDone: true, hasAgent: true, bankBalance: 50000, popularity: 60, coachTrust: 80, position: 'Attaccante',
    nationalCaps: 12, stats: { 'velocità': 92, tecnica: 92, fisico: 92, 'mentalità': 92, tiro: 92, passaggio: 92, dribbling: 92, posizionamento: 92 }, club: me, calendar: cal, matchHistory: [], worldMemory: [], contract: { duration: 3, wage: 150000, expiresAtSeason: season + 3 }, log: [], leagueOverrides: {},
    cup: { active: false, eliminated: true, results: [], season }, euroMondiale: null, nationsCupQueue: null };
  p.standings = rebuildStandingsFromCalendar(p); return { phase: 'career', player: p }; };
for (const [nome, save] of [['club in casa', A], ['club fuori', BB], ['Nazionale', null]]) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  page.on('pageerror', e => guai.push(nome + ' errore: ' + String(e.message).slice(0, 140)));
  await page.addInitScript(o => { window.__CPM_GLB = false; window.__CPM_REC = true; if (o.r) window.__CPM_NO_G3193 = true; if (o.s && !localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: save, r: ROSSO });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1000);
  if (!save) { const s = await page.evaluate(NAZ); await page.evaluate(s => localStorage.setItem('cpm-v3', JSON.stringify(s)), s); await page.addInitScript(() => { window.__CPM_SIM_NAT = 1; }); await page.reload({ waitUntil: 'load' }); await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1000); }
  if (!tab) { const R = await page.evaluate(([T, P]) => T.map(([t]) => P.map(([h, a]) => window.__CPM_PUO3193(t, { home: h, away: a }))), [TAB, PUNTI]);
    TAB.forEach(([t], i) => PUNTI.forEach(([h, a], k) => { tab++; const f = falsa(t, h, a); if (R[i][k] && f) guai.push(`frase falsa ammessa sul ${h}-${a}: «${t}»`); }));
    TAB.forEach(([t, h, a]) => { if (falsa(t, h, a)) nong.push('regola del banco sbagliata: ' + t); }); }
  if (ROSSO) { await ctx.close(); break; } /* il rosso si giudica sulle frasi: le partite non servono */
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1200); await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} });
  if (save) for (let i = 0; i < 40 && !await page.evaluate(() => typeof window.__CPM_SALTA297 === 'function'); i++) { await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} try { window.__CPM_CAREER.playMatch(); } catch (e) {} }); await sleep(1500); }
  else { for (let i = 0; i < 40; i++) { if (await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(), e = p.euroMondiale; return !!e && e.active && !e.done && e.phase === 'qualificazioni' && p.week >= 9; })) break; await page.evaluate(() => { const C = window.__CPM_CAREER; try { C.step(); C.dismiss(); } catch (e) {} }); await sleep(600); }
    await page.evaluate(() => { window.__CPM_SIM_NAT = 0; const C = window.__CPM_CAREER; C.dismiss(); C.step(); }); await sleep(800); await page.evaluate(() => window.__CPM_CAREER.apriNaz55());
    for (let i = 0; i < 60 && !await page.evaluate(() => typeof window.__CPM_AUTOPLAY === 'function'); i++) { try { await page.locator('[data-cpm="festa942"]').click({ timeout: 800 }); } catch (e) {} await sleep(500); } }
  await page.waitForFunction(() => window.__CPM_SCORE && window.__CPM_PHASE && window.__CPM_SALTA297, null, { timeout: 40000 });
  await page.evaluate(P => { window.__CPM_FORCE_OUTCOME = 'success'; const L = window.__R3193 = []; let i = 0, salto = 0; const st = []; const S = () => { const s = window.__CPM_SCORE(); return [s.home, s.away]; };
    const segna = (k, t) => { const o = performance.now(); if (String(t).trim() && !L.some(x => x.t === t && x.k === k && o - x.o < 6000)) L.push({ k, t: String(t).slice(0, 220), s: S(), o, dopo: o - salto, min: window.__CPM_CLOCK ? window.__CPM_CLOCK() : 0 }); };
    const C = window.__CPM_CRO802 = window.__CPM_CRO802 || []; const push = C.push.bind(C); C.push = r => { segna('cronaca', r.txt); return push(r); };
    /* chi e' a sinistra nella barra: letto quando i due gol sono diversi */
    setInterval(() => { const m = /(\d+)\s*[-–]\s*(\d+)/.exec((document.querySelector('[data-cpm="barra"]')?.innerText || '').replace(/\n/g, ' ')), [h, a] = S(); if (m && h !== a) { if (+m[1] === h && +m[2] === a) window.__O3193 = true; else if (+m[1] === a && +m[2] === h) window.__O3193 = false; } }, 500);
    setInterval(() => { for (const s of ['coro', 'panchina', 'voci', 'enfasi811', 'scheda226', 'gol-173', 'testo3194']) document.querySelectorAll(`[data-cpm*="${s}"]`).forEach(e => { if (e.offsetParent) segna('schermo', e.innerText); }); }, 200);
    window.__CPM_AUTOPLAY(true, { seed: 11, policy: 'seeded', tickMs: 300 });
    setInterval(() => { if (window.__CPM_PHASE() !== 'playing') return; if (performance.now() - salto < 9000) return; salto = performance.now(); const [h, a] = P[i++ % P.length]; window.__CPM_SALTA297(window.__CPM_CLOCK(), h, a); }, 250); }, PUNTI);
  const t0 = Date.now(); while (Date.now() - t0 < 200000) { await sleep(1000); if (await page.evaluate(() => ['ended', 'ceremony'].includes(window.__CPM_PHASE())).catch(() => false)) break; }
  const casa = await page.evaluate(() => { const s = window.__CPM_SCORE(); return { L: window.__R3193, s, fine: window.__CPM_PHASE(), casa: window.__O3193 }; });
  const inCasa = casa.casa; if (inCasa == null) nong.push(nome + ': ordine del tabellone non letto'); else ordini.add(inCasa); let righe = 0;
  for (const r of casa.L) { if (r.dopo < 2500) continue; righe++; const [h, a] = r.s; const f = falsa(r.t, h, a); const m = /segna[^!]*! (\d+)-(\d+)\./.exec(r.t); let k = f;
    if (m) { cifre++; const d = [+m[1], +m[2]].join('-'); if (d !== (inCasa === false ? `${a}-${h}` : `${h}-${a}`)) k = `cifre ${d}`; }
    if (k) guai.push(`${nome} ${r.min}' sul ${h}-${a} (nostri-loro) ${r.k}: «${r.t.replace(/\s+/g, ' ').slice(0, 130)}» [${k}]`);
    if (RIGHE && /vantagg|rimont|paregg|sotto|sblocc|raddopp|pari\b|\d ?[-–] ?\d|vincen|perden|riapr|chius/i.test(r.t)) console.log(`   ${r.min}' ${h}-${a} ${r.k}: ${r.t.replace(/\s+/g, ' ').slice(0, 170)}`); }
  console.log(`  ${nome} (${inCasa ? 'a sinistra' : 'a destra'} nel tabellone): ${casa.L.length} righe, giudicate ${righe}, fase ${casa.fine}`); if (righe < 25) nong.push(`${nome}: solo ${righe} righe`); await ctx.close(); }
if (!ROSSO && ordini.size < 2) nong.push('serve una partita in casa e una fuori'); if (!ROSSO && cifre < 2) nong.push('righe di gol con le cifre: ' + cifre);
await b.close(); srv.close(); guai.forEach(g => console.log('  ' + g)); nong.forEach(g => console.log('  non giudicato: ' + g)); console.log(`  frasi per punteggio provate ${tab} · righe di gol con le cifre ${cifre}`);
const ok = !nong.length && (ROSSO ? guai.some(g => /frase falsa/.test(g)) : !guai.length);
console.log(`${ok ? '✅ PASS' : '❌ FAIL'} punteggio-3193 ${ROSSO ? 'ROSSO' + (ok ? ': le frasi false tornano a passare' : ' non cade') : 'VERDE' + (ok ? ': ogni frase dice il punteggio del tabellone' : '')}`); process.exit(ok ? 0 : 1);
