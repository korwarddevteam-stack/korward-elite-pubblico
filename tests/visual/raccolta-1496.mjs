#!/usr/bin/env node
/* GUARDIANO raccolta-1496 — giro 1496, PO-1723 (rassegna delle azioni negli highlight, partita vera seme 113 h03, giorno).
   Colpo di testa murato: il raccoglitore del pallone vagante (7.618/_pkCol415, src/12) partiva a 3,3 u dal pallone ma con la guida dei
   giocatori di movimento (bersaglio commesso in ritardo, freno per girarsi, sterzata limitata): camminava a ~2 u/s, allargava la curva e
   arrivava sul pallone solo a fine scena (misurato: 2,04 s senza arrivare). Ora mentre si avvicina ha la guida del portatore (_port850):
   va dritto e scatta. Testimone __CPM_G1496 {chiave: {d0 (distanza iniziale), t (secondi di scena per arrivare a 1,25 u), arr, dmin}}.
   Partita vera (salvataggio S12, pilota automatico «last», corpi accesi, teatro e costruzione accesi), semi CPM_SEMI (default 113),
   primi CPM_MAXHL highlight (default 3).
   [giro 3131 PO-3358] Il testimone scrive l'arrivo al primo fotogramma DOPO, a passi di 0,05 s di scena: 1,0 s vero si legge 1,05 (due corse su due il
   27/12, 1,65 u di strada da fermo). Si legge il limite con quel passo in piu'; il rosso resta oltre 1,5 s.
   VERDE: ogni raccolta partita entro 6 u arriva (arr) in al piu' 1,0 s di scena (almeno una, o non giudicato).
   ROSSO (window.__CPM_NO_G1496, la guida di prima): almeno una non arriva o ci mette piu' di 1,5 s. Esce 0 solo con verde verde E rosso rosso.
   USO: CPM_CHROME=/opt/pw-browsers/chromium node raccolta-1496.mjs   (CPM_SOLO_VERDE=1 / CPM_SOLO_ROSSO=1) */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const SEMI = (process.env.CPM_SEMI || '113').split(',').map(Number), MAXHL = +(process.env.CPM_MAXHL || 3);
const srv = await startServer(); const b = await launchBrowser();

async function gioca(sd, rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 0.5 });
  const page = await ctx.newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e).slice(0, 160)));
  const sv = JSON.parse(JSON.stringify(save)); const pl = sv.player || sv; pl.name = pl.name + ' ' + sd;
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REALWAIT = 1; window.__CPM_TOD = 'day';
    window.__CPM_REC1496 = 1; if (r) window.__CPM_NO_G1496 = 1; localStorage.setItem('cpm-match-speed', '1');
    if (!sessionStorage.getItem('__p1496')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__p1496', '1'); } }, [sv, rosso]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 90000 }).catch(() => {});
  await page.evaluate(([s]) => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: s, policy: 'last', tickMs: 150 }), [sd]);
  const t0 = Date.now(); let hl = 0, prev = '', W = {};
  while (Date.now() - t0 < 420000) {
    let ph = ''; try { ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()); Object.assign(W, await page.evaluate(() => window.__CPM_G1496 || {})); } catch (e) { break; }
    if (ph === 'ended' || ph === 'ceremony') break;
    if (ph && ph.startsWith('hl_') && !prev.startsWith('hl_')) { hl++; if (hl > MAXHL) break; }
    prev = ph || ''; await sleep(400);
  }
  await ctx.close().catch(() => {});
  return { sd, hl: Math.min(hl, MAXHL), W, errori };
}
function braccio(rosso) { return (async () => { const tutti = []; let hl = 0, err = 0; for (const sd of SEMI) { const r = await gioca(sd, rosso); hl += r.hl; err += r.errori.length;
  for (const k in r.W) tutti.push(Object.assign({ sd, k }, r.W[k])); }
  const nome = rosso ? 'ROSSO' : 'VERDE', vicine = tutti.filter(e => e.d0 != null && e.d0 <= 6);
  console.log(`${nome}: highlight ${hl} · errori ${err} · raccolte ${JSON.stringify(tutti)}`);
  const pronte = vicine.filter(e => e.arr && e.t <= 1.05 + 1e-6).length, lente = vicine.filter(e => !e.arr || e.t > 1.5).length;
  const ok = rosso ? lente >= 1 : (vicine.length >= 1 && pronte === vicine.length);
  console.log(`${nome}: raccolte vicine ${vicine.length} · arrivate entro 1 s ${pronte} · lente o mai arrivate ${lente} → ${ok ? 'come atteso' : (vicine.length ? (rosso ? 'il rosso non si vede' : 'raccoglitore lento') : 'NON GIUDICATO')}`);
  return ok; })(); }
let ok = true;
if (!process.env.CPM_SOLO_ROSSO) ok = (await braccio(false)) && ok;
if (!process.env.CPM_SOLO_VERDE) ok = (await braccio(true)) && ok;
await b.close(); srv.close();
console.log(ok ? '✅ raccolta-1496 VERDE (verde col verde, rosso col rosso)' : '❌ raccolta-1496 ROSSO');
process.exit(ok ? 0 : 1);
