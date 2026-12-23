/* [giro 1350] Sonda: carriera vera, settimana per settimana (step del banco, gare di Nazionale simulate), e a ogni passo controlla che
   le classifiche tornino: campionato, girone della coppa europea, coppa nazionale, Nazionale (girone e KO). Stampa le anomalie. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SEASONS = +(process.env.STAG || 2), CLUB = process.env.CLUB || JSON.stringify({ id: 'mcy', n: 'FC Manchester', a: 'MCH', p: 98, c: '#6cabdd', c2: '#ffffff', nat: '🏴', lg: 'Premier Division' }), NAZ = process.env.NAZ || 'Italia', S0 = +(process.env.S || 3), OVR = +(process.env.OVR || 84);
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 160)));
await page.addInitScript(([CLUB, NAZ, S0, OVR]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; window.__CPM_CLUB1350 = CLUB;
  localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Sonda Coerenza', nation: NAZ, avatarId: 0, proStatus: 'pro', season: S0, week: 1, age: 24, ovr: OVR, tutorialDone: true, nationalCaps: 10, popularity: 60,
    club: JSON.parse(CLUB), stats: { 'velocità': OVR, tecnica: OVR, fisico: OVR, 'mentalità': OVR, tiro: OVR, passaggio: OVR, dribbling: OVR, posizionamento: OVR },
    form: 70, morale: 72, fatigue: 10, contract: { duration: 5, wage: 90000, expiresAtSeason: S0 + 5 } } })); }, [CLUB, NAZ, S0, OVR]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 30000 }); await sleep(1200);
const visti = new Map(); let stag = 0, passi = 0, last = '';
for (let i = 0; i < 400 && stag < SEASONS; i++) {
  const r = await page.evaluate(() => { const C = window.__CPM_CAREER; const res = C.step(); C.dismiss(); return String(res); });
  if (r.startsWith('seasonEnd')) {
    const fine = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const st = ordinaClassifica259 ? ordinaClassifica259(p.standings || [], (a, b) => (b.pts - a.pts) || ((b.gf - b.ga) - (a.gf - a.ga))) : [];
      const pos = st.findIndex(x => x.id === p.club.id); const lg = p.club.lg; let atteso = pos >= 0 && pos < postiEuropa530(lg) ? coppaPerPosto763(lg, pos) : null;
      const coppa = !!(p.cup && p.cup.champion), europa = p.euro && p.euro.champion === true ? ({ UCL: 'UCL', UEL: 'UCL', UECL: 'UEL' }[p.euro.competition] || null) : null;
      const rango = c => ({ UCL: 3, UEL: 2, UECL: 1 }[c] || 0); if (coppa && rango(atteso) < 2) atteso = 'UEL'; if (europa && rango(europa) > rango(atteso)) atteso = europa;/* coppa nazionale vinta = Coppa Europa; campione d'Europa = coppa superiore */
      const vinto = (p.trophies || []).some(t => t.season === p.season && (t.league === lg || t.type === 'league'));
      return { s: p.season, pos: pos + 1, lg, atteso, vinto, coppa, capo: st[0] && st[0].id, me: p.club.id }; });
    await page.evaluate(() => window.__CPM_CAREER.startNewSeason()); await sleep(900);
    const dopo = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { s: p.season, comp: p.euro && p.euro.active ? p.euro.competition : null, club: p.club.id, lg: p.club.lg }; });
    const riga = `fine S${fine.s}: ${fine.pos}° in ${fine.lg} · coppa attesa ${fine.atteso || '-'} · coppa avuta ${dopo.comp || '-'} · titolo ${fine.vinto ? 'si' : 'no'}${fine.coppa ? ' · coppa nazionale vinta' : ''}${dopo.club !== fine.me ? ' · club cambiato ' + dopo.club : ''}`;
    console.log(riga);
    if (dopo.club === fine.me && (fine.atteso || null) !== (dopo.comp || null)) { console.log('  ⚠ qualificazione europea diversa dalla classifica'); visti.set('qual' + fine.s, 1); }
    if ((fine.pos === 1) !== !!fine.vinto) { console.log('  ⚠ titolo di campionato e primo posto non coincidono'); visti.set('tit' + fine.s, 1); }
  }
  if (r.startsWith('seasonEnd')) { stag++; await sleep(900); await page.evaluate(() => window.__CPM_CAREER.dismiss()); }
  if (r.startsWith('error')) { console.log('ERRORE step', r); break; }
  await sleep(200); passi++;
  const A = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const out = []; const k = `S${p.season}W${p.week}`;
    const tab = (nome, righe, f) => { if (!righe || !righe.length) return; const g = righe.map(f.g), gf = righe.reduce((a, x) => a + f.gf(x), 0), ga = righe.reduce((a, x) => a + f.ga(x), 0);
      const w = righe.reduce((a, x) => a + f.w(x), 0), l = righe.reduce((a, x) => a + f.l(x), 0), d = righe.reduce((a, x) => a + f.d(x), 0);
      if (Math.max(...g) - Math.min(...g) > 1) out.push(`${nome}: partite ${Math.min(...g)}..${Math.max(...g)}`);
      if (gf !== ga) out.push(`${nome}: gol fatti ${gf} ≠ subiti ${ga}`);
      if (w !== l) out.push(`${nome}: vittorie ${w} ≠ sconfitte ${l}`);
      if (d % 2) out.push(`${nome}: pareggi dispari ${d}`);
      righe.forEach(x => { if (f.pts && f.pts(x) !== 3 * f.w(x) + f.d(x)) out.push(`${nome}: ${f.n(x)} punti ${f.pts(x)} ≠ 3V+N`); if (f.g(x) !== f.w(x) + f.d(x) + f.l(x)) out.push(`${nome}: ${f.n(x)} G ${f.g(x)} ≠ V+N+P`); }); };
    tab('campionato', p.standings, { g: x => x.played | 0, gf: x => x.gf | 0, ga: x => x.ga | 0, w: x => x.wins | 0, d: x => x.draws | 0, l: x => x.losses | 0, pts: x => x.pts | 0, n: x => x.n || x.id });
    // giornate di campionato del giocatore giocate = partite in classifica
    try { const me = (p.standings || []).find(x => x.id === p.club.id); const giocate = (p.calendar || []).filter(m => m && (!m.type || m.type === 'league') && m.played).length; if (me && Math.abs((me.played | 0) - giocate) > 0) out.push(`campionato: in classifica ${me.played} gare, nel calendario ${giocate}`); } catch (e) {}
    if (p.euro && (p.euro.groupResults || []).length) { const t = euroGroupTable(p.euro, p.club);
      tab('girone europeo', t, { g: x => x.w + x.d + x.l, gf: x => x.gf, ga: x => x.ga, w: x => x.w, d: x => x.d, l: x => x.l, pts: x => x.pts, n: x => x.n });
      const me = t.find(x => x.isPlayer); const calG = (p.calendar || []).filter(m => m && m.type === 'euro_group' && m.played).length;
      if (me && me.w + me.d + me.l !== calG) out.push(`girone europeo: in tabella ${me.w + me.d + me.l} gare, nel calendario ${calG}`);
      if (p.euro.pts != null && me && p.euro.pts !== me.pts) out.push(`girone europeo: punti salvati ${p.euro.pts} ≠ tabella ${me.pts}`);
      const pos = t.indexOf(me); if (p.euro.phase === 'r16' && pos > 1) out.push(`girone europeo: agli ottavi da ${pos + 1}°`); if (p.euro.phase === 'eliminated' && !(p.euro.koResults || []).length && pos <= 1 && (p.euro.groupResults || []).length >= 6) out.push(`girone europeo: eliminato da ${pos + 1}°`); }
    if (p.euroMondiale && (p.euroMondiale.groupMatches || []).length) { const em = p.euroMondiale; const t = natGroupTable(p.nation, em.groupOpponents, em.groupMatches, (em.type || 'Euro') + '|' + (em.season || 1));
      tab('girone ' + em.type, t, { g: x => x.w + x.d + x.l, gf: x => x.gf, ga: x => x.ga, w: x => x.w, d: x => x.d, l: x => x.l, pts: x => x.pts, n: x => x.name }); }
    if (p.cammino440) { const t = classifica440(p.cammino440); tab('qualificazioni', t, { g: x => x.g, gf: x => x.gf, ga: x => x.gs, w: x => x.v, d: x => x.p, l: x => x.s, pts: x => x.pt, n: x => x.n }); }
    /* eliminazione diretta: si va avanti solo vincendo, eliminato = ultima persa, campione = tutte vinte, nessun turno ripetuto */
    const ko = (nome, res, elim, camp, vivo) => { if (!res || !res.length) return; const v = r => !!(r.won ?? r.w ?? r.win);
      res.slice(0, -1).forEach((r, i) => { if (!v(r)) out.push(`${nome}: turno ${i + 1} perso ma si e' andati avanti`); });
      const ul = res[res.length - 1]; if (elim && v(ul)) out.push(`${nome}: eliminato dopo una vittoria`); if (camp && !v(ul)) out.push(`${nome}: campione dopo una sconfitta`);
      if (vivo && !v(ul)) out.push(`${nome}: ancora in corsa dopo una sconfitta`);
      const fs = res.map(r => r.phase || r.round || r.rd).filter(Boolean); if (new Set(fs).size !== fs.length) out.push(`${nome}: turno ripetuto ${fs.join(',')}`);
      if (!window.__F1350) window.__F1350 = {}; if (!window.__F1350[nome]) { window.__F1350[nome] = 1; out.push(`(forma ${nome}: ${JSON.stringify(ul).slice(0, 160)})`); } };
    if (p.euro) ko('KO europeo', p.euro.koResults, p.euro.phase === 'eliminated' && (p.euro.koResults || []).length && !(p.euro.groupResults || []).length === false && p.euro.eliminated && (p.euro.koResults || []).length > 0, !!p.euro.champion || p.euro.phase === 'champion', ['r16', 'quarti', 'semi', 'final', 'qf', 'sf'].includes(p.euro.phase));
    if (p.cup) ko('coppa nazionale', p.cup.results, !!p.cup.eliminated, !!p.cup.champion, !!p.cup.active && !p.cup.eliminated && !p.cup.champion);
    if (p.euroMondiale) ko('KO ' + p.euroMondiale.type, p.euroMondiale.koResults, false, false, p.euroMondiale.phase === 'ko' && !p.euroMondiale.done);
    return { k, out, fasi: `euro:${p.euro ? p.euro.competition + '/' + p.euro.phase : '-'} coppa:${p.cup ? (p.cup.eliminated ? 'fuori' : (p.cup.round || p.cup.currentRound || 'on')) : '-'} naz:${p.euroMondiale ? p.euroMondiale.type + '/' + p.euroMondiale.phase + (p.euroMondiale.koPhase ? '/' + p.euroMondiale.koPhase : '') : '-'}` }; });
  for (const o of A.out) if (!visti.has(o)) { if (!o.startsWith('(forma')) visti.set(o, A.k); console.log(A.k, o.startsWith('(forma') ? '·' : '⚠', o); }
  if (A.fasi !== last) { console.log(A.k, A.fasi); last = A.fasi; }
}
console.log('passi', passi, 'stagioni', stag, 'anomalie', visti.size, 'errori', errors.length ? errors.join(' | ') : 0);
await browser.close(); srv.close();
process.exit(visti.size || errors.length || stag < SEASONS ? 1 : 0);
