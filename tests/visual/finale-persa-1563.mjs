#!/usr/bin/env node
/* [giro 1563 PO-1790] GUARDIANO: una finale persa ai rigori non si racconta come un'eliminazione. Finale del Mondiale con la Nazionale
   (salvataggio S12, morale e valore abbassati: koShootoutWin perde con questa stagione), pareggio forzato al 90' (__CPM_SO_FORCE),
   serie vera. Si leggono il tabellone della serie a fine lotteria (DOM) e il titolo del giornale a fine partita (__CPM_G1563T).
   Verde: «FINALE PERSA AI RIGORI» sul tabellone e titolo «FINALE PERSA AI RIGORI: ... SECONDI», nessun «ELIMINATI».
   CPM_ROSSO=1 arma __CPM_NO_G1563 e pretende «ELIMINATI». Non giudicato (serie vinta o titolo non letto) = rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = !!process.env.CPM_ROSSO;
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(); const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 } });
const page = await ctx.newPage(); await installCdnRoutes(page);
const errori = []; page.on('pageerror', e => errori.push(String(e).slice(0, 160)));
await page.addInitScript(([s, r]) => { window.__CPM_TOD = 'night'; window.__CPM_REC = 1;
  if (r) window.__CPM_NO_G1563 = 1; localStorage.setItem('cpm-match-speed', '1');
  if (!sessionStorage.getItem('__p1563')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__p1563', '1'); } }, [save, ROSSO]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
await page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot();
  C.patch({ ovr: 40, morale: 0, euroMondiale: { ...(p.euroMondiale || {}), active: true, done: false, type: 'Mondiale', host: 'Brasile', phase: 'ko', koPhase: 'final', koOpponent: 'Germania', eliminated: false, champion: false } }); });
await sleep(1500);
await page.evaluate(() => window.__CPM_CAREER.apriNaz55());
for (let i = 0; i < 60; i++) { if (await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing')) break; try { await page.locator('[data-cpm="festa942"]').click({ timeout: 800 }); } catch (e) {} await sleep(500); }
await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 120000 }).catch(() => {});
await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 716, policy: 'shot', tickMs: 150 }));
await sleep(6000);
await page.evaluate(() => window.__CPM_SO_FORCE(90));
const banner = await page.waitForFunction(() => { const t = document.body.innerText || ''; const m = t.match(/(❌|🏆|✅)[^\n]*(RIGORI|GLORIA|TURNO)[^\n]*/); return m ? m[0] : null; }, null, { timeout: 420000 }).then(h => h.jsonValue()).catch(() => null);
if (process.env.CPM_FOTO) await page.screenshot({ path: process.env.CPM_FOTO + '-tabellone.jpg', type: 'jpeg', quality: 80 });
for (let i = 0; i < 40 && !(await page.evaluate(() => window.__CPM_G1563T || null)); i++) { try { await page.getByText(/Salta la serie|Continua/).first().click({ timeout: 800 }); } catch (e) {} await sleep(1500); }
const titolo = await page.evaluate(() => window.__CPM_G1563T || null);
if (process.env.CPM_FOTO) { await sleep(2500); await page.screenshot({ path: process.env.CPM_FOTO + '-giornale.jpg', type: 'jpeg', quality: 80 }); }
await b.close().catch(() => {}); srv.close();
const braccio = ROSSO ? 'rosso' : 'verde';
if (!banner || !titolo || /GLORIA|TURNO/.test(banner)) { console.log(`finale-persa-1563 [${braccio}] NON GIUDICATO: tabellone ${banner} · titolo ${titolo} ${errori.slice(0, 2).join(' | ')}`); process.exit(1); }
const giusto = /FINALE PERSA AI RIGORI/.test(banner) && /FINALE PERSA AI RIGORI/.test(titolo) && !/ELIMINAT/.test(banner + titolo);
const ok = ROSSO ? /ELIMINAT/.test(banner + titolo) : giusto;
console.log(`finale-persa-1563 [${braccio}] tabellone «${banner}» · titolo «${titolo}» → ${ok ? 'OK' : 'ROSSO'}`);
process.exit(ok ? 0 : 1);
