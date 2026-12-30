#!/usr/bin/env node
/* [giro 3828 · PO-4055] GUARDIANO: la maschera di mani e scarpe dei vestiti si fa a pezzi, e i vestiti sono gli stessi.
   Due aperture da zero della stessa scena (matrimonio), una col conto di prima (__CPM_NO_G3828) e una col nuovo:
     P · ogni maschera calcolata per la prima volta e' fatta in almeno 4 passi (prima uno solo);
     T · il passo piu' lungo dura al massimo la meta' di prima (rapporto fra i due bracci sulla stessa macchina);
     I · trame e maschere dei vestiti identiche punto per punto (impronte del testimone __CPM_W3478), almeno 5 confrontate.
   Uso: npm run stoffa-3828 · CPM_ROSSO=1 (__CPM_NO_G3828 in tutti e due i bracci) deve far cadere P e T. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), testo = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const giro = async no => { const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const p = await ctx.newPage();
  await p.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'night', __CPM_SCENE2569: 1, __CPM_IMPEGNI863: 1, __CPM_NO_G3437: 1, __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_S3828: [] }); if (r) window.__CPM_NO_G3828 = 1; try { localStorage.setItem('cpm-v3', s); } catch (e) {} const t = setInterval(() => { if (window.__CPM_W3478) { window.__CPM_W3478.imp = window.__CPM_W3478.imp || []; clearInterval(t); } }, 5); }, [testo, no]);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  await p.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await p.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.apriScelta3437, null, { timeout: 60000 }); await sleep(800);
  await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.apriScelta3437('vita', 'matrimonio'); });
  let ult = -1, da = Date.now(); const T0 = Date.now(); while (Date.now() - T0 < 40000) { const n = await p.evaluate(() => window.__CPM_W3478.dipinte); if (n !== ult) { ult = n; da = Date.now(); } if (n > 4 && Date.now() - da > 4000) break; await sleep(200); }
  const r = await p.evaluate(() => ({ s: window.__CPM_S3828, imp: window.__CPM_W3478.imp.filter(x => x[0] === 'd').map(x => [x[1].replace(/__CPM_NO_G3828(=\w+)?,?/g, ''), x[2]]) })); await ctx.close(); return r; };
const prima = await giro(true), ora = await giro(ROSSO); await b.close(); srv.close();
/* una maschera calcolata per la prima volta: capo la cui somma dei passi supera i 40 ms (le altre la trovano pronta) */
const capi = x => { const M = new Map(); for (const [k, ms] of x.s) { const q = M.get(k) || { n: 0, max: 0, ms: 0 }; q.n++; q.ms += ms; q.max = Math.max(q.max, ms); M.set(k, q); } return [...M.values()].filter(q => q.ms > 40); };
const A = capi(prima), B = capi(ora), top = L => Math.round(Math.max(0, ...L)), m0 = top(A.map(q => q.max)), m1 = top(B.map(q => q.max)), C = new Map(prima.imp), com = ora.imp.filter(x => C.has(x[0])), div = com.filter(x => C.get(x[0]) !== x[1]).length;
const E = [['P', B.length > 0 && B.every(q => q.n >= 4), `passi per maschera: ${B.map(q => q.n).join(' ') || 'nessuna'} (prima ${A.map(q => q.n).join(' ')})`], ['T', m0 > 0 && m1 > 0 && m1 * 2 <= m0, `passo piu' lungo ${m1} ms, prima ${m0} (conto intero ${top(B.map(q => q.ms))} contro ${top(A.map(q => q.ms))})`], ['I', com.length >= 5 && !div, `vestiti confrontati ${com.length}, diversi ${div}`]];
for (const [n, ok, d] of E) console.log(`  ${ok ? '✓' : '✗'} ${n} · ${d}`); const V = E.every(e => e[1]); console.log(`${V ? '✅' : '❌'} stoffa-3828 [${ROSSO ? 'rosso' : 'verde'}]`); process.exit(V ? 0 : 1);
