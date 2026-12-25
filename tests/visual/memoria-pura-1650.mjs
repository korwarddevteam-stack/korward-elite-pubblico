#!/usr/bin/env node
/* [giro 1650] SONDA «PURA» — memoria di un giocatore vero. Niente ?cpmtest=1, niente interruttori di collaudo (nessun window.__CPM_* scritto dalla sonda):
   parte da un salvataggio pronto (localStorage, come quello di un giocatore che ha gia' giocato) e gioca N partite di fila TOCCANDO i tasti dello schermo.
   Per ogni partita legge: heap GREZZO (performance.memory, nessuna pulizia), heap dopo due GC (CDP, solo lettura) e quante proprieta' window.__CPM* sono vive.
   Uso: CPM_CHROME=/opt/pw-browsers/chromium CPM_PARTITE=3 node memoria-pura-1650.mjs   (CPM_GLB0=1 solo per provare in locale senza GPU: aggiunge ?glb=0) */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const N = +(process.env.CPM_PARTITE || 3), GLB0 = process.env.CPM_GLB0 === '1', MAXS = +(process.env.CPM_MAX_S || 900);
const save = (() => { const s = 70; return { name: 'Tester Puro', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 2, week: 2, age: 22, ovr: 70, tutorialDone: true, position: 'Attaccante',
  club: { id: 'milan', n: 'FC Milano Sempione', a: 'MSE', p: 78, c: '#dc2626', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': s, tecnica: s, fisico: s, 'mentalità': s, tiro: s + 2, passaggio: s, dribbling: s, posizionamento: s }, form: 72, morale: 72, fatigue: 10, coachTrust: 60,
  contract: { duration: 3, wage: 5000, expiresAtSeason: 4 }, campDone: true, presidentModalSeason: 2, jerseyNumSeason: 2, drawSeen: 2, mercatoSeen: 2, presentSeason: 2, estateSeason955: 2, seasonPledge: { season: 2 } }; })();
const srv = await startServer(); const port = srv.address().port;
const browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 });
await installCdnRoutes(page);
const errori = []; page.on('pageerror', e => { errori.push(String(e.message).slice(0, 160)); console.log('PAGEERROR', String(e.message).slice(0, 160)); });
page.on('console', m => { if (m.type() === 'error') { const t = m.text().slice(0, 200); if (!/BABEL|in-browser Babel|Failed to load resource/.test(t)) { errori.push('console: ' + t); console.log('CONSOLE-ERROR', t); } } });
await page.addInitScript((pl) => { try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: pl })); } catch (e) {} }, save);
const cdp = await page.context().newCDPSession(page);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html${GLB0 ? '?glb=0' : ''}`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, { timeout: 90000 });
await sleep(2500);
const agg = () => page.evaluate(() => Object.getOwnPropertyNames(window).filter(k => /^__CPM/.test(k)));
const a0 = await agg(); console.log('RIS agganci __CPM* all\'apertura:', a0.length, a0.slice(0, 10).join(','));
const leggi = async () => { const grezzo = await page.evaluate(() => Math.round(performance.memory.usedJSHeapSize / 1e6)); const n = (await agg()).length;
  await cdp.send('HeapProfiler.collectGarbage'); await cdp.send('HeapProfiler.collectGarbage');
  const gc = await page.evaluate(() => Math.round(performance.memory.usedJSHeapSize / 1e6)); const tele = await page.evaluate(() => document.getElementsByTagName('canvas').length);
  /* stessa lettura dopo 6 s e dopo 20 s (con due GC ogni volta): distingue un picco del momento da una scena non liberata */
  const dopo = async (ms) => { await sleep(ms); await cdp.send('HeapProfiler.collectGarbage'); await cdp.send('HeapProfiler.collectGarbage'); return page.evaluate(() => Math.round(performance.memory.usedJSHeapSize / 1e6)); };
  const gc6 = await dopo(6000), gc20 = await dopo(14000); return { grezzo, gc, gc6, gc20, agganci: n, tele }; };
const bottoni = () => page.evaluate(() => [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null && !b.disabled).map(b => b.innerText.replace(/\s+/g, ' ').trim().slice(0, 40)).filter(Boolean));
const clic = async (re) => {
  const t = await page.evaluate((src) => { document.querySelectorAll('[data-pura]').forEach(e => e.removeAttribute('data-pura')); const r = new RegExp(src, 'i'); const b = [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null && !b.disabled).find(b => r.test(b.innerText.replace(/\s+/g, ' ').trim())); if (!b) return null; b.setAttribute('data-pura', '1'); return b.innerText.replace(/\s+/g, ' ').trim().slice(0, 30); }, re.source);
  if (!t) return null;
  try { await page.click('[data-pura="1"]', { timeout: 4000 }); }
  catch (e) { /* qualcosa copre il tasto (un foglio, un avviso): un giocatore lo chiude col suo tasto */
    const chiuso = await page.evaluate(() => { const b = document.querySelector('[data-pura="1"]'); if (!b) return null; const q = b.getBoundingClientRect(); let x = document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2); while (x && x !== document.body) { const bs = [...x.querySelectorAll('button')].filter(k => k.offsetParent !== null && !k.disabled && k !== b); if (bs.length) { const k = bs.find(k => /salta|chiudi|ok$|ho capito|continua|avanti|✕|×|^x$/i.test(k.innerText.trim())) || bs[bs.length - 1]; k.setAttribute('data-pura2', '1'); return k.innerText.replace(/\s+/g, ' ').trim().slice(0, 30) || '(icona)'; } x = x.parentElement; } return null; });
    if (process.env.CPM_VERBOSO) console.log('COPERTO', t, '-> chiudo con', chiuso);
    if (chiuso) { try { await page.click('[data-pura2="1"]', { timeout: 3000 }); } catch (e2) { await page.evaluate(() => document.querySelector('[data-pura2="1"]')?.click()); } await page.evaluate(() => document.querySelectorAll('[data-pura2]').forEach(e => e.removeAttribute('data-pura2'))); }
    else { await page.evaluate(() => document.querySelector('[data-pura="1"]')?.click()); }
  }
  return t;
};
const fase = () => page.evaluate(() => { try { return window.__CPM_PHASE ? window.__CPM_PHASE() : null; } catch (e) { return null; } }); /* SOLA LETTURA: non scrive nulla */
const t0 = Date.now(); let fatte = 0, inPartita = false; const righe = [];
const NO = /home|indietro|elimina|opzioni|menu|salva|importa|crediti|intro|annulla|chiudi|salta/i;
while (fatte < N && (Date.now() - t0) / 1000 < MAXS) {
  const bt = await bottoni(); const testo = bt.join('|');
  if (/STATISTICHE|PAGELLE|Salta l.attesa|INGRESSO IN CAMPO/.test(testo)) inPartita = true;
  if (inPartita && /TORNA ALLA HOME|CLASSIFICA ›/.test(testo)) { inPartita = false; fatte++; await sleep(1500); const m = await leggi(); righe.push(m); console.log('PARTITA', fatte, JSON.stringify(m), 'a', Math.round((Date.now() - t0) / 1000), 's'); if (fatte >= N) break; }
  let toccato = null;
  if (inPartita && /SCEGLI|Piano del mister|PIANO DEL MIST|Più rischiosa|Studio il loro/i.test(testo) || (inPartita && bt.some(b => /^[1-4] |^[🎯💥🏃⚽🛡️]/u.test(b)))) {
    toccato = await page.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null && !b.disabled); const b = bs.find(b => /^[1-4] |^[🎯💥🏃⚽🛡]/u.test(b.innerText.trim())); if (b) { b.click(); return b.innerText.replace(/\s+/g, ' ').slice(0, 30); } return null; });
  }
  if (!toccato) {
    const ordine = [/Accetto/, /^(.{0,6})(Vai in sala stampa)/, /Avvia Stagione/, /Si parte/, /GIOCA LA PARTITA/, /^(.{0,3})GIOCA VS/, /INIZIA LA TUA STORIA|Inizia il provino|Inizia la partita|Entra in campo|Scendi in campo/, /^CONTINUA|^AVANTI ›|Salta l.ingresso|Prosegui|Ho capito|OK$|Chiudi|Vai al/, /TORNA ALLA HOME/, /^Rifiuta|Ci penso/, /Vivi la Settimana/];
    for (const re of ordine) { toccato = await clic(re); if (toccato) break; }
  }
  if (process.env.CPM_VERBOSO) { const b = (await bottoni()).join('|').slice(0, 170); if (b !== globalThis.__ult) { globalThis.__ult = b; console.log('BTN', Math.round((Date.now() - t0) / 1000), b); } }
  if (toccato && process.env.CPM_VERBOSO) console.log('TOCCO', Math.round((Date.now() - t0) / 1000), toccato);
  await sleep(1200);
}
console.log('TABELLA n | grezzo | GC subito | GC +6s | GC +20s | agganci __CPM* | tele'); righe.forEach((r, i) => console.log(`${i + 1} | ${r.grezzo} | ${r.gc} | ${r.gc6} | ${r.gc20} | ${r.agganci} | ${r.tele}`));
console.log('ERRORI', errori.length, errori.slice(0, 3).join(' || '));
console.log(fatte >= N ? 'ESITO: partite giocate ' + fatte : 'ESITO: NON GIUDICATO (partite ' + fatte + '/' + N + ')');
await browser.close(); srv.close(); process.exit(fatte >= N ? 0 : 2);
