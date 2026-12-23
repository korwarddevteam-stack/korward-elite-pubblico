/* [giro 1353] Sonda: carriera lunga vera (STAG stagioni, trasferimento vero ogni TRASF stagioni alla settimana 5) settimana per
   settimana coi gestori veri (__CPM_CAREER). A ogni fine stagione scrive in OUT (JSONL) l'eroe intero senza calendario/classifica/log
   pesanti, il testo della schermata e la classifica finale; a ogni passo le gare giocate (per ricontare gol/presenze/trofei).
   Env: STAG, TRASF, OVR, ETA, CLUB (JSON), OUT. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'fs';
const SEASONS = +(process.env.STAG || 10), TRASF = +(process.env.TRASF || 3), OVR = +(process.env.OVR || 70), ETA = +(process.env.ETA || 19);
const CLUB = process.env.CLUB || JSON.stringify({ id: 'bol', n: 'FC Bologna', a: 'BOL', p: 74, c: '#1e3a8a', c2: '#dc2626', nat: '🇮🇹', lg: 'Lega A' });
const OUT = process.env.OUT || '/tmp/c1353.jsonl';
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 160)));
await page.addInitScript(([CLUB, OVR, ETA, POS]) => { window.__CPM_GLB = false; window.__CPM_FIS_APERTE = 1; window.__CPM_SIM_NAT = 1;
  const st = {}; ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].forEach(k => st[k] = OVR);
  localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Sonda Lunga', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 1, age: ETA, ovr: OVR, position: POS, tutorialDone: true, popularity: 40,
    club: JSON.parse(CLUB), stats: st, form: 70, morale: 72, fatigue: 10, contract: { duration: 4, wage: 20000, expiresAtSeason: 5 } } })); }, [CLUB, OVR, ETA, process.env.POS || 'ATT']);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 30000 }); await sleep(1200);
const out = fs.createWriteStream(OUT); let stag = 0; const t0 = Date.now();
for (let i = 0; i < 80 * SEASONS && stag < SEASONS; i++) {
  const w = await page.evaluate(() => window.__CPM_CAREER.snapshot().week);
  if (TRASF && stag > 0 && stag % TRASF === 0 && w === 5) {
    const tr = await page.evaluate(() => { const C = window.__CPM_CAREER; const p = C.snapshot(); const o = generateTransferOffer(p); if (!o) return null; o.type = 'trasferimento'; C.setOffer(o); return o.club && (o.club.n || o.club.name); });
    await sleep(500); if (tr) { await page.evaluate(() => window.__CPM_CAREER.acceptOffer && window.__CPM_CAREER.acceptOffer()); await sleep(900); }
    out.write(JSON.stringify({ k: 'trasf', s: stag + 1, verso: tr }) + '\n'); await page.evaluate(() => window.__CPM_CAREER.dismiss());
  }
  const r = await page.evaluate(() => String(window.__CPM_CAREER.step()));
  await sleep(250);
  if (r.startsWith('seasonEnd')) {
    await sleep(900);
    const A = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const x = { ...p };
      ['calendar', 'log', 'diary', 'social', 'standings', 'roster', 'squad'].forEach(k => delete x[k]);
      const st = ordinaClassifica259(p.standings || [], (a, b) => (b.pts - a.pts) || ((b.gf - b.ga) - (a.gf - a.ga)));
      return { k: 'fine', x, testo: document.body.innerText.slice(0, 4000), classifica: st.slice(0, 20).map(t => [t.id, t.n || t.name, t.pts, t.played]),
        lega: (p.calendar || []).filter(m => (!m.type || m.type === 'league') && m.played).map(m => m.result ? [m.result.homeScore, m.result.awayScore, m.result.goals || 0] : null) }; });
    if (process.env.BIL) { try { await page.evaluate(() => { const bt = [...document.querySelectorAll('button')].filter(e => /bilancio della stagione/i.test(e.innerText)).pop(); if (!bt) throw new Error('niente tasto bilancio'); bt.click(); }); await sleep(1500); A.bilancio = await page.evaluate(() => document.body.innerText.slice(0, 6000)); } catch (e) { A.bilancio = 'ERR ' + e.message.slice(0, 80); } }/* [giro 1354] BIL=1: anche il testo del bilancio */
    out.write(JSON.stringify(A) + '\n'); stag++;
    console.log('stagione', stag, 'club', A.x.club && A.x.club.n, 'gol', A.x.goals, 'tot', A.x.totalGoals, Math.round((Date.now() - t0) / 1000) + 's');
    await page.evaluate(() => window.__CPM_CAREER.dismiss()); await page.evaluate(() => window.__CPM_CAREER.startNewSeason()); await sleep(1200);
    await page.evaluate(() => window.__CPM_CAREER.dismiss());
    continue;
  }
  await page.evaluate(() => window.__CPM_CAREER.dismiss());
  if (process.env.VOCI) { await sleep(300);
    await page.evaluate(() => { if ((document.body.innerText || '').includes('Voci dal club') || /DENTRO LA TESTA/i.test(document.body.innerText)) return; const h = [...document.querySelectorAll('button,[role=button],summary,div')].find(e => /^la tua settimana/i.test((e.innerText || '').trim()) && (e.innerText || '').length < 120); if (h) h.click(); });
    await sleep(300); const V = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot();
      const st = ordinaClassifica259(p.standings || [], (a, b) => (b.pts || 0) - (a.pts || 0)); const pos = st.findIndex(t => t && t.id === (p.club && p.club.id)) + 1;
      const last = (p.matchHistory || []).filter(m => m && !m.injured).slice(-1)[0] || null;
      const txt = document.body.innerText; const righe = txt.split('\n').filter(l => l.length > 25).slice(0, 200);
      return { k: 'voci', s: p.season, w: p.week, pos, n: st.length, obj: (p.seasonObjectives || []).map(o => o.label), trust: p.coachTrust, temi: (p.agent && typeof agentAdvice === 'function') ? agentAdvice(p, p.agent).temi : null, mm: p.matches, aa: p.assists, media: (() => { const r = (p.matchHistory || []).filter(m => m && (m.season || 1) === p.season && typeof m.rating === 'number'); return r.length ? +(r.reduce((x, m) => x + m.rating, 0) / r.length).toFixed(2) : null; })(), form: p.form, morale: p.morale, r4: (p.matchHistory || []).filter(m => m && typeof m.rating === 'number' && (m.season || 1) === p.season).slice(-4).map(m => m.rating), gol: p.goals, cap: !!p.isCaptain, age: p.age, role: p.squadRole, agent: !!p.hasAgent,
        last: last && { opp: last.opponent, won: last.won, drew: last.drew, g: last.goals, a: last.assists, r: last.rating, min: last.minutes, wk: last.week, s: last.season }, righe }; });
    out.write(JSON.stringify(V) + '\n'); }/* [giro 1391] VOCI=1: le voci della Home accanto ai fatti */
  if (r.startsWith('error')) { console.log('ERR', r); break; }
}
const fin = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const x = { ...p }; ['calendar', 'log', 'social', 'standings'].forEach(k => delete x[k]); return x; });
out.write(JSON.stringify({ k: 'finale', x: fin, errori: errors }) + '\n'); out.end();
console.log('errori', errors.length ? errors.join('|') : 0); await browser.close(); srv.close();
