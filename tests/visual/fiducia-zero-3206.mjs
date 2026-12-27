#!/usr/bin/env node
/* [giro 3206 · PO-3433] GUARDIANO: la fiducia del mister 0 vale 0, non 60 (il default 60 e' solo per il dato mancante). Prima `coachTrust||60`
   leggeva 0 come 60: con fiducia a zero il club non rifiutava il rinnovo e ogni +5 ripartiva da 65.
   Verde: propostaRinnovo2384 con fiducia 0 rifiuta; con fiducia mancante (undefined) non rifiuta (default 60). Rosso: build di main senza la correzione
   (CPM_HTML_ROSSO non serve: si lancia con la cartella di un'altra copia, vedi rapporto). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(), page = await b.newPage();
await installCdnRoutes(page);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`);
await page.waitForFunction(() => typeof propostaRinnovo2384 === 'function', null, { timeout: 120000 });
const r = await page.evaluate(() => { const base = { age: 28, ovr: 70, proStatus: 'pro', club: { id: 'x', n: 'X', p: 60 }, contract: { wage: 800, yearsLeft: 0 }, matchHistory: [], hasAgent: false };
  return { zero: propostaRinnovo2384({ ...base, coachTrust: 0 }).rifiuta, mancante: propostaRinnovo2384({ ...base }).rifiuta, alta: propostaRinnovo2384({ ...base, coachTrust: 80 }).rifiuta }; });
await b.close(); srv.close(); console.log(JSON.stringify(r));
const ok = r.zero === true && r.mancante === false && r.alta === false;
console.log(ok ? 'VERDE fiducia-zero-3206' : 'ROSSO fiducia-zero-3206'); process.exit(ok ? 0 : 1);
