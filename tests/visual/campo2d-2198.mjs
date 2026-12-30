#!/usr/bin/env node
/* [giro 2198 · PO-2425] GUARDIANO: NEL GIOCO FLUIDO IL CAMPO 2D NON MISURA LA TELA A OGNI DISEGNO.
   Causa: disegna939 (src/15) leggeva cv.clientWidth/clientHeight a ogni disegno (30 al secondo) e, col DOM della partita che cambia,
   ogni lettura faceva un layout sincrono in piu'; nello stesso giro il testimone __CPM_CAMPO19 (due getBoundingClientRect e una ricerca
   nel DOM) girava anche nel gioco vero. Ora le misure arrivano dal ResizeObserver della tela e il testimone solo sul banco.
   Partita VERA (pagina senza ?cpmtest=1, tocchi veri come prova-vera-1949), gioco fluido, CPU x4. Nella stessa pagina, finestre alternate:
   A) letture di clientWidth/clientHeight della tela del campo per disegno: verde < 0,05, rosso (__CPM_NO_G2198) >= 0,9;
      e il testimone __CPM_CAMPO19 non si scrive col verde, si scrive col rosso;
   B) la finestra cambia misura tre volte: due fotogrammi dopo la tela ha gia' le misure nuove (larghezza e altezza = misura CSS x dpr),
      come quando si leggeva a ogni disegno.
   Uso: cd tests/visual && npm run campo2d-2198. Braccio rosso dentro la stessa corsa. */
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
    inPartita = await page.evaluate(() => { const tx = document.body.innerText; return !!document.querySelector('canvas[data-cpm=campo2d]') && /\b\d{1,2}'/.test(tx); });/* [giro 3943] il segno della partita e' la tela del campo, non la parola «possesso»: nei primi minuti la riga non c'e' piu' */
    if (inPartita) break;
    /* [giro 3943] un foglio dal basso (il capitano, un impulso, una lettera…) copre la Home e «Gioca» sotto non riceve niente: si risponde al foglio.
       Si riconosce da cio' che sta davvero sopra al centro in basso dello schermo, senza elenchi di testi da aggiornare */
    const foglio = await page.evaluate(() => { let e = document.elementFromPoint(innerWidth / 2, innerHeight - 40), f = null; while (e && e !== document.body) { const c = getComputedStyle(e), q = e.getBoundingClientRect(); if (c.position === 'fixed' && q.width >= innerWidth - 2 && q.height >= innerHeight - 2) { f = e; break; } e = e.parentElement; }
      if (!f || f.querySelector('canvas')) return null; const bt = [...f.querySelectorAll('button')].filter(b => b.offsetParent !== null && !b.disabled).pop(); if (!bt) return null; const t = (bt.textContent || '').trim(); if (/Gioca|Ingresso|Continua|campo/i.test(t)) return null; bt.click(); return 'foglio: ' + t.slice(0, 30); });
    if (foglio) { passi.push(foglio); await sleep(1200); continue; }
    let c = null; for (const re of [/^🤐|^Ignoro/, /^⚽ Gioca/, /^Continua/, /Gioca la partita/, /Ingresso in campo/, /Salta l'ingresso|Salta ingresso/, /⚡ Vivi la Settimana/, /^(Avanti|Ho capito|Chiudi|Prosegui|Conferma|Inizia|OK|Ok)/]) { c = await clic(re); if (c) break; }
    if (c) passi.push(c); await sleep(1200);
  }
  if (!inPartita) { const testo = await page.evaluate(() => document.body.innerText.slice(0, 300)); await ctx.close(); return { inPartita, passi, testo }; }
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await page.evaluate(() => { window.__CPM_R939 = { n: 0, ms: 0 }; window.__L2198 = 0; const cv = document.querySelector('canvas[data-cpm=campo2d], [data-cpm=campo2d] canvas');
    for (const p of ['clientWidth', 'clientHeight']) { const d = Object.getOwnPropertyDescriptor(Element.prototype, p); Object.defineProperty(HTMLCanvasElement.prototype, p, { configurable: true, get() { if (this.__c2198) window.__L2198++; return d.get.call(this); } }); } });
  const marca = await page.evaluate(() => { const c = document.querySelector('canvas[data-cpm=campo2d]'); if (c) c.__c2198 = true; return !!c; });
  const fin = async (rosso) => { await page.evaluate(() => { const c = document.querySelector('canvas[data-cpm=campo2d]'); if (c) c.__c2198 = true; }); await page.evaluate(r => { window.__CPM_NO_G2198 = r ? 1 : 0; delete window.__CPM_CAMPO19; }, rosso); await sleep(400);
    const a = await page.evaluate(() => ({ n: window.__CPM_R939.n, l: window.__L2198 })); await sleep(3000);
    const b2 = await page.evaluate(() => ({ n: window.__CPM_R939.n, l: window.__L2198, t: !!window.__CPM_CAMPO19, gioco: !!document.querySelector('canvas[data-cpm=campo2d]') && !document.querySelector('[data-cpm=scelta-v2] button, [data-cpm=scelte] button') }));
    return { disegni: b2.n - a.n, letture: b2.l - a.l, testimone: b2.t, gioco: b2.gioco }; };
  const V = [], Rr = []; for (let w = 0; w < 6; w++) { const x = await fin(w % 2 === 1); if (!x.gioco) { await page.evaluate(() => { const q = document.querySelector('[data-cpm=scelta-v2] button, [data-cpm=scelte] button'); q && q.click(); }); await sleep(2000); continue; } (w % 2 ? Rr : V).push(x); }
  await page.evaluate(() => { window.__CPM_NO_G2198 = 0; });
  const B = []; for (const vp of [{ width: 412, height: 800 }, { width: 380, height: 915 }, { width: 412, height: 915 }]) { let r = null;
    /* [giro 3060 PO-3287] dopo i sei tratti di A la partita puo' essere entrata in un'azione (scelta o scena 3D): la tela 2D allora non c'e' e la prova diceva
       «B» senza averla misurata. Si aspetta che il campo torni, rispondendo alla scelta, e si misura; se in tre volte non c'e' resta «tela non trovata» = rosso. */
    for (let g = 0; g < 3 && !r; g++) { const t1 = Date.now(); while (Date.now() - t1 < 60000 && !(await page.evaluate(() => !!document.querySelector('canvas[data-cpm=campo2d]')))) { await page.evaluate(() => { const q = document.querySelector('[data-cpm=scelta-v2] button, [data-cpm=scelte] button'); q && q.click(); }); await sleep(700); }
    await page.setViewportSize(vp);
    r = await page.evaluate(() => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(() => { const c = document.querySelector('canvas[data-cpm=campo2d]'); if (!c) return ok(null);
      const d = Math.min(2, window.devicePixelRatio || 1), w = Math.round(c.getBoundingClientRect().width), h = Math.round(c.getBoundingClientRect().height); ok({ tela: [c.width, c.height], css: [w, h], ok: Math.abs(c.width - w * d) <= d && Math.abs(c.height - h * d) <= d }); }))));
    }
    B.push(r); }
  await ctx.close(); return { inPartita, marca, V, Rr, B };
}
const r = await prova(); console.log(JSON.stringify(r));
let esito = false, motivo = '';
if (!r.inPartita || !r.marca) motivo = 'non giudicato: la partita non e\' partita';
else { const som = L => L.reduce((a, x) => ({ d: a.d + x.disegni, l: a.l + x.letture, t: a.t || x.testimone }), { d: 0, l: 0, t: false }); const v = som(r.V), x = som(r.Rr);
  const qv = v.l / Math.max(1, v.d), qr = x.l / Math.max(1, x.d);
  console.log(`A verde: ${v.d} disegni, ${v.l} letture (${qv.toFixed(2)} per disegno), testimone ${v.t ? 'scritto' : 'no'} · rosso: ${x.d} disegni, ${x.l} letture (${qr.toFixed(2)} per disegno), testimone ${x.t ? 'scritto' : 'no'}`);
  console.log('B misure dopo il cambio di finestra:', r.B.map(q => q ? `${q.tela.join('x')} per ${q.css.join('x')} ${q.ok ? 'ok' : 'NO'}` : 'tela non trovata').join(' · '));
  if (v.d < 30 || x.d < 30) motivo = `non giudicato: disegni ${v.d}/${x.d}`;
  else if (!(qv < 0.05 && !v.t)) motivo = 'A verde';
  else if (!(qr >= 0.9 && x.t)) motivo = 'A rosso: il guardiano non separa';
  else if (!r.B.every(q => q && q.ok)) motivo = 'B';
  else esito = true; }
console.log(esito ? '✅ PASS campo2d-2198: la tela del campo si misura solo quando cambia, misure giuste dopo il cambio di finestra' : '❌ FAIL campo2d-2198: ' + motivo);
await b.close(); srv.close(); process.exit(esito ? 0 : 1);
