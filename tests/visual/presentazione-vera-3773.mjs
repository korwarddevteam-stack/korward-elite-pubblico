#!/usr/bin/env node
/* [giro 3773 · PO-4000] STRUMENTO (non guardiano): la serata di presentazione aperta dalla carriera, coi testi e i tasti veri.
   CPM_CASI="club:stagione:u18|pro[:tema],..." CPM_BEAT=0,1,2,5 (5 = ultima) CPM_W CPM_H CPM_DPR CPM_OUT=cartella CPM_ROSSO=1 (window.__CPM_NO_G3773) CPM_MISURA=1 fotogrammi al secondo, memoria e risorse per ripresa */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const E = process.env, OUT = E.CPM_OUT || 'out/g3773'; fs.mkdirSync(OUT, { recursive: true });
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(), b = await launchBrowser();
await Promise.all((E.CPM_CASI || 'sal:1:u18').split(',').map(async caso => {
  const [id, st, pro, tema] = caso.split(':'), ctx = await b.newContext({ viewport: { width: +(E.CPM_W || 412), height: +(E.CPM_H || 915) }, deviceScaleFactor: +(E.CPM_DPR || 1), serviceWorkers: 'block' }); await installCdnRoutes(ctx); const p = await ctx.newPage(), err = []; p.on('pageerror', e => err.push(String(e.message).slice(0, 200)));
  await p.addInitScript(([o, r, t]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; if (r) window.__CPM_NO_G3773 = 1; if (t) window.__CPM_TEMA2559 = t; if (!sessionStorage.x3773) localStorage.setItem('cpm-v3', JSON.stringify(o)); localStorage.setItem('cpm-intro-seen', '1'); }, [SAVE, !!E.CPM_ROSSO, tema || '']);
  const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; await p.goto(url, { waitUntil: 'load', timeout: 120000 });
  /* il club del salvataggio diventa quello chiesto, poi si riparte */
  await p.waitForFunction(() => { try { return (0, eval)('CLUBS.length') > 0; } catch (e) { return false; } }, null, { timeout: 60000 });
  const avv = () => p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await avv(); await sleep(400);
  await p.evaluate(([i, st, u]) => { const s = JSON.parse(localStorage.getItem('cpm-v3')), C = (0, eval)('CLUBS').find(c => c.id === i), P = s.player || s; P.club = { ...C, isU18: u }; P.season = st; P.proStatus = u ? 'u18' : 'pro'; P.standings = []; P.calendar = []; P.squad = undefined; localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.x3773 = 1; }, [id, +st, pro === 'u18']);
  await p.reload({ waitUntil: 'load' }); await avv(); await sleep(800);
  await p.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }).catch(() => {});
  await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(600); await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} });
  await sleep(500); const t0 = Date.now(); await p.evaluate(() => window.__CPM_CAREER.apriPresentazione(0));
  await p.waitForFunction(() => { const P = window.__CPM_PRES142, V = P && P.renderer && P.renderer.__velo1029; return P && P.el > 2 && (!V || V.fatto || !V.velato); }, null, { timeout: 90000, polling: 200 }).catch(() => err.push('velo')); const apre = Date.now() - t0; await sleep(3500);
  const mis = []; let k = 0; for (const q of (E.CPM_BEAT || '0,1,2,5').split(',').map(Number)) { const fin = () => p.getByRole('button', { name: /Si comincia/ }).count();
    while (q === 5 ? !(await fin()) : k < q) { await p.getByRole('button', { name: /Avanti/ }).last().click({ timeout: 8000 }).catch(() => {}); k++; await sleep(350); if (k > 12) break; }
    if (q < 2) await sleep(q ? 2600 : 500); else await p.waitForFunction(s => (window.__CPM_PRES142 || {}).t144 > s, q === 5 ? 8.5 : 2.2, { timeout: 45000 }).catch(() => {});
    if (E.CPM_MISURA) mis.push(await p.evaluate(async () => { const R = window.__CPM_PRES142.renderer, t0 = performance.now(); let n = 0; while (performance.now() - t0 < 3000) { await new Promise(r => requestAnimationFrame(r)); n++; } return { fps: +(n / (performance.now() - t0) * 1000).toFixed(1), heap: Math.round(performance.memory.usedJSHeapSize / 1e6), geo: R.info.memory.geometries, tex: R.info.memory.textures, prog: R.info.programs.length }; }));
    await p.screenshot({ path: `${OUT}/${caso.replace(/:/g, '-')}${E.CPM_ROSSO ? '-rosso' : ''}-b${q}.jpg`, type: 'jpeg', quality: 90 }); }
  console.log(caso, 'apre', apre, 'ms', mis.length ? JSON.stringify(mis) : '', err.length ? 'ERRORI ' + err.join(' | ') : ''); await ctx.close(); }));
await b.close(); srv.close();
