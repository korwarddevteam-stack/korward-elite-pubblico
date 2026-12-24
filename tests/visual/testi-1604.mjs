#!/usr/bin/env node
/* [giro 1604] GUARDIANO testi-1604 — il post sui social dopo la partita importante dice solo cio' che e' successo
   (riprodotto nelle carriere del giro 1603: post aperti dopo FC Merseyside 2-2, FC Paris 0-0, FC Bergamo 1-3 in finale).
   Prima: «Una sconfitta non ci definisce» e «Si perde quando...» dopo un pareggio; «Tre punti» dopo una coppa; «Felice per il gol»
   senza gol; dopo una sconfitta col tuo gol il post festeggiava («CHE SERATA!»). Funzione scriviPost853 (src/07).
   Verde: nessuna frase falsa su 5 fatti x 3 toni x 60 semi, e ogni frase della tabella VERO1604 esiste nei testi.
   Rosso window.__CPM_NO_G1604: le frasi false tornano. Esce 0 solo se il verde e' giusto E il rosso vede. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript((r) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1604 = 1; }, rosso);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => typeof scriviPost853 === 'function' && typeof VERO1604 !== 'undefined', null, { timeout: 90000 });
  const A = await page.evaluate(() => {
    const tutte = new Set(); for (const t of Object.values(TESTI853)) for (const k of ['bene', 'male']) t[k].forEach(x => tutte.add(x));
    const mancanti = Object.keys(VERO1604).filter(k => !tutte.has(k));
    const fatti = {
      pareggioGol: { won: false, drew: true, g: 1, r: 7.6, cup: false }, pareggio: { won: false, drew: true, g: 0, r: 8.1, cup: false },
      sconfittaGol: { won: false, drew: false, g: 1, r: 7.8, cup: true }, coppaVinta: { won: true, drew: false, g: 2, r: 8.4, cup: true },
      vittoriaSenzaGol: { won: true, drew: false, g: 0, r: 8.2, cup: false } };
    const falso = (t, q) => {
      if (/Tre punti/.test(t) && !(q.won && !q.cup)) return true;
      if (/Felice per il gol|^Gol[ ,]|Mi tenevano/.test(t) && !(q.g > 0)) return true;
      if (/vittoria|quando entro in campo è per vincere/i.test(t) && !q.won) return true;
      if (/Una sconfitta|^Si perde/.test(t) && (q.won || q.drew)) return true;
      if (/CHE SERATA|Serata da ricordare|ho risposto io/.test(t) && !q.won && !q.drew) return true;
      return false; };
    const sbagli = [];
    for (const [k, f] of Object.entries(fatti)) for (const tono of ['umile', 'carico', 'polemico']) for (let i = 0; i < 60; i++) {
      const q = { ...f, sn: 3, wk: i + 1, opp: 'FC Prova' }; const t = scriviPost853({ name: 'Sonda ' + i, season: 3, week: i + 1 }, q, tono).txt;
      if (falso(t, q)) sbagli.push(k + '/' + tono + ': ' + t.slice(0, 50)); }
    return { mancanti, sbagli: [...new Set(sbagli)] };
  });
  await page.close(); return { A, err };
}
const V = await braccio(false), R = await braccio(true);
await browser.close(); srv.close();
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R).slice(0, 600));
const verde = !V.A.mancanti.length && !V.A.sbagli.length && !V.err.length;
const rossoVede = R.A.sbagli.length > 0 && !R.err.length;
console.log(`verde ${verde ? 'giusto' : 'SBAGLIATO'} · rosso ${rossoVede ? 'vede (' + R.A.sbagli.length + ' frasi false)' : 'NON VEDE'}`);
process.exit(verde && rossoVede ? 0 : 1);
