#!/usr/bin/env node
/* [giro 1330 · PO-1557 «apertura dell'app dal tocco sull'icona alla Home utilizzabile»] GUARDIANO: LE TESTE SI RIDUCONO FUORI DAL FILO
   PRINCIPALE. Entrando in carriera prepara233('partita') scarica le quattro mappe dei capelli (2048) e rid1035 le riduce a 1024: dall'<img>
   createImageBitmap lavora sul filo principale (a processore x4 quattro compiti da ~450 ms appena compare la Home), dal file (Blob) in un
   filo a parte. Banco (?cpmtest=1), processore x4, pagina nuova per braccio: si decodificano le quattro immagini come fa prepara233, poi
   rid1035 su tutte e si misurano i compiti lunghi fino all'ultima bitmap pronta.
   VERDE: 4 bitmap 1024 pronte, 4 dal file (C.blob1330), compito lungo piu' lungo < 200 ms, PIXEL IDENTICI al braccio rosso (impronta
   della bitmap disegnata su una tela: stessa riduzione, stessa trama).
   ROSSO window.__CPM_NO_G1330: riduzione dall'<img>, almeno un compito lungo >= 250 ms. Nessun errore di pagina in entrambi. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(r => { if (r) window.__CPM_NO_G1330 = 1; window.__LT1330 = []; try { new PerformanceObserver(l => { for (const e of l.getEntries()) window.__LT1330.push([e.startTime, e.duration]); }).observe({ type: 'longtask' }); } catch (e) {} }, rosso);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1500);
  /* le immagini decodificate come in prepara233 (prima del processore lento: lo scaricamento non e' cio' che si misura) */
  const ok = await page.evaluate(async () => { const T = window.__T1330 = {}; await Promise.all(['brown', 'black', 'blond', 'auburn'].map(async k => { const im = new Image(); im.decoding = 'async'; im.src = urlTesta233(k); await im.decode(); T[k] = im; })); return Object.keys(T).length; });
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 }); await sleep(500);
  const R = await page.evaluate(async () => {
    const t0 = performance.now(); const L = ['auburn', 'black', 'blond', 'brown'].map(k => rid1035(window.__T1330[k])); const B = await Promise.all(L.map(r => r && r.p)); const t1 = performance.now();
    await new Promise(r => setTimeout(r, 300));
    const lt = window.__LT1330.filter(x => x[0] + x[1] >= t0 && x[0] <= t1 + 300).map(x => Math.round(x[1]));
    const impronte = B.map(bm => { if (!bm) return null; const c = document.createElement('canvas'); c.width = bm.width; c.height = bm.height; const g = c.getContext('2d'); g.drawImage(bm, 0, 0); const d = g.getImageData(0, 0, c.width, c.height).data; let h = 2166136261; for (let i = 0; i < d.length; i += 7) { h ^= d[i]; h = Math.imul(h, 16777619) >>> 0; } return bm.width + 'x' + bm.height + ':' + h.toString(16); });
    const C = window.__CPM_RID1035 || {}; return { ms: Math.round(t1 - t0), lt, ltMax: Math.max(0, ...lt), pronte: C.pronte | 0, blob: C.blob1330 | 0, impronte };
  });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 }); await ctx.close(); return { rosso, decodificate: ok, ...R, pageerror: pe };
}
const V = await braccio(false), Rr = await braccio(true);
await b.close(); srv.close();
console.log(JSON.stringify({ verde: V, rosso: Rr }));
const stesse = V.impronte.length === 4 && V.impronte.every((x, i) => x && x === Rr.impronte[i]);
const okV = V.pronte === 4 && V.blob === 4 && V.ltMax < 200 && V.impronte.every(x => x && x.startsWith('1024x')) && stesse && V.pageerror.length === 0;
const okR = Rr.pronte === 4 && Rr.blob === 0 && Rr.ltMax >= 250 && Rr.pageerror.length === 0;
console.log(`apertura-1330: verde ${okV ? '✅' : '❌'} (compito piu' lungo ${V.ltMax} ms, dal file ${V.blob}/4, pixel ${stesse ? 'identici' : 'DIVERSI'}) · rosso ${okR ? '✅' : '❌'} (compito piu' lungo ${Rr.ltMax} ms, dall'img)`);
const esito = process.env.CPM_ROSSO1330 ? okR : okV && okR;
console.log(esito ? '✅ PASS apertura-1330' : '❌ FAIL apertura-1330'); process.exit(esito ? 0 : 1);
