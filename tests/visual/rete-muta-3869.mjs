#!/usr/bin/env node
/* [giro 3869 · PO-4096, Antonio 29/12 «deve essere veloce, stabile e di qualità il gioco»] UN FILE SENZA RISPOSTA NON FERMA LA PARTITA.
   La prima richiesta di quattro file (un corpo, due movimenti, i dati dei volti) parte e non risponde mai, ne' dati ne' errore; le altre vanno. Si toccano davvero «Gioca vs» e «Salta formazioni
   e ingresso» e si aspetta la partita: aperta = attesa tolta e nessuna schermata di caricamento per 3 s di fila. I due bracci girano insieme: verde (si apre entro 45 s e i file muti sono stati
   richiesti) e rosso __CPM_NO_G3869 (dopo 45 s non e' aperta). In fondo, una prova sul solo scaricatore: rete lenta ma viva, 12 s a pezzetti, nessuna seconda richiesta. */
import fs from 'node:fs';
import http from 'node:http';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
process.env.CPM_FILO ??= '1';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SAVE = fs.readFileSync(new URL('./fixtures/save-3797-salerno.json', import.meta.url), 'utf8'), TETTO = 45000;
const MUTI = /cgtrader-review-lod2-kit-adapter\.glb|regular-anim-(kick|jogging)\.glb|teste470\/volti-488\.json/, srv = await startServer(), b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true }), page = await ctx.newPage(), errs = [], muti = new Map(), nome = rosso ? 'rosso' : 'verde';
  await ctx.route(u => !/^(localhost|127\.)/.test(u.hostname), r => r.abort()); await installCdnRoutes(ctx); page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
  await ctx.route(/\/assets\//, r => { const m = MUTI.exec(r.request().url()); if (m) { const n = (muti.get(m[0]) | 0) + 1; muti.set(m[0], n); if (n === 1) return; } return r.fallback(); });
  await page.addInitScript(([s, r]) => { localStorage.setItem('cpm-v3', s); if (r) window.__CPM_NO_G3869 = 1; }, [SAVE, rosso]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
  const vedi = () => page.evaluate(() => [...document.querySelectorAll('button,[role=button]')].filter(e => { if (e.disabled || e.closest('[data-pronta3441="attesa"]')) return false; const r = e.getBoundingClientRect(); if (r.width < 9 || r.height < 9) return false; const q = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return q && (e === q || e.contains(q)); }).map(e => { const r = e.getBoundingClientRect(); return [(e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 60), r.x + r.width / 2, r.y + r.height / 2]; })).catch(() => []);
  const PRIMA = [/^Salta formazioni e ingresso/i, /^Gioca vs/i, /^Vivi la Settimana/i, /^Continua/i, /^Ricevuto|^Chiudi$|^Diplomatico|^Ok|^Ho capito|^Avanti/i, /^Salta/i];
  let tocco = 0; const T0 = Date.now(), us = {}; let ult = '', mosso = Date.now();
  while (!tocco && Date.now() - T0 < 120000) { const s = await vedi(); let m = null; for (const re of PRIMA) if ((m = s.find(x => re.test(x[0])))) break; const f = s.map(x => x[0]).join('|'); if (f !== ult) { ult = f; mosso = Date.now(); }
    if (!m && s.length && s.length < 6 && Date.now() - mosso > 2500) m = s[0]; if (m && (us[m[0]] || 0) < Date.now() - 2500) { us[m[0]] = Date.now(); console.log('  · ' + nome + ' ' + ((Date.now()-T0)/1000|0) + ' s ' + m[0]); await page.mouse.click(m[1], m[2]); } await sleep(200); tocco = await page.evaluate(() => window.__CPM_ATT703V && window.__CPM_ATT703V.clic != null ? 1 : 0).catch(() => 0); }
  const t1 = Date.now(); let aperta = 0, buona = 0; const chiusa = () => page.evaluate(() => { const v = window.__CPM_ATT703V; if (!v || v.tolta == null) return 'attesa'; const q = document.elementFromPoint(190, 380), t = document.body.innerText;
    return !q ? 'vuoto' : (/Si va in campo|Si entra in campo|Ci siamo quasi|non si carica/.exec(t) || [''])[0]; }).catch(() => '?'); let ulti = '';
  while (tocco && Date.now() - t1 < TETTO) { const c = await chiusa(); if (c) { ulti = c; buona = 0; } else { buona ||= Date.now(); if (Date.now() - buona >= 3000) { aperta = buona - t1; break; } } await sleep(250); }
  const W = await page.evaluate(() => window.__CPM_W3869 || null).catch(() => null); await ctx.close().catch(() => {});
  console.log(`BRACCIO ${nome}: toccato ${tocco ? 'si' : 'NO'} · ${aperta ? 'aperta dopo ' + (aperta / 1000).toFixed(1) + ' s' : 'NON aperta in ' + TETTO / 1000 + ' s (' + ulti + ')'} · file muti ${muti.size} · richiesti di nuovo ${W ? W.riprese : 0} · errori ${errs.length} ${errs[0] || ''}`);
  return { tocco, aperta, muti: muti.size, rip: W ? W.riprese : 0, errs: errs.length };
}
/* rete lenta: 24 pezzi, uno ogni mezzo secondo */
async function lenta() { let n = 0; const s = http.createServer((q, r) => { n++; r.writeHead(200, { 'content-length': 2400, 'access-control-allow-origin': '*' }); let i = 0; const t = setInterval(() => { r.write(Buffer.alloc(100, 7)); if (++i === 24) { clearInterval(t); r.end(); } }, 500); }).listen(0); await new Promise(z => s.on('listening', z));
  const p = await b.newPage(); await installCdnRoutes(p); await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => typeof _byte3869 === 'function', null, { timeout: 90000 }).catch(() => {});
  const z = await p.evaluate(u => typeof _byte3869 === 'function' ? _byte3869(u).then(x => x.size, e => 'errore ' + e.message) : 'manca', `http://localhost:${s.address().port}/x`); await p.close(); s.close(); console.log(`RETE LENTA: ${z} byte su 2400 · richieste ${n}`); return z === 2400 && n === 1; }
const [v, r] = await Promise.all([braccio(false), braccio(true)]), l = await lenta(); await b.close(); srv.close();
const verde = v.tocco && v.aperta && v.muti >= 3 && v.rip >= 3 && !v.errs && l, rosso = r.tocco && !r.aperta && r.muti >= 3;
console.log(verde && rosso ? 'VERDE: il file muto si richiede e la partita si apre; senza la correzione resta chiusa' : !verde ? 'ROSSO: con un file muto la partita non si apre come deve' : 'ROSSO NON VISTO: senza la correzione la partita si apre lo stesso'); process.exit(verde && rosso ? 0 : 1);
