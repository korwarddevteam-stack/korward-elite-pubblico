/* [giro 2065 + 2097] guardiano: con la tua squadra e l'avversario tutti e due nelle ultime tre, la card della prossima gara dice «Scontro salvezza»
   (era «Avversario in zona retrocessione» con la tua squadra ultima, carriera vera FC Brianzolo retrocessa). Carriera sintetica,
   classifica messa dal banco. Rosso window.__CPM_NO_G2065 = testo di prima. */
import fs from 'fs';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const fail = [];
/* [giro 2097] C: «Lui ha vinto più di te (1 trofei a 0)» → «1 trofeo». Le righe del confronto bacheca si eseguono in node coi conti 1-0, 0-1, 1-1. */
{ const s18 = fs.readFileSync(new URL('../../src/' + fs.readdirSync(new URL('../../src/', import.meta.url)).find(f => f.startsWith('18-')), import.meta.url), 'utf8');
  const a = s18.indexOf('const _mT=(p.trophies||[]).length'), b = s18.indexOf(');', s18.indexOf('Stessa bacheca', a));
  if (a < 0 || b < 0) fail.push('C: confronto bacheca col rivale non trovato in src/18');
  else for (const rosso of [false, true]) {
    const fn = new Function('p', 'window', 'const _ang=[];' + s18.slice(a, b + 2) + 'return _ang;');
    const out = [[1, 0], [0, 1], [1, 1]].flatMap(([m, r]) => fn({ trophies: Array(m).fill({}), rival: { trophies: r } }, rosso ? { __CPM_NO_G2097: 1 } : {}));
    const male = out.filter(t => /\b1 trofei\b/.test(t));
    if (!rosso && male.length) fail.push('C: ' + male.join(' | '));
    if (rosso && !male.length) fail.push('C rosso: senza il giro 2097 deve tornare «1 trofei»');
  } }
const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
const CLUB = { id: 'mon2', n: 'FC Brianzolo', a: 'BRI', p: 64, c: '#dc2626', c2: '#f5f5f5', nat: '🇮🇹', lg: 'Lega A' };
async function braccio(rosso, ultime) {
  const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(([r, C]) => { window.__CPM_GLB = false; window.__CPM_POP224 = 1; if (r) window.__CPM_NO_G2065 = 1;
    const st = {}; ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].forEach(k => st[k] = 55);
    if (!sessionStorage.getItem('g2065')) { sessionStorage.setItem('g2065', '1'); localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Prova Salvezza', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 1, age: 22, ovr: 55, position: 'Attaccante', tutorialDone: true,
      club: C, stats: st, form: 70, morale: 60, coachTrust: 50, fatigue: 10, contract: { duration: 3, wage: 5000, expiresAtSeason: 4 } } })); } }, [rosso, CLUB]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1000);
  const info = await page.evaluate((U) => { const p = window.__CPM_CAREER.snapshot();
    const md = (p.calendar || []).find(m => !m.played && m.week >= 6 && m.type !== 'national'); if (!md) return null;
    const S = (p.standings || []).map(t => ({ ...t })); const n = S.length;
    S.forEach((t, i) => { t.pts = 30 + i; t.played = 5; t.gd = 0; t.gf = 5; });
    const me = S.find(t => t.id === p.club.id), op = S.find(t => t.id === md.opponentId); if (!me || !op) return { err: 'club', n };
    me.pts = U ? 2 : 40; op.pts = 1;/* U: tutte e due ultime; altrimenti solo l'avversario */
    window.__CPM_CAREER.patch({ standings: S, week: md.week, weekLived: false }); return { n, opp: md.opponentName }; }, ultime);
  await sleep(900);
  const tx = await page.evaluate(() => document.body.innerText);
  await page.close();
  if (process.env.DBG) console.log(tx.split("\n").filter(l => l.trim()).slice(0, 140).join(" / ").slice(0, 2500));
  return { info, salvezza: /Scontro salvezza/.test(tx), avv: /Avversario in zona retrocessione/.test(tx) };
}
const V = await braccio(false, true), V2 = await braccio(false, false), R = await braccio(true, true);
console.log('verde (ultime tutte e due)', JSON.stringify(V)); console.log('verde (solo avversario)', JSON.stringify(V2)); console.log('rosso', JSON.stringify(R));
if (!V.info || V.info.err) fail.push('banco: classifica non preparata ' + JSON.stringify(V.info));
if (!V.salvezza || V.avv) fail.push('A: tutte e due in zona retrocessione, la card non dice «Scontro salvezza»');
if (!V2.avv || V2.salvezza) fail.push('B: solo l\'avversario in zona, la card deve dire «Avversario in zona retrocessione»');
if (R.salvezza || !R.avv) fail.push('rosso: senza il giro 2065 deve tornare la frase di prima');
await br.close(); srv.close();
if (fail.length) { console.log('ROSSO\n' + fail.join('\n')); process.exit(1); } console.log('VERDE testi-2065');
