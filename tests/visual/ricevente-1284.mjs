#!/usr/bin/env node
/* GUARDIANO [giro 1284, PO-1511] UNA SCENA FORZATA SCEGLIE IL RICEVENTE DAL POSTO DEL CALCIO D'INIZIO.
   Rosso del treno grande: passaggio-795 braccio F, «gi38 riceve #8, poi #9» sullo stesso seme. Misurato: nelle scene forzate i compagni li
   muove il ciclo di lettura a orologio da polso e la scena dopo eredita dove sono rimasti, quindi chi riceve dipendeva da quanto tempo era
   passato prima.
   [giro 3304] La sola coppia gi27 -> gi38 non separava piu' (il braccio rosso dava #9 due volte): e sotto carico quattro secondi sono pochi fotogrammi. Ora
   gli stessi passaggi si giocano in due file con davanti una scena diversa (gi27 al centro, gi90 davanti alla porta): i compagni arrivano da posti diversi. Verde: lo stesso ricevente in tutte. Rosso (CPM_ROSSO1284=1 = __CPM_NO_G1284, la scelta dalle posizioni
   del momento): diverso in almeno 3 (vedi RAPPORTO-giro3304). Un passaggio non letto = NON GIUDICATO (uscita 2). */
import { startServer, launchBrowser, installCdnRoutes, openMatch, forceSituation, sleep, waitBallSettle } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_ROSSO1284, GI = (process.env.CPM_GI || '38,23,24,28,39'/* fuori gi77 e gi126: palla in aria, chi riceve dipende ancora dalla scena forzata prima (solo banco, in partita la scena non e' forzata) */).split(',').map(Number);
const srv = await startServer(); const port = srv.address().port;
const b = await launchBrowser();
async function fila(prima) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } });
  await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = false; window.__CPM_PRESENT = 1; if (r) window.__CPM_NO_G1284 = 1; }, ROSSO);
  await openMatch(page, port);
  const o = [];
  for (const [gi, conta] of GI.flatMap(g => [[prima, 0], [g, 1]])) {
    await forceSituation(page, gi, { settle: 400, choose: true });
    await waitBallSettle(page, { maxMs: 4000, quietMs: 400, minMs: 0, pollMs: 110 });
    await page.evaluate(() => { const k = (window.__CPM_ACTS() || []).findIndex(l => /passa|filtrante|uno-due|lancio|servi|sponda|appoggi|scarica/i.test(String(l)));
      window.__CPM_PASS795 = []; window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(k < 0 ? 0 : k); });
    if (!conta) { await sleep(1500); continue; }
    let p = null; for (let k = 0; k < 80 && !p; k++) { await sleep(100); p = await page.evaluate(() => (window.__CPM_PASS795 || [])[0] || null); }
    o.push(p ? p.ri : null);
  }
  await page.close(); return o;
}
const [a, z] = await Promise.all([fila(27), fila(90)]);
await b.close(); srv.close();
const diversi = GI.filter((g, i) => a[i] !== z[i]).length, persi = GI.filter((g, i) => a[i] == null || z[i] == null || a[i] < 0 || z[i] < 0);
GI.forEach((g, i) => console.log(`gi${g} riceve #${a[i]} dopo gi27, #${z[i]} dopo gi90`)); console.log(`ricevente diverso in ${diversi} scene su ${GI.length} · braccio ${ROSSO ? 'ROSSO (__CPM_NO_G1284)' : 'verde'}`);
if (persi.length) { console.log(`❌ NON GIUDICATO: passaggio non letto in gi${persi.join(', gi')}`); process.exit(2); }
const ok = ROSSO ? diversi >= 3 : diversi === 0;
console.log(ok ? `✅ ricevente-1284 (braccio ${ROSSO ? 'rosso: il guardiano vede il difetto' : 'verde'})` : ROSSO ? '❌ ricevente-1284 rosso CIECO: stesso ricevente anche con la scelta di prima' : '❌ ricevente-1284: il ricevente dipende dalla scena prima'); process.exit(ok ? 0 : 1);
