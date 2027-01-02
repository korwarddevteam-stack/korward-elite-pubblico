#!/usr/bin/env node
/* Guardiano nazionale-risultati-4159 (giri 4159 e 4160 · PO-4386 e PO-4387, Antonio 02/01 con due foto: «Cavolate in conferenza e risultati sballati, con il
   Portogallo abbiamo perso»). La situazione della foto: 12 vittorie di fila col club, Coppa delle Nazioni persa 0-1 col Portogallo e vinta
   2-1 con la Spagna (le due gare passano dalla regola vera, __CPM_CAREER.natCupNext).
     A · scheda Nazionale: «0–1» e «2–1» accanto agli avversari; una gara vecchia senza punteggio lo riprende dalla storia, e se non c'e'
         nemmeno li' non mostra nessun numero; nessuna soglia dei «7 punti».
     B · dopo la gara della Nazionale i fatti di serie vengono dalla Nazionale (qui: nessuna serie) in tutti i contesti; quattro vittorie
         vere in Nazionale danno «4»; dopo la gara del club le sue 13 restano.
   ROSSO (__CPM_NO_G4159 e __CPM_NO_G4160): entrambi i difetti devono ricomparire, o il guardiano e' cieco. CPM_FOTO=1 salva le schermate in out/4159. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const S = 11, club = { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 95, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' };
const mh = Array.from({ length: 12 }, (_, i) => ({ season: S, week: 25 + i, opponent: 'Club ' + i, homeScore: 2, awayScore: 0, goals: 1, assists: 0, rating: 7.4, won: true, drew: false, isHome: true }));
const nh = (opp, hs, as, x = {}) => ({ season: S, week: 39, comp: 'Coppa delle Nazioni', opp, hs, as, won: hs > as, drew: hs === as, goals: 0, assists: 0, rating: 6.4, ...x });
const SAVE = { phase: 'career', player: { name: 'Marco Prova', nation: 'Italia', avatarId: 7, position: 'Attaccante', proStatus: 'pro', proSeason: 2, season: S, week: 39, weekLived: true, age: 28, ovr: 92, tutorialDone: true, club,
  goals: 30, assists: 8, matches: 34, matchHistory: mh, nationalCaps: 42, nationalGoals: 20, natHistory: [nh('Portogallo', 0, 1)],
  stats: { 'velocità': 90, tecnica: 90, fisico: 88, 'mentalità': 90, tiro: 92, passaggio: 88, dribbling: 90, posizionamento: 92 }, form: 80, morale: 80, fatigue: 10, contract: { duration: 4, wage: 90000, expiresAtSeason: 15 } } };
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(), OUT = new URL('./out/4159/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
async function giro(rosso) {
  const page = await (await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2, serviceWorkers: 'block' })).newPage(), err = []; page.on('pageerror', e => err.push(e.message)); await installCdnRoutes(page);
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G4159 = window.__CPM_NO_G4160 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [SAVE, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  const scheda = async (matches, hist, foto) => {
    await page.evaluate(([matches, hist, S]) => { const C = window.__CPM_CAREER; C.dismiss();
      let q = { active: true, opponents: ['Portogallo', 'Spagna', 'Olanda'], matchIdx: 0, pts: 0, matches: [], done: false, season: S };
      if (matches) q = { ...q, matches, matchIdx: matches.length, pts: 3 }; else for (const [o, h, a] of [['Portogallo', 0, 1], ['Spagna', 2, 1]]) q = C.natCupNext(q, { opponent: o, homeScore: h, awayScore: a, won: h > a, drew: h === a });
      C.patch({ nationsCupQueue: q, euroMondiale: null, natHistory: hist, convocazioni848: { tornei: ['Coppa delle Nazioni|' + S] }, viste4026: ['Coppa delle Nazioni|' + S] }); C.goTab('nazionale'); }, [matches, hist, S]);
    await sleep(1300);
    const o = await page.evaluate(() => { const r = o => { const s = [...document.querySelectorAll('span')].find(x => !x.children.length && x.textContent === 'Italia vs ' + o); if (!s) return 'riga assente'; s.scrollIntoView({ block: 'center' }); return (s.nextElementSibling?.textContent || '').trim(); };
      return { por: r('Portogallo'), spa: r('Spagna'), sette: /Trofeo con 7/.test(document.getElementById('root').textContent) }; });
    if (foto) { await sleep(300); await page.screenshot({ path: `${OUT}${rosso ? 'rosso' : 'verde'}-${foto}.png` }); } return o; };
  const H = [nh('Portogallo', 0, 1), nh('Spagna', 2, 1)];
  const A = await scheda(null, H, 'scheda');
  const V = await scheda([{ opp: 'Portogallo', won: false, drew: false }, { opp: 'Spagna', won: true, drew: false }], [nh('Portogallo', 0, 1)], 'vecchia');
  const B = await page.evaluate(([S, H, N]) => { const p0 = { ...window.__CPM_CAREER.snapshot(), season: S }, o = {}, R = (c, x = {}) => ({ opponent: 'Spagna', homeScore: 2, awayScore: 1, won: true, drew: false, goals: 1, assists: 0, rating: 7, isHome: true, context: c, ...x });
    const serie = (p, r) => { const n = fatti183(p, r, '')._n4078 || {}; return JSON.stringify({ v: n.serieV || 0, g: n.serieGol || 0 }); };
    for (const c of ['national', 'nationsCup', 'euroMondiale_qualif', 'euroMondiale_group', 'euroMondiale_ko']) { o[c] = serie({ ...p0, natHistory: H }, R(c)); }
    o.quattro = serie({ ...p0, natHistory: N }, R('nationsCup')); o.club = serie(p0, R('career', { opponent: 'FC Nuovo' }));
    /* le domande che uscirebbero davvero, su 60 nomi diversi */
    const u = new Set(); let num = 0; for (let i = 0; i < 60; i++) { const d = intervista183({ ...p0, name: 'Prova ' + i, natHistory: H, ivMem183: null }, null, R('nationsCup')); if (d.si) { u.add(d.q.q); if (/\b1[23] (vittorie|partite)|vittorie di fila/.test(d.q.q)) num++; } }
    o.pre = [...fattiPre4078({ ...p0, natHistory: H.slice(0, 1) }, { type: 'nationsCup', opponentName: 'Spagna' }, null).F].filter(k => /^(serie|dopo|digiuno)/.test(k)).join(); o.num = num; o.domande = [...u]; 
    o.tutte = ['win', 'draw', 'loss'].map(k => { const r = R('nationsCup', k === 'win' ? {} : k === 'draw' ? { won: false, drew: true, homeScore: 1 } : { won: false, homeScore: 0, goals: 0, rating: 5.9 }), P = poolPost183({ ...p0, natHistory: H.slice(0, 1), ivMem183: null }, r, '🏳️ Nazionale'); return { k, A: P.tierA.map(q => q.q), B: P.tierB.map(q => q.q), C: P.tierC.map(q => q.q) }; }); return o; },
  [S, H.slice(0, 1), [1, 2, 3].map(i => nh('Naz ' + i, 2, 0, { goals: 0 }))]);
  await page.close(); return { A, V, B, err };
}
const giudica = o => { const m = [], z = '{"v":0,"g":0}';
  if (o.A.por !== '0–1' || o.A.spa !== '2–1') m.push(`punteggi «${o.A.por}» e «${o.A.spa}» (attesi 0–1 e 2–1)`); if (o.A.sette) m.push('soglia dei 7 punti');
  if (o.V.por !== '0–1') m.push(`gara vecchia non ripresa dalla storia: «${o.V.por}»`); if (o.V.spa !== '') m.push(`punteggio inventato: «${o.V.spa}»`);
  for (const c of ['national', 'nationsCup', 'euroMondiale_qualif', 'euroMondiale_group', 'euroMondiale_ko']) if (o.B[c] !== z) m.push(`${c}: serie ${o.B[c]}`);
  const fuori = o.B.tutte.flatMap(t => [...t.A, ...t.B, ...t.C]).filter(q => /stagion|mercato|torni al club|settimana/i.test(q)); if (fuori.length) m.push(`${fuori.length} domande del club dopo la Nazionale («${fuori[0]}»)`);
  for (const t of o.B.tutte) if (t.A.length + t.B.length + t.C.length < 5) m.push(`restano solo ${t.A.length + t.B.length + t.C.length} domande dopo ${t.k}`);
  if (o.B.num) m.push(`${o.B.num} domande su 60 con la serie del club`); if (o.B.pre !== 'dopoS') m.push(`prima della gara: «${o.B.pre}» (atteso dopoS)`);
  return m; };
const v = await giro(false), r = await giro(true); await b.close(); srv.close();
if (process.env.CPM_ELENCO) fs.writeFileSync(OUT + 'domande.json', JSON.stringify(v.B.tutte, null, 1));
const mv = giudica(v), mr = giudica(r); if (v.B.quattro !== '{"v":4,"g":0}') mv.push('quattro vittorie vere in Nazionale: ' + v.B.quattro); if (v.B.club !== '{"v":13,"g":13}') mv.push('serie del club: ' + v.B.club);
if (v.err.length) mv.push('errori di pagina: ' + v.err[0]);
console.log('braccio verde: ' + (mv.join(' · ') || 'nessun difetto') + '\nbraccio rosso: ' + (mr.join(' · ') || 'nessun difetto'));
const cieco = !mr.some(x => /punteggi/.test(x)) || !mr.some(x => /serie/.test(x)), ok = !mv.length && !cieco;
console.log(`nazionale-risultati-4159: ${ok ? 'VERDE' : 'ROSSO' + (cieco ? ' (guardiano cieco)' : '')}`); process.exit(ok ? 0 : 1);
