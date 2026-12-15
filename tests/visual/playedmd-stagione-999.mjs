/* [giro 999, PO-1195] GUARDIANO — IL REGISTRO DELLE GIORNATE GIOCATE E' UGUALE IN MEMORIA E DOPO IL RICARICAMENTO
   AL CAMBIO DI STAGIONE.

   Trovato dal giro 995 con career-matrix (6 seed su 6, «save-restore» a stagione 4 settimana 1): dopo il cambio
   di stagione in memoria restava `playedMd = {s:<vecchia>, md:[…]}`, mentre il caricamento (migration in
   17-menu, seed 7.312) lo riscrive `{s:<nuova>, md:[]}`. Il valore giusto e' quello del caricamento (ogni
   lettore confronta gia' `s` con la stagione corrente): ora anche la memoria lo scrive cosi'.

   Scenario: salvataggio sintetico a fine stagione 3 (registro {s:3, md:[1,2,3]}) → startNewSeason → registro
   in memoria → ricarica la pagina → registro dopo il caricamento. Verde: in memoria {s:4, md:[]} e uguale al
   ricaricato. Braccio rosso: `CPM_ROSSO=1` arma `__CPM_NO_G999` e il guardiano deve vedere la differenza
   (uscita 0 solo se il rosso la vede).

     node playedmd-stagione-999.mjs            # verde
     CPM_ROSSO=1 node playedmd-stagione-999.mjs # rosso: deve trovare memoria ≠ ricaricato
*/
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';

const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port;
const b = await launchBrowser();
const errs = [];

const cal = Array.from({ length: 3 }, (_, i) => ({ matchday: i + 1, week: i + 2, opponentId: 'tor', opponentName: 'Torino Athletic', isHome: i % 2 === 0, played: true, result: { gf: 1, ga: 0 } }));
const SAVE = {
  name: 'Test Registro Stagione', nation: 'Italia', avatarId: 0, age: 24, position: 'ATT', foot: 'R',
  season: 3, week: 38, weekLived: true, proStatus: 'pro',
  club: { id: 'par', n: 'FC Partenope', a: 'PRT', p: 70, c: '#38bdf8', c2: '#0c4a6e', nat: '🇮🇹', lg: 'Lega A' },
  contract: { years: 3, wage: 500000 }, stats: {}, ovr: 78, form: 70, morale: 70, fatigue: 20,
  coachTrust: 70, popularity: 50, value: 10, goals: 10, assists: 5, matches: 3,
  matchHistory: [], history: [], log: [], diary: [], totalGoals: 10, totalAssists: 5, totalMatches: 3,
  calendar: cal, standings: [], playedMd: { s: 3, md: [1, 2, 3] },
};

const page = await b.newPage();
await installCdnRoutes(page);
page.on('pageerror', e => errs.push(e.message.slice(0, 160)));
await page.addInitScript(([s, rosso]) => {
  try {
    window.__CPM_GLB = false; if (rosso) window.__CPM_NO_G999 = true;
    if (!sessionStorage.getItem('g999-seeded')) { sessionStorage.setItem('g999-seeded', '1'); localStorage.setItem('cpm-v3', JSON.stringify({ player: s, savedAt: Date.now(), version: 9 })); }
    localStorage.setItem('cpm-intro-seen', '1');
  } catch (e) { }
}, [SAVE, ROSSO]);
const entra = async () => {
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'domcontentloaded' });
  await sleep(2600);
  try { await page.getByText(/continua|riprendi/i).first().click({ timeout: 4000 }); } catch (e) { console.log('  (nessun bottone Continua)'); }
  await page.waitForFunction(() => !!(window.__CPM_CAREER && window.__CPM_CAREER.snapshot), { timeout: 30000 });
  await sleep(900);
};
await entra();
const r = await page.evaluate(() => { const C = window.__CPM_CAREER; const r = C.startNewSeason(); C.dismiss(); return r; });
await sleep(1500);
const mem = await page.evaluate(() => { const s = window.__CPM_CAREER.snapshot(); return { season: s.season, playedMd: s.playedMd }; });
await sleep(1200); // autosave
await entra();
const ric = await page.evaluate(() => { const s = window.__CPM_CAREER.snapshot(); return { season: s.season, playedMd: s.playedMd }; });

console.log(`braccio ${ROSSO ? 'ROSSO (__CPM_NO_G999)' : 'verde'} · startNewSeason=${r}`);
console.log(`  memoria     : ${JSON.stringify(mem)}`);
console.log(`  ricaricato  : ${JSON.stringify(ric)}`);
const uguali = JSON.stringify(mem.playedMd) === JSON.stringify(ric.playedMd);
const misurato = r === true && mem.season === 4 && ric.season === 4;
let ok;
if (!misurato) { console.log('❌ NON GIUDICATO — il cambio di stagione non e\' avvenuto (stagione attesa 4)'); ok = false; }
else if (ROSSO) { ok = !uguali && mem.playedMd && mem.playedMd.s === 3; console.log(ok ? '✅ il rosso VEDE il difetto: memoria ≠ ricaricato' : '❌ il rosso NON vede il difetto: guardiano cieco'); }
else { ok = uguali && mem.playedMd && mem.playedMd.s === 4 && Array.isArray(mem.playedMd.md) && mem.playedMd.md.length === 0; console.log(ok ? '✅ PASS — registro {s:4,md:[]} uguale in memoria e dopo il caricamento' : '❌ FAIL — registro diverso fra memoria e caricamento'); }
if (errs.length) { console.log('❌ pageerror:', errs.slice(0, 3).join(' | ')); ok = false; }
await b.close(); srv.close();
process.exit(ok ? 0 : 2);
