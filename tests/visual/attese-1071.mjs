#!/usr/bin/env node
/* [giro 1071 · PO-1301, provvisori] SONDA (non guardiano): QUANTO ASPETTA IL GIOCATORE nei passaggi della carriera.
   Salvataggio pro a settimana CPM_W (default 5), telefono 412, CPU CPM_CPU volte piu' lenta (default 4).
   Misura «Vai al prossimo momento» (secondi per corsa, settimane fatte, compiti lunghi) e, con CPM_PROF=1, il profilo CPU della
   corsa: le funzioni che costano di piu' (tempo proprio). Stampa tutto a console (su Actions gli artifact non si scaricano).
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium CPM_PROF=1 node attese-1071.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const W0 = +(process.env.CPM_W || 5), CPU = +(process.env.CPM_CPU || 4), CORSE = +(process.env.CPM_CORSE || 3);
const ALA = { id: 'ala', n: 'FC Alanya', a: 'ALA', p: 62, c: '#f97316', c2: '#15803d', nat: '🇹🇷', lg: 'Liga Anatolica' };
const AP = { campDone: true, presidentModalSeason: 3, jerseyNumSeason: 3, drawSeen: 3, mercatoSeen: 3, presentSeason: 3 };
const s = 64;
const pl = { name: 'Luca Banco', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 3, week: W0, weekLived: false, age: 21, ovr: s, tutorialDone: true, position: 'ATT',
  club: ALA, stats: { 'velocità': s, tecnica: s, fisico: s, 'mentalità': s, tiro: s, passaggio: s, dribbling: s, posizionamento: s },
  form: 65, morale: 65, fatigue: 10, coachTrust: 65, popularity: 30, contract: { duration: 3, wage: 3000, expiresAtSeason: 6 }, matchHistory: [], bankBalance: 20000, u18Seasons: 1,
  history: [], worldMemory: [], rival: null, totalMatches: 50, totalGoals: 12, log: [], hasAgent: true, agent: { name: 'Agente Prova', skill: 60 }, ...AP };
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 412, height: 900 } }); await installCdnRoutes(page);
const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 160)));
await page.addInitScript(([p, ms]) => { if (ms) window.__CPM_SALTA_MS = ms; window.__CPM_SIM_NAT = 1; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: p }));
  window.__LT1071 = []; try { new PerformanceObserver(l => { for (const e of l.getEntries()) window.__LT1071.push([Math.round(e.startTime), Math.round(e.duration)]); }).observe({ type: 'longtask', buffered: true }); } catch (_e) {} }, [pl, +(process.env.CPM_SALTA_MS || 0)]);
const cdp = await page.context().newCDPSession(page);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1000);
await page.evaluate(() => { window.__CPM_CAREER.resolveOpening(); window.__CPM_SALTA153 = []; }); await sleep(800);
const chiudi = async () => { await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.chiudi163(); } catch (e) {} }); await sleep(400);
  for (let k = 0; k < 3; k++) { const b = await page.$('.cpm-velo150 button'); if (!b) break; try { await b.click({ timeout: 2000 }); } catch (e) { break; } await sleep(400); } };
await chiudi();
await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
const PROF = process.env.CPM_PROF === '1';
const TR = process.env.CPM_TRACE === '1'; const trEv = [];
if (TR) { cdp.on('Tracing.dataCollected', d => trEv.push(...d.value)); await cdp.send('Tracing.start', { categories: 'devtools.timeline', transferMode: 'ReportEvents' }); }
if (PROF) { await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 1000 }); await cdp.send('Profiler.start'); }
const righe = [];
for (let c = 0; c < CORSE; c++) {
  const w0 = await page.evaluate(() => window.__CPM_CAREER.snapshot().week);
  const t = await page.$('[data-cpm="salta163-tasto"]');
  if (!t || await t.isDisabled().catch(() => true)) { righe.push(`corsa ${c + 1}: tasto spento a w${w0}`); await page.evaluate(() => { try { window.__CPM_CAREER.step(); } catch (e) {} }); await sleep(2000); await chiudi(); continue; }
  await page.evaluate(() => { window.__LT1071 = []; });
  const tc = Date.now(); await t.click({ timeout: 8000 });
  const v = await page.waitForSelector('[data-cpm="salta163-vai"]', { timeout: 15000 }).catch(() => null);
  const tAnte = Date.now() - tc; if (!v) { righe.push(`corsa ${c + 1}: anteprima non aperta`); break; }
  const t0 = Date.now(); await v.click({ timeout: 8000 });
  let st = 'corsa'; await sleep(100);
  while (Date.now() - t0 < 240000) { st = await page.evaluate(() => { const e = document.querySelector('[data-cpm="salta163"]'); return e ? e.getAttribute('data-salta163') : 'x'; }); if (st !== 'corsa') break; await sleep(100); }
  const dur = Date.now() - t0;
  const w1 = await page.evaluate(() => window.__CPM_CAREER.snapshot().week);
  const f = await page.evaluate(() => { const L = window.__CPM_SALTA153 || []; return L[L.length - 1] || null; });
  const lt = await page.evaluate(() => window.__LT1071.slice());
  const ltTot = lt.reduce((a, x) => a + x[1], 0), ltMax = lt.reduce((a, x) => Math.max(a, x[1]), 0);
  righe.push(`corsa ${c + 1}: anteprima ${tAnte} ms · corsa ${dur} ms · settimane ${w0}->${w1} (${f ? f.sett + ' sett/' + f.partite + ' gare' : '?'}) · ${((dur) / Math.max(1, (f && f.sett) || (w1 - w0))).toFixed(0)} ms/sett · compiti lunghi ${lt.length} = ${ltTot} ms (max ${ltMax}) · fermata: ${f ? f.motivo : '?'}`);
  if (f && f.motivo === 'partita chiave') { await page.evaluate(() => { try { window.__CPM_CAREER.step(); } catch (e) {} }); await sleep(2500); }
  await chiudi();
}
if (TR) { const fine = new Promise(r => cdp.once('Tracing.tracingComplete', r)); await cdp.send('Tracing.end'); await fine;
  const sum = {}; for (const e of trEv) { if (e.ph !== 'X' || !e.dur) continue; if (!/^(UpdateLayoutTree|Layout|Paint|PrePaint|Layerize|UpdateLayer|CompositeLayers|HitTest|ParseHTML|FunctionCall|TimerFire|EventDispatch|RunMicrotasks|v8\.run|MajorGC|MinorGC|RasterTask|Commit|IntersectionObserverController::computeIntersections|ScrollLayer|UpdateLayerTree|BeginMainThreadFrame|ResourceReceivedData|EvaluateScript|FireAnimationFrame|v8\.compile|ParseAuthorStyleSheet|Decode Image|ImageDecodeTask)$/.test(e.name)) continue; sum[e.name] = (sum[e.name] || 0) + e.dur / 1000; }
  righe.push('--- TRACCIA (ms, i nidificati si sommano)'); for (const [k, v] of Object.entries(sum).sort((a, b) => b[1] - a[1])) righe.push(`${v.toFixed(0).padStart(7)} ${k}`);
  const lay = trEv.filter(e => e.ph === 'X' && (e.name === 'UpdateLayoutTree' || e.name === 'Layout')).sort((a, b) => b.dur - a.dur).slice(0, 5);
  righe.push('stile/layout piu\' lunghi: ' + lay.map(e => `${e.name} ${(e.dur / 1000).toFixed(0)}ms ${JSON.stringify(e.args && (e.args.elementCount || (e.args.beginData && e.args.beginData.dirtyObjects)) || '')}`).join(' · ')); }
if (PROF) {
  const { profile } = await cdp.send('Profiler.stop');
  const byId = new Map(profile.nodes.map(n => [n.id, n])); const self = new Map();
  const dt = profile.timeDeltas; let tot = 0;
  profile.samples.forEach((id, i) => { const n = byId.get(id); const d = (dt[i + 1] || 0) / 1000; tot += d; const cf = n.callFrame; const k = `${cf.functionName || '(anon)'} @${(cf.url || '').split('/').pop().slice(0, 30)}:${cf.lineNumber + 1}`; self.set(k, (self.get(k) || 0) + d); });
  { /* il tratto piu' lungo senza (idle): il compito lungo peggiore, e chi c'e' dentro (con la pila) */
    let best = [0, 0, 0], st = -1, acc = 0;
    profile.samples.forEach((id, i) => { const idle = byId.get(id).callFrame.functionName === '(idle)'; const d = (dt[i + 1] || 0) / 1000;
      if (!idle) { if (st < 0) { st = i; acc = 0; } acc += d; if (acc > best[0]) best = [acc, st, i]; } else st = -1; });
    const par = new Map(); for (const n of profile.nodes) for (const c of (n.children || [])) par.set(c, n.id);
    const m = new Map(), pile = new Map();
    for (let i = best[1]; i <= best[2]; i++) { const n = byId.get(profile.samples[i]); const d = (dt[i + 1] || 0) / 1000; const cf = n.callFrame; const k = `${cf.functionName || '(anon)'}:${cf.lineNumber + 1}`; m.set(k, (m.get(k) || 0) + d);
      let x = n.id, path = []; for (let j = 0; j < 12 && x; j++) { const q = byId.get(x).callFrame; path.push(`${q.functionName || '(anon)'}:${q.lineNumber + 1}`); x = par.get(x); } const pk = path.slice(0, 7).join(' < '); pile.set(pk, (pile.get(pk) || 0) + d); }
    righe.push(`--- TRATTO PIU' LUNGO SENZA PAUSA: ${best[0].toFixed(0)} ms`);
    for (const [k, v] of [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12)) righe.push(`${v.toFixed(0).padStart(7)} ms  ${k}`);
    for (const [k, v] of [...pile.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6)) righe.push(`  pila ${v.toFixed(0)} ms: ${k}`); }
  const top = [...self.entries()].sort((a, b) => b[1] - a[1]).slice(0, +(process.env.CPM_TOP || 30));
  righe.push(`--- PROFILO (tempo proprio, ${tot.toFixed(0)} ms campionati)`);
  for (const [k, v] of top) righe.push(`${v.toFixed(0).padStart(7)} ms ${(v / tot * 100).toFixed(1).padStart(5)}%  ${k}`);
}
await browser.close(); srv.close();
console.log(righe.join('\n')); console.log('errori di pagina: ' + (errors.length ? errors.slice(0, 3).join(' | ') : 'nessuno'));
