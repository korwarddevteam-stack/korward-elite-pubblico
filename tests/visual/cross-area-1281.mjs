#!/usr/bin/env node
/* [giro 1281 PO-1508] GUARDIANO «stacco sull'area dopo il tuo cross». Partita vera (salvataggio S12, pilota automatico, corpi accesi,
   teatro e costruzione accesi, notte, 412x915): il seme 7 ha due cross riusciti dell'eroe con conclusione del compagno.
   Il testimone __CPM_W1281 (src/12, in entrambi i bracci) annota per fotogramma, dal cross partito alla fine della scena, pallone e
   compagno che attacca il cross nel fotogramma DISEGNATO e l'altezza apparente del compagno.
   Verde: almeno uno stacco (__CPM_C1281), pallone nel quadro >= 90% dei fotogrammi, compagno nel quadro >= 85%, altezza mediana del
   compagno >= 0,07 (prima dello stacco era una figurina in cima allo schermo), eroe mai oltre 0,40 dello schermo (la camera non gli passa addosso).
   Rosso: CPM_ROSSO1281=1 arma __CPM_NO_G1281 e il guardiano deve uscire rosso. Uso: npm run cross-area-1281 */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const ROSSO = process.env.CPM_ROSSO1281 === '1', SEMI = (process.env.CPM_SEMI || '7').split(',').map(Number);
const srv = await startServer(); const b = await launchBrowser();
async function gioca(sd) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e).slice(0, 200)));
  const sv = JSON.parse(JSON.stringify(save)); const pl = sv.player || sv; pl.name = pl.name + ' ' + sd;
  await page.addInitScript(([s, rosso]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'night';
    window.__CPM_NO_G2253 = 1; window.__CPM_NO_G2822 = 1; /* il 2253 ridistribuisce le scene dell'eroe: spento, il seme ritrova i due cross su cui sono tarate le soglie */
    window.__CPM_NO_G2275 = 1; /* [giro 2275] dopo una respinta lunga la camera resta su chi ha tirato e lascia andare il pallone: lo giudica respinta-lunga-2275, qui si misura la sola regola 1281 */
    window.__CPM_NO_G2658 = 1; /* [giro 2658] sul cross parato il primo piano resta sul portiere e lascia andare la respinta: lo giudica parata-cross-2658 */
    window.__CPM_REC1281 = 1; if (rosso) window.__CPM_NO_G1281 = 1; localStorage.setItem('cpm-match-speed', '1');
    if (!sessionStorage.getItem('__p1281')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__p1281', '1'); } }, [sv, ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 90000 }).catch(() => {});
  await page.evaluate(s => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: s, policy: 'shot', tickMs: 150 }), sd);
  const t0 = Date.now(); let ph = '', hl = 0, prev = '';
  while (Date.now() - t0 < 420000) {
    try { ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()); } catch (e) { break; }
    if (ph === 'ended' || ph === 'ceremony') break;
    if (ph && ph.startsWith('hl_') && !(prev || '').startsWith('hl_')) { hl++; if (hl > 7) break; }
    prev = ph || ''; await sleep(300);
  }
  const W = await page.evaluate(() => ({ w: window.__CPM_W1281 || [], c: window.__CPM_C1281 | 0 })).catch(() => ({ w: [], c: 0 }));
  await ctx.close().catch(() => {});
  return { sd, hl, errori, ...W };
}
const ris = []; for (const sd of SEMI) ris.push(await gioca(sd));
await b.close().catch(() => {}); srv.close();
if (process.env.CPM_DUMP) fs.writeFileSync(process.env.CPM_DUMP, JSON.stringify(ris.map(r => r.w)));
const W = ris.flatMap(r => r.w), C = ris.reduce((a, r) => a + r.c, 0), err = ris.flatMap(r => r.errori);
const dentro = p => p && p[2] < 1 && Math.abs(p[0]) <= 0.95 && Math.abs(p[1]) <= 0.95;
const conR = W.filter(w => w.r), scene = new Set(W.map(w => w.k)).size;
const qb = W.length ? W.filter(w => dentro(w.b)).length / W.length : 0, qr = conR.length ? conR.filter(w => dentro(w.r)).length / conR.length : 0;
const hs = conR.filter(w => dentro(w.r)).map(w => w.h).sort((a, b) => a - b), hm = hs.length ? hs[Math.floor(hs.length / 2)] : 0;
console.log(`scene di cross ${scene} · fotogrammi ${W.length} (con compagno ${conR.length}) · stacchi ${C} · errori ${err.length}`);
console.log(`pallone nel quadro ${(qb * 100).toFixed(1)}% · compagno nel quadro ${(qr * 100).toFixed(1)}% · altezza mediana compagno ${hm.toFixed(3)}`);
const motivi = [];
if (scene < 1 || W.length < 20) motivi.push('nessuna scena di cross giudicabile (non giudicato)');
if (err.length) motivi.push('errori di pagina: ' + err[0]);
if (C < 1) motivi.push('nessuno stacco');
if (qb < 0.9) motivi.push(`pallone nel quadro ${(qb * 100).toFixed(1)}% < 90%`);
if (qr < 0.85) motivi.push(`compagno nel quadro ${(qr * 100).toFixed(1)}% < 85%`);
const em = Math.max(0, ...W.filter(w => w.e != null).map(w => w.e));
console.log(`eroe nel quadro dopo lo stacco: altezza massima ${em.toFixed(3)}`);
if (!ROSSO && em > 0.4) motivi.push(`eroe gigante in primo piano: ${em.toFixed(3)} > 0,40`);
if (hm < 0.07) motivi.push(`compagno piccolo: ${hm.toFixed(3)} < 0,07`);
const braccio = ROSSO ? 'ROSSO (__CPM_NO_G1281)' : 'VERDE';
if (motivi.length) { console.log(`❌ ${braccio}: ` + motivi.join(' · ')); process.exit(1); }
console.log(`✅ ${braccio}: stacco sull'area, pallone e compagno nel quadro`);
