#!/usr/bin/env node
/* [giro 1952 · PO-2179] SONDA (non guardiano): GLI SCATTI DI UNA PARTITA INTERA, UNO PER UNO, CON LA LORO CAUSA.
   Partita vera dal fischio d'inizio alla fine (autoplay seedato, corpi accesi, 412x915, CPU xCPM_CPU, scene vere con __CPM_PRESENT).
   Per ogni fotogramma: intervallo dal precedente, JS dentro il fotogramma, fase, programmi compilati (linkProgram), trame caricate
   (texImage2D/texSubImage2D: numero e MB), memoria JS (un calo > 3 MB = spazzino), mutazioni del DOM (React), compiti lunghi.
   Uno SCATTO e' un fotogramma con intervallo > 50 ms e > 2,5 volte la mediana della sua fase. Per ogni scatto la sonda dice la causa
   principale e, dal profilo CPU della partita, le funzioni che hanno occupato quella finestra.
   Il banco non ha scheda grafica: il disegno software gonfia ogni fotogramma allo stesso modo; gli scatti si leggono come ECCEZIONI
   rispetto alla mediana della fase, non come millisecondi del telefono. Uso: CPM_CPU=1 node scatti-1952.mjs [nome] */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const CPU = +(process.env.CPM_CPU || 1), TETTO = +(process.env.CPM_TETTO_S || 900) * 1000, NOME = process.argv[2] || 'Sca1952';
const FLAGS = process.env.CPM_FLAGS ? JSON.parse(process.env.CPM_FLAGS) : {};
const OUT = process.env.CPM_OUT || '/tmp/scatti-1952';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const prepara = async p => { await p.addInitScript(f => { Object.assign(window, f); window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'night';
  const S = window.__S1952 = { on: false, fr: [], cur: { link: 0, tex: 0, texMB: 0, mut: 0 }, lt: [] };
  const wrap = P => { if (!P || P.__w1952) return; P.__w1952 = 1; const L = P.linkProgram; P.linkProgram = function () { S.cur.link++; return L.apply(this, arguments); };
    for (const k of ['texImage2D', 'texSubImage2D', 'compressedTexImage2D', 'texImage3D']) { const F = P[k]; if (!F) continue; P[k] = function () { S.cur.tex++;
      try { let w = 0, h = 0; for (const a of arguments) { if (a && typeof a === 'object' && (a.width || a.videoWidth)) { w = a.width || a.videoWidth; h = a.height || a.videoHeight; break; } }
        if (!w && typeof arguments[3] === 'number' && typeof arguments[4] === 'number') { w = arguments[3]; h = arguments[4]; } S.cur.texMB += w * h * 4 / 1048576; } catch (e) {} return F.apply(this, arguments); }; } };
  wrap(window.WebGLRenderingContext && WebGLRenderingContext.prototype); wrap(window.WebGL2RenderingContext && WebGL2RenderingContext.prototype);
  try { new PerformanceObserver(l => { if (S.on) for (const e of l.getEntries()) S.lt.push([+e.startTime.toFixed(1), +e.duration.toFixed(1)]); }).observe({ type: 'longtask', buffered: false }); } catch (e) {}
  document.addEventListener('DOMContentLoaded', () => { try { new MutationObserver(m => { S.cur.mut += m.length; }).observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true }); } catch (e) {} });
  const RAF = window.requestAnimationFrame.bind(window); let ultimoTs = -1;
  window.requestAnimationFrame = cb => RAF(ts => { if (!S.on) return cb(ts); const a = performance.now(); try { cb(ts); } finally { const d = performance.now() - a;
    if (ts !== ultimoTs) { let ph = ''; try { ph = window.__CPM_PHASE ? window.__CPM_PHASE() : ''; } catch (e) {} const hp = performance.memory ? performance.memory.usedJSHeapSize / 1048576 : 0;
      S.fr.push([+ts.toFixed(1), +d.toFixed(1), ph, S.cur.link, S.cur.tex, +S.cur.texMB.toFixed(2), S.cur.mut, +hp.toFixed(1)]); S.cur = { link: 0, tex: 0, texMB: 0, mut: 0 }; ultimoTs = ts; }
    else { const r = S.fr[S.fr.length - 1]; if (r) r[1] = +(r[1] + d).toFixed(1); } } }); }, FLAGS); };
const { page } = await apriPartita780(b, port, { name: NOME }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
const cdp = await page.context().newCDPSession(page);
if (CPU > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 1000 });
await cdp.send('Profiler.start'); const t0p = await page.evaluate(() => performance.now());
await page.evaluate(() => { window.__S1952.on = true; window.__CPM_AUTOPLAY(true, { seed: 911, policy: 'seeded', tickMs: 300 }); });
const t0 = Date.now(); let fine = false, ultimoMin = 0;
while (Date.now() - t0 < TETTO) { await sleep(2000); const d = await page.evaluate(() => { let ck = null; try { ck = window.__CPM_CLOCK ? window.__CPM_CLOCK() : null; } catch (e) {} return { ph: window.__CPM_PHASE ? window.__CPM_PHASE() : null, ck }; }).catch(() => ({}));
  if (d.ck != null) ultimoMin = d.ck; if (d.ph === 'ended' || d.ph === 'ceremony') { fine = true; break; } }
const S = await page.evaluate(() => { const S = window.__S1952; S.on = false; return { fr: S.fr, lt: S.lt }; });
const { profile } = await cdp.send('Profiler.stop');
fs.writeFileSync(OUT + '.json', JSON.stringify({ t0p, fr: S.fr, lt: S.lt, fine, ultimoMin, pe }));
fs.writeFileSync(OUT + '.cpuprofile', JSON.stringify(profile));
console.log(`partita ${fine ? 'finita' : 'NON finita'} al ${ultimoMin}' in ${((Date.now() - t0) / 1000).toFixed(0)} s · ${S.fr.length} fotogrammi · errori ${pe.length} · dati in ${OUT}.json/.cpuprofile (analisi: node scatti-1952-leggi.mjs ${OUT})`);
await b.close(); srv.close();
