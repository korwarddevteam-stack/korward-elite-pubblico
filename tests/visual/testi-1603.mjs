#!/usr/bin/env node
/* [giro 1603] GUARDIANO testi-1603 — racconti degli anni da pro contro i fatti (carriera di 7 stagioni con trasferimento in
   Liga Iberica, veterano di 31 anni fino al ritiro con infortunio di 12 settimane; sonda misura-racconti-1480).
   · la cena col procuratore («Succede una volta ogni mai») usciva due volte nella stessa carriera (S4 e S7): ora una sola;
   · il fisioterapista diceva «A trent'anni» a un giocatore di 34: dai 32 dice «Dopo i trent'anni».
   Verde: tutto giusto. Rosso window.__CPM_NO_G1603: i casi falsi tornano. Esce 0 solo se il verde e' giusto E il rosso vede. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript((r) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1603 = 1; }, rosso);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => typeof VITA_EVENTS !== 'undefined', null, { timeout: 90000 });
  const A = await page.evaluate(() => {
    const ev = id => VITA_EVENTS.find(e => e.id === id);
    const base = { name: 'Sonda Pro', season: 4, week: 12, age: 24, proStatus: 'pro', agent: { name: 'Roberto Manconi' }, hasAgent: true, vitaSeen: {} };
    const cena = ev('vita_agente_cena'), fisio = ev('vita_30_recupero');
    const tx = (e, p) => typeof e.txt === 'function' ? e.txt(p) : e.txt;
    return {
      cenaPrima: !!cena.cond(base),
      cenaSeconda: !!cena.cond({ ...base, season: 7, vitaSeen: { vita_agente_cena: { n: 1, at: 405 } } }),
      fisio31: /«A trent'anni/.test(tx(fisio, { ...base, age: 31 })),
      fisio34vecchio: /«A trent'anni/.test(tx(fisio, { ...base, age: 34 })) };
  });
  await page.close(); return { A, err };
}
const V = await braccio(false), R = await braccio(true);
await browser.close(); srv.close();
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
const veri = ['cenaPrima', 'fisio31'], falsi = ['cenaSeconda', 'fisio34vecchio'];
const verde = veri.every(k => V.A[k] === true) && falsi.every(k => V.A[k] === false) && !V.err.length;
const rossoVede = falsi.every(k => R.A[k] === true) && !R.err.length;
console.log(`verde ${verde ? 'giusto' : 'SBAGLIATO'} · rosso ${rossoVede ? 'vede' : 'NON VEDE'}`);
process.exit(verde && rossoVede ? 0 : 1);
