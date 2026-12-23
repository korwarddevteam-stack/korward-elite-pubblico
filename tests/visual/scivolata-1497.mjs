#!/usr/bin/env node
/* GUARDIANO scivolata-1497 — giro 1497, PO-1724 (rassegna delle azioni negli highlight, partita vera seme 119 notte, eroe attaccante).
   Sul tiro dell'eroe il difensore della reazione di reparto (7.519, gesto «tackle» del canale _mateFx) prendeva la mira latchata del 7.517,
   che punta il bersaglio dell'arco (la porta): scivolava con le spalle al pallone (141° al contatto nel gol del 53', steso in primo piano
   verso la camera). Ora la mira e' il punto della linea di tiro piu' vicino a lui, o l'eroe se ci sta sopra (src/12, prima di _fin415).
   Testimone __CPM_G1497 {chiave: {chi, a0 (angolo corpo-mira al primo fotogramma), amax, amed (dopo 0,3 s di gesto), n, gesto}}.
   Partita vera (salvataggio S12 da attaccante, pilota automatico «shot», corpi accesi, teatro e costruzione accesi), semi CPM_SEMI
   (default 119), primi CPM_MAXHL highlight (default 3).
   VERDE: ogni scivolata giudicata (n >= 3) ha amed <= 35° (almeno una, o non giudicato).
   ROSSO (window.__CPM_NO_G1497, la mira di prima): almeno una ha amed >= 90°. Esce 0 solo con verde verde E rosso rosso.
   USO: CPM_CHROME=/opt/pw-browsers/chromium node scivolata-1497.mjs   (CPM_SOLO_VERDE=1 / CPM_SOLO_ROSSO=1) */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const SEMI = (process.env.CPM_SEMI || '119').split(',').map(Number), MAXHL = +(process.env.CPM_MAXHL || 3);
const srv = await startServer(); const b = await launchBrowser();

async function gioca(sd, rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } });
  const page = await ctx.newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e).slice(0, 160)));
  const sv = JSON.parse(JSON.stringify(save)); const pl = sv.player || sv; pl.name = pl.name + ' ' + sd; pl.position = 'Attaccante';
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REALWAIT = 1; window.__CPM_TOD = 'night';
    window.__CPM_REC1497 = 1; if (r) window.__CPM_NO_G1497 = 1; localStorage.setItem('cpm-match-speed', '1');
    if (!sessionStorage.getItem('__p1497')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__p1497', '1'); } }, [sv, rosso]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 90000 }).catch(() => {});
  await page.evaluate(([s]) => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: s, policy: 'shot', tickMs: 150 }), [sd]);
  const t0 = Date.now(); let hl = 0, prev = '', W = {};
  while (Date.now() - t0 < 420000) {
    let ph = ''; try { ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()); Object.assign(W, await page.evaluate(() => window.__CPM_G1497 || {})); } catch (e) { break; }
    if (ph === 'ended' || ph === 'ceremony') break;
    if (ph && ph.startsWith('hl_') && !prev.startsWith('hl_')) { hl++; if (hl > MAXHL) break; }
    prev = ph || ''; await sleep(400);
  }
  await ctx.close().catch(() => {});
  return { sd, hl: Math.min(hl, MAXHL), W, errori };
}
function braccio(rosso) { return (async () => { const tutti = []; let hl = 0, err = 0; for (const sd of SEMI) { const r = await gioca(sd, rosso); hl += r.hl; err += r.errori.length;
  for (const k in r.W) tutti.push(Object.assign({ sd, k }, r.W[k])); }
  const nome = rosso ? 'ROSSO' : 'VERDE', giud = tutti.filter(e => e.n >= 3 && e.amed != null);
  console.log(`${nome}: highlight ${hl} · errori ${err} · scivolate ${JSON.stringify(tutti)}`);
  const giuste = giud.filter(e => e.amed <= 35).length, spalle = giud.filter(e => e.amed >= 90).length;
  const ok = rosso ? spalle >= 1 : (giud.length >= 1 && giuste === giud.length);
  console.log(`${nome}: scivolate giudicate ${giud.length} · verso il tiro ${giuste} · con le spalle al pallone ${spalle} → ${ok ? 'come atteso' : (giud.length ? (rosso ? 'il rosso non si vede' : 'scivolata girata male') : 'NON GIUDICATO')}`);
  return ok; })(); }
let ok = true;
if (!process.env.CPM_SOLO_ROSSO) ok = (await braccio(false)) && ok;
if (!process.env.CPM_SOLO_VERDE) ok = (await braccio(true)) && ok;
await b.close(); srv.close();
console.log(ok ? '✅ scivolata-1497 VERDE (verde col verde, rosso col rosso)' : '❌ scivolata-1497 ROSSO');
process.exit(ok ? 0 : 1);
