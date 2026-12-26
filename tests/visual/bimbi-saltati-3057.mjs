#!/usr/bin/env node
/* [giro 3057 guardiano · PO-3284 «spingi sulle ottimizzazioni»] I bambini dell'ingresso in campo non nascono a partita cominciata.
   MISURATO (processore x4): se il modello del bimbo arriva quando l'ingresso e' gia' passato (saltato, o telefono lento), i 22 bambini
   nascevano lo stesso, tutti in un compito solo, dentro il primo highlight, e non si liberavano piu'.
   La sonda consegna il modello DOPO l'inizio del gioco (trattiene il file finche' la partita non e' in «playing»): la condizione e' provocata.
   VERDE: 0 bambini nati a partita cominciata, 0 rimasti in scena. ROSSO (__CPM_NO_G3057): nascono (almeno 11) e restano.
   Che all'ingresso vero ci siano tutti e 22 lo dice bimbo-1109. Uso: npm run bimbi-saltati-3057 (due bracci, ~2 min). */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(); let ok = true;
for (const rosso of [false, true]) {
  let libera; const via = new Promise(r => { libera = r; }); let chiesto = 0;
  const { page } = await apriPartita780(b, srv.address().port, { name: 'Festa' }, { pagina: { viewport: { width: 384, height: 758 } }, prepara: async p => {
    await p.route(/bimbo-lod\.glb/, async r => { chiesto++; await via; await r.fallback(); });
    await p.addInitScript(no => { window.__CPM_GLB = true; window.__CPM_NO_TESTE496 = 1; if (no) window.__CPM_NO_G3057 = 1;
      window.__CMP3057 = 0; try { new PerformanceObserver(l => l.getEntries().forEach(e => { if (window.__VIA3057 && e.startTime >= window.__VIA3057) window.__CMP3057 = Math.max(window.__CMP3057, e.duration); })).observe({ type: 'longtask' }); } catch (e) {} }, rosso);
  } });
  await page.waitForFunction(() => /^(playing|hl_)/.test((window.__CPM_PHASE && window.__CPM_PHASE()) || ''), null, { timeout: 90000 }).catch(() => {});
  for (let i = 0; i < 90 && !chiesto; i++) await sleep(1000);
  const fase = await page.evaluate(() => { window.__VIA3057 = performance.now(); return window.__CPM_PHASE(); }); libera();
  await page.waitForFunction(() => { const w = window.__CPM_W3057; return w && (w.saltati || w.tardi); }, null, { timeout: 60000 }).catch(() => {}); await sleep(3000);
  const r = await page.evaluate(() => ({ w: window.__CPM_W3057 || null, rig: (window.__CPM_HYPER_MASCOT_LIST || []).filter(m => m.glb911 && m.glb911.rig1108).length, compito: Math.round(window.__CMP3057) }));
  const giudicato = chiesto > 0 && /^(playing|hl_)/.test(fase) && !!r.w;
  const buono = giudicato && (rosso ? r.w.tardi >= 11 && r.rig >= 11 : r.w.tardi === 0 && r.rig === 0 && r.w.saltati >= 11);
  ok = ok && buono; console.log(buono ? '✓' : '✗', rosso ? 'rosso' : 'verde', giudicato ? '' : 'NON GIUDICATO', 'modello consegnato in', fase, JSON.stringify(r)); await page.context().close();
}
await b.close(); srv.close(); console.log(ok ? '✅ bimbi-saltati-3057 VERDE' : '❌ bimbi-saltati-3057 ROSSO'); process.exit(ok ? 0 : 1);
