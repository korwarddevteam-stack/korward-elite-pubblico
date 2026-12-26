#!/usr/bin/env node
/* [giro 2200 · PO-2427] GUARDIANO: NEL GIOCO FLUIDO NEMMENO IL PALLONE RIDISEGNA L'INTERFACCIA DELLA PARTITA.
   Dopo il giro 2199 la prima sorgente di disegni di LiveMatch nel gioco fluido era lo specchio del pallone (setBallPos nel battito,
   ~3 al secondo). Ora va in ballPosRef e lo stato lo riceve con le posizioni. Stessa partita vera e stesse finestre alternate di
   ridisegni-2199, braccio rosso __CPM_NO_G2200 (solo il pallone torna come prima; le posizioni restano tenute):
   A) disegni di LiveMatch al secondo: verde <= 4, rosso con mediana >= verde + 1,5;
   B) un highlight si apre e si chiude e il gioco fluido torna, zero errori di pagina.
   Uso: cd tests/visual && npm run ridisegni-2200. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
import fs from 'node:fs';
import { attendiEvento543 } from './lib/attese-543.mjs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const CPU = 2;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function prova() {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 120)));
  await page.addInitScript(INIT, { seme: 4242, tema: 'chiaro', rossi: [], save: SAVE });
  await page.addInitScript(() => { try { const v = sessionStorage.getItem('v2s'); if (v) localStorage.setItem('cpm-v3', v); } catch (e) {} });
  const base = `http://localhost:${port}/CARRIER-MANAGER-AV.html`;
  const pronta = () => page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  /* il salvataggio si prepara sul banco (servono CLUBS e il calendario del gioco), poi si riapre la pagina VERA */
  await page.goto(base + '?cpmtest=1', { waitUntil: 'load', timeout: 120000 }); await pronta(); await sleep(800); await attendiEvento543(page, () => typeof CLUBS !== 'undefined' && !!JSON.parse(localStorage.getItem('cpm-v3') || 'null'), { motivo: 'gioco caricato, salvataggio seminato' });
  await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('cpm-v3')); const p = s.player; const lc = CLUBS.filter(c => c.lg === p.club.lg);
    p.calendar = generateSeasonCalendar(p.club, lc, p.season * 777 + hashStr(p.club.id)); const m = p.calendar.find(x => x.week > p.week); p.week = m.week;
    p.calendar.forEach(x => { if (x.week < m.week) { x.played = true; x.result = x.result || { homeScore: 1, awayScore: 0, won: true, drew: false }; } });
    p.standings = p.standings.map(t => ({ ...t, played: Math.min(t.played, m.matchday - 1) })); p.weekLived = false;
    sessionStorage.setItem('v2s', JSON.stringify(s)); });
  await page.goto(base, { waitUntil: 'load', timeout: 120000 }); await pronta(); await sleep(1500);
  const vero = await page.evaluate(() => !/cpmtest/.test(location.search) && typeof window.__CPM_CAREER === 'undefined');
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const clic = (re) => page.evaluate((s) => { const re = new RegExp(s); const x = [...document.querySelectorAll('button,[role=button]')].filter(b => b.offsetParent !== null && !b.disabled && re.test((b.textContent || '').trim()))[0]; if (x) { x.click(); return (x.textContent || '').trim().slice(0, 30); } return null; }, re.source);
  const passi = []; const t0 = Date.now(); let inPartita = false;
  while (Date.now() - t0 < 180000) {
    inPartita = await page.evaluate(() => { const tx = document.body.innerText; return /POSSESSO/i.test(tx) && /\b\d{1,2}'/.test(tx); });
    if (inPartita) break;
    let c = null; for (const re of [/^🤐|^Ignoro/, /^⚽ Gioca/, /^Continua/, /Gioca la partita/, /Ingresso in campo/, /Salta l'ingresso|Salta ingresso/, /⚡ Vivi la Settimana/, /^(Avanti|Ho capito|Chiudi|Prosegui|Conferma|Inizia|OK|Ok)/]) { c = await clic(re); if (c) break; }
    if (c) passi.push(c); await sleep(1200);
  }
  if (!inPartita) { await ctx.close(); return { inPartita }; }
  await cdp.send('Profiler.enable'); await cdp.send('Profiler.startPreciseCoverage', { callCount: true, detailed: false });
  const gioco = () => page.evaluate(() => /POSSESSO/i.test(document.body.innerText) && !document.querySelector('[data-cpm=scelta-v2] button, [data-cpm=scelte] button'));
  const conta = async () => { const c = await cdp.send('Profiler.takePreciseCoverage'); let n = 0; for (const sc of c.result) { if (!/CARRIER/.test(sc.url)) continue; for (const f of sc.functions) if (f.functionName === 'LiveMatch') n += f.ranges[0].count; } return n; };
  const V = [], Rr = []; let k = 0;
  for (let w = 0; w < 30 && (V.length < 4 || Rr.length < 4); w++) {
    if (!(await gioco())) { await page.evaluate(() => { const q = document.querySelector('[data-cpm=scelta-v2] button, [data-cpm=scelte] button'); q && q.click(); }); await sleep(2000); continue; }
    await page.evaluate(r => { window.__CPM_NO_G2200 = r ? 1 : 0; }, k); await sleep(300); await conta(); const t0 = Date.now(); await sleep(4000); const n = await conta(); const sec = (Date.now() - t0) / 1000;
    if (!(await gioco())) continue; (k ? Rr : V).push(n / sec); k = 1 - k; }
  await page.evaluate(() => { window.__CPM_NO_G2200 = 0; });
  let hl = false, torna = false; const th = Date.now();
  while (Date.now() - th < 150000 && !hl) { hl = await page.evaluate(() => !!document.querySelector('[data-cpm=scelta-v2] button, [data-cpm=scelte] button')); if (!hl) await sleep(500); }
  if (hl) { await sleep(1500); await page.evaluate(() => { const q = document.querySelector('[data-cpm=scelta-v2] button, [data-cpm=scelte] button'); q && q.click(); });
    const t2 = Date.now(); while (Date.now() - t2 < 60000 && !torna) { torna = await gioco(); if (!torna) await sleep(500); } }
  await ctx.close(); return { inPartita, V, Rr, hl, torna, errs };
}
const r = await prova();
const med = a => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[s.length >> 1] : NaN; };
let esito = false, motivo = '';
if (!r.inPartita) motivo = 'non giudicato: la partita non e\' partita';
else { const v = med(r.V), x = med(r.Rr);
  console.log(`A disegni di LiveMatch al secondo nel gioco fluido: verde ${r.V.map(q => q.toFixed(1)).join(' ')} (mediana ${v.toFixed(1)}) · rosso ${r.Rr.map(q => q.toFixed(1)).join(' ')} (mediana ${x.toFixed(1)})`);
  console.log(`B highlight aperto ${r.hl ? 'si' : 'no'} · gioco fluido tornato ${r.torna ? 'si' : 'no'} · errori di pagina ${r.errs.length}${r.errs.length ? ' (' + r.errs.slice(0, 2).join(' | ') + ')' : ''}`);
  if (r.V.length < 4 || r.Rr.length < 4) motivo = `non giudicato: finestre ${r.V.length}/${r.Rr.length}`;
  else if (!(v <= 4)) motivo = 'A verde';
  else if (!(x >= v + 1.5)) motivo = 'A rosso: il guardiano non separa';
  else if (!r.hl || !r.torna || r.errs.length) motivo = 'B';
  else esito = true; }
console.log(esito ? '✅ PASS ridisegni-2200: nel gioco fluido il pallone non ridisegna l\'interfaccia' : '❌ FAIL ridisegni-2200: ' + motivo);
await b.close(); srv.close(); process.exit(esito ? 0 : 1);
