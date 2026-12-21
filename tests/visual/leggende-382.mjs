/* [giro 1138 · PO-382] GUARDIANO «Le tue leggende». Verde: aprire la schermata dell'addio di una carriera conclusa la iscrive UNA volta in cpm-leggende
   (nome, club, gol, trofei); due carriere si vedono nell'albo dalla Home a 412 px, senza scroll orizzontale, e toccandone due compare il confronto.
   Rosso: CPM_NO_G382=1 (nessuna iscrizione: l'albo non nasce). */
import { apri } from './misura-309-sonda.mjs';
import { sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G382;
const mk = (name, gol, tr) => ({ name, nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 12, week: 38, age: 34, ovr: 80, tutorialDone: true, retired: true, totalGoals: gol, totalAssists: 40, totalMatches: 300, position: 'Attaccante',
  history: [{ season: 1, club: 'FC Augusta', clubId: 'aug', goals: 10, assists: 4, matches: 30, ovr: 80 }], trophies: Array.from({ length: tr }, (_, i) => ({ season: i + 2, club: 'FC Augusta', league: 'Deutsche Liga' })),
  club: { id: 'aug', n: 'FC Augusta', a: 'AGS', p: 66, c: '#16a34a', c2: '#ffffff', nat: '🇩🇪', lg: 'Deutsche Liga' }, contract: { duration: 3, wage: 3000, expiresAtSeason: 14 } });
const { page, browser, srv, errors } = await apri(mk('Prima Leggenda', 210, 3));
if (ROSSO) await page.evaluate(() => { window.__CPM_NO_G382 = 1; });
await page.getByText(/rivivi il finale|^\s*continua/i).last().click().catch(() => {}); await sleep(3500);
const A = await page.evaluate(() => JSON.parse(localStorage.getItem('cpm-leggende') || '[]'));
// seconda carriera, stessa pagina: la registra la funzione del gioco, poi riapro la Home
const B = await page.evaluate(() => { const p = { name: 'Seconda Leggenda', season: 9, age: 33, ovr: 75, nation: 'Italia', totalGoals: 120, totalAssists: 30, totalMatches: 250, history: [{ season: 1, club: 'FC Augusta', ovr: 75 }], trophies: [], club: { n: 'FC Augusta' } };
  leggendaRegistra382(p, 500); leggendaRegistra382(p, 500); return JSON.parse(localStorage.getItem('cpm-leggende') || '[]'); });
await page.evaluate(() => { localStorage.setItem('cpm-active', ''); });
await page.goto(page.url(), { waitUntil: 'load' }); await sleep(2500);
let H = { has: false };
const btn = page.locator('[data-cpm="leggende-382-apri"]');
if (await btn.count()) {
  await btn.first().click(); await sleep(600);
  await page.locator('[data-cpm="leggenda-382"]').nth(0).click().catch(() => {}); await page.locator('[data-cpm="leggenda-382"]').nth(1).click().catch(() => {}); await sleep(400);
  H = await page.evaluate(() => ({ has: !!document.querySelector('[data-cpm="leggende-382"]'), n: document.querySelectorAll('[data-cpm="leggenda-382"]').length, conf: !!document.querySelector('[data-cpm="leggende-382-confronto"]'), righe: document.querySelectorAll('[data-riga]').length, over: document.documentElement.scrollWidth > 412 }));
  if (!ROSSO) await page.screenshot({ path: process.env.CPM_SHOT || '/tmp/leggende-382.png' });
}
await browser.close(); srv.close();
const err = [];
console.log(`braccio ${ROSSO ? 'ROSSO' : 'VERDE'} · addio ${A.length} · dopo doppia iscrizione ${B.length} · albo ${JSON.stringify(H)}`);
if (A.length !== 1 || A[0].gol !== 210 || A[0].trofei !== 3 || A[0].club !== 'FC Augusta') err.push('la carriera conclusa non e\' stata iscritta con numeri veri: ' + JSON.stringify(A[0] || null));
if (B.length !== 2) err.push('doppia iscrizione o iscrizione mancante: ' + B.length);
if (!H.has || H.n !== 2) err.push('albo non mostrato dalla Home con due leggende');
if (!H.conf || H.righe !== 7) err.push('confronto non mostrato');
if (H.over) err.push('scroll orizzontale a 412 px');
if (errors.length) err.push('errori: ' + errors.join(' | '));
console.log(err.length ? '❌ ROSSO — ' + err.join(' · ') : '✅ VERDE'); process.exit(err.length ? 1 : 0);
