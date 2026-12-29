#!/usr/bin/env node
/* [giri 2653-2654 · PO-2880/2881] GUARDIANO primi-minuti-2653 — chi apre il gioco per la prima volta.
   Percorso vero (senza ?cpmtest=1), telefono 384x758, dito vero:
   A  da «Nuova carriera» al calcio d'inizio del primo provino: i tre passi scritti senza spiegazioni doppie, pre-partita del provino senza
      il terzo tasto, e al calcio d'inizio la guida passo per passo (giro 2655), a partita ferma, che si salta con un tocco;
   B  giocato il primo provino coi soli momenti salienti, UN tocco porta alla pre-partita del secondo;
   C  dalle offerte alla Home: gol e media scritti una volta; in Home UNA scheda di guida; «Avvia Stagione» parte dai passi uno alla
      volta (giro 3086, Antonio 27/12 «L'avvio di stagione completo deve essere il default»); da li' «Veloce» apre UNA finestra con gli obiettivi
      veri e «Avvia la stagione»: tre tocchi in tutto; dopo si e' in Home, senza altre finestre e senza «Hai poco tempo?».
   Verde: tutto. --rosso (__CPM_NO_G2653 e __CPM_NO_G2654): A, B e C devono cadere tutti e tre. CPM_FOTO=<cartella> salva le foto.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node primi-minuti-2653.mjs [--rosso] */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso'), FOTO = process.env.CPM_FOTO || ''; if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
const TESTO = process.env.CPM_TESTO || '', [W, H] = (process.env.CPM_VP || '384x758').split('x').map(Number);
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(); const errori = [], cade = { A: [], B: [], C: [] };
const no = (k, c, m) => { if (!c) cade[k].push(m); console.log(`  ${c ? '✓' : '✗'} ${k} ${m}`); };
const P = { name: 'Dario Ferrante', nation: 'Italia', avatarId: 0, age: 16, position: 'Attaccante', proStatus: 'u18', isU18: true, season: 1, week: 1,
  stats: { 'velocità': 62, tecnica: 62, fisico: 62, 'mentalità': 62, tiro: 62, passaggio: 62, dribbling: 62, posizionamento: 62 }, ovr: 62,
  totalGoals: 0, totalAssists: 0, totalMatches: 0, goals: 0, assists: 0, matches: 0, morale: 70, form: 70, coachTrust: 60, fatigue: 0, popularity: 20,
  log: [], history: [], matchHistory: [], transferOffers: [], offerHistory: [], contract: { duration: 1, wage: 577, expiresAtSeason: 2 }, trialsDone: 0, trialStats: [], u18Seasons: 0 };
const RES = [{ goals: 1, assists: 1, rating: 7.4 }, { goals: 1, assists: 0, rating: 7.1 }, { goals: 1, assists: 1, rating: 7.6 }];
async function apri(busta) {
  const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true, deviceScaleFactor: FOTO ? 2 : 1 }); const p = await ctx.newPage();
  p.on('pageerror', e => errori.push(e.message.slice(0, 160))); await installCdnRoutes(p);
  await p.addInitScript(([d, r, t]) => { window.__CPM_GLB = false; window.__CPM_RIEPILOGO915 = 1; if (r) { window.__CPM_NO_G2653 = 1; window.__CPM_NO_G2654 = 1; }
    if (!sessionStorage.getItem('p2653')) { sessionStorage.setItem('p2653', '1'); localStorage.clear(); if (t) localStorage.setItem('cpm-testo-grande', t); if (d) { localStorage.setItem('cpm-intro-seen', '1'); localStorage.setItem('cpm-trial-prog', JSON.stringify(d)); } } }, [busta, ROSSO, TESTO]);
  await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 }); return p;
}
const testo = p => p.evaluate(() => (document.body.innerText || '').replace(/\s+/g, ' '));
const attendi = async (f, ms = 20000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const v = await f(); if (v) return v; await sleep(150); } return null; };
/* tocca il tasto piu' interno col testo dato, se e' davvero in vista e libero */
const tocca = (p, re, ms = 20000) => attendi(async () => { const q = await p.evaluate(s => { const R = new RegExp(s, 'i'); const e = [...document.querySelectorAll('button')].find(x => !x.disabled && x.getBoundingClientRect().height > 8 && R.test((x.innerText || '').replace(/\s+/g, ' ').trim())); if (!e) return null;
  let r = e.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) { e.scrollIntoView({ block: 'center' }); r = e.getBoundingClientRect(); } const x = r.x + r.width / 2, y = r.y + r.height / 2, h = document.elementFromPoint(x, y); return h && (h === e || e.contains(h)) ? { x, y } : null; }, re); if (!q) return null; await p.touchscreen.tap(q.x, q.y); return true; }, ms);
const innerH = k => H * k;
const foto = async (p, n) => { if (FOTO) await p.screenshot({ path: `${FOTO}/${ROSSO ? 'prima' : 'dopo'}-${n}.jpg`, type: 'jpeg', quality: 82 }); };
try {
  { const p = await apri(null); console.log('A) dall\'icona al calcio d\'inizio del primo provino');
    await attendi(async () => /Nuova carriera/i.test(await testo(p)), 60000); const t0 = await testo(p); await foto(p, '1-titolo');
    no('A', /Gioca tre provini/.test(t0) && !/Gioca tre provini —/.test(t0), 'titolo: i tre passi senza spiegazioni');
    await tocca(p, '^⚽? ?nuova carriera'); await attendi(() => p.$('input'), 20000); await sleep(500);
    const inp = await p.$('input:not([type=file]):not([type=range])'); await inp.fill('Leo Prova'); await foto(p, '2-creazione');
    await tocca(p, '^inizia i provini'); for (let i = 0; i < 20 && !/PROVINO 1 DI 3/.test(await testo(p)); i++) { await tocca(p, '^salta(?! la guida)', 600); }
    await attendi(async () => /PROVINO 1 DI 3/.test(await testo(p)), 20000); await sleep(500); await foto(p, '3-provino');
    const t1 = await testo(p); console.log(`  scheda del provino 1: ${t1.split(' ').length} parole`); no('A', !/Come si gioca/i.test(t1), 'scheda del provino senza lezione');
    await tocca(p, 'inizia il provino'); await attendi(() => p.$('[data-cpm="gioca-336"]'), 30000); await sleep(400); await foto(p, '4-prepartita');
    no('A', !(await p.$('[data-cpm="salta-336"]')) && !!(await p.$('[data-cpm="solo-243"]')), 'pre-partita del provino: due strade, niente terzo tasto');
    for (let i = 0; i < 6 && await p.$('[data-cpm="solo-243"]'); i++) { await tocca(p, 'gioca solo i momenti', 4000); await sleep(1200); } for (let i = 0; i < 40; i++) { if (await p.$('[data-cpm="guida2655"]') || (await p.evaluate(() => /^(playing|hl_)/.test(window.__CPM_PHASE ? String(window.__CPM_PHASE()) : '')))) break; await tocca(p, '^salta(?! la guida)', 500); }
    /* [giro 2655] al posto della nuvoletta «Come si gioca» c'e' la guida passo per passo (guardiano suo: guida-2655). Qui: esce, sta nello schermo, e' corta, ferma il minuto, si salta. */
    const tip = await attendi(() => p.evaluate(() => { const e = document.querySelector('[data-cpm="guida2655"] [data-g2655="nuvola"]'); if (!e) return null; const r = e.getBoundingClientRect(); return { t: e.innerText.replace(/\s+/g, ' '), ok: r.top >= 0 && r.bottom <= innerHeight }; }), 15000);
    await foto(p, '5-come-si-gioca'); no('A', !!tip && /Quando la palla arriva a te/.test(tip.t) && tip.ok && tip.t.split(' ').length <= 32, `al calcio d'inizio il primo passo della guida (${tip ? tip.t.split(' ').length + ' parole' : 'assente'})`);
    const min = () => p.evaluate(() => (document.querySelector('[data-cpm="barra"]') || document.body).innerText.match(/(\d+)'/)?.[1] || null); const m0 = await min(); await sleep(3000); const m1 = await min();
    if (tip) { no('A', m0 === m1, `a guida aperta il minuto e' fermo (${m0} → ${m1})`); await p.click('[data-g2655="salta"]'); await sleep(500); if (await p.$('[data-g2655="salta-tutto"]')) await p.click('[data-g2655="salta-tutto"]')/* [giro 3781] prima chiede conferma */; await sleep(500); no('A', !(await p.$('[data-cpm="guida2655"]')), '«Salta la guida» la chiude'); }
    console.log('B) dal primo provino giocato alla pre-partita del secondo');
    const PROSSIMO = '^vai al provino 2'; const vede = () => p.evaluate(s => [...document.querySelectorAll('button')].some(x => new RegExp(s, 'i').test((x.innerText || '').trim())), PROSSIMO);
    for (const t = Date.now(); Date.now() - t < 300000 && !(await vede());) { const q = await p.evaluate(() => { const e = document.querySelector('[data-cpm="scelte-righe"] button:not([disabled]), [data-cpm="scelta-v2"] button:not([disabled])'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
      if (q) await p.touchscreen.tap(q.x, q.y); else await tocca(p, 'risultati provino|^tocca per|^1 |^continua|^scegli$|^avanti|^salta(?! la guida)', 500); await sleep(700); }
    const arrivato = await vede(); no('B', arrivato, 'provino 1 giocato fino alla fine'); await sleep(500); await foto(p, '6-fra-i-provini');
    if (arrivato) { const y = await p.evaluate(s => { const e = [...document.querySelectorAll('button')].find(x => new RegExp(s, 'i').test(x.innerText.trim())); return innerHeight - e.getBoundingClientRect().bottom; }, PROSSIMO); no('B', y < innerH(0.12), `riepilogo: tasto a ${Math.round(y)} px dal fondo`); }
    if (arrivato) { await tocca(p, PROSSIMO); await sleep(2500); no('B', !!(await p.$('[data-cpm="gioca-336"]')), 'un tocco e si e\' alla pre-partita del secondo'); }
    await p.context().close(); }
  { const p = await apri({ ph: 'trial', p: P, tn: 2, res: RES, opps: ['t_reg', 't_acc', 't_rap'], slot: 0 }); console.log('C) dalle offerte alla prima settimana');
    await p.waitForSelector('[data-cpm="provini-offerte"]', { timeout: 60000 }); await tocca(p, 'vedi le offerte'); await p.waitForSelector('.cpm-offers', { timeout: 60000 }); await sleep(500); await foto(p, '7-offerte');
    const o = await testo(p); no('C', /Con 3 gol e media/.test(o) && !/3 provini ·/.test(o), 'offerte: gol e media una volta sola');
    await tocca(p, '^scegli'); await p.waitForSelector('[data-cpm="tutorial-avanti"]', { timeout: 60000 }); await sleep(500); await foto(p, '8-benvenuto');
    let schede = 0; while (await p.$('[data-cpm="tutorial-avanti"]') && schede < 9) { schede++; await tocca(p, 'avanti|inizia la carriera'); await sleep(500); } no('C', schede === 1, `schede di guida all'arrivo in Home: ${schede}`);
    await sleep(1200); /* un tasto comparso sotto il dito appena usato non prende il tocco per qualche decimo (giro 1935, voluto) */ let tocchi = 0; await tocca(p, 'avvia stagione'); tocchi++; await sleep(900); await foto(p, '9-apertura');
    no('C', /Passo 1 di \d/i.test(await testo(p)) && !!(await p.$('[data-cpm="apertura3086-veloce"]')), 'la stagione si apre dal primo passo, con «Veloce» a un tocco');
    if (await tocca(p, 'veloce: fai tutto tu', 6000)) tocchi++; await sleep(1300);/* come sopra: il tasto comparso sotto il dito */ await foto(p, '9b-veloce');
    const ap = await p.evaluate(() => { const e = document.querySelector('[data-voce425="presidente"]'); return e ? e.innerText.replace(/\s+/g, ' ') : null; }); no('C', !!ap && !/letti/.test(ap), `la finestra dice gli obiettivi veri (${ap || 'voce assente'})`);
    for (let i = 0; i < 5 && !(await p.evaluate(() => /Vivi la Settimana/i.test(document.querySelector('[data-cpm="prossima-v2"]')?.innerText || '') && !document.querySelector('[data-cpm^="apertura-425"]') && !/Tutto pronto!|SI PARTE/i.test(document.body.innerText))); i++) { if (await tocca(p, 'veloce|avvia la stagione|^si parte', 4000)) tocchi++; await sleep(1300); }
    await foto(p, '10-home'); no('C', tocchi === 3, `tocchi da «Avvia Stagione» alla settimana: ${tocchi}`);
    await tocca(p, 'vivi la settimana'); for (let i = 0; i < 8; i++) { await sleep(700); if (await p.$('[data-cpm="sugg929"]')) break; await p.evaluate(() => { const d = document.querySelector('[role=dialog],[data-cpm*="impulso"]'); const x = d && [...d.querySelectorAll('button')].find(q => !q.disabled && q.getBoundingClientRect().height > 0); if (x) x.click(); }); }
    no('C', !(await p.$('[data-cpm="sugg929"]')), 'nessun «Hai poco tempo?» prima della partita d\'esordio'); await foto(p, '11-partita'); await p.context().close(); }
} catch (e) { errori.push('eccezione ' + String(e.message).slice(0, 200)); }
await b.close(); srv.close(); if (errori.length) console.log('errori: ' + errori.slice(0, 3).join(' | '));
const giu = Object.values(cade).every(x => x.length), su = Object.values(cade).every(x => !x.length);
if (ROSSO) { console.log(giu && !errori.length ? 'ROSSO: CADE su A, B e C (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(giu && !errori.length ? 0 : 1); }
console.log(su && !errori.length ? 'VERDE: PASSA' : 'VERDE: CADE'); process.exit(su && !errori.length ? 0 : 1);
