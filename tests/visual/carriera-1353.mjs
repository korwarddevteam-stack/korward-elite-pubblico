/* [giro 1353 · PO-1580] Guardiano «la carriera lunga dice i fatti» (sonda misura-carriera-1353.mjs: due carriere vere di 10 stagioni).
   A) una stagione intera da svincolato (contratto scaduto, nessuna presenza) col club che vince: nessun trofeo di club in bacheca;
   B) a stagione chiusa (prima di «Inizia stagione») la scheda Carriera non conta due volte i gol della stagione (record raddoppiato);
   C) funzioni pure e punti fermi: svincAnno1353 / trofeiSvinc1353, albo senza il titolo dello svincolato, «fuori rosa» per un pro.
   Rosso: CPM_NO_G1353=1 (arma window.__CPM_NO_G1353) → deve fallire. */
import fs from 'fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G1353;
const fail = []; const ok = m => console.log('  ✓ ' + m); const ko = m => { fail.push(m); console.log('  ✗ ' + m); };
const html = fs.readFileSync(new URL('../../CARRIER-MANAGER-AV.html', import.meta.url), 'utf8');
console.log('C) sorgente');
html.includes('isPlayerChamp=e=>!e.inProgress&&!e.svinc1353&&e.champion===e.playerClub') ? ok('albo: il titolo dello svincolato non e\' suo') : ko('albo: isPlayerChamp senza svinc1353');
(html.split('"pro"&&!_no1353()?"fuori rosa":"Primavera"').length - 1 === 2) ? ok('un professionista col ruolo piu\' basso e\' «fuori rosa», non «Primavera» (2 punti)') : ko('ruolo «Primavera» per un professionista');
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
const errors = [];
async function carriera(extra, ovr) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  page.on('pageerror', e => errors.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([R, extra, ovr]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (R) window.__CPM_NO_G1353 = 1;
    const st = {}; ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].forEach(k => st[k] = ovr);
    localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Sonda Lunga', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 1, age: 26, ovr, position: 'ATT', tutorialDone: true, popularity: 50,
      club: { id: 'mcy', n: 'FC Manchester', a: 'MCH', p: 98, c: '#6cabdd', c2: '#ffffff', nat: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', lg: 'Premier Division' }, stats: st, form: 75, morale: 75, fatigue: 5, coachTrust: 80,
      contract: { duration: 4, wage: 90000, expiresAtSeason: 5 }, ...extra } })); }, [ROSSO, extra, ovr]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, { timeout: 90000 }); await sleep(1500);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 30000 }); await sleep(1200);
  for (let i = 0; i < 90; i++) { const r = await page.evaluate(() => String(window.__CPM_CAREER.step())); await sleep(220);
    if (r.startsWith('seasonEnd')) { await sleep(1200); return page; }
    await page.evaluate(() => window.__CPM_CAREER.dismiss()); if (r.startsWith('error')) { ko('step: ' + r); break; } }
  ko('stagione non chiusa in 90 passi (non giudicato)'); return page;
}
console.log('C) funzioni pure');
{ const page = await browser.newPage(); await installCdnRoutes(page); await page.addInitScript(R => { window.__CPM_GLB = false; if (R) window.__CPM_NO_G1353 = 1; }, ROSSO);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => typeof svincAnno1353 === 'function', { timeout: 90000 });
  const P = await page.evaluate(() => { const mh = (s, sv) => ({ season: s, week: 1, svincolato: sv });
    const p = { proStatus: 'pro', season: 6, matchHistory: [mh(5, false), mh(6, true), mh(6, true), { season: 6, national: true }] };
    const q = { ...p, matchHistory: [mh(6, true), mh(6, false)] };
    const tr = [{ season: 6, club: 'FC Stamford', league: 'Premier Division' }, { season: 6, club: 'FC Stamford', league: 'Coppa', type: 'cup' }, { season: 6, club: 'Italia', league: 'Coppa delle Nazioni', isNational: true }, { season: 5, club: 'FC Stamford', league: 'Coppa', type: 'cup' }];
    return { tutto: svincAnno1353(p), parte: svincAnno1353(q), tr: trofeiSvinc1353(p, tr, 6).map(t => t.league + t.season), trq: trofeiSvinc1353(q, tr, 6).length }; });
  P.tutto && !P.parte ? ok('svincolato tutta la stagione riconosciuto (a meta\' stagione no)') : ko('svincAnno1353: tutta ' + P.tutto + ' · parte ' + P.parte);
  P.tr.join(',') === 'Coppa delle Nazioni6,Coppa5' && P.trq === 4 ? ok('trofei: restano Nazionale e stagioni giocate (' + P.tr.join(', ') + ')') : ko('trofei rimasti: ' + P.tr.join(', ') + ' · a meta\' stagione ' + P.trq);
  await page.close(); }
console.log('A) una stagione da svincolato');
{ const page = await carriera({ contractExpired: true, contract: { duration: 0, wage: 90000, expiresAtSeason: 0 } }, 86);
  const A = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const st = ordinaClassifica259(p.standings || [], (a, b) => (b.pts - a.pts) || ((b.gf - b.ga) - (a.gf - a.ga)));
    const mh = (p.matchHistory || []).filter(m => m.season === 1 && !m.national);
    return { pos: st.findIndex(t => t.id === 'mcy') + 1, cup: !!(p.cup && p.cup.champion), sv: mh.length && mh.every(m => m.svincolato), pres: p.matches || 0, tr: (p.trophies || []).filter(t => t.season === 1 && !t.isNational).map(t => t.league) }; });
  console.log('   ' + JSON.stringify(A));
  if (!A.sv) ko('la stagione non risulta giocata da svincolato (non giudicato)');
  else if (A.pos !== 1 && !A.cup) ko('il club non ha vinto ne\' campionato ne\' coppa (non giudicato)');
  else A.tr.length ? ko('in bacheca da svincolato: ' + A.tr.join(', ')) : ok('club ' + (A.pos === 1 ? 'campione' : '') + (A.cup ? ' + coppa' : '') + ', svincolato a ' + A.pres + ' presenze: nessun trofeo di club in bacheca');
  await page.close(); }
console.log('B) scheda Carriera a stagione chiusa');
{ const page = await carriera({}, 86);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await page.evaluate(() => window.__CPM_CAREER.goTab('profile')); await sleep(1500);
  const B = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const el = document.querySelector('[data-cpm="carriera-v2"]'); const t = el ? el.innerText : '';
    const m = t.match(/Record: (\d+)/); return { g: p.goals, chiusa: (p.seasonClosedAt | 0) === (p.season | 0), rec: m ? +m[1] : null, vista: !!el }; });
  console.log('   ' + JSON.stringify(B));
  if (!B.vista || B.rec == null || !B.chiusa || !B.g) ko('scheda Carriera o record non letti (non giudicato)');
  else B.rec === B.g ? ok('record ' + B.rec + ' = gol della stagione ' + B.g) : ko('record ' + B.rec + ' con ' + B.g + ' gol nella stagione (contati due volte)');
  await page.close(); }
if (errors.length) ko('errori di pagina: ' + errors.join(' | '));
await browser.close(); srv.close();
console.log(fail.length ? `ROSSO carriera-1353: ${fail.length} controlli falliti` : 'VERDE carriera-1353');
process.exit(fail.length ? 1 : 0);
