// [giro 1690 PO-1917] UN CONTRASTO NON E' UNA CORSETTA.
// Banco, corpi accesi, notte, esito riuscito: gi127 azione 0 «Contrasto duro sull'avversario» e gi131 azione 1 «Recupero in
// velocita'». Prima l'eroe montava pressing582 (corsetta a braccia larghe, nessun intervento sul pallone: 7 scene su 7);
// ora monta il contrasto in piedi contrasto582.
// Verde: in entrambe le scene la clip dell'eroe e' contrasto582, mai pressing582, e il testimone __CPM_G1690 c'e'.
// Rosso (__CPM_NO_G1690): in entrambe torna pressing582.
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function scena(gi, ak, rosso) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'night'; });
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1690 = 1; window.__CPM_NO_G3202 = 1; });/* [giro 3202] il 3202 cambia la corsetta riuscita in anticipo: spento nel rosso */
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  const st = () => page.evaluate(() => +window.__CPM_SCENET || 0).catch(() => 0);
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
  { const s0 = await st(), t0 = Date.now(); while (Date.now() - t0 < 20000 && (await st()) - s0 < 0.8) await sleep(80); }
  await page.evaluate(k => { window.__CPM_VAR23 = {}; window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(k); }, ak).catch(() => {});
  const clip = new Set(); const c0 = await st(), t0 = Date.now();
  while ((await st()) - c0 < 3.5 && Date.now() - t0 < 200000) {
    const c = await page.evaluate(() => { try { return (window.__CPM_SCIV381 ? window.__CPM_SCIV381() : { corpi: [] }).corpi.filter(x => x.i === 0).map(x => x.clip); } catch (e) { return []; } }).catch(() => []);
    for (const x of c) clip.add(x); await sleep(60); }
  const r = await page.evaluate(() => ({ tl: window.__CPM_TIMELINE ? (window.__CPM_TIMELINE().filter(e => e.type === 'ActionResolved').slice(-1)[0] || {}) : {}, g: window.__CPM_G1690 || null, v: window.__CPM_VAR23 || {} })).catch(() => ({ tl: {}, g: null, v: {} }));
  await page.close();
  const nomi = new Set([...clip, ...Object.values(r.v).flatMap(o => Object.keys(o))]);
  return { gi, lbl: r.tl.label, ok: r.tl.ok, contr: nomi.has('contrasto582') || nomi.has('contrasto582~m')/* specchio dal giro 2379 */, allu: clip.has('pressing582')/* solo l'eroe: gli altri possono andare in pressione */, g: !!(r.g && r.g.length), nomi: [...nomi].join(',') };
}
let verde = true, rosso = true;
for (const [gi, ak] of [[127, 0], [131, 1]]) {
  const V = await scena(gi, ak, false), R = await scena(gi, ak, true);
  const okV = V.ok === true && V.contr && !V.allu && V.g, okR = R.ok === true && R.allu && !R.contr;
  console.log(`gi${gi} «${V.lbl}»: verde clip [${V.nomi}] testimone ${V.g ? 'si' : 'no'} -> ${okV ? 'OK' : 'ROSSO'} · rosso clip [${R.nomi}] -> ${okR ? 'OK' : 'NON SEPARA'}`);
  verde = verde && okV; rosso = rosso && okR;
}
srv.close(); await b.close();
console.log(verde && rosso ? 'contrasto-1690: VERDE' : 'contrasto-1690: ROSSO'); process.exit(verde && rosso ? 0 : 1);
