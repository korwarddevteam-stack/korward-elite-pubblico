#!/usr/bin/env node
/* [giro 1949 · PO-2176] GUARDIANO: NEL GIOCO VERO NIENTE CODICE DI PROVA CHE PESA A OGNI FOTOGRAMMA.
   Causa (7.999.689, giro 1999): un testimone in _disegna1525 (src/12) stava fuori dal suo if e a ogni render del gioco vero
   allocava un vettore e lanciava un'eccezione intercettata dal try. MISURATO sulla 690 col profilo riga per riga, 2 highlight,
   CPU x2: quella riga valeva il 70% del JS (5,4 s su 7,7 s in 29 s), le altre righe con agganci __CPM insieme ~6 ms al secondo.
   Questa sonda gioca la partita VERA (pagina senza ?cpmtest=1, tocchi veri: Continua, Vivi la Settimana, Gioca, Ingresso,
   Salta ingresso), modelli 3D ACCESI (giro 2165: INIT del banco li spegne), 10 s di gioco fluido e fino a 2 highlight (almeno 1;
   6 s di scelta + 8 s dopo il tocco), e giudica due cose:
   A) eccezioni intercettate (Debugger, pausa su tutte) per fotogramma DISEGNATO in 3D: nessun punto del codice ne lancia piu' di una ogni
      10 fotogrammi (SOGLIA_ECC);
   B) profilo per riga: il tempo delle righe che contengono «__CPM_» resta sotto il 15% del JS (SOGLIA_CPM).
   Braccio rosso (prova dello strumento, sempre giudicabile): uno script iniettato fa a ogni fotogramma un'eccezione
   intercettata e ~1 ms di lavoro su una riga «__CPM_». Con CPM_ROSSO1949=1957 il rosso e' invece quello del gioco:
   window.__CPM_NO_G1957 rimette il testimone del 1999 fuori dall'if (vale dal giro 1957 in poi).
   Uso: cd tests/visual && npm run prova-vera-1949  (CPM_SOLO_ROSSO=1 / CPM_SOLO_VERDE=1 per un braccio solo). */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
import fs from 'node:fs';
import { attendiEvento543 } from './lib/attese-543.mjs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const CPU = +(process.env.CPM_CPU1949 || 2), SOGLIA_ECC = 0.1, SOGLIA_CPM = 0.15, ROSSO_GIOCO = process.env.CPM_ROSSO1949 === '1957';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 120)));
  await page.addInitScript(INIT, { seme: 4242, tema: 'chiaro', rossi: [], save: SAVE });
  /* [giro 2165] INIT del banco spegne i modelli 3D (window.__CPM_GLB=false, misura della presentazione 2D): il gioco vero li ha accesi */
  await page.addInitScript(() => { try { delete window.__CPM_GLB; } catch (e) { window.__CPM_GLB = undefined; } });
  await page.addInitScript(() => { try { const v = sessionStorage.getItem('v2s'); if (v) localStorage.setItem('cpm-v3', v); } catch (e) {} });
  if (rosso && ROSSO_GIOCO) await page.addInitScript(() => { window.__CPM_NO_G1957 = 1; });
  else if (rosso) await page.addInitScript(() => { const R = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = cb => R(t => {
    try { const t0 = performance.now(); let x = 0; while (performance.now() - t0 < 1) x++; window.__CPM_FINTO1949.n = x; } catch (e) {}
    return cb(t); }); });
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
  const vero = await page.evaluate(() => !/cpmtest/.test(location.search) && typeof window.__CPM_CAREER === 'undefined' && window.__CPM_GLB !== false);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const clic = (re) => page.evaluate((s) => { const re = new RegExp(s); const x = [...document.querySelectorAll('button,[role=button]')].filter(b => b.offsetParent !== null && !b.disabled && re.test((b.textContent || '').trim()))[0]; if (x) { x.click(); return (x.textContent || '').trim().slice(0, 30); } return null; }, re.source);
  const passi = []; const t0 = Date.now(); let inPartita = false;
  while (Date.now() - t0 < +(process.env.CPM_T1949 || 180000)) {
    inPartita = await page.evaluate(() => { const tx = document.body.innerText; return /POSSESSO/i.test(tx) && /\b\d{1,2}'/.test(tx); });
    if (inPartita) break;
    let c = null; for (const re of [/^🤐|^Ignoro|^⏱/, /^💛 La tengo per me/ /* [giro 1325] «Impulso della settimana»: il foglio con due risposte copre la Home */, /^×$/, /^⚽ Gioca/, /^Continua/, /Gioca la partita/, /Ingresso in campo/, /Salta l'ingresso|Salta ingresso/, /⚡ Vivi la Settimana/, /^(Avanti|Ho capito|Chiudi|Prosegui|Conferma|Inizia|OK|Ok)/]) { c = await clic(re); if (c) break; }
    if (c) passi.push(c); if (process.env.CPM_PASSI1949 && c) console.log('  tocco ' + Math.round((Date.now() - t0) / 1000) + ' s ' + c); await sleep(1200);
  }
  if (!inPartita && process.env.CPM_FOTO1949) { await page.screenshot({ path: process.env.CPM_FOTO1949 }); console.log('  bottoni: ' + (await page.evaluate(() => [...document.querySelectorAll('button,[role=button]')].filter(b => b.offsetParent !== null).map(b => (b.disabled ? '(off)' : '') + (b.textContent || '').trim().slice(0, 25)).join(' | '))).slice(0, 900)); }
  const scripts = {}; cdp.on('Debugger.scriptParsed', e => { scripts[e.scriptId] = e.url; });
  await cdp.send('Debugger.enable'); await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 250 });
  const ecc = {}; let nEcc = 0;
  cdp.on('Debugger.paused', async e => { nEcc++; const f = e.callFrames[0]; const k = (f.functionName || '(anonima)') + ' riga ' + (f.location.lineNumber + 1); const d = e.data && (e.data.description || e.data.className); (ecc[k] = ecc[k] || { n: 0, d: String(d || '').split('\n')[0].slice(0, 90) }).n++; try { await cdp.send('Debugger.resume'); } catch (x) {} });
  /* si contano i fotogrammi DISEGNATI in 3D (almeno una chiamata di disegno WebGL fra due rAF): il gioco fluido e' 2D e
     diluirebbe una sorgente che lancia a ogni render 3D (il 1999 lancia una volta per render: 0,04 a rAF, ~1 a render 3D) */
  await page.evaluate(() => { window.__F1949 = 0; window.__D1949 = 0;
    for (const C of [window.WebGLRenderingContext, window.WebGL2RenderingContext]) if (C) for (const m of ['drawElements', 'drawArrays']) { const o = C.prototype[m]; C.prototype[m] = function () { window.__D1949 = 1; return o.apply(this, arguments); }; }
    const go = () => { if (window.__D1949) { window.__F1949++; window.__D1949 = 0; } requestAnimationFrame(go); }; requestAnimationFrame(go); });
  await cdp.send('Debugger.setPauseOnExceptions', { state: 'all' }); await cdp.send('Profiler.start');
  await sleep(10000); let hl = 0;
  for (let h = 0; h < 2 && inPartita; h++) { const th = Date.now(); let ok = false;
    while (Date.now() - th < 150000) { ok = await page.evaluate(() => !!document.querySelector('[data-cpm=scelta-v2] button, [data-cpm=scelte] button')); if (ok) break; await sleep(300); }
    if (!ok) break; hl++; await sleep(6000); await page.evaluate(() => { const x = document.querySelector('[data-cpm=scelta-v2] button, [data-cpm=scelte] button'); x && x.click(); }); await sleep(8000); }
  await cdp.send('Debugger.setPauseOnExceptions', { state: 'none' });
  const { profile } = await cdp.send('Profiler.stop'); const fot = await page.evaluate(() => window.__F1949);
  /* profilo per riga: tempo di ogni riga dai positionTicks, sorgente letta dal Debugger (stesso script che gira) */
  const per = profile.timeDeltas.reduce((a, x) => a + x, 0) / Math.max(1, profile.samples.length); const sorg = {}; let js = 0, cpm = 0; const righe = {};
  for (const n of profile.nodes) { const cf = n.callFrame; if (!n.positionTicks || /^\((idle|program|garbage collector)\)$/.test(cf.functionName)) continue;
    if (!(cf.scriptId in sorg)) { try { sorg[cf.scriptId] = (await cdp.send('Debugger.getScriptSource', { scriptId: cf.scriptId })).scriptSource.split('\n'); } catch (e) { sorg[cf.scriptId] = []; } }
    const L = sorg[cf.scriptId]; const off = (scripts[cf.scriptId] || '').endsWith('.html') ? 0 : 0;
    for (const pt of n.positionTicks) { const us = pt.ticks * per; js += us; const t = L[pt.line - 1 - off] || ''; if (t.includes('__CPM_')) { cpm += us; const k = cf.functionName + ' riga ' + pt.line; righe[k] = (righe[k] || { us: 0, t: t.trim().slice(0, 100) }); righe[k].us += us; } } }
  const peggiore = Object.entries(ecc).sort((a, b) => b[1].n - a[1].n)[0];
  const r = { vero, passi: passi.length, inPartita, hl, fot, nEcc, eccFot: +(nEcc / Math.max(1, fot)).toFixed(3), peggiore: peggiore ? { punto: peggiore[0], n: peggiore[1].n, perFot: +(peggiore[1].n / Math.max(1, fot)).toFixed(3), d: peggiore[1].d } : null,
    jsMs: Math.round(js / 1000), cpmMs: Math.round(cpm / 1000), quotaCpm: +(cpm / Math.max(1, js)).toFixed(3), righe: Object.entries(righe).sort((a, b) => b[1].us - a[1].us).slice(0, 3).map(([k, v]) => k + ' ' + Math.round(v.us / 1000) + ' ms · ' + v.t), errs: errs.slice(0, 2) };
  await ctx.close(); return r;
}
const giudica = r => !r.vero ? 'non giudicato: la pagina non e\' il gioco vero' : !r.inPartita ? 'non giudicato: la partita non e\' partita' : r.hl < 1 ? `non giudicato: nessun highlight` : r.fot < 100 ? `non giudicato: ${r.fot} fotogrammi` : null;
const male = r => (r.peggiore && r.peggiore.perFot > SOGLIA_ECC) || r.quotaCpm > SOGLIA_CPM;
const rosso = process.env.CPM_SOLO_VERDE ? null : await braccio(true); if (rosso) console.log('[rosso]', JSON.stringify(rosso));
const verde = process.env.CPM_SOLO_ROSSO ? null : await braccio(false); if (verde) console.log('[verde]', JSON.stringify(verde));
await b.close(); srv.close();
let ok = true; const nome = ROSSO_GIOCO ? 'rosso del gioco (__CPM_NO_G1957)' : 'rosso dello strumento (script iniettato)';
if (rosso) { const g = giudica(rosso); if (g) { console.log(`❌ ${nome} ${g}`); ok = false; }
  else if (!male(rosso)) { console.log(`❌ il ${nome} non separa: peggior punto ${rosso.peggiore ? rosso.peggiore.perFot : 0} eccezioni a fotogramma, righe __CPM ${(rosso.quotaCpm * 100).toFixed(1)}% del JS`); ok = false; }
  else console.log(`✅ ${nome} preso: ${rosso.peggiore ? rosso.peggiore.perFot : 0} eccezioni a fotogramma (${rosso.peggiore ? rosso.peggiore.punto : '-'}), righe __CPM ${(rosso.quotaCpm * 100).toFixed(1)}% del JS`); }
if (verde) { const g = giudica(verde); if (g) { console.log(`❌ FAIL prova-vera-1949 ${g}`); ok = false; }
  else if (male(verde)) { console.log(`❌ FAIL prova-vera-1949: nel gioco vero ${verde.peggiore ? verde.peggiore.n + ' eccezioni intercettate in ' + verde.fot + ' fotogrammi da ' + verde.peggiore.punto + ' (' + verde.peggiore.d + ')' : ''} · righe __CPM ${(verde.quotaCpm * 100).toFixed(1)}% del JS: ${verde.righe.join(' | ')}`); ok = false; }
  else console.log(`✅ PASS prova-vera-1949: gioco vero, ${verde.hl} highlight, ${verde.fot} fotogrammi 3D, ${verde.nEcc} eccezioni intercettate (peggior punto ${verde.peggiore ? verde.peggiore.perFot : 0} a fotogramma, soglia ${SOGLIA_ECC}), righe __CPM ${(verde.quotaCpm * 100).toFixed(1)}% del JS (soglia ${SOGLIA_CPM * 100}%)`); }
process.exit(ok ? 0 : 1);
