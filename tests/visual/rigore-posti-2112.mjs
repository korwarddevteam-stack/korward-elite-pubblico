#!/usr/bin/env node
/* [giro highlights credibili hl2112, pezzo 11 · Antonio 21/12 «dettagli di qualita', credibili e realistici»] GUARDIANO «il rigore si
   batte con l'area vuota». Prima, sui rigori in partita (gi5, gi58), due avversari stavano DENTRO l'area a pochi metri dal dischetto e
   tutti i nostri restavano a x <= 58, lontani dal limite. Ora, in lettura, ogni corpo che non e' eroe ne' portiere sta fuori dall'area
   disegnata (avanzamento >= 82,1 · |y-50| <= 29,65, giro 343) e ad almeno 9,15 m dal pallone, schierato sul limite: almeno 8 corpi entro
   8 u dall'area. Corpi accesi, teatro e costruzione accesi, pagina nuova per scena, posizioni lette dai corpi (__CPM_STATE).
   Verde: in ogni scena 0 corpi in area, distanza minima dal pallone >= 8,6 (rotondi del testimone), almeno 8 sul limite.
   Rosso (__CPM_NO_G2112K): almeno una scena con corpi in area. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(flag) {
  const out = [];
  for (const gi of [5, 58]) {
    const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
    await page.addInitScript((f) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; if (f) window[f] = 1; }, flag);
    await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
    const scena = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
    { const s0 = await scena(), t0 = Date.now(); while (Date.now() - t0 < 20000 && (await scena()) - s0 < 1.5) await sleep(100); }
    const r = await page.evaluate(() => { const S = window.__CPM_STATE(); const B = S.ball; const H = S.hero;
      const P = S.players.filter(p => !p.gk && !(H && Math.abs(p.x - H.x) < 0.5 && Math.abs(p.y - H.y) < 0.5));
      const inA = p => p.x >= 82.1 && Math.abs(p.y - 50) <= 29.65, lim = p => !inA(p) && p.x >= 74.1 && Math.abs(p.y - 50) <= 37.65;
      return { fase: window.__CPM_PHASE && window.__CPM_PHASE(), corpi: P.length, area: P.filter(inA).length, limite: P.filter(lim).length,
        md: +Math.min(...P.map(p => Math.hypot(p.x - B.x, (p.y - B.y) * 0.68))).toFixed(1) }; }).catch(e => ({ err: String(e).slice(0, 80) }));
    out.push({ gi, ...r }); console.log(`  ${flag || 'verde'} gi${gi}: ${JSON.stringify(out[out.length - 1])}`);
    await page.close().catch(() => {});
  }
  return out;
}
const V = await braccio(''), R = await braccio('__CPM_NO_G2112K');
await b.close(); srv.close();
const okV = V.length === 2 && V.every(x => x.corpi >= 17 && x.area === 0 && x.md >= 8.6 && x.limite >= 8), okR = R.some(x => x.area > 0);
console.log(okV && okR ? 'RIGORE-POSTI-2112 VERDE' : `RIGORE-POSTI-2112 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
