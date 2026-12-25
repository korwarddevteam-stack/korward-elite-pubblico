#!/usr/bin/env node
/* [giro 1950 · PO-2177] SONDA (non guardiano): DOVE VA IL TEMPO DI UN FOTOGRAMMA IN PARTITA. Partita vera (corpi accesi, 412x915), coda
   delle teste vuota, poi profilo CPU a processore xCPM_CPU in tre momenti: gioco fluido (playing), scelta di un highlight forzato
   (hl_choose) e conclusione con esito forzato (hl_result). Per ogni momento: JS per fotogramma (mediana/90°), disegno software,
   spazzino, e le funzioni che costano di piu' (tempo proprio). Il JS per fotogramma e' il numero che vale anche per il telefono:
   il banco non ha scheda grafica, il «disegno software» non vale. Uso: CPM_GI=50 CPM_CPU=4 node profilo-1950.mjs */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const CPU = +(process.env.CPM_CPU || 4), SEC = +(process.env.CPM_SEC || 6), GI = +(process.env.CPM_GI || 50), TOP = +(process.env.CPM_TOP || 18);
const FLAGS = process.env.CPM_FLAGS ? JSON.parse(process.env.CPM_FLAGS) : {};
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const prepara = async p => { await p.addInitScript(f => { Object.assign(window, f); window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'night'; window.__CPM_NO_ESIT2112 = 1;
  const RAF = window.requestAnimationFrame.bind(window); window.__F1950 = { on: false, js: [], t: [] };
  window.requestAnimationFrame = cb => RAF(ts => { const F = window.__F1950; if (!F.on) return cb(ts); const a = performance.now(); try { cb(ts); } finally { F.js.push(performance.now() - a); F.t.push(ts); } }); }, FLAGS); };
const { page } = await apriPartita780(b, port, { name: 'Pro1950' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
const cdp = await page.context().newCDPSession(page); await cdp.send('Profiler.enable'); if (process.env.CPM_RIGHE) await cdp.send('Debugger.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 400 });
await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
const codaVuota = async () => { let ok = 0; for (let i = 0; i < 480 && ok < 6; i++) { const n = await page.evaluate(() => { try { return _MCQ496.length; } catch (e) { return 0; } }); ok = n === 0 ? ok + 1 : 0; await sleep(500); } };
async function misura(nome, durata, finito) {
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  await page.evaluate(() => { const F = window.__F1950; F.js = []; F.t = []; F.on = true; });
  await cdp.send('Performance.enable').catch(() => {}); const pm = async () => Object.fromEntries(((await cdp.send('Performance.getMetrics').catch(() => ({ metrics: [] }))).metrics || []).map(m => [m.name, m.value]));
  const m0 = await pm();
  await cdp.send('Profiler.start'); const t0 = Date.now();
  if (finito) await finito(); else await sleep(durata * 1000);
  const m1 = await pm(); const { profile } = await cdp.send('Profiler.stop'); const sec = (Date.now() - t0) / 1000;
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  const f = await page.evaluate(() => { const F = window.__F1950; F.on = false; const M = new Map(); F.t.forEach((ts, i) => M.set(ts, (M.get(ts) || 0) + F.js[i])); return [...M.values()].sort((a, b) => a - b); });
  const fr = f.length, q = p => fr ? f[Math.min(fr - 1, Math.floor(fr * p))].toFixed(1) : '-';
  const byId = new Map(profile.nodes.map(n => [n.id, n])); const dt = profile.timeDeltas; const cat = { js: 0, program: 0, gc: 0, idle: 0 }, self = {};
  profile.samples.forEach((id, i) => { const cf = byId.get(id).callFrame, d = (dt[i + 1] || 0) / 1000, fn = cf.functionName;
    const k = fn === '(idle)' ? 'idle' : fn === '(program)' ? 'program' : fn === '(garbage collector)' ? 'gc' : 'js'; cat[k] += d;
    if (k === 'js') { const u = (cf.url || '').split('/').pop().slice(0, 18); const key = `${fn || '(anon)'}@${u}:${cf.lineNumber + 1}`; self[key] = (self[key] || 0) + d; } });
  const pf = x => (x / Math.max(1, fr)).toFixed(2);
  console.log(`=== ${nome}: ${fr} fotogrammi in ${sec.toFixed(1)} s (CPU x${CPU}) · ciclo JS mediana ${q(0.5)} ms · 90° ${q(0.9)} ms · per fotogramma: JS ${pf(cat.js)} · disegno sw ${pf(cat.program)} · spazzino ${pf(cat.gc)} · riposo ${pf(cat.idle)} ms`);
  { const d = k => (m1[k] || 0) - (m0[k] || 0); console.log(`  pagina per fotogramma: calcoli del layout ${(d('LayoutCount') / Math.max(1, fr)).toFixed(2)} (${(d('LayoutDuration') * 1000 / Math.max(1, fr)).toFixed(2)} ms) · stili ${(d('RecalcStyleCount') / Math.max(1, fr)).toFixed(2)} (${(d('RecalcStyleDuration') * 1000 / Math.max(1, fr)).toFixed(2)} ms)`); }
  for (const [k, v] of Object.entries(self).sort((a, b) => b[1] - a[1]).slice(0, TOP)) console.log(`  ${pf(v).padStart(7)} ms/fot ${k}`);
  if (process.env.CPM_RIGHE) { const re = new RegExp(process.env.CPM_RIGHE), per = (profile.endTime - profile.startTime) / Math.max(1, profile.samples.length) / 1000, R = {}; let src = null;
    for (const n of profile.nodes) { if (!re.test(n.callFrame.functionName) || !n.positionTicks) continue; for (const pt of n.positionTicks) { R[pt.line] = (R[pt.line] || 0) + pt.ticks * per; } if (!src && n.callFrame.scriptId) src = n.callFrame.scriptId; }
    let L = []; try { L = (await cdp.send('Debugger.getScriptSource', { scriptId: src })).scriptSource.split('\n'); } catch (e) {}
    for (const [ln, v] of Object.entries(R).sort((a, b) => b[1] - a[1]).slice(0, +(process.env.CPM_RIGHE_N || 15))) console.log(`  ${pf(v).padStart(7)} ms/fot riga ${ln}: ${(L[ln - 1] || '').trim().slice(0, 150)}`); }
  if (process.env.CPM_CHI) { const par = new Map(); for (const n of profile.nodes) for (const c of (n.children || [])) par.set(c, n.id); const re = new RegExp(process.env.CPM_CHI); const chi = {};
    profile.samples.forEach((id, i) => { const cf = byId.get(id).callFrame; if (!re.test(cf.functionName)) return; let x = par.get(id); if (process.env.CPM_CATENA) { const c = [cf.functionName]; let y = x; while (y && c.length < 60) { const q = byId.get(y).callFrame; const nm = q.functionName || '(anon)'; if (c[c.length - 1] !== nm && c[c.length - 1] !== nm + '*') c.push(nm); else c[c.length - 1] = nm + '*'; if (!/three\.min/.test(q.url || '')) break; y = par.get(y); } const k = c.join('<'); chi[k] = (chi[k] || 0) + (dt[i + 1] || 0) / 1000; return; }
      while (x) { const q = byId.get(x).callFrame; if (!re.test(q.functionName) && !/three\.min/.test(q.url || '') && !(process.env.CPM_CHI_SALTA && new RegExp(process.env.CPM_CHI_SALTA).test(q.functionName))) { const k = `${q.functionName || '(anon)'}:${q.lineNumber + 1}`; chi[k] = (chi[k] || 0) + (dt[i + 1] || 0) / 1000; break; } x = par.get(x); } });
    for (const [k, v] of Object.entries(chi).sort((a, b) => b[1] - a[1]).slice(0, 10)) console.log(`  chi chiama ${process.env.CPM_CHI}: ${pf(v)} ms/fot da ${k}`); }
  if (process.env.CPM_PROF_OUT) fs.writeFileSync(`${process.env.CPM_PROF_OUT}-${nome}.cpuprofile`, JSON.stringify(profile));
}
if (process.env.CPM_PLAYING === '1') { /* gioco fluido: si aspetta playing senza la coda vuota (la coda la svuota anche la partita) */
  await page.waitForFunction(() => { try { return window.__CPM_PHASE() === 'playing'; } catch (e) { return false; } }, null, { timeout: 120000 }).catch(() => {}); await sleep(3000); }
else await codaVuota();
const ph = await page.evaluate(() => window.__CPM_PHASE());
if (ph === 'playing') await misura('playing', SEC); else console.log('fase iniziale', ph, '(niente playing)');
await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), GI);
await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, GI, { timeout: 90000 }).catch(() => {});
await codaVuota(); await sleep(1500);
await misura('hl_choose', SEC);
await misura('hl_result', 0, async () => { await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(0); });
  await page.waitForFunction(() => window.__CPM_PHASE() === 'hl_result', null, { timeout: 30000 }).catch(() => {});
  await page.waitForFunction(() => window.__CPM_PHASE() !== 'hl_result', null, { timeout: 40000 }).catch(() => {}); });
console.log('errori di pagina', pe.length, pe.slice(0, 3).join(' | '));
await b.close(); srv.close();
