#!/usr/bin/env node
/* [giro 1606] GUARDIANO testi-1606 — le promesse del presidente (PROM873, src/03) contro i fatti:
   · la promessa fatta dal presidente del club che hai lasciato (cambio di squadra a gennaio) a scadenza veniva giudicata sul club
     NUOVO: «Il mercato promesso dal presidente ha dato i suoi frutti» o «non si è visto», con morale e fiducia; e la scheda del club
     nuovo mostrava «Le promesse del presidente» di prima. Ora decade in silenzio;
   · «Ti promette un futuro da titolare» usciva anche al leader della squadra (per la verifica gia' titolare).
   Verde giusto, rosso window.__CPM_NO_G1606 rifa' i testi falsi. Esce 0 solo se il verde e' giusto E il rosso vede. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript((r) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1606 = 1; }, rosso);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => typeof risolvi873 === 'function' && typeof WEEKLY_EVENTS !== 'undefined', null, { timeout: 90000 });
  const A = await page.evaluate(() => {
    const nuovo = { id: 'atm', n: 'AT Manzanares' }, vecchio = { id: 'rom', n: 'FC Capitale' };
    const st = [{ id: 'atm', n: 'AT Manzanares', pts: 40, gd: 10, gf: 30 }, { id: 'x', n: 'FC X', pts: 30, gd: 0, gf: 20 }];
    const p = { name: 'Sonda', season: 4, week: 26, proStatus: 'pro', club: nuovo, standings: st, morale: 70, coachTrust: 60,
      promPres873: [{ t: 'mercato', s: 4, w: 16, scad: 26, esito: null, cid: 'rom' }] };
    const r = risolvi873(p);
    const stessoClub = risolvi873({ ...p, club: vecchio, promPres873: [{ t: 'mercato', s: 4, w: 16, scad: 26, esito: null, cid: 'rom' }] });
    const ev = WEEKLY_EVENTS.find(e => /Ti promette un futuro da titolare/.test(e.txt));
    const base = { proStatus: 'pro', age: 22, club: nuovo, season: 4, week: 10, pres870: { v: 0 } };
    let cl = null; try { cl = !!ev.cond({ ...base, squadRole: 'leader' }); } catch (e) { cl = 'err ' + e.message; }
    let cr = null; try { cr = !!ev.cond({ ...base, squadRole: 'rotazione' }); } catch (e) { cr = 'err ' + e.message; }
    return { vecchioGiudicato: !!(r && r.righe && r.righe.length), moraleMosso: !!(r && r.campi && r.campi.morale !== 70),
      stessoClubGiudicato: !!(stessoClub && stessoClub.righe && stessoClub.righe.length), titolareAlLeader: cl, titolareInRotazione: cr };
  });
  await page.close(); return { A, err };
}
const V = await braccio(false), R = await braccio(true);
await browser.close(); srv.close();
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
const falsi = ['vecchioGiudicato', 'moraleMosso', 'titolareAlLeader'], veri = ['stessoClubGiudicato', 'titolareInRotazione'];
const verde = falsi.every(k => V.A[k] === false) && veri.every(k => V.A[k] === true) && !V.err.length;
const rossoVede = falsi.every(k => R.A[k] === true) && !R.err.length;
console.log(`verde ${verde ? 'giusto' : 'SBAGLIATO'} · rosso ${rossoVede ? 'vede' : 'NON VEDE'}`);
process.exit(verde && rossoVede ? 0 : 1);
