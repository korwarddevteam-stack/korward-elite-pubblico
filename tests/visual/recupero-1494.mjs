#!/usr/bin/env node
/* GUARDIANO recupero-1494 — giro 1494, PO-1721 (rassegna delle azioni negli highlight, partita vera seme 108 h03, notte).
   «Anticipo sul primo controllo» riuscito su Okoro al limite dell'area avversaria: l'eroe prendeva il pallone a x 83,5 logici, gia' oltre
   il limite della regola del giro hl2112 (chi vince il duello si ferma prima dell'area verso cui conduce, src/12 _st2112), quindi si fermava
   sul posto e restava a 0,8-1,1 u dal battuto, corpo contro corpo, fino alla fine della scena. Ora l'eroe che prende il pallone gia' oltre
   il limite fa comunque 5 u di conduzione lontano dal battuto, poi si ferma.
   Testimone __CPM_G1494 {chiave: {eroe, p0x (x logica della presa), corsa, dB (distanza dal battuto), fermo}} scritto dal driver _post31.
   Partita vera (salvataggio S12, pilota automatico «assist», corpi accesi, teatro e costruzione accesi), semi CPM_SEMI (default 108),
   primi CPM_MAXHL highlight (default 3).
   VERDE: ogni presa dell'eroe oltre il limite (p0x >= 80) finisce con corsa >= 4 u e dB >= 3 u (almeno una, o non giudicato).
   ROSSO (window.__CPM_NO_G1494, la regola di prima): almeno una finisce con dB < 2 u. Esce 0 solo con verde verde E rosso rosso.
   USO: CPM_CHROME=/opt/pw-browsers/chromium node recupero-1494.mjs   (CPM_SOLO_VERDE=1 / CPM_SOLO_ROSSO=1) */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const SEMI = (process.env.CPM_SEMI || '108').split(',').map(Number), MAXHL = +(process.env.CPM_MAXHL || 3);
const srv = await startServer(); const b = await launchBrowser();

async function gioca(sd, rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } });
  const page = await ctx.newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e).slice(0, 160)));
  const sv = JSON.parse(JSON.stringify(save)); const pl = sv.player || sv; pl.name = pl.name + ' ' + sd;
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REALWAIT = 1; window.__CPM_TOD = 'night';
    window.__CPM_REC1494 = 1; if (r) window.__CPM_NO_G1494 = 1; localStorage.setItem('cpm-match-speed', '1');
    if (!sessionStorage.getItem('__p1494')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__p1494', '1'); } }, [sv, rosso]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 90000 }).catch(() => {});
  await page.evaluate(([s]) => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: s, policy: 'assist', tickMs: 150 }), [sd]);
  const t0 = Date.now(); let hl = 0, prev = '', W = {};
  while (Date.now() - t0 < 420000) {
    let ph = ''; try { ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()); Object.assign(W, await page.evaluate(() => window.__CPM_G1494 || {})); } catch (e) { break; }
    if (ph === 'ended' || ph === 'ceremony') break;
    if (ph && ph.startsWith('hl_') && !prev.startsWith('hl_')) { hl++; if (hl > MAXHL) break; }
    prev = ph || ''; await sleep(400);
  }
  await ctx.close().catch(() => {});
  return { sd, hl: Math.min(hl, MAXHL), W, errori };
}
function braccio(rosso) { return (async () => { const tutti = []; let hl = 0, err = 0; for (const sd of SEMI) { const r = await gioca(sd, rosso); hl += r.hl; err += r.errori.length;
  for (const k in r.W) tutti.push(Object.assign({ sd, k }, r.W[k])); }
  const nome = rosso ? 'ROSSO' : 'VERDE', oltre = tutti.filter(e => e.eroe && e.p0x >= 80);
  console.log(`${nome}: highlight ${hl} · errori ${err} · prese del vincitore ${JSON.stringify(tutti)}`);
  const buone = oltre.filter(e => e.corsa >= 4 && e.dB != null && e.dB >= 3).length, incollate = oltre.filter(e => e.dB != null && e.dB < 2).length;
  const ok = rosso ? incollate >= 1 : (oltre.length >= 1 && buone === oltre.length);
  console.log(`${nome}: prese dell'eroe oltre il limite ${oltre.length} · staccate dal battuto ${buone} · incollate al battuto ${incollate} → ${ok ? 'come atteso' : (oltre.length ? (rosso ? 'il rosso non si vede' : 'eroe incollato al battuto') : 'NON GIUDICATO: nessuna presa oltre il limite')}`);
  return ok; })(); }
let ok = true;
if (!process.env.CPM_SOLO_ROSSO) ok = (await braccio(false)) && ok;
if (!process.env.CPM_SOLO_VERDE) ok = (await braccio(true)) && ok;
await b.close(); srv.close();
console.log(ok ? '✅ recupero-1494 VERDE (verde col verde, rosso col rosso)' : '❌ recupero-1494 ROSSO');
process.exit(ok ? 0 : 1);
