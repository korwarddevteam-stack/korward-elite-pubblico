#!/usr/bin/env node
/* GUARDIANO inseguimento-1495 — giro 1495, PO-1722 (rassegna delle azioni negli highlight, partita vera seme 110 h01, tramonto).
   Contrasto dell'eroe fallito («missed»/«beaten»): finito l'inseguimento l'eroe restava fermo sul punto d'arrivo con le braccia aperte per
   tutto l'esito mentre il portatore avversario gli scappava alle spalle (misurato: corsa 0,4 u, portatore a 16 u a fine scena). Ora, se il
   vincitore dell'esito e' un loro, l'eroe si gira e lo rincorre: punta 2,5 u dietro di lui, al piu' 7 u dal punto d'arrivo (src/12, ramo _hold31).
   Testimone __CPM_G1495 {chiave: {corsa (strada fatta dal punto d'arrivo), dW0, dW (distanza dal vincitore), vince}}.
   Partita vera (salvataggio S12, pilota automatico «assist», corpi accesi, teatro e costruzione accesi), semi CPM_SEMI (default 110),
   primi CPM_MAXHL highlight (default 1).
   VERDE: ogni contrasto perso contro un loro ha corsa >= 3 u (almeno uno, o non giudicato).
   ROSSO (window.__CPM_NO_G1495, la regola di prima): almeno uno ha corsa < 1 u. Esce 0 solo con verde verde E rosso rosso.
   USO: CPM_CHROME=/opt/pw-browsers/chromium node inseguimento-1495.mjs   (CPM_SOLO_VERDE=1 / CPM_SOLO_ROSSO=1) */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const SEMI = (process.env.CPM_SEMI || '110').split(',').map(Number), MAXHL = +(process.env.CPM_MAXHL || 1);
const srv = await startServer(); const b = await launchBrowser();

async function gioca(sd, rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } });
  const page = await ctx.newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e).slice(0, 160)));
  const sv = JSON.parse(JSON.stringify(save)); const pl = sv.player || sv; pl.name = pl.name + ' ' + sd;
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REALWAIT = 1; window.__CPM_TOD = 'dusk';
    window.__CPM_REC1495 = 1; if (r) window.__CPM_NO_G1495 = 1; localStorage.setItem('cpm-match-speed', '1');
    if (!sessionStorage.getItem('__p1495')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__p1495', '1'); } }, [sv, rosso]);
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
    let ph = ''; try { ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()); Object.assign(W, await page.evaluate(() => window.__CPM_G1495 || {})); } catch (e) { break; }
    if (ph === 'ended' || ph === 'ceremony') break;
    if (ph && ph.startsWith('hl_') && !prev.startsWith('hl_')) { hl++; if (hl > MAXHL) break; }
    prev = ph || ''; await sleep(400);
  }
  await ctx.close().catch(() => {});
  return { sd, hl: Math.min(hl, MAXHL), W, errori };
}
function braccio(rosso) { return (async () => { const tutti = []; let hl = 0, err = 0; for (const sd of SEMI) { const r = await gioca(sd, rosso); hl += r.hl; err += r.errori.length;
  for (const k in r.W) tutti.push(Object.assign({ sd, k }, r.W[k])); }
  const nome = rosso ? 'ROSSO' : 'VERDE', persi = tutti.filter(e => e.vince === 'altro');
  console.log(`${nome}: highlight ${hl} · errori ${err} · contrasti ${JSON.stringify(tutti)}`);
  const rincorre = persi.filter(e => e.corsa >= 3).length, fermi = persi.filter(e => e.corsa < 1).length;
  const ok = rosso ? fermi >= 1 : (persi.length >= 1 && rincorre === persi.length);
  console.log(`${nome}: contrasti persi ${persi.length} · eroe che rincorre ${rincorre} · eroe fermo ${fermi} → ${ok ? 'come atteso' : (persi.length ? (rosso ? 'il rosso non si vede' : 'eroe fermo a guardare') : 'NON GIUDICATO')}`);
  return ok; })(); }
let ok = true;
if (!process.env.CPM_SOLO_ROSSO) ok = (await braccio(false)) && ok;
if (!process.env.CPM_SOLO_VERDE) ok = (await braccio(true)) && ok;
await b.close(); srv.close();
console.log(ok ? '✅ inseguimento-1495 VERDE (verde col verde, rosso col rosso)' : '❌ inseguimento-1495 ROSSO');
process.exit(ok ? 0 : 1);
