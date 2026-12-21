#!/usr/bin/env node
/* [giro 43 PO-266 «ci sono A, B, C ma dice che gliela passa D»] GUARDIANO (GLB spento, teatro acceso, una pagina): forza un ANGOLO (gi6,
   il battitore viene piazzato alla bandierina) e subito dopo una scena col pallone all'EROE (gi126 e gi64). MISURATO prima (seme 147 al 71',
   3 su 4): il battitore dell'angolo restava «battitore» col punto della bandierina e la colla del renderer (7.405) lo teneva li' per tutta
   la lettura della scena dopo — nominato dal testo a 53 u dall'eroe. Misura: compagni (non portieri) entro 3 u da una bandierina in scelta
   azione della seconda scena, campionati per 900 ms. VERDE: 0 su entrambe. ROSSO (__CPM_NO_SPOT266): almeno 1 su almeno una.
   [giro 50 PO-271/PO-266] VERDE INTERMITTENTE RIPARATO. MISURATO (sonda per fotogramma su gi64, GLB spento): al primo fotogramma in
   hl_choose la mesh del battitore e' ancora alla bandierina (97,5; 1,9), al fotogramma dopo lo stacco la porta a (90; 51,5): lo snap
   si arma al cambio di chiave e gira al fotogramma successivo (src/12, «_lastSitKey»). Sotto carico la pagina va a 2-5 fps e quel
   fotogramma dura 200-500 ms: il campionamento lo coglieva. Ora si campiona dopo tre fotogrammi della scena nuova. Nessuna modifica
   al gioco: a 60 fps e' un fotogramma, dentro lo stacco nero.
   Uso: node spot-266.mjs */
import path from 'node:path'; import { fileURLToPath } from 'node:url';
const DIR = path.dirname(fileURLToPath(import.meta.url));
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import(path.join(DIR, 'lib/harness.mjs'));
const DOPO = [126, 64]; const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); const esito = { verde: [], rosso: [] };
const fase = (page) => page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE());
const attendi = async (page, f, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (f(await fase(page))) return true; await sleep(150); } return false; };
for (const rosso of [false, true]) for (const gi of DOPO) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_PRESENT = 1; window.__CPM_GLB = false; window.__CPM_REC = 1; if (r) window.__CPM_NO_SPOT266 = 1; }, rosso);
  await openMatch(page, port, { skipLoadAll: true, name: 'Spot 266' }); await sleep(1200);
  await page.evaluate(() => { window.__CPM_FORCE_SIT(6, false); window.__CPM_FROZEN = false; });
  await attendi(page, f => f === 'hl_choose', 30000); await sleep(600);
  let bat = 0; for (let k = 0; k < 6; k++) { bat = Math.max(bat, await page.evaluate(() => { const st = window.__CPM_STATE(); return (st.players || []).filter(p => p.team === 'home' && !p.gk && Math.hypot(p.x - 97, Math.min(Math.abs(p.y - 2.5), Math.abs(p.y - 97.5))) < 6).length; })); await sleep(150); }
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(0); });
  await attendi(page, f => f === 'hl_result', 15000); await sleep(1500);
  const tk = await page.evaluate(() => { const s = window.__CPM_SPOT073 && window.__CPM_SPOT073(); return s && s.spot && s.spot.taker != null ? s.spot.taker : -1; });
  await page.evaluate(g => { window.__CPM_COLLA1128 = { n: 0, chi: {} }; window.__CPM_FORCE_SIT(g, false); window.__CPM_FROZEN = false; }, gi);
  await attendi(page, f => f === 'hl_choose', 30000);
  /* [giro 1128 PO-1359] si giudica a FOTOGRAMMI, non a tempo di parete: 12 fotogrammi della scena nuova in scelta */
  await page.evaluate(() => new Promise(r => { let n = 0; const f = () => (++n >= 12 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }));
  let max = 0; for (let k = 0; k < 3; k++) { const n = await page.evaluate(() => { const st = window.__CPM_STATE(); return (st.players || []).filter(p => p.team === 'home' && !p.gk && Math.hypot(p.x - 97, Math.min(Math.abs(p.y - 2.5), Math.abs(p.y - 97.5))) < 3).length; }); max = Math.max(max, n); await sleep(150); }
  const colla = await page.evaluate(i => { const c = window.__CPM_COLLA1128 || { n: 0, chi: {} }; return { n: c.n, sulBattitore: i >= 0 ? (c.chi[i] | 0) : c.n }; }, tk);
  const r = { gi, battitoreAllAngolo: bat, battitore: tk, collaDopo: colla.sulBattitore, incollatiDopo: max }; esito[rosso ? 'rosso' : 'verde'].push(r); console.log((rosso ? 'rosso ' : 'verde ') + JSON.stringify(r)); await page.close();
}
await b.close(); srv.close();
const g = [];
if (!esito.verde.concat(esito.rosso).some(x => x.battitoreAllAngolo >= 1)) g.push('cieco: nessun battitore alla bandierina nella scena d\'angolo ' + JSON.stringify(esito.verde));
if (esito.verde.concat(esito.rosso).some(x => x.battitore < 0)) g.push('cieco: battitore dell\'angolo non dichiarato ' + JSON.stringify(esito));
/* [giro 1128 PO-1359] il giudice e' la COLLA (chi tiene il battitore sul punto nella scena dopo), non la distanza dalla bandierina a tempo di
   parete: sul runner conteso il battitore non aveva ancora avuto tempo di scena per allontanarsi (1 su 4 in parallelo, colla 0). */
if (!esito.verde.every(x => x.collaDopo === 0)) g.push('verde: la colla tiene ancora il battitore dell\'angolo nella scena dopo ' + JSON.stringify(esito.verde));
if (!esito.rosso.some(x => x.collaDopo >= 1)) g.push('rosso: il difetto non si vede spento ' + JSON.stringify(esito.rosso));
if (g.length) { console.log('❌ spot-266'); g.forEach(x => console.log('  · ' + x)); process.exit(1); }
console.log('✅ spot-266 verde (e il rosso si vede)');
