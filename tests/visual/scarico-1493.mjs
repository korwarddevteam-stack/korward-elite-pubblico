#!/usr/bin/env node
/* GUARDIANO scarico-1493 — giro 1493, PO-1720 (rassegna delle azioni negli highlight, partita vera seme 107 h01, tramonto).
   Dopo un dribbling il motore offre «↩️ Scarico a RUSSELL libero» (src/04, P6_SEGUITO.dopo_dribbling): un appoggio al compagno
   NOMINATO. deriveHL (src/11) lo leggeva come cambio di gioco (SWITCH) per la sola parola «scarico», e il 3D mandava il pallone al
   largo sul lato debole a un altro compagno, a 20 u da Russell, che poi crossava. Ora e' COMBINATION: riceve il nominato (B4).
   Testimone __CPM_G1493 (src/12, al lancio del passaggio): etichetta, pattern, ricevente del motore, chi riceve, distanza del
   bersaglio dal nominato. Partita vera (salvataggio S12, pilota automatico «shot», corpi accesi, teatro e costruzione accesi),
   semi CPM_SEMI (default 107), al massimo CPM_MAXHL highlight (default 4), si ferma al primo «Scarico a … libero» riuscito.
   VERDE: ogni «Scarico a X libero» riuscito non e' SWITCH, va al nominato e il bersaglio (giocato sulla sua corsa) sta entro 8 u da dove e' lui (almeno uno, o non giudicato). Misurato: 4,8 u.
   ROSSO (window.__CPM_NO_G1493, la regola di prima): almeno uno e' SWITCH, va a un altro compagno e il bersaglio sta oltre 12 u dal nominato.
   USO: CPM_CHROME=/opt/pw-browsers/chromium node scarico-1493.mjs   (CPM_SOLO_VERDE=1 / CPM_SOLO_ROSSO=1) */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const SCA = /^\W*scarico a \S.* libero$/i;
const SEMI = (process.env.CPM_SEMI || '107').split(',').map(Number), MAXHL = +(process.env.CPM_MAXHL || 4);
const srv = await startServer(); const b = await launchBrowser();

async function gioca(sd, rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } });
  const page = await ctx.newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e).slice(0, 160)));
  const sv = JSON.parse(JSON.stringify(save)); const pl = sv.player || sv; pl.name = pl.name + ' ' + sd;
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REALWAIT = 1; window.__CPM_TOD = 'dusk';
    window.__CPM_REC1493 = 1; if (r) window.__CPM_NO_G1493 = 1; localStorage.setItem('cpm-match-speed', '1');
    if (!sessionStorage.getItem('__p1493')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__p1493', '1'); } }, [sv, rosso]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 90000 }).catch(() => {});
  await page.evaluate(([s]) => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: s, policy: 'shot', tickMs: 150 }), [sd]);
  const t0 = Date.now(); let hl = 0, prev = '', W = [];
  while (Date.now() - t0 < 420000) {
    let ph = ''; try { ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()); W = await page.evaluate(() => window.__CPM_G1493 || []); } catch (e) { break; }
    if (ph === 'ended' || ph === 'ceremony') break;
    if (W.some(e => SCA.test(e.lbl) && e.ok) && ph === 'playing') break;
    if (ph && ph.startsWith('hl_') && !prev.startsWith('hl_')) { hl++; if (hl > MAXHL) break; }
    prev = ph || ''; await sleep(400);
  }
  await ctx.close().catch(() => {});
  return { sd, hl: Math.min(hl, MAXHL), W, errori };
}
function braccio(rosso) { return (async () => { const tutti = []; let hl = 0, err = 0; for (const sd of SEMI) { const r = await gioca(sd, rosso); hl += r.hl; err += r.errori.length;
  for (const e of r.W) tutti.push(e); }
  const nome = rosso ? 'ROSSO' : 'VERDE', sc = tutti.filter(e => SCA.test(String(e.lbl).trim()) && e.ok && e.ri != null);
  console.log(`${nome}: highlight ${hl} · errori ${err} · passaggi ${tutti.length}: ${JSON.stringify(tutti)}`);
  const buoni = sc.filter(e => e.pat !== 'SWITCH' && e.tg === e.ri && e.d != null && e.d <= 8).length, cattivi = sc.filter(e => e.pat === 'SWITCH' && e.tg !== e.ri && e.d != null && e.d > 12).length;
  const ok = rosso ? cattivi >= 1 : (sc.length >= 1 && buoni === sc.length);
  console.log(`${nome}: «Scarico a X libero» ${sc.length} · al nominato ${buoni} · cambio di gioco lontano dal nominato ${cattivi} → ${ok ? 'come atteso' : (sc.length ? (rosso ? 'il rosso non si vede' : 'pallone non al nominato') : 'NON GIUDICATO: nessuno scarico')}`);
  return ok; })(); }
let ok = true;
if (!process.env.CPM_SOLO_ROSSO) ok = (await braccio(false)) && ok;
if (!process.env.CPM_SOLO_VERDE) ok = (await braccio(true)) && ok;
await b.close(); srv.close();
console.log(ok ? '✅ scarico-1493 VERDE (verde col verde, rosso col rosso)' : '❌ scarico-1493 ROSSO');
process.exit(ok ? 0 : 1);
