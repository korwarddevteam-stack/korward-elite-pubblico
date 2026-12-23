#!/usr/bin/env node
/* GUARDIANO gomito-1592 — giro 1592, PO-1819 (Antonio 23/12 19:57 «mi raccomando alle scene 3D, al movimento del braccio e relativa
   posizione umana, in molte scene sembrano contorcersi»). Le clip di mocap dei gesti (scivolate, sgambetto, rimessa, parate) portano
   l'avambraccio fuori dal piano della cerniera del gomito (il gomito sembra piegato all'indietro): in partita, seme 123, scivolata
   mx-soccer-tackle-2 fino a 69 gradi. Ora _gomito1592 (src/12) applica ai corpi con un gesto in corso la risoluzione della cerniera della
   serata (_risolvi256, src/16) con continuita' fra fotogrammi (la torsione dell'omero insegue la soluzione a non piu' di 600 gradi/s).
   Testimone __CPM_G1592 (in pagina, solo cpmtest), per clip: max = fuori piano PRIMA della risoluzione (gradi), dopo = DOPO, omero =
   velocita' piu' alta degli omeri in gradi al secondo di scena (dopo la risoluzione, o della clip col rosso A).
   Partita vera (salvataggio S12, attaccante, pilota che tira, tramonto, corpi accesi), seme CPM_SEMI (123), primi CPM_MAXHL (2) highlight.
   Misurato: verde tackle-2 max 69 dopo 1,1 omero 2054 · rosso A (__CPM_NO_G1592, niente risoluzione) omero della clip 1939 ·
   rosso B (__CPM_NO_G1592B, risoluzione senza continuita') omero 3589 (l'omero si ribalta di 160-170 gradi in un fotogramma).
   VERDE: almeno una clip con max >= 40, ogni clip con dopo <= 12, omero di ogni clip <= 2700.
   ROSSO A: una clip resta fuori piano >= 40 (dopo non misurato = max). ROSSO B: una clip con omero >= 3000.
   Esce 0 solo con verde verde e i due rossi rossi. USO: CPM_CHROME=/opt/pw-browsers/chromium node gomito-1592.mjs */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const SEMI = (process.env.CPM_SEMI || '123').split(',').map(Number), MAXHL = +(process.env.CPM_MAXHL || 2);
const srv = await startServer(); const b = await launchBrowser();

async function gioca(sd, rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } });
  const page = await ctx.newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e).slice(0, 160)));
  const sv = JSON.parse(JSON.stringify(save)); const pl = sv.player || sv; pl.name = pl.name + ' ' + sd; pl.position = 'Attaccante';
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REALWAIT = 1; window.__CPM_TOD = 'dusk';
    if (r === 'A') window.__CPM_NO_G1592 = 1; if (r === 'B') window.__CPM_NO_G1592B = 1; window.__CPM_G1592 = {};
    localStorage.setItem('cpm-match-speed', '1');
    if (!sessionStorage.getItem('__p1592')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__p1592', '1'); } }, [sv, rosso]);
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
    let ph = ''; try { ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()); W = await page.evaluate(() => window.__CPM_G1592 || {}); } catch (e) { break; }
    if (ph === 'ended' || ph === 'ceremony') break;
    if (ph && ph.startsWith('hl_') && !prev.startsWith('hl_')) { hl++; if (hl > MAXHL) break; }
    prev = ph || ''; await sleep(400);
  }
  await ctx.close().catch(() => {});
  return { sd, hl: Math.min(hl, MAXHL), W, errori };
}
function braccio(rosso) { return (async () => { const C = {}; let hl = 0, err = 0; for (const sd of SEMI) { const r = await gioca(sd, rosso); hl += r.hl; err += r.errori.length;
  for (const [k, e] of Object.entries(r.W.clip || {})) { const c = C[k] || (C[k] = { n: 0, max: 0, dopo: 0, omero: 0 }); c.n += e.n; c.max = Math.max(c.max, e.max); c.dopo = Math.max(c.dopo, rosso === 'A' ? e.max : e.dopo); c.omero = Math.max(c.omero, e.omero || 0); } }
  const nome = rosso ? 'ROSSO ' + rosso : 'VERDE', L = Object.values(C), giud = L.some(c => c.max >= 40);
  console.log(`${nome}: highlight ${hl} · errori ${err} · ${JSON.stringify(C)}`);
  const fuori = L.reduce((m, c) => Math.max(m, c.dopo), 0), om = L.reduce((m, c) => Math.max(m, c.omero), 0);
  const ok = !giud ? false : rosso === 'A' ? fuori >= 40 : rosso === 'B' ? om >= 3000 : (fuori <= 12 && om <= 2700);
  console.log(`${nome}: fuori piano dopo ${fuori} · omero ${om} gradi/s → ${ok ? 'come atteso' : (!giud ? 'NON GIUDICATO: nessun gesto fuori piano' : (rosso ? 'il rosso non si vede' : 'gomito fuori cerniera o omero a scatti'))}`);
  return ok; })(); }
let ok = true;
if (!process.env.CPM_SOLO_ROSSO) ok = (await braccio(false)) && ok;
if (!process.env.CPM_SOLO_VERDE) { ok = (await braccio('A')) && ok; ok = (await braccio('B')) && ok; }
await b.close().catch(() => {}); srv.close();
console.log(ok ? '✅ gomito-1592 VERDE (verde col verde, rosso col rosso)' : '❌ gomito-1592 ROSSO');
process.exit(ok ? 0 : 1);
