/* [giro 2098 · scelta di Antonio 24/12 «Sì, convocazioni dalla forza»] guardiano: una riserva molto sotto il livello della rosa gioca meno.
   A  calcCoachDecision su 114 settimane: punta da 48 in un club da 95 (fiducia 60, riserva) titolare <= 10% e in tribuna >= 30%;
      una punta 15 punti sotto (80 in 95) e i profili sopra il livello invariati rispetto al rosso.
   B  la Simula senza prompt (step del banco, come «Vai al prossimo momento») in una settimana di tribuna: nessuna presenza, voce
      nonConvocato nello storico.
   Rosso window.__CPM_NO_G2098: tribuna 0 e la Simula fa giocare. */
import fs from 'fs';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const fail = []; const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
const CLUB = { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 95, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' };
async function braccio(rosso) {
  const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(([r, C]) => { window.__CPM_GLB = false; window.__CPM_POP224 = 1; if (r) window.__CPM_NO_G2098 = 1;
    const st = {}; ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].forEach(k => st[k] = 48);
    if (!sessionStorage.getItem('g2098')) { sessionStorage.setItem('g2098', '1'); localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Prova Tribuna', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 1, age: 22, ovr: 48, position: 'Attaccante', tutorialDone: true,
      club: C, stats: st, form: 70, morale: 60, coachTrust: 45, fatigue: 10, squadRole: 'riserva', contract: { duration: 3, wage: 5000, expiresAtSeason: 4 } } })); } }, [rosso, CLUB]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER && typeof calcCoachDecision === 'function', null, { timeout: 30000 }); await sleep(1000);
  const A = await page.evaluate(() => { const T = {};
    for (const [k, ovr, cp, trust] of [['g48', 48, 95, 60], ['g80', 80, 95, 60], ['s75', 75, 62, 40], ['s65', 65, 62, 60]]) { const c = { starter: 0, bench: 0, not_called: 0 };
      for (let w = 1; w <= 38; w++) for (let s = 1; s <= 3; s++) c[calcCoachDecision({ proStatus: 'pro', age: 24, ovr, coachTrust: trust, form: 70, fatigue: 20, squadRole: 'riserva', club: { p: cp }, season: s, week: w, name: 'Sonda', matchHistory: [] }, 1, () => 0.5).status]++;
      T[k] = c; } return T; });
  /* B: settimana di campionato in cui il mister ti lascia in tribuna, poi Simula senza prompt */
  const B = await page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot();
    const md = (p.calendar || []).filter(m => !m.played && m.week >= 6 && (!m.type || m.type === 'league')).find(m => { const q = { ...p, week: m.week, weekLived: true };
      try { return calcCoachDecision(q, calcMatchWeight(q, m.opponentId, q.standings || [], m.week)).status === 'not_called'; } catch (e) { return false; } });
    if (!md) return { err: 'nessuna settimana di tribuna', nmh: (p.matchHistory || []).length };
    C.patch({ week: md.week, weekLived: true }); return { week: md.week, nmh: (p.matchHistory || []).length, matches: p.matches || 0 }; });
  if (!B.err) { await sleep(700); await page.evaluate(() => window.__CPM_CAREER.step()); await sleep(2500);
    Object.assign(B, await page.evaluate((w) => { const p = window.__CPM_CAREER.snapshot(); const m = (p.matchHistory || []).find(x => x.week === w && (x.season || 1) === (p.season || 1));
      return { dopo: (p.matchHistory || []).length, matchesDopo: p.matches || 0, nc: !!(m && m.nonConvocato), voce: !!m }; }, B.week)); }
  await page.close(); return { A, B };
}
const V = await braccio(false), R = await braccio(true);
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
const pc = (c, k) => Math.round(c[k] / 114 * 100);
if (pc(V.A.g48, 'starter') > 10 || pc(V.A.g48, 'not_called') < 30) fail.push(`A: punta da 48 al club da 95 titolare ${pc(V.A.g48, 'starter')}% tribuna ${pc(V.A.g48, 'not_called')}%`);
for (const k of ['g80', 's75', 's65']) if (JSON.stringify(V.A[k]) !== JSON.stringify(R.A[k])) fail.push(`A: il profilo ${k} non sta molto sotto la rosa e non deve cambiare (${JSON.stringify(V.A[k])} contro ${JSON.stringify(R.A[k])})`);
if (pc(R.A.g48, 'not_called') !== 0) fail.push('rosso A: senza il giro 2098 la tribuna deve sparire');
if (V.B.err) fail.push('B: ' + V.B.err); else { if (!V.B.voce || !V.B.nc || V.B.matchesDopo !== V.B.matches) fail.push('B: Simula in settimana di tribuna ' + JSON.stringify(V.B)); }
if (!R.B.err && R.B.voce && R.B.nc) fail.push('rosso B: senza il giro 2098 la Simula fa giocare');
await br.close(); srv.close();
if (fail.length) { console.log('ROSSO\n' + fail.join('\n')); process.exit(1); } console.log('VERDE convocazioni-2098');
