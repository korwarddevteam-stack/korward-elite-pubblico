#!/usr/bin/env node
/* [giro 3298 · PO-3525] QUANDO LO SCAMBIO COL COMPAGNO SI SALTA, LA FINTA RESTA. Banco, corpi accesi, una pagina per braccio: le due azioni del catalogo che promettono un velo prima del
   tiro e passano da un compagno (gi110 az.0 e az.2), scelte e lasciate giocare. Dal giro 3254 lo scambio col compagno si salta e con lui spariva il tratto di finta: partiva un calcio
   secco. Si contano i fotogrammi del tratto «feint» (testimone __CPM_BU43).
   Seconda prova, dribbling perso (gi30 az.0) con tutti gli avversari a 24 u (gancio __CPM_LONT3298): chi toglie il pallone deve arrivarci, non scivolare da lontano (evento «contrasto» di __CPM_C665).
   Verde: la finta c'e' in tutte le azioni con lo scambio saltato (tutte e due giudicate). Rosso (__CPM_NO_G3298): manca in tutte. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFile } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch } = await import('./lib/harness.mjs');
const { INIT } = await import('./lib/dribbling-226.mjs');
const AZ = (process.env.CPM_AZIONI || '110:0,110:2').split(',');
const srv = await startServer(), port = srv.address().port, b = await launchBrowser();
async function braccio(rosso) {
  const page = await b.newPage({ viewport: { width: 200, height: 390 } }); await installCdnRoutes(page); await page.addInitScript(INIT);
  await page.addInitScript(r => { window.__CPM_BU43 = []; window.__CPM_G2542 = []; if (r) window.__CPM_NO_G3298 = 1; }, rosso);
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 60000 }).catch(() => {});
  const scena = async (ds, cap) => { const s0 = await page.evaluate(() => window.__CPM_SCENET || 0); await page.waitForFunction(x => (window.__CPM_SCENET || 0) >= x, s0 + ds, { timeout: cap, polling: 60 }).catch(() => {}); };
  const out = [];
  await page.evaluate(() => { window.__CPM_C665 = []; delete window.__CPM_FORCE_OUTCOME; window.__CPM_FORCE_SIT(30, true); }); await scena(0.8, 12000);
  await page.evaluate(() => { window.__CPM_LONT3298 = 1; window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_RESOLVE(0); });
  await page.waitForFunction(() => window.__CPM_C665.some(x => x.ev === 'contrasto'), null, { timeout: 45000, polling: 60 }).catch(() => {});
  out.c = await page.evaluate(() => window.__CPM_C665);
  await page.close(); return out.c; }
/* [giro 3644] LA FINTA SI GIUDICA A PASSO FISSO (film-1700, seme 7, gi110 az.0 e az.2). A orologio la costruzione dipendeva da dove stavano i corpi e lo scambio da saltare c'era una volta si' e una no
   («non giudicato» a caso, anche nel gioco giusto); a passo fisso c'e' sempre. Il dribbling perso ha la sua pagina: dopo altre scene a volte non partiva. */
const film = (az, rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'fr3298-')), [gi, k] = az.split(':');
  execFile(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, env: { ...process.env, CPM_OUT: d, CPM_SEME: '7', CPM_GI: gi, CPM_AZ: k, CPM_ESITO: 'success', CPM_SEC: '2', CPM_OGNI: '0', CPM_ARRAY: '__CPM_G2542,__CPM_BU43', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0' + (rosso ? ',__CPM_NO_G3298' : '') } }, () => {
    let A = {}; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok({ az: 'gi' + gi + ' az.' + k, salta: ((A.__CPM_G2542 || [])[0] || {}).salta, finta: (A.__CPM_BU43 || []).filter(x => x[2] === 'feint').length }); }); });
const v = [], r = []; [v.c, r.c] = await Promise.all([braccio(0), braccio(1)]); await b.close(); srv.close();
for (const az of AZ) { const [x, y] = await Promise.all([film(az, 0), film(az, 1)]); v.push(x); r.push(y); }
const g = [], J = v.filter((x, i) => x.salta && r[i] && r[i].salta); v.forEach((x, i) => console.log(x.az.padEnd(28) + ' scambio saltato ' + (x.salta ? 'si' : 'no') + ' · finta verde ' + x.finta + ' fot · rosso ' + (r[i] || {}).finta));
if (J.length < 2) g.push('non giudicato: ' + J.length + ' azioni con lo scambio saltato'); for (const x of J) if (!x.finta) g.push('verde, manca la finta su ' + x.az);
const R = r.filter(x => x.salta); if (R.some(x => x.finta)) g.push('il rosso non separa: ' + R.filter(x => x.finta).map(x => x.az).join(', '));
const cv = v.c.find(x => x.ev === 'contrasto'), cr = r.c.find(x => x.ev === 'contrasto'); console.log('contrasto da lontano: verde ' + JSON.stringify(cv) + ' · rosso ' + JSON.stringify(cr));
if (!cv || !cr) g.push('contrasto non giudicato'); else { if (cv.d > 3.6) g.push('verde, contrasto nel vuoto: ' + cv.d + ' u'); if (cr.d < 6) g.push('il rosso non separa: ' + cr.d + ' u'); }
console.log(g.length ? '❌ finta-resta-3298 ROSSO: ' + g.join(' · ') : '✅ finta-resta-3298: la finta si vede in ' + J.length + ' azioni su ' + J.length); process.exit(g.length ? 1 : 0);
