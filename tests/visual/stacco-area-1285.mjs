#!/usr/bin/env node
/* [giro 1285 PO-1512] GUARDIANO stacco-area-1285: LO STACCO SULL'AREA DOPO IL CROSS DELL'EROE PASSA DAL NERO.
   Il giro 1281 spostava la camera sull'area nel fotogramma in cui il pallone del cross partiva: 11,9 u di camera a vista, senza
   nero (rosso del treno grande dribbling-226 su gi100 «roulette» + cross, 2 esecuzioni su 2, Chrome 161). Strumento: quello del
   dribbling-226 (lib/dribbling-226.mjs, testimone __CPM_G226W, GLB acceso, pagina nuova per esecuzione), sulla stessa azione
   (CPM_GI 100, CPM_K 0, esito riuscito), CPM_N esecuzioni (default 2).
   Verde: 0 salti di camera fuori dagli stacchi in tutte le esecuzioni, e lo stacco sull'area c'e' (__CPM_C1281 >= 1).
   Rosso (CPM_ROSSO1285=1 → window.__CPM_NO_G1285, cambio immediato del giro 1281): almeno un salto in ogni esecuzione.
   Esecuzione senza lo stacco sull'area o non giudicata = rossa (non giudicato = rosso).
   Uso: CPM_CHROME=/opt/pw-browsers/chromium node stacco-area-1285.mjs && CPM_ROSSO1285=1 node stacco-area-1285.mjs */
import { startServer, launchBrowser, installCdnRoutes, openMatch } from './lib/harness.mjs';
import { INIT, catalogo, esegui, rigaBreve, sleep } from './lib/dribbling-226.mjs';
const GI = +(process.env.CPM_GI || 100), K = +(process.env.CPM_K || 0), N = +(process.env.CPM_N || 2), ROSSO = process.env.CPM_ROSSO1285 === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const esiti = [];
for (let n = 0; n < N; n++) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(INIT); await page.addInitScript(r => { window.__CPM_REC1281 = 1; if (r) window.__CPM_NO_G1285 = 1; }, ROSSO);
  let r = null, c81 = 0;
  try {
    await openMatch(page, port);
    await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 60000 }).catch(() => {});
    await sleep(600);
    const TOT = await page.evaluate(() => SITUATIONS.length); const cat = await catalogo(page);
    const a = cat.find(x => x.gi === GI && x.k === K);
    if (!a) r = { nonGiud: `azione gi${GI} k${K} non nel catalogo` };
    else { await page.evaluate(() => { window.__CPM_C1281 = 0; }); r = await esegui(page, { ...a, out: 'success' }, { totale: TOT }); c81 = await page.evaluate(() => window.__CPM_C1281 | 0); }
  } catch (e) { r = { nonGiud: String(e.message || e).slice(0, 120) }; }
  await page.close().catch(() => {});
  const giud = !!(r && r.giudicata && r.m), salti = giud ? r.m.camera.salti : null;
  esiti.push({ giud, salti, c81 });
  console.log(`  ${n + 1}/${N} · ${giud ? rigaBreve(r) : 'NON GIUDICATA: ' + (r && (r.nonGiud || r.errore))} · stacco sull'area ${c81}`);
}
await b.close(); srv.close();
const ok = ROSSO ? esiti.every(e => e.giud && e.salti >= 1) : esiti.every(e => e.giud && e.salti === 0 && e.c81 >= 1);
console.log(`\n${ok ? '✅' : '❌'} stacco-area-1285 ${ROSSO ? 'ROSSO (atteso: salto in ogni esecuzione)' : 'VERDE (atteso: nessun salto, stacco presente)'} · salti ${esiti.map(e => e.salti).join('/')} · stacchi ${esiti.map(e => e.c81).join('/')}`);
process.exit(ok ? 0 : 1);
