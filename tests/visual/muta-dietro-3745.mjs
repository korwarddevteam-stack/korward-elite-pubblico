#!/usr/bin/env node
/* [giro 3745 · PO-3972] GUARDIANO — UNA SCENA PREPARATA DIETRO LA HOME E' MUTA.
   Trovato leggendo il codice del giro 3744: ogni scena accende ambiente e tema quando si monta, quindi le scene montate in anticipo si sentivano mentre eri ancora sulla Home (e il sottofondo della carriera si spegneva).
   Carriera vera (fixtures/carriera-2483.json), si contano le accensioni vere di AudioMgr.ambiente e AudioMgr.tema, con lo studio del sorteggio e la scena di una scelta (il preparatore):
     Q · dietro la Home nessuno dei loro suoni e' acceso   S · aperta la scena della scelta, ambiente e tema sono accesi   Z · chiusa, tacciono   E · nessun errore di pagina
   Uso: npm run muta-dietro-3745 · CPM_ROSSO=1 (__CPM_NO_G3745) deve bocciare Q. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), ko = [], testo = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
async function caso() {
  const S = JSON.parse(testo), p = S.player; p.injury = null; p.injured = false;
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_SCENE2569: 1, __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_SORTE3524: false }, r ? { __CPM_NO_G3745: 1 } : {}); if (!localStorage.getItem('cpm-v3')) { localStorage.setItem('cpm-v3', s); localStorage.setItem('cpm-intro-seen', '1'); }
    window.__VISTA = () => [...document.querySelectorAll('canvas')].some(c => { const q = c.getBoundingClientRect(); return !c.closest('[data-pronta3441="attesa"]') && q.height > 150 && q.width > 200 && !/brightness\(0\)/.test(c.style.filter || ''); }) && ![...document.querySelectorAll('[data-att2756],[data-att1175a],.a1029v')].some(e => { const z = getComputedStyle(e); return z.visibility !== 'hidden' && z.display !== 'none' && +z.opacity > .5 && !e.closest('[data-pronta3441="attesa"]'); }); }, [JSON.stringify(S), ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 });
  await (await ctx.newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: 2 }); await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); });
  await page.evaluate(() => { const L = window.__L45 = { acc: {}, tutti: [] }; for (const f of ['ambiente', 'tema']) { const o = AudioMgr[f]; AudioMgr[f] = (k, su) => { const q = f + ':' + k; L.acc[q] = (L.acc[q] || 0) + (su ? 1 : -1); if (!L.acc[q]) delete L.acc[q]; if (su) L.tutti.push(q); return o(k, su); }; } });
  const pronta = k => page.waitForFunction(q => ((window.__CPM_W3441 || {})[q] || {}).pronta, k, { timeout: 60000, polling: 100 });
  await page.evaluate(() => { const C = CLUBS.filter(c => !c.isU18); preparaScena3441('sorteggio', React.createElement(Sorteggio1021, { forma: 'girone', club: C[0], avv: C.slice(1, 4), comp: 'UCL' }), 'prova3745'); }); await pronta('sorteggio');
  const q1 = await page.evaluate(() => [...window.__L45.tutti]); await page.evaluate(() => { buttaScena3441('sorteggio'); window.__CPM_CAREER.apriScelta3437('staff', 'trainer2', { tipo: 'trainer', liv: 2 });
    window.__Q45 = []; const g = () => { const P = _PR3441.get('scelta'); if (P && P.preso) return; for (const k in window.__L45.acc) if (!window.__Q45.includes(k)) window.__Q45.push(k); requestAnimationFrame(g); }; setTimeout(g, 600); });
  await page.waitForFunction(() => { const P = _PR3441.get('scelta'); return P && P.preso; }, null, { timeout: 90000, polling: 50 }); const q2 = await page.evaluate(() => window.__Q45); ok('Q', !q1.length && !q2.length, `accesi dietro la Home: sorteggio [${q1}], scelta [${q2}]`);
  await sleep(600); const ac = await page.evaluate(() => Object.keys(window.__L45.acc)); ok('S', ac.some(k => /^ambiente/.test(k)) && ac.some(k => /^tema/.test(k)), `scena aperta: [${ac}]`);
  await page.locator('[data-cpm="salta2569"]').first().click({ timeout: 20000 }); await sleep(1500); const z = await page.evaluate(() => Object.keys(window.__L45.acc)); ok('Z', !z.length, `scena chiusa: [${z}]`); if (err.length) ok('E', false, err.slice(0, 2).join(' | ')); await ctx.close();
}
for (const r of await Promise.allSettled([caso()])) if (r.status === 'rejected') ok('sonda', false, String(r.reason).slice(0, 260));
await b.close(); srv.close(); const K = [...new Set(ko)].sort().join(), buono = ROSSO ? K === 'Q' : !K; console.log(`${buono ? 'PASS' : 'FAIL'} [${ROSSO ? 'rosso' : 'verde'}] ${ROSSO ? 'atteso Q, ' : ''}falliti: ${K || 'nessuno'}`); process.exit(buono ? 0 : 1);
