#!/usr/bin/env node
/* [giro 1101 · PO-1331] GUARDIANO salto-1101 — «Vai al prossimo momento» non si ferma piu' per la gara col rivale e per il primo
   match dopo l'infortunio (Antonio 21/12 «sicuramente toglierei il rivale … E quella dopo l'infortunio»).
   Legge la regola della corsa (posta165 con opt.corsa1060, hook __CPM_CAREER.posta165) sulla gara di questa settimana, con un
   salvataggio in cui l'avversario e' il club del rivale, poi con un rientro dall'infortunio. Il tasto «salienti» (senza opt) resta com'era.
   Rosso window.__CPM_NO_G1101: la corsa torna a fermarsi su entrambe. Uso: CPM_CHROME=/opt/pw-browsers/chromium node salto-1101.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const fails = []; const ok = (c, m) => { if (!c) fails.push(m); console.log((c ? '  ✓ ' : '  ✗ ') + m); };
const ALA = { id: 'ala', n: 'FC Alanya', a: 'ALA', p: 62, c: '#f97316', c2: '#15803d', nat: '🇹🇷', lg: 'Liga Anatolica' };
const AP = { campDone: true, presidentModalSeason: 3, jerseyNumSeason: 3, drawSeen: 3, mercatoSeen: 3, presentSeason: 3 };
const s = 64; const salva = { name: 'Guardiano Rivale', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 3, week: 10, weekLived: false, age: 21, ovr: s, tutorialDone: true, position: 'ATT',
  club: ALA, stats: { 'velocità': s, tecnica: s, fisico: s, 'mentalità': s, tiro: s, passaggio: s, dribbling: s, posizionamento: s },
  form: 65, morale: 65, fatigue: 10, coachTrust: 65, popularity: 30, contract: { duration: 3, wage: 3000, expiresAtSeason: 6 }, matchHistory: [], bankBalance: 20000, u18Seasons: 1,
  history: [], worldMemory: [], rival: null, totalMatches: 50, totalGoals: 12, log: [], hasAgent: true, agent: { name: 'Agente Prova', skill: 60 }, ...AP };
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function leggi(flag) {
  const page = await browser.newPage({ viewport: { width: 412, height: 900 } }); await installCdnRoutes(page);
  const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([pl, f]) => { window.__CPM_GLB = false; if (f) for (const x of f.split(',')) window[x] = 1; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: pl })); }, [salva, flag]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 25000 }); await sleep(800);
  const r = await page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot();
    const md = (p.calendar || []).find(m => m && !m.played && (m.week || 0) >= (p.week || 1)); if (!md) return null;
    const riv = { ...p, rival: { name: 'Rivale', club: { id: md.opponentId, n: md.opponentName } } };
    const inf = { ...p, injured: false, justRecovered: true, returnPenaltyWeeks: 2, matchHistory: [] };
    const q = { ...md, week: md.week }; const P = (x, o) => { try { return C.posta165(x, q, o); } catch (e) { return 'err:' + e.message; } };
    /* [giro 1102] ultime giornate: a meta' classifica senza niente in palio la corsa non si ferma; in lizza per l'Europa si' */
    const mf = (p.calendar || []).filter(m => m && (!m.type || m.type === 'league') && (m.week || 0) >= 37 && m.opponentId !== p.club.id)[0];
    const fin = (eroe) => { const ids = (p.standings || []).map(t => t.id); const altri = ids.filter(i => i !== p.club.id && i !== mf.opponentId);
      const pts = {}; [80, 72, 68, 65, 60, 58, 55, 54, 52, 49, 47, 45, 44, 40, 38, 35].forEach((v, i) => { if (altri[i]) pts[altri[i]] = v; }); pts[mf.opponentId] = 53; pts[p.club.id] = eroe;
      return { ...p, week: 37, standings: (p.standings || []).map(t => ({ ...t, pts: pts[t.id] != null ? pts[t.id] : 30, played: 34 })), calendar: (p.calendar || []).map(m => m && (!m.type || m.type === 'league') && (m.week || 0) < 37 ? { ...m, played: true } : m) }; };
    const fq = { ...mf };
    const finMeta = (() => { try { return C.posta165(fin(50), fq, { corsa1060: true }); } catch (e) { return 'err:' + e.message; } })();
    const finEuro = (() => { try { return C.posta165(fin(63), fq, { corsa1060: true }); } catch (e) { return 'err:' + e.message; } })();
    return { finMeta, finEuro, w: md.week, avv: md.opponentName, rivCorsa: P(riv, { corsa1060: true }), rivSal: P(riv), infCorsa: P(inf, { corsa1060: true }), infSal: P(inf) }; });
  await page.close(); return { r, errors };
}
try {
  const v = await leggi(null); const R = await leggi('__CPM_NO_G1101,__CPM_NO_G1102');
  console.log('  verde', JSON.stringify(v.r), '· rosso', JSON.stringify(R.r));
  ok(v.r && !v.errors.length, `verde: gara letta, nessun errore (${v.errors[0] || ''})`);
  if (v.r) { ok(!/rivale/i.test(v.r.rivCorsa || ''), `verde: la corsa non si ferma sul rivale («${v.r.rivCorsa}»)`);
    ok(!/infortunio/i.test(v.r.infCorsa || ''), `verde: la corsa non si ferma al primo match dopo l'infortunio («${v.r.infCorsa}»)`);
    ok(/rivale/i.test(v.r.rivSal || '') && /infortunio/i.test(v.r.infSal || ''), `verde: fuori dalla corsa le due poste restano («${v.r.rivSal}» · «${v.r.infSal}»)`); }
  ok(R.r && /rivale/i.test(R.r.rivCorsa || '') && /infortunio/i.test(R.r.infCorsa || ''), `rosso bocciato: col rosso la corsa si ferma su entrambe («${R.r && R.r.rivCorsa}» · «${R.r && R.r.infCorsa}»)`);
  if (v.r) { ok(!/ultime giornate|Finale di stagione/.test(v.r.finMeta || ''), `verde: ultime giornate a meta' classifica senza niente in palio, la corsa va avanti («${v.r.finMeta}»)`);
    ok(!!v.r.finEuro && !/^err/.test(v.r.finEuro), `verde: in lizza per l'Europa all'ultima la corsa si ferma («${v.r.finEuro}»)`); }
  ok(R.r && /ultime giornate|Finale di stagione/.test(R.r.finMeta || ''), `rosso bocciato: col rosso si ferma anche a meta' classifica («${R.r && R.r.finMeta}»)`);
} finally { await browser.close(); srv.close(); }
console.log(fails.length ? `❌ ROSSO — salto-1101: ${fails.join(' · ')}` : '✅ VERDE — salto-1101 (rivale e primo match dopo l\'infortunio non fermano la corsa, rosso bocciato)');
process.exit(fails.length ? 1 : 0);
