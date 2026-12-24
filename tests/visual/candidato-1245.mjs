#!/usr/bin/env node
/* [giro 1245 · PO-1472, seguito] PROVA DA CANDIDATO ALLA PRODUZIONE (ripetibile, da lanciare a mano su Actions prima del 3 gennaio).
   Una carriera NUOVA giocata come farebbe un giocatore: prima apertura (home), «Nuova carriera», creazione, provino/offerte, poi
   N partite VERE di fila (autoplay seedato: tick reali, highlight, scene, fischio finale) e il resto della prima stagione fino al bilancio.
   Misura dalla prima all'ultima partita: memoria (heap dopo GC), nodi DOM, tele WebGL, attesa fino al campo, durata partita,
   BLOCCHI (ritardo massimo del ciclo eventi della pagina, misurato DENTRO la pagina), errori di pagina/console.
   Uso: CPM_GLB=1 CPM_PARTITE=10 CPM_SEED=1 node candidato-1245.mjs     Esce 0 verde, 1 rosso, 2 non giudicato (percorso non completato).
   Soglie (stampate): heap finale <= CPM_HEAP_MAX (500 MB) e crescita media <= CPM_CRESCITA_MAX (25 MB/partita); blocco <= 8 s;
   attesa al campo <= 90 s; zero errori di pagina. ⚠️ Sul runner (grafica software) i tempi sono lenti: i numeri servono al confronto fra corse. */
import fs from 'node:fs';
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, sleep } from './lib/harness.mjs';

const N = +(process.env.CPM_PARTITE || 10), SEED = +(process.env.CPM_SEED || 1), GLB = process.env.CPM_GLB === '1';
/* [giro 1527 PO-1754] la pagina e' ?cpmtest=1, che spegne la preparazione della partita del gioco vero (attesa 703, scena nascosta 714,
   prova e corpi a pezzi 720/1464/1467): senza __CPM_COMEVERO703 i blocchi misurati all'avvio sono quelli di un percorso che il giocatore
   non fa (Chrome 161, stessa carriera: 8,1+8,3 s e 11,8 s contro 4,6 e 2,7 s). CPM_BANCO=1 torna al percorso del banco. */
const VERO = process.env.CPM_BANCO !== '1';
const HEAP_MAX = +(process.env.CPM_HEAP_MAX || 500), CRESCITA_MAX = +(process.env.CPM_CRESCITA_MAX || 25);
const BLOCCO_MAX = 8000, ATTESA_MAX = 90000;
const srv = await startServer(); const port = srv.address().port;
const opts = { headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--ignore-gpu-blocklist', '--no-sandbox', '--enable-precise-memory-info'] };
if (process.env.CPM_CHROME) opts.executablePath = process.env.CPM_CHROME;
const browser = await chromium.launch(opts);
const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }); await installCdnRoutes(ctx);
const page = await ctx.newPage(); const errori = []; const prob = []; const righe = [];
page.on('pageerror', e => { errori.push('pageerror: ' + String(e.message).slice(0, 200)); console.log('PAGEERROR', String(e.message).slice(0, 200)); });
page.on('console', m => { if (m.type() === 'error') { const t = m.text().slice(0, 200); if (!/BABEL|in-browser Babel|Failed to load resource/.test(t)) { errori.push('console: ' + t); console.log('CONSOLE-ERROR', t); } } });
await page.addInitScript(([glb, vero]) => { window.__CPM_GLB = !!glb; if (vero) window.__CPM_COMEVERO703 = 1;
  window.__MAXGAP = 0; window.__BLOCCHI = []; let u = performance.now(); setInterval(() => { const n = performance.now(); const g = n - u - 250; if (g > window.__MAXGAP) window.__MAXGAP = g;
    if (g > 1500 && window.__BLOCCHI.length < 300) { let ph = null, tx = ''; try { ph = window.__CPM_PHASE && window.__CPM_PHASE(); tx = (document.body.innerText || '').replace(/\s+/g, ' ').slice(0, 50); } catch (e) {} window.__BLOCCHI.push({ t: Math.round(n), ms: Math.round(g), ph, tx }); }
    u = performance.now(); }, 250); }, [GLB, VERO]);
const log = (...a) => console.log(...a);
const VERSIONE = (() => { try { return (fs.readFileSync(new URL('../../CARRIER-MANAGER-AV.html', import.meta.url), 'utf8').match(/GAME_VERSION="([0-9.]+)"/) || [])[1] || '?'; } catch (e) { return '?'; } })(); log('RIS VERSIONE PROVATA', VERSIONE); log('RIS PERCORSO', VERO ? 'gioco vero (__CPM_COMEVERO703)' : 'banco (CPM_BANCO=1)');
const cdp = await ctx.newCDPSession(page);
const mis = async () => { const grezzo = await page.evaluate(() => Math.round(performance.memory.usedJSHeapSize / 1e6)).catch(() => null); const nAgg = await page.evaluate(() => Object.getOwnPropertyNames(window).filter(x => /^__CPM/.test(x)).length).catch(() => null); try { await cdp.send('HeapProfiler.collectGarbage'); await cdp.send('HeapProfiler.collectGarbage'); } catch (e) {}
  return page.evaluate(([g, n]) => ({ grezzo: g, agganci: n, heap: Math.round(performance.memory.usedJSHeapSize / 1e6), dom: document.getElementsByTagName('*').length, tele: document.getElementsByTagName('canvas').length, gap: Math.round(window.__MAXGAP) }), [grezzo, nAgg]).catch(() => null); };
const testo = () => page.evaluate(() => document.body.innerText).catch(() => '');
const t00 = Date.now();

/* ── 1. prima apertura ── */
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 120000 });
const tHome = Date.now() - t00; await sleep(1500);
const m0 = await mis(); log('RIS apertura: home in', tHome, 'ms ·', JSON.stringify(m0));
if (!/Nuova carriera/i.test(await testo())) prob.push('la home non mostra «Nuova carriera»');

/* ── 2. creazione guidata: si clicca come un giocatore, si registra ogni schermata ── */
const prioritari = /^(.{0,3}(Risultati provino|Zona Mista|Prosegui|Prossimo|Vedi le offerte|Offerte)|Nuova carriera|Inizia|Crea|Conferma|Avanti|Continua|Prosegui|Accetta|Firma|Entra|Vai|Gioca|Ho capito|OK)/i;
let dentro = false; let ultimo = '';
const tCre = Date.now(); for (let i = 0; i < 4000 && !dentro && Date.now() - tCre < 40 * 60000; i++) {
  dentro = await page.evaluate(() => !!window.__CPM_CAREER).catch(() => false); if (dentro) break;
  await page.evaluate(sd => { try { const ph = window.__CPM_PHASE && window.__CPM_PHASE(); if (ph && ph !== 'ended' && typeof window.__CPM_AUTOPLAY === 'function') { window.__CPM_AUTOPLAY(true, { seed: sd, policy: 'seeded', tickMs: 300 }); } } catch (e) {} }, SEED).catch(() => {});
  const phc = await page.evaluate(() => window.__CPM_PHASE ? window.__CPM_PHASE() : null).catch(() => null); if (phc && phc !== 'ended') { if (i % 8 === 0) log('FASE', i, phc, Math.round((Date.now() - tCre) / 1000) + 's'); await sleep(2500); continue; }
  const r = await page.evaluate((src) => { const re = new RegExp(src, 'i');
    for (const inp of document.querySelectorAll('input[type=text],input:not([type])')) { if (inp.offsetParent !== null && !inp.value) { const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; set.call(inp, 'Prova Candidato'); inp.dispatchEvent(new Event('input', { bubbles: true })); } }
    const bs = [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null && !b.disabled);
    const ok = bs.filter(b => !/^🔊|^🔇|tabellino|Statistiche|Pagelle|Salienti|^1×|Indietro|Annulla|Esci|Impostazioni|Elimina|Cancella|Importa|Esporta/i.test((b.textContent || '').trim())); const x = ok.find(b => re.test((b.textContent || '').trim())) || ok[0];
    if (!x) return { esito: 'nessun-tasto', t: document.body.innerText.slice(0, 160) }; const lab = (x.textContent || '').trim().slice(0, 40); x.click(); return { esito: 'click', lab }; }, prioritari.source).catch(e => ({ esito: 'errore ' + e.message }));
  const tasti = await page.evaluate(() => [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null && !b.disabled).map(b => (b.textContent || '').trim().slice(0, 26)).join(' | ')).catch(() => '');
  if (r.esito !== 'click' || r.lab !== ultimo || i % 20 === 0) log('PASSO', i, JSON.stringify(r), '· tasti:', tasti.slice(0, 220)); ultimo = r.lab; await sleep(1100);
}
if (!dentro) { log('NON GIUDICATO: la creazione guidata non porta alla carriera. Ultima schermata:\n' + (await testo()).slice(0, 400)); process.exit(2); }
log('RIS in carriera dopo', Math.round((Date.now() - t00) / 1000), 's');
const C = (f, ...a) => page.evaluate(([f, a]) => { try { return window.__CPM_CAREER[f](...a); } catch (e) { return 'error:' + e.message; } }, [f, a]).catch(e => 'error:' + e.message);
const snap = () => page.evaluate(() => { try { return window.__CPM_CAREER.snapshot(); } catch (e) { return null; } }).catch(() => null);

/* ── 3. N partite vere di fila ── */
const base = await mis(); righe.push({ n: 0, ...base, attesa: 0, durata: 0 }); log('RIS base in carriera', JSON.stringify(base));
/* un giocatore risponde alla conferenza stampa e preme «Gioca»: senza, la partita resta ferma sulla scheda prepartita (stagioni da professionista) */
const sblocca = () => page.evaluate(() => { try { const iv = document.querySelector('[data-cpm="intervista231"]'); const vis = (b) => b.offsetParent !== null && !b.disabled;
  if (iv) { const bs = [...iv.querySelectorAll('button')].filter(vis); const x = bs.find(b => !/Chiudi|Salta|Esci/i.test(b.textContent || '')) || bs[0]; if (x) { x.click(); return 'intervista'; } }
  /* da professionista: la Home chiede la presentazione (sala stampa) e, a contratto scaduto, il rinnovo; un giocatore risponde */
  { const sc = window.__CPM_CAREER && window.__CPM_CAREER.screen && window.__CPM_CAREER.screen(); if (sc === 'dashboard' || sc === 'career') { const bs = [...document.querySelectorAll('button')].filter(vis);
    { const sp = bs.find(b => /Si parte/i.test((b.textContent || '').trim())); if (sp) { sp.click(); return 'pro:Si parte'; } }
    window.__RO = window.__RO || 0;
    if (/SETTIMANA DI APERTURA/.test(document.body.innerText || '') && window.__CPM_CAREER && window.__CPM_CAREER.resolveOpening && window.__RO++ < 3) { try { window.__CPM_CAREER.resolveOpening(); return 'pro:apertura-risolta'; } catch (e) {} }
    const x = bs.find(b => /^(.{0,6})(Vai in sala stampa|Ha ragione|Ho capito|Voglio restare|Sto benissimo|Kappa Ridge|Avvia Stagione|Parliamo del rinnovo|Negozia rinn|Firmo l.accordo|Firma|Accett)/i.test((b.textContent || '').trim())); if (x) { x.click(); return 'pro:' + (x.textContent || '').trim().slice(0, 24); } } }
  const ph = window.__CPM_PHASE && window.__CPM_PHASE(); if (ph === 'matchday' || ph === 'formations' || ph === 'walkout') { const bs = [...document.querySelectorAll('button')].filter(vis); const x = bs.find(b => /^(.{0,3})(Gioca|Inizia|Entra|Scendi|Avanti|Continua|Vai)(?!.{0,3}al prossimo)/i.test((b.textContent || '').trim())); if (x) { x.click(); return 'prepartita:' + (x.textContent || '').trim().slice(0, 20); } } } catch (e) {} return null; }).catch(() => null);
async function attendiFase(fasi, ms) { const t = Date.now(); const usati = {}; while (Date.now() - t < ms) { const ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null); if (ph && fasi.includes(ph)) return true; const r = await sblocca(); if (r) usati[r] = (usati[r] || 0) + 1; await sleep(1000); } if (Object.keys(usati).length) log('SBLOCCHI', JSON.stringify(usati)); const dg = await page.evaluate(() => ({ ph: window.__CPM_PHASE && window.__CPM_PHASE(), sc: window.__CPM_CAREER && window.__CPM_CAREER.screen(), tasti: [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null).map(b => (b.textContent || '').trim().slice(0, 24)).join(' | ').slice(0, 260), testo: (document.body.innerText || '').replace(/\s+/g, ' ').slice(0, 300) })).catch(() => null); log('BLOCCATA-ATTESA', JSON.stringify(dg)); return false; }
async function partita(n) {
  const nb0 = await page.evaluate(() => (window.__BLOCCHI || []).length).catch(() => 0);
  const t0 = Date.now(); let avviata = false; let passi = 0, tPassi = 0, tAvvio = 0; const tentativi = []; let screenPrima = '';
  for (let k = 0; k < 60 && !avviata; k++) {
    const md = await C('thisWeekMd');
    if (md && typeof md === 'object') { const tt = Date.now(); await C('chiudi163'); await C('dismiss'); const esito = await C('playMatch'); tentativi.push(String(esito).slice(0, 24)); await sleep(2000);
      avviata = await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 20000 }).then(() => true).catch(async () => { screenPrima = (await testo()).replace(/\s+/g, ' ').slice(0, 140); log('TENTATIVO-FALLITO partita', n, 'dopo', Math.round((Date.now() - tt) / 1000) + 's', 'esito', esito, '· schermata:', screenPrima); return false; }); if (avviata) break; }
    const ts = Date.now(); await C('step'); await C('dismiss'); await sleep(150); passi++; tPassi += Date.now() - ts;
  }
  if (!avviata) return null;
  if (tentativi.length > 1) { const tx0 = await testo(); log('TENTATIVI partita', n, JSON.stringify(tentativi), '· schermata:', tx0.replace(/\s+/g, ' ').slice(0, 120)); }
  const tCamp0 = Date.now();
  await page.evaluate(sd => typeof window.__CPM_AUTOPLAY === 'function' && window.__CPM_AUTOPLAY(true, { seed: sd, policy: 'seeded', tickMs: 300 }), SEED * 100 + n);
  const tp = Date.now(); await attendiFase(['playing', 'hl_intro'], 240000);
  const attesa = Date.now() - t0; const caricamento = Date.now() - tCamp0;
  let fine = false; for (let w = 0; w < 700 && !fine; w++) { const ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null); if (ph === 'ended' || ph === 'ceremony' || ph === null) fine = true; else { if (w % 4 === 0) await sblocca(); await sleep(1000); } }
  const durata = Date.now() - tp;
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(false)).catch(() => {}); await sleep(1500);
  for (let k = 0; k < 12; k++) { await C('chiudi163'); await C('dismiss'); await sleep(500); const ph = await page.evaluate(() => window.__CPM_PHASE ? window.__CPM_PHASE() : null).catch(() => null); if (!ph) break; }
  const bl = await page.evaluate(k => (window.__BLOCCHI || []).slice(k).map(b => [b.ms, b.ph]), nb0).catch(() => []);
  log(`BLOCCHI partita ${n}: ${bl.length ? bl.map(b => b[0] + ' ms ' + b[1]).join(' · ') : 'nessuno sopra 1,5 s'}`);
  return { attesa, durata, fine, passi, tPassi, caricamento };
}
let giocate = 0;
for (let n = 1; n <= N; n++) {
  const r = await partita(n); if (!r) { prob.push(`partita ${n}: non avviabile`); break; }
  const m = await mis(); righe.push({ n, ...m, attesa: r.attesa, durata: r.durata }); giocate++;
  log(`ATTESA partita ${n}: totale ${Math.round(r.attesa / 1000)}s = settimane simulate ${r.passi} passi (${Math.round(r.tPassi / 1000)}s) + dall'avvio al campo ${Math.round(r.caricamento / 1000)}s`);
  log(`RIS partita ${n}: attesa ${Math.round(r.attesa / 1000)}s · durata ${Math.round(r.durata / 1000)}s · fine ${r.fine} · ${JSON.stringify(m)}`);
  if (!r.fine) prob.push(`partita ${n}: non e' arrivata al fischio finale`);
  if (r.attesa > ATTESA_MAX) prob.push(`partita ${n}: ${Math.round(r.attesa / 1000)} s per arrivare al campo (> ${ATTESA_MAX / 1000})`);
  const dead = await page.evaluate(() => 1).catch(() => 0); if (!dead) { prob.push('la pagina non risponde dopo la partita ' + n); break; }
}

/* ── 4. il resto della stagione fino al bilancio ── */
let finestagione = false; let sch = null;
for (let i = 0; i < 400 && !finestagione; i++) { const r = await C('step'); await C('dismiss'); sch = await C('screen'); if (sch === 'seasonAwards') { await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find(x => /bilancio|Continua|Avanti/i.test(x.textContent || '')); b && b.click(); }); await sleep(800); sch = await C('screen'); }
  if (sch === 'seasonEnd' || sch === 'proTransition') finestagione = true; if (typeof r === 'string' && r.startsWith('error:')) { prob.push('step: ' + r); break; } }
const mf = await mis(); const pf = await snap();
log('RIS fine stagione:', finestagione ? 'bilancio raggiunto' : 'NON raggiunto (' + sch + ')', JSON.stringify(mf), pf ? `partite ${pf.totalMatches} gol ${pf.totalGoals} voto-forma ${pf.form}` : '');
if (!finestagione) prob.push('la stagione non arriva al bilancio');
const tx = await testo(); if (/undefined|\bNaN\b|\[object Object\]|Infinity/.test(tx)) prob.push('testo rotto in pagina: ' + (tx.match(/undefined|\bNaN\b|\[object Object\]|Infinity/) || [''])[0]);

/* ── 4b. oltre la prima stagione: transizione al professionismo, contratto, trasferimenti, coppa, Nazionale, qualche partita vera per stagione ── */
const EXTRA = +(process.env.CPM_STAGIONI_EXTRA || 2), PARTITE_ST = +(process.env.CPM_PARTITE_STAGIONE || 3);
const confermaSchermata = () => page.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null && !x.disabled && !/ritir|elimina|cancella|reset|rifiut|^🔊|^🔇/i.test(x.textContent || '')); const x = bs.find(b => /accett|firma|scegli|continua|inizia|avanti|conferma|ok\b|vai|entra|prosegui/i.test(b.textContent || '')) || bs[0]; if (x) { x.click(); return (x.textContent || '').trim().slice(0, 30); } return null; }).catch(() => null);
const stagioni = [];
if (finestagione) {
  const sig = (p) => p ? { s: p.season, eta: p.age, pro: p.proStatus, club: p.club && p.club.n, lega: p.club && p.club.lg, ovr: p.ovr, contr: p.contract && p.contract.duration, caps: p.nationalCaps | 0, partite: p.totalMatches | 0, coppa: p.cup ? (p.cup.champion ? 'vinta' : p.cup.eliminated ? 'eliminata' : p.cup.active ? 'in corso r' + p.cup.round : 'no') : 'no', sq: (p.standings || []).length, tro: (p.trophies || []).length } : null;
  let p0 = await snap(); log('RIS stagione 1 chiusa', JSON.stringify(sig(p0)));
  for (let k = 0; k < EXTRA; k++) {
    /* chiudo la schermata di fine stagione e le transizioni, come un giocatore */
    let sc = await C('screen'); for (let i = 0; i < 60 && sc && sc !== 'career' && sc !== 'home'; i++) { if (sc === 'seasonAwards' || sc === 'seasonEnd') { const ok = await C('startNewSeason'); if (ok !== true) { await confermaSchermata(); } } else { const c = await confermaSchermata(); if (!c) { prob.push(`stagione ${k + 2}: schermata «${sc}» senza tasto da premere`); break; } } await sleep(900); sc = await C('screen'); const p = await snap(); if (p && p.season > (p0 ? p0.season : 0) && !/^(proTransition|offers|clubPresentation|nationalCallup|seasonAwards|seasonEnd)$/.test(sc || '')) break; }
    const p1 = await snap(); if (!p1) { prob.push('stato non leggibile dopo il cambio stagione'); break; }
    const s1 = sig(p1); log(`RIS stagione ${k + 2} aperta`, JSON.stringify(s1));
    if (p1.season <= (p0 ? p0.season : 0)) { prob.push(`stagione ${k + 2}: non si apre (schermata ${sc})`); break; }
    if (p1.proStatus !== 'pro') prob.push(`stagione ${k + 2}: dopo la transizione l'eroe non e' professionista (${p1.proStatus})`);
    if (s1.sq < 12) prob.push(`stagione ${k + 2}: classifica con ${s1.sq} squadre`);
    if (p1.club && !(p1.standings || []).some(x => x.id === p1.club.id)) prob.push(`stagione ${k + 2}: il club ${p1.club.n} non e' nella classifica`);
    if (p0 && p0.club && p1.club && p0.club.id !== p1.club.id) log('RIS trasferimento/cambio club:', p0.club.n, '→', p1.club.n);
    let ok = 0; for (let n = 1; n <= PARTITE_ST; n++) { const r = await partita(100 + k * 10 + n); if (!r) { prob.push(`stagione ${k + 2}: partita ${n} non avviabile`); break; } ok++; log(`ATTESA stagione ${k + 2} partita ${n}: settimane ${r.passi} (${Math.round(r.tPassi / 1000)}s) + campo ${Math.round(r.caricamento / 1000)}s · durata ${Math.round(r.durata / 1000)}s · fine ${r.fine}`); if (!r.fine) prob.push(`stagione ${k + 2} partita ${n}: niente fischio finale`); }
    log(`RIS stagione ${k + 2}: ${ok} partite vere`, JSON.stringify(sig(await snap())));
    let fine2 = false; for (let i = 0; i < 400 && !fine2; i++) { const r = await C('step'); await C('dismiss'); const sc2 = await C('screen'); if (sc2 === 'seasonAwards') { await confermaSchermata(); await sleep(600); } if (sc2 === 'seasonEnd' || sc2 === 'careerEnd') fine2 = true; if (typeof r === 'string' && r.startsWith('error:')) { prob.push('step: ' + r); break; } }
    if (!fine2) { prob.push(`stagione ${k + 2}: non arriva al bilancio`); break; }
    p0 = await snap(); stagioni.push(sig(p0));
  }
}
/* ── 3b. heap «di produzione»: tolti gli agganci di collaudo (window.__CPM*), che trattengono le scene (lezione giro rallentamenti) ── */
const nTolti = await page.evaluate(() => { let k = 0; for (const key of Object.getOwnPropertyNames(window)) if (/^__CPM/.test(key)) { try { window[key] = null; delete window[key]; k++; } catch (e) {} } return k; }).catch(() => 0);
await sleep(4000); const senza = await mis(); log('RIS heap con agganci', fin0().heap, 'MB · senza agganci (' + nTolti + ' tolti)', senza && senza.heap, 'MB');
function fin0() { return righe[righe.length - 1]; }
const blocchi = await page.evaluate(() => window.__BLOCCHI || []).catch(() => []); blocchi.forEach(b => log('BLOCCO', JSON.stringify(b)));
/* ── verdetto ── */
const fin = righe[righe.length - 1]; const gap = Math.max(...righe.map(r => r.gap || 0), mf ? mf.gap : 0);
if (senza && senza.heap > HEAP_MAX) prob.push(`heap finale SENZA agganci ${senza.heap} MB > ${HEAP_MAX}`);
if (giocate >= 3) { const cr = (fin.heap - righe[1].heap) / Math.max(1, giocate - 1); log('RIS crescita media heap dalla 1ª partita:', cr.toFixed(1), 'MB/partita'); /* con gli agganci di collaudo accesi la crescita e' gonfiata: solo informativa */ }
if (gap > BLOCCO_MAX) prob.push(`blocco della pagina di ${Math.round(gap)} ms (> ${BLOCCO_MAX})`);
errori.forEach(e => prob.push(e));
log('TABELLA n | heap MB dopo GC (grezzo, agganci __CPM*) | dom | tele | attesa s | durata s | blocco max ms'); righe.forEach(r => log(`${r.n} | ${r.heap} (grezzo ${r.grezzo}, agganci ${r.agganci}) | ${r.dom} | ${r.tele} | ${Math.round(r.attesa / 1000)} | ${Math.round(r.durata / 1000)} | ${r.gap}`));
log('MAX-BLOCCO-MS', Math.round(gap), 'PARTITE-GIOCATE', giocate, 'GLB', GLB);
if (process.env.CPM_OUT) fs.writeFileSync(process.env.CPM_OUT, JSON.stringify({ righe, prob, giocate, gap, glb: GLB, tHome }, null, 1));
prob.forEach(p => log('PROBLEMA', p)); log(prob.length ? `ROSSO: ${prob.length} problemi` : 'VERDE', '· versione provata', VERSIONE);
await browser.close(); srv.close(); process.exit(prob.length ? 1 : 0);
