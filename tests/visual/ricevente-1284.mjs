#!/usr/bin/env node
/* GUARDIANO [giro 1284, PO-1511] UNA SCENA FORZATA SCEGLIE IL RICEVENTE DAL POSTO DEL CALCIO D'INIZIO.
   Rosso del treno grande: passaggio-795 braccio F, «gi38 riceve #8, poi #9» sullo stesso seme. Misurato: nelle scene forzate i compagni li
   muove il ciclo di lettura a orologio da polso e la scena dopo eredita dove sono rimasti, quindi chi riceve in gi38 dipendeva da quanto
   tempo era passato prima di gi27 (0 s: sempre #9 · 4 s: sempre #8 · 0,6 s: a caso).
   Qui: stessa fila gi27 -> gi38 (teatro acceso, attesa ferma 3,5 s come in passaggio-795) con 0 s e con 4 s d'attesa prima di gi27.
   Verde: lo stesso ricevente nelle due attese. Rosso (CPM_ROSSO1284=1 = __CPM_NO_G1284, la scelta dalle posizioni del momento): diverso.
   Un passaggio non letto = NON GIUDICATO (uscita 2). */
import { startServer, launchBrowser, installCdnRoutes, openMatch, forceSituation, sleep, waitBallSettle } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_ROSSO1284;
const srv = await startServer(); const port = srv.address().port;
const b = await launchBrowser();
async function fila(attesa) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } });
  await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = false; window.__CPM_PRESENT = 1; if (r) window.__CPM_NO_G1284 = 1; }, ROSSO);
  await openMatch(page, port); await sleep(attesa);
  let ri = null;
  for (const gi of [27, 38]) {
    await forceSituation(page, gi, { settle: 400, choose: true });
    await waitBallSettle(page, { maxMs: 6000, quietMs: 600, minMs: 0, pollMs: 110 });
    if (gi === 38) { await page.evaluate(() => { window.__CPM_FROZEN = true; }); await sleep(3500); await page.evaluate(() => { window.__CPM_FROZEN = false; }); }
    await page.evaluate(() => { window.__CPM_PASS795 = []; window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(0); });
    let p = null; for (let k = 0; k < 40 && !p; k++) { await sleep(100); p = await page.evaluate(() => (window.__CPM_PASS795 || [])[0] || null); }
    if (gi === 38) ri = p ? p.ri : null;
  }
  await page.close(); return ri;
}
const a = await fila(0), z = await fila(4000);
await b.close(); srv.close();
console.log(`gi38 riceve #${a} con 0 s d'attesa, #${z} con 4 s · braccio ${ROSSO ? 'ROSSO (__CPM_NO_G1284)' : 'verde'}`);
if (a == null || z == null || a < 0 || z < 0) { console.log('❌ NON GIUDICATO: passaggio di gi38 non letto'); process.exit(2); }
if (ROSSO) { if (a !== z) { console.log('✅ ricevente-1284 (braccio rosso: il guardiano vede il difetto)'); process.exit(0); } console.log('❌ ricevente-1284 rosso CIECO: stesso ricevente anche con la scelta di prima'); process.exit(1); }
if (a === z) { console.log('✅ ricevente-1284 (braccio verde)'); process.exit(0); }
console.log('❌ ricevente-1284: il ricevente dipende dall\'attesa prima della scena'); process.exit(1);
