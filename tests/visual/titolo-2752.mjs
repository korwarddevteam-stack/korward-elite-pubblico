/* [giro 2752 · PO-2979] Il titolo dopo un provino parla dell'interesse dei club sui tre provini insieme, mai di «prova».
   Caso del test critico 7.999.719: un provino con voto 8 e nessun gol lascia la misura dei provini in fascia 1 e il titolo
   diceva «Prova sufficiente», che a un giocatore nuovo pare un brutto voto. La ripresa riapre il riepilogo solo coi tre provini
   fatti (busta ph:"trial", giro 115): quattro casi, uno per fascia, l'ultimo voto 8 nel caso chiave, titolo letto a 360x640.
   I provini 1 e 2 usano la stessa riga del titolo (stessa fascia, stessa tabella).
   Verde: il titolo nomina i club o gli scout e non contiene «prova»/«provino»/«sufficiente»; il riepilogo e il tasto ci sono.
   Rosso window.__CPM_NO_G2752 (titoli di prima) → DEVE cadere sul caso del voto 8.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node titolo-2752.mjs [--rosso] */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso');
const OUT = path.join(ROOT, 'tests', 'visual', 'out'); fs.mkdirSync(OUT, { recursive: true });
const P = { name: 'Dario Ferrante', nation: 'Italia', avatarId: 0, age: 16, position: 'Attaccante', proStatus: 'u18', isU18: true, season: 1, week: 1,
  stats: { 'velocità': 62, tecnica: 62, fisico: 62, 'mentalità': 62, tiro: 62, passaggio: 62, dribbling: 62, posizionamento: 62 }, ovr: 62,
  totalGoals: 0, totalAssists: 0, totalMatches: 0, goals: 0, assists: 0, matches: 0, morale: 70, form: 70, coachTrust: 60, fatigue: 0, popularity: 20,
  log: [], history: [], matchHistory: [], transferOffers: [], offerHistory: [], contract: { duration: 1, wage: 577, expiresAtSeason: 2 }, trialsDone: 0, trialStats: [], u18Seasons: 0 };
const CASI = [
  { id: 'voto8-fascia1', tn: 2, res: [{ goals: 0, assists: 0, rating: 6.6 }, { goals: 0, assists: 0, rating: 6.2 }, { goals: 0, assists: 0, rating: 8 }], chiave: true },
  { id: 'basso-fascia0', tn: 2, res: [{ goals: 0, assists: 0, rating: 5.5 }, { goals: 0, assists: 0, rating: 5.8 }, { goals: 0, assists: 0, rating: 5.6 }] },
  { id: 'medio-fascia2', tn: 2, res: [{ goals: 1, assists: 0, rating: 7.2 }, { goals: 1, assists: 1, rating: 7.6 }, { goals: 1, assists: 0, rating: 7.4 }] },
  { id: 'sopra-fascia3', tn: 2, res: [{ goals: 3, assists: 1, rating: 8.6 }, { goals: 3, assists: 0, rating: 8.4 }, { goals: 2, assists: 2, rating: 8.5 }] },
];
const srv = await startServer(); const port = srv.address().port;
const browser = await launchBrowser();
const esiti = [];
try {
  for (const c of CASI) {
    const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    const page = await ctx.newPage(); await installCdnRoutes(page);
    const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
    await page.addInitScript(([pl, c, rosso]) => { window.__CPM_GLB = false; window.__CPM_RIEPILOGO915 = 1; if (rosso) window.__CPM_NO_G2752 = 1;
      if (!sessionStorage.getItem('p2752')) { localStorage.clear(); localStorage.setItem('cpm-intro-seen', '1');
        localStorage.setItem('cpm-trial-prog', JSON.stringify({ ph: 'trial', p: pl, tn: c.tn, res: c.res, opps: ['t_reg', 't_acc', 't_rap'], slot: 0 })); sessionStorage.setItem('p2752', '1'); } }, [P, c, ROSSO]);
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 90000 });
    let r = null;
    try {
      await page.waitForSelector('[data-cpm="provino-post"]', { timeout: 90000 }); await sleep(600);
      r = await page.evaluate(() => { const root = document.querySelector('[data-cpm="provino-post"]');
        const righe = root.innerText.split('\n').map(s => s.trim()).filter(Boolean);
        const i = righe.findIndex(l => /COMPLETATO/.test(l)); return { titolo: i >= 0 ? righe[i + 1] : null, misura: !!document.querySelector('[data-cpm="provino-misura915"]') }; });
      if (c.chiave) await page.screenshot({ path: path.join(OUT, `titolo-2752-${ROSSO ? 'rosso' : 'verde'}.png`) });
    } catch (e) { r = null; }
    const buono = !!(r && r.titolo && /club|scout/i.test(r.titolo) && !/prova|provino|sufficiente/i.test(r.titolo) && r.misura && !err.length);
    console.log(`  ${c.id}: «${r && r.titolo}» misura ${r && r.misura} errori ${err.length} → ${buono ? 'ok' : 'NO'}`);
    esiti.push({ ...c, r, buono });
    await ctx.close();
  }
} finally { await browser.close(); srv.close(); }
const visti = esiti.filter(e => e.r && e.r.titolo);
if (visti.length < CASI.length) { console.log(`NON GIUDICATO: riepilogo visto in ${visti.length} casi su ${CASI.length}`); process.exit(2); }
if (!ROSSO) { const ok = esiti.every(e => e.buono); console.log(ok ? 'VERDE: PASSA (4 casi, titolo sui club)' : 'VERDE: CADE'); process.exit(ok ? 0 : 1); }
const cade = !esiti.find(e => e.chiave).buono; console.log(cade ? 'ROSSO: CADE come atteso (voto 8 → titolo di prima)' : 'ROSSO: NON CADE'); process.exit(cade ? 0 : 1);
