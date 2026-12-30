#!/usr/bin/env node
/* [giro 3896 · PO-4123, Antonio 28/12 «il caricamento e' molto lento»] SOTTO «SI ENTRA IN CAMPO» NON SI FA LAVORO INUTILE.
   La percentuale e un contatore nascosto rifacevano il disegno dell'intera partita (60-74 volte in un'attesa) e il controllo dei materiali di src/12 ricompilava tutto ogni secondo.
   VERDE: la percentuale si aggiorna almeno 8 volte e arriva a 100, la partita si ridisegna meno della meta' delle volte, l'attesa si toglie,
   e nei 3 s dopo il controllo riparte (__CPM_RECOMP16 o firma calcolata) senza errori. I controlli rimandati si stampano e basta: con
   questo salvataggio la scena nasce sotto l'attesa e quel giro parte tardi. ROSSO __CPM_NO_G3896 (CPM_PROVA_ROSSO=1): la partita si ridisegna almeno 20 volte. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
process.env.CPM_FILO ??= '1';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = !!process.env.CPM_PROVA_ROSSO, SAVE = fs.readFileSync(new URL('./fixtures/save-3797-salerno.json', import.meta.url), 'utf8');
const srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true }), page = await ctx.newPage(), errs = [];
await ctx.route(u => !/^(localhost|127\.)/.test(u.hostname), r => r.abort()); await installCdnRoutes(ctx); page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
await page.addInitScript(([s, r]) => { localStorage.setItem('cpm-v3', s); if (r) window.__CPM_NO_G3896 = 1; window.__P96 = 0; setInterval(() => { const e = document.querySelector('[data-cpm="avanz3024"]'), m = e && /(\d+)%/.exec(e.textContent); if (m) window.__P96 = Math.max(window.__P96, +m[1]); if (e && window.__CPM_ATT703V && window.__CPM_ATT703V.tolta == null) window.__W96 = { ...window.__CPM_W3896 }; }, 60);
  const L = window.__S3866 = []; let v = true; Object.defineProperty(window, '__CPM_HYPER_COMPILED74', { get: () => v, set: x => { v = x; L.push([Math.round(performance.now()), x]); }, configurable: true }); }, [SAVE, ROSSO]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
const vedi = () => page.evaluate(() => [...document.querySelectorAll('button,[role=button]')].filter(e => { if (e.disabled || e.closest('[data-pronta3441="attesa"]')) return false; const r = e.getBoundingClientRect(); if (r.width < 9 || r.height < 9) return false; const q = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return q && (e === q || e.contains(q)); }).map(e => { const r = e.getBoundingClientRect(); return [(e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 60), r.x + r.width / 2, r.y + r.height / 2]; })).catch(() => []);
const PRIMA = [/^Salta formazioni e ingresso/i, /^Gioca vs/i, /^Vivi la Settimana/i, /^Continua/i, /^Ricevuto|^Chiudi$|^Diplomatico|^Ok|^Ho capito|^Avanti/i, /^Salta/i];
let tocco = 0; const T0 = Date.now(), us = {}; let ult = '', mosso = Date.now();
while (!tocco && Date.now() - T0 < 120000) { const s = await vedi(); let m = null; for (const re of PRIMA) if ((m = s.find(x => re.test(x[0])))) break; const f = s.map(x => x[0]).join('|'); if (f !== ult) { ult = f; mosso = Date.now(); }
  if (!m && s.length && s.length < 6 && Date.now() - mosso > 2500) m = s[0]; if (m && (us[m[0]] || 0) < Date.now() - 2500) { us[m[0]] = Date.now(); console.log('  · ' + ((Date.now()-T0)/1000|0) + ' s ' + m[0]); await page.mouse.click(m[1], m[2]); } await sleep(200); tocco = await page.evaluate(() => window.__CPM_ATT703V && window.__CPM_ATT703V.clic != null ? 1 : 0).catch(() => 0); }
const fine = tocco && await page.waitForFunction(() => window.__CPM_ATT703V && window.__CPM_ATT703V.tolta != null, null, { timeout: 90000 }).then(() => 1).catch(() => 0); await sleep(1500);
await sleep(2000);
const R = await page.evaluate(() => ({ v: window.__CPM_ATT703V || {}, w: window.__W96 || {}, p: window.__P96, ric: (window.__CPM_RECOMP16 || {}).n | 0 })), w = R.w;
console.log(`  attesa ${fine ? ((R.v.tolta - R.v.clic) / 1000).toFixed(1) + ' s' : 'NON FINITA'} · percentuale aggiornata ${w.tic | 0} volte, massima ${R.p} · partita ridisegnata ${w.partita | 0} volte · controlli dei materiali rimandati ${w.saltati | 0} · ricompilazioni dopo ${R.ric} · errori ${errs.length} ${errs[0] || ''}`);
await b.close(); srv.close();
if (ROSSO) { const ok = fine && !errs.length && !(w.tic | 0) && (w.partita | 0) >= 20; console.log(ok ? 'ROSSO VISTO: ogni scatto della percentuale ridisegna la partita' : 'ROSSO NON VISTO O NON GIUDICATO'); process.exit(ok ? 0 : 1); }
const f = []; if (!fine) f.push("l'attesa non si e' tolta"); if ((w.tic | 0) < 8) f.push('percentuale quasi ferma'); if (R.p < 100) f.push('percentuale mai a 100'); if (!((w.partita | 0) < (w.tic | 0) / 2)) f.push('la partita si ridisegna troppo'); if (!R.ric) f.push("il controllo dei materiali non e' ripartito"); if (errs.length) f.push('errori di pagina');
console.log(f.length ? 'ROSSO: ' + f.join(' · ') : "VERDE: sotto l'attesa si ridisegna solo l'attesa"); process.exit(f.length ? 1 : 0);
