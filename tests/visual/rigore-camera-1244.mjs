#!/usr/bin/env node
/* [giro 1244 PO-1471 · Antonio 21-22/12 «scene 3D credibili e realistiche»] GUARDIANO «nel rigore nessuno copre la scena».
   Prima, sui rigori in partita (gi5, gi58), la regia del risultato chiudeva a ~11 u dietro l'eroe (x 77-78, y 56-57 logici) proprio
   dove stavano tre corpi «di seconda fila» nella lunetta (77,5/50 · 78/43 · 78/57) e il primo avversario (62,48) stava davanti alla
   camera di lettura: la camera finiva DENTRO un corpo (0,4 u) e chi ci camminava davanti copriva tiro e portiere (21-24 fotogrammi su 31).
   Ora (_rig2112, src/12) i posti stanno sul limite con |y-50| >= 11 o sui lati dell'area, i due di rimessa fuori dal corridoio
   centrale, e nessun posto resta a meno di 6,5 u dalla camera viva.
   Misure (corpi accesi, teatro e costruzione accesi, 412x915, pagina nuova per scena):
   - STRUTTURA: posti dei corpi (testimone __CPM_R2112.m) nel corridoio della camera (58 <= x <= 82, |y-50|*0,68 < 7);
   - SCHERMO: fotogrammi di lettura/risultato con un corpo di movimento DAVANTI alla camera a meno di 3 u, o a meno di 5 u e nel quadro
     (chi passa dietro la camera non copre niente: non conta).
   Verde: 0 posti nel corridoio su entrambe le scene e fotogrammi coperti <= 12%. Rosso (__CPM_NO_G1244): posti nel corridoio >= 3 (struttura; la quota del rosso dipende da dove resta il pallone della scena prima e oscilla fra 20% e 69%, si stampa senza giudicarla). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function scena(gi, flag) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript((f) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REALWAIT = 1; window.__CPM_TOD = 'night'; if (f) window[f] = 1; }, flag);
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
  /* la fase subito dopo la forzatura e' ancora la vecchia (lezione 237e4201): si aspetta che la scena sia davvero partita */
  await page.waitForFunction(() => { const f = window.__CPM_PHASE && window.__CPM_PHASE(); return f === 'hl_intro' || f === 'hl_choose'; }, null, { timeout: 20000 }).catch(() => {});
  const t0 = Date.now(); let risolto = false, tot = 0, cop = 0, corr = null;
  while (Date.now() - t0 < 26000) {
    const ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => '?');
    if (ph === 'hl_intro' && Date.now() - t0 > 1200) await page.mouse.click(206, 560).catch(() => {});
    if (ph === 'hl_choose' && !risolto && Date.now() - t0 > 4000) { risolto = true; await page.evaluate(() => window.__CPM_RESOLVE(0)).catch(() => {}); }
    if (risolto && ph === 'playing') break;
    if (ph === 'hl_choose' || ph === 'hl_result') {
      const r = await page.evaluate(() => { const S = window.__CPM_STATE(); if (!S || !S.ok) return null;
        const cx = S.camera.x + 50, cy = S.camera.z / 0.68 + 50, L = S.camLook || { x: 0, z: 0 }; let c = 0; const gol = S.ball && S.ball.x >= 98.5;
        for (const p of S.players) { if (p.gk) continue; const d = Math.hypot(p.x - cx, (p.y - cy) * 0.68);
          const davanti = (p.x - 50 - S.camera.x) * (L.x - S.camera.x) + ((p.y - 50) * 0.68 - S.camera.z) * (L.z - S.camera.z) > 0;
          /* [27/12] nella festa la regia chiude sull'eroe e i compagni che lo abbracciano (entro 2,6 u da lui) SONO la scena: non lo coprono, salvo a meno di 3 u dalla camera */
          const abbr = gol && S.hero && p.team === S.hero.team && Math.hypot(p.x - S.hero.x, (p.y - S.hero.y) * 0.68) < 2.6;
          /* [giro 4038] «davanti» contava anche chi sta di fianco, a 80 gradi dallo sguardo e fuori dal quadro (filmato: niente copre l'eroe). Entro 3 u conta
             solo chi puo' entrare nel quadro verticale: 17 gradi per lato piu' la larghezza del corpo (0,5 u) vista da quella distanza */
          const ang = Math.abs(((Math.atan2((p.y - 50) * 0.68 - S.camera.z, p.x - 50 - S.camera.x) - Math.atan2(L.z - S.camera.z, L.x - S.camera.x) + 3 * Math.PI) % (2 * Math.PI)) - Math.PI) * 57.3;
          const nelQuadro = ang < 17 + Math.atan(0.5 / Math.max(d, 0.1)) * 57.3;
          if (davanti && ((d < 3 && nelQuadro) || (!abbr && p.onScreen && d < 5))) { c = 1; break; } }
        const R = window.__CPM_R2112; let k = null; if (R && R.m) { k = 0; for (const q of Object.values(R.m)) if (q.x >= 58 && q.x <= 82 && Math.abs(q.y - 50) * 0.68 < 7) k++; }
        return { c, k }; }).catch(() => null);
      if (r) { tot++; cop += r.c; if (r.k != null) corr = r.k; }
    }
    await sleep(280);
  }
  await page.close().catch(() => {});
  const out = { gi, fotogrammi: tot, coperti: cop, quota: tot ? +(cop / tot).toFixed(2) : null, corridoio: corr };
  console.log(`  ${flag || 'verde'} gi${gi}: ${JSON.stringify(out)}`); return out;
}
const V = [await scena(5, ''), await scena(58, '')];
const R = [await scena(5, '__CPM_NO_G1244')];
await b.close(); srv.close();
const okV = V.every(x => x.fotogrammi >= 12 && x.corridoio === 0 && x.quota <= 0.12), okR = R.some(x => x.corridoio >= 3);
console.log(okV && okR ? 'RIGORE-CAMERA-1244 VERDE' : `RIGORE-CAMERA-1244 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
