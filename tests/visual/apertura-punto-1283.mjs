#!/usr/bin/env node
/* [giro 1283 PO-1510] GUARDIANO «all'apertura il pallone nasce sul punto della scena».
   Lo scatto di scena del pallone (src/12) si arma al cambio di hlSitKey e leggeva P.ballX/Y; lo staging della scena nuova (src/15) e'
   un effetto di React che gira DOPO il commit della chiave, e un fotogramma 3D ci puo' cadere in mezzo. MISURATO in partite vere
   (semi 13, 31, 77, tre partite in parallelo): su scene col pallone sulla fascia o sulla bandierina lo scatto ha messo il pallone dove
   era nel gioco fluido, 15-43 u dal punto, e il pallone e' strisciato fin li' davanti agli occhi (poi tornava col cross: andata e
   ritorno). Il caso naturale dipende dal carico; qui lo si provoca (__CPM_PROV1283, solo banco: lo scatto legge il pallone di prima).
   Misura (testimone __CPM_G1283): per ogni apertura con punto-palla lontano dall'eroe, distanza massima del pallone dal punto nel primo
   1,5 s dell'introduzione (dmax). Verde: almeno 2 aperture giudicate, tutte con dmax <= 3 u. Rosso (CPM_ROSSO1283=1 ->
   __CPM_NO_G1283): almeno meta' delle aperture con dmax > 8 u. Partita vera, seme 13 (CPM_SEMI: tre aperture fra angoli e fascia), ~5 min. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const ROSSO = process.env.CPM_ROSSO1283 === '1', SEMI = (process.env.CPM_SEMI || '13').split(',').map(Number);
const srv = await startServer(); const b = await launchBrowser();
async function gioca(sd) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e).slice(0, 200)));
  const sv = JSON.parse(JSON.stringify(save)); const pl = sv.player || sv; pl.name = pl.name + ' ' + sd;
  await page.addInitScript(([s, rosso]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'night';
    window.__CPM_PROV1283 = 1; window.__CPM_NO_G2253 = 1; window.__CPM_NO_G2822 = 1;/* giro 2371: il 2253 ridistribuisce le scene, col seme 13 non usciva piu' nessuna apertura dalla fascia o dalla bandierina */ if (rosso) { window.__CPM_NO_G1283 = 1; window.__CPM_NO_G1565 = 1; }/* giro 1325: il giro 1565 porta subito il pallone al suo punto sotto il velo dell'intro, quindi il rosso del 1283 non si vedeva piu' (0/3): il comportamento di prima ha due interruttori */ localStorage.setItem('cpm-match-speed', '1');
    if (!sessionStorage.getItem('__p1283')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__p1283', '1'); } }, [sv, ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 90000 }).catch(() => {});
  await page.evaluate(s => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: s, policy: 'shot', tickMs: 150 }), sd);
  const t0 = Date.now(); let ph = '', prev = '';
  const giudicate = () => page.evaluate(() => (window.__CPM_G1283 || []).filter(e => e.ph === 'hl_intro' && e.s && e.s[2] !== 'hero' && e.on && (e.nf | 0) >= 3).length).catch(() => 0);
  while (Date.now() - t0 < 420000) {
    try { ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()); } catch (e) { break; }
    if (ph === 'ended' || ph === 'ceremony') break;
    if (ph === 'playing' && prev !== 'playing' && (await giudicate()) >= 3) break;
    prev = ph || ''; await sleep(300);
  }
  const w = await page.evaluate(() => (window.__CPM_G1283 || []).filter(e => e.ph === 'hl_intro' && e.s && e.s[2] !== 'hero' && e.on && (e.nf | 0) >= 3)).catch(() => []);
  await ctx.close().catch(() => {});
  return { sd, errori, w };
}
const ris = []; for (const sd of SEMI) ris.push(await gioca(sd));
await b.close().catch(() => {}); srv.close();
const W = ris.flatMap(r => r.w), err = ris.flatMap(r => r.errori);
for (const e of W) console.log(`  scena ${e.k} punto ${e.s[2]} (${e.s[0]}; ${e.s[1]}) · lo scatto leggeva (${e.p[0]}; ${e.p[1]}) · dmax ${e.dmax} u in ${e.nf} fotogrammi`);
const motivi = [];
if (W.length < 2) motivi.push(`non giudicato: ${W.length} aperture con punto-palla lontano dall'eroe (servono 2)`);
if (err.length) motivi.push('errori di pagina: ' + err[0]);
let ok;
if (ROSSO) { const lontane = W.filter(e => e.dmax > 8).length; ok = !motivi.length && lontane >= Math.ceil(W.length / 2); console.log(`rosso: ${lontane}/${W.length} aperture col pallone oltre 8 u dal punto`); }
else { const fuori = W.filter(e => !(e.dmax <= 3)); if (fuori.length) motivi.push(`${fuori.length} aperture col pallone oltre 3 u dal punto (max ${Math.max(...fuori.map(e => e.dmax || 0))})`); ok = !motivi.length; }
if (motivi.length) console.log('  ' + motivi.join(' · '));
console.log(`${ok ? '✅' : '❌'} apertura-punto-1283 (${ROSSO ? 'braccio rosso: ' + (ok ? 'il guardiano vede il difetto' : 'CIECO') : 'braccio verde'})`);
process.exit(ok ? 0 : 1);
