#!/usr/bin/env node
/* [giro 1602] GUARDIANO testi-1602 — i racconti del primo anno da pro al momento giusto, e solo su fatti veri
   (riprodotti con misura-primavera-1601 → misura-racconti-1480 su tre carriere nuove, dopo aver insegnato alla sonda a rispondere
   all'intervista settimanale: senza, la fila delle finestre restava ferma e il primo anno da pro non si leggeva).
   Condizioni degli eventi della settimana (WEEKLY_IMPULSES e VITA_EVENTS, src/03) e della critica (_criticaOk, src/02):
   · firma del primo contratto (usciva alla 4ª, 10ª e 18ª settimana) solo nelle prime 3; armadietto (12ª-15ª) nelle prime 6;
     prima busta paga (7ª, 19ª) nelle prime 6; battesimo dello spogliatoio nelle prime 8; regole del veterano nelle prime 10;
   · la vacanza in una citta' lontana (usciva alla 4ª, in pieno campionato) solo nella sosta di Natale (19ª);
   · in Primavera «il bar ha incorniciato la tua prima convocazione» solo dopo una convocazione in prima squadra (usciva con 0);
   · «I media ti criticano aspramente dopo una brutta prestazione» solo se l'ultima gara l'hai giocata (usciva dopo una squalifica).
   Verde: tutto giusto. Rosso window.__CPM_NO_G1602: i casi falsi tornano veri. Esce 0 solo se il verde e' giusto E il rosso vede. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript((r) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1602 = 1; }, rosso);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => typeof WEEKLY_IMPULSES !== 'undefined' && typeof VITA_EVENTS !== 'undefined' && typeof _criticaOk === 'function', null, { timeout: 90000 });
  const A = await page.evaluate(() => {
    const ev = id => WEEKLY_IMPULSES.find(e => e.id === id) || VITA_EVENTS.find(e => e.id === id); const c = (id, p) => { try { return !!ev(id).cond(p); } catch (e) { return 'err:' + e.message; } };
    const club = { id: 'juve', n: 'FC Zebre', a: 'ZBR', p: 80, lg: 'Lega A', nat: '🇮🇹' };
    const vinta = [{ season: 2, week: 3, won: true, drew: false, rating: 7, goals: 1 }];
    const pro = { name: 'Sonda Pro', season: 2, proSeason: 2, week: 2, age: 18, proStatus: 'pro', isU18: false, squadRole: 'riserva', club, contract: { duration: 3, wage: 6400, expiresAtSeason: 4 },
      bankBalance: 25000, popularity: 60, hasAgent: true, history: [], matchHistory: vinta, log: [], diary: [] };
    const prim = { ...pro, season: 1, proSeason: undefined, week: 6, age: 17, proStatus: 'u18', isU18: true, squadRole: 'primavera', contract: undefined, bankBalance: 0,
      club: { ...club, n: 'FC Zebre Primavera', isU18: true, lg: 'Primavera 1' } };
    const w = (p, n) => ({ ...p, week: n });
    return {
      firmaPresto: c('wi_pro_firma', w(pro, 2)), firmaTardi: c('wi_pro_firma', w(pro, 10)),
      armadiettoPresto: c('wi_pro_armadietto', w(pro, 3)), armadiettoTardi: c('wi_pro_armadietto', w(pro, 15)),
      bustaPresto: c('wi_es_busta', w(pro, 3)), bustaTardi: c('wi_es_busta', w(pro, 19)),
      battesimoPresto: c('wi_pro_battesimo', w(pro, 5)), battesimoTardi: c('wi_pro_battesimo', w(pro, 12)),
      regolaPresto: c('wi_pro_regola', w(pro, 8)), regolaTardi: c('wi_pro_regola', w(pro, 14)),
      vacanzaNatale: c('vita_raro_estero', w(pro, 19)), vacanzaSettembre: c('vita_raro_estero', w(pro, 4)),
      barConv: c('wi_es_bar', { ...prim, ps153: { s: 1, chiamate: 1, presenze: 0 } }), barSenza: c('wi_es_bar', prim),
      criticaGiocata: !!_criticaOk({ matchHistory: [{ won: false, drew: false, rating: 5.8 }] }),
      criticaSqualifica: !!_criticaOk({ matchHistory: [{ won: false, drew: false, rating: null, squalificato: true }] }) };
  });
  await page.close(); return { A, err };
}
const V = await braccio(false), R = await braccio(true);
await browser.close(); srv.close();
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
const veri = ['firmaPresto', 'armadiettoPresto', 'bustaPresto', 'battesimoPresto', 'regolaPresto', 'vacanzaNatale', 'barConv', 'criticaGiocata'];
const falsi = ['firmaTardi', 'armadiettoTardi', 'bustaTardi', 'battesimoTardi', 'regolaTardi', 'vacanzaSettembre', 'barSenza', 'criticaSqualifica'];
const verde = veri.every(k => V.A[k] === true) && falsi.every(k => V.A[k] === false) && !V.err.length;
const rossoVede = falsi.every(k => R.A[k] === true) && !R.err.length;
const sbagli = [...veri.filter(k => V.A[k] !== true), ...falsi.filter(k => V.A[k] !== false)];
console.log(`verde ${verde ? 'giusto' : 'SBAGLIATO: ' + sbagli.join(',')} · rosso ${rossoVede ? 'vede' : 'NON VEDE: ' + falsi.filter(k => R.A[k] !== true).join(',')}`);
process.exit(verde && rossoVede ? 0 : 1);
