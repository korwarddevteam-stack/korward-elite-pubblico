#!/usr/bin/env node
/* [giro 1245 · PO-1472, seguito] SONDA «GIOCATORE MALDESTRO + CASI DI CARRIERA» (non guardiano: esce 0, l'esito sta nelle righe DIFETTO/RIS).
   Casi di carriera: prestito (parte, rientro, classifica), ultimo contratto PO-438 (carta e strada), 100 presenze in Nazionale (PO-441).
   Giocatore maldestro: app in sfondo e ritorno, ricarica a meta' partita e durante le scene 3D, tocchi doppi sui tasti principali,
   salvataggi vecchi (campi mancanti, versione bassa) caricati sulla versione attuale.
   Uso: CPM_CASO=prestito|438|cento|sfondo|ricarica|doppio|vecchio|tutti node maldestro-1245.mjs */
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, sleep } from './lib/harness.mjs';
import { apriLotteria296 } from './sonda-296.mjs';

const CASO = process.env.CPM_CASO || 'tutti';
const srv = await startServer(); const port = srv.address().port;
const opts = { headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] };
if (process.env.CPM_CHROME) opts.executablePath = process.env.CPM_CHROME;
const browser = await chromium.launch(opts);
const STATS = (v) => ({ 'velocità': v, tecnica: v, fisico: v, 'mentalità': v, tiro: v, passaggio: v, dribbling: v, posizionamento: v });
const BAD = /undefined|\bNaN\b|\[object Object\]|Infinity/;
let totale = 0;
const dif = (caso, m) => { totale++; console.log('DIFETTO', caso, m); };
const ris = (caso, m) => console.log('RIS', caso, m);

async function nuova(caso, over = {}, { glb = false } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const err = [];
  page.on('pageerror', e => { err.push(String(e.message).slice(0, 200)); console.log('PAGEERROR', caso, String(e.message).slice(0, 200)); });
  page.on('console', m => { if (m.type() === 'error') { const t = m.text().slice(0, 200); if (!/BABEL|in-browser Babel|Failed to load resource/.test(t)) { err.push(t); console.log('CONSOLE-ERROR', caso, t); } } });
  await page.addInitScript((glb) => { window.__CPM_GLB = !!glb; window.__CPM_SIM_NAT = 1; window.__CPM_COMEVERO703 = 1; window.__CPM_FESTA387 = 1; }, process.env.CPM_GLB === '1');
  const apri = async () => { await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 }); await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200); };
  const entra = async () => { try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 6000 }); } catch (e) {} await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900); };
  await apri();
  const club = await page.evaluate(() => { const L = CLUBS.filter(c => c && !c.isU18 && !/-nt$/.test(String(c.id || ''))); const leghe = {}; L.forEach(c => { (leghe[c.lg] = leghe[c.lg] || []).push(c); }); const nomi = Object.keys(leghe).filter(k => leghe[k].length >= 16); const A = leghe[nomi[0]].slice().sort((a, b) => a.p - b.p); return A[Math.floor(A.length * 0.5)]; });
  const player = { name: 'Maldestro ' + caso, nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 1, week: 1, age: 24, ovr: 70, tutorialDone: true, club, stats: STATS(70), form: 70, morale: 72, fatigue: 10, contract: { duration: 3, wage: 9000, expiresAtSeason: 3 }, ...over };
  await page.evaluate(p => localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: p })), player);
  await apri(); await entra();
  const H = {
    page, ctx, err, apri, entra, club,
    snap: () => page.evaluate(() => { try { return window.__CPM_CAREER.snapshot(); } catch (e) { return null; } }).catch(() => null),
    step: async () => { const r = await page.evaluate(() => { const c = window.__CPM_CAREER; if (!c) return null; let x; try { x = c.step(); } catch (e) { x = 'error:' + e.message; } try { c.dismiss(); } catch (e) {} return x; }).catch(e => 'error:' + e.message); await sleep(110); return r; },
    screen: () => page.evaluate(() => window.__CPM_CAREER && window.__CPM_CAREER.screen()).catch(() => null),
    testo: () => page.evaluate(() => document.body.innerText).catch(() => ''),
    chiudi: () => ctx.close(),
  };
  return H;
}

async function gala(H) { /* il gala di fine stagione si attraversa col tasto, come un giocatore */
  for (let k = 0; k < 40 && (await H.screen()) === 'seasonAwards'; k++) {
    const b = H.page.getByRole('button', { name: /vai al bilancio|continua|avanti|salta|chiudi|inizia/i }).first();
    if (await b.count()) await b.click({ timeout: 3000 }).catch(() => {}); await sleep(500); }
}
/* ───────── casi di carriera ───────── */
async function prestito() {
  const c = 'prestito'; const H = await nuova(c, { age: 20, ovr: 55, squadRole: 'riserva', stats: STATS(55), contract: { duration: 3, wage: 5000, expiresAtSeason: 3 } });
  let visto = false, accettato = false;
  for (let k = 0; k < 6 && !H.err.length; k++) await H.step();
  for (let i = 0; i < 60 && !accettato; i++) {
    const o = await H.page.evaluate(() => { try { return window.__CPM_CAREER.forceOffer(); } catch (e) { return 'error:' + e.message; } });
    await sleep(500);
    const t = await H.testo();
    if (/Offerta:\s*prestito/i.test(t)) { visto = true; const b = H.page.getByRole('button', { name: /accetta/i }).first(); if (await b.count()) { await b.click({ timeout: 5000 }).catch(() => {}); await sleep(1500); accettato = true; } }
    else { const b = H.page.getByRole('button', { name: /rifiuta|chiudi|no grazie/i }).first(); if (await b.count()) await b.click({ timeout: 3000 }).catch(() => {}); await sleep(300); }
    if (typeof o === 'string' && o.startsWith('error:')) { dif(c, 'forceOffer ' + o); break; }
  }
  ris(c, `offerta di prestito vista: ${visto} · accettata: ${accettato}`);
  if (!accettato) { ris(c, 'NON PROVATO: nessuna offerta di prestito uscita in 60 tentativi'); await H.chiudi(); return; }
  const s0 = await H.snap(); const clubPrima = H.club.id;
  ris(c, `dopo accettazione: club ${s0 && s0.club && s0.club.n} · loan ${JSON.stringify(s0 && s0.loan).slice(0, 160)}`);
  if (!s0 || !s0.loan) dif(c, 'accettato il prestito ma player.loan e\' vuoto');
  const classe = (s0 && s0.standings) || []; if (s0 && s0.club && !classe.find(t => t.id === s0.club.id)) dif(c, 'club in prestito assente dalla classifica');
  const stag0 = s0 && s0.season; let rit = false; let tipoLoan = (s0 && s0.loan && s0.loan.type) || '';
  for (let i = 0; i < 700; i++) {
    if ((await H.screen()) === 'seasonAwards') await gala(H);
    if ((await H.screen()) === 'seasonEnd') { const ok = await H.page.evaluate(() => window.__CPM_CAREER.startNewSeason()).catch(e => 'error:' + e.message); if (ok !== true) dif(c, 'startNewSeason: ' + String(ok).slice(0, 120)); await sleep(800); }
    const r = await H.step(); if (typeof r === 'string' && r.startsWith('error:')) { dif(c, 'step ' + r); break; }
    const s = await H.snap(); if (!s) continue;
    if (s.loan && s.loan.type) tipoLoan = s.loan.type;
    if (i % 60 === 0) ris(c, `diag passo ${i}: S${s.season}W${s.week} r=${r} schermata=${await H.screen()} club=${s.club && s.club.n} svincolato=${s.contractExpired} loan=${!!s.loan}`);
    if (s.season > stag0) { rit = true; ris(c, `rollover S${s.season}: club ${s.club && s.club.n} · loan ${JSON.stringify(s.loan)} · contratto ${JSON.stringify(s.contract)} · classifica ${(s.standings || []).length}`);
      if (s.loan && s.loan.type === 'prestito') dif(c, 'prestito semplice ancora attivo dopo il rollover');
      /* il tipo del prestito si legge PRIMA del rollover: con obbligo/opzione di riscatto restare al club (loan nullo, contratto nuovo) e' l'acquisto, non un difetto */
      if (s.club && s.club.id !== clubPrima && !s.loan) { if (/riscatto|opzione|obbligo/i.test(tipoLoan)) ris(c, `riscatto scattato: resta a ${s.club.n} (tipo «${tipoLoan}»)`); else dif(c, `fine prestito: non e' tornato al club madre (${s.club.n}) · tipo «${tipoLoan}»`); }
      if (s.club && !(s.standings || []).find(t => t.id === s.club.id)) dif(c, 'dopo il rientro il club non e\' nella classifica');
      const t = await H.testo(); if (BAD.test(t)) dif(c, 'testo rotto a schermo dopo il rientro: ' + (t.match(BAD) || [''])[0]);
      break; }
    if ((await H.screen()) === 'careerEnd') break;
  }
  if (!rit) dif(c, 'rollover non raggiunto');
  await H.chiudi();
}

async function ultimo438() {
  const c = '438'; const H = await nuova(c, { age: 33, ovr: 76, stats: STATS(76), contract: { duration: 1, wage: 12000, expiresAtSeason: 1 } });
  let carta = false, passi = 0;
  for (; passi < 90; passi++) {
    const n = await H.page.locator('[data-cpm="ultimo-438"]').count(); if (n) { carta = true; break; }
    const r = await H.step(); if (typeof r === 'string' && r.startsWith('error:')) { dif(c, 'step ' + r); break; }
  }
  ris(c, `carta «ultimo contratto» comparsa: ${carta} (dopo ${passi} passi)`);
  if (!carta) { dif(c, 'eroe di 33 anni a fine contratto: carta ultimo-438 mai comparsa in 90 passi'); await H.chiudi(); return; }
  await H.page.evaluate(() => window.__CPM_CAREER.goTab('dashboard')).catch(() => {}); await sleep(600);
  const testoCarta = await H.page.locator('[data-cpm="ultimo-438"]').first().innerText().catch(() => ''); ris(c, 'carta: ' + testoCarta.replace(/\s+/g, ' ').slice(0, 220)); if (BAD.test(testoCarta)) dif(c, 'testo rotto nella carta');
  for (let k = 0; k < 6; k++) { const m = H.page.locator('[data-cpm="risposta24"]').first(); if (!(await m.count())) break; await m.click({ timeout: 3000 }).catch(() => {}); await sleep(600); } /* il riquadro settimanale aperto copre la carta: lo si chiude come farebbe il giocatore */
  const tasti = H.page.locator('[data-cpm="ultimo-438"] button[data-strada438]:not([disabled])'); const nt = await tasti.count(); ris(c, `strade (tasti) nella carta: ${nt}`);
  if (!nt) dif(c, 'la carta non ha tasti'); else { await tasti.first().evaluate(el => el.click()).catch(e => dif(c, 'clic strada: ' + e.message.replace(/\s+/g, ' ').slice(0, 520))); await sleep(1200); const s = await H.snap(); ris(c, 'ultimo438 dopo il clic: ' + JSON.stringify(s && s.ultimo438)); if (!s || !s.ultimo438) dif(c, 'scelta della strada non registrata (p.ultimo438 vuoto)'); const t = await H.testo(); if (BAD.test(t)) dif(c, 'testo rotto dopo la scelta'); }
  for (let i = 0; i < 200; i++) { const r = await H.step(); if (typeof r === 'string' && r.startsWith('error:')) { dif(c, 'step dopo scelta ' + r); break; } const s = await H.snap(); if (s && s.season > 1) { ris(c, `rollover: club ${s.club && s.club.n} · contratto ${JSON.stringify(s.contract)} · svincolato ${s.contractExpired}`); if (s.contract && s.contract.duration > 2 && s.age >= 34) dif(c, 'contratto troppo lungo per l\'eta\''); break; } }
  await H.chiudi();
}

async function cento() {
  const c = 'cento'; const H = await nuova(c, { age: 27, ovr: 92, stats: STATS(92), nationalCaps: 94, nationalGoals: 30, contract: { duration: 4, wage: 40000, expiresAtSeason: 4 } });
  const visti = new Set(); let ultimoCaps = 94;
  for (let i = 0; i < 1400; i++) {
    const r = await H.step(); if (typeof r === 'string' && r.startsWith('error:')) { dif(c, 'step ' + r); break; }
    const s = await H.snap(); if (!s) continue;
    if (s.injury) await H.page.evaluate(() => { try { window.__CPM_CAREER.patch({ injury: null }); } catch (e) {} });
    if ((s.nationalCaps | 0) < ultimoCaps) dif(c, `presenze in Nazionale scese ${ultimoCaps}→${s.nationalCaps}`); ultimoCaps = s.nationalCaps | 0;
    (s.trag441 || []).forEach(x => visti.add(x.id));
    if (ultimoCaps >= 100 && s.season >= 3) break; if (s.season > 6 || (await H.screen()) === 'careerEnd') break;
  }
  const s = await H.snap(); const ids = (s.trag441 || []).map(x => x.id); const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
  ris(c, `presenze ${s.nationalCaps} · gol ${s.nationalGoals} · traguardi ${ids.join(',')} · stagione ${s.season} · eta ${s.age}`);
  if (dup.length) dif(c, 'traguardi doppi: ' + dup.join(','));
  if ((s.nationalCaps | 0) >= 100 && !ids.includes('pres100')) dif(c, `${s.nationalCaps} presenze ma manca pres100`);
  if ((s.nationalCaps | 0) < 100) ris(c, 'NON RAGGIUNTE le 100 presenze nel tempo della prova');
  const diario = (s.diary || []).filter(e => /100 presenze|cento presenze/i.test(JSON.stringify(e))).length; ris(c, `voci di diario sulle 100 presenze: ${diario}`);
  await H.chiudi();
}

/* ───────── giocatore maldestro ───────── */
async function avviaPartita(H) {
  for (let i = 0; i < 40; i++) {
    const md = await H.page.evaluate(() => window.__CPM_CAREER.thisWeekMd()).catch(() => null);
    if (md && typeof md === 'object') { const ok = await H.page.evaluate(() => { try { window.__CPM_CAREER.chiudi163 && window.__CPM_CAREER.chiudi163(); window.__CPM_CAREER.dismiss(); return window.__CPM_CAREER.playMatch(); } catch (e) { return 'error:' + e.message; } }); await sleep(2500); if ((await H.screen()) === 'match') return true; }
    await H.step();
  }
  return false;
}
async function sfondo() {
  const c = 'sfondo'; const H = await nuova(c);
  if (!(await avviaPartita(H))) { ris(c, 'NON PROVATO: partita non avviata'); await H.chiudi(); return; }
  await H.page.evaluate(() => typeof window.__CPM_AUTOPLAY === 'function' && window.__CPM_AUTOPLAY(true, { seed: 3, policy: 'seeded', tickMs: 300 }));
  await sleep(4000);
  const ph0 = await H.page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()); const m0 = await H.page.evaluate(() => window.__CPM_SCORE && JSON.stringify(window.__CPM_SCORE()));
  for (let k = 0; k < 3; k++) { await H.page.evaluate(() => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' }); Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new Event('pagehide')); }); await sleep(6000);
    await H.page.evaluate(() => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' }); Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new Event('pageshow')); window.dispatchEvent(new Event('focus')); }); await sleep(2500); }
  const ph1 = await H.page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => 'morta');
  ris(c, `fase prima ${ph0} · dopo 3 sfondo/ritorno ${ph1} · punteggio ${m0}`);
  let fine = false; for (let i = 0; i < 100; i++) { const ph = await H.page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null); if (ph === 'ended' || ph === 'ceremony') { fine = true; break; } await sleep(3000); }
  if (!fine) dif(c, 'dopo lo sfondo la partita non arriva piu\' al fischio finale in 300 s'); else ris(c, 'partita arrivata al fischio finale dopo gli sfondi');
  if (H.err.length) dif(c, 'errori di pagina durante gli sfondi: ' + H.err.slice(0, 2).join(' | '));
  await H.chiudi();
}
async function ricarica() {
  const c = 'ricarica'; const H = await nuova(c); const fasi = [];
  if (!(await avviaPartita(H))) { ris(c, 'NON PROVATO: partita non avviata'); await H.chiudi(); return; }
  await H.page.evaluate(() => typeof window.__CPM_AUTOPLAY === 'function' && window.__CPM_AUTOPLAY(true, { seed: 5, policy: 'seeded', tickMs: 300 }));
  const prima = await H.snap();
  for (let giro = 0; giro < +(process.env.CPM_GIRI || 4); giro++) {
    const BERS = [['hl_intro'], ['hl_choose', 'hl_move'], ['hl_result'], ['ceremony', 'ended']][giro % 4]; let ph = null;
    for (let w = 0; w < 120; w++) { ph = await H.page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null); if (BERS.includes(ph)) break; await sleep(1000); }
    await sleep(900); fasi.push(ph + (BERS.includes(ph) ? '' : '(non raggiunta)'));
    await H.page.reload({ waitUntil: 'load', timeout: 90000 }).catch(e => dif(c, 'reload: ' + e.message.slice(0, 80)));
    await H.page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }).catch(() => dif(c, `giro ${giro} (fase ${ph}): la pagina non rimonta dopo la ricarica`));
    await sleep(1500);
    const t = await H.testo(); if (t.replace(/\s/g, '').length < 40) dif(c, `giro ${giro} (fase ${ph}): pagina vuota dopo la ricarica`);
    if (BAD.test(t)) dif(c, `giro ${giro}: testo rotto «${(t.match(BAD) || [''])[0]}»`);
    try { await H.page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 5000 }); await H.page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900); } catch (e) { dif(c, `giro ${giro}: CONTINUA/carriera non raggiungibile dopo la ricarica`); break; }
    const s = await H.snap(); if (!s) { dif(c, `giro ${giro}: stato carriera non leggibile`); break; }
    if (prima && (s.name !== prima.name || (s.totalMatches | 0) < (prima.totalMatches | 0) || (s.totalGoals | 0) < (prima.totalGoals | 0))) dif(c, `giro ${giro}: salvataggio regredito (partite ${prima.totalMatches}→${s.totalMatches})`);
    if (await avviaPartita(H)) await H.page.evaluate(() => typeof window.__CPM_AUTOPLAY === 'function' && window.__CPM_AUTOPLAY(true, { seed: 6 + 1, policy: 'seeded', tickMs: 300 })); else ris(c, `giro ${giro}: la partita non riparte subito (schermata ${await H.screen()})`);
  }
  ris(c, 'fasi in cui ho ricaricato: ' + fasi.join(','));
  await H.chiudi();
}
async function doppio() {
  const c = 'doppio'; const H = await nuova(c);
  for (let i = 0; i < 6; i++) await H.step(); /* superato il wizard d'apertura: i tocchi doppi si provano a stagione in corso */
  /* tocchi doppi sul tasto principale della Home, a distanza di pochi ms */
  const bottoni = [/vivi la settimana|vai al prossimo|avanti|prossima/i];
  for (let k = 0; k < 5; k++) {
    const s = await H.snap(); const w = s && s.week;
    const b = H.page.getByRole('button', { name: bottoni[0] }).first();
    if (!(await b.count())) { ris(c, 'tasto principale non trovato al giro ' + k + ' (schermata ' + (await H.screen()) + ')'); await H.step(); continue; }
    const box = await b.boundingBox(); if (!box) continue;
    const x = box.x + box.width / 2, y = box.y + box.height / 2;
    await H.page.mouse.click(x, y, { clickCount: 1 }); await H.page.mouse.click(x, y, { clickCount: 1 }); await H.page.mouse.dblclick(x, y).catch(() => {});
    await sleep(2500);
    for (let i = 0; i < 4; i++) { await H.page.evaluate(() => window.__CPM_CAREER.dismiss()).catch(() => {}); await sleep(250); }
    const s2 = await H.snap(); ris(c, `giro ${k}: settimana ${w}→${s2 && s2.week} schermata ${await H.screen()}`);
    if (s2 && w && s2.week - w > 1 && s2.season === s.season) dif(c, `tocco doppio ha fatto avanzare di ${s2.week - w} settimane (da ${w} a ${s2.week})`);
    if (s2 && (s2.matches | 0) < (s.matches | 0)) dif(c, 'contatore partite sceso');
  }
  const t = await H.testo(); if (BAD.test(t)) dif(c, 'testo rotto a schermo: ' + (t.match(BAD) || [''])[0]);
  if (H.err.length) dif(c, 'errori di pagina: ' + H.err.slice(0, 2).join(' | '));
  /* doppio tocco sul tasto di gioco partita */
  if (await avviaPartita(H)) { await H.page.evaluate(() => typeof window.__CPM_AUTOPLAY === 'function' && window.__CPM_AUTOPLAY(false)); await sleep(1500);
    const bb = H.page.getByRole('button').filter({ hasText: /./ }); const n = await bb.count(); let provati = 0;
    for (let i = 0; i < Math.min(n, 12); i++) { const b = bb.nth(i); const bx = await b.boundingBox().catch(() => null); if (!bx || bx.height < 30) continue; await H.page.mouse.click(bx.x + bx.width / 2, bx.y + bx.height / 2).catch(() => {}); await H.page.mouse.click(bx.x + bx.width / 2, bx.y + bx.height / 2).catch(() => {}); provati++; await sleep(300); }
    ris(c, `in partita: doppi tocchi su ${provati} tasti visibili`); const ph = await H.page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => 'morta'); ris(c, 'fase dopo i tocchi: ' + ph);
    if (H.err.length) dif(c, 'errori di pagina dopo i doppi tocchi in partita: ' + H.err.slice(0, 2).join(' | ')); }
  await H.chiudi();
}
async function vecchio() {
  const c = 'vecchio'; const H = await nuova(c);
  const base = await H.page.evaluate(() => JSON.parse(localStorage.getItem('cpm-v3'))); await H.chiudi();
  const varianti = {
    'senza calendario e classifica': p => { delete p.calendar; delete p.standings; },
    'senza campi recenti (foot, banca, traguardi, saluti, cammino)': p => { ['foot', 'bankBalance', 'perkTrainer', 'perkNutrition', 'trag441', 'saluti437', 'exCompagni437', 'partenze437', 'cammino440', 'ultimo438', 'dopo438', 'addioNaz441', 'special388'].forEach(k => delete p[k]); },
    'versione di salvataggio 1 e senza storico': p => { p.saveVersion = 1; p.version = 1; delete p.history; delete p.log; delete p.diary; delete p.matchHistory; delete p.stats; },
    'club con id ignoto': p => { p.club = { ...p.club, id: 'club-che-non-esiste', lg: 'Lega Fantasma' }; },
    'valori sporchi (null/stringhe)': p => { p.morale = null; p.form = '70'; p.age = '24'; p.contract = { duration: '2' }; p.goals = undefined; },
  };
  for (const [nome, f] of Object.entries(varianti)) {
    const H2 = await nuova(c + ':' + nome); const p = JSON.parse(JSON.stringify(base.player)); f(p);
    await H2.page.evaluate(x => localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: x })), p);
    await H2.apri().catch(e => dif(c, `${nome}: pagina non carica ${e.message.slice(0, 60)}`));
    let ok = true; try { await H2.entra(); } catch (e) { ok = false; dif(c, `${nome}: non si entra in carriera`); }
    if (ok) { let errStep = null; for (let i = 0; i < 25 && !errStep; i++) { const r = await H2.step(); if (typeof r === 'string' && r.startsWith('error:')) errStep = r; }
      const s = await H2.snap(); const t = await H2.testo();
      ris(c, `${nome}: ok=${!errStep} settimana ${s && s.week} calendario ${(s && s.calendar || []).length} classifica ${(s && s.standings || []).length} errori pagina ${H2.err.length}`);
      if (errStep) dif(c, `${nome}: ${errStep.slice(0, 120)}`); if (BAD.test(t)) dif(c, `${nome}: testo rotto «${(t.match(BAD) || [''])[0]}»`);
      if (s && s.club && !(s.standings || []).length && s.proStatus === 'pro') dif(c, `${nome}: classifica non ricostruita`); }
    if (H2.err.length) dif(c, `${nome}: errori ${H2.err.slice(0, 2).join(' | ')}`);
    await H2.chiudi();
  }
}


/* ───────── ricarica a meta' scena (cerimonia, spogliatoio, intervista, festa): niente perso, niente doppio ───────── */
const stato = (p) => p ? { tm: p.totalMatches | 0, mh: (p.matchHistory || []).length, di: (p.diary || []).length, mo: p.morale, po: p.popularity, ba: p.bankBalance, ti: p.titleCelebSeason, w: p.week, s: p.season } : null;
function doppi(p) {
  const out = []; const mh = (p.matchHistory || []).map(e => JSON.stringify(e)); mh.forEach((x, i) => { if (mh.indexOf(x) !== i) out.push('partita doppia nello storico #' + i); });
  const dh = {}; (p.diary || []).forEach(e => { const k = (e.season || '') + '|' + (e.week || '') + '|' + (e.headline || ''); dh[k] = (dh[k] || 0) + 1; }); Object.entries(dh).forEach(([k, n]) => { if (n > 1 && !/^\|\|$/.test(k)) out.push(`voce di diario doppia x${n}: ${k.slice(0, 70)}`); });
  return out;
}
async function ricaricaDopo(H, c, etichetta, pre) {
  await H.page.reload({ waitUntil: 'load', timeout: 90000 }).catch(e => dif(c, etichetta + ': reload ' + e.message.slice(0, 60)));
  await H.page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }).catch(() => dif(c, etichetta + ': la pagina non rimonta'));
  await sleep(1500);
  const t0 = await H.testo(); if (t0.replace(/\s/g, '').length < 40) dif(c, etichetta + ': pagina vuota dopo la ricarica');
  try { await H.page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 5000 }); await H.page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900); } catch (e) { dif(c, etichetta + ': CONTINUA/carriera non raggiungibile'); return null; }
  const p1 = await H.snap(); ris(c, `${etichetta}: prima ${JSON.stringify(stato(pre))} · dopo ricarica ${JSON.stringify(stato(p1))}`);
  if (p1 && pre && (p1.tm < pre.tm || p1.mh < pre.mh)) dif(c, etichetta + ': perse partite dal salvataggio (' + pre.tm + '→' + p1.tm + ')');
  return p1;
}
async function assesta(H, c, etichetta, pre, n = 30) {
  for (let i = 0; i < n; i++) { const r = await H.step(); if (typeof r === 'string' && r.startsWith('error:')) { dif(c, etichetta + ': step ' + r); break; } }
  const p = await H.snap(); if (!p) { dif(c, etichetta + ': stato non leggibile'); return null; }
  doppi(p).forEach(m => dif(c, etichetta + ': ' + m));
  if (pre && (p.totalMatches | 0) - pre.tm > 3) dif(c, etichetta + `: troppe partite dopo la ricarica (${pre.tm}→${p.totalMatches})`);
  const t = await H.testo(); if (BAD.test(t)) dif(c, etichetta + ': testo rotto «' + (t.match(BAD) || [''])[0] + '»');
  return p;
}
async function giocaFinoA(H, fasi, seed) {
  if (!(await avviaPartita(H))) return null;
  await H.page.evaluate(sd => typeof window.__CPM_AUTOPLAY === 'function' && window.__CPM_AUTOPLAY(true, { seed: sd, policy: 'seeded', tickMs: 300 }), seed);
  for (let w = 0; w < 400; w++) { const ph = await H.page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null); if (fasi.includes(ph)) return ph; await sleep(1000); }
  return 'non-raggiunta';
}
async function sceneFesta() {
  const c = 'scena-festa'; const H = await nuova(c, { age: 24, ovr: 74, stats: STATS(74), season: 3, week: 3, contract: { duration: 3, wage: 9000, expiresAtSeason: 6 }, bankBalance: 300000, diary: [] });
  await H.page.evaluate(() => { const C = window.__CPM_CAREER, P = C.snapshot(); const lega = (m) => m && (!m.type || m.type === 'league'); const cal = (P.calendar || []).map(m => lega(m) ? { ...m, played: true, result: '2-0' } : m), n = cal.filter(lega).length;
    const st = (P.standings || []).map(x => x.id === P.club.id ? { ...x, played: n, wins: n, gf: 2 * n, gd: 2 * n, pts: 3 * n } : { ...x, played: n, losses: n, ga: 2, gd: -2, pts: 0 }); C.patch({ calendar: cal, standings: st }); });
  await sleep(900); await H.page.evaluate(() => window.__CPM_CAREER.goTab('dashboard')).catch(() => {}); await sleep(800);
  const btn = H.page.getByRole('button', { name: /Festeggia con la squadra/ }).first();
  if (!(await btn.count())) { ris(c, 'NON PROVATO: tasto «Festeggia con la squadra» assente'); await H.chiudi(); return; }
  const pre = stato(await H.snap()); await btn.click();
  const sa = await H.page.waitForSelector('[data-festa882="1"]', { timeout: 10000 }).then(() => true).catch(() => false); if (!sa) { dif(c, 'la festa non parte'); await H.chiudi(); return; }
  await sleep(5000); /* a meta' scena */
  const mid = stato(await H.snap()); ris(c, 'a meta\' festa: ' + JSON.stringify(mid));
  await ricaricaDopo(H, c, 'festa ricaricata a meta\'', mid);
  await H.page.evaluate(() => window.__CPM_CAREER.goTab('dashboard')).catch(() => {}); await sleep(900);
  const btn2 = H.page.getByRole('button', { name: /Festeggia con la squadra/ }).first(); const ancora = await btn2.count();
  ris(c, 'tasto festa ancora presente dopo la ricarica: ' + !!ancora);
  if (ancora) { await btn2.click(); await H.page.waitForSelector('[data-festa882="1"]', { state: 'detached', timeout: 90000 }).catch(() => dif(c, 'seconda festa non si chiude in 90 s')); await sleep(1500); }
  const fin = await H.snap(); ris(c, 'a festa finita: ' + JSON.stringify(stato(fin)));
  if (fin) { const n = (fin.diary || []).filter(e => /Campioni di/.test(String(e.headline || ''))).length; ris(c, 'voci di diario «Campioni di»: ' + n); if (n > 1) dif(c, `festa registrata ${n} volte nel diario`); if (n === 0) dif(c, 'festa finita ma nessuna voce nel diario');
    if (pre && fin.morale - pre.mo > 8) dif(c, `morale salito di ${fin.morale - pre.mo} (atteso ~5, effetto contato due volte?)`); if (pre && fin.popularity - pre.po > 6) dif(c, `popolarita' salita di ${fin.popularity - pre.po} (atteso ~3)`); }
  await H.chiudi();
}
async function scenaPartita(c, fasi, etichetta, selettore) {
  const H = await nuova(c, { age: 25, ovr: 80, stats: STATS(80) });
  const pre = stato(await H.snap()); const ph = await giocaFinoA(H, fasi, 11);
  if (ph === null) { ris(c, 'NON PROVATO: partita non avviata'); await H.chiudi(); return; }
  if (!fasi.includes(ph)) { ris(c, `NON RAGGIUNTA la fase ${fasi.join('/')} in 400 s (ultima ${ph})`); await H.chiudi(); return; }
  if (selettore) { for (let k = 0; k < 40 && !(await H.page.locator(selettore).count()); k++) { await H.page.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null); const x = bs.find(b => /^(Continua|Chiudi|Prosegui|Avanti|OK|Ho capito)/i.test((b.textContent || '').trim()) && !/Vivi la Settimana|Gioca/i.test(b.textContent || '')); if (x) x.click(); }); await sleep(700); }
    if (!(await H.page.locator(selettore).count())) { ris(c, `NON RAGGIUNTO ${selettore}`); await H.chiudi(); return; } }
  await sleep(1200); const mid = stato(await H.snap()); const faseRic = await H.page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => '?'); ris(c, `${etichetta}: ricarico qui (fase ${faseRic})`);
  await ricaricaDopo(H, c, etichetta, mid);
  await sleep(4000);
  const side = await H.page.evaluate(() => localStorage.getItem('cpm-pending-mr') ? 'presente' : 'consumato').catch(() => '?');
  const fin = await H.snap(); if (fin) { doppi(fin).forEach(m => dif(c, etichetta + ': ' + m)); const chiusa = /ended|ceremony/.test(String(faseRic)); ris(c, `${etichetta}: 4 s dopo la ricarica partite ${pre.tm}→${fin.totalMatches} · storico ${pre.mh}→${(fin.matchHistory || []).length} · sidecar ${side} · settimana ${pre.w}→${fin.week}`);
    if (chiusa && (fin.totalMatches | 0) < 1) dif(c, 'partita finita al fischio e poi ricaricata: il risultato e\' andato perso (sidecar ' + side + ')'); if ((fin.totalMatches | 0) > 1) dif(c, 'partita contata ' + fin.totalMatches + ' volte dopo la ricarica'); }
  const t1 = await H.testo(); if (BAD.test(t1)) dif(c, etichetta + ': testo rotto «' + (t1.match(BAD) || [''])[0] + '»');
  await H.chiudi();
}
const sceneCerimonia = () => scenaPartita('scena-cerimonia', ['ceremony', 'ended'], 'fine partita/cerimonia', null);
const sceneIntervista = () => scenaPartita('scena-intervista', ['ended', 'ceremony'], 'intervista post partita', '[data-cpm="intervista231"]');
const sceneSpogliatoio = () => scenaPartita('scena-spogliatoio', ['playing'], 'dopo spogliatoio/ingresso (inizio partita)', null);

async function infortunio() {
  const c = 'infortunio-lungo'; const H = await nuova(c, { age: 27, ovr: 78, stats: STATS(78) });
  for (let i = 0; i < 8; i++) await H.step();
  const s0 = await H.snap(); const w0 = s0.week;
  await H.page.evaluate(() => window.__CPM_CAREER.patch({ injured: true, injuryWeeks: 20, originalInjuryWeeks: 20, injuryType: 'Rottura del legamento crociato', injurySeverity: 'grave', returnPenaltyWeeks: 0, justRecovered: false }));
  await sleep(500); let prec = 20, giocate = 0, negativo = false, saliti = 0; const m0 = (s0.matches | 0);
  for (let i = 0; i < 140; i++) { const r = await H.step(); if (typeof r === 'string' && r.startsWith('error:')) { dif(c, 'step ' + r); break; } const s = await H.snap(); if (!s) continue;
    if ((await H.screen()) === 'seasonAwards') await gala(H); if ((await H.screen()) === 'seasonEnd') break;
    const wr = s.injured ? (s.injuryWeeks | 0) : 0; if (wr < 0) negativo = true; if (wr > prec) saliti++; prec = wr; if (!s.injured && prec === 0 && s.week - w0 >= 18) break; }
  const s1 = await H.snap(); ris(c, `settimana ${w0}→${s1.week} · infortunato=${s1.injured} settimane=${s1.injuryWeeks} penalita'=${s1.returnPenaltyWeeks} recuperato=${s1.justRecovered} · partite ${m0}→${s1.matches} · log infortunio: ${(s1.log || []).filter(x => /infortun|recuper|rientr/i.test(x)).length} righe`);
  if (negativo) dif(c, 'settimane di infortunio negative'); if (saliti) dif(c, 'le settimane di infortunio sono SALITE durante l\'infortunio (' + saliti + ' volte)');
  if ((s1.matches | 0) - m0 > 2) dif(c, `${(s1.matches | 0) - m0} partite giocate da infortunato grave`);
  if (s1.week - w0 >= 22 && s1.injured) dif(c, 'dopo 20+ settimane l\'infortunio di 20 non e\' guarito');
  const t = await H.testo(); if (BAD.test(t)) dif(c, 'testo rotto a schermo: ' + (t.match(BAD) || [''])[0]);
  await H.chiudi();
}
async function esonero() {
  const c = 'esonero'; const H = await nuova(c, { age: 26, ovr: 70, stats: STATS(70), week: 12, coach: { name: 'Mister Prova', style: 'Difensivo' } });
  await H.page.evaluate(() => { const C = window.__CPM_CAREER, P = C.snapshot(); const mh = []; for (let i = 0; i < 7; i++) mh.push({ season: P.season, week: P.week - 7 + i, opp: 'X' + i, won: false, drew: false, rating: 5.5, goals: 0, assists: 0, result: '0-2' });
    const st = (P.standings || []).map((x, i) => x.id === P.club.id ? { ...x, played: 11, losses: 11, pts: 0, gf: 2, ga: 25, gd: -23 } : { ...x, played: 11, wins: 6, pts: 18 + (i % 5), gf: 15, ga: 9, gd: 6 }); C.patch({ matchHistory: mh, standings: st }); C.goTab('dashboard'); });
  await sleep(1200);
  const vis = await H.page.getByText('Il club ha esonerato il mister').count(); ris(c, 'riquadro «Il club ha esonerato il mister» visibile: ' + vis);
  if (!vis) { dif(c, 'esonero non scatta con 7 gare e 5+ sconfitte, ultimo posto, week 12'); await H.chiudi(); return; }
  const p0 = await H.snap(); const clicked = await H.page.evaluate(() => { const el = [...document.querySelectorAll('div')].filter(d => /Il club ha esonerato il mister/.test(d.textContent || '') && d.querySelector('button')).pop(); const b = el && el.querySelector('button'); if (b) { b.click(); return b.textContent; } return null; });
  await sleep(1500); const p1 = await H.snap(); ris(c, `bottone: «${clicked}» · mister ${p0.coach && p0.coach.name} → ${p1.coach && p1.coach.name} · esame ${JSON.stringify(p1.newCoachExam)} · storico mister ${(p1.coachHistory || []).length}`);
  if (!p1.coach || p1.coach.name === 'Mister Prova') dif(c, 'il mister non e\' cambiato dopo l\'esonero'); if (!p1.newCoachExam) dif(c, 'manca l\'esame del nuovo mister');
  const nEs = (p1.diary || []).filter(e => /Esonero: arriva/.test(String(e.headline || ''))).length; if (nEs !== 1) dif(c, `voci di diario sull'esonero: ${nEs} (attesa 1)`);
  const pr = await ricaricaDopo(H, c, 'esonero ricaricato', stato(p1)); await sleep(2500);
  const p2 = await H.snap(); if (p2) { const sv = await H.page.getByText('Il club ha esonerato il mister').count(); if (sv) dif(c, 'dopo la ricarica il mister viene esonerato di nuovo'); if (p2.coach && p1.coach && p2.coach.name !== p1.coach.name) dif(c, `dopo la ricarica il mister e' cambiato (${p1.coach.name} → ${p2.coach.name})`); const nE2 = (p2.diary || []).filter(e => /Esonero: arriva/.test(String(e.headline || ''))).length; if (nE2 !== 1) dif(c, `dopo la ricarica voci d'esonero nel diario: ${nE2}`); }
  for (let i = 0; i < 30; i++) { const r = await H.step(); if (typeof r === 'string' && r.startsWith('error:')) { dif(c, 'step ' + r); break; } }
  const t = await H.testo(); if (BAD.test(t)) dif(c, 'testo rotto: ' + (t.match(BAD) || [''])[0]);
  await H.chiudi();
}
async function gennaio() {
  const c = 'cambio-gennaio'; let H = null, s0 = null, ok = false;
  for (let tent = 0; tent < 10 && !ok; tent++) {
    if (H) await H.chiudi();
    H = await nuova(c, { age: 25, ovr: 76, stats: STATS(76), week: 19, contract: { duration: 3, wage: 7000, expiresAtSeason: 3 }, name: 'Maldestro gennaio ' + tent });
    await H.step(); s0 = await H.snap();
    await H.page.evaluate(() => window.__CPM_CAREER.forceOffer()).catch(() => {}); await sleep(700); const t = await H.testo();
    const tipo = ((t.match(/Offerta:[^\n]{0,60}/) || [''])[0]); ris(c, `tentativo ${tent} (settimana ${s0.week}): ${tipo || 'nessuna offerta visibile'}`);
    if (/Offerta:/.test(t) && /trasferimento definitivo/i.test(t)) { const b = H.page.getByRole('button', { name: /^accetta/i }).first(); if (await b.count()) { await b.click({ timeout: 5000 }).catch(() => {}); await sleep(2000); ok = true; } }
  }
  if (!ok) { ris(c, 'NON PROVATO: nessuna offerta di trasferimento definitivo in 10 tentativi'); await H.chiudi(); return; }
  for (let i = 0; i < 4; i++) await H.step();
  const s1 = await H.snap(); ris(c, `week ${s0.week}→${s1.week} · club ${s0.club.n} (${s0.club.lg}) → ${s1.club.n} (${s1.club.lg}) · contratto ${JSON.stringify(s1.contract)} · classifica ${(s1.standings || []).length} · calendario ${(s1.calendar || []).length}`);
  if (s1.club.id === s0.club.id) ris(c, 'il club non e\' cambiato (offerta di rinnovo/stesso club)'); 
  if (!(s1.standings || []).find(t => t.id === s1.club.id)) dif(c, 'nuovo club assente dalla classifica');
  if ((s1.calendar || []).some(m => m.opponentId === s1.club.id)) dif(c, 'il calendario contiene il proprio club come avversario');
  if (!s1.contract || !(s1.contract.duration > 0)) dif(c, 'contratto del nuovo club non valido: ' + JSON.stringify(s1.contract));
  if ((s1.totalMatches | 0) < (s0.totalMatches | 0) || (s1.totalGoals | 0) < (s0.totalGoals | 0)) dif(c, 'totali di carriera scesi dopo il trasferimento');
  const trasf = (s1.history || []).filter(h => /trasfer|ceduto|arriv/i.test(JSON.stringify(h))).length; ris(c, 'voci di storico con trasferimento: ' + trasf);
  for (let i = 0; i < 400; i++) { const r = await H.step(); if (typeof r === 'string' && r.startsWith('error:')) { dif(c, 'step ' + r); break; } if ((await H.screen()) === 'seasonAwards') await gala(H); if ((await H.screen()) === 'seasonEnd') { await H.page.evaluate(() => window.__CPM_CAREER.startNewSeason()).catch(() => {}); await sleep(900); break; } }
  const s2 = await H.snap(); ris(c, `dopo il rollover: S${s2.season} club ${s2.club.n} contratto ${JSON.stringify(s2.contract)} classifica ${(s2.standings || []).length}`);
  if (s2.club.id !== s1.club.id && !s2.loan) dif(c, 'dopo il rollover il club e\' cambiato senza motivo: ' + s1.club.n + ' → ' + s2.club.n);
  await H.chiudi();
}


/* ───────── intervista post partita: ricarica a meta', premi e risposte non persi ne' contati due volte ───────── */
async function intervista() {
  const c = 'scena-intervista'; const H = await nuova(c, { age: 25, ovr: 80, stats: STATS(80), diary: [] });
  const apre = async () => { await H.page.evaluate(() => window.__CPM_CAREER.forceInterview('win')); return H.page.waitForSelector('[data-cpm="intervista231"]', { timeout: 15000 }).then(() => true).catch(() => false); };
  if (!(await apre())) { ris(c, 'NON PROVATO: intervista non aperta da forceInterview'); await H.chiudi(); return; }
  const pre = stato(await H.snap()); await sleep(1500); ris(c, 'intervista aperta, ricarico a meta\': ' + JSON.stringify(pre));
  const dopo = await ricaricaDopo(H, c, 'intervista ricaricata a meta\'', pre); await sleep(1500);
  const ancora = await H.page.locator('[data-cpm="intervista231"]').count(); ris(c, 'intervista ancora aperta dopo la ricarica: ' + ancora);
  if (dopo && pre && (dopo.morale !== pre.mo || (dopo.diary || []).length !== pre.di)) dif(c, `effetti applicati a intervista non finita (morale ${pre.mo}→${dopo.morale}, diario ${pre.di}→${(dopo.diary || []).length})`);
  if (!(await apre())) { ris(c, 'seconda apertura non riuscita'); await H.chiudi(); return; }
  const m0 = stato(await H.snap());
  for (let k = 0; k < 6; k++) { const ok = await H.page.evaluate(() => { const r = document.querySelector('[data-cpm="intervista231"]'); if (!r) return 'chiusa'; const bs = [...r.querySelectorAll('button')].filter(b => b.offsetParent !== null && !b.disabled); const x = bs.find(b => !/Chiudi|Salta/i.test(b.textContent || '')) || bs[0]; if (!x) return 'nessun-tasto'; x.click(); return 'click'; }); if (ok === 'chiusa') break; await sleep(900); }
  await sleep(1200); const m1 = await H.snap(); ris(c, `risposte date: morale ${m0.mo}→${m1.morale} popolarita' ${m0.po}→${m1.popularity} diario ${m0.di}→${(m1.diary || []).length}`);
  doppi(m1).forEach(m => dif(c, 'dopo le risposte: ' + m));
  const p2 = await ricaricaDopo(H, c, 'dopo risposte e ricarica', stato(m1)); await sleep(1000);
  if (p2 && (p2.morale !== m1.morale || (p2.popularity | 0) !== (m1.popularity | 0) || (p2.diary || []).length !== (m1.diary || []).length)) dif(c, `risposte perse o doppie dopo la ricarica (morale ${m1.morale}→${p2.morale}, pop ${m1.popularity}→${p2.popularity}, diario ${(m1.diary || []).length}→${(p2.diary || []).length})`);
  await H.chiudi();
}
/* ───────── rigori finali di coppa e cerimonia col trofeo: ricarica a meta' ───────── */
async function rigori() {
  const c = 'scena-rigori'; const T = (p) => ({ tm: p.totalMatches | 0, cup: JSON.stringify((p.cup || {})).slice(0, 160), champ: !!(p.cup && p.cup.champion), tro: JSON.stringify(p.trophies || p.titles || null).slice(0, 120), di: (p.diary || []).length, mh: (p.matchHistory || []).length, w: p.week });
  for (const fase of ['shootout', 'ceremony']) {
    const cc = c + '-' + fase; const pg = await apriLotteria296(browser, port, { pc: false, flag: process.env.CPM_GLB === '1' ? '__CPM_GLB,__CPM_FESTA387' : '__CPM_FESTA387' });
    pg.on('pageerror', e => console.log('PAGEERROR', cc, String(e.message).slice(0, 200)));
    const raggiunta = await pg.waitForFunction((f) => window.__CPM_PHASE && window.__CPM_PHASE() === f, fase, { timeout: 280000, polling: 300 }).then(() => true).catch(() => false);
    if (!raggiunta) { ris(cc, 'NON RAGGIUNTA la fase ' + fase); await pg.close(); continue; }
    await sleep(fase === 'ceremony' ? 4000 : 2500);
    const pre = await pg.evaluate(() => { try { return window.__CPM_CAREER.snapshot(); } catch (e) { return null; } }); ris(cc, 'ricarico a meta\' ' + fase + ': ' + JSON.stringify(pre ? T(pre) : null));
    await pg.reload({ waitUntil: 'load', timeout: 90000 }).catch(e => dif(cc, 'reload ' + e.message.slice(0, 60)));
    await pg.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 60000 }).catch(() => dif(cc, 'la pagina non rimonta'));
    await sleep(1500);
    try { await pg.getByText('CONTINUA', { exact: false }).first().click({ timeout: 6000 }); await pg.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); } catch (e) { dif(cc, 'CONTINUA non raggiungibile'); await pg.close(); continue; }
    await sleep(5000);
    const post = await pg.evaluate(() => { try { return { p: window.__CPM_CAREER.snapshot(), side: localStorage.getItem('cpm-pending-mr') ? 'presente' : 'consumato', ph: window.__CPM_PHASE && window.__CPM_PHASE() }; } catch (e) { return null; } });
    if (!post || !post.p) { dif(cc, 'stato non leggibile dopo la ricarica'); await pg.close(); continue; }
    ris(cc, `dopo la ricarica (fase ${post.ph}, sidecar ${post.side}): ${JSON.stringify(T(post.p))}`);
    doppi(post.p).forEach(m => dif(cc, m));
    if (pre && (post.p.totalMatches | 0) < (pre.totalMatches | 0)) dif(cc, 'partite perse dal salvataggio');
    if ((post.p.totalMatches | 0) > 2) dif(cc, 'partita contata ' + post.p.totalMatches + ' volte');
    const tx = await pg.evaluate(() => document.body.innerText).catch(() => ''); if (BAD.test(tx)) dif(cc, 'testo rotto «' + (tx.match(BAD) || [''])[0] + '»');
    await pg.close();
  }
}


/* ── [giro 1245, seguito 23/12] tre percorsi che le campagne non coprivano: Nazionale SENZA infortuni iniettati, trasferimento all'estero, ritiro ── */
async function nazionale() {
  const c = 'nazionale'; const H = await nuova(c, { age: 26, ovr: 90, stats: STATS(90), nationalCaps: 8, nationalGoals: 2, contract: { duration: 5, wage: 30000, expiresAtSeason: 5 } });
  let caps0 = 8, prec = 8, schermate = new Set(), convocato = 0;
  for (let i = 0; i < 1600; i++) {
    const r = await H.step(); if (typeof r === 'string' && r.startsWith('error:')) { dif(c, 'step ' + r); break; }
    const sc = await H.screen(); if (sc) schermate.add(sc); if (sc === 'seasonAwards') await gala(H);
    if (sc === 'seasonEnd') { const ok = await H.page.evaluate(() => window.__CPM_CAREER.startNewSeason()).catch(e => 'error:' + e.message); if (ok !== true) dif(c, 'startNewSeason: ' + String(ok).slice(0, 100)); await sleep(700); }
    const st = await H.snap(); if (!st) continue;
    if (st.injury) await H.page.evaluate(() => { try { window.__CPM_CAREER.patch({ injury: null }); } catch (e) {} });
    if ((st.nationalCaps | 0) < prec) dif(c, `presenze in Nazionale scese ${prec}→${st.nationalCaps}`); if ((st.nationalCaps | 0) > prec) convocato++; prec = st.nationalCaps | 0;
    if (st.season > 4 || sc === 'careerEnd') break;
  }
  const f = await H.snap(); const tx = await H.testo();
  ris(c, `presenze ${caps0}→${f && f.nationalCaps} · gol ${f && f.nationalGoals} · incrementi ${convocato} · stagione ${f && f.season} · schermate ${[...schermate].join(',')}`);
  if (!(f && (f.nationalCaps | 0) > caps0)) dif(c, `nessuna convocazione in ${f && f.season} stagioni con ovr 90 e nessun infortunio (presenze ${caps0}→${f && f.nationalCaps})`);
  if (BAD.test(tx)) dif(c, 'testo rotto: ' + (tx.match(BAD) || [''])[0]);
  if (H.err.length) dif(c, 'errori: ' + H.err.slice(0, 2).join(' | '));
  await H.chiudi();
}
async function estero() {
  const c = 'estero'; const H = await nuova(c, { age: 24, ovr: 74, stats: STATS(74), contract: { duration: 3, wage: 9000, expiresAtSeason: 3 } });
  for (let k = 0; k < 6; k++) await H.step();
  const s0 = await H.snap(); const lg0 = s0 && s0.club && s0.club.lg, nat0 = s0 && s0.club && s0.club.nat;
  const cid = await H.page.evaluate(([lg, nat]) => { const L = CLUBS.filter(x => x && !x.isU18 && x.lg !== lg && x.nat !== nat && !/-nt$/.test(String(x.id || ''))); L.sort((a, b) => (b.p || 0) - (a.p || 0)); return L.length ? L[Math.min(2, L.length - 1)].id : null; }, [lg0, nat0]);
  if (!cid) { ris(c, 'NON PROVATO: nessun club di un\'altra lega/nazione'); await H.chiudi(); return; }
  let accettato = false;
  for (let i = 0; i < 40 && !accettato; i++) {
    await H.page.evaluate((cid) => { try { return window.__CPM_CAREER.forceOffer(cid); } catch (e) { return 'error:' + e.message; } }, cid); await sleep(500);
    const ok = await H.page.evaluate(() => { try { return window.__CPM_CAREER.acceptOffer(); } catch (e) { return 'error:' + e.message; } }); await sleep(1500);
    const sx = await H.snap(); if (sx && sx.club && sx.club.id === cid) { accettato = true; if (i > 0) ris(c, 'accettata al tentativo ' + i); }
    else if (i === 0) ris(c, 'acceptOffer -> ' + ok + ' · club ' + (sx && sx.club && sx.club.id));
  }
  if (!accettato) { ris(c, 'NON PROVATO: l\'offerta non e\' arrivata'); await H.chiudi(); return; }
  for (let k = 0; k < 40; k++) { const sc = await H.screen(); if (sc === 'career' || sc === 'dashboard') break; const b = H.page.getByRole('button', { name: /inizia|avanti|continua|ok|vai|firma|conferma/i }).first(); if (await b.count()) await b.click({ timeout: 3000 }).catch(() => {}); await sleep(600); }
  const s1 = await H.snap(); ris(c, `da ${s0.club.n} (${lg0}) a ${s1 && s1.club && s1.club.n} (${s1 && s1.club && s1.club.lg}) · contratto ${JSON.stringify(s1 && s1.contract)}`);
  if (!s1 || !s1.club || s1.club.id !== cid) dif(c, `dopo l'accettazione il club non e' ${cid}: ${s1 && s1.club && s1.club.id}`);
  if (s1 && s1.club && !(s1.standings || []).find(t => t.id === s1.club.id)) dif(c, 'il club estero non e\' nella classifica');
  if (s1 && s1.club && (s1.standings || []).length < 12) dif(c, `classifica con ${(s1.standings || []).length} squadre`);
  const st0 = s1 && s1.season; let rollover = false;
  for (let i = 0; i < 700 && !rollover; i++) {
    if ((await H.screen()) === 'seasonAwards') await gala(H);
    if ((await H.screen()) === 'seasonEnd') { await H.page.evaluate(() => window.__CPM_CAREER.startNewSeason()).catch(() => {}); await sleep(800); }
    const r = await H.step(); if (typeof r === 'string' && r.startsWith('error:')) { dif(c, 'step ' + r); break; }
    const x = await H.snap(); if (x && x.season > st0) { rollover = true; if (x.club && x.club.id !== cid && !x.loan) ris(c, `dopo la stagione il club e' ${x.club.n}`); if (x.club && !(x.standings || []).find(t => t.id === x.club.id)) dif(c, 'dopo il rollover il club non e\' nella classifica'); }
  }
  const tx = await H.testo(); if (BAD.test(tx)) dif(c, 'testo rotto: ' + (tx.match(BAD) || [''])[0]);
  if (H.err.length) dif(c, 'errori: ' + H.err.slice(0, 2).join(' | '));
  await H.chiudi();
}
async function contratti() {
  /* [giro 1650] anni scritti nell'offerta vs contratto dopo la firma e dopo il cambio stagione (10 trasferimenti) */
  const c = 'contratti'; const H = await nuova(c, { age: 24, ovr: 74, stats: STATS(74), contract: { duration: 3, wage: 9000, expiresAtSeason: 3 } });
  for (let k = 0; k < 6; k++) await H.step();
  for (let n = 0; n < 10; n++) {
    const s0 = await H.snap();
    const cid = await H.page.evaluate(([n, cur]) => { const L = CLUBS.filter(x => x && !x.isU18 && x.id !== cur && !/-nt$/.test(String(x.id || ''))); return L[(n * 7 + 3) % L.length].id; }, [n, s0.club.id]);
    await H.page.evaluate((cid) => window.__CPM_CAREER.forceOffer(cid), cid); await sleep(900);
    const t = await H.page.evaluate(() => { const e = document.querySelector('[data-cpm="offerta-v2"]'); return e ? e.innerText : ''; }); const m = (t.match(/(\d)\s*ann[io][^\n]{0,40}/i) || ['(offerta non letta)'])[0]; const tipo = (t.match(/(trasferimento definitivo|prestito con obbligo|prestito con opzione|prestito)/i) || [''])[0];
    await H.page.evaluate(() => window.__CPM_CAREER.acceptOffer()); await sleep(1500);
    const s1 = await H.snap();
    ris(c, `n${n} S${s0.season}W${s0.week} età ${s0.age} · offerta «${m}» ${tipo} · dopo firma ${JSON.stringify(s1.contract)} club ${s1.club && s1.club.id === cid ? 'ok' : s1.club && s1.club.id} prestito ${s1.loan ? s1.loan.type : 'no'}`);
    for (let k = 0; k < 40; k++) { const sc = await H.screen(); if (sc === 'dashboard' || sc === 'career') break; const b = H.page.getByRole('button', { name: /inizia|avanti|continua|ok|vai|firma|conferma/i }).first(); if (await b.count()) await b.click({ timeout: 3000 }).catch(() => {}); await sleep(500); }
    for (let k = 0; k < 8; k++) await H.step();
  }
  await H.chiudi();
}
async function ritiro() {
  const c = 'ritiro'; const H = await nuova(c, { age: 39, ovr: 58, stats: STATS(58), contract: { duration: 3, wage: 4000, expiresAtSeason: 3 } });
  /* a 40 anni il passaggio di stagione chiude la carriera (src/18, newAgePre>=40): si arriva a fine stagione senza passare dall'apertura di un salvataggio sintetico */
  await H.page.evaluate(() => window.__CPM_CAREER.patch({ week: 36, weekLived: false, openingDone: true, presidentModalSeason: 1, jerseyNumSeason: 1 })); await sleep(500);
  let fine = false; const schermate = [];
  for (let i = 0; i < 2000 && !fine; i++) {
    const sc = await H.screen(); if (sc && schermate[schermate.length - 1] !== sc) schermate.push(sc);
    if (sc === 'careerEnd' || sc === 'retired') { fine = true; break; }
    if (sc === 'seasonAwards') await gala(H);
    if (sc === 'seasonEnd') { await H.page.evaluate(() => window.__CPM_CAREER.startNewSeason()).catch(() => {}); await sleep(800); }
    const r = await H.step(); if (typeof r === 'string' && r.startsWith('error:')) { dif(c, 'step ' + r); break; }
    const st = await H.snap(); if (st && st.injury) await H.page.evaluate(() => { try { window.__CPM_CAREER.patch({ injury: null }); } catch (e) {} });
    /* src/18 ~8230: con player.retired la schermata disegnata e' sempre quella di fine carriera, qualunque sia lo stato `screen` */
    if (st && st.retired) { /* ritirato: si arriva alla fine con i TASTI del giocatore, mai col banco */
      for (let k = 0; k < 40; k++) { const sc2 = await H.screen(); const tx0 = await H.testo(); if (sc2 === 'careerEnd' || /la tua carriera e' finita|carriera conclusa|hall of fame|eredit|legacy/i.test(tx0)) { fine = true; ris(c, `fine carriera dopo ${k} tocchi veri · schermata ${sc2}: «${tx0.replace(/\s+/g, ' ').slice(0, 140)}»`); break; }
        const tasti = await H.page.evaluate(() => [...document.querySelectorAll('button')].filter(b => !b.disabled && b.offsetParent).map(b => b.innerText.replace(/\s+/g, ' ').trim().slice(0, 28)));
        if (k < 6) ris(c, `ritirato · schermata ${sc2} · tasti: ${tasti.slice(0, 8).join(' | ')}`);
        if (tasti.some(t => /rivivi la carriera/i.test(t))) { const rv = H.page.getByRole('button', { name: /rivivi la carriera/i }).first(); await rv.click({ timeout: 3000 }).catch(() => {}); await sleep(1500); const tr = await H.testo(); fine = true; ris(c, `fine carriera: «Rivivi la carriera» dopo ${k} tocchi veri · schermata ${await H.screen()}: «${tr.replace(/\s+/g, ' ').slice(0, 220)}»`); if (BAD.test(tr)) dif(c, 'testo rotto nella fine carriera: ' + (tr.match(BAD) || [''])[0]); break; }
        const bt = H.page.getByRole('button', { name: /apri la busta|salta il gal|vai al bilancio|continua|avanti|chiudi|ritir|concludi|fine|ok$/i }).first(); if (await bt.count()) await bt.click({ timeout: 3000 }).catch(() => {}); await sleep(900); }
      if (!fine) dif(c, 'ritirato, ma coi tasti veri non si arriva alla schermata di fine carriera'); break; }
    if (i % 100 === 0) ris(c, `diag passo ${i}: r=${r} S${st && st.season}W${st && st.week} eta=${st && st.age} schermata=${sc} svincolato=${st && st.contractExpired} ritirato=${st && st.retired}`);
    if (st && st.season > 8) break;
    if (st && st.contractExpired) { const b = H.page.getByRole('button', { name: /ritir|chiudi la carriera|smetto/i }).first(); if (await b.count()) { await b.click({ timeout: 3000 }).catch(() => {}); await sleep(800); } else { await H.page.evaluate(() => window.__CPM_CAREER.patch({ contractExpired: false, contract: { duration: 1, wage: 4000, expiresAtSeason: (window.__CPM_CAREER.get && window.__CPM_CAREER.get().season || 1) + 1 } })).catch(() => {}); } }
  }
  const f = await H.snap(); const tx = await H.testo();
  ris(c, `fine carriera raggiunta: ${fine} · eta ${f && f.age} · stagione ${f && f.season} · schermate ${schermate.join('>')}`);
  if (!fine) dif(c, `la carriera non finisce a ${f && f.age} anni in ${f && f.season} stagioni (ultima schermata ${schermate[schermate.length - 1]})`);
  if (fine) { ris(c, 'schermata finale: ' + tx.replace(/\s+/g, ' ').slice(0, 220)); if (BAD.test(tx)) dif(c, 'testo rotto nella schermata finale: ' + (tx.match(BAD) || [''])[0]); }
  if (H.err.length) dif(c, 'errori: ' + H.err.slice(0, 2).join(' | '));
  await H.chiudi();
}

const CASI = { contratti, nazionale, estero, ritiro, 'scena-intervista2': intervista, 'scena-rigori': rigori, 'infortunio-lungo': infortunio, esonero, 'cambio-gennaio': gennaio, 'scena-festa': sceneFesta, 'scena-cerimonia': sceneCerimonia, 'scena-intervista': sceneIntervista, 'scena-spogliatoio': sceneSpogliatoio, prestito, '438': ultimo438, cento, sfondo, ricarica, doppio, vecchio };
for (const k of (CASO === 'tutti' ? Object.keys(CASI) : CASO.split(','))) { if (!CASI[k]) continue; console.log('== CASO', k); try { await CASI[k](); } catch (e) { dif(k, 'sonda caduta: ' + String(e.message).slice(0, 160)); } }
console.log('DIFETTI-TOTALI', totale);
await browser.close(); srv.close(); process.exit(0);
