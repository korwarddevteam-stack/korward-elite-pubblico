#!/usr/bin/env node
/* [giro 1564 PO-1791] GUARDIANO: l'ingresso dalla panchina non entra nell'highlight. Partita di carriera vera (salvataggio S12),
   eroe in panchina per scelta del mister (fiducia bassa, stessa calcCoachDecision del gioco), ingresso anticipato al 12'
   (__CPM_BENCH_MIN, solo collaudo), pilota automatico, telefono 412x915 con CPU rallentata x3, corpi accesi. Si giudica il
   PRIMO highlight dopo l'ingresso: in campo 2D la scena 3D non corre, e la cerimonia d'ingresso (attesa alla linea laterale
   accanto alla panchina) partiva li'. Si conta per campione la posizione logica dell'eroe nelle fasi hl_*: fuori dal campo
   (y < 2 o > 98) = la cerimonia ha preso la scena.
   VERDE: 0 campioni fuori, cerimonia chiusa dall'highlight (__CPM_G1564.chiuse >= 1).
   ROSSO (__CPM_NO_G1564): campioni con l'eroe sulla linea laterale (> 0).
   Uso: node ingresso-1564.mjs · CPM_ROSSO=1 solo il rosso. ~4 min a braccio. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.CPM_CPU_LENTO) process.env.CPM_CPU_LENTO = '3';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(); const b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e).slice(0, 160)));
  const sv = JSON.parse(JSON.stringify(save)); const pl = sv.player || sv; pl.name = pl.name + ' 721';
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REC = 1; window.__CPM_TOD = 'night'; window.__CPM_BENCH_MIN = 12;
    if (r) window.__CPM_NO_G1564 = 1; localStorage.setItem('cpm-match-speed', '1');
    if (!sessionStorage.getItem('__p1564')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('__p1564', '1'); } }, [sv, rosso]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  const prep = await page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot();
    for (let tr = 0; tr <= 100; tr += 5) for (const fo of [30, 50, 70]) { const x = { coachTrust: tr, form: fo, fatigue: 20, squadRole: 'riserva' }; if (calcCoachDecision({ ...p, ...x }, 1).status === 'bench') { C.patch(x); return 'panchina con fiducia ' + tr + ' forma ' + fo; } }
    return null; });
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 120000 }).catch(() => {});
  const inPanca = await page.evaluate(() => { try { return window.__CPM_LM215().benchStart; } catch (e) { return null; } });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 721, policy: 'shot', tickMs: 150 }));
  const t0 = Date.now(); let entrato = false, hl = 0, prev = '', fuori = 0, campioni = 0, min = 0, esempio = null;
  while (Date.now() - t0 < 300000) {
    let st = null; try { st = await page.evaluate(() => { const ph = window.__CPM_PHASE && window.__CPM_PHASE(); const lm = window.__CPM_LM215 ? window.__CPM_LM215() : {}; const s = window.__CPM_STATE && window.__CPM_STATE();
      return { ph, onBench: lm.onBench, clock: s && s.clock, hero: s && s.ok ? { x: +s.hero.x.toFixed(1), y: +s.hero.y.toFixed(1) } : null }; }); } catch (e) { break; }
    if (!st || st.ph === 'ended') break;
    if (!entrato && st.onBench === false && (st.clock | 0) >= 12) entrato = true;
    if (entrato && st.ph && st.ph.startsWith('hl_')) { if (!prev.startsWith('hl_')) hl++; if (hl > 1) break;
      if (st.hero && campioni === 12 && process.env.CPM_FOTO) { try { await page.screenshot({ path: process.env.CPM_FOTO + (rosso ? '-rosso' : '-verde') + '.jpg', type: 'jpeg', quality: 80 }); } catch (e) {} }
      if (st.hero) { campioni++; min = st.clock; if (st.hero.y < 2 || st.hero.y > 98) { fuori++; esempio = esempio || st.hero; } } }
    else if (entrato && hl >= 1) break;
    prev = st.ph || ''; await sleep(150);
  }
  const w = await page.evaluate(() => window.__CPM_G1564 || null);
  await ctx.close(); return { prep, inPanca, entrato, campioni, fuori, esempio, min, w, errori };
}
let ok = true;
const dice = (n, r) => `${n}: ${r.prep} · in panchina ${r.inPanca} · entrato ${r.entrato} · primo highlight dopo l'ingresso al ${r.min}' · campioni ${r.campioni} · eroe fuori dal campo ${r.fuori}${r.esempio ? ' (es. x ' + r.esempio.x + ' y ' + r.esempio.y + ')' : ''} · testimone ${JSON.stringify(r.w)} · errori ${r.errori.length}`;
if (!process.env.CPM_ROSSO) { const v = await braccio(false); console.log(dice('VERDE', v));
  if (!v.inPanca || !v.entrato || v.campioni < 3 || v.fuori !== 0 || !(v.w && v.w.chiuse >= 1) || v.errori.length) { ok = false; console.log('✗ verde fallito (o non giudicato)'); } }
if (process.env.CPM_VERDE) { await b.close(); srv.close(); console.log(ok ? '✅ verde' : '❌ verde'); process.exit(ok ? 0 : 1); }
const r = await braccio(true); console.log(dice('ROSSO (__CPM_NO_G1564)', r));
if (!r.inPanca || !r.entrato || r.campioni < 3 || !(r.fuori > 0)) { ok = false; console.log('✗ il rosso non mostra il difetto: guardiano cieco'); }
await b.close(); srv.close();
console.log(ok ? '✅ ingresso-1564 verde (e il rosso si vede)' : '❌ ingresso-1564 ROSSO'); process.exit(ok ? 0 : 1);
