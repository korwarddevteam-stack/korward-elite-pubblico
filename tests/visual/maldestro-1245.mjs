#!/usr/bin/env node
/* [giro 1245 · PO-1472, seguito] SONDA «GIOCATORE MALDESTRO + CASI DI CARRIERA» (non guardiano: esce 0, l'esito sta nelle righe DIFETTO/RIS).
   Casi di carriera: prestito (parte, rientro, classifica), ultimo contratto PO-438 (carta e strada), 100 presenze in Nazionale (PO-441).
   Giocatore maldestro: app in sfondo e ritorno, ricarica a meta' partita e durante le scene 3D, tocchi doppi sui tasti principali,
   salvataggi vecchi (campi mancanti, versione bassa) caricati sulla versione attuale.
   Uso: CPM_CASO=prestito|438|cento|sfondo|ricarica|doppio|vecchio|tutti node maldestro-1245.mjs */
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, sleep } from './lib/harness.mjs';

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
  const c = 'prestito'; const H = await nuova(c, { age: 21, ovr: 62, stats: STATS(62), contract: { duration: 3, wage: 5000, expiresAtSeason: 3 } });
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
  const stag0 = s0 && s0.season; let rit = false;
  for (let i = 0; i < 700; i++) {
    if ((await H.screen()) === 'seasonAwards') await gala(H);
    if ((await H.screen()) === 'seasonEnd') { const ok = await H.page.evaluate(() => window.__CPM_CAREER.startNewSeason()).catch(e => 'error:' + e.message); if (ok !== true) dif(c, 'startNewSeason: ' + String(ok).slice(0, 120)); await sleep(800); }
    const r = await H.step(); if (typeof r === 'string' && r.startsWith('error:')) { dif(c, 'step ' + r); break; }
    const s = await H.snap(); if (!s) continue;
    if (i % 60 === 0) ris(c, `diag passo ${i}: S${s.season}W${s.week} r=${r} schermata=${await H.screen()} club=${s.club && s.club.n} svincolato=${s.contractExpired} loan=${!!s.loan}`);
    if (s.season > stag0) { rit = true; ris(c, `rollover S${s.season}: club ${s.club && s.club.n} · loan ${JSON.stringify(s.loan)} · contratto ${JSON.stringify(s.contract)} · classifica ${(s.standings || []).length}`);
      if (s.loan && s.loan.type === 'prestito') dif(c, 'prestito semplice ancora attivo dopo il rollover');
      if (s.club && s.club.id !== clubPrima && !s.loan) dif(c, `fine prestito: non e' tornato al club madre (${s.club.n})`);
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
  await sleep(1200); const mid = stato(await H.snap()); ris(c, `${etichetta}: ricarico qui (fase ${await H.page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => '?')})`);
  await ricaricaDopo(H, c, etichetta, mid);
  const fin = await assesta(H, c, etichetta, pre); if (fin && pre) ris(c, `${etichetta}: partite ${pre.tm}→${fin.totalMatches} · storico ${pre.mh}→${(fin.matchHistory || []).length}`);
  await H.chiudi();
}
const sceneCerimonia = () => scenaPartita('scena-cerimonia', ['ceremony', 'ended'], 'fine partita/cerimonia', null);
const sceneIntervista = () => scenaPartita('scena-intervista', ['ended', 'ceremony'], 'intervista post partita', '[data-cpm="intervista231"]');
const sceneSpogliatoio = () => scenaPartita('scena-spogliatoio', ['playing'], 'dopo spogliatoio/ingresso (inizio partita)', null);

const CASI = { 'scena-festa': sceneFesta, 'scena-cerimonia': sceneCerimonia, 'scena-intervista': sceneIntervista, 'scena-spogliatoio': sceneSpogliatoio, prestito, '438': ultimo438, cento, sfondo, ricarica, doppio, vecchio };
for (const k of (CASO === 'tutti' ? Object.keys(CASI) : CASO.split(','))) { if (!CASI[k]) continue; console.log('== CASO', k); try { await CASI[k](); } catch (e) { dif(k, 'sonda caduta: ' + String(e.message).slice(0, 160)); } }
console.log('DIFETTI-TOTALI', totale);
await browser.close(); srv.close(); process.exit(0);
