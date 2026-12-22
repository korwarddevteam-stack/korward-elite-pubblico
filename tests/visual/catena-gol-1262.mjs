#!/usr/bin/env node
/* [giro 1262 PO-1489 · Antonio 21-22/12 «credibilita' degli highlights»] GUARDIANO «dopo il gol del compagno non c'e' un secondo tempo».
   Partita vera (seme 31, 47'): l'eroe crossa sul secondo palo, il motore decide il gol del compagno (1-0 → 2-0) e subito dopo, allo
   stesso minuto, partiva la catena aerea «Palla vagante in area, PEARCE non la allontana!»: eroe in area, pallone a centrocampo
   (rimesso per la ripresa), passaggio intercettato 35 u lontano da lui. Causa (src/15, handleAction): quando il motore decide il gol
   (_golMot298) l'assist non si converte in «occasione», ma l'ultimo ramo della catena (`chainOn==="aerial"`) la apriva lo stesso.
   Sul banco il motore non gioca la scena (niente giocaScena): la misura si fa su partite vere dal salvataggio S12, pilota automatico
   con la politica «assist», finche' arriva una consegna aerea dell'eroe convertita in gol dal motore. Testimone __CPM_CAT1262
   {gi,aereo,gol,catena} (sotto cpmtest o __CPM_REC1262).
   Misurato: seme 31 (5a scena, cross sul secondo palo) e' il caso; verde 0 catene su 1 gol, rosso 1 su 1.
   Verde: in ogni gol del compagno su consegna aerea nessuna catena accodata (almeno 1 caso visto). Rosso (__CPM_NO_G1262): almeno un gol del compagno su consegna aerea con la catena. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const rosso = !!process.env.CPM_ROSSO1262;
const SEMI = (process.env.CPM_SEMI || '31,44,7').split(',').map(Number);
const srv = await startServer(); const b = await launchBrowser();
async function gioca(sd) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const sv = JSON.parse(JSON.stringify(save)); const pl = sv.player || sv; pl.name = pl.name + ' ' + sd;
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; window.__CPM_REC1262 = 1; if (r) window.__CPM_NO_G1262 = 1; localStorage.setItem('cpm-match-speed', '2');
    if (!sessionStorage.getItem('__p1262')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__p1262', '1'); } }, [sv, rosso]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 90000 }).catch(() => {});
  await page.evaluate(s => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: s, policy: 'assist', tickMs: 150 }), sd);
  const t0 = Date.now(); let w = [];
  while (Date.now() - t0 < +(process.env.CPM_TETTO || 300000)) {
    w = await page.evaluate(() => window.__CPM_CAT1262 || []).catch(() => w);
    const ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => 'ended');
    if (ph === 'ended' || w.some(r => r.aereo && r.gol)) break;
    await sleep(1000);
  }
  await ctx.close(); return w.map(r => ({ ...r, sd }));
}
const ris = [];
for (const sd of SEMI) { ris.push(...await gioca(sd)); if (ris.some(r => r.aereo && r.gol)) break; }
await b.close(); srv.close();
const aerei = ris.filter(r => r.aereo), gol = aerei.filter(r => r.gol), golCat = gol.filter(r => r.catena), consegne = aerei.filter(r => !r.gol && r.catena);
console.log(`scene risolte ${ris.length} · consegne aeree ${aerei.length} · gol del compagno su consegna aerea ${gol.length} (con catena ${golCat.length}) · consegne non gol con catena ${consegne.length}`);
console.log('   ' + ris.map(r => `s${r.sd}/gi${r.gi}:${r.aereo ? 'A' : ''}${r.gol ? 'G' : ''}${r.catena ? 'C' : ''}`).join(' '));
const verde = rosso ? (golCat.length >= 1) : (gol.length >= 1 && golCat.length === 0);
console.log(`${rosso ? 'BRACCIO ROSSO (__CPM_NO_G1262)' : 'BRACCIO VERDE'}: ${verde ? (rosso ? 'il guardiano vede il difetto' : 'PASS') : 'FAIL (non giudicato = rosso)'}`);
process.exit(verde ? 0 : 1);
