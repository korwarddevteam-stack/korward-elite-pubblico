#!/usr/bin/env node
/* [giro 1245 · PO-1472] CAMPAGNA «CARRIERE INTERE» — SONDA (non guardiano, non tocca il gioco).
   Fa giocare carriere complete e DIVERSE con gli handler veri (__CPM_CAREER.step / startNewSeason) e cerca cio' che un giocatore
   incontrerebbe in una carriera lunga: blocchi, errori di pagina, numeri che non tornano (classifica, gol, presenze, soldi, eta',
   contratto), testi rotti («undefined», «NaN», «[object Object]») nello stato e a schermo, salvataggi diversi dalla partita,
   e la presenza delle funzioni approvate il 21/12 (PO-387/388/415/437/438/439/441).
   Profili (CPM_PROFILO): primavera · piccolo · grande · veterano (30+, ultimo contratto) · fondo (retrocessione) · tutti.
   Uso: CPM_PROFILO=grande CPM_STAGIONI=6 CPM_SEED=1 CPM_OUT=out/carriere/r.json node carriere-intere-1245.mjs
   Esce 0 anche con difetti (e' una sonda): l'esito sta nel JSON e nelle righe «DIFETTO». Esce 2 solo se la sonda stessa non parte. */
import { attendiSalvataggio543 } from './lib/attese-543.mjs';
import fs from 'node:fs';
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, sleep } from './lib/harness.mjs';

const SEED = +(process.env.CPM_SEED || 1), STAG = +(process.env.CPM_STAGIONI || 6), PROF = (process.env.CPM_PROFILO || 'tutti');
const OUT = new URL(process.env.CPM_OUT || './out/carriere/r.json', import.meta.url); fs.mkdirSync(new URL('./', OUT), { recursive: true });
let s = SEED >>> 0; const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
const srv = await startServer(); const port = srv.address().port;
const opts = { headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--ignore-gpu-blocklist', '--no-sandbox', '--js-flags=--expose-gc'] };
if (process.env.CPM_CHROME) opts.executablePath = process.env.CPM_CHROME;
const browser = await chromium.launch(opts);

const STATS = (v) => ({ 'velocità': v, tecnica: v, fisico: v, 'mentalità': v, tiro: v, passaggio: v, dribbling: v, posizionamento: v });
/* profili: club scelto dal catalogo del gioco (lega, prestigio) dentro la pagina */
const PROFILI = {
  primavera: { u18: true, eta: 16, ovr: 58, pick: 'ultimo-u18', stag: STAG },
  piccolo: { eta: 20, ovr: 61, pick: 'min-p', contratto: 2, stag: STAG },
  grande: { eta: 23, ovr: 84, pick: 'max-p', contratto: 4, stag: STAG },
  veterano: { eta: 29, ovr: 76, pick: 'mid-p', contratto: 2, stag: Math.max(STAG, 8) },
  fondo: { eta: 24, ovr: 48, pick: 'min-p', contratto: 3, stag: STAG },
  riservagrande: { eta: 21, ovr: 62, pick: 'max-p', contratto: 4, stag: STAG, ruolo: 'riserva' },
  nazionale: { eta: 26, ovr: 90, pick: 'max-p', contratto: 4, stag: 4, caps0: 46, gol0: 12 },
};
const DA_FARE = PROF === 'tutti' ? Object.keys(PROFILI) : PROF.split(',').filter(k => PROFILI[k]);
const R = { meta: { seed: SEED, stagioni: STAG, profili: DA_FARE, data: new Date().toISOString() }, carriere: {} };

const BAD = /undefined|\bNaN\b|\[object Object\]|Infinity/;
function scanDeep(o, path, out, depth = 0) {
  if (out.length > 12 || depth > 7 || o == null) return;
  if (typeof o === 'number') { if (!Number.isFinite(o)) out.push(path + '=' + o); return; }
  if (typeof o === 'string') { if (BAD.test(o)) out.push(path + ' «' + o.slice(0, 90) + '»'); return; }
  if (Array.isArray(o)) { for (let i = 0; i < Math.min(o.length, 120); i++) scanDeep(o[i], path + '[' + i + ']', out, depth + 1); return; }
  if (typeof o === 'object') for (const k of Object.keys(o)) { if (/^(calendar|standings)$/.test(k)) continue; scanDeep(o[k], path + '.' + k, out, depth + 1); }
}

async function giocaCarriera(nome, prof) {
  const C = { nome, difetti: [], pageerror: [], errori: [], stagioni: [], funzioni: { saluti437: 0, exCompagni437: 0, ultimo438: 0, fisico439: 0, albo441: 0, special388: 0, festa387: 0, filtrante415: 0 }, passi: 0 };
  const dif = (tipo, m, extra) => { if (C.difetti.length < 60 && !C.difetti.some(d => d.tipo === tipo && d.m === m)) { C.difetti.push({ tipo, m, ...extra }); console.log('DIFETTO', nome, tipo, m); } };
  const _vp = String(process.env.CPM_VP || '412x915').split('x').map(Number); /* [collaudo finale 31/12] CPM_VP=384x853 */
  const ctx = await browser.newContext({ viewport: { width: _vp[0], height: _vp[1] }, deviceScaleFactor: 1 }); await installCdnRoutes(ctx);
  const page = await ctx.newPage();
  let ctxLabel = 'avvio';
  page.on('pageerror', e => { const m = String(e.message).slice(0, 200); if (C.pageerror.length < 30) { C.pageerror.push({ ctx: ctxLabel, m }); console.log('PAGEERROR', nome, ctxLabel, m); } });
  page.on('console', m => { if (m.type() === 'error') { const t = m.text().slice(0, 200); if (/BABEL|in-browser Babel|Failed to load resource/.test(t)) return; if (C.errori.length < 30) { C.errori.push({ ctx: ctxLabel, m: t }); console.log('CONSOLE-ERROR', nome, t); } } });
  page.on('crash', () => dif('crash', 'CRASH DELLA PAGINA'));
  if (process.env.CPM_FLAGS) await page.addInitScript(f => { for (const k of f.split(',')) window[k] = 1; }, process.env.CPM_FLAGS);
  if (process.env.CPM_FIDUCIA) await page.addInitScript(() => { /* [giro 2437] registra ogni variazione della fiducia del mister con settimana e prima riga del registro */ window.__FID = []; let u = null; setInterval(() => { try { const j = JSON.parse(localStorage.getItem('cpm-v3') || 'null'); const p = j && j.player; if (p && p.coachTrust !== u) { window.__FID.push([p.season, p.week, u, p.coachTrust, p.squadRole, ((p.log || [])[0] || '').slice(0, 70), (p.matchHistory || []).slice(-1).map(m => m.rating)[0]]); u = p.coachTrust; } } catch (e) {} }, 150); });
  if (process.env.CPM_OFFERTE) await page.addInitScript(() => { /* [giro 2437] conta le offerte/indiscrezioni di mercato arrivate da sole (transferSaga) per stagione, leggendo l'autosalvataggio */ window.__OFF = {}; setInterval(() => { try { const j = JSON.parse(localStorage.getItem('cpm-v3') || 'null'); const p = j && j.player; if (p && p.transferSaga) { const k = 'S' + p.transferSaga.season + ' ' + p.transferSaga.club + ' w' + p.transferSaga.week + (p.transferSaga.delivered ? ' UFFICIALE' : ''); window.__OFF[k] = (p.club && p.club.n) + ' ovr' + p.ovr + ' club.p' + (p.club && p.club.p); } } catch (e) {} }, 400); });
  if (process.env.CPM_LINGUA) await page.addInitScript(l => { try { localStorage.setItem('cpm-lingua', l); } catch (e) {} }, process.env.CPM_LINGUA); /* [collaudo finale 31/12] CPM_LINGUA=en */
  await page.addInitScript(g => { window.__CPM_GLB = g; window.__CPM_SIM_NAT = 1; window.__CPM_COMEVERO703 = 1; window.__CPM_CALLUP = []; }, !!process.env.CPM_3D); /* [collaudo finale 31/12] CPM_3D=1: corpi 3D accesi */
  const apri = async () => {
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
    await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
    await sleep(1200);
  };
  const entra = async () => {
    try { await page.getByText(/CONTINUA|CONTINUE/i).first().click({ timeout: 6000 }); } catch (e) {}
    await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  };
  /* 1) prima apertura per leggere i club veri del catalogo e scrivere il salvataggio del profilo */
  await apri();
  const scelta = await page.evaluate(({ prof, LEGA }) => {
    const pickClub = (lista, how) => { const L = lista.slice().sort((a, b) => a.p - b.p); if (how === 'min-p') return L[0]; if (how === 'max-p') return L[L.length - 1]; if (how === 'mid-p') return L[Math.floor(L.length * 0.55)]; return L[0]; };
    try {
      if (prof.u18) { const L = (typeof ALL_U18_CLUBS !== 'undefined' ? ALL_U18_CLUBS : U18_CLUBS); return { club: pickClub(L, 'min-p') }; }
      const L = CLUBS.filter(c => c && !c.isU18 && !/-nt$/.test(String(c.id || '')) && (c.lg === 'Deutsche Liga' || c.lg === 'Serie A' || true));
      /* una lega sola per i profili «piccolo/fondo» (la piu' bassa di prestigio) e la prima per «grande» */
      const leghe = {}; L.forEach(c => { (leghe[c.lg] = leghe[c.lg] || []).push(c); });
      const nomi = Object.keys(leghe).filter(k => leghe[k].length >= 16);
      const lg = (LEGA && leghe[LEGA]) ? LEGA : (prof.pick === 'max-p') ? nomi.sort((a, b) => Math.max(...leghe[b].map(x => x.p)) - Math.max(...leghe[a].map(x => x.p)))[0] : nomi[0];
      return { club: pickClub(leghe[lg], prof.pick), lega: lg };
    } catch (e) { return { err: String(e.message) }; }
  }, { prof, LEGA: process.env.CPM_LEGA || '' });
  if (!scelta || scelta.err || !scelta.club) { dif('sonda', 'catalogo club non letto: ' + JSON.stringify(scelta).slice(0, 120)); await ctx.close(); return C; }
  const cl = scelta.club;
  if (process.env.CPM_ETA) prof = { ...prof, eta: +process.env.CPM_ETA };
  if (process.env.CPM_OVR) prof = { ...prof, ovr: +process.env.CPM_OVR };
  const player = { name: 'Carriera ' + nome, nation: 'Italia', avatarId: 0, proStatus: prof.u18 ? 'u18' : 'pro', season: +(process.env.CPM_SEASON0 || 1), week: 1, age: prof.eta, ovr: prof.ovr, tutorialDone: true,
    club: cl, stats: STATS(prof.ovr), form: 70, coachTrust: 60, morale: 72, fatigue: 10,
    ...(prof.u18 ? { u18Seasons: 0 } : { contract: { duration: prof.contratto, wage: 4000 + prof.ovr * 80, expiresAtSeason: prof.contratto } }) };
  if (process.env.CPM_CONTR != null && player.contract) { player.contract = { ...player.contract, duration: +process.env.CPM_CONTR, expiresAtSeason: +process.env.CPM_CONTR + (+process.env.CPM_SEASON0 || 1) - 1 }; }
  if (process.env.CPM_POS) player.position = process.env.CPM_POS;
  if (prof.ruolo) player.squadRole = prof.ruolo;
  if (prof.caps0) { player.nationalCaps = prof.caps0; player.nationalGoals = prof.gol0; }
  await page.evaluate(p => localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: p })), player);
  await apri(); await entra();
  C.club = { id: cl.id, n: cl.n, lg: cl.lg, p: cl.p };
  const get = () => page.evaluate(() => { const c = window.__CPM_CAREER; return c ? c.get() : null; }).catch(() => null);
  const snapP = () => page.evaluate(() => { const c = window.__CPM_CAREER; try { return c ? c.snapshot() : null; } catch (e) { return null; } }).catch(() => null);
  const ping = async (ms = 6000) => { const t = Date.now(); try { await Promise.race([page.evaluate(() => 1), new Promise((_, rj) => setTimeout(() => rj(new Error('timeout')), ms))]); return Date.now() - t; } catch (e) { return -1; } };

  /* [giro 3794 · PO-4021] CPM_TEMPI=1: a ogni fine stagione peso del salvataggio (e chi lo fa crescere), memoria dopo la pulizia, tempo per scrivere
     e rileggere, riapertura dell'app da zero fino alla Home della carriera, e i passi della settimana (mediana e massimo). */
  const passi3794 = [];
  const tempi3794 = async (sn) => {
    const cdp = await ctx.newCDPSession(page);
    const heap = async () => { await cdp.send('HeapProfiler.collectGarbage'); await sleep(200); await cdp.send('HeapProfiler.collectGarbage'); const h = await cdp.send('Runtime.getHeapUsage'); const d = await cdp.send('Memory.getDOMCounters'); return { mb: +(h.usedSize / 1048576).toFixed(1), nodi: d.nodes, ascolt: d.jsEventListeners }; };
    const h0 = await heap();
    const x = await page.evaluate(() => {
      const L = {}; let tot = 0; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i), n = k.length + (localStorage.getItem(k) || '').length; tot += n; const g = k.replace(/^(cpm-t703|cpm-scena).*/, '$1*'); L[g] = (L[g] || 0) + n; }
      const s = localStorage.getItem('cpm-v3') || '{}'; const med = f => { const t = []; for (let i = 0; i < 15; i++) { const a = performance.now(); f(); t.push(performance.now() - a); } return +t.sort((a, b) => a - b)[7].toFixed(2); };
      const j = JSON.parse(s), c = Object.entries(j.player || {}).map(([k, v]) => [k, (JSON.stringify(v) || '').length]).sort((a, b) => b[1] - a[1]).slice(0, 14);
      return { kb: +(s.length / 1024).toFixed(1), totKb: +(tot / 1024).toFixed(1), chiavi: Object.entries(L).sort((a, b) => b[1] - a[1]).slice(0, 6), campi: c, leggi: med(() => JSON.parse(localStorage.getItem('cpm-v3'))), scrivi: med(() => localStorage.setItem('cpm-prova3794', JSON.stringify(j))) + (localStorage.removeItem('cpm-prova3794'), 0) }; });
    const P = passi3794.splice(0).sort((a, b) => a - b);
    const t0 = Date.now(); await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'commit', timeout: 90000 });
    await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0 && /CONTINUA|CONTINUE/i.test(document.body.innerText); }, null, { timeout: 90000 }).catch(() => {}); const home = Date.now() - t0;
    const t1 = Date.now(); await page.getByText(/CONTINUA|CONTINUE/i).first().click({ timeout: 6000 }).catch(() => {}); await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }).catch(() => {}); const carr = Date.now() - t1; await sleep(1500);
    const h1 = await heap(); await cdp.detach().catch(() => {});
    const r = { S: sn, ...x, passoMed: P[P.length >> 1], passoMax: P[P.length - 1], passi: P.length, home, carriera: carr, memFine: h0, memRiaperta: h1 };
    (C.tempi3794 = C.tempi3794 || []).push(r); console.log('TEMPI', nome, JSON.stringify(r));
  };
  let prev = null, fermo = 0, stagFatte = 0, eta0 = prof.eta, partiteVere = 0, ricaricato = false, ultimaStag = 1;
  const MAXPASSI = +(process.env.CPM_MAXPASSI || 1100);
  while (C.passi++ < MAXPASSI && stagFatte < prof.stag) {
    if (process.env.CPM_FOTO && C.passi % 25 === 0) { fs.mkdirSync(process.env.CPM_FOTO, { recursive: true }); await page.screenshot({ path: `${process.env.CPM_FOTO}/${nome}-${String(C.passi).padStart(4, '0')}.png` }).catch(() => {}); } /* [collaudo finale 31/12] */
    ctxLabel = 'passo' + C.passi;
    const t3794 = Date.now(); const r = await page.evaluate(() => { const c = window.__CPM_CAREER; if (!c) return null; let res; try { res = c.step(); } catch (e) { res = 'error:' + e.message; } try { c.dismiss(); } catch (e) {} return res; }).catch(e => 'error:' + e.message);
    if (process.env.CPM_TEMPI) { await page.evaluate(() => new Promise(f => requestAnimationFrame(() => setTimeout(f, 0)))).catch(() => {}); passi3794.push(Date.now() - t3794); }
    if (r == null) { dif('blocco', 'harness __CPM_CAREER sparito (pagina ricaricata o crollata)'); break; }
    await sleep(110);
    const st = await get(); if (!st) { if ((await ping()) < 0) { dif('blocco', 'pagina non risponde dopo ' + C.passi + ' passi'); break; } continue; }
    const where = `S${st.season}W${st.week}`;
    if (typeof r === 'string' && r.startsWith('error:')) { dif('step-errore', where + ' ' + r.slice(0, 160)); break; }
    if (typeof r === 'string' && r.startsWith('blocked:')) { await page.evaluate(() => window.__CPM_CAREER.clearTournaments()).catch(() => {}); dif('torneo-bloccato', where + ' ' + r); continue; }
    const scr = st.screen;
    /* schermate di passaggio che il giocatore deve confermare: provino/offerte/presentazione/fine carriera */
    if (scr === 'careerEnd' || scr === 'retired') { C.fineCarriera = { stagione: st.season, week: st.week, eta: (await snapP() || {}).age }; console.log('FINE-CARRIERA', nome, JSON.stringify(C.fineCarriera)); break; }
    if (r === 'seasonEnd' || scr === 'seasonEnd' || scr === 'seasonAwards') {
      const dom = await page.evaluate(() => document.body.innerText.slice(0, 6000)).catch(() => '');
      if (BAD.test(dom)) dif('testo-schermata', where + ' fine stagione: «' + (dom.match(BAD) || [''])[0] + '» a schermo');
      if (/premio speciale|a sorpresa/i.test(dom)) C.funzioni.special388++;
      /* il gala' di fine stagione: lo si attraversa come un giocatore (tasti avanti), leggendo i testi di ogni atto */
      if (scr === 'seasonAwards' || (await get() || {}).screen === 'seasonAwards') {
        C.gala = (C.gala || 0) + 1; let vistoSpeciale = false, atti = 0, ultimo = '';
        for (let k = 0; k < 24; k++) {
          const t = await page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ')).catch(() => ''); atti++;
          if (/Gol dell'anno|Miglior assistman|Rivelazione della stagione|Fair ?play/i.test(t)) vistoSpeciale = true;
          const m = t.match(BAD); if (m) dif('testo-schermata', `${where} gala' atto ${k}: «…${t.slice(Math.max(0, m.index - 50), m.index + 40)}…»`);
          const sc = (await get() || {}).screen; if (sc !== 'seasonAwards') break;
          const c = await page.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null); const x = bs.find(b => /^(continua|avanti|prosegui|salta|chiudi|fine|ok\b|inizia|vai al bilancio)/i.test((b.textContent || '').trim()) || /continua|avanti|salta|bilancio/i.test(b.textContent || '')); if (x) { x.click(); return (x.textContent || '').trim().slice(0, 30); } return null; }).catch(() => null);
          if (!c) { await sleep(1500); if (k > 20) break; continue; }
          ultimo = c; await sleep(700);
        }
        if (vistoSpeciale) C.funzioni.special388++;
        const sc2 = (await get() || {}).screen; if (sc2 === 'seasonAwards') { const dg = await page.evaluate(() => ({ b: [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null).map(x => (x.textContent || '').trim().slice(0, 30)), t: document.body.innerText.replace(/\s+/g, ' ').slice(0, 300) })).catch(() => ({})); dif('gala', `${where}: il gala' non si chiude dopo ${atti} atti (ultimo tasto «${ultimo}»)`, { diag: dg }); console.log('DIAG-GALA', JSON.stringify(dg)); await page.screenshot({ path: new URL(`gala-${nome}.png`, OUT).pathname }).catch(() => {}); }
      }
      const pre = await snapP();
      if (pre && typeof pre === 'object') {
        if ((pre.goals || 0) > (pre.matches || 0) * 6 + 3) dif('gol', `${where}: ${pre.goals} gol in ${pre.matches} presenze`);
        if ((pre.matches || 0) > 60) dif('presenze', `${where}: ${pre.matches} presenze in una stagione`);
        const ps = (pre.standings || []); const bs = ps.filter(t => t.played !== (t.wins || 0) + (t.draws || 0) + (t.losses || 0) || t.pts !== 3 * (t.wins || 0) + (t.draws || 0)); if (bs.length) dif('classifica', `${where}: ${bs.length} squadre con punti/partite che non tornano (es. ${bs[0].n || bs[0].name}: g${bs[0].played} v${bs[0].wins} n${bs[0].draws} p${bs[0].losses} pt${bs[0].pts})`);
        const pi = ps.find(t => pre.club && (t.id === pre.club.id)); if (!pi && ps.length) dif('classifica', `${where}: il club dell'eroe non e' in classifica`);
      }
      const ok = await page.evaluate(() => window.__CPM_CAREER.startNewSeason()).catch(e => 'error:' + e.message);
      if (ok !== true) dif('rollover', where + ' startNewSeason: ' + String(ok).slice(0, 120));
      stagFatte++; await sleep(900); { const g2 = await get(); if (g2 && g2.season === st.season && g2.screen !== 'careerEnd') { const tx = await page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 400)).catch(() => ''); dif('rollover', `${where}: dopo startNewSeason la stagione non avanza (screen ${g2.screen}, ok=${ok})`, { testo: tx }); console.log('DIAG-ROLL', g2.screen, tx); } } await page.evaluate(() => window.__CPM_CAREER.dismiss()).catch(() => {});
      const p = await snapP();
      if (p && typeof p === 'object') {
        /* invarianti di stagione */
        const rec = { stagione: st.season, club: p.club && p.club.n, lega: p.club && p.club.lg, posPre: pre && pre.standings ? (pre.standings.slice().sort((a, b) => (b.pts || 0) - (a.pts || 0) || ((b.gf || 0) - (b.ga || 0)) - ((a.gf || 0) - (a.ga || 0))).findIndex(t => pre.club && t.id === pre.club.id) + 1) : null, nSq: (p.standings || []).length, clubInClass: !!(p.standings || []).find(t => p.club && t.id === p.club.id), eta: p.age, ovr: p.ovr, gol: p.goals, presenze: p.matches, totGol: p.totalGoals, totPres: p.totalMatches, banca: p.bankBalance, contratto: p.contract && p.contract.duration, pro: p.proStatus, ruolo: p.squadRole || null, fiducia: p.coachTrust, forma: p.form, morale: p.morale, ultimiVoti: (p.matchHistory || []).slice(-5).map(m => m.rating) };
        C.stagioni.push(rec);
        if (p.proStatus === 'pro' && p.age != null && p.age !== eta0 + stagFatte && !prof.u18) dif('eta', `${where}: eta ${p.age}, attesa ${eta0 + stagFatte} dopo ${stagFatte} stagioni`);
        if (p.totalGoals != null && p.goals != null && p.totalGoals < p.goals) dif('gol', `${where}: gol totali ${p.totalGoals} < gol stagione ${p.goals}`);
        if (p.totalMatches != null && p.matches != null && p.totalMatches < p.matches) dif('presenze', `${where}: presenze totali ${p.totalMatches} < stagione ${p.matches}`);
        if (p.contract && p.age >= 34 && p.contract.duration > 2 && p.proStatus === 'pro') dif('ultimo-contratto', `${where}: a ${p.age} anni contratto di ${p.contract.duration} anni (PO-438: dai 34 uno solo)`);
        else if (p.contract && p.age >= 32 && p.contract.duration > 3 && p.proStatus === 'pro') dif('ultimo-contratto', `${where}: a ${p.age} anni contratto di ${p.contract.duration} anni (PO-438: dai 32 al massimo 2)`);
        if (p.contractExpired && p.contract && p.contract.duration > 0) dif('contratto', `${where}: svincolato ma con contratto di ${p.contract.duration} anni`);
        if (p.saluti437) C.funzioni.saluti437++; if ((p.exCompagni437 || []).length) C.funzioni.exCompagni437 = Math.max(C.funzioni.exCompagni437, p.exCompagni437.length);
        C.funzioni.albo441 = (p.trag441 || []).length; rec.capsNaz = p.nationalCaps | 0; rec.golNaz = p.nationalGoals | 0; rec.trag441 = (p.trag441 || []).map(x => x.id).join(','); rec.titoli = (p.trophies || []).filter(t => t && !t.type).length; rec.euro = (p.trophies || []).filter(t => t && t.type === 'euro').length; rec.sfide390 = ((p.sfide390 && p.sfide390.fatte) || []).map(x => x.id + '@' + x.season).join(','); rec.sfide2433 = ((p.sfide2433 && p.sfide2433.fatte) || []).map(x => x.id + '@' + x.season).join(',');
        if ((p.nationalCaps | 0) >= 1 && !(p.trag441 || []).some(x => x.id === 'debutto')) dif('traguardi-nazionale', `${where}: ${p.nationalCaps} presenze in Nazionale ma nessun traguardo «Prima convocazione» registrato`);
        if ((p.nationalGoals | 0) > (p.nationalCaps | 0) * 4) dif('traguardi-nazionale', `${where}: ${p.nationalGoals} gol in ${p.nationalCaps} presenze in Nazionale`);
        if (p.age >= 30) { const f = await page.evaluate(() => { try { return typeof fisico439 === 'function' ? !!fisico439(window.__CPM_CAREER.snapshot()) : null; } catch (e) { return 'e'; } }).catch(() => null); if (f === true) C.funzioni.fisico439++; if (f === null) dif('funzione-assente', 'PO-439 fisico439() non esiste nella pagina'); }
        if (p.age >= 32 && (p.ultimo438 || (p.log || []).concat(p.diary || []).some(x => /ultimo contratto/i.test(JSON.stringify(x))))) C.funzioni.ultimo438++;
        if (p.age >= 32 && C.funzioni.ultimo438 === 0 && stagFatte >= 3) { /* verificato a fine campagna */ }
        console.log('STAGIONE', nome, JSON.stringify(rec));
        if (rec.nSq && !rec.clubInClass && p.proStatus === 'pro') dif('classifica', `${where}: dopo il rollover il club ${rec.club} (${rec.lega}) non e' nella nuova classifica`);
        if (C.stagioni.length > 1) { const pv = C.stagioni[C.stagioni.length - 2]; /* stesso club, lega diversa = promozione/retrocessione: atteso */ if (pv.lega && rec.lega && pv.lega !== rec.lega) C.cambiLega = (C.cambiLega || []).concat(`S${st.season}: ${pv.lega}→${rec.lega} (pos ${pv.posPre})`); }
        if (prof.caps0) { const cp = p.nationalCaps | 0, ids = (p.trag441 || []).map(x => x.id); const att = [['pres50', 50], ['capitano', 55], ['pres100', 100]]; for (const [id, n] of att) { if (cp >= n && !(id === 'capitano' && (p.age | 0) < 27) && !ids.includes(id)) dif('traguardi-nazionale', `${where}: ${cp} presenze in Nazionale ma manca «${id}» (registrati: ${ids.join(',')})`); if (cp < n && ids.includes(id)) dif('traguardi-nazionale', `${where}: «${id}» registrato con sole ${cp} presenze`); } }
        const bad = []; scanDeep(p, 'player', bad); if (bad.length) dif('stato-sporco', `${where}: ${bad.slice(0, 4).join(' | ')}`);
        /* il salvataggio sul disco coincide con la partita */
        await attendiSalvataggio543(page, { motivo: 'carriere-intere-1245 r.159' });
        const ls = await page.evaluate(() => { try { const j = JSON.parse(localStorage.getItem('cpm-v3') || 'null'); const q = j && j.player; return q ? { name: q.name, season: q.season, club: q.club && q.club.id, goals: q.goals, totalGoals: q.totalGoals, matches: q.matches, bank: q.bankBalance } : null; } catch (e) { return 'e'; } }).catch(() => null);
        const p2 = await snapP();
        if (!ls) dif('salvataggio', `${where}: nessun salvataggio in localStorage dopo il rollover`);
        else if (ls === 'e') dif('salvataggio', `${where}: salvataggio illeggibile (JSON rotto)`);
        else if (p2 && (ls.season !== p2.season || ls.club !== (p2.club && p2.club.id) || ls.totalGoals !== p2.totalGoals || ls.name !== p2.name)) dif('salvataggio', `${where}: disco ≠ partita (stagione ${ls.season}/${p2.season}, club ${ls.club}/${p2.club && p2.club.id}, gol totali ${ls.totalGoals}/${p2.totalGoals})`);
        if (p.proStatus === 'pro' && prof.u18 && !C.passaggioPro) C.passaggioPro = stagFatte;
      }
      if (process.env.CPM_TEMPI) await tempi3794(st.season + 1);
      if (scr === 'careerEnd') break;
      { const g3 = await get(); if (g3 && (g3.screen === 'careerEnd')) { C.fineCarriera = { stagione: st.season, eta: (await snapP() || {}).age }; console.log('FINE-CARRIERA', nome, JSON.stringify(C.fineCarriera)); break; } }
      prev = null; ultimaStag = st.season + 1; continue;
    }
    if (scr === 'careerEnd') { C.fineCarriera = { stagione: st.season, week: st.week }; console.log('FINE-CARRIERA', nome, JSON.stringify(C.fineCarriera)); break; }
    if (['proTransition', 'offers', 'clubPresentation', 'nationalCallup'].includes(scr)) {
      /* il giocatore conferma: primo tasto in evidenza non distruttivo; se non c'e' nulla da premere e' un blocco vero */
      const click = await page.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null && !/ritir|elimina|cancella|reset|rifiut/i.test(x.textContent || '')); const x = bs.find(b => /accett|firma|continua|inizia|avanti|conferma|ok\b|vai|entra|prosegui/i.test(b.textContent || '')) || bs[0]; if (x) { x.click(); return (x.textContent || '').trim().slice(0, 30); } return null; }).catch(() => null);
      if (!click) { dif('blocco', `${where}: schermata «${scr}» senza nessun tasto da premere`); await page.screenshot({ path: new URL(`blocco-${nome}-${scr}.png`, OUT).pathname }).catch(() => {}); break; }
      await sleep(500); fermo = 0; continue;
    }
    /* un giocatore a cui scade il contratto lo rinnova (o cerca squadra): senza, la carriera si ferma per costruzione (svincolato non gioca) */
    if (!prof.u18 && st.contractDur != null && st.contractDur <= 0 && (C.rinnoviTentati || 0) < 40 && st.week >= 1) {
      C.rinnoviTentati = (C.rinnoviTentati || 0) + 1;
      const n = await page.evaluate(() => window.__CPM_CAREER.nego1008()).catch(e => 'error:' + e.message);
      await sleep(500);
      const clk = await page.evaluate(() => { const vis = [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null); const x = vis.find(b => /^(rinnova|firma|accetta|conferma)/i.test((b.textContent || '').trim())) || vis.find(b => /rinnov|firma|accett/i.test(b.textContent || '')); if (x) { x.click(); return (x.textContent || '').trim().slice(0, 40); } return null; }).catch(() => null);
      for (let k = 0; k < 4; k++) { await sleep(500); const c2 = await page.evaluate(() => { const vis = [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null && !/negozia|annulla|rifiut|chiudi|no\b/i.test(x.textContent || '')); const x = vis.find(b => /^(firma|accetta|conferma|rinnova|proponi|invia)/i.test((b.textContent || '').trim())); if (x) { x.click(); return (x.textContent || '').trim().slice(0, 40); } return null; }).catch(() => null); if (!c2) break; C.clickRinnovo = (C.clickRinnovo || []).concat(c2).slice(-6); }
      await sleep(600);
      const st2 = await get();
      if (st2 && st2.contractDur > 0) { C.rinnovi = (C.rinnovi || 0) + 1; const q = await snapP(); if (q && q.age >= 34 && q.contract.duration > 2) { dif('ultimo-contratto', `${where}: rinnovo a ${q.age} anni di ${q.contract.duration} anni`); console.log('RINNOVO-DETT', JSON.stringify({ n, clk, prima: st.contractDur, contr: q.contract, log: (q.log || []).slice(0, 4), diary: (q.diary || []).slice(-3), ult: q.ultimo438 })); } else if (q && q.age >= 32 && q.contract.duration > 3) dif('ultimo-contratto', `${where}: rinnovo a ${q.age} anni di ${q.contract.duration} anni`); }
      else if (C.rinnoviTentati === 3) { console.log('RINNOVO-KO schermata:', JSON.stringify(await page.evaluate(() => ({ scr: window.__CPM_CAREER.screen(), tasti: [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null).map(b => b.innerText.replace(/\s+/g, ' ').trim().slice(0, 40)).slice(0, 14), testo: document.body.innerText.replace(/\s+/g, ' ').slice(0, 700), p: (() => { const q = window.__CPM_CAREER.snapshot(); return { age: q.age, contract: q.contract, role: q.squadRole, ovr: q.ovr, club: q.club && q.club.n, w: q.week, s: q.season, retired: q.retired, free: q.freeAgent || q.svincolato }; })() }))).slice(0, 1800)); dif('rinnovo', `${where}: contratto scaduto e il rinnovo non si completa (nego: ${String(n).slice(0, 40)}, tasto: ${clk})`); }
      await page.evaluate(() => window.__CPM_CAREER.dismiss()).catch(() => {});
    }
    /* il passo «addio» dell'apertura (34+ anni) lo risponde il giocatore: l'harness non lo sa risolvere, la sonda risponde (annuncio dell'ultima stagione o «continuo») */
    if (r === 'opening-resolved') { const op = await page.evaluate(() => { try { return window.__CPM_CAREER.openingPending(); } catch (e) { return []; } }).catch(() => []); if (Array.isArray(op) && op.includes('addio')) { const ann = rnd() < 0.5; await page.evaluate(({ ann, sn }) => window.__CPM_CAREER.patch(ann ? { retireAnnounced: true, retireAskedSeason: sn } : { retireAskedSeason: sn }), { ann, sn: st.season }).catch(() => {}); C.addio = (C.addio || 0) + 1; if (ann) C.annunciato = st.season; await sleep(300); fermo = 0; } }
    /* invarianti per passo */
    if (st.standingsN < 10 && st.standingsN !== 0) dif('classifica', `${where}: classifica con ${st.standingsN} squadre`);
    if (st.standingsN > 0 && st.gf !== st.ga) dif('classifica', `${where}: somma gol fatti ${st.gf} ≠ subiti ${st.ga}`);
    if (st.bank < 0) dif('soldi', `${where}: saldo negativo ${st.bank}`);
    if (!(st.ovr >= 30 && st.ovr <= 99)) dif('ovr', `${where}: OVR fuori range ${st.ovr}`);
    if (st.goals < 0 || st.matches < 0) dif('contatori', `${where}: gol ${st.goals} / presenze ${st.matches} negativi`);
    if (prev && prev.season === st.season) {
      if (st.week < prev.week) dif('settimana', `S${st.season}: settimana ${prev.week} → ${st.week}`);
      if (st.goals < prev.goals) dif('gol', `${where}: gol in calo ${prev.goals} → ${st.goals}`);
      if (st.matches < prev.matches) dif('presenze', `${where}: presenze in calo ${prev.matches} → ${st.matches}`);
      if (st.matches - prev.matches > 2) dif('presenze', `${where}: +${st.matches - prev.matches} presenze in un passo`);
      if (st.week === prev.week && st.lived === prev.lived && !/^nat:/.test(String(r))) { fermo++; if (fermo > 8) { { const dg = await page.evaluate(() => { const c = window.__CPM_CAREER; let op = null; try { op = c.openingPending(); } catch (e) { op = 'e'; } return { op: JSON.stringify(op).slice(0, 300), txt: document.body.innerText.replace(/\s+/g, ' ').slice(0, 500) }; }).catch(() => ({})); dif('blocco', `BLOCCO a ${where} (screen ${scr}, res ${r})`, { diag: dg }); console.log('DIAG', JSON.stringify(dg).slice(0, 900)); } await page.screenshot({ path: new URL(`blocco-${nome}.png`, OUT).pathname }).catch(() => {}); break; } } else fermo = 0;
    }
    prev = st;
    /* a schermo ogni 6 passi: testi rotti, scroll orizzontale, pagina senza contenuto */
    if (C.passi % 6 === 0) {
      const v = await page.evaluate(() => { const t = document.body.innerText || ''; const m = t.match(/undefined|\bNaN\b|\[object Object\]|Infinity/); return { len: t.length, bad: m ? t.slice(Math.max(0, m.index - 40), m.index + 40).replace(/\s+/g, ' ') : null, sx: document.documentElement.scrollWidth - innerWidth }; }).catch(() => null);
      if (v && v.bad) dif('testo-schermata', `${where} (${scr}): «…${v.bad}…»`);
      if (v && v.len < 40) dif('pagina-vuota', `${where} (${scr}): pagina quasi senza testo (${v.len} caratteri)`);
      if (v && v.sx > 2) dif('scroll-orizzontale', `${where} (${scr}): la pagina esce di ${v.sx}px a destra`);
    }
    /* eventi della carriera: ogni tanto un infortunio e un'offerta di trasferimento, come capita a un giocatore */
    if (process.env.CPM_FIDUCIA0 && C.passi % 61 === 5 && stagFatte >= 1) { await page.evaluate(() => window.__CPM_CAREER.patch({ coachTrust: 0 })); console.log('FIDUCIA0 forzata, passo ' + C.passi); } /* [giro 3206] prova: la fiducia scende a 0 e la carriera deve continuare */
    if (C.passi % 47 === 0 && !process.env.CPM_SENZA_INFORTUNI && !prof.u18 && stagFatte >= 1 && !process.env.CPM_PARTITE_SUBITO) { await page.evaluate(() => window.__CPM_CAREER.patch({ injury: { type: 'Distorsione', severity: 2, weeksRemaining: 3, name: 'Distorsione alla caviglia' }, injured: true })).catch(() => {}); C.eventi = (C.eventi || 0) + 1; }
    if (C.passi % 61 === 0 && !prof.u18 && stagFatte >= 1) {
      const o = await page.evaluate(() => { try { return window.__CPM_CAREER.forceOffer(); } catch (e) { return 'error:' + e.message; } }).catch(() => null);
      if (typeof o === 'string' && o.startsWith('error:')) dif('offerta', `${where}: forceOffer ${o.slice(0, 100)}`);
      await sleep(300);
      /* accetta una volta su due, come un giocatore */
      if (rnd() < 0.5) { const a = await page.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null); const x = bs.find(b => /^(accetta|firma|vai)/i.test((b.textContent || '').trim())); if (x) { x.click(); return true; } return false; }).catch(() => false); if (a) { C.trasferimenti = (C.trasferimenti || 0) + 1; await sleep(700); } }
    }
    /* ricarica a meta' carriera: il salvataggio deve riportare lo stesso eroe */
    if (!ricaricato && stagFatte >= 2 && st.week === 20) {
      ricaricato = true; const a = await snapP(); await sleep(900); await apri(); await entra(); const b = await snapP();
      const ok = a && b && a.name === b.name && a.club && b.club && a.club.id === b.club.id && b.season === a.season && b.week >= a.week && b.totalGoals === a.totalGoals && (b.standings || []).length === (a.standings || []).length;
      C.ricarica = { ok: !!ok, prima: a && { s: a.season, w: a.week, g: a.totalGoals, st: (a.standings || []).length }, dopo: b && { s: b.season, w: b.week, g: b.totalGoals, st: (b.standings || []).length } };
      if (!ok) dif('salvataggio', `ricarica a S${st.season}W${st.week}: ${JSON.stringify(C.ricarica).slice(0, 200)}`);
    }
    /* una o due partite VERE per carriera (festa PO-387 e filtrante PO-415 vivono solo li') */
    const mdOggi = (process.env.CPM_PARTITE !== '0' && partiteVere < +(process.env.CPM_PARTITE || 1) && (process.env.CPM_PARTITE_SUBITO ? st.week >= 2 : (stagFatte >= 1 && st.week >= 8)) && !st.injured && !prof.u18 && st.contractDur > 0) ? await page.evaluate(() => { try { const q = window.__CPM_CAREER.snapshot(); if (q.injury || q.injured || q.isSuspended || q.contractExpired) return null; return window.__CPM_CAREER.thisWeekMd(); } catch (e) { return null; } }).catch(() => null) : null;
    if (mdOggi && typeof mdOggi === 'object') {
      let ok = null;
      for (let t = 0; t < 3 && ok !== true; t++) {
        await page.evaluate(() => { try { window.__CPM_CAREER.chiudi163(); window.__CPM_CAREER.dismiss(); } catch (e) {} }).catch(() => {}); await sleep(400);
        ok = await page.evaluate(() => { try { return window.__CPM_CAREER.playMatch(); } catch (e) { return 'error:' + e.message; } }).catch(() => null);
        if (ok === true) { await sleep(1500); const sc = await page.evaluate(() => window.__CPM_CAREER.screen()).catch(() => null); if (sc !== 'match') { ok = 'no-match-screen:' + sc; } }
      }
      if (ok !== true) { C.partiteSaltate = (C.partiteSaltate || 0) + 1; const tx = await page.evaluate(() => { const t = document.body.innerText.replace(/\s+/g, ' '); const m = t.match(/(Sei infortunato|squalificato|svincolato|Nessuna partita|non convocat|panchina|tribuna|Simula)[^.]{0,120}/i); return (m ? 'MOTIVO: ' + m[0] + ' || ' : '') + t.slice(0, 150); }).catch(() => ''); (C.partiteMotivi = C.partiteMotivi || []).push({ ok: String(ok), tx }); console.log('PARTITA-SALTATA', where, String(ok), tx); }
      if (ok === true) {
        partiteVere++; await sleep(1200);
        await page.evaluate(() => typeof window.__CPM_AUTOPLAY === 'function' && window.__CPM_AUTOPLAY(true, { seed: 7, policy: 'seeded', tickMs: 300 })).catch(() => {});
        const t0 = Date.now(); let ph = null;
        while (Date.now() - t0 < 300000) { await sleep(2000); ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null); if (ph === 'ended' || ph === 'ceremony') break; if ((await ping(8000)) < 0) { dif('blocco', `${where}: pagina non risponde in partita (fase ${ph})`); break; } }
        if (ph !== 'ended' && ph !== 'ceremony') { const dg = await page.evaluate(() => ({ scr: window.__CPM_CAREER && window.__CPM_CAREER.screen(), ph: window.__CPM_PHASE ? String(window.__CPM_PHASE()) : 'nohook', ap: !!window.__CPM_AUTOPLAY, txt: document.body.innerText.replace(/\s+/g, ' ').slice(0, 300) })).catch(() => ({})); dif('partita', `${where}: partita non finita in 300 s (fase ${ph}, schermata ${dg.scr}, hook ${dg.ph}, autoplay ${dg.ap})`, { diag: dg }); console.log('DIAG-PARTITA', JSON.stringify(dg)); }
        { const q = await snapP(); const mh = q && (q.matchHistory || []); const u = mh && mh[mh.length - 1]; if (u) { C.ultimaPartita = { chiavi: Object.keys(u).join(','), voto: u.rating, gol: u.goals, ass: u.assists, filtr: Object.entries(u).filter(([k, v]) => /filtr|chiave|415/i.test(k)).map(([k, v]) => k + '=' + JSON.stringify(v)).join(';') }; console.log('ULTIMA-PARTITA', JSON.stringify(C.ultimaPartita).slice(0, 500)); if (/filtr|415/i.test(JSON.stringify(u))) C.funzioni.filtrante415++; }
          const dd = (q && (q.diary || []).slice(-6).concat((q.log || []).slice(0, 6)).map(x => JSON.stringify(x)).join(' ')) || ''; if (/filtrant/i.test(dd)) C.funzioni.filtrante415++; }
        const fx = await page.evaluate(() => ({ f387: window.__CPM_FINE387 || null })).catch(() => ({})); if (fx.f387) C.funzioni.festa387++;
        for (let k = 0; k < 12; k++) { const x = await page.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null); const x = bs.find(b => /Continua|Prossimo|Chiudi|Torna|Ok\b|Avanti|Festeggia/i.test(b.textContent || '')); if (x) { x.click(); return true; } return false; }).catch(() => false); if (!x) break; await sleep(700); }
      }
    }
    if (C.pageerror.length > 20) { dif('pageerror', 'troppi errori di pagina: sonda interrotta'); break; }
  }
  if (C.passi > MAXPASSI) dif('blocco', `nessuna fine entro ${MAXPASSI} passi (stagioni fatte ${stagFatte}/${prof.stag})`);
  { const cu = await page.evaluate(() => (window.__CPM_CALLUP || []).slice()).catch(() => []);
    const tot = cu.length, q = (f) => cu.filter(f).length;
    C.convocazioni = { valutazioni: tot, svincolato: q(x => x.sv), infortunato: q(x => x.inj), occupata: q(x => x.busy), passa: q(x => x.passa), sopraSoglia: q(x => x.ovr >= (x.gate || 999)), eligNeg: q(x => x.elig != null && x.elig <= 0), ultime: cu.slice(-4) };
    console.log('CONVOCAZIONI', nome, JSON.stringify(C.convocazioni).slice(0, 600)); }
  if (process.env.CPM_FIDUCIA) C.fiduciaLog = await page.evaluate(() => window.__FID).catch(() => null);
  if (process.env.CPM_OFFERTE) C.offerte = await page.evaluate(() => window.__OFF).catch(() => null);
  const fin = await snapP(); if (fin) C.finale = { s: fin.season, w: fin.week, eta: fin.age, ovr: fin.ovr, club: fin.club && fin.club.n, gol: fin.totalGoals, pres: fin.totalMatches, nat: fin.natCaps != null ? fin.natCaps : undefined };
  /* funzioni attese ma mai viste */
  if (nome === 'veterano' && stagFatte >= 4) {
    if (!C.funzioni.fisico439) dif('funzione-assente', 'PO-439 stagione fisica: mai attiva a 30+ anni in ' + stagFatte + ' stagioni');
    if (!C.funzioni.saluti437 && !C.funzioni.exCompagni437) dif('funzione-assente', 'PO-437 compagni che invecchiano: nessun saluto/ex compagno in ' + stagFatte + ' stagioni');
  }
  if (nome === 'grande' && stagFatte >= 4 && !C.funzioni.albo441) dif('nazionale', 'PO-441: nessun traguardo in Nazionale dopo ' + stagFatte + ' stagioni con OVR 84-92 (presenze in Nazionale: ' + (C.stagioni.map(x => x.capsNaz).join('/')) + ')');
  C.pageerror.forEach(e => dif('pageerror', e.ctx + ': ' + e.m)); C.errori.forEach(e => dif('console-error', e.ctx + ': ' + e.m));
  await ctx.close(); return C;
}

for (const k of DA_FARE) {
  console.log('\n=== CARRIERA', k, '===');
  try { R.carriere[k] = await giocaCarriera(k, PROFILI[k]); } catch (e) { R.carriere[k] = { nome: k, difetti: [{ tipo: 'sonda', m: 'eccezione: ' + String(e.message).slice(0, 200) }] }; console.log('ECCEZIONE', k, e.message); }
  fs.writeFileSync(OUT, JSON.stringify(R, null, 1));
}
const tot = Object.values(R.carriere).reduce((a, c) => a + (c.difetti || []).length, 0);
console.log('\nSINTESI', JSON.stringify(Object.fromEntries(Object.entries(R.carriere).map(([k, c]) => [k, { difetti: (c.difetti || []).length, stagioni: (c.stagioni || []).length, fine: c.fineCarriera || null, funzioni: c.funzioni }])))); console.log('DIFETTI-TOTALI', tot);
await browser.close(); srv.close(); process.exit(0);
