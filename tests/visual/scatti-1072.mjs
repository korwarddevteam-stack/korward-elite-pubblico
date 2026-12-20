#!/usr/bin/env node
/* [giro 1072 · PO-1302, provvisori] SONDA (non guardiano): GLI SCATTI DI UNA PARTITA VERA. Provino a 412 px, corpi accesi, CPU CPM_CPU
   volte piu' lenta (default 4), autoplay per CPM_SEC secondi (default 120). Stampa i compiti lunghi per fase e, per i CPM_N tratti
   senza pausa piu' lunghi del profilo CPU, le funzioni e le pile che li riempiono. Tutto a console (Actions: artifact non scaricabili).
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node scatti-1072.mjs */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep, matchPhase } from './lib/harness.mjs';
const CPU = +(process.env.CPM_CPU || 4), SEC = +(process.env.CPM_SEC || 120), N = +(process.env.CPM_N || 6);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
await page.addInitScript((vero) => { if (vero) window.__CPM_COMEVERO703 = true; window.__CPM_GLB = true; window.__LT = []; try { new PerformanceObserver(l => { for (const e of l.getEntries()) window.__LT.push([Math.round(e.startTime), Math.round(e.duration), (typeof window.__CPM_PHASE === 'function' ? window.__CPM_PHASE() : '?')]); }).observe({ type: 'longtask', buffered: true }); } catch (_e) {} }, process.env.CPM_VERO === '1');
const cdp = await page.context().newCDPSession(page);
if (process.env.CPM_PRIMA === '1') { await openMatch(page, port, { skipLoadAll: true, name: 'Prima Partita' }); await sleep(+(process.env.CPM_PRIMA_MS || 20000)); console.log('prima partita aperta; cache 703: ' + JSON.stringify(await page.evaluate(() => window.__CPM_C703 || null))); }
await openMatch(page, port, { skipLoadAll: true, name: process.env.CPM_NOME || 'Scatti Banco' });
await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
await page.evaluate(() => { window.__LT = []; window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 9, policy: 'seeded' }); });
await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 1000 }); await cdp.send('Profiler.start');
const t0 = Date.now(); const fasi = {}; let ultima = null, tf = Date.now();
while (Date.now() - t0 < SEC * 1000) { await sleep(500); const ph = await matchPhase(page).catch(() => null); const now = Date.now(); if (ultima) fasi[ultima] = (fasi[ultima] || 0) + (now - tf); ultima = ph; tf = now; if (ph === 'ended') break; }
const { profile } = await cdp.send('Profiler.stop');
const lt = await page.evaluate(() => window.__LT.slice()); const c703 = await page.evaluate(() => window.__CPM_C703 || null);
await b.close(); srv.close();
const out = [];
out.push(`fasi (s di parete): ${Object.entries(fasi).map(([k, v]) => `${k} ${(v / 1000).toFixed(0)}`).join(' · ')}`);
const perF = {}; for (const [, d, f] of lt) { const x = perF[f] = perF[f] || { n: 0, tot: 0, max: 0, big: 0 }; x.n++; x.tot += d; x.max = Math.max(x.max, d); if (d >= 300) x.big++; }
out.push('compiti lunghi per fase (n · totale ms · max ms · >=300 ms):');
for (const [f, x] of Object.entries(perF)) out.push(`  ${f}: ${x.n} · ${x.tot} · ${x.max} · ${x.big}`);
const byId = new Map(profile.nodes.map(n => [n.id, n])); const par = new Map(); for (const n of profile.nodes) for (const c of (n.children || [])) par.set(c, n.id);
const dt = profile.timeDeltas; const tratti = []; let st = -1, acc = 0;
profile.samples.forEach((id, i) => { const idle = byId.get(id).callFrame.functionName === '(idle)'; const d = (dt[i + 1] || 0) / 1000; if (!idle) { if (st < 0) { st = i; acc = 0; } acc += d; } else if (st >= 0) { tratti.push([acc, st, i - 1]); st = -1; } });
tratti.sort((a, b) => b[0] - a[0]);
if (process.env.CPM_TMAX) { const mx = +process.env.CPM_TMAX; for (let i = tratti.length - 1; i >= 0; i--) if (tratti[i][0] > mx) tratti.splice(i, 1); } /* solo i tratti sotto CPM_TMAX ms (es. gli scatti d'ingresso negli highlight) */
const tot = {}; profile.samples.forEach((id, i) => { const cf = byId.get(id).callFrame; const k = `${cf.functionName || '(anon)'}:${cf.lineNumber + 1}`; tot[k] = (tot[k] || 0) + (dt[i + 1] || 0) / 1000; });
out.push('tempo proprio totale (prime 15):'); for (const [k, v] of Object.entries(tot).sort((a, b) => b[1] - a[1]).slice(0, 15)) out.push(`  ${v.toFixed(0).padStart(6)} ms ${k}`);
for (const [ms, a, z] of tratti.slice(0, N)) {
  const m = new Map(), pile = new Map();
  for (let i = a; i <= z; i++) { const n = byId.get(profile.samples[i]); const d = (dt[i + 1] || 0) / 1000; const cf = n.callFrame; const k = `${cf.functionName || '(anon)'}:${cf.lineNumber + 1}`; m.set(k, (m.get(k) || 0) + d);
    let x = n.id, p = []; for (let j = 0; j < 14 && x; j++) { const q = byId.get(x).callFrame; if (q.functionName !== '(root)') p.push(`${q.functionName || '(anon)'}:${q.lineNumber + 1}`); x = par.get(x); } const pk = p.slice(-9).reverse().join(' > '); pile.set(pk, (pile.get(pk) || 0) + d); }
  out.push(`--- tratto senza pausa ${ms.toFixed(0)} ms`);
  for (const [k, v] of [...m.entries()].sort((x, y) => y[1] - x[1]).slice(0, 6)) out.push(`  ${v.toFixed(0).padStart(6)} ms ${k}`);
  for (const [k, v] of [...pile.entries()].sort((x, y) => y[1] - x[1]).slice(0, 3)) out.push(`  pila ${v.toFixed(0)} ms: ${k}`);
}
out.push('cache 703: ' + JSON.stringify(c703));
out.push('errori di pagina: ' + (errs.length ? errs.slice(0, 3).join(' | ') : 'nessuno'));
console.log(out.join('\n'));
