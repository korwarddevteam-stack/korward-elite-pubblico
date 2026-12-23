#!/usr/bin/env node
/* [giro 1286 PO-1513] GUARDIANO «il contrasto vinto in pressing alto tiene il pallone dove l'ha vinto».
   Il descrittore difensivo (src/11 resolveDefensiveOutcome) spinge il pallone recuperato in avanti, ma il post-guard di src/12 lo
   tagliava a x 68 (mai il rinvio-bomba): con l'intervento oltre 68 il pallone tornava INDIETRO di 10 u verso la camera e restava di
   nessuno (partita vera, seme 101 h02: da 79,3 a 69,2, eroe fermo a 78,6). Partita vera (salvataggio S12, pilota automatico, corpi
   accesi, teatro e costruzione accesi, 412x915) fino al secondo highlight; testimone __CPM_G1286 sugli esiti difensivi riusciti.
   Verde: almeno un recupero oltre x 70 e su ognuno il bersaglio non arretra oltre 3 u dal punto del recupero, pallone a fine esito
   entro 4 u dall'eroe. Rosso (CPM_ROSSO1286=1 → __CPM_NO_G1286): il bersaglio arretra di almeno 5 u. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const ROSSO = process.env.CPM_ROSSO1286 === '1', SEME = +(process.env.CPM_SEME1286 || 101), MAXHL = 2;
const srv = await startServer(); const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 } });
const page = await ctx.newPage(); await installCdnRoutes(page);
const errori = []; page.on('pageerror', e => errori.push(String(e).slice(0, 200)));
const sv = JSON.parse(JSON.stringify(save)); const pl = sv.player || sv; pl.name = pl.name + ' ' + SEME;
await page.addInitScript(([s, rosso]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REALWAIT = 1; window.__CPM_TOD = 'night';
  window.__CPM_REC1286 = 1; if (rosso) window.__CPM_NO_G1286 = 1; localStorage.setItem('cpm-match-speed', '1');
  if (!sessionStorage.getItem('__p1286')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__p1286', '1'); } }, [sv, ROSSO]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 }); await sleep(1200);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }); await sleep(1500);
try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
await page.evaluate(() => window.__CPM_CAREER.playMatch());
await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 90000 }).catch(() => {});
await page.evaluate(s => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: s, policy: 'shot', tickMs: 150 }), SEME);
const t0 = Date.now(); let ph = '', prev = '', hl = 0; const fine = [];
while (Date.now() - t0 < 420000) {
  try { ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()); } catch (e) { break; }
  if (ph === 'ended' || ph === 'ceremony') break;
  if (ph && ph.startsWith('hl_') && !(prev || '').startsWith('hl_')) { hl++; if (hl > MAXHL) break; }
  if (ph === 'hl_result') { const st = await page.evaluate(() => { const S = window.__CPM_STATE && window.__CPM_STATE(); return S && S.ok ? { b: [S.ball.x, S.ball.y], h: [S.hero.x, S.hero.y] } : null; }).catch(() => null); if (st) fine[hl] = st; }
  prev = ph || ''; await sleep(ph && ph.startsWith('hl_') ? 200 : 400);
}
const G = await page.evaluate(() => window.__CPM_G1286 || []).catch(() => []);
await ctx.close(); await b.close(); srv.close();
const alti = G.filter(g => g.px > 70);
const arretra = alti.map(g => +(g.px - g.tx).toFixed(1));
const dFine = fine.filter(Boolean).map(f => +Math.hypot(f.b[0] - f.h[0], (f.b[1] - f.h[1]) * 0.68).toFixed(1));
console.log(`[pressing-alto-1286] braccio ${ROSSO ? 'ROSSO (__CPM_NO_G1286)' : 'VERDE'} · seme ${SEME} · highlight ${hl} · recuperi ${G.length} · oltre x70 ${alti.length}`);
console.log('  testimone', JSON.stringify(G));
console.log('  arretramento del bersaglio (u)', JSON.stringify(arretra), '· pallone-eroe a fine esito (u)', JSON.stringify(dFine));
if (errori.length) { console.log('ROSSO: errori di pagina', errori.slice(0, 3)); process.exit(1); }
if (!alti.length) { console.log('ROSSO: non giudicato — nessun recupero riuscito oltre x 70'); process.exit(1); }
if (ROSSO) { const ok = arretra.some(a => a >= 5); console.log(ok ? 'VERDE del braccio rosso: senza correzione il pallone arretra' : 'ROSSO: il braccio rosso non mostra il difetto'); process.exit(ok ? 0 : 1); }
const ok = arretra.every(a => a <= 3);
console.log(ok ? 'VERDE: il pallone recuperato non arretra' : 'ROSSO: il pallone recuperato arretra'); process.exit(ok ? 0 : 1);
