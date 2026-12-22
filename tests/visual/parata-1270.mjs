#!/usr/bin/env node
/* [giro 1270 PO-1497] GUARDIANO: la parata comoda nell'1 contro 1 si prende IN PIEDI e il portiere non si stacca dal prato.
   Scena forzata gi0 «Solo davanti al portiere», esito parato («Tiro centrale - parata facile»), corpi 3D accesi, 412x915.
   Misurato prima: clip gk-high-catch (salto a braccia tese e ricaduta disteso accanto all'attaccante), poi il saltello procedurale
   3DV-13 alzava tutto il corpo fino a 0,65 (bacino da 1,18 a 1,83).
   Verde: clip montata sulla presa = mx-goalkeeper-catch-2 e quota massima del portiere <= 0,05 per tutta la scena.
   Rosso (CPM_ROSSO=1 → __CPM_NO_G1270 + __CPM_NO_G1270B): deve mostrare un'altra clip E una quota oltre 0,3. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1';
async function braccio(rosso) {
  const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
  try {
    const prepara = async p => { await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'day'; if (r) { window.__CPM_NO_G1270 = 1; window.__CPM_NO_G1270B = 1; } }, rosso); };
    const ap = await apriPartita780(b, port, { name: 'Parata1270' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
    const page = ap.page;
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
    await page.evaluate(() => window.__CPM_FORCE_SIT(0, true));
    await page.waitForFunction(() => { try { return window.__CPM_CURSIT().gi === 0 && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, null, { timeout: 90000 });
    await sleep(600);
    await page.evaluate(() => { window.__CPM_VAR23 = {}; window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'saved'; window.__CPM_RESOLVE(0); });
    let yMax = 0, n = 0, presa = false; const t0 = Date.now();
    while (Date.now() - t0 < 60000) {
      const s = await page.evaluate(() => { try { const g = window.__CPM_GLBPOSE675().gk; return { y: g ? g.y : 0, cl: g && g.clip, ph: window.__CPM_PHASE() }; } catch (e) { return null; } });
      if (s) { n++; yMax = Math.max(yMax, s.y || 0); if (s.cl === 'catch') presa = true; if (s.ph !== 'hl_result' && n > 20) break; }
      if (presa && n > 120) break;
      await sleep(120);
    }
    const v = await page.evaluate(() => (window.__CPM_VAR23 || {}).catch || {});
    return { clip: Object.keys(v).join(',') || null, yMax: +yMax.toFixed(2), campioni: n, presa };
  } finally { await b.close(); srv.close(); }
}
const r = await braccio(ROSSO);
let ok;
if (!r.presa || !r.clip) { console.log('NON GIUDICATO: la presa non e\' partita', JSON.stringify(r)); process.exit(1); }
if (!ROSSO) ok = r.clip === 'mx-goalkeeper-catch-2' && r.yMax <= 0.05;
else ok = r.clip !== 'mx-goalkeeper-catch-2' && r.yMax > 0.3;
console.log(JSON.stringify(r));
console.log(`${ok ? '✅' : '❌'} parata-1270 braccio ${ROSSO ? 'ROSSO (deve mostrare il difetto)' : 'VERDE'}: clip ${r.clip}, quota massima del portiere ${r.yMax}`);
process.exit(ok ? 0 : 1);
