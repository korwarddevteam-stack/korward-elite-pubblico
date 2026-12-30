#!/usr/bin/env node
/* [giro 3866 · PO-4093, Antonio 29/12 «deve essere veloce, stabile e di qualità il gioco»] DALLA SECONDA PARTITA IN POI L'ATTESA «SI ENTRA IN CAMPO» ASPETTA IL CAMPO DI QUESTA PARTITA.
   Il segnale «campo pronto» (__CPM_HYPER_COMPILED74) restava acceso dalla partita prima: chi salta subito l'ingresso vedeva l'attesa togliersi mentre la scena nuova si stava ancora montando.
   Qui il salvataggio parte con quel segnale gia' acceso (= c'e' stata una partita), si toccano davvero «Gioca vs» e «Salta formazioni e ingresso» e si guarda se, quando l'attesa si toglie,
   il segnale era stato rimesso a zero e riacceso da questa partita. CPM_PROVA_ROSSO=1 = __CPM_NO_G3866, deve fallire. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
process.env.CPM_FILO ??= '1';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = !!process.env.CPM_PROVA_ROSSO, SAVE = fs.readFileSync(new URL('./fixtures/save-3797-salerno.json', import.meta.url), 'utf8');
const srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true }), page = await ctx.newPage(), errs = [];
await ctx.route(u => !/^(localhost|127\.)/.test(u.hostname), r => r.abort()); await installCdnRoutes(ctx); page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
await page.addInitScript(([s, r]) => { localStorage.setItem('cpm-v3', s); if (r) window.__CPM_NO_G3866 = 1;
  const L = window.__S3866 = []; let v = true; Object.defineProperty(window, '__CPM_HYPER_COMPILED74', { get: () => v, set: x => { v = x; L.push([Math.round(performance.now()), x]); }, configurable: true }); }, [SAVE, ROSSO]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
const vedi = () => page.evaluate(() => [...document.querySelectorAll('button,[role=button]')].filter(e => { if (e.disabled || e.closest('[data-pronta3441="attesa"]')) return false; const r = e.getBoundingClientRect(); if (r.width < 9 || r.height < 9) return false; const q = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return q && (e === q || e.contains(q)); }).map(e => { const r = e.getBoundingClientRect(); return [(e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 60), r.x + r.width / 2, r.y + r.height / 2]; })).catch(() => []);
const PRIMA = [/^Salta formazioni e ingresso/i, /^Gioca vs/i, /^Vivi la Settimana/i, /^Continua/i, /^Ricevuto|^Chiudi$|^Diplomatico|^Ok|^Ho capito|^Avanti/i, /^Salta/i];
let tocco = 0; const T0 = Date.now(), us = {}; let ult = '', mosso = Date.now();
while (!tocco && Date.now() - T0 < 120000) { const s = await vedi(); let m = null; for (const re of PRIMA) if ((m = s.find(x => re.test(x[0])))) break; const f = s.map(x => x[0]).join('|'); if (f !== ult) { ult = f; mosso = Date.now(); }
  if (!m && s.length && s.length < 6 && Date.now() - mosso > 2500) m = s[0]; if (m && (us[m[0]] || 0) < Date.now() - 2500) { us[m[0]] = Date.now(); console.log('  · ' + ((Date.now()-T0)/1000|0) + ' s ' + m[0]); await page.mouse.click(m[1], m[2]); } await sleep(200); tocco = await page.evaluate(() => window.__CPM_ATT703V && window.__CPM_ATT703V.clic != null ? 1 : 0).catch(() => 0); }
const fine = tocco && await page.waitForFunction(() => window.__CPM_ATT703V && window.__CPM_ATT703V.tolta != null, null, { timeout: 90000 }).then(() => 1).catch(() => 0); await sleep(1500);
const R = await page.evaluate(() => ({ v: window.__CPM_ATT703V || {}, L: window.__S3866, w: window.__CPM_W3058 })); const v = R.v, al = R.L.filter(x => x[0] <= v.tolta), nuovo = al.length > 1 && al[al.length - 1][1] === true && al.some(x => x[1] === false);
console.log(`  attesa ${fine ? ((v.tolta - v.clic) / 1000).toFixed(1) + ' s' : 'NON FINITA'} · verso ${v.dest} · segnale: ${R.L.map(x => `${x[1]} a ${((x[0] - v.clic) / 1000).toFixed(1)}`).join(', ')} · prove sullo schermo ${R.w && R.w.schermo}, a parte ${R.w && R.w.fuori} · errori ${errs.length} ${errs[0] || ''}`);
await b.close(); srv.close(); const ok = !!(fine && nuovo && !errs.length);
if (ROSSO) { console.log(ok ? 'ROSSO NON VISTO: senza la correzione l\'attesa aspetta lo stesso' : fine ? 'ROSSO VISTO: l\'attesa si toglie col segnale della partita prima' : 'NON GIUDICATO: l\'attesa non e\' finita'); process.exit(!ok && fine ? 0 : 1); }
console.log(ok ? 'VERDE: l\'attesa si toglie quando il campo di questa partita e\' pronto' : 'ROSSO: l\'attesa si e\' tolta prima che il campo di questa partita fosse pronto'); process.exit(ok ? 0 : 1);
