#!/usr/bin/env node
/* [giro 1446 PO-1673] GUARDIANO: sul corner (e sulla punizione dalla fascia) nessun compagno ha il suo posto sopra l'eroe.
   Misurato prima (partita vera, seme 104, giorno, 67', corner «Colpo di testa potente»): il posto fisso [86,10] di _ang2112 cadeva a 1 u
   dal punto dell'eroe, il compagno 8 gli stava a 0,2-0,8 u e i due corpi restavano incollati per tutta la costruzione.
   Sul banco succede su gi80 «Angolo sul secondo palo» (eroe a 1,5 u dal posto [90,5,3]) e su gi6 «Attacca il secondo palo» (2,3 u da [86,10]).
   Testimone __CPM_G1446[scena] = distanza minima (metri di campo) fra il punto dell'eroe e il posto di un compagno, in ogni fotogramma.
   Verde: su entrambe le scene la distanza minima e' >= 2,55. Rosso (__CPM_NO_G1446): almeno una scena sotto 2,0.
   Stampa anche la distanza fra i corpi disegnati (eroe e il corpo piu' vicino, qualunque). Corpi 3D accesi, 412x915.
   CPM_SOLO=verde|rosso per un braccio solo. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const SCENE = [80, 6];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const prepara = async p => { await p.addInitScript(ros => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'day'; window.__CPM_REC = 1;
    window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_INTRO_MS = 1200; if (ros) window.__CPM_NO_G1446 = 1; }, rosso); };
  const { page } = await apriPartita780(b, port, { name: 'Angolo1446' + (rosso ? 'R' : 'V') }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
  const out = [];
  for (const gi of SCENE) {
    await page.evaluate(() => { window.__CPM_G1446 = {}; window.__CPM_FORCE_OUTCOME = undefined; });
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi);
    await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_intro', null, { timeout: 40000 }).catch(() => {});
    await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, gi, { timeout: 90000 }).catch(() => {});
    const corpi = []; const fot = async () => { corpi.push(await page.evaluate(() => { try { const P = window.__CPM_GLBPOSE675(); const A = window.__CPM_AV1029(); const e = A[P.eroe.i]; let m = 1e9;
      A.forEach((a, k) => { if (!a || k === P.eroe.i || !a.root || !a.root.visible) return; m = Math.min(m, Math.hypot(a.root.position.x - e.root.position.x, a.root.position.z - e.root.position.z)); }); return m; } catch (x) { return null; } })); };
    for (let i = 0; i < 12; i++) { await fot(); await sleep(150); }
    await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(0); });
    for (let i = 0; i < 20; i++) { await fot(); await sleep(150); }
    const G = await page.evaluate(() => window.__CPM_G1446 || {});
    const v = Object.values(G).filter(g => g && g.n > 0); const min = v.length ? Math.min(...v.map(g => g.min)) : null;
    const c = corpi.filter(x => x != null && x < 1e8).sort((a, b) => a - b);
    out.push({ gi, min, fot: v.reduce((s, g) => s + g.n, 0), corpi: c.length ? { min: +c[0].toFixed(2), med: +c[c.length >> 1].toFixed(2), sotto1: c.filter(x => x < 1).length, n: c.length } : null });
  }
  await page.context().close().catch(() => {});
  return out;
}
let esito = true;
try {
  for (const rosso of [false, true]) {
    if (process.env.CPM_SOLO === 'verde' && rosso) continue; if (process.env.CPM_SOLO === 'rosso' && !rosso) continue;
    const r = await braccio(rosso); console.log((rosso ? 'ROSSO ' : 'VERDE ') + JSON.stringify(r));
    if (r.some(x => x.min == null)) { console.log(`❌ NON GIUDICATO (${rosso ? 'rosso' : 'verde'}): testimone vuoto su una scena`); esito = false; continue; }
    const ok = rosso ? r.some(x => x.min < 2.0) : r.every(x => x.min >= 2.55);
    console.log(`${ok ? '✅' : '❌'} braccio ${rosso ? 'ROSSO (deve mostrare un compagno sopra l\'eroe)' : 'VERDE'}: distanze minime ${r.map(x => 'gi' + x.gi + ' ' + x.min).join(' · ')}`);
    esito = esito && ok;
  }
} finally { await b.close(); srv.close(); }
console.log(esito ? '✅ angolo-eroe-1446 verde (e il rosso si vede)' : '❌ angolo-eroe-1446');
process.exit(esito ? 0 : 1);
