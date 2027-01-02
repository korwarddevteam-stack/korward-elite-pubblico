#!/usr/bin/env node
/* [giro 1561 PO-1788] GUARDIANO: nella premiazione la camera non va mai dietro il fondale. Finale di coppa nazionale vera (salvataggio
   S12, corpi accesi, di notte), pareggio forzato al 90' (__CPM_SO_FORCE): la serie e la premiazione «Titolo vinto!» partono come nel gioco.
   Testimone __CPM_G1561 {n, dietro, tdietro, dmin, stacco}: fotogrammi con la camera dietro il piano del fondale e la parete nel quadro;
   tdietro = fotogrammi col bersaglio della regia dietro il fondale (il lerp lento del banco puo' non arrivarci).
   Si guarda l'apertura (dal dischetto alla prima ripresa) e poi l'orbita (orologio della cerimonia portato a 10,2 · 12 · 14 · 16 · 18 s
   con __CPM_CERT_SET). Verde: stacco all'apertura e 0 fotogrammi dietro. CPM_ROSSO=1 arma __CPM_NO_G1561 e pretende fotogrammi dietro.
   Non giudicato (meno di 20 fotogrammi misurati) = rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = !!process.env.CPM_ROSSO;
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(); const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 } });
const page = await ctx.newPage(); await installCdnRoutes(page);
const errori = []; page.on('pageerror', e => errori.push(String(e).slice(0, 160)));
await page.addInitScript(([s, r]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REC = 1; window.__CPM_TOD = 'night';
  if (r) window.__CPM_NO_G1561 = 1; localStorage.setItem('cpm-match-speed', '1');
  if (!sessionStorage.getItem('__p1561')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__p1561', '1'); } }, [save, ROSSO]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
const r0 = await page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot(); const o = (p.calendar || []).find(m => !m.played && !m.type); if (!o) return 'nessuna giornata';
  const c = CLUBS.find(x => x.id === 'ars');
  const md = { ...o, matchday: 994, opponentId: c.id, opponentName: c.n, isHome: true, type: 'cup', competition: 'Coppa Nazionale', cupRound: 4, cupRoundName: 'Finale' };
  C.patch({ cup: { ...(p.cup || {}), active: true, eliminated: false, round: 4, currentRound: 4 }, calendar: [...(p.calendar || []).filter(m => m !== o && m.week !== o.week), md] }); return 'ok'; });
await sleep(1500); try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
await page.evaluate(() => window.__CPM_CAREER.playMatch());
/* [giro 4190] la vigilia della finale (giro 2513) riporta alla Home e la partita parte col secondo «Gioca», come per il giocatore */
await page.waitForFunction(() => !!document.querySelector('[data-cpm="convocazione848"]'), null, { timeout: 15000 }).catch(() => {});
await page.waitForFunction(() => !document.querySelector('[data-cpm="convocazione848"]'), null, { timeout: 120000 }).catch(() => {});
await sleep(1500); if (!(await page.evaluate(() => !!window.__CPM_PHASE))) { try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {} await page.evaluate(() => window.__CPM_CAREER.playMatch()); }
await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 120000 }).catch(() => {});
await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 712, policy: 'shot', tickMs: 150 }));
await sleep(6000);
await page.evaluate(() => window.__CPM_SO_FORCE(90));
await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'ceremony' && window.__CPM_G1561, null, { timeout: 300000 }).catch(() => {});
const apertura = await page.waitForFunction(() => { const W = window.__CPM_G1561; return W && W.t >= 2.4 ? JSON.parse(JSON.stringify(W)) : null; }, null, { timeout: 240000 }).then(h => h.jsonValue()).catch(() => page.evaluate(() => window.__CPM_G1561 && JSON.parse(JSON.stringify(window.__CPM_G1561))));
for (const t of [10.2, 12, 14, 16, 18]) {
  await page.evaluate((t) => { window.__CPM_CERT_SET = t; }, t);
  const n0 = await page.evaluate(() => (window.__CPM_G1561 || {}).n || 0);
  await page.waitForFunction((n0) => ((window.__CPM_G1561 || {}).n || 0) >= n0 + 12, n0, { timeout: 120000 }).catch(() => {});
  if (await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE() !== 'ceremony')) break;
}
const W = await page.evaluate(() => window.__CPM_G1561 && JSON.parse(JSON.stringify(window.__CPM_G1561)));
await b.close().catch(() => {}); srv.close();
const braccio = ROSSO ? 'rosso' : 'verde';
if (!W || !apertura || W.n < 20) { console.log(`premiazione-1561 [${braccio}] NON GIUDICATO: ${JSON.stringify(W)} ${errori.slice(0, 2).join(' | ')}`); process.exit(1); }
const ok = ROSSO ? (W.dietro + (W.tdietro || 0) > 0) : (apertura.stacco === 1 && W.dietro === 0 && !(W.tdietro > 0));
console.log(`premiazione-1561 [${braccio}] apertura: stacco ${apertura.stacco}, dietro ${apertura.dietro}/${apertura.n} · totale (con l'orbita): camera dietro ${W.dietro}/${W.n}, bersaglio dietro ${W.tdietro || 0}, minimo davanti ${W.dmin} u, segno ${W.cs} → ${ok ? 'OK' : 'ROSSO'}`);
process.exit(ok ? 0 : 1);
