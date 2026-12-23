#!/usr/bin/env node
/* [giro 1605] GUARDIANO testi-1605 — la rassegna stampa di fine partita (generateLocalPressAnalysis, src/09) contro i fatti:
   · in una gara a eliminazione (coppa nazionale, turni KO europei e della Nazionale) niente «3 punti», «+3pts», «tre punti d'oro»,
     «la classifica non sorride», «un punto è un punto» (titoli, parole del mister e dell'eroe, reazioni dei tifosi);
   · nel pareggio «a quota N gol stagionali» usava i gol della partita: su un pari senza gol diceva «a quota 0» a chi ne aveva 15;
   · in campionato i punti restano.
   Verde giusto, rosso window.__CPM_NO_G1605 fa tornare i testi falsi. Esce 0 solo se il verde e' giusto E il rosso vede. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript((r) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1605 = 1; }, rosso);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => typeof generateLocalPressAnalysis === 'function', null, { timeout: 90000 });
  const A = await page.evaluate(() => {
    const testo = r => [...(r.headlines || []), ...(r.quotes || []), ...(r.fanReactions || []), r.tacticalNote || ''].join(' \n ');
    const tutti = (mr, pp, ctx) => { let t = ''; for (let w = 1; w <= 30; w++) t += testo(generateLocalPressAnalysis({ ...mr, opponent: 'FC Prova' }, { name: 'Luca Ferri', club: 'FC Zebre', ...pp }, { season: 3, week: w, matchHistory: [], records: { topSeasonGoals: 15 }, ...ctx })) + ' \n '; return t; };
    const koVinta = tutti({ won: true, drew: false, homeScore: 2, awayScore: 0 }, { goals: 1, assists: 0, rating: 7.4 }, { ko1605: true });
    const koVintaSenzaGol = tutti({ won: true, drew: false, homeScore: 1, awayScore: 0 }, { goals: 0, assists: 0, rating: 6.6 }, { ko1605: true });
    const koPari = tutti({ won: false, drew: true, homeScore: 1, awayScore: 1 }, { goals: 0, assists: 0, rating: 6.5 }, { ko1605: true });
    const lgPari = tutti({ won: false, drew: true, homeScore: 0, awayScore: 0 }, { goals: 0, assists: 0, rating: 6.3 }, {});
    const lgVinta = tutti({ won: true, drew: false, homeScore: 2, awayScore: 0 }, { goals: 1, assists: 0, rating: 7.4 }, {});
    return {
      koPuntiVinta: /punt|\+3pts/i.test(koVinta + koVintaSenzaGol), koClassifica: /classifica non sorride|un punto/i.test(koPari),
      quotaZero: /a quota 0 gol stagionali/.test(lgPari), lgPunti: /3 punti|\+3pts|Tre punti/.test(lgVinta) };
  });
  await page.close(); return { A, err };
}
const V = await braccio(false), R = await braccio(true);
await browser.close(); srv.close();
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
const falsi = ['koPuntiVinta', 'koClassifica', 'quotaZero'];
const verde = falsi.every(k => V.A[k] === false) && V.A.lgPunti === true && !V.err.length;
const rossoVede = falsi.every(k => R.A[k] === true) && !R.err.length;
console.log(`verde ${verde ? 'giusto' : 'SBAGLIATO'} · rosso ${rossoVede ? 'vede' : 'NON VEDE'}`);
process.exit(verde && rossoVede ? 0 : 1);
