/* [giro 2437 · PO-2664] guardiano: i voti muovono la fiducia del mister (votiFid2437, src/17) e il ruolo ha un posto minimo dal margine
   ovr-prestigio (calcSquadRole, src/08). Scelta di Antonio 25/12 20:08 «Voti e posto minimo».
   A  voti: 5 partite nuove a 7,6 → +3; 4 a 7,2 → +1; 6,8 → 0; a 5,0 → -6; a 6,2 → 0; senza rating/non convocato → 0; Primavera non toccata;
      al primo passaggio (senza contatore) niente arretrati; cambio stagione = si riparte dal contatore, nessun salto.
   B  posto minimo (mai titolare, evita solo la Primavera): ovr 91 fiducia 5 in club da 99 (margine -8) → almeno riserva; margine >= -3 → rotazione;
      ovr 70 in club da 99 (-29) → primavera con fiducia 5; Primavera sempre primavera.
   C  pagina vera: una partita giocata da 8,0 con fiducia 40 la alza, ma il tetto dei risultati (giro 2099) la ferma: con 6 gare a 7,6 e 0 gol il tetto e' 94.
   Rosso window.__CPM_NO_G2437: i voti non muovono nulla e il ruolo torna a dipendere dalla sola fiducia. */
import fs from 'fs';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const fail = []; const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
const CLUB = { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 95, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' };
async function braccio(rosso) {
  const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(([r, C]) => { window.__CPM_GLB = false; window.__CPM_POP224 = 1; if (r) window.__CPM_NO_G2437 = 1;
    const st = {}; ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].forEach(k => st[k] = 50);
    if (!sessionStorage.getItem('g2437')) { sessionStorage.setItem('g2437', '1'); localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Prova Voti', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 2, week: 10, age: 24, ovr: 80, position: 'ATT',
      club: C, stats: st, form: 70, morale: 60, coachTrust: 40, fatigue: 10, squadRole: 'rotazione', matchHistory: [], contract: { duration: 3, wage: 5000, expiresAtSeason: 4 } } })); } }, [rosso, CLUB]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER && typeof votiFid2437 === 'function', null, { timeout: 30000 }); await sleep(1000);
  const U = await page.evaluate(() => { const mh = (r, n) => Array.from({ length: n }, () => ({ rating: r, goals: 0 }));
    const b = (h, extra) => ({ proStatus: 'pro', season: 1, week: 10, coachTrust: 50, fidN2437: { s: 1, n: 0 }, matchHistory: h, ...(extra || {}) });
    const t = p => votiFid2437(p).coachTrust;
    return { alta: t(b(mh(7.6, 5))), media: t(b(mh(7.2, 4))), neutra2: t(b(mh(6.8, 5))), bassa: t(b(mh(5.0, 5))), neutra: t(b(mh(6.2, 5))),
      nonEntrato: t(b([{ rating: 0, minutesPlayed: 0, matchStatus: 'bench' }, { rating: 0, minutesPlayed: 0 }, { rating: 0 }])), nonEntratoRosso: (() => { window.__CPM_NO_G2437N = 1; const x = t(b([{ rating: 0, minutesPlayed: 0, matchStatus: 'bench' }, { rating: 0, minutesPlayed: 0 }, { rating: 0 }])); window.__CPM_NO_G2437N = undefined; return x; })(), giocataBassa: t(b([{ rating: 5.0, minutesPlayed: 20 }])),
      senzaVoto: t(b([{ rating: null }, { nonConvocato: true, rating: 7.8 }, { squalificato: true, rating: 7.8 }])),
      prim: t(b(mh(7.6, 5), { proStatus: 'u18' })), primoPassaggio: votiFid2437({ proStatus: 'pro', season: 1, coachTrust: 50, matchHistory: mh(7.6, 9) }).coachTrust,
      stagione: votiFid2437({ ...b(mh(7.6, 3)), season: 2 }).coachTrust, secondoGiro: (() => { const p1 = votiFid2437(b(mh(7.6, 5))); return votiFid2437(p1).coachTrust; })(),
      r1: calcSquadRole({ proStatus: 'pro', ovr: 91, coachTrust: 5, club: { p: 99 }, matchHistory: [] }), r2: calcSquadRole({ proStatus: 'pro', ovr: 91, coachTrust: 5, club: { p: 85 }, matchHistory: [] }),
      r3: calcSquadRole({ proStatus: 'pro', ovr: 70, coachTrust: 5, club: { p: 99 }, matchHistory: [] }), r4: calcSquadRole({ proStatus: 'u18', ovr: 95, coachTrust: 90, club: { p: 60 }, matchHistory: [] }),
      r5: calcSquadRole({ proStatus: 'pro', ovr: 91, coachTrust: 5, club: { p: 91 }, matchHistory: [] }), r6: calcSquadRole({ proStatus: 'pro', ovr: 91, age: 33, coachTrust: 5, club: { p: 91 }, matchHistory: [] }) }; });
  /* C: pagina vera. Il contatore si arma al primo giro, poi arrivano 6 partite a 7,6 */
  await page.evaluate(() => window.__CPM_CAREER.patch({ coachTrust: 40 })); await sleep(1500);
  const arm = await page.evaluate(() => window.__CPM_CAREER.snapshot().fidN2437 || null);
  await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); window.__CPM_CAREER.patch({ matchHistory: [...(p.matchHistory || []), ...Array.from({ length: 6 }, () => ({ rating: 7.6, goals: 0, week: 9 }))] }); }); await sleep(2500);
  const P = await page.evaluate(() => window.__CPM_CAREER.snapshot().coachTrust);
  await page.close(); return { U, P, arm };
}
const V = await braccio(false), R = await braccio(true);
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
const u = V.U, ord = ['primavera', 'riserva', 'rotazione', 'titolare', 'leader'];
if (Math.abs(u.alta - 53) > 0.01) fail.push(`A: 5 partite a 7,6 → +3 (${u.alta})`);
if (Math.abs(u.media - 51) > 0.01) fail.push(`A: 4 partite a 7,2 → +1 (${u.media})`);
if (u.neutra2 !== 50) fail.push(`A: voti 6,8 (il voto neutro di difficolta-156) non spostano nulla (${u.neutra2})`);
if (Math.abs(u.bassa - 44) > 0.01) fail.push(`A: 5 partite a 5,0 → -6 (${u.bassa})`);
if (u.neutra !== 50) fail.push(`A: voti 6,2 → 0 (${u.neutra})`);
if (u.senzaVoto !== 50) fail.push(`A: senza voto / non convocato / squalificato → 0 (${u.senzaVoto})`);
if (u.nonEntrato !== 50) fail.push(`A: chi non entra in campo (minuti 0, voto 0) non perde fiducia (${u.nonEntrato}, dal giro 1325)`);
if (!(u.nonEntratoRosso < 47)) fail.push(`rosso 2437N: con __CPM_NO_G2437N il voto 0 torna a costare −1,2 a partita (${u.nonEntratoRosso})`);
if (u.giocataBassa !== 48.8) fail.push(`A: una gara giocata con voto 5,0 costa ancora 1,2 (${u.giocataBassa})`);
if (u.prim !== 50) fail.push(`A: la Primavera non e' toccata (${u.prim})`);
if (u.primoPassaggio !== 50) fail.push(`A: al primo passaggio niente arretrati (${u.primoPassaggio})`);
if (u.stagione !== 50) fail.push(`A: cambio stagione = si riparte, nessun salto (${u.stagione})`);
if (Math.abs(u.secondoGiro - 53) > 0.01) fail.push(`A: rilanciare senza nuove partite non conta due volte (${u.secondoGiro})`);
if (ord.indexOf(u.r1) < 1) fail.push(`B: ovr 91 in club da 99 con fiducia 5 almeno riserva, mai primavera (${u.r1})`);
if (ord.indexOf(u.r2) < 2 || ord.indexOf(u.r2) > 2) fail.push(`B: ovr 91 in club da 85 con fiducia 5: rotazione, mai titolare dal solo posto minimo (${u.r2})`);
if (u.r3 !== 'primavera') fail.push(`B: ovr 70 in club da 99 con fiducia 5 resta primavera (${u.r3})`);
if (u.r4 !== 'primavera') fail.push(`B: la Primavera resta primavera (${u.r4})`);
if (u.r6 !== 'primavera') fail.push(`B: da 31 anni (in calo) niente posto minimo (${u.r6})`);
if (u.r5 !== 'rotazione') fail.push(`B: margine 0 con fiducia 5: rotazione (${u.r5})`);
if (!(V.P > 40 && V.P <= 55)) fail.push(`C: pagina vera: 6 partite a 7,6 con fiducia 40 la alzano ma il tetto 2099 la ferma a 55 (${V.P}, contatore ${JSON.stringify(V.arm)})`);
if (R.U.alta !== 50 || R.U.r1 !== 'primavera' || R.P !== 40) fail.push(`rosso: senza il giro 2437 i voti non contano e il ruolo e' solo fiducia (${R.U.alta}/${R.U.r1}/${R.P})`);
await br.close(); srv.close();
if (fail.length) { console.log('ROSSO\n' + fail.join('\n')); process.exit(1); } console.log('VERDE fiducia-2437');
