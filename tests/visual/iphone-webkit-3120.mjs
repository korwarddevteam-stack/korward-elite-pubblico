#!/usr/bin/env node
/* [giro 3120 · prova iPhone] SONDA (non guardiano, non tocca il gioco): il gioco con WebKit, il motore di Safari, in un telefono iPhone simulato.
   Dice con QUALE motore ha ottenuto ogni risultato (WebKit di Playwright: su Linux = porta WebKitGTK, su macOS = WebKit di Safari desktop con
   emulazione iPhone; il simulatore iOS vero sta nel flusso a parte ios-simulatore-3120.yml).
   Passi: apertura+Home · salvataggio dopo ricarica e dopo chiusura (nuovo contesto con lo stesso storage) · scena 3D fuori campo (gala) ·
   partita (ingresso in campo, gioco fluido, highlight 3D) · audio (AudioContext dopo un tocco) · app in secondo piano e ritorno.
   La velocita' misurata qui NON vale per un telefono vero (software-GL, CPU del runner).
   Uso: CPM_DEVICE="iPhone 15" CPM_OUT=out/iphone-3120 node iphone-webkit-3120.mjs */
import fs from 'node:fs';
import { webkit, devices } from 'playwright';
import { startServer, installCdnRoutes, openMatch, matchPhase, sleep } from './lib/harness.mjs';

const DEV = process.env.CPM_DEVICE || 'iPhone 15';
const OUT = process.env.CPM_OUT || 'out/iphone-3120'; fs.mkdirSync(OUT, { recursive: true });
const slug = DEV.replace(/\W+/g, '-').toLowerCase();
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port;
const b = await webkit.launch();
const R = { meta: { dispositivo: DEV, motore: 'WebKit ' + b.version(), os: process.platform, data: new Date().toISOString(), nota: 'velocita\' del runner (GL software): non vale per un telefono vero' }, passi: {}, errori: [] };
const dev = devices[DEV]; if (!dev) { console.error('dispositivo sconosciuto: ' + DEV); process.exit(2); }
R.meta.viewport = dev.viewport; R.meta.dpr = dev.deviceScaleFactor;
const ok = (k, v) => { R.passi[k] = { esito: 'ok', ...v }; console.log('OK  ', k, JSON.stringify(v).slice(0, 200)); };
const ko = (k, e, v = {}) => { R.passi[k] = { esito: 'FALLITO', errore: String(e && e.message || e).split('\n')[0].slice(0, 300), ...v }; console.log('KO  ', k, R.passi[k].errore); };
const shot = (p, n) => p.screenshot({ path: `${OUT}/${slug}-${n}.png` }).catch(e => console.log('shot fallito', n, String(e.message).slice(0, 80)));
const agganciaErrori = (p, tag) => {
  p.on('pageerror', e => { if (R.errori.length < 60) R.errori.push({ tag, tipo: 'pageerror', m: String(e.message).slice(0, 240) }); });
  p.on('console', m => { if (m.type() === 'error') { const t = m.text().slice(0, 240); if (/Failed to load resource/.test(t) && /favicon/.test(t)) return; if (R.errori.length < 60) R.errori.push({ tag, tipo: 'console.error', m: t }); } });
  p.on('crash', () => R.errori.push({ tag, tipo: 'crash', m: 'la pagina e\' crollata (renderer)' }));
};
const spia = () => {
  /* registra gli AudioContext creati dal gioco e i loro stati */
  window.__acs = [];
  for (const k of ['AudioContext', 'webkitAudioContext']) { const A = window[k]; if (!A) continue;
    const W = function (...a) { const c = new A(...a); window.__acs.push(c); return c; }; W.prototype = A.prototype; try { window[k] = W; } catch (e) {} }
};
const nuovo = async (storage, extra) => {
  const ctx = await b.newContext({ ...dev, serviceWorkers: 'block', ...(storage ? { storageState: storage } : {}) });
  const p = await ctx.newPage(); await installCdnRoutes(p); await p.addInitScript(spia); if (extra) await p.addInitScript(extra.f, extra.a);
  agganciaErrori(p, slug); return { ctx, p };
};
const montato = p => p.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });

/* 1. apertura + Home (pagina vera, senza banco di prova, come la apre un giocatore) */
try {
  const { ctx, p } = await nuovo(); const t0 = Date.now();
  await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 90000 }); await montato(p); await sleep(1500);
  const caps = await p.evaluate(() => {
    const c = document.createElement('canvas'); const gl2 = !!c.getContext('webgl2'); const c2 = document.createElement('canvas'); const gl1 = !!c2.getContext('webgl');
    const d = document.createElement('div'); d.style.cssText = 'position:fixed;top:0;padding-top:env(safe-area-inset-top)'; document.body.appendChild(d); const pt = getComputedStyle(d).paddingTop; d.remove();
    return { webgl2: gl2, webgl1: gl1, audioCtx: !!(window.AudioContext || window.webkitAudioContext), serviceWorker: 'serviceWorker' in navigator, indexedDB: !!window.indexedDB, localStorage: (() => { try { localStorage.setItem('t', '1'); localStorage.removeItem('t'); return true; } catch (e) { return false; } })(),
      viewportMeta: (document.querySelector('meta[name=viewport]') || {}).content, safeAreaTopLetto: pt, innerW: innerWidth, innerH: innerHeight, scrollOrizzontale: document.documentElement.scrollWidth > innerWidth + 1, titolo: document.title };
  });
  await shot(p, '01-home'); ok('apertura-home', { msAlMontaggio: Date.now() - t0, ...caps });
  await ctx.close();
} catch (e) { ko('apertura-home', e); }

/* 2. salvataggio: carriera da salvataggio d'esempio → ricarica → chiusura e riapertura (stesso storage) */
let storage = null;
try {
  const { ctx, p } = await nuovo(null, { f: s => { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(s)); }, a: SAVE });
  const url = `http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
  const entra = async () => { await p.goto(url, { waitUntil: 'load', timeout: 90000 }); await montato(p); await sleep(1200);
    try { await p.getByText('Continua', { exact: false }).first().click({ timeout: 6000 }); } catch (e) {}
    await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1200);
    return p.evaluate(() => { const s = window.__CPM_CAREER.snapshot(); return { nome: s.name, stagione: s.season, settimana: s.week, ovr: s.ovr, club: s.club && s.club.n }; }); };
  const a = await entra(); await shot(p, '02-carriera');
  const dopoRicarica = await entra();
  storage = await ctx.storageState(); await ctx.close();
  const { ctx: c2, p: p2 } = await nuovo(storage); /* browser chiuso e riaperto con lo stesso storage */
  await p2.goto(url, { waitUntil: 'load', timeout: 90000 }); await montato(p2); await sleep(1200);
  try { await p2.getByText('Continua', { exact: false }).first().click({ timeout: 6000 }); } catch (e) {}
  await p2.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1000);
  const dopoChiusura = await p2.evaluate(() => { const s = window.__CPM_CAREER.snapshot(); return { nome: s.name, stagione: s.season, settimana: s.week, ovr: s.ovr, club: s.club && s.club.n }; });
  const uguali = JSON.stringify(a) === JSON.stringify(dopoRicarica) && JSON.stringify(a) === JSON.stringify(dopoChiusura);
  (uguali ? ok : (k, v) => ko(k, 'la carriera dopo ricarica/chiusura e\' diversa', v))('salvataggio', { prima: a, dopoRicarica, dopoChiusura });

  /* 3. scena 3D fuori campo (gala) sullo stesso storage */
  try {
    await p2.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} });
    await p2.evaluate(() => window.__CPM_CAREER.apriGala());
    await p2.waitForFunction(() => !!window.__CPM_GALAFOV137, null, { timeout: 120000 }); await sleep(3500);
    const r = await p2.evaluate(() => { const cs = [...document.querySelectorAll('canvas')]; return { canvas: cs.length, w: cs[0] && cs[0].width, h: cs[0] && cs[0].height, fov: window.__CPM_GALAFOV137.fov }; });
    await shot(p2, '03-scena3d-gala'); ok('scena-3d-fuori-campo', r);
  } catch (e) { await shot(p2, '03-scena3d-gala-ko'); ko('scena-3d-fuori-campo', e); }

  /* 6. app in secondo piano e ritorno (sulla stessa pagina viva) */
  try {
    const prima = await p2.evaluate(() => { const s = window.__CPM_CAREER.snapshot(); return { stagione: s.season, settimana: s.week }; });
    await p2.evaluate(() => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' }); Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
      document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new Event('pagehide')); });
    await sleep(4000);
    await p2.evaluate(() => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' }); Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
      document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })); });
    await sleep(2500);
    const dopo = await p2.evaluate(() => { const s = window.__CPM_CAREER.snapshot(); return { stagione: s.season, settimana: s.week, root: document.getElementById('root').children.length }; });
    await shot(p2, '06-ritorno-dal-secondo-piano');
    (prima.stagione === dopo.stagione && prima.settimana === dopo.settimana && dopo.root > 0 ? ok : (k, v) => ko(k, 'stato cambiato', v))('secondo-piano', { prima, dopo, nota: 'visibilitychange+pagehide/pageshow simulati: la sospensione vera di iOS (processo congelato) non e\' riproducibile qui' });
  } catch (e) { ko('secondo-piano', e); }
  await ctx.close().catch(() => {}); await c2.close().catch(() => {});
} catch (e) { ko('salvataggio', e); }

/* 4+5. partita vera: ingresso in campo, gioco fluido, highlight 3D, e audio dopo un tocco */
try {
  const { ctx, p } = await nuovo(null, { f: () => { window.__CPM_AUDIO402 = 1; }, a: null }); const t0 = Date.now(); /* sotto ?cpmtest=1 l'audio e' muto per costruzione: __CPM_AUDIO402 lo accende */
  await openMatch(p, port, { skipLoadAll: true });
  await shot(p, '04-partita-aperta');
  const visti = new Set(); let minuto0 = null, minuto1 = null, hl = false; const fine = Date.now() + 240000;
  while (Date.now() < fine) {
    const ph = await matchPhase(p); if (ph && !visti.has(ph)) { visti.add(ph); await shot(p, '04-fase-' + ph); }
    const m = await p.evaluate(() => (window.__CPM_CLOCK ? window.__CPM_CLOCK() : null)).catch(() => null);
    if (ph === 'playing' && minuto0 == null && m != null) minuto0 = { m, t: Date.now() };
    if (m != null && minuto0 && m > minuto0.m) minuto1 = { m, t: Date.now() };
    if (ph && /^hl_(choose|result)$/.test(ph)) { hl = true; await sleep(1500); await shot(p, '05-highlight-3d'); break; }
    await sleep(700);
  }
  const canv = await p.evaluate(() => [...document.querySelectorAll('canvas')].map(c => ({ w: c.width, h: c.height })).slice(0, 3)).catch(() => []);
  const r = { fasiViste: [...visti], highlight3D: hl, minutoIniziale: minuto0 && minuto0.m, minutoFinale: minuto1 && minuto1.m, secondiPerMinutoDiGioco: (minuto0 && minuto1 && minuto1.m > minuto0.m) ? +(((minuto1.t - minuto0.t) / 1000) / (minuto1.m - minuto0.m)).toFixed(2) : null, canvas: canv, secondiTotali: Math.round((Date.now() - t0) / 1000) };
  (hl && minuto1 ? ok : (k, v) => ko(k, hl ? 'il clock non e\' avanzato' : 'nessun highlight 3D entro 240 s', v))('partita', r);
  /* audio: un tocco sullo schermo, poi stato dei contesti audio */
  await p.touchscreen.tap(Math.round(dev.viewport.width / 2), Math.round(dev.viewport.height / 2)).catch(() => {}); await sleep(1500);
  const au = await p.evaluate(() => ({ creati: (window.__acs || []).length, stati: (window.__acs || []).map(c => c.state), sampleRate: (window.__acs || [])[0] && window.__acs[0].sampleRate }));
  (au.creati > 0 ? ok : (k, v) => ko(k, 'nessun AudioContext creato dopo il tocco', v))('audio', { ...au, nota: 'in WebKit senza altoparlante si vede solo se il contesto parte (running): l\'ascolto vero va fatto su un telefono' });
  await ctx.close();
} catch (e) { ko('partita', e); }

await b.close(); srv.close();
R.riepilogo = Object.fromEntries(Object.entries(R.passi).map(([k, v]) => [k, v.esito]));
fs.writeFileSync(`${OUT}/${slug}-risultati.json`, JSON.stringify(R, null, 1));
console.log('\nRIEPILOGO', DEV, JSON.stringify(R.riepilogo), 'errori di pagina:', R.errori.length);
process.exit(0);
