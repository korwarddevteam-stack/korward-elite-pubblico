#!/usr/bin/env node
/* [giro 3826 · PO-4053] GUARDIANO: mettere a sedere un corpo costa poco, si fa a pezzi e il corpo siede come prima.
   Lo studio del mental coach (due corpi seduti) aperto da zero due volte, col conto di prima (__CPM_NO_G3826) e col nuovo:
     P · ogni corpo si siede in almeno 8 passi (prima uno solo);
     T · il passo piu' lungo costa al massimo meta' di quello di prima (stessa macchina, due bracci);
     I · pantaloncini, ossa e mani identici numero per numero.
   Uso: npm run siedi-3826 · CPM_ROSSO=1 deve far cadere P e T. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), testo = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const giro = async no => { const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const p = await ctx.newPage();
  await p.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'night', __CPM_G2794: 1, __CPM_SCENE2569: 1, __CPM_SORTE3524: false, __CPM_SIEDI3826: [] }); if (r) window.__CPM_NO_G3826 = 1; try { localStorage.setItem('cpm-v3', s); } catch (e) {} }, [testo, no]);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(2000);
  await p.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await p.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.apriScelta3437, null, { timeout: 60000 });
  await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_SIEDI3826.length = 0; window.__CPM_CAREER.apriScelta3437('staff', 'mental2', { tipo: 'mental', liv: 2 }); });
  await p.waitForFunction(() => window.__CPM_SIEDI3826.length >= 2, null, { timeout: 90000, polling: 200 }).catch(() => null);
  const r = await p.evaluate(() => [...window.__CPM_SIEDI3826]); await ctx.close(); return r; };
const prima = await giro(true), ora = await giro(ROSSO); await b.close(); srv.close();
const top = L => Math.round(Math.max(0, ...L.flatMap(q => q.P))), som = q => Math.round(q.P.reduce((a, c) => a + c, 0)), F = new Set(prima.map(q => q.f + '/' + q.n)), div = ora.filter(q => !F.has(q.f + '/' + q.n)).length, m0 = top(prima), m1 = top(ora);
if (process.env.CPM_PASSI) console.log(JSON.stringify(ora.map(q => q.P.map(Math.round))), JSON.stringify([...prima, ...ora].map(q => [q.f, q.n])));
const E = [['P', ora.length >= 2 && ora.every(q => q.P.length >= 8), `passi per corpo: ${ora.map(q => q.P.length).join(' ') || 'nessuno'} (prima ${prima.map(q => q.P.length).join(' ')})`], ['T', m0 > 0 && m1 > 0 && m1 * 2 <= m0, `passo piu' lungo ${m1} ms, prima ${m0} (conto intero ${ora.map(som).join(' ')} contro ${prima.map(som).join(' ')})`], ['I', ora.length >= 2 && !div, `corpi confrontati ${ora.length}, diversi ${div}`]];
for (const [n, ok, d] of E) console.log(`  ${ok ? '✓' : '✗'} ${n} · ${d}`); const V = E.every(e => e[1]); console.log(`${V ? '✅' : '❌'} siedi-3826 [${ROSSO ? 'rosso' : 'verde'}]`); process.exit(V ? 0 : 1);
