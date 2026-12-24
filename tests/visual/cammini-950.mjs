#!/usr/bin/env node
/* [giro 950 · PO-963 + PO-969, decisioni PO 14/12 21:04 «Resta nel palmarès, non nel club» e 21:36 «Riparte dal club nuovo»]
   GUARDIANO cammini-950 (rosso: CPM_ROSSO=1 → __CPM_NO_G950 = come il giro 725).
   Trasferimento nel mercato di gennaio (settimana 20) con la Coppa Nazionale viva in semifinale (2 vittorie) col club vecchio.
   E1 eroe agli ottavi europei col club vecchio, firma per un club in zona Europa → il cammino vecchio resta archiviato al club vecchio,
      col club nuovo ottavi della SUA coppa senza il girone del club vecchio; Coppa: niente gare del club vecchio nel cammino del nuovo
   E2 eroe eliminato nel girone col club vecchio, firma per lo stesso tipo di club → entra agli ottavi col club nuovo
   P1 PRESTITO: invariato (decisione 15/10 «Resta in coppa», campagna che segue del giro 725) */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';

const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s5w20.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port;
const ROSSO = process.env.CPM_ROSSO === '1';
const difetti = []; let visti = 0; const no = (k, m) => difetti.push(`[${k}] ${m}`);
const browser = await launchBrowser();
const ctx = await browser.newContext({ viewport: { width: 412, height: 915 } });
const page = await ctx.newPage(); await installCdnRoutes(page);
const err = []; page.on('pageerror', e => err.push(String(e && e.message || e).slice(0, 160)));
await page.addInitScript(([S, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G950 = 1; for (const k of Object.keys(S)) { try { localStorage.setItem(k, S[k]); } catch (e) {} }
  try { localStorage.removeItem('cpm-match-resume'); } catch (e) {} }, [save, ROSSO]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 }); await sleep(1200);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
await page.evaluate(() => window.__CPM_CAREER.dismiss());
const base = await page.evaluate(() => window.__CPM_CAREER.snapshot());

async function fineStagione({ pos, loanType, matches, primo }) {
  return page.evaluate(async ([pos, loanType, matches, base, primo]) => {
    const C = window.__CPM_CAREER; const sem = x => ({ id: x.id, n: x.n, a: x.a, p: x.p, c: x.c, c2: x.c2, nat: x.nat, lg: x.lg, isU18: false });
    const lega = CLUBS.filter(x => !x.isU18 && x.lg === 'Liga Anatolica').map(sem);
    const me = lega.find(x => x.id === 'ala'); const altri = lega.filter(x => x.id !== 'ala');
    const altri2 = primo ? [altri.find(x => x.id === primo), ...altri.filter(x => x.id !== primo)] : altri;
    const ord = [...altri2.slice(0, pos), me, ...altri2.slice(pos)];
    const st = ord.map((x, i) => ({ ...x, pts: 80 - 3 * i, played: 34, wins: 20 - i, draws: 0, losses: 14 + i, gf: 50 - i, ga: 30, gd: 20 - i }));
    const cal = (base.calendar || []).filter(m => m && (!m.type || m.type === 'league')).map(m => ({ ...m, played: true, result: m.result || { won: true, drew: false, homeScore: 1, awayScore: 0 } }));
    const or = CLUBS.filter(x => !x.isU18 && x.lg === 'Liga Oranje').map(sem).sort((a, b) => a.p - b.p);
    const loan = loanType ? { ...(base.loan || {}), parentClubId: or[0].id, parentClub: { ...or[0] }, type: loanType, untilSeason: base.season + 1, minMatches: 10 } : null;
    C.patch({ club: { ...me, transferType: loanType || 'trasferimento definitivo' }, loan, standings: st, clubPrestigeShifts: {}, week: 38, season: base.season, calendar: cal, euro: null,
      cup: { ...(base.cup || {}), champion: false, active: false }, contract: { ...(base.contract || {}), duration: 3, yearsLeft: 3, expiresAtSeason: base.season + 3 }, contractExpired: false,
      leagueOverrides: {}, log: [], matches, coachTrust: 70, transferListed: false, transferSaga: null });
    await new Promise(r => setTimeout(r, 400));
    const s0 = base.season; const e0 = window.__CPM_CAREER.startNewSeason();
    for (let i = 0; i < 80 && window.__CPM_CAREER.snapshot().season === s0; i++) await new Promise(r => setTimeout(r, 50));
    await new Promise(r => setTimeout(r, 300));
    const P = window.__CPM_CAREER.snapshot(); const g = (P.calendar || []).filter(m => m && m.type === 'euro_group');
    return { e0, posA: pos, attesoA: pos <= postiEuropa530('Liga Anatolica') - 1 ? coppaPerPosto763('Liga Anatolica', pos) : null, club: P.club && P.club.id, tt: P.club && P.club.transferType,
      loan: !!P.loan, comp: P.euro && P.euro.active ? P.euro.competition : null, gare: g.length, season: P.season };
  }, [pos, loanType, matches, base, primo || null]);
}



const cand = await page.evaluate((s0) => {
  const out = [];
  const leghe = [...new Set(CLUBS.filter(x => !x.isU18).map(x => x.lg))].filter(l => l !== 'Liga Anatolica' && LEAGUE_PAIRS.some(([u]) => u === l));
  for (const lg of leghe) { const tab = calcWorldStandings(lg, s0, 39, {}) || []; const n = postiEuropa530(lg);
    tab.forEach((t, i) => { const c = CLUBS.find(x => x.id === t.id); if (!c) return; const ep = c.p;
      const tier = ep >= 84 ? 'UCL' : ep >= 77 ? 'UEL' : ep >= 71 ? 'UECL' : null; const posto = i < n ? coppaPerPosto763(lg, i) : null;
      if (tier !== posto) out.push({ id: c.id, n: c.n, lg, pos: i, p: ep, tier, posto }); }); }
  const R = { UCL: 3, UEL: 2, UECL: 1 };
  const su = out.filter(x => x.posto && x.tier && x.posto !== x.tier).sort((a, b) => (R[b.posto] - R[a.posto]) || (a.p - b.p));
  const su0 = out.filter(x => x.posto && !x.tier).sort((a, b) => (R[b.posto] - R[a.posto]) || (b.p - a.p));
  const giu = out.filter(x => x.tier && !x.posto).sort((a, b) => b.p - a.p);
  const an = CLUBS.filter(x => !x.isU18 && x.lg === 'Liga Anatolica' && x.id !== 'ala').sort((a, b) => a.p - b.p)[0];
  const tAn = an.p >= 84 ? 'UCL' : an.p >= 77 ? 'UEL' : an.p >= 71 ? 'UECL' : null;
  return { W1: su[0] || su0[0], W2: giu[0], W3: su0[0] || su[1], W4: { id: an.id, n: an.n, lg: 'Liga Anatolica', pos: 0, p: an.p, tier: tAn, posto: coppaPerPosto763('Liga Anatolica', 0) } };
}, base.season);

/* gennaio: settimana 20, girone giocato; eu = 'r16' (agli ottavi) | 'out' (eliminato nel girone) | null; coppa viva in semifinale (2 vittorie) */
async function gennaio(eu) {
  return page.evaluate((eu) => { const C = window.__CPM_CAREER; const P = C.snapshot();
    let euro = P.euro, cal = (P.calendar || []).map(m => (m && m.week < 20) ? { ...m, played: true, result: m.result || { won: true, drew: false, homeScore: 1, awayScore: 0 } } : m);
    cal = cal.filter(m => !(m && (m.type === 'euro_group' || m.type === 'euro' || m.type === 'cup') && !m.played));
    if (eu && euro) {
      const o = CLUBS.find(x => !x.isU18 && x.lg === 'Premier Division' && x.p >= 80) || CLUBS.find(x => !x.isU18 && x.p >= 80);
      const gr = [1, 2, 3, 4, 5, 6].map(i => ({ opp: 'X' + i, won: eu === 'r16', drew: false, homeScore: eu === 'r16' ? 2 : 0, awayScore: eu === 'r16' ? 0 : 1 }));
      euro = eu === 'r16' ? { ...euro, active: true, phase: 'r16', qualified: true, pts: 18, groupResults: gr, koResults: [], koRound: 0, eliminated: false, champion: false }
        : { ...euro, active: true, phase: 'eliminated', qualified: false, pts: 0, groupResults: gr, koResults: [], koRound: 0, eliminated: true, champion: false };
      if (eu === 'r16') cal = cal.concat([{ matchday: 995, week: 24, opponentId: o.id, opponentName: o.n, isHome: true, played: false, result: null, type: 'euro', competition: euro.competition, euroPhase: 'r16', cupRoundName: 'Ottavi di Finale', opponentData: { id: o.id, n: o.n, a: o.a, p: o.p, c: o.c, c2: o.c2, nat: o.nat, lg: o.lg } }]);
    }
    const W = coppaW728(); const lg = CLUBS.filter(x => !x.isU18 && x.lg === P.club.lg && x.id !== P.club.id);
    const cup = { active: true, round: 3, champion: false, eliminated: false, season: P.season, club: P.club.id, nextWeek: W[3], results: [
      { round: 1, name: 'Ottavi di Finale', opponent: lg[0].n, homeScore: 3, awayScore: 1, won: true }, { round: 2, name: 'Quarti di Finale', opponent: lg[1].n, homeScore: 2, awayScore: 0, won: true }],
      bracket: [P.club.id, ...lg.slice(0, 15).map(x => x.id)], cupSurvivors: [P.club.id, lg[2].id, lg[3].id, lg[4].id], cupBracketMatches: {} };
    cal = cal.concat([{ matchday: 993, week: W[3], opponentId: lg[2].id, opponentName: lg[2].n, isHome: true, played: false, result: null, type: 'cup', competition: 'Coppa Nazionale', cupRound: 3, cupRoundName: 'Semifinale' }]);
    C.patch({ week: 20, euro, cup, calendar: cal, transferSaga: null, windowOfferUsed: true, log: [], loan: null, camminiLasciati950: undefined });
    return { comp: euro && euro.competition, p722: !!P.posti722, club: P.club.id };
  }, eu);
}
/* [giro 1969 · PO-2196] firma col tasto ACCETTA della scheda, come il giocatore: l'aggancio acceptOffer legge l'offerta del render in cui si e'
   registrato e a stagione in corso puo' trovarla vuota (giro 1966). Se il tasto non compare entro 4 s, l'aggancio come prima. */
const accetta1969 = async (pg) => { await pg.waitForFunction(() => { const az = document.querySelector('[data-cpm="offerta1247-azioni"]'); return !!(az && [...az.querySelectorAll('button')].some(x => /^\s*accetta/i.test(x.innerText))); }, null, { timeout: 4000 }).catch(() => {});
  return pg.evaluate(() => { const az = document.querySelector('[data-cpm="offerta1247-azioni"]'); const b = az && [...az.querySelectorAll('button')].find(x => /^\s*accetta/i.test(x.innerText)); if (b) { b.click(); return true; } return window.__CPM_CAREER.acceptOffer(); }); };
async function firma(y, tipo) {
  let ok = null;
  for (let t = 0; t < 4; t++) {
    await page.evaluate(([y, tipo]) => { const C = window.__CPM_CAREER; C.patch({ transferSaga: null }); const o = generateTransferOffer(C.snapshot()) || {}; const k = CLUBS.find(x => x.id === y.id);
      o.club = { id: k.id, n: k.n, a: k.a, p: k.p, c: k.c, c2: k.c2, nat: k.nat, lg: k.lg, isU18: false }; o.type = tipo; o.isRenewal = false; C.setOffer(o); }, [y, tipo]);
    await sleep(500); ok = await accetta1969(page); await sleep(900);
    if (process.env.CPM_DBG) console.log("firma", t, ok, await page.evaluate(() => (window.__CPM_CAREER.snapshot().club || {}).id), err.slice(-2));
    if (await page.evaluate((id) => (window.__CPM_CAREER.snapshot().club || {}).id === id, y.id)) return true;
  }
  return false;
}
const leggi = () => page.evaluate(() => { const P = window.__CPM_CAREER.snapshot(); const eu = P.euro, cu = P.cup || {};
  return { club: P.club && P.club.id, euro: eu ? { comp: eu.competition, phase: eu.phase, pts: eu.pts | 0, gr: (eu.groupResults || []).length, active: !!eu.active, elim: !!eu.eliminated } : null,
    cup: { active: !!cu.active, round: cu.round, res: (cu.results || []).length, club: cu.club, lasc: !!cu.lasciata950 }, lasc: (P.camminiLasciati950 || []).map(x => x.tipo + ':' + x.clubId),
    diario: (P.diary || []).slice(-3).filter(d => /resta al/.test(d.headline || '')).length, log: (P.log || []).filter(l => /🌍|🏆/.test(String(l))).join(' | ') }; });

const casi = [{ k: 'E1', pos: 1, eu: 'r16', y: cand.W1, tipo: 'trasferimento' }, { k: 'E2', pos: 1, eu: 'out', y: cand.W1, tipo: 'trasferimento' },
  { k: 'P1', pos: 1, eu: 'r16', y: cand.W1, tipo: 'prestito secco' }];
for (const c of casi) {
  if (process.env.CPM_SOLO && !process.env.CPM_SOLO.split(',').includes(c.k)) continue;
  const y = c.y; if (!y) { no(c.k, 'nessun club adatto — non giudicato'); continue; }
  await page.evaluate(() => window.__CPM_CAREER.goTab('dashboard')); await sleep(300);
  const f = await fineStagione({ pos: c.pos, loanType: null, matches: 30 });
  const pre = await gennaio(c.eu); await sleep(900);
  const ok = await firma(y, c.tipo); const r = await leggi(); visti++;
  console.log(`${c.k} ${c.tipo} a W20 → ${y.n} (${y.lg} ${y.pos + 1}°, posto ${y.posto || 'nessuno'}) · euro ${JSON.stringify(r.euro)} · coppa ${JSON.stringify(r.cup)} · lasciati ${r.lasc.join(',') || '—'} · diario ${r.diario} · «${r.log.slice(0, 160)}»`);
  const e = [];
  if (!ok || r.club !== y.id) e.push('firma non avvenuta — non giudicato');
  if (f.e0 !== true || !pre.p722 || !pre.comp) e.push('preparazione non riuscita — non giudicato');
  if (c.k === 'P1') { /* prestito: resta la regola «Resta in coppa» (15/10) e la campagna che segue (giro 725) */
    if (!r.cup.active || r.cup.res !== 2) e.push(`prestito: coppa ${JSON.stringify(r.cup)} invece del cammino che continua (2 gare)`);
    if (!r.euro || r.euro.gr !== 6) e.push(`prestito: la campagna europea non segue (${JSON.stringify(r.euro)})`);
    if (r.lasc.length) e.push('prestito: cammini lasciati');
  } else {
    if (!r.lasc.includes('euro:' + pre.club)) e.push('cammino europeo del club vecchio non archiviato');
    if (!r.lasc.includes('cup:' + pre.club)) e.push('cammino di Coppa del club vecchio non archiviato');
    if (r.diario < 1) e.push('nessuna pagina di diario');
    if (y.posto && (!r.euro || r.euro.comp !== y.posto || r.euro.phase !== 'r16' || r.euro.gr !== 0 || r.euro.pts !== 0)) e.push(`Europa del club nuovo sbagliata: ${JSON.stringify(r.euro)} (atteso ottavi di ${y.posto} senza il girone del club vecchio)`);
    if (r.cup.club === y.id && r.cup.res > 0) e.push(`la Coppa del club nuovo porta ${r.cup.res} gare del club vecchio`);
    if (r.cup.club !== y.id && !(r.cup.club === pre.club && !r.cup.active && r.cup.lasc)) e.push(`Coppa né del club nuovo né lasciata al vecchio: ${JSON.stringify(r.cup)}`);
  }
  if (e.length) no(c.k, e.join(' · '));
}
if (err.length) no('err', err.slice(0, 3).join(' | '));
await browser.close(); srv.close();
const cieco = visti < 3;
for (const d of difetti) console.log('  ' + d);
if (ROSSO) {
  const manca = ['E1', 'E2'].filter(k => !difetti.some(d => d.startsWith(`[${k}]`) && !/non giudicato/.test(d)));
  const okR = !manca.length && !cieco && !difetti.some(d => d.startsWith('[P1]'));
  console.log(okR ? `✅ cammini-950 ROSSO come atteso: con __CPM_NO_G950 a gennaio Coppa ed Europa del club vecchio seguono l'eroe (${difetti.length} rilievi)` : `❌ cammini-950: il rosso non riproduce ${manca.join(', ') || '—'}${cieco ? ' · cieco' : ''}`);
  process.exit(okR ? 0 : 1);
}
const okV = !difetti.length && !cieco;
console.log(okV ? '✅ cammini-950 VERDE: a gennaio Coppa e cammino europeo restano al club vecchio, col club nuovo il suo percorso; il prestito resta com\'era' : `❌ cammini-950: ${difetti.length} rilievi${cieco ? ' · cieco' : ''}`);
process.exit(okV ? 0 : 1);
