#!/usr/bin/env node
/* [stress da player] SONDA (non guardiano, non tocca il gioco): simula un giocatore vero a 412x915.
   Carriera lunga (stagioni di fila) con un MIX seedato di gesti: tocchi veri (mouse) a raffica su pulsanti visibili,
   «Simula/Avanza» a raffica dagli handler veri (__CPM_CAREER.step), tab avanti-indietro, partite giocate (autoplay) e simulate,
   ritorno dal background (frozen 3 s), ricarica pagina (salvataggio e caricamento) con confronto dell'identita' dell'eroe.
   Misura: pageerror, console.error, pagina che non risponde (ping > 5 s), blocchi (nessun progresso), heap dopo GC, nodi DOM.
   Uso: CPM_MIN=10 CPM_SEED=1 CPM_THROTTLE=1 CPM_GLB=0 CPM_OUT=out/stress-player/r.json node stress-player-1160.mjs */
import fs from 'node:fs';
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, sleep } from './lib/harness.mjs';
import { conPrivacy542 } from './lib/privacy-542.mjs';

const MIN = +(process.env.CPM_MIN || 5), SEED = +(process.env.CPM_SEED || 1), RATE = +(process.env.CPM_THROTTLE || 1), GLB = process.env.CPM_GLB === '1';
const LUNGO = process.env.CPM_MODE === 'lungo';
/* [giro 1231 · stabilita'] CPM_MODE=partite: molte partite VERE di fila (ogni iterazione avanza fino alla partita e la gioca), col percorso
   di caricamento del gioco vero (__CPM_COMEVERO703: attesa dei corpi, teste, mascotte — dove viveva il blocco al 95%). Per ogni partita:
   secondi dal fischio d'inizio chiesto al gioco fluido, compito lungo piu' lungo della pagina, heap dopo GC. CPM_PARTITE = quante (12). */
const PARTITE = process.env.CPM_MODE === 'partite', NPART = +(process.env.CPM_PARTITE || 12); /* carriera lunga: quasi solo avanzamento, niente partite giocate */
const OUT = new URL(process.env.CPM_OUT || './out/stress-player/r.json', import.meta.url); fs.mkdirSync(new URL('./', OUT), { recursive: true });
const SHOT = new URL('./', OUT);
let s = SEED >>> 0; const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); const pick = a => a[Math.floor(rnd() * a.length)];
const srv = await startServer(); const port = srv.address().port;
const opts = { headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--ignore-gpu-blocklist', '--no-sandbox', '--js-flags=--expose-gc'] };
if (process.env.CPM_CHROME) opts.executablePath = process.env.CPM_CHROME;
const b = await chromium.launch(conPrivacy542(opts));
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, hasTouch: false }); await installCdnRoutes(ctx);
const page = await ctx.newPage();
const R = { meta: { min: MIN, seed: SEED, throttle: RATE, glb: GLB, chrome: b.version(), data: new Date().toISOString() }, errori: [], pageerror: [], blocchi: [], lenti: [], campioni: [], azioni: {}, ricariche: [], stagioni: 0, partite: [] };
const nota = (k, v) => { R[k].push(v); console.log(k.toUpperCase(), JSON.stringify(v).slice(0, 300)); };
let ctxLabel = 'avvio';
page.on('pageerror', e => { const m = String(e.message).slice(0, 220); if (R.pageerror.length < 40) nota('pageerror', { ctx: ctxLabel, m }); });
page.on('console', m => { if (m.type() === 'error') { const t = m.text().slice(0, 220); if (/BABEL|in-browser Babel|Failed to load resource/.test(t)) return; if (R.errori.length < 60) nota('errori', { ctx: ctxLabel, m: t }); } });
page.on('crash', () => nota('pageerror', { ctx: ctxLabel, m: 'CRASH DELLA PAGINA (renderer)' }));
await page.addInitScript(g => {
  window.__CPM_GLB = g; window.__CPM_SIM_NAT = 1;
  if (g && g.__p1231) { window.__CPM_GLB = g.glb; window.__CPM_COMEVERO703 = 1; window.__LT1231 = { max: 0, n2: 0, n5: 0, top: [] };
    try { new PerformanceObserver(l => { for (const e of l.getEntries()) { const L = window.__LT1231, d = Math.round(e.duration); if (d > L.max) L.max = d; if (d > 2000) L.n2++; if (d > 5000) L.n5++; if (d > 2000 && L.top.length < 30) L.top.push({ d, t: Math.round(e.startTime / 1000), ph: window.__CPM_PHASE ? String(window.__CPM_PHASE()) : '' }); } }).observe({ type: 'longtask', buffered: true }); } catch (e) {} }
  if (!localStorage.getItem('cpm-v3')) {
    localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Stress Player', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 1, week: 1, age: 19, ovr: 66, tutorialDone: true,
      club: { id: 'b04', n: 'FC Werkstadt', a: 'WRK', p: 74, c: '#dc2626', c2: '#111111', nat: '🇩🇪', lg: 'Deutsche Liga' },
      stats: { 'velocità': 66, tecnica: 65, fisico: 64, 'mentalità': 66, tiro: 68, passaggio: 65, dribbling: 67, posizionamento: 66 },
      form: 70, morale: 72, fatigue: 10, contract: { duration: 3, wage: 6000, expiresAtSeason: 4 } } }));
  }
}, PARTITE ? { __p1231: 1, glb: GLB } : GLB);
const cdp = await ctx.newCDPSession(page); if (RATE > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: RATE });
async function carica(prima) {
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, { timeout: 60000 });
  await sleep(1500);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 6000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 30000 });
  await sleep(800);
}
const ping = async (ms = 5000) => { const t = Date.now(); try { await Promise.race([page.evaluate(() => 1), new Promise((_, rj) => setTimeout(() => rj(new Error('timeout')), ms))]); return Date.now() - t; } catch (e) { return -1; } };
const snap = () => page.evaluate(() => { const C = window.__CPM_CAREER; if (!C) return null; try { const g = C.get(); return { season: g.season, week: g.week, ovr: g.ovr, matches: g.matches, bank: g.bank, standingsN: g.standingsN }; } catch (e) { return null; } }).catch(() => null);
const ident = () => page.evaluate(() => { try { const p = window.__CPM_CAREER.snapshot(); return { name: p.name, club: p.club && p.club.id, season: p.season, week: p.week, goals: p.goals, ovr: p.ovr }; } catch (e) { return null; } }).catch(() => null);
async function memoria(label) {
  await page.evaluate(async () => { for (let i = 0; i < 2; i++) { window.gc(); await new Promise(r => setTimeout(r, 150)); } }).catch(() => {});
  const m = await page.evaluate(() => ({ heapMB: Math.round(performance.memory.usedJSHeapSize / 1e6), dom: document.getElementsByTagName('*').length, canv: document.getElementsByTagName('canvas').length })).catch(() => null);
  const c = { t: Math.round((Date.now() - T0) / 1000), label, ...m, ...(await snap()) }; R.campioni.push(c); console.log('CAMPIONE', JSON.stringify(c)); return c;
}
const cont = k => { R.azioni[k] = (R.azioni[k] || 0) + 1; };
const NO = /ritir|elimina|cancella|reset|azzera|nuova carriera|esci|menu principale|^home$/i;
async function monkey(n) {
  for (let i = 0; i < n; i++) {
    const t = await page.evaluate(no => {
      const re = new RegExp(no, 'i'); const els = [...document.querySelectorAll('button,[role=button],[data-tab],nav *')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 8 && r.height > 8 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth && getComputedStyle(e).visibility !== 'hidden' && e.offsetParent !== null && !re.test((e.textContent || '').trim().slice(0, 40)); });
      if (!els.length) return null; const e = els[Math.floor(Math.random() * els.length)], r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, tx: (e.textContent || '').trim().slice(0, 24) };
    }, NO.source).catch(() => null);
    if (!t) break;
    ctxLabel = 'tocco:' + t.tx; await page.mouse.click(t.x, t.y).catch(() => {}); if (rnd() < 0.35) await page.mouse.click(t.x, t.y).catch(() => {}); /* doppio tocco */
    await sleep(rnd() < 0.5 ? 0 : 40 + Math.floor(rnd() * 120));
  }
}
async function ripresa() {
  await cdp.send('Page.setWebLifecycleState', { state: 'frozen' }); await sleep(3000); await cdp.send('Page.setWebLifecycleState', { state: 'active' });
  const t = await ping(8000); if (t < 0 || t > 3000) nota('lenti', { ctx: 'ripresa', ms: t });
}
async function partita(giocata) {
  const ok = await page.evaluate(() => { try { return window.__CPM_CAREER.playMatch(); } catch (e) { return 'error:' + e.message; } }).catch(e => 'error:' + e.message);
  if (ok === 'opening') { await page.evaluate(() => window.__CPM_CAREER.resolveOpening()).catch(() => {}); return 'no:opening'; }
  if (ok !== true) return 'no:' + ok;
  await sleep(1200);
  const on = await page.evaluate(() => typeof window.__CPM_AUTOPLAY === 'function' ? (window.__CPM_AUTOPLAY(true, { seed: 7, policy: 'seeded', tickMs: 300 }), true) : false).catch(() => false);
  if (!on) return 'noautoplay';
  const t0 = Date.now(); let ph = null, tPlay = null;
  if (PARTITE) { while (Date.now() - t0 < 240000) { const f = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null); if (f && f !== 'matchday' && f !== 'formations' && f !== 'walkout' && f !== 'loading') { tPlay = Date.now() - t0; break; } if ((await ping(6000)) < 0) { nota('blocchi', { ctx: 'avvio-partita', fase: f }); break; } await sleep(250); }
    if (tPlay == null) nota('blocchi', { ctx: 'partita-mai-partita-240s' }); }
  while (Date.now() - t0 < 240000) { await sleep(1500); ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null); if (ph === 'ended' || ph === 'ceremony') break; if ((await ping(6000)) < 0) { nota('blocchi', { ctx: 'in-partita', fase: ph }); break; } }
  if (ph !== 'ended' && ph !== 'ceremony') nota('blocchi', { ctx: 'partita-non-finita-240s', fase: ph });
  /* gli agganci di collaudo __CPM della partita finita trattengono la scena 3D (misurato dal thread «molte partite»: +200 MB a partita con, 282->305 MB in 11 partite senza):
     si tolgono subito, come CPM_PULISCI_OGNI275 di memoria-275. Si salvano solo quelli che servono alla sonda. CPM_AGGANCI=1 li lascia (misura vecchia). */
  const cache703 = PARTITE ? await page.evaluate(() => ({ c703: window.__CPM_C703 ? { lette: window.__CPM_C703.lette, scritte: window.__CPM_C703.scritte, neg: window.__CPM_C703.neg | 0 } : null, t1072: window.__CPM_T1072 ? { ms: Math.round(window.__CPM_T1072.ms), n: window.__CPM_T1072.n } : null, ls: (() => { let n = 0, b = 0; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^cpm-t703/.test(k)) { n++; b += (localStorage.getItem(k) || '').length; } } return { n, kb: Math.round(b / 1024) }; })() })).catch(() => null) : null;
  if (!process.env.CPM_AGGANCI) await page.evaluate(() => { for (const k of Object.getOwnPropertyNames(window)) if (/^__CPM/.test(k) && !/^__CPM_(CAREER|GLB|PRESENT|PHASE|AUTOPLAY|SIM_NAT|COMEVERO703)$/.test(k)) { try { window[k] = null; delete window[k]; } catch (e) {} } }).catch(() => {});
  for (let k = 0; k < 10; k++) { const sc = await page.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null); const x = bs.find(b => /Continua|Prossimo|Chiudi|Torna|Ok\b|Avanti/i.test(b.textContent || '')); if (x) { x.click(); return true; } return false; }).catch(() => false); await sleep(900); const p2 = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null); if (!sc || (p2 !== 'ended' && p2 !== 'ceremony')) break; }
  if (PARTITE) { await sleep(1500); const lt = await page.evaluate(() => { const L = window.__LT1231 || {}; const r = { max: L.max || 0, n2: L.n2 || 0, n5: L.n5 || 0, top: (L.top || []).slice() }; if (window.__LT1231) window.__LT1231 = { max: 0, n2: 0, n5: 0, top: [] }; return r; }).catch(() => null);
    const m = await memoria('partita' + (R.partite.length + 1)); const v = { n: R.partite.length + 1, avvioS: tPlay == null ? null : +(tPlay / 1000).toFixed(1), totaleS: Math.round((Date.now() - t0) / 1000), fine: ph, cache703, heapMB: m.heapMB, dom: m.dom, canv: m.canv, lt };
    R.partite.push(v); console.log('PARTITA', JSON.stringify(v).slice(0, 400)); }
  return ph;
}
const T0 = Date.now(); const FINE = T0 + MIN * 60000;
await carica(); await memoria('avvio');
if (PARTITE) { let tent = 0; ctxLabel = 'partite';
  while (R.partite.length < NPART && Date.now() < FINE && tent < NPART * 6) { tent++;
    const e = await partita(); cont('partita:' + String(e).slice(0, 20));
    if (/^no/.test(String(e))) { for (let i = 0; i < 2; i++) { const x = await page.evaluate(() => window.__CPM_CAREER.step()).catch(e => 'error:' + e.message);
        if (x === 'seasonEnd') { await page.evaluate(() => window.__CPM_CAREER.startNewSeason()).catch(() => {}); R.stagioni++; await sleep(500); }
        else if (typeof x === 'string' && x.startsWith('blocked:')) await page.evaluate(() => window.__CPM_CAREER.clearTournaments()).catch(() => {});
        await page.evaluate(() => window.__CPM_CAREER.dismiss()).catch(() => {}); } }
    if ((await ping(6000)) < 0) { nota('blocchi', { ctx: 'PAGINA NON RISPONDE fra le partite' }); break; } }
  const av = R.partite.map(p => p.avvioS).filter(x => x != null), hp = R.partite.map(p => p.heapMB);
  R.sintesiPartite = { giocate: R.partite.length, avvioMedS: av.length ? +(av.reduce((a, b) => a + b, 0) / av.length).toFixed(1) : null, avvioMaxS: av.length ? Math.max(...av) : null,
    compitoMaxMs: Math.max(0, ...R.partite.map(p => p.lt ? p.lt.max : 0)), compiti2s: R.partite.reduce((a, p) => a + (p.lt ? p.lt.n2 : 0), 0), compiti5s: R.partite.reduce((a, p) => a + (p.lt ? p.lt.n5 : 0), 0),
    heapPrima: hp[0], heapUltima: hp[hp.length - 1], heapMax: Math.max(...hp), blocchi: R.blocchi.length, pageerror: R.pageerror.length };
  console.log('\nSINTESI-PARTITE', JSON.stringify(R.sintesiPartite)); }

let it = 0, ultimoProg = Date.now(), prev = await snap(), fermo = 0, nextMem = Date.now() + 45000;
while (!PARTITE && Date.now() < FINE) {
  it++; let r = rnd(); if (LUNGO) r = r < 0.72 ? r * 0.34 / 0.72 : 0.34 + (r - 0.72) / 0.28 * 0.66; /* 72% step, il resto come prima */ const t0 = Date.now();
  let az; ctxLabel = 'it' + it;
  try {
    if (r < 0.34) { az = 'step'; const n = 1 + Math.floor(rnd() * 6); for (let i = 0; i < n; i++) { ctxLabel = 'step'; const x = await page.evaluate(() => { const C = window.__CPM_CAREER; const res = C.step(); return res; }).catch(e => 'error:' + e.message);
        if (x === 'seasonEnd') { await page.evaluate(() => window.__CPM_CAREER.startNewSeason()).catch(() => {}); R.stagioni++; await sleep(500); await page.evaluate(() => window.__CPM_CAREER.dismiss()).catch(() => {}); }
        else if (typeof x === 'string' && x.startsWith('blocked:')) await page.evaluate(() => window.__CPM_CAREER.clearTournaments()).catch(() => {});
        else if (typeof x === 'string' && x.startsWith('error:')) { nota('errori', { ctx: 'step', m: x }); break; }
        if (rnd() < 0.6) await page.evaluate(() => window.__CPM_CAREER.dismiss()).catch(() => {}); } }
    else if (r < 0.66) { az = 'monkey'; await monkey(4 + Math.floor(rnd() * 14)); }
    else if (r < 0.76) { az = 'tab'; for (const tb of ['dashboard', 'calendar', 'standings', 'training', 'profile', 'dashboard']) { ctxLabel = 'tab:' + tb; await page.evaluate(t => window.__CPM_CAREER.goTab(t), tb).catch(() => {}); await sleep(rnd() < 0.5 ? 0 : 80); } }
    else if (r < 0.84 && !LUNGO) { az = 'partita'; ctxLabel = 'partita'; const e = await partita(); if (/^no/.test(String(e))) az = 'partita-non-avviata:' + String(e).slice(3, 30); }
    else if (r < 0.90) { az = 'background'; ctxLabel = 'background'; await ripresa(); }
    else if (r < 0.95) { az = 'ricarica'; ctxLabel = 'ricarica'; const a = await ident(); await sleep(700); await carica(); const d = await ident();
      const ok = a && d && a.name === d.name && a.club === d.club && (d.season > a.season || (d.season === a.season && d.week >= a.week - 0)) ; nota('ricariche', { prima: a, dopo: d, ok: !!ok }); if (!ok) nota('blocchi', { ctx: 'salvataggio-diverso', a, d }); }
    else { az = 'dismiss'; await page.evaluate(() => window.__CPM_CAREER.dismiss()).catch(() => {}); }
  } catch (e) { nota('blocchi', { ctx: 'eccezione-sonda:' + az, m: String(e.message).slice(0, 160) }); }
  cont(az);
  const dt = Date.now() - t0; const p = await ping(6000);
  if (p < 0) { nota('blocchi', { ctx: 'PAGINA NON RISPONDE dopo ' + az, it }); await page.screenshot({ path: new URL('blocco-' + it + '.png', SHOT).pathname }).catch(() => {}); await sleep(3000); if ((await ping(8000)) < 0) { try { await carica(); } catch (e) { nota('blocchi', { ctx: 'ricarica-fallita', m: String(e.message).slice(0, 100) }); break; } } }
  else if (dt > 20000 && az !== 'partita' && az !== 'ricarica') nota('lenti', { az, ms: dt, it });
  const sn = await snap();
  if (sn && prev && (sn.season !== prev.season || sn.week !== prev.week || sn.matches !== prev.matches)) { ultimoProg = Date.now(); fermo = 0; }
  else if (az === 'step' || az === 'partita') { fermo++; if (fermo >= 8) { nota('blocchi', { ctx: 'nessun progresso dopo 8 gesti di avanzamento', sn }); await page.screenshot({ path: new URL('fermo-' + it + '.png', SHOT).pathname }).catch(() => {}); fermo = 0; await page.evaluate(() => window.__CPM_CAREER.dismiss()).catch(() => {}); } }
  if (sn) prev = sn;
  if (Date.now() > nextMem) { await memoria('it' + it); nextMem = Date.now() + 60000; }
  if (R.pageerror.length > 30) break;
}
await memoria('fine'); R.meta.iterazioni = it; R.meta.durataS = Math.round((Date.now() - T0) / 1000);
const heaps = R.campioni.map(c => c.heapMB).filter(Boolean), doms = R.campioni.map(c => c.dom).filter(Boolean);
R.sintesi = { stagioni: R.stagioni, iterazioni: it, azioni: R.azioni, heapIniz: heaps[0], heapFine: heaps[heaps.length - 1], heapMax: Math.max(...heaps), domIniz: doms[0], domFine: doms[doms.length - 1], domMax: Math.max(...doms), pageerror: R.pageerror.length, errori: R.errori.length, blocchi: R.blocchi.length, lenti: R.lenti.length };
fs.writeFileSync(OUT, JSON.stringify(R, null, 1)); console.log('\nSINTESI', JSON.stringify(R.sintesi));
await b.close(); srv.close();
