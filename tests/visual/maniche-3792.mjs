#!/usr/bin/env node
/* [giro 3792 · PO-4019] GUARDIANO: le maniche lunghe si calcolano in poco e a pezzi, e sono le stesse di prima.
   Due aperture da zero della stessa scena (preparatore atletico), una col conto di prima (__CPM_NO_G3792) e una col nuovo:
     P · ogni manica nuova e' fatta in almeno 8 passi (prima uno solo);
     T · il passo piu' lungo costa al massimo un quarto del conto di prima (rapporto fra i due bracci sulla stessa macchina);
     I · le forme sono identiche numero per numero (punti, normali, disegno, pesi, triangoli, dati allegati).
   Uso: npm run maniche-3792 · CPM_ROSSO=1 (__CPM_NO_G3792 in tutti e due i bracci) deve far cadere P e T. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), testo = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const giro = async no => { const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const p = await ctx.newPage();
  await p.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'night', __CPM_G2794: 1, __CPM_DISCO3639: 1, __CPM_SCENE2569: 1, __CPM_SORTE3524: false, __CPM_M3792: [] }); if (r) window.__CPM_NO_G3792 = 1; try { localStorage.setItem('cpm-v3', s); } catch (e) {} const t = setInterval(() => { if (window.__CPM_W3639) { window.__CPM_W3639.imp = window.__CPM_W3639.imp || []; clearInterval(t); } }, 5); }, [testo, no]);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(3000);
  await p.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await p.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.apriScelta3437, null, { timeout: 60000 });
  await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.apriScelta3437('staff', 'trainer2', { tipo: 'trainer', liv: 2 }); });
  await p.waitForFunction(() => window.__CPM_M3792.some(x => x.ms > 20) && [...document.querySelectorAll('[data-cpm="scelta2569"]')].some(e => !e.closest('[data-pronta3441="attesa"]')), null, { timeout: 90000, polling: 200 }).catch(() => null);
  const r = await p.evaluate(() => ({ m: window.__CPM_M3792, imp: (window.__CPM_W3639.imp || []).filter(x => x[0] === 'd' && x[1].startsWith('maniche')) })); await ctx.close(); return r; };
const prima = await giro(true), ora = await giro(ROSSO); await b.close(); srv.close();
/* le voci sotto i 20 ms sono maniche gia' in memoria */
const v = x => x.m.filter(q => q.ms > 20), top = L => Math.round(Math.max(0, ...L)), A = v(prima), B = v(ora), k = x => x[1].split('|').slice(0, -1).join('|')/* l'ultimo campo sono gli interruttori accesi: cambia fra i bracci */, C = new Map(prima.imp.map(x => [k(x), x[2]])), com = ora.imp.filter(x => C.has(k(x))), div = com.filter(x => C.get(k(x)) !== x[2]).length, m0 = top(A.map(q => q.max)), m1 = top(B.map(q => q.max));
const E = [['P', B.length > 0 && B.every(q => q.passi >= 8), `passi per manica: ${B.map(q => q.passi).join(' ') || 'nessuna'} (prima ${A.map(q => q.passi).join(' ')})`], ['T', m0 > 0 && m1 > 0 && m1 * 4 <= m0, `passo piu' lungo ${m1} ms, prima ${m0} (conto intero ${top(B.map(q => q.ms))} contro ${top(A.map(q => q.ms))})`], ['I', com.length > 0 && !div, `forme confrontate ${com.length}, diverse ${div}`]];
for (const [n, ok, d] of E) console.log(`  ${ok ? '✓' : '✗'} ${n} · ${d}`); if (process.env.CPM_PASSI) console.log(JSON.stringify(B.map(q => q.P)));const V = E.every(e => e[1]); console.log(`${V ? '✅' : '❌'} maniche-3792 [${ROSSO ? 'rosso' : 'verde'}]`); process.exit(V ? 0 : 1);
