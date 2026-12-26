#!/usr/bin/env node
/* [giro 1560 PO-1787] GUARDIANO: l'esultanza dopo il gol non si taglia sul telefono lento. Partita vera (salvataggio S12, pilota
   automatico seme 505, politica tiro, corpi accesi, CPU rallentata CPM_CPU_LENTO, default 3): al 5° highlight l'eroe segna di volée
   sul corner; la scena la chiude l'attesa del gol (7.163), che prima saltava l'attesa dell'esultanza. Testimone __CPM_G1560
   {parete, scena, serve}: secondi di SCENA concessi alla festa contro quelli che servono. Verde: scena >= 0,85 x serve oppure
   tetto di 14 s reali raggiunto. CPM_ROSSO=1 arma __CPM_NO_G1560 e pretende almeno una festa tagliata (il contrario del verde); il verde le vuole tutte a posto (giro 3031: tutta la partita, giocate dell'eroe sempre riuscite). Non giudicato = rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.CPM_CPU_LENTO) process.env.CPM_CPU_LENTO = '3';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = !!process.env.CPM_ROSSO, SEME = +(process.env.CPM_SEME || 505);
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(); const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 0.5 /* [giro 3031] sul banco lento le due feste si chiudono sul tetto dei 14 s reali e i bracci si somigliano */ });
const page = await ctx.newPage(); await installCdnRoutes(page);
const sv = JSON.parse(JSON.stringify(save)); const pl = sv.player || sv; pl.name = pl.name + ' ' + SEME;
await page.addInitScript(([s, r]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REALWAIT = 1; window.__CPM_REC = 1; window.__CPM_TOD = 'day';
  if (r) window.__CPM_NO_G1560 = 1; localStorage.setItem('cpm-match-speed', '1');
  if (!sessionStorage.getItem('__p1560')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__p1560', '1'); } }, [sv, ROSSO]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
await page.evaluate(() => window.__CPM_CAREER.playMatch());
await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 120000 }).catch(() => {});
await page.evaluate((s) => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: s, policy: 'shot', tickMs: 150 }), SEME);
/* [giro 3031] le giocate dell'eroe riescono sempre, in entrambi i bracci: col solo sorteggio il braccio rosso oggi finiva la partita senza gol e non giudicava niente */
await page.evaluate(() => { setInterval(() => { window.__CPM_FORCE_OUTCOME = 'success'; }, 100); });
const t0 = Date.now(); let gol = 0; const feste = [];/* [giro 3031] tutte le feste della partita, non la prima: il taglio nasce solo quando il pallone entra tardi */
while (Date.now() - t0 < +(process.env.CPM_TETTO || 480000)) {
  let r; try { r = await page.evaluate(() => ({ ph: window.__CPM_PHASE && window.__CPM_PHASE(), w: window.__CPM_G1560 || null, sc: window.__CPM_SCORE ? window.__CPM_SCORE() : null })); } catch (e) { break; }
  if (r.sc) gol = r.sc.home; if (r.w && !feste.some(q => q.parete === r.w.parete)) { feste.push(r.w); if (ROSSO && r.w.scena != null && r.w.scena < 0.85 * r.w.serve && r.w.parete < 13500) break; } if (r.ph === 'ended' || r.ph === 'ceremony') break;
  await sleep(500);
}
await b.close().catch(() => {}); srv.close();
const braccio = ROSSO ? 'rosso' : 'verde';
const giud = feste.filter(w => w.scena != null), misura = giud.map(w => `${w.scena} s su ${w.serve} (parete ${w.parete} ms)`).join(' · ');
if (!giud.length) { console.log(`esultanza-lenta-1560 [${braccio}] NON GIUDICATO: nessuna esultanza chiusa dall'attesa (gol di casa ${gol})`); process.exit(1); }
/* [giro 3031] un metro solo per i due bracci: festa tagliata = meno di 0,85 dei suoi secondi e chiusa prima del tetto dei 14 s reali */
const intera = w => w.scena >= 0.85 * w.serve || w.parete >= 13500;
const ok = ROSSO ? giud.some(w => !intera(w)) : giud.every(intera);
console.log(`esultanza-lenta-1560 [${braccio}] ${giud.length} feste, secondi di scena: ${misura} → ${ok ? 'OK' : 'ROSSO'}`);
process.exit(ok ? 0 : 1);
