#!/usr/bin/env node
/* GUARDIANO rialzo-1698 — giro 1698, PO-1925 (coordinatore 24/12: «dopo un fallo dell'eroe l'avversario che lo ha subito si rialza,
   torna a terra e si rialza di nuovo due o tre volte in 3 secondi»). La finestra del rialzo del canale _vit1022 (2,45-4,4 s) era piu'
   lunga della clip mx-standing-up: finita la clip il gesto ripartiva da capo. Banco, corpi accesi, pagina nuova per scena: gi31, gi137,
   gi168 con l'azione che fallita vale «foul», esito forzato «fail»; per 5 s di scena il bacino del corpo che suona trip/fallen/standUp.
   Un «rialzo» = il bacino passa sopra 0,6 u venendo da sotto. VERDE: in ogni scena caduta vista e esattamente un rialzo; ROSSO
   (__CPM_NO_G1698): almeno una scena con due o piu' rialzi. Scena senza caduta = non giudicata = rosso.
   USO: CPM_CHROME=/opt/pw-browsers/chromium node rialzo-1698.mjs */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const LIST = (process.env.LIST || '31,137,168').split(',').map(Number);
async function braccio(rosso) { const res = {};
for (const gi of LIST) { const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(f => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; if (f) window.__CPM_NO_G1698 = 1; }, rosso);
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  const k = await page.evaluate(g => (SITUATIONS[g].actions || []).findIndex(a => a.fail === 'foul'), gi);
  const scena = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
  { const s0 = await scena(), t0 = Date.now(); while (Date.now() - t0 < 10000 && (await scena()) - s0 < 0.8) await sleep(80); }
  await page.mouse.click(206, 560).catch(() => {});
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'fail'; });
  await page.evaluate(kk => window.__CPM_RESOLVE(kk), k).catch(() => {});
  const c0 = await scena(), tR = Date.now(); const S = [];
  while (Date.now() - tR < 90000) { const o = await page.evaluate(() => { const AV = window.__CPM_AV1029(); const r = [];
      for (const a of AV) { if (!a || !a.visualRoot || !a._gName) continue; if (!/trip|fallen|standUp|stand|fall/i.test(a._gName) && !/trip|fallen|standing/.test(a._gAct && a._gAct.getClip ? a._gAct.getClip().name : '')) continue;
        let pv = null; a.visualRoot.traverse(x => { if (!pv && x.isBone && x.name === 'pelvis') pv = x; }); const y = pv ? pv.getWorldPosition(new THREE.Vector3()).y : null;
        r.push([a._gName, a._gAct ? a._gAct.getClip().name : '', a._gAct ? +a._gAct.time.toFixed(2) : null, a._gAct ? +a._gAct.getEffectiveWeight().toFixed(2) : null, y == null ? null : +y.toFixed(2)]); }
      return { t: window.__CPM_SCENET || 0, r, ph: window.__CPM_PHASE && window.__CPM_PHASE() }; }).catch(e => ({ e: String(e) }));
    if (o.t != null) S.push([+(o.t - c0).toFixed(2), o.ph, o.r]); if (o.t - c0 > 5) break; await sleep(50); }
  let up = 0, cad = false, prev = null; for (const [, , r] of S) { if (!r.length) continue; const y = r[0][4]; if (y == null) continue; if (y < 0.4) cad = true; if (prev != null && prev < 0.6 && y >= 0.6) up++; prev = y; }
  res[gi] = { cad, up }; await page.close(); }
  const nome = rosso ? 'ROSSO' : 'VERDE'; console.log(`${nome}: ${JSON.stringify(res)}`); const v = Object.values(res);
  if (v.some(x => !x.cad)) { console.log(`${nome}: NON GIUDICATO: scena senza caduta`); return false; }
  const ok = rosso ? v.some(x => x.up >= 2) : v.every(x => x.up === 1); console.log(`${nome}: ${ok ? 'come atteso' : (rosso ? 'il rosso non si vede' : 'si rialza piu\' volte')}`); return ok; }
let ok = true;
if (!process.env.CPM_SOLO_ROSSO) ok = (await braccio(false)) && ok;
if (!process.env.CPM_SOLO_VERDE) ok = (await braccio(true)) && ok;
await b.close().catch(() => {}); srv.close();
console.log(ok ? '✅ rialzo-1698 VERDE (verde col verde, rosso col rosso)' : '❌ rialzo-1698 ROSSO'); process.exit(ok ? 0 : 1);
