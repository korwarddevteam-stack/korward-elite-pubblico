/* [giro 2100] guardiano: chi e' svincolato non ha mister ne' compagni (svincolato2100, src/17).
   A  ci si arriva giocando: ultima stagione di contratto, fiducia 10, riserva; si chiude la stagione → svincolato, «Fermati un anno» possibile.
   B  dopo «Fermati un anno»: la Home non dice «Gioca vs …» ma «Avanza»; «Vivi la settimana» e' una settimana da solo (niente mister,
      compagni, spogliatoio); con l'estrazione dei momenti forzata a «esce sempre» nessun momento di carriera («L'Ultimatum») in 4 settimane;
      il tasto avanza la settimana senza aprire il prompt della partita.
   Rosso window.__CPM_NO_G2100: torna «Gioca vs» e i momenti del club. */
import fs from 'fs';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const fail = []; const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
const CLUB = { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 95, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' };
const MALE = /mister|compagn|spogliatoio|allenatore|Ultimatum|a gennaio saluti|padel|UN MOMENTO CHE RICORDERAI/i;
async function apri(rosso) {
  const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(([r, C]) => { window.__CPM_GLB = false; window.__CPM_POP224 = 1; if (r) window.__CPM_NO_G2100 = 1;
    const st = {}; ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].forEach(k => st[k] = 72);
    if (!sessionStorage.getItem('g2100')) { sessionStorage.setItem('g2100', '1'); localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Prova Svincolo', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 2, week: 1, age: 34, ovr: 74, position: 'Attaccante', tutorialDone: true,
      club: C, stats: st, form: 60, morale: 60, coachTrust: 10, fatigue: 10, squadRole: 'riserva', contract: { duration: 1, wage: 9000, expiresAtSeason: 2 } } })); } }, [rosso, CLUB]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1000);
  return page;
}
const chiudi = async (page) => { for (let k = 0; k < 6; k++) { const ok = await page.evaluate(() => { const b = [...document.querySelectorAll('button')].filter(x => x.offsetParent && /^(Chiudi|Continua|OK|Ok|Capito|Ho capito|Avanti)\b/.test((x.innerText || '').trim())); if (b[0]) { b[0].click(); return true; } return false; }); if (!ok) break; await sleep(500); } };
async function braccio(rosso) {
  const page = await apri(rosso); const R = {};
  /* A: chiusura della stagione 2 con l'ultimo anno di contratto */
  await page.evaluate(() => window.__CPM_CAREER.patch({ week: 39, weekLived: true, seasonClosedAt: 0 })); await sleep(600);
  await page.evaluate(() => window.__CPM_CAREER.avanza912()); await sleep(3000);
  await page.evaluate(() => window.__CPM_CAREER.startNewSeason()); await sleep(3000); await chiudi(page);
  if (process.env.DBG) console.log('DBG', await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return JSON.stringify({ s: p.season, w: p.week, wl: p.weekLived, sca: p.seasonClosedAt }) + ' ' + document.body.innerText.slice(0, 700).replace(/\n+/g, ' / '); }));
  R.A = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { s: p.season, w: p.week, sv: !!p.contractExpired, ferm: typeof puoFermarsi913 === 'function' && puoFermarsi913(p) }; });
  /* B: si ferma un anno (il campo che scrive il tasto) e salta l'apertura di stagione */
  R.fermo = await page.evaluate(() => { const b = document.querySelector('[data-cpm="svincolato913-fermati"],[data-cpm="svincolato913-home-fermati"]'); if (b) b.click(); return !!b; }); await sleep(1200); await chiudi(page);
  R.pausa = await page.evaluate(() => !!window.__CPM_CAREER.snapshot().pausa913);
  await page.evaluate(() => { const _r = Math.random; window.__rnd2100 = _r; Math.random = () => 0.001; });
  const testi = [], tasti = []; let prompt = 0;
  for (let k = 0; k < 4; k++) {
    await page.evaluate(() => window.__CPM_CAREER.patch({ week: 2 + k, weekLived: false }), null).catch(() => {});
    await page.evaluate((w) => window.__CPM_CAREER.patch({ week: w, weekLived: false }), 2 + k); await sleep(1200);
    const md = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return (p.calendar || []).some(m => m.week === p.week && !m.played && m.type !== 'national'); });
    await page.evaluate(() => { const b = document.querySelector('[data-cpm="avanza23"]'); if (b) b.click(); }); await sleep(1200);
    testi.push(await page.evaluate(() => document.body.innerText.slice(0, 4000))); if (process.env.DBG) console.log('W', k, await page.evaluate(() => window.__CPM_CAREER.snapshot().weekLived), testi[testi.length - 1].slice(0, 300).replace(/\n+/g, ' / ')); await chiudi(page); await sleep(600);
    const lab = await page.evaluate(() => { const b = document.querySelector('[data-cpm="avanza23"]'); return b ? b.innerText.replace(/\s+/g, ' ') : ''; }); tasti.push({ md, lab });
    if (md) { await page.evaluate(() => { const b = document.querySelector('[data-cpm="avanza23"]'); if (b) b.click(); }); await sleep(1500);
      const tx = await page.evaluate(() => document.body.innerText); if (/Simula|Gioca la partita|Scendi in campo/i.test(tx) && /Annulla/.test(tx)) prompt++; testi.push(tx.slice(0, 4000)); await chiudi(page); }
  }
  R.tasti = tasti; R.prompt = prompt; R.male = [...new Set(testi.flatMap(t => (t.match(new RegExp('[^\\n]{0,60}(' + MALE.source + ')[^\\n]{0,60}', 'gi')) || [])))].slice(0, 8);
  R.momento = testi.some(t => /Ultimatum|a gennaio saluti/.test(t));
  await page.close(); return R;
}
const V = await braccio(false), Rr = await braccio(true);
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(Rr));
if (!V.fermo || !V.pausa) fail.push('B: il tasto «Fermati un anno» non c\'era o non ha fermato la carriera');
if (!(V.A.s === 3 && V.A.sv && V.A.ferm)) fail.push('A: chiusa la stagione con fiducia 10 l\'eroe deve essere svincolato e potersi fermare ' + JSON.stringify(V.A));
const conMd = V.tasti.filter(t => t.md);
if (!conMd.length) fail.push('B: nessuna settimana con la gara del club lasciato (braccio cieco)');
if (conMd.some(t => /Gioca|vs /.test(t.lab))) fail.push('B: la Home dice ancora «Gioca vs …» da svincolato: ' + conMd.map(t => t.lab).join(' | '));
if (V.prompt) fail.push('B: il tasto apre il prompt della partita (' + V.prompt + ')');
if (V.male.length) fail.push('B: mister, compagni o momenti del club da svincolato: ' + V.male.join(' | '));
if (!(Rr.tasti.some(t => t.md && /vs /.test(t.lab)) || Rr.momento || Rr.male.length)) fail.push('rosso: senza il giro 2100 dovevano tornare «Gioca vs» o i momenti del club');
await br.close(); srv.close();
if (fail.length) { console.log('ROSSO\n' + fail.join('\n')); process.exit(1); } console.log('VERDE svincolato-2100');
