#!/usr/bin/env node
/* [giro 1662] GUARDIANO testi-1662 — la qualificazione della Nazionale ha otto giornate. Col cammino (PO-440) il girone si gioca su
   due stagioni: le schermate scrivevano «Qualificazione 4/4 · 9 pt» (solo le gare di questa stagione) e poi «prima nel girone con
   20 punti»; il riquadro della Nazionale «Punti qualif.: 9/6». Verde: con l'andata giocata (4 vittorie) e 2 vittorie del ritorno,
   qual1662 dice giornata 7/8 e i punti del girone (18), e il riquadro «Qualificazione» sulla Home li mostra. Rosso
   window.__CPM_NO_G1662 rifa' 1/2 e 6 pt. Esce 0 solo se il verde e' giusto E il rosso vede. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript((r) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1662 = 1; }, rosso);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => typeof qual1662 === 'function' && typeof creaCammino440 === 'function', null, { timeout: 90000 });
  const x = await page.evaluate(() => {
    let c = creaCammino440('Italia', 'Europeo', 6);
    for (const r of [1, 2, 3, 4, 5, 6]) c = registra440(c, r, 2, 0, true);
    const resto = c.turni.filter(t => !t.ris);
    const em = { active: true, type: 'Europeo', season: 6, phase: 'qualificazioni', qualOpponents: resto.map(t => t.avv), qualWeeks: resto.map(t => t.w), qualMatchIdx: 0, qualPts: 6, qualDone: false };
    const p = { name: 'Sonda', nation: 'Italia', season: 6, week: 20, cammino440: c, euroMondiale: em };
    return { q: qual1662(p, em), turni: c.turni.length, giocate: c.turni.filter(t => t.ris).length };
  });
  await page.close(); return { ...x, err };
}
const V = await braccio(false), R = await braccio(true); const dif = [];
for (const [n, x] of [['verde', V], ['rosso', R]]) { console.log(`${n}: turni ${x.turni} · giocate ${x.giocate} · «Qualificazione ${x.q.g}/${x.q.tot} · ${x.q.pt} pt» (su ${x.q.max}) · errori ${x.err.length}`); if (x.err.length) dif.push(`${n}: errori ${x.err[0]}`); }
if (!(V.q.g === 7 && V.q.tot === 8 && V.q.pt === 18 && V.q.max === 24)) dif.push('verde: giornata o punti del girone sbagliati');
if (!(R.q.g === 1 && R.q.tot === 2 && R.q.pt === 6)) dif.push('rosso: non rifà il conto delle sole gare rimaste, il guardiano non vede');
await browser.close(); srv.close();
if (dif.length) { for (const d of dif) console.log('✗ ' + d); console.log('❌ testi-1662'); process.exit(1); }
console.log('✅ testi-1662 VERDE (e il rosso rifà «1/2 · 6 pt»)'); process.exit(0);
