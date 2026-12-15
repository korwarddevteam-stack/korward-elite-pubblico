#!/usr/bin/env node
/* [giro 998 PO-1193] GUARDIANO: la presa del pallone del vincitore del contrasto (scrittore `vincitore`, giro 31) non e' un
   teletrasporto. Il censimento del giro 994 ha misurato una voce `vincitore` a 36 u/s contro un tetto di 20 (p95 8): 36 = 1,8 u in
   0,05 s, cioe' l'aggancio della presa col pallone 1,2 u DIETRO il corpo (punto del piede 0,6 u davanti). Misurato qui: l'ipotesi del
   ritardo di un fotogramma (pallone scritto prima del passo del corpo) e' bocciata col dt alterno del giro 503 (1/60 · 0,1: 11,8 e
   9,0 u/s, nessun picco); il caso della presa e' raro nelle scene forzate (presa naturale a 0,7 u), quindi si PROVOCA.
   Per ogni scena difensiva riuscita, pagina nuova, corpi accesi, teatro attivo, tempo di scena del gioco (tetto 0,05 s), CPU 3x:
   - giro naturale: legge il testimone __CPM_P998 (scarto dal piede alla presa, velocita' massima del pallone nei fotogrammi del
     vincitore): deve restare <= 20 u/s;
   - giro provocato (__CPM_PRESA998, solo banco: pallone 1,15 u dietro il corpo nel fotogramma della presa, il caso peggiore):
     scarto alla presa >= 1,5 u (altrimenti cieco) e velocita' massima <= 20 u/s.
   Rosso: CPM_NO_G998=1 accende __CPM_NO_G998 (il vecchio aggancio): sul giro provocato la presa salta di ~1,75 u (~35 u/s) e il
   guardiano deve uscire 1. */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const NO = process.env.CPM_NO_G998 === '1', VMAX = 20;
const SCENE = (process.env.CPM_SCENE998 || '31,45').split(',').map(Number);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = [];
for (const gi of SCENE) for (const prov of [false, true]) {
  const page = await b.newPage({ viewport: { width: 380, height: 300 } }); await installCdnRoutes(page);
  await page.addInitScript(([no, pv]) => { window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_P998ON = 1; if (no) window.__CPM_NO_G998 = 1; if (pv) window.__CPM_PRESA998 = 1; }, [NO, prov]);
  const c = await page.context().newCDPSession(page); await c.send('Emulation.setCPUThrottlingRate', { rate: 3 });
  let r = null;
  try {
    await openMatch(page, port, { skipLoadAll: true, name: 'Presa998' }); await sleep(1500);
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, { timeout: 60000 }).catch(() => {});
    await page.evaluate(g => { window.__CPM_FORCE_SIT(g, false); window.__CPM_FROZEN = false; }, gi);
    await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', { timeout: 30000 }).catch(() => {});
    await sleep(800);
    await page.evaluate(() => { window.__CPM_P998 = {}; window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(0); });
    for (let i = 0; i < 40; i++) { await sleep(500); const ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()); if (i > 8 && ph !== 'hl_result') break; }
    const W = await page.evaluate(() => window.__CPM_P998 || {});
    const v = Object.values(W);
    r = v.length ? v.reduce((a, e) => ({ presa: Math.max(a.presa, e.presa), n: a.n + e.n, vmax: Math.max(a.vmax, e.vmax), v0: Math.max(a.v0, e.v0) }), { presa: 0, n: 0, vmax: 0, v0: 0 }) : null;
  } catch (e) { console.log(`gi${gi} ${prov ? 'provocato' : 'naturale'} · ERRORE ${e.message}`); }
  await page.close();
  righe.push({ gi, prov, r });
  console.log(`gi${gi} ${prov ? 'provocato' : 'naturale '} · ${r ? `presa ${r.presa} u dal piede · fotogrammi ${r.n} · primo ${r.v0} u/s · max ${r.vmax} u/s` : 'NESSUNA PRESA (cieco)'}`);
}
await b.close(); srv.close();
const motivi = [];
for (const x of righe) {
  const tag = `gi${x.gi} ${x.prov ? 'provocato' : 'naturale'}`;
  if (!x.r || x.r.n < 5) { motivi.push(`${tag}: cieco (${x.r ? x.r.n : 0} fotogrammi della presa, minimo 5)`); continue; }
  if (x.prov && x.r.presa < 1.5) motivi.push(`${tag}: la provocazione non ha provocato (presa a ${x.r.presa} u)`);
  if (x.r.vmax > VMAX) motivi.push(`${tag}: pallone a ${x.r.vmax} u/s oltre il tetto ${VMAX} (salto della presa)`);
}
console.log(NO ? '(BRACCIO ROSSO __CPM_NO_G998: vecchio aggancio della presa)' : '');
if (motivi.length) { console.log('❌ presa-998: ' + motivi.join(' · ')); process.exit(1); }
console.log(`✅ presa-998: la presa del vincitore non salta (tetto ${VMAX} u/s, anche col pallone dietro il corpo)`);
