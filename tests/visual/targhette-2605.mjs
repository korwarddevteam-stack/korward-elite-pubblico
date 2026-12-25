#!/usr/bin/env node
/* [giro 2605 · PO-2832, Antonio 25/12 «Cura tutte le scene 3d»] GUARDIANO: A TERRA LA TARGHETTA SCENDE COL CORPO.
   Telefono 384x758, corpi accesi. Forza «Tackle duro» (gi168) e altre scene di contrasto, sceglie la prima azione e campiona il testimone
   dell'eroe __CPM_G1449 (quota della targhetta y, testa vera hr) per ~6 s di esito. Conta i fotogrammi con l'eroe a terra (testa vera
   sotto 0,8 u): verde = in quei fotogrammi la targhetta sta entro 1,1 u sopra la testa; rosso (__CPM_NO_G2605) = galleggia a quota fissa.
   Serve almeno un fotogramma a terra (altrimenti NON GIUDICATO = uscita 1): le scene si ripetono finche' l'eroe cade (max 12 prove).
   Uso: node targhette-2605.mjs [--rosso]   (CPM_FOTO=<file.jpg> fotografa il primo fotogramma a terra) */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, forceSituation, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.argv.includes('--rosso');
const GI = (process.env.CPM_GI || '168,33,138').split(',').map(Number);
const srv = await startServer(); const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 140)));
await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REC = 1; if (r) window.__CPM_NO_G2605 = 1; }, ROSSO);
await openMatch(page, srv.address().port); await sleep(1500);
const terra = []; let prove = 0;
for (let k = 0; k < 12 && terra.length < 3; k++) {
  const gi = GI[k % GI.length]; prove++;
  try { await forceSituation(page, gi, { settle: 2500, choose: true }); } catch (e) { continue; }
  await page.evaluate(() => { const bt = document.querySelector('[data-cpm="scelte"] button'); if (bt) bt.click(); else if (window.__CPM_RESOLVE) window.__CPM_RESOLVE(0); });
  for (let i = 0; i < 20; i++) { await sleep(300); const w = await page.evaluate(() => window.__CPM_G1449 || null).catch(() => null);
    if (w && /^hl_/.test(w.ph || '') && w.hr != null && w.hr < 0.8) { terra.push({ gi, i, ...w }); if (process.env.CPM_FOTO && terra.length === 1) await page.screenshot({ path: process.env.CPM_FOTO, type: 'jpeg', quality: 80 }); } }
}
await b.close(); srv.close();
const sopra = terra.map(t => +(t.y - t.hr).toFixed(2)); const max = sopra.length ? Math.max(...sopra) : null;
console.log('prove', prove, 'fotogrammi a terra', terra.length, 'targhetta sopra la testa (u):', JSON.stringify(sopra.slice(0, 12)), 'pageerror', pe.length);
if (!terra.length) { console.log('TARGHETTE-2605 NON GIUDICATO: l\'eroe non e\' mai caduto'); process.exit(1); }
const verde = max <= 1.1;
if (ROSSO) { console.log(verde ? 'TARGHETTE-2605 ROSSO NON VISTO' : 'TARGHETTE-2605 ROSSO VISTO (atteso)'); process.exit(verde ? 1 : 0); }
console.log(verde ? 'TARGHETTE-2605 VERDE' : 'TARGHETTE-2605 ROSSO'); process.exit(verde ? 0 : 1);
