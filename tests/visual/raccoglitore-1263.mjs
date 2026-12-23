#!/usr/bin/env node
/* [giro 1263 PO-1490 · Antonio 21-22/12 «scene 3D credibili e realistiche»] GUARDIANO «chi raccoglie il pallone lo gioca».
   Partita vera (seme 44, notte, 51', «Sterzata esterna e cross» intercettato): il pallone restava fermo in mezzo all'area con il difensore
   (OKORO) a 1 u e il nostro HUGHES accanto, per tutto il resto dell'esito, sotto la scritta «Passaggio intercettato». Il raccoglitore del
   7.618 (_pkCol415) andava fino a 1,2 u dal pallone e li' si fermava. Ora (src/12, driver del raccoglitore) se lo porta al piede e lo conduce
   fuori dalla zona del pericolo, verso la sua meta' campo e la fascia, al massimo 8 u, poi si ferma col pallone al piede.
   Misura (corpi accesi, teatro acceso, 412x915, pagina nuova per scena; esito forzato «intercettato», senza attesa vera perche' sul banco
   a pochi fotogrammi al secondo il raccoglitore arriva quando la finestra vera e' gia' chiusa): testimone __CPM_R1263 {corsa, piede, fermo}
   e strada del pallone dall'arrivo del raccoglitore (__CPM_COL618 armato).
   Verde (gi13 «Punizione in area» e gi6 cross): presa avvenuta, corsa >= 4 u, pallone al piede (<= 0,3 u), pallone spostato >= 4 u.
   Rosso (__CPM_NO_G1263, gi13): nessuna presa e pallone fermo (< 1 u) negli ultimi 5 s col raccoglitore armato. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const rosso = !!process.env.CPM_ROSSO1263;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function scena(gi) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_COL618 = null; window.__CPM_TOD = 'night';
    window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'intercepted'; if (r) window.__CPM_NO_G1263 = 1; }, rosso);
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
  await page.waitForFunction(() => { const f = window.__CPM_PHASE && window.__CPM_PHASE(); return f === 'hl_intro' || f === 'hl_choose'; }, null, { timeout: 20000 }).catch(() => {});
  const t0 = Date.now(); let ris = false; const camp = [];
  while (Date.now() - t0 < 45000) {
    const ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => '?');
    if (ph === 'hl_intro' && Date.now() - t0 > 1200) await page.mouse.click(206, 560).catch(() => {});
    if (ph === 'hl_choose' && !ris && Date.now() - t0 > 3000) { ris = true; await page.evaluate(() => window.__CPM_RESOLVE(0)).catch(() => {}); }
    if (ris && ph === 'hl_result') {
      const s = await page.evaluate(() => { const S = window.__CPM_STATE && window.__CPM_STATE(); if (!S || !S.ok) return null;
        return { x: S.ball.x, y: S.ball.y, r: window.__CPM_R1263 || null, c: !!(window.__CPM_COL618 && window.__CPM_COL618.armed) }; }).catch(() => null);
      if (s) camp.push({ t: Date.now() - t0, ...s });
      const pr = camp.findIndex(c => c.r);
      if (pr >= 0 && camp[camp.length - 1].r && camp[camp.length - 1].r.fermo && camp.length - pr > 3) break;
      if (rosso && camp.filter(c => c.c).length >= 12) break;
    }
    if (ris && ph !== 'hl_result' && ph !== 'hl_choose' && camp.length) break;
    await sleep(600);
  }
  await page.close();
  const pr = camp.findIndex(c => c.r), ult = camp[camp.length - 1] || null;
  const strada = pr >= 0 && ult ? Math.hypot(ult.x - camp[pr].x, (ult.y - camp[pr].y) * 0.68) : 0;
  const coda = camp.filter(c => c.c && c.t >= (ult ? ult.t - 5000 : 0));
  const fermo = coda.length >= 4 ? Math.max(...coda.map(c => Math.hypot(c.x - coda[0].x, (c.y - coda[0].y) * 0.68))) : null;
  return { gi, n: camp.length, presa: pr >= 0, corsa: ult && ult.r ? ult.r.corsa : 0, piede: ult && ult.r ? ult.r.piede : null, strada, fermo, armato: camp.some(c => c.c) };
}
const casi = rosso ? [13] : [13, 6];
const out = []; for (const gi of casi) out.push(await scena(gi));
await b.close(); srv.close();
let verde = true;
for (const r of out) {
  const g = rosso ? (!r.presa && r.armato && r.fermo != null && r.fermo < 1) : (r.presa && r.corsa >= 4 && r.piede != null && r.piede <= 0.3 && r.strada >= 4);
  if (!g) verde = false;
  console.log(`gi${r.gi}: campioni ${r.n}, raccoglitore armato ${r.armato ? 'si' : 'no'}, presa ${r.presa ? 'si' : 'no'}, corsa ${r.corsa} u, pallone dal piede ${r.piede}, strada del pallone ${r.strada.toFixed(1)} u, pallone negli ultimi 5 s ${r.fermo == null ? '-' : r.fermo.toFixed(2) + ' u'} ${g ? 'OK' : 'NO'}`);
}
console.log(`${rosso ? 'BRACCIO ROSSO (__CPM_NO_G1263)' : 'BRACCIO VERDE'}: ${verde ? (rosso ? 'il guardiano vede il difetto' : 'PASS') : 'FAIL'}`);
process.exit(verde ? 0 : 1);
