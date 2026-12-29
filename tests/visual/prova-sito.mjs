#!/usr/bin/env node
/* [giro 1199 · PO-1425] PROVA DEL SITO PRIMA DI OGNI PUBBLICAZIONE (coordinatore 22/12 00:41, dopo «Rimane bloccato» di Antonio: la partita
   ferma al 95% nell'ingresso in campo per il bambino mascotte, uscita col 7.999.523 senza che nessun controllo la fermasse).
   Rete del telefono emulata: i file pesanti passano da un tubo a banda condivisa (CPM_KBS, default 2000 KB/s; 0 = rete locale).
   Gira sulla BUILD DEL SITO (dist-web/, `node tools/build-dist.mjs --web`, la stessa cartella che il deploy pubblica; CPM_SITO_DIR per
   un'altra, es. _site), non sul sorgente. Telefono emulato 412x816 col tocco, cache vuota, service worker bloccato, CPU rallentata x2.
   Apre una carriera dal salvataggio di prova e gioca due partite:
     intera   «Vedi le formazioni» → formazioni → INGRESSO IN CAMPO completo → partita → primo momento saliente risolto;
     salienti «Gioca solo i momenti salienti» → primo momento saliente in 3D risolto.
   ROSSO se:
     (1) un velo di caricamento (attesa dei giocatori, attesa della scena, o un riquadro «Caricamento») resta a schermo piu' di VELO s di fila;
     (2) la partita non arriva al primo momento saliente risolto entro TMAX s (bloccata altrove, senza velo);
     (3) DUE SCHERMATE SI SOVRAPPONGONO: due strati a tutto schermo, uno non dentro l'altro, entrambi con testo e visibili all'utente nello
         stesso punto (pila di elementsFromPoint su 9 punti: sotto uno strato opaco non si vede niente) per piu' di SOVR s di fila (default 3:
         le dissolvenze fra due schermate durano meno di un secondo e non contano; misurato sulla 7.999.524 l'unico episodio e' il passaggio
         ingresso → campo 2D, sotto il secondo);
         limite dichiarato: elementsFromPoint non vede gli strati con pointer-events:none;
     (4) errori di pagina.
   Ganci di collaudo: ?cpmtest=1 (fase della partita, avvio della partita dal salvataggio, risoluzione della scelta). Nessuna rete esterna.
   Prova del rosso (CPM_PROVA_ROSSO=1): __CPM_NO_G1200 + __CPM_NO_G1200B = il gioco della 7.999.523, la partita intera DEVE cadere su (1);
   e uno strato finto semitrasparente con testo sopra la partita DEVE cadere su (3) (il metro delle sovrapposizioni vede davvero).
   [giro 2353 · PO-2580] IL VELO SI MISURA DENTRO LA PAGINA. Sotto il velo dell'ingresso la pagina e' occupata (corpi, programmi
   grafici, prime trame): il campione successivo della prova arrivava 28-33 s dopo, a velo gia' tolto, e un velo di 17-27 s veniva
   scritto «velo massimo 0 s» (misurato il 25/12 su 7.999.703 e 704, 3 passate ciascuna). Ora un registro in pagina (un controllo a
   ogni fotogramma, tempi di performance.now) segna apertura e chiusura di ogni velo, e la durata vera vale per veloMax e per il
   limite VELO; e un velo visto da un campione ma durato 0 s rende la prova rossa (strumento cieco). Rosso CPM_NO_G2353=1 (solo il
   campionamento di prima). Guardiano `npm run velo-2353`.
   Uso: node prova-sito.mjs   (CPM_SITO_DIR=<cartella> per non ricostruire; CPM_PARTITE=intera|salienti per una sola) */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { launchBrowser, sleep } = await import('./lib/harness.mjs');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const ROSSO = process.env.CPM_PROVA_ROSSO === '1';
const KBS = +(process.env.CPM_KBS || 2000), LAT = +(process.env.CPM_LAT || 80);/* rete del telefono: 2000 KB/s = 16 Mbit/s, un 4G discreto */
const VELO = +(process.env.CPM_VELO || 45), SOVR = +(process.env.CPM_SOVR || 3), TMAX = +(process.env.CPM_TMAX || 240), CPU = +(process.env.CPM_CPU || 2);
const PARTITE = (process.env.CPM_PARTITE || 'intera,salienti').split(',');
const G2920 = process.env.CPM_G2920 === '1';/* [giro 2920 · PO-3147] giudica anche la prova rimandata degli oggetti nascosti (vuole __CPM_COMEVERO703 e __CPM_W720 in CPM_FLAGS) */
const DIR = path.resolve(ROOT, process.env.CPM_SITO_DIR || 'dist-web');
if (!process.env.CPM_SITO_DIR) execFileSync('node', [path.join(ROOT, 'tools/build-dist.mjs'), '--web'], { stdio: 'ignore' });
if (!fs.existsSync(path.join(DIR, 'index.html'))) { console.log(`❌ prova-sito NON GIUDICATA: manca ${DIR}/index.html`); process.exit(2); }
const versione = (() => { try { return JSON.parse(fs.readFileSync(path.join(DIR, 'version.json'), 'utf8')).versione; } catch (e) { return '?'; } })();

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.glb': 'model/gltf-binary', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent((req.url || '/').split('?')[0]); if (p === '/' || p === '/CARRIER-MANAGER-AV.html') p = '/index.html';
  const fp = path.join(DIR, p); if (!fp.startsWith(DIR)) { res.writeHead(403); return res.end(); }
  fs.readFile(fp, (e, d) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'content-type': MIME[path.extname(fp).toLowerCase()] || 'application/octet-stream' }); res.end(d); });
});
await new Promise(r => srv.listen(0, r)); const port = srv.address().port;
const SAVE = fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url), 'utf8');
const FOTO = path.join(ROOT, 'tests/visual/out/prova-sito'); fs.mkdirSync(FOTO, { recursive: true });
const browser = await launchBrowser();

/* lo stato dello schermo in un istante: fase, veli di caricamento, strati a tutto schermo visibili insieme */
const STATO = () => {
  const W = innerWidth, H = innerHeight, vis = e => { for (let x = e; x && x !== document.body; x = x.parentElement) { const c = getComputedStyle(x); if (c.display === 'none' || c.visibility === 'hidden' || +c.opacity < 0.05) return false; } return true; };
  const alfa = c => { const m = /rgba?\(([^)]+)\)/.exec(c); if (!m) return 0; const v = m[1].split(',').map(s => parseFloat(s)); return v.length > 3 ? v[3] : 1; };
  /* (1) veli: le due attese del gioco, e qualunque riquadro visibile che dica «caricamento» */
  const veli = [...document.querySelectorAll('[data-cpm="attesa196"],[data-cpm="attesa233"]')].filter(vis).map(e => e.getAttribute('data-cpm'));
  if (!veli.length) { const t = [...document.querySelectorAll('div,p,span,h1,h2,h3')].find(e => e.children.length === 0 && /caricamento/i.test(e.textContent || '') && vis(e) && e.getBoundingClientRect().width > 0); if (t) veli.push('testo:' + t.textContent.trim().slice(0, 40)); }
  /* (3) strati a tutto schermo (>= 85% di larghezza e altezza), posizionati, uno non dentro l'altro */
  const grandi = [...document.querySelectorAll('body *')].filter(e => { const c = getComputedStyle(e); if (c.position !== 'fixed' && c.position !== 'absolute') return false; const r = e.getBoundingClientRect(); return r.width >= 0.85 * W && r.height >= 0.85 * H && vis(e); });
  const strati = grandi.filter(e => !grandi.some(o => o !== e && o.contains(e)));
  const di = el => strati.findIndex(s => s.contains(el));
  const insieme = new Set(); let punto = null;
  for (const fx of [0.2, 0.5, 0.8]) for (const fy of [0.2, 0.5, 0.8]) {
    const pila = document.elementsFromPoint(fx * W, fy * H), visti = new Set();
    for (const el of pila) { const k = di(el); const c = getComputedStyle(el);
      if (k >= 0) visti.add(k);
      if (alfa(c.backgroundColor) >= 0.95 || el.tagName === 'CANVAS' || el.tagName === 'IMG') break; }/* sotto un fondo opaco non si vede niente */
    const conTesto = [...visti].filter(k => (strati[k].innerText || '').trim().length > 0);
    if (conTesto.length >= 2) { conTesto.forEach(k => insieme.add(k)); punto = punto || [fx, fy]; }
  }
  const nome = e => (e.getAttribute('data-cpm') || e.className && String(e.className).slice(0, 30) || e.tagName) + ':' + (e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 40);
  const V = window.__CPM_VELO2353, vIn = V ? Math.max(V.max, V.da != null ? performance.now() - V.da : 0) / 1000 : 0;
  return { ph: typeof window.__CPM_PHASE === 'function' ? window.__CPM_PHASE() : null, veli, vIn, sovrapposte: insieme.size >= 2 ? { strati: [...insieme].map(k => nome(strati[k])), punto } : null };
};

async function partita(tipo) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 816 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  /* tubo a banda condivisa (come tpose-196): i file pesanti finiscono quando il tubo ha smaltito i byte di chi era in coda prima */
  let libero = 0; const tubo = { file: 0, byte: 0 };
  /* [giro 2355 · PO-2582] IL TUBO PRENDE ANCHE I MODELLI COMPRESSI. Il sito scarica i .glb.gz (giro 1552): l'espressione di prima
     finiva con (\?|$) dopo l'estensione e li lasciava passare a velocita' piena (34 MB su 54 senza tubo). Ogni richiesta pesante
     sotto /assets/ e' contata (pesanti); fuori dal tubo = strumento rotto. Rosso CPM_NO_G2355=1 (espressione di prima). */
  const RX2355 = process.env.CPM_NO_G2355 === '1' ? /\/assets\/.*\.(glb|png|jpg|jpeg|webp|ogg|mp3)(\?|$)/i : /\/assets\/.*\.(glb|png|jpg|jpeg|webp|ogg|mp3)(\.gz)?(\?|$)/i;
  const pesanti = { n: 0, fuori: [] };
  ctx.on('request', q => { const u = q.url(); if (/\/assets\/.*\.(glb|png|jpg|jpeg|webp|ogg|mp3)(\.gz)?(\?|$)/i.test(u)) { pesanti.n++; if (KBS > 0 && !RX2355.test(u)) pesanti.fuori.push(u.replace(/^.*\/assets\//, '')); } });
  if (KBS > 0) await ctx.route(RX2355, async r => {
    const u = new URL(r.request().url()); let byte = 0; try { byte = fs.statSync(path.join(DIR, decodeURIComponent(u.pathname))).size; } catch (e) {}
    const ora = Date.now(); const fine = Math.max(ora + LAT, libero) + byte / KBS; libero = fine; tubo.file++; tubo.byte += byte;
    await sleep(fine - ora); try { await r.fallback(); } catch (e) {} });
  const page = await ctx.newPage(); const errori = [], esterne = [];
  page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
  await page.route(/^https?:\/\//, r => { const u = r.request().url(); if (/^https?:\/\/(localhost|127\.0\.0\.1)/.test(u)) return r.fallback();/* fallback: passa al tubo del contesto */ esterne.push(u.slice(0, 80)); return r.abort(); });
  await page.addInitScript(o => { if (!sessionStorage.getItem('ps1199')) { sessionStorage.setItem('ps1199', '1'); localStorage.setItem('cpm-v3', o.s); }
    if (!o.n2353) { const V = window.__CPM_VELO2353 = { da: null, max: 0, n: 0 };/* [giro 2353] registro del velo in pagina */
      const vis = e => { for (let x = e; x && x !== document.body; x = x.parentElement) { const c = getComputedStyle(x); if (c.display === 'none' || c.visibility === 'hidden' || +c.opacity < 0.05) return false; } return true; };
      const giro = () => { try { const on = [...document.querySelectorAll('[data-cpm="attesa196"],[data-cpm="attesa233"]')].some(vis), t = performance.now();
        if (on && V.da == null) { V.da = t; V.n++; } else if (!on && V.da != null) { V.max = Math.max(V.max, t - V.da); V.da = null; } } catch (e) {} requestAnimationFrame(giro); };
      requestAnimationFrame(giro); }
    window.__CPM_PRESENT = 1;/* in cpmtest il taglio del teatro e' spento: la prova vuole il percorso del telefono */
    window.__CPM_GLB = true;/* in cpmtest i corpi 3D sono spenti: il telefono li carica, e il blocco al 95% stava li' */ window.__CPM_TOD = 'night'; window.__CPM_T196ON = 1;/* in cpmtest l'attesa dei corpi (giro 196) e' spenta: sul telefono c'e', e il velo del 95% e' lei */
    if (o.r) { window.__CPM_NO_G1200 = 1; window.__CPM_NO_G1200B = 1; } if (o.f) Object.assign(window, o.f);/* CPM_FLAGS: bandiere rosse dei guardiani che usano questa prova */ }, { s: SAVE, n2353: process.env.CPM_NO_G2353 === '1', r: ROSSO && tipo === 'intera', f: process.env.CPM_FLAGS ? JSON.parse(process.env.CPM_FLAGS) : null });
  const out = { tipo, fasi: [], veloMax: 0, velo: null, sovrapposte: null, risolto: false, fine: null };
  let veloDa = null, ultimaFase = null; const t0 = Date.now(); const epis = {};
  try {
    await page.goto(`http://localhost:${port}/?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => /continua/i.test(b.textContent || '')), null, { timeout: 60000 });
    await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 });
    await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1500);
    try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
    if (CPU > 1) { const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); }
    out.avvio = await page.evaluate(() => window.__CPM_CAREER.playMatch());
    let finto = false;
    while ((Date.now() - t0) / 1000 < TMAX) {
      const s = await page.evaluate(STATO).catch(() => null); if (!s) { await sleep(500); continue; }
      const t = (Date.now() - t0) / 1000;
      if (s.ph !== ultimaFase) { out.fasi.push([s.ph, +t.toFixed(0)]); ultimaFase = s.ph; if (G2920 && s.ph === 'hl_intro' && out.hl2920 == null) out.hl2920 = await page.evaluate(() => Math.round(performance.now())).catch(() => null); }
      if (s.veli.length && process.env.CPM_FOTO_VELO && !out.fotoVelo) { out.fotoVelo = s.veli.join(','); await page.screenshot({ path: path.join(FOTO, `${ROSSO ? 'rosso' : 'verde'}-${tipo}-velo-primo.jpg`) }).catch(() => {}); }/* foto del primo velo, per i rapporti */
      if (s.veli.length) { if (veloDa == null) veloDa = t; const d = t - veloDa; if (d > out.veloMax) { out.veloMax = +d.toFixed(1); out.velo = s.veli.join(','); }
        if (d > VELO) { out.veloDiag = await page.evaluate(() => { const e = document.querySelector('[data-cpm="attesa196"],[data-cpm="attesa233"]'); const c = e && getComputedStyle(e), r = e && e.getBoundingClientRect(); return { el: e ? [c.opacity, c.zIndex, c.background.slice(0, 60), Math.round(r.width), Math.round(r.height)] : null, centro: document.elementsFromPoint(innerWidth / 2, innerHeight / 2).slice(0, 4).map(x => x.tagName + ':' + (x.getAttribute('data-cpm') || '')) }; }).catch(() => null); await page.screenshot({ path: path.join(FOTO, `${ROSSO ? 'rosso' : 'verde'}-${tipo}-velo.jpg`) }).catch(() => {}); out.fine = 'velo'; break; } }
      else veloDa = null;
      if (s.veli.length) out.veloVisto = true;
      if (s.vIn > out.veloMax) { out.veloMax = +s.vIn.toFixed(1); out.velo = out.velo || 'velo (registro in pagina)'; out.veloInPagina = true;
        if (s.vIn > VELO && !out.fine) { await page.screenshot({ path: path.join(FOTO, `${ROSSO ? 'rosso' : 'verde'}-${tipo}-velo.jpg`) }).catch(() => {}); out.fine = 'velo'; break; } }
      if (s.sovrapposte) for (const st of s.sovrapposte.strati) { const k = st.split(':')[0];/* un episodio per STRATO: dura finche' quello strato resta sovrapposto a qualcosa (il testo e lo strato sotto possono cambiare) */
        let e = epis[k]; if (!e || e.chiuso) e = epis[k + '@' + t.toFixed(1)] = epis[k] = { strato: k, strati: s.sovrapposte.strati, ph: s.ph, da: t, a: t, foto: false }; e.a = t;
        if (e.a - e.da > SOVR && !e.foto) { e.foto = true; e.strati = s.sovrapposte.strati; await page.screenshot({ path: path.join(FOTO, `${ROSSO ? 'rosso' : 'verde'}-${tipo}-sovrapposte.jpg`) }).catch(() => {}); } }
      for (const k in epis) if (epis[k].a < t - 1.5 && !epis[k].chiuso) epis[k].chiuso = true;/* un episodio finisce quando lo strato sparisce */
      /* prova del metro: uno strato finto semitrasparente con testo sopra la partita, per 2 s */
      if (ROSSO && tipo === 'salienti' && !finto && s.ph === 'playing' || ROSSO && tipo === 'salienti' && !finto && /^hl_/.test(s.ph || '')) { finto = true;
        await page.evaluate(() => { const d = document.createElement('div'); d.setAttribute('data-cpm', 'finto1199'); d.style.cssText = 'position:fixed;inset:0;background:rgba(10,10,30,.55);z-index:99999;color:#fff;font:20px sans-serif;display:flex;align-items:center;justify-content:center'; d.textContent = 'Schermata finta sovrapposta'; document.body.appendChild(d); setTimeout(() => d.remove(), 6000); }); }
      if (s.ph === 'matchday') { /* tocco vero (il tasto dei salienti e' «pesante»: il gestore parte dopo il fotogramma del pointerdown) */
        if (!out.tasti) out.tasti = await page.evaluate(() => [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null).map(b => (b.getAttribute('data-cpm') || '') + ':' + b.textContent.trim().slice(0, 24)));
        const sel = tipo === 'salienti' ? '[data-cpm="solo-243"]' : '[data-cpm="gioca-336"]';
        await page.locator(sel).first().tap({ timeout: 3000 }).catch(e => { out.tocco = String(e.message).slice(0, 80); }); await sleep(800); }
      else if (s.ph === 'formations') await page.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null); const x = bs.find(b => /Ingresso in campo|Siamo pronti|Diplomatico|Continua/i.test(b.textContent || '') && !/Salta/i.test(b.textContent || '')); if (x) x.click(); });
      else if (s.ph === 'playing' && out.fasi.some(f => f[0] === 'playing')) await page.evaluate(() => { window.__CPM_QUEUE_REACTIVE && window.__CPM_QUEUE_REACTIVE(); }).catch(() => {});
      if (s.ph === 'hl_move') await page.evaluate(() => { document.dispatchEvent(new KeyboardEvent('keydown', { key: '0', bubbles: true })); }).catch(() => {});
      if (s.ph === 'hl_choose') { await sleep(500); if (await page.evaluate(() => window.__CPM_RESOLVE && window.__CPM_RESOLVE(0)).catch(() => false)) out.risolto = true; }
      if (out.risolto && s.ph && s.ph !== 'hl_choose') { out.fine = 'risolto'; break; }
      if (s.ph === 'ended') { out.fine = 'finita'; break; }
      await sleep(400);
    }
    out.sec = +((Date.now() - t0) / 1000).toFixed(0);
    if (G2920) out.g2920 = await page.evaluate(() => ({ prove: (window.__CPM_W720 || {}).prove || null, t: window.__CPM_T2920 || null })).catch(() => null);/* [giro 2920] */
    if (!out.fine) { out.fine = 'tempo'; await page.screenshot({ path: path.join(FOTO, `${ROSSO ? 'rosso' : 'verde'}-${tipo}-tempo.jpg`) }).catch(() => {}); }
  } catch (e) { out.errore = String(e.message).slice(0, 160); }
  out.episodi = [...new Set(Object.values(epis))].map(e => ({ strati: e.strati, ph: e.ph, da: +e.da.toFixed(0), s: +(e.a - e.da).toFixed(1) }));
  out.sovrapposte = out.episodi.filter(e => e.s > SOVR).sort((a, b) => b.s - a.s)[0] || null;
  out.mb = +(tubo.byte / 1e6).toFixed(1); out.pesanti = pesanti.n; out.fuoriTubo = pesanti.fuori.length;/* [giro 2355] */ out.rete3624 = await page.evaluate(() => { try { return window.__CPM_RETE3624 || null; } catch (e) { return null; } }).catch(() => null);/* [giro 3624b] */ out.errori = errori.slice(0, 3); out.esterne = esterne.slice(0, 3);
  await ctx.close(); return out;
}

const R = []; for (const tp of PARTITE) { const r = await partita(tp); R.push(r); console.log(`${ROSSO ? 'ROSSO' : 'verde'} ${tp}: ${JSON.stringify(r)}`); }
await browser.close(); srv.close();
fs.writeFileSync(path.join(FOTO, `esito-${ROSSO ? 'rosso' : 'verde'}.json`), JSON.stringify(R, null, 1));
const ko = [];
for (const r of R) {
  if (r.errore) ko.push(`${r.tipo}: non giudicata (${r.errore})`);
  if (r.fine === 'velo') ko.push(`${r.tipo}: velo di caricamento a schermo oltre ${VELO} s (${r.velo}, fase ${r.fasi.length ? r.fasi[r.fasi.length - 1][0] : '?'})`);
  else if (r.fine === 'tempo') ko.push(`${r.tipo}: la partita non arriva al primo momento saliente risolto in ${TMAX} s (fasi ${r.fasi.map(f => f[0] + '@' + f[1]).join(' ')})`);
  if (r.tipo === 'intera' && !r.fasi.some(f => f[0] === 'walkout') && r.fine !== 'velo') ko.push('intera: l\'ingresso in campo non si e\' visto');
  if (r.sovrapposte) ko.push(`${r.tipo}: due schermate sovrapposte per ${r.sovrapposte.s} s (> ${SOVR}) da ${r.sovrapposte.da} s in ${r.sovrapposte.ph}: ${r.sovrapposte.strati.join(' | ')}`);
  if (r.veloVisto && !(r.veloMax > 0)) ko.push(`${r.tipo}: velo visto a schermo ma misurato 0 s (strumento cieco: il registro in pagina non c'e')`);
  if (r.rete3624 && r.rete3624.n > 0 && !process.env.CPM_RETE_OK) ko.push(`${r.tipo}: l'ingresso e' ripartito solo per la rete di sicurezza (giro 3624b) dopo ${r.rete3624.log.map(x => Math.round(x.ms / 1000) + ' s').join(', ')}: l'attesa al tunnel non si e' chiusa da sola`);
  if (process.env.CPM_RETE_OK === 'serve' && !(r.rete3624 && r.rete3624.n > 0)) ko.push(`${r.tipo}: la rete di sicurezza 3624b non e' scattata`);
  if (r.fuoriTubo > 0) ko.push(`${r.tipo}: ${r.fuoriTubo} file pesanti su ${r.pesanti} passati fuori dal tubo della rete (strumento: la rete del telefono non vale per loro)`);/* [giro 2355] */
  if (G2920 && r.tipo === 'intera') { const g = r.g2920 || {}, T = g.t;/* [giro 2920] (5) la prova del primo fotogramma lascia fuori gli oggetti nascosti senza programma, e li prova dopo, nel gioco in 2D, prima del primo highlight */
    if (!g.prove || !g.prove.length) ko.push('intera: prova 2920 non giudicata (manca il registro __CPM_W720: servono __CPM_COMEVERO703 e __CPM_W720 in CPM_FLAGS)');
    else if (!T || !(T.resto > 0)) ko.push(`intera: gli oggetti nascosti senza programma sono finiti nella prova sotto il velo (rappresentanti ${g.prove[0][0]}, nessuna prova rimandata)`);
    else if (!(T.fine > 0)) ko.push(`intera: la prova rimandata dei ${T.resto} oggetti nascosti non e' finita`);
    else if (r.hl2920 != null && T.fine > r.hl2920) ko.push(`intera: la prova rimandata finisce dopo l'inizio del primo highlight (${T.fine} > ${r.hl2920} ms)`); }
  if (r.errori.length) ko.push(`${r.tipo}: errori di pagina ${r.errori.join(' | ')}`);
  if (r.esterne.length) ko.push(`${r.tipo}: richieste esterne ${r.esterne.join(' ')}`);
}
if (ROSSO) {
  const vi = R.find(r => r.tipo === 'intera'), sa = R.find(r => r.tipo === 'salienti'), ok = [];
  if (!(vi && vi.fine === 'velo')) ok.push('il rosso __CPM_NO_G1200 non cade sul velo (intera: ' + (vi ? vi.fine + ', velo massimo ' + vi.veloMax + ' s' : 'non giocata') + ')');
  if (!(sa && sa.episodi.some(e => e.s > SOVR && e.strati.some(s => /finto1199/.test(s))))) ok.push('il metro non vede lo strato finto sovrapposto');
  console.log(ok.length ? `❌ prova-sito ROSSO NON SEPARA (${versione}): ${ok.join(' · ')}` : `✅ prova-sito ROSSO ATTESO (${versione}): velo appeso visto, strato sovrapposto visto`);
  process.exit(ok.length ? 1 : 0);
}
console.log(ko.length ? `❌ prova-sito (${versione}):\n  · ${ko.join('\n  · ')}` : `✅ prova-sito (${versione}): ` + R.map(r => `${r.tipo} ${r.sec} s, velo massimo ${r.veloMax} s`).join(' · '));
process.exit(ko.length ? 1 : 0);
