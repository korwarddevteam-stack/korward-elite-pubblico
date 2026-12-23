#!/usr/bin/env node
/* GUARDIANO pressione-1492 — giro 1492, PO-1719 (rassegna delle azioni negli highlight, partita vera seme 101 h04).
   Nell'highlight «Colpo di testa in corsa» l'eroe corre in area per il cross, senza pallone, e un difensore gli cadeva addosso a
   centrocampo a testa in giu': l'evento «pressione» del motore del possesso suonava la SCIVOLATA (BRAIN_GESTI, src/12). La pressione
   e' chiudere su un uomo: ora suona il pressing del giro 582 (busto basso in corsa); la scivolata resta ai contrasti veri.
   Testimone __CPM_G1492 {"<evento>:<gesto>": n}: gesti del motore montati sui corpi non eroe nelle fasi hl_*.
   Partita vera (salvataggio S12, pilota automatico, corpi accesi, teatro e costruzione accesi), semi CPM_SEMI (default 101), primi
   CPM_MAXHL highlight (default 5).
   VERDE: nessuna «pressione:tackle» e almeno una «pressione:pressing» (il caso e' esercitato; senza = non giudicato = rosso).
   ROSSO (window.__CPM_NO_G1492, la tabella di prima): almeno una «pressione:tackle». Esce 0 solo con verde verde E rosso rosso.
   USO: CPM_CHROME=/opt/pw-browsers/chromium node pressione-1492.mjs   (CPM_SOLO_VERDE=1 / CPM_SOLO_ROSSO=1) */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const SEMI = (process.env.CPM_SEMI || '101').split(',').map(Number), MAXHL = +(process.env.CPM_MAXHL || 5);
const srv = await startServer(); const b = await launchBrowser();

async function gioca(sd, rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } });
  const page = await ctx.newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e).slice(0, 160)));
  const sv = JSON.parse(JSON.stringify(save)); const pl = sv.player || sv; pl.name = pl.name + ' ' + sd;
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REALWAIT = 1; window.__CPM_TOD = 'night';
    window.__CPM_REC1492 = 1; if (r) window.__CPM_NO_G1492 = 1; localStorage.setItem('cpm-match-speed', '1');
    if (!sessionStorage.getItem('__p1492')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__p1492', '1'); } }, [sv, rosso]);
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
    let ph = ''; try { ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()); W = await page.evaluate(() => window.__CPM_G1492 || {}); } catch (e) { break; }
    if (ph === 'ended' || ph === 'ceremony') break;
    if (ph && ph.startsWith('hl_') && !prev.startsWith('hl_')) { hl++; if (hl > MAXHL) break; }
    prev = ph || ''; await sleep(400);
  }
  await ctx.close().catch(() => {});
  return { sd, hl: Math.min(hl, MAXHL), W, errori };
}
function braccio(rosso) { return (async () => { const tot = {}; let hl = 0, err = 0; for (const sd of SEMI) { const r = await gioca(sd, rosso); hl += r.hl; err += r.errori.length;
  for (const k in r.W) tot[k] = (tot[k] | 0) + r.W[k]; }
  const nome = rosso ? 'ROSSO' : 'VERDE', pt = tot['pressione:tackle'] | 0, pp = tot['pressione:pressing'] | 0;
  console.log(`${nome}: highlight ${hl} · errori ${err} · gesti del motore ${JSON.stringify(tot)}`);
  const ok = rosso ? pt >= 1 : (pt === 0 && pp >= 1);
  console.log(`${nome}: pressione→scivolata ${pt} · pressione→pressing ${pp} → ${ok ? 'come atteso' : (rosso ? 'il rosso non si vede' : (pp ? 'scivolate sulla pressione' : 'NON GIUDICATO: nessuna pressione negli highlight'))}`);
  return ok; })(); }
let ok = true;
if (!process.env.CPM_SOLO_ROSSO) ok = (await braccio(false)) && ok;
if (!process.env.CPM_SOLO_VERDE) ok = (await braccio(true)) && ok;
await b.close(); srv.close();
console.log(ok ? '✅ pressione-1492 VERDE (verde col verde, rosso col rosso)' : '❌ pressione-1492 ROSSO');
process.exit(ok ? 0 : 1);
