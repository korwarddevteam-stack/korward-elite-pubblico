#!/usr/bin/env node
/* [giro highlights credibili hl2112, pezzo 10 · Antonio 21/12 «dettagli di qualita', credibili e realistici»] GUARDIANO «l'arbitro
   fischia il fallo». Prima, su un fallo dell'eroe senza cartellino, l'arbitro restava fuori campo per tutto l'esito: chi subiva cadeva,
   la riga diceva «punizione» e nessuno la dava. Ora arriva dal lato della camera, si ferma a 3,6 u dal punto del fallo e col braccio
   teso indica la direzione della punizione. Corpi accesi, teatro e costruzione accesi, pagina nuova per scena: il fallo tattico
   riuscito (gi131) e una scena difensiva con fallo da esito fallito. Testimone __CPM_FIS2112 (solo banco).
   Verde: in ogni scena il braccio si alza (fotogrammi > 0), l'arbitro e' entro 4,5 u dal fallo, il braccio punta verso -x (>= 0,7) e
   l'arbitro sta nel quadro visibile sopra il pannello in almeno 30% dei fotogrammi del braccio. Rosso (__CPM_NO_G2112J): nessun braccio. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(flag) {
  const out = []; let page = null;
  const apri = async () => { if (page) await page.close().catch(() => {}); page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
    await page.addInitScript((f) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; if (f) window[f] = 1; }, flag);
    await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600); };
  await apri();
  const cat = await page.evaluate(() => { const t = SITUATIONS.map((s, gi) => ({ gi, k: (s.actions || []).findIndex(a => a.falloTattico), e: 'success' })).filter(c => c.k >= 0);
    const f = SITUATIONS.map((s, gi) => ({ gi, def: s.type === 'def', k: (s.actions || []).findIndex(a => a.fail === 'foul' && !a.falloTattico), e: 'fail' })).filter(c => c.def && c.k >= 0);
    return t.slice(0, 1).concat(f.slice(0, 1)); });
  const scena = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
  for (let i = 0; i < cat.length; i++) {
    const { gi, k, e } = cat[i]; if (i > 0) await apri();
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
    { const s0 = await scena(), t0 = Date.now(); while (Date.now() - t0 < 10000 && (await scena()) - s0 < 0.8) await sleep(80); }
    await page.evaluate(ee => { window.__CPM_FORCE_OUTCOME = ee; window.__CPM_FIS2112 = null; }, e);
    await page.evaluate(kk => window.__CPM_RESOLVE(kk), k).catch(() => {});
    const c0 = await scena(), tR = Date.now(); let W = null, carta = false;
    while (Date.now() - tR < 60000) { const o = await page.evaluate(() => ({ t: window.__CPM_SCENET || 0, W: window.__CPM_FIS2112 || null })).catch(() => null);
      if (o) W = o.W; if (o && o.t - c0 >= 4.5) break; await sleep(150); }
    const f = (W && W.f) | 0; out.push({ gi, esito: e, braccio: f, dist: W ? W.dist : null, dir: W ? W.dir : null, quadro: f ? +(((W.inQuadro | 0) / f)).toFixed(2) : 0 });
    console.log(`  ${flag || 'verde'} gi${gi}: ${JSON.stringify(out[out.length - 1])}`);
  }
  await page.close().catch(() => {}); return out;
}
const V = await braccio(''), R = await braccio('__CPM_NO_G2112J');
await b.close(); srv.close();
const okV = V.length >= 2 && V.every(x => x.braccio > 0 && x.dist != null && x.dist <= 4.5 && x.dir >= 0.7 && x.quadro >= 0.3), okR = R.length >= 2 && R.every(x => x.braccio === 0);
console.log(okV && okR ? 'ARBITRO-2112 VERDE' : `ARBITRO-2112 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
