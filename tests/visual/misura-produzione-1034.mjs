#!/usr/bin/env node
/* [giro 1034 · PO-1225 «misura di produzione»] SONDA (non guardiano, non tocca il gioco): telefono simulato 412x915 (DPR 2),
   CPU rallentata (CPM_THROTTLE, default 4x), GLB acceso. Gioca CPM_PARTITE partite di fila (default 3) nella STESSA pagina con
   l'autoplay e per ogni partita misura:
   - fotogrammi (rAF) SEPARATI PER FASE (playing / hl_* / altre): p50, p90, p99 e quota sopra 33 ms, 50 ms, 100 ms;
   - long task (PerformanceObserver) per fase;
   - dopo GC forzato: heap JS, conteggio oggetti vivi (Scene, Mesh, SkinnedMesh, Texture, BufferGeometry, Material, Mixer, Renderer),
     tele (megapixel), RSS dei processi del browser;
   - i 5 secondi piu' lenti della partita (finestra di 1 s con piu' fotogrammi sopra 50 ms) e la fase in cui cadono.
   RIPRESA DAL BACKGROUND: a partita in corso la pagina viene congelata (Page.setWebLifecycleState frozen) per 5 s e riattivata:
   tempo al primo fotogramma, fotogrammi sopra 100 ms e long task nei 3 s dopo.
   ⚠️ Sul banco la grafica e' software (swiftshader): i numeri ASSOLUTI non sono quelli del telefono, contano le PROPORZIONI fra fasi
   e fra partite (lezioni 7.360/7.483: una pagina stanca va confrontata con se stessa). Gli agganci __CPM* (che tengono viva la partita
   vecchia) NON vengono tolti qui: la memoria «di produzione» a 3 partite la giudica `npm run memoria-938`, da lanciare nello stesso giro.
   Uso: node misura-produzione-1034.mjs · CPM_PARTITE=3 CPM_THROTTLE=4 CPM_OUT=out/produzione-1034/misura.json */
import fs from 'node:fs';
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
import { conPrivacy542 } from './lib/privacy-542.mjs';
const PARTITE = +(process.env.CPM_PARTITE || 3), RATE = +(process.env.CPM_THROTTLE || 4), GLB = process.env.CPM_GLB !== '0';
const OUT = new URL(process.env.CPM_OUT || './out/produzione-1034/misura.json', import.meta.url); fs.mkdirSync(new URL('./', OUT), { recursive: true });
const srv = await startServer(); const port = srv.address().port;
const opts = { headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--ignore-gpu-blocklist', '--no-sandbox', '--js-flags=--expose-gc'] };
if (process.env.CPM_CHROME) opts.executablePath = process.env.CPM_CHROME;
const b = await chromium.launch(conPrivacy542(opts));
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2 }); await installCdnRoutes(ctx);
const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
await page.addInitScript(() => {
  window.__CPM_GLB = true; window.__CPM_PRESENT = 1;
  /* campionatore: ogni fotogramma porta fase e tempo; i long task portano la fase del momento */
  window.__M = { fr: [], lt: [], on: false };
  let t = performance.now();
  const f = n => { const d = n - t; t = n; if (window.__M.on) { let ph = null; try { ph = window.__CPM_PHASE && window.__CPM_PHASE(); } catch (e) {} window.__M.fr.push([Math.round(n), +d.toFixed(1), ph]); } requestAnimationFrame(f); };
  requestAnimationFrame(f);
  try { new PerformanceObserver(l => { for (const e of l.getEntries()) if (window.__M.on) { let ph = null; try { ph = window.__CPM_PHASE && window.__CPM_PHASE(); } catch (x) {} window.__M.lt.push([Math.round(e.startTime), Math.round(e.duration), ph]); } }).observe({ entryTypes: ['longtask'] }); } catch (e) {}
});
await page.addInitScript(g => { window.__CPM_GLB = g; }, GLB);
const cdp = await ctx.newCDPSession(page);
await cdp.send('Emulation.setCPUThrottlingRate', { rate: RATE });
const PROTO = { Scene: 'THREE.Scene.prototype', Mesh: 'THREE.Mesh.prototype', Skin: 'THREE.SkinnedMesh.prototype', Tex: 'THREE.Texture.prototype', Geo: 'THREE.BufferGeometry.prototype', Mat: 'THREE.Material.prototype', Mix: 'THREE.AnimationMixer.prototype', Rend: 'THREE.WebGLRenderer.prototype' };
async function conta() {
  const o = {};
  for (const [k, expr] of Object.entries(PROTO)) {
    try { const p = await cdp.send('Runtime.evaluate', { expression: expr }); if (!p.result.objectId) { o[k] = null; continue; }
      const q = await cdp.send('Runtime.queryObjects', { prototypeObjectId: p.result.objectId });
      const n = await cdp.send('Runtime.callFunctionOn', { objectId: q.objects.objectId, functionDeclaration: 'function(){return this.length;}', returnByValue: true });
      o[k] = n.result.value; await cdp.send('Runtime.releaseObject', { objectId: q.objects.objectId }); await cdp.send('Runtime.releaseObject', { objectId: p.result.objectId });
    } catch (e) { o[k] = 'err'; }
  }
  return o;
}
async function memoria(nome) {
  await page.evaluate(async () => { for (let i = 0; i < 3; i++) { window.gc(); await new Promise(r => setTimeout(r, 200)); } });
  await sleep(400); await page.evaluate(() => window.gc());
  const heap = await page.evaluate(() => Math.round(performance.memory.usedJSHeapSize / 1e6));
  const c = await conta(); let mpx = null;
  try { const p = await cdp.send('Runtime.evaluate', { expression: 'HTMLCanvasElement.prototype' }); const q = await cdp.send('Runtime.queryObjects', { prototypeObjectId: p.result.objectId });
    const n = await cdp.send('Runtime.callFunctionOn', { objectId: q.objects.objectId, returnByValue: true, functionDeclaration: 'function(){let px=0;for(const c of this)px+=c.width*c.height;return Math.round(px/1e5)/10;}' });
    mpx = n.result.value; await cdp.send('Runtime.releaseObject', { objectId: q.objects.objectId }); } catch (e) {}
  let rss = null;
  try { const { execSync } = await import('child_process'); const ps = execSync('ps -eo pid=,ppid=,rss=').toString().trim().split('\n').map(l => l.trim().split(/\s+/).map(Number));
    const fig = new Set([process.pid]); let cresce = true; while (cresce) { cresce = false; for (const [pid, pp] of ps) if (fig.has(pp) && !fig.has(pid)) { fig.add(pid); cresce = true; } }
    rss = Math.round(ps.filter(([pid]) => fig.has(pid) && pid !== process.pid).reduce((a, [, , r]) => a + r, 0) / 1024); } catch (e) {}
  return { nome, heapMB: heap, teleMpx: mpx, rssMB: rss, ...c };
}
const q = (a, p) => a.length ? +a[Math.min(a.length - 1, Math.floor(p * (a.length - 1)))].toFixed(1) : null;
function statFasi(fr, lt) {
  const per = {}; for (const [, d, ph] of fr) { const k = !ph ? 'altro' : ph === 'playing' ? 'playing' : /^hl_/.test(ph) ? ph : 'altro'; (per[k] = per[k] || []).push(d); }
  const out = {}; for (const [k, a0] of Object.entries(per)) { const a = a0.slice().sort((x, y) => x - y), n = a.length, qs = s => +(100 * a.filter(x => x > s).length / n).toFixed(1);
    const ltk = lt.filter(([, , ph]) => (!ph ? 'altro' : ph === 'playing' ? 'playing' : /^hl_/.test(ph) ? ph : 'altro') === k);
    out[k] = { n, tempoS: +(a0.reduce((s, x) => s + x, 0) / 1000).toFixed(1), p50: q(a, 0.5), p90: q(a, 0.9), p99: q(a, 0.99), oltre33: qs(33), oltre50: qs(50), oltre100: qs(100), longtask: ltk.length, longtaskMs: ltk.reduce((s, x) => s + x[1], 0) }; }
  return out;
}
function peggiori(fr) { /* 5 finestre da 1 s col maggior numero di fotogrammi sopra 50 ms (non sovrapposte) */
  const w = new Map(); for (const [t, d, ph] of fr) { const k = Math.floor(t / 1000); const e = w.get(k) || { n: 0, lenti: 0, ph: {} }; e.n++; if (d > 50) e.lenti++; e.ph[ph] = (e.ph[ph] || 0) + 1; w.set(k, e); }
  return [...w].filter(([, e]) => e.n >= 2).sort((a, b) => b[1].lenti - a[1].lenti).slice(0, 5).map(([k, e]) => ({ s: k, fotogrammi: e.n, sopra50: e.lenti, fase: Object.entries(e.ph).sort((x, y) => y[1] - x[1])[0][0] }));
}
const fase = () => page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null);
const R = { meta: { partite: PARTITE, throttle: RATE, glb: GLB, viewport: '412x915@2', chrome: b.version(), data: new Date().toISOString() }, partite: [], ripresa: null, memoria: [] };
await openMatch(page, port, { skipLoadAll: true, name: 'Produzione' });
R.memoria.push(await memoria('avvio-1'));
for (let g = 0; g < PARTITE; g++) {
  await page.evaluate(s => { window.__M.fr = []; window.__M.lt = []; window.__M.on = true; window.__CPM_AUTOPLAY(true, { seed: s, policy: 'seeded', tickMs: 300 }); }, 555 + g * 99);
  const t0 = Date.now(); let p = null, fatta = g !== 0;
  while (Date.now() - t0 < 900000) {
    await sleep(700); p = await fase();
    if (!fatta && p === 'playing' && Date.now() - t0 > 12000) { fatta = true; /* ripresa dal background a meta' della prima partita */
      await page.evaluate(() => { window.__M.fr.length = 0; window.__M.lt.length = 0; window.__R = { visti: [] }; });
      const tFr = Date.now(); await cdp.send('Page.setWebLifecycleState', { state: 'frozen' }); await sleep(5000);
      await cdp.send('Page.setWebLifecycleState', { state: 'active' }); await page.evaluate(() => { window.__M.fr.length = 0; window.__M.lt.length = 0; });
      const tA = Date.now(); const primo = await page.evaluate(() => new Promise(r => { const a = performance.now(); requestAnimationFrame(() => r(Math.round(performance.now() - a))); }));
      await sleep(3000);
      const rr = await page.evaluate(() => ({ fr: window.__M.fr.map(x => x[1]), lt: window.__M.lt.map(x => x[1]) }));
      R.ripresa = { primoFotogrammoMs: primo, fotogrammi3s: rr.fr.length, sopra100: rr.fr.filter(d => d > 100).length, maxFotogrammoMs: Math.max(0, ...rr.fr), longtask: rr.lt.length, longtaskMaxMs: Math.max(0, ...rr.lt), nota: 'banco software, throttle ' + RATE + 'x; il rientro vero (schede/ricarica) lo giudica ripresa-background' };
      console.log('RIPRESA', JSON.stringify(R.ripresa)); await page.evaluate(() => { window.__M.fr = []; window.__M.lt = []; }); }
    if (p === 'ended' || p === 'ceremony') break;
  }
  const dati = await page.evaluate(() => { window.__M.on = false; return { fr: window.__M.fr, lt: window.__M.lt }; });
  const m = await memoria(`fine-${g + 1} (${p})`); R.memoria.push(m);
  const r = { n: g + 1, fineFase: p, durataS: Math.round((Date.now() - t0) / 1000), fotogrammi: dati.fr.length, fasi: statFasi(dati.fr, dati.lt), peggiori: peggiori(dati.fr), memoria: m };
  R.partite.push(r); console.log('PARTITA', JSON.stringify(r));
  if (g === PARTITE - 1) break;
  let ok = false;
  for (let k = 0; k < 14 && !ok; k++) {
    await page.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null); const x = bs.find(b => /Risultati provino|Vai al Provino|Prossimo|Continua|Inizia il provino|Gioca/i.test(b.textContent || '')); if (x) x.click(); });
    await sleep(2500); const f = await fase(); if (f === 'playing' || f === 'walkout' || f === 'matchday') ok = true;
  }
  await page.waitForFunction(() => typeof window.__CPM_AUTOPLAY === 'function' && window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 120000 }).catch(() => {});
  R.memoria.push(await memoria(`avvio-${g + 2}`));
}
R.pageerror = errs.slice(0, 5);
fs.writeFileSync(OUT, JSON.stringify(R, null, 1));
console.log('\nRIEPILOGO (fase: p50/p99 ms · >50ms%)');
for (const r of R.partite) console.log(`partita ${r.n} (${r.fineFase}, ${r.durataS}s) heap ${r.memoria.heapMB} MB · Scene ${r.memoria.Scene} · Skin ${r.memoria.Skin} · Tex ${r.memoria.Tex} · Geo ${r.memoria.Geo} · tele ${r.memoria.teleMpx} Mpx · RSS ${r.memoria.rssMB} MB\n  ` + Object.entries(r.fasi).map(([k, s]) => `${k}: n${s.n} ${s.p50}/${s.p99} · ${s.oltre50}%`).join(' | '));
console.log('scritto', OUT.pathname, 'pageerror', errs.length);
await b.close(); srv.close();
