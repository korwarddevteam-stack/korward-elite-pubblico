#!/usr/bin/env node
/* [giro 1942 · PO-2169] GUARDIANO: I RITOCCHI DEL CORPO CON LA MAGLIA NON STANNO IN UN COMPITO SOLO.
   Pagina pulita del banco, CPU x2, cache dei modelli vuota: si caricano i tre corpi kit-adapter (lod0/1/2) con loadGLB, come fa la
   scheda partita, e si misura il compito piu' lungo (longtask) fra la richiesta e l'arrivo dei tre modelli. Poi si prende l'impronta
   delle geometrie scheletrate (posizioni, normali, uv, pesi, indici) dei tre modelli.
   VERDE: compito piu' lungo <= RAPPORTO x quello del braccio rosso, sulla stessa macchina, E impronta identica (i ritocchi sono gli
   stessi, solo in compiti separati). ROSSO (__CPM_NO_G1942 = tutti i ritocchi nel compito del caricamento): compito piu' lungo > SOGLIA.
   Misurato (banco, CPU x2): rosso 925-1350 ms, verde 391-601 ms (rapporto 0,34-0,65). Quel che resta e' un ritocco solo (colletto o
   orlo del corpo lod0, ~430 ms): spezzarlo vorrebbe dire cambiare il ritocco, non l'ordine.
   [giro 3447 · PO-3674] anche i ritocchi lunghi (sotto-maglia, pesi del petto, colletto) cedono il passo a tratti di ~8 ms: il terzo braccio (__CPM_NO_G3447 = i nove
   compiti del 1942) deve avere la stessa impronta e un compito piu' lungo almeno 1,8 volte quello del verde. Misurato: verde 104, solo 1942 305, rosso 856 ms.
   «Non giudicato» (modelli non arrivati, impronta vuota) = rosso. CPM_ROSSO1942=1 giudica solo il rosso. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SOLO_ROSSO = process.env.CPM_ROSSO1942 === '1', SOGLIA = 600, RAPPORTO = 0.75, CPU = 2;
const URLS = [0, 1, 2].map(l => `assets/cgtrader-review-lod${l}-kit-adapter.glb`);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso, no3447 = false) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const errs = []; page.on('pageerror', e => errs.push(String(e.message || e)));
  await page.addInitScript(([r, n]) => { if (r) window.__CPM_NO_G1942 = 1; if (n) window.__CPM_NO_G3447 = 1; window.__LT1942 = []; try { new PerformanceObserver(l => { for (const e of l.getEntries()) window.__LT1942.push([e.startTime, e.duration]); }).observe({ type: 'longtask' }); } catch (e) {} }, [rosso, no3447]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root') && document.getElementById('root').children.length && typeof loadGLB === 'function', null, { timeout: 90000 });
  await sleep(3000);
  const giaInCache = await page.evaluate(U => U.filter(u => Object.keys(_glbCache).some(k => k.indexOf(u) >= 0)), URLS);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const r = await page.evaluate(async (U) => {
    const t0 = performance.now(); let gs;
    try { gs = await Promise.race([(async () => { const o = []; for (const u of U) o.push(await loadGLB(u)); return o; })(), new Promise((_, ko) => setTimeout(() => ko(new Error('tempo scaduto')), 120000))]); } catch (e) { return { err: String(e.message || e) }; }
    const t1 = performance.now(); await new Promise(ok => setTimeout(ok, 300));
    const lt = window.__LT1942.filter(x => x[0] >= t0 - 5 && x[0] <= t1 + 5).map(x => Math.round(x[1]));
    /* impronta per maglia, poi le maglie in ordine di impronta: l'ordine dei figli nella scena cambia fra due pagine (misurato), il contenuto no */
    let h = 0, n = 0; const mix = v => { h = Math.imul(h ^ (v | 0), 16777619) >>> 0; }; const P = [];
    for (const g of gs) g.scene.traverse(o => { if (!o.isSkinnedMesh || !o.geometry) return; n++; const G = o.geometry; h = 2166136261 >>> 0;
      for (const k of ['position', 'normal', 'uv', 'skinIndex', 'skinWeight']) { const a = G.attributes[k]; if (!a) { mix(-1); continue; } const A = a.isInterleavedBufferAttribute ? null : a.array; if (!A) { for (let i = 0; i < a.count; i++) mix(Math.round(a.getX(i) * 1e5)); continue; } for (let i = 0; i < A.length; i++) mix(Math.round(A[i] * 1e5)); }
      if (G.index) { const I = G.index.array; for (let i = 0; i < I.length; i++) mix(I[i]); } P.push(((o.material && o.material.name) || '') + ':' + h.toString(16)); });
    P.sort(); h = 2166136261 >>> 0; for (const q of P) for (let i = 0; i < q.length; i++) mix(q.charCodeAt(i));
    return { ms: Math.round(t1 - t0), lt, max: lt.length ? Math.max(...lt) : 0, impronta: h.toString(16), maglie: n, buchi: (window.__CPM_BUCHI1745 || []).length, buchiMs: (window.__CPM_BUCHI1745 || []).map(x => x.ms) };
  }, URLS);
  await ctx.close(); return { ...r, giaInCache, errs: errs.slice(0, 3) };
}
const rosso = await braccio(true); console.log('[rosso]', JSON.stringify(rosso));
const verde = SOLO_ROSSO ? null : await braccio(false); if (verde) console.log('[verde]', JSON.stringify(verde));
const a47 = SOLO_ROSSO ? null : await braccio(false, true); if (a47) console.log('[rosso 3447]', JSON.stringify(a47));
await b.close(); srv.close();
const nonG = x => x.err || !x.maglie || x.giaInCache.length || x.buchi < 3;
let ok = true;
if (nonG(rosso)) { console.log('❌ rosso non giudicato:', rosso.err || (rosso.giaInCache.length ? 'modelli gia\' in cache' : 'niente maglie/ritocchi')); ok = false; }
else if (rosso.max <= SOGLIA) { console.log(`❌ il rosso non separa: compito piu' lungo ${rosso.max} ms <= ${SOGLIA}`); ok = false; }
else console.log(`✅ rosso 1942: tutti i ritocchi nel caricamento, compito piu' lungo ${rosso.max} ms > ${SOGLIA}`);
if (verde) {
  if (nonG(verde)) { console.log('❌ verde non giudicato:', verde.err || 'modelli in cache o niente ritocchi'); ok = false; }
  else if (!nonG(rosso) && verde.max > RAPPORTO * rosso.max) { console.log(`❌ FAIL corpo-1942: compito piu' lungo ${verde.max} ms > ${RAPPORTO} x ${rosso.max} del rosso`); ok = false; }
  else if (!nonG(rosso) && verde.impronta !== rosso.impronta) { console.log(`❌ FAIL corpo-1942: geometrie diverse dal rosso (${verde.impronta} contro ${rosso.impronta})`); ok = false; }
  else console.log(`✅ PASS corpo-1942: compito piu' lungo ${verde.max} ms (rosso ${rosso.max}), geometrie identiche (${verde.impronta}, ${verde.maglie} maglie)`);
}
if (a47 && verde) {
  if (nonG(a47)) { console.log('❌ rosso 3447 non giudicato:', a47.err || 'modelli in cache o niente ritocchi'); ok = false; }
  else if (a47.impronta !== verde.impronta) { console.log(`❌ FAIL corpo-1942: a tratti le geometrie cambiano (${verde.impronta} contro ${a47.impronta})`); ok = false; }
  else if (!(a47.max >= 1.8 * verde.max)) { console.log(`❌ FAIL corpo-1942: a tratti ${verde.max} ms, a compiti interi ${a47.max} ms (atteso almeno 1,8 volte)`); ok = false; }
  else console.log(`✅ giro 3447: a tratti ${verde.max} ms contro ${a47.max} a compiti interi, stesse geometrie`);
}
process.exit(ok ? 0 : 1);
