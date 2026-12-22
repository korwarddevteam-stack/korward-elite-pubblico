#!/usr/bin/env node
/* [giro highlights credibili hl2112, pezzi 25 e 26 · Antonio 21/12 «dettagli di qualita', credibili e realistici»] GUARDIANO «sui calci
   piazzati l'arbitro c'e' e il rigore si batte dal dischetto».
   Prima: (25) in ogni highlight senza fallo l'arbitro stava a x -90, fuori dallo stadio: punizione, rigore e corner senza arbitro;
   (26) sul rigore un passo dell'inseguimento del gioco fluido, gia' in coda, riportava l'eroe dal dischetto (89,51) al limite (82, 53,5):
   pallone a 16 m dalla porta sotto la scritta «Rigore! Sul dischetto».
   Misura (corpi accesi, teatro e costruzione accesi, pagina nuova per scena, 412 px): testimone __CPM_ARB2112 (posto e posizione
   dell'arbitro), corpo dell'arbitro da __CPM_VOLA366, eroe logico da __CPM_PPOS.
   Verde: punizione gi13 = arbitro sul suo posto (< 1 u), in campo, a >= 3 u dalla retta pallone-porta e piu' vicino alla porta del
   pallone; rigori gi5/gi58 = eroe a x >= 87 (dischetto) e arbitro in campo a >= 4 u di lato dal pallone.
   Rosso (CPM_ROSSO=1 → __CPM_NO_G2112X + __CPM_NO_G2112Y): arbitro fuori campo ed eroe sul limite → esce 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const out = [];
for (const gi of [13, 5, 58]) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript((r) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REC = 1;
    if (r) { window.__CPM_NO_G2112X = 1; window.__CPM_NO_G2112Y = 1; } }, ROSSO);
  await openMatch(page, port, { skipLoadAll: true, name: 'Arbitro' }); await sleep(800);
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 30000 }).catch(() => {});
  const scena = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
  { const s0 = await scena(), t0 = Date.now(); while (Date.now() - t0 < 20000 && (await scena()) - s0 < 1.5) await sleep(100); }
  const r = await page.evaluate(() => {
    const v = window.__CPM_VOLA366 && window.__CPM_VOLA366(); const s = JSON.stringify(v || {});
    const m = s.match(/\{[^{}]*"arb":true[^{}]*\}/); let ref = null; try { ref = m ? JSON.parse(m[0]).r : null; } catch (e) {}
    const A = window.__CPM_ARB2112 || null; const pp = window.__CPM_PPOS && window.__CPM_PPOS();
    return { fase: window.__CPM_PHASE && window.__CPM_PHASE(), ref, A, eroe: pp ? { x: pp.x, y: pp.y } : null };
  }).catch(e => ({ err: String(e).slice(0, 80) }));
  let ok = false, nota = '';
  const ref = r.ref, A = r.A;
  const inCampo = ref && Math.abs(ref[0]) <= 48.6 && Math.abs(ref[2]) <= 33;
  if (gi === 13) {
    if (A && ref && inCampo) {
      const ux = 48.6 - A.bx, uz = -A.bz, ul = Math.hypot(ux, uz) || 1; const rx = ref[0] - A.bx, rz = ref[2] - A.bz;
      const lat = Math.abs(rx * uz / ul - rz * ux / ul), av = (rx * ux + rz * uz) / ul, dposto = Math.hypot(ref[0] - A.tx, ref[2] - A.tz);
      ok = dposto < 1 && lat >= 3 && av > 0; nota = `posto ${dposto.toFixed(2)} · lato ${lat.toFixed(1)} · avanti ${av.toFixed(1)}`;
    } else nota = 'arbitro fuori campo';
  } else {
    const ex = r.eroe && r.eroe.x;
    const lat = (A && ref) ? Math.abs(ref[2] - A.bz) : 0;
    ok = ex != null && ex >= 87 && inCampo && lat >= 4; nota = `eroe x ${ex} · arbitro ${inCampo ? 'in campo' : 'fuori'} · lato ${lat.toFixed(1)}`;
  }
  out.push({ gi, ok }); console.log(`  ${ROSSO ? 'rosso' : 'verde'} gi${gi} [${r.fase}]: ${ok ? 'ok' : 'NO'} — ${nota} · arbitro ${JSON.stringify(ref)}`);
  await page.close().catch(() => {});
}
await b.close(); srv.close();
const tutti = out.length === 3 && out.every(x => x.ok);
console.log(tutti ? 'ARBITRO-PIAZZATI-2112 VERDE' : `ARBITRO-PIAZZATI-2112 ROSSO (${out.filter(x => !x.ok).map(x => 'gi' + x.gi).join(', ')})`);
process.exit(tutti ? 0 : 1);
