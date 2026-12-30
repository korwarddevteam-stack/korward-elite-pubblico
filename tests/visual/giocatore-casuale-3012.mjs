#!/usr/bin/env node
/* [bug carriera 30/12 · quinto giro] SONDA «GIOCATORE CASUALE» (non guardiano, non tocca il gioco).
   Per ogni seme fa giocare CPM_CARRIERE carriere da CPM_STAGIONI stagioni con gli handler veri (__CPM_CAREER.step), ma con un
   giocatore a caso: profilo (eta', valore, club, contratto) estratto dal seme; nelle finestre con piu' scelte tocca una scelta a
   caso col mouse vero; ogni tanto tocca un tasto qualunque della schermata (mai quelli che cancellano o ritirano), apre una scheda,
   accetta o rifiuta un'offerta. Dopo ogni settimana controlla regole sempre vere:
     soldi       saldo finito e >= 0; salto in una settimana non piu' grande di 4 stipendi+sponsor+60.000 senza una riga nuova
     presenze    gol e presenze mai in calo nella stagione, al massimo +2 presenze a settimana, gol <= 6 x presenze
     classifica  punti = 3V+P, giocate = V+P+S, gol fatti = gol subiti in somma, giocate di tutti entro 2, il club c'e'
     calendario  ogni giornata ha avversario (id e nome) e l'avversario di campionato sta in classifica
     contratto   professionista non svincolato: durata >= 1, stipendio > 0, scadenza >= stagione; club del catalogo
     testi       nessun «undefined», «NaN», «[object Object]» ne' nello stato ne' a schermo
     uscita      sulla Home c'e' sempre un tasto per andare avanti (o una finestra con un tasto)
   Ogni violazione porta seme, carriera, passo, settimana e le ultime 12 azioni: si riproduce con CPM_SEMI=<seme> CPM_SOLO=<carriera>.
   Uso: CPM_SEMI=1,2 CPM_CARRIERE=2 CPM_STAGIONI=2 CPM_OUT=out/casuale/r.json node giocatore-casuale-3012.mjs
   Esce 0 anche con violazioni (e' una sonda): l'esito sta nel JSON e nelle righe «VIOLAZIONE». Esce 2 se la sonda non parte. */
import fs from 'node:fs';
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, sleep } from './lib/harness.mjs';

const SEMI = String(process.env.CPM_SEMI || '1').split(',').map(Number);
const NCAR = +(process.env.CPM_CARRIERE || 2), STAG = +(process.env.CPM_STAGIONI || 2), SOLO = process.env.CPM_SOLO != null ? +process.env.CPM_SOLO : null;
const MAXPASSI = +(process.env.CPM_MAXPASSI || 260 * STAG);
const OUT = new URL(process.env.CPM_OUT || './out/casuale/r.json', import.meta.url); fs.mkdirSync(new URL('./', OUT), { recursive: true });
const BAD = /undefined|\bNaN\b|\[object Object\]/;
const PERICOLO = /ritir|elimina|cancell|reset|ricomin|nuova carriera|esci|slot|annulla carriera|dimetti|smetto|lascio il calcio|addio al calcio|sostieni|privacy|menu principale|importa|esporta|misura prestazioni|informativa|termini|problemi e idee|segnala|gioca vs|gioca contro|entra in campo|scendi in campo|^\W*gioca\b/i;
const AVANTI = /vivi la settimana|vai al prossimo|gioca|simula|avanti|continua|prossim|chiudi la stagione|inizia|entra in campo|scendi in campo/i;

const srv = await startServer(); const port = srv.address().port;
const opts = { headless: true, args: ['--no-sandbox'] }; if (process.env.CPM_CHROME) opts.executablePath = process.env.CPM_CHROME;
const browser = await chromium.launch(opts).catch(e => { console.error('browser non parte', e.message); process.exit(2); });
const R = { meta: { semi: SEMI, carriere: NCAR, stagioni: STAG, data: new Date().toISOString() }, carriere: [] };

function scanDeep(o, path, out, depth = 0) {
  if (out.length > 8 || depth > 7 || o == null) return;
  if (typeof o === 'number') { if (!Number.isFinite(o)) out.push(path + '=' + o); return; }
  if (typeof o === 'string') { if (BAD.test(o)) out.push(path + ' «' + o.slice(0, 90) + '»'); return; }
  if (Array.isArray(o)) { for (let i = 0; i < Math.min(o.length, 120); i++) scanDeep(o[i], path + '[' + i + ']', out, depth + 1); return; }
  if (typeof o === 'object') for (const k of Object.keys(o)) scanDeep(o[k], path + '.' + k, out, depth + 1);
}

async function carriera(seme, idx) {
  let s = (seme * 7919 + idx * 104729) >>> 0; const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const nome = `s${seme}c${idx}`;
  const C = { nome, seme, carriera: idx, violazioni: [], pageerror: [], passi: 0, settimane: 0, stagioni: 0, azioni: { scelte: 0, tocchi: 0, offerte: 0, accettate: 0, schede: 0 } };
  const traccia = []; const az = (t) => { traccia.push(t); if (traccia.length > 12) traccia.shift(); };
  let dove = 'avvio';
  const viol = async (tipo, m, foto) => {
    if (C.violazioni.some(v => v.tipo === tipo && v.m === m) || C.violazioni.length >= 40) return;
    const v = { tipo, m, dove, passo: C.passi, ultime: traccia.slice() }; C.violazioni.push(v); console.log('VIOLAZIONE', nome, tipo, dove, m);
    if (foto) await page.screenshot({ path: new URL(`viol-${nome}-${tipo}-${C.passi}.png`, OUT).pathname }).catch(() => {});
    /* il salvataggio del momento: le scelte a caso dipendono dai tempi, il seme da solo non sempre rifà la stessa strada; il salvataggio sì */
    const sv = await page.evaluate(() => { try { return JSON.stringify({ phase: 'career', player: window.__CPM_CAREER.snapshot() }); } catch (e) { return null; } }).catch(() => null);
    if (sv) { try { fs.writeFileSync(new URL(`viol-${nome}-${tipo}-${C.passi}.save.json`, OUT).pathname, sv); } catch (e) {} }
  };
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage();
  page.on('pageerror', e => { const m = String(e.message).slice(0, 200); if (C.pageerror.length < 20) { C.pageerror.push({ dove, m }); console.log('PAGEERROR', nome, dove, m); } });
  await page.addInitScript(f => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; window.__CPM_COMEVERO703 = 1; if (f) for (const k of f.split(',')) window[k] = 1; }, process.env.CPM_FLAGS || '');
  const apri = async () => { await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 }); await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1000); };
  const entra = async () => { try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 6000 }); } catch (e) {} await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(800); };
  await apri();
  /* [sesto giro] CPM_SALVATAGGI=tutti|nome1,nome2 (file fixtures/save-*.json): la carriera parte da un salvataggio vecchio invece che dal profilo */
  const SALV = process.env.CPM_SALVATAGGI ? (process.env.CPM_SALVATAGGI === 'tutti' ? fs.readdirSync(new URL('./fixtures/', import.meta.url).pathname).filter(f => /^save-.*\.json$/.test(f)).sort() : process.env.CPM_SALVATAGGI.split(',')) : null;
  if (SALV) { const f = SALV[(seme * 3 + idx) % SALV.length], d = JSON.parse(fs.readFileSync(new URL('./fixtures/' + f, import.meta.url).pathname, 'utf8'));
    C.profilo = { salvataggio: f }; const val = d['cpm-v3'] != null ? (typeof d['cpm-v3'] === 'string' ? d['cpm-v3'] : JSON.stringify(d['cpm-v3'])) : JSON.stringify(d.player ? d : { phase: 'career', player: d }); await page.evaluate(v => localStorage.setItem('cpm-v3', v), val); await apri(); await entra(); }
  else {
  /* profilo dal seme: eta' 17-33, valore 50-88, club a caso del catalogo, contratto 1-4 anni */
  const eta = 17 + Math.floor(rnd() * 17), ovr = 50 + Math.floor(rnd() * 39), dur = 1 + Math.floor(rnd() * 4), ci = rnd(), ruolo = ['Attaccante', 'Centrocampista', 'Difensore', 'Ala'][Math.floor(rnd() * 4)];
  const cl = await page.evaluate((ci) => { const L = CLUBS.filter(c => c && !c.isU18 && !/-nt$/.test(String(c.id || ''))); return L[Math.floor(ci * L.length)]; }, ci);
  if (!cl) { await viol('sonda', 'catalogo club non letto'); await ctx.close(); return C; }
  const st8 = v => ({ 'velocità': v, tecnica: v, fisico: v, 'mentalità': v, tiro: v, passaggio: v, dribbling: v, posizionamento: v });
  const player = { name: 'Casuale ' + nome, nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 1, week: 1, age: eta, ovr, tutorialDone: true, club: cl, position: ruolo,
    stats: st8(ovr), form: 70, coachTrust: 60, morale: 72, fatigue: 10, bankBalance: Math.floor(rnd() * 200000), contract: { duration: dur, wage: 3000 + ovr * 90, expiresAtSeason: dur } };
  C.profilo = { eta, ovr, dur, club: cl.n, lega: cl.lg, ruolo };
  await page.evaluate(p => localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: p })), player);
  await apri(); await entra(); }
  const get = () => page.evaluate(() => { const c = window.__CPM_CAREER; return c ? c.get() : null; }).catch(() => null);
  const snap = () => page.evaluate(() => { const c = window.__CPM_CAREER; try { return c ? c.snapshot() : null; } catch (e) { return null; } }).catch(() => null);
  const ids = new Set(await page.evaluate(() => CLUBS.map(c => c.id)).catch(() => []));
  /* tocco vero col mouse: il tasto in vista e non coperto */
  const sopra = () => page.evaluate(() => { document.querySelectorAll('[data-sopra3012]').forEach(e => e.removeAttribute('data-sopra3012')); const W = innerWidth, H = innerHeight; let f = null;
    for (const y of [0.4, 0.65, 0.85]) { for (let e = document.elementFromPoint(W / 2, H * y); e && e !== document.body; e = e.parentElement) if (getComputedStyle(e).position === 'fixed') { const r = e.getBoundingClientRect(); if (r.width >= W * 0.6 && r.height >= H * 0.18 && !e.querySelector('.cpm-nav-tabs')) f = e; } if (f) break; }
    if (!f) return 0; const bs = [...f.querySelectorAll('button,[role=button]')].filter(b => b.getBoundingClientRect().width > 0); bs.forEach(b => b.setAttribute('data-sopra3012', '1')); return bs.length || -1; }).catch(() => 0);
  const tocca = async (sel) => {
    if (sel === 'SOPRA') { const n = await sopra(); if (n <= 0) return null; sel = '[data-sopra3012]'; }
    const r = await page.evaluate(({ sel, P }) => { const re = new RegExp(P, 'i'); const bs = [...document.querySelectorAll(sel)].filter(b => b.offsetParent !== null && !b.disabled && !re.test((b.innerText || '') + ' ' + (b.getAttribute('aria-label') || '')));
      return bs.map((b, i) => { b.dataset.cas3012 = String(i); return (b.innerText || b.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 40); }); }, { sel, P: PERICOLO.source }).catch(() => []);
    if (!r.length) return null; const k = Math.floor(rnd() * r.length);
    const loc = page.locator(`[data-cas3012="${k}"]`).first();
    try { await loc.scrollIntoViewIfNeeded({ timeout: 1500 }); const bb = await loc.boundingBox(); if (!bb) return null;
      const ok = await page.evaluate(({ k, x, y }) => { const b = document.querySelector(`[data-cas3012="${k}"]`); const t = document.elementFromPoint(x, y); return !!(b && t && (b === t || b.contains(t))); }, { k, x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 });
      if (!ok) return null; await page.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2); return r[k]; } catch (e) { return null; }
  };
  let prev = null, prevP = null, fermo = 0;
  while (C.passi++ < MAXPASSI && C.stagioni < STAG) {
    const g = await get(); if (!g) { await viol('blocco', 'harness sparito'); break; }
    dove = `S${g.season}W${g.week}`;
    if (g.screen === 'careerEnd' || g.screen === 'retired') { C.fine = dove; break; }
    if (g.screen === 'seasonEnd' || g.screen === 'seasonAwards') {
      const ok = await page.evaluate(() => window.__CPM_CAREER.startNewSeason()).catch(e => 'error:' + e.message); az('nuova stagione');
      if (ok !== true) await viol('stagione', 'startNewSeason: ' + String(ok).slice(0, 100), true);
      C.stagioni++; prev = null; prevP = null; await sleep(800); continue;
    }
    /* un passo su tre lo fa il dito: «Vivi la settimana» vero (con le sue finestre); gli altri l'imbracatura */
    let r = null;
    if (rnd() < 0.35) { const vb = await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => b.offsetParent && !b.disabled && /vivi la settimana/i.test(b.innerText || '')); if (!x) return null; x.scrollIntoView({ block: 'center' }); const q = x.getBoundingClientRect(); const t = document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2); return (t === x || x.contains(t)) ? { x: q.x + q.width / 2, y: q.y + q.height / 2 } : null; }).catch(() => null);
      if (vb) { await page.mouse.click(vb.x, vb.y); r = 'dito:vivi'; await sleep(900); for (let k = 0; k < 3; k++) { const t = await tocca('SOPRA'); if (!t) break; C.azioni.scelte++; az('scelta:' + t); await sleep(600); } } }
    if (!r) r = await page.evaluate(() => { const c = window.__CPM_CAREER; try { return c.step(); } catch (e) { return 'error:' + e.message; } }).catch(e => 'error:' + e.message);
    az('step:' + r);
    if (r === 'opening-resolved') { const op = await page.evaluate(() => { try { return window.__CPM_CAREER.openingPending(); } catch (e) { return []; } }).catch(() => []);
      if (Array.isArray(op) && op.includes('addio')) { const ann = rnd() < 0.5; az(ann ? 'addio:annuncio' : 'addio:continuo'); await page.evaluate(({ ann, sn }) => window.__CPM_CAREER.patch(ann ? { retireAnnounced: true, retireAskedSeason: sn } : { retireAskedSeason: sn }), { ann, sn: g.season }).catch(() => {}); } } /* il passo «addio» (34+ anni) lo risponde il giocatore: l'imbracatura non lo sa fare (come carriere-intere-1245) */
    if (typeof r === 'string' && r.startsWith('error:')) { await viol('errore', r.slice(0, 160), true); break; }
    await sleep(250);
    /* una finestra con piu' scelte: il giocatore ne tocca una a caso */
    const scelta = await tocca('SOPRA');
    if (scelta) { C.azioni.scelte++; az('scelta:' + scelta); await sleep(400); }
    await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} }).catch(() => {});
    /* tocchi a caso: una scheda, un tasto della pagina, un'offerta */
    const d = rnd();
    if (d < 0.10) { const t = await tocca('.cpm-nav-tabs button, [role=tab]'); if (t) { C.azioni.schede++; az('scheda:' + t); await sleep(500); } }
    else if (d < 0.22) { const t = await tocca('button'); if (t) { C.azioni.tocchi++; az('tocco:' + t); await sleep(500); const t2 = await tocca('SOPRA'); if (t2) { az('scelta:' + t2); C.azioni.scelte++; await sleep(400); } await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} }).catch(() => {}); } }
    else if (d < 0.25 && g.week > 2 && !(await page.evaluate(() => window.__CPM_CAREER.snapshot().proStatus === 'u18').catch(() => true))) { const o = await page.evaluate(() => window.__CPM_CAREER.forceOffer()).catch(() => null); if (o === true) { C.azioni.offerte++; az('offerta'); await sleep(400);
      const pre = await snap(); const a = rnd() < 0.4 ? await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => b.offsetParent && /^\W*accett/i.test((b.innerText || '').trim())); if (x) { x.click(); return true; } return false; }).catch(() => false) : false;
      az(a ? 'accetto' : 'lascio'); await sleep(700); await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} }).catch(() => {});
      if (a) { C.azioni.accettate++; const post = await snap(); if (pre && post) { if (post.club && pre.club && post.club.id === pre.club.id) await viol('trasferimento', `accettato ma club uguale (${pre.club.n})`, true);
        if ((post.bankBalance || 0) < (pre.bankBalance || 0) - 1) await viol('soldi', `accettando il trasferimento il saldo scende ${pre.bankBalance} → ${post.bankBalance}`); } } } }
    const g2 = await get(); if (!g2) continue;
    if (prev && g2.season === prev.season && g2.week === prev.week && fermo >= 6 && fermo % 3 === 0) {
      /* fermo: il giocatore prova i tasti che vede, uno alla volta (mai quelli che cancellano); se uno sblocca, era la sonda a non saperlo */
      const lista = await page.evaluate(({ P }) => { const re = new RegExp(P, 'i'); return [...document.querySelectorAll('button,[role=button]')].filter(b => b.offsetParent !== null && !b.disabled && !re.test((b.innerText || '') + ' ' + (b.getAttribute('aria-label') || ''))).map((b, i) => { b.dataset.prova3012 = String(i); return (b.innerText || b.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 30); }); }, { P: PERICOLO.source }).catch(() => []);
      for (let k = lista.length - 1; k >= 0; k--) { if (/^(home|stagione|club|carriera)$/i.test(lista[k])) continue; const loc = page.locator(`[data-prova3012="${k}"]`).first(); const bb = await loc.boundingBox().catch(() => null); if (!bb) continue; await page.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2).catch(() => {}); await sleep(500);
        await page.evaluate(() => { try { window.__CPM_CAREER.step(); } catch (e) {} }).catch(() => {}); await sleep(400); const g3 = await get();
        if (g3 && (g3.week !== prev.week || g3.season !== prev.season)) { C.sblocchi = (C.sblocchi || []).concat(`${dove} sbloccato dal tasto «${lista[k]}» dopo ${fermo} passi`); console.log('SBLOCCO', nome, dove, lista[k]); az('sblocco:' + lista[k]); break; } } }
    if (prev && g2.season === prev.season && g2.week === prev.week) { fermo++; if (fermo === 25) { const dg = await page.evaluate(() => { const c = window.__CPM_CAREER; let op = null; try { op = c.openingPending(); } catch (e) { op = 'e'; } const p = c.snapshot(); return { op: JSON.stringify(op).slice(0, 200), scr: c.screen(), inj: p.injury && p.injury.weeksRemaining, em: p.euroMondiale && JSON.stringify({ a: p.euroMondiale.active, d: p.euroMondiale.done, ph: p.euroMondiale.phase }), ncq: p.nationsCupQueue && JSON.stringify({ a: p.nationsCupQueue.active, d: p.nationsCupQueue.done }), md: JSON.stringify((p.calendar || []).filter(m => m && m.week === p.week)).slice(0, 300), tasti: [...document.querySelectorAll('button')].filter(b => b.offsetParent).map(b => (b.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 30)).slice(0, 10) }; }).catch(e => ({ e: e.message })); await viol('blocco', `fermo a ${dove} per 25 passi (ultimo ${r}) · ${JSON.stringify(dg).slice(0, 900)}`, true); } continue; }
    fermo = 0;
    const p = await snap(); if (!p || typeof p !== 'object') continue;
    dove = `S${p.season}W${p.week}`; C.settimane++;
    /* --- regole sempre vere --- */
    const bank = p.bankBalance;
    if (!Number.isFinite(bank) || bank < 0) await viol('soldi', `saldo ${bank}`);
    if (prevP && prevP.season === p.season && Number.isFinite(bank) && Number.isFinite(prevP.bankBalance)) {
      const base = ((prevP.contract && prevP.contract.wage) || 0) + (prevP.sponsors || []).reduce((t, x) => t + ((x && x.weekly) || 0), 0);
      const dlt = bank - prevP.bankBalance, nuove = ['log', 'diary', 'ledger'].flatMap(k => { const vec = new Set((prevP[k] || []).map(x => JSON.stringify(x))); return (p[k] || []).filter(x => !vec.has(JSON.stringify(x))).map(x => k + ':' + JSON.stringify(x).slice(0, 110)); }), righe = nuove.length;
      const cambiati = Object.keys(p).filter(k => !/^(log|diary|ledger|standings|calendar|matchHistory|recent|world|playedMd)/.test(k) && JSON.stringify(p[k]) !== JSON.stringify(prevP[k])).map(k => k + '=' + JSON.stringify(p[k]).slice(0, 70));
      const spiega = ['beni24', 'sponsors', 'academy24', 'investimenti223', 'perkTrainer', 'perkNutrition', 'perkFisio', 'perkMental', 'contract', 'club', 'hasAgent'].some(k => JSON.stringify(p[k]) !== JSON.stringify(prevP[k])); /* un acquisto, uno sponsor, un trasferimento spiegano il salto */
      if (Math.abs(dlt) > 4 * base + 60000 && righe <= 0 && !spiega) await viol('soldi', `saldo ${prevP.bankBalance} → ${bank} (${dlt > 0 ? '+' : ''}${dlt}) in una settimana senza una riga nuova (stipendio+sponsor ${base}) · cambiati: ${cambiati.join(' ; ').slice(0, 900)}`);
      else if (Math.abs(dlt) > 4 * base + 60000) C.salti = (C.salti || []).concat(`${dove} ${dlt} · ${nuove.join(' | ').slice(0, 300)} · cambiati: ${cambiati.join(' ; ').slice(0, 3000)}`);
      if ((p.goals || 0) < (prevP.goals || 0)) await viol('gol', `gol in calo ${prevP.goals} → ${p.goals}`);
      if ((p.matches || 0) < (prevP.matches || 0)) await viol('presenze', `presenze in calo ${prevP.matches} → ${p.matches}`);
      if ((p.matches || 0) - (prevP.matches || 0) > 2) await viol('presenze', `+${p.matches - prevP.matches} presenze in una settimana`);
    }
    if ((p.goals || 0) > (p.matches || 0) * 6) await viol('gol', `${p.goals} gol in ${p.matches} presenze`);
    if ((p.totalGoals || 0) < (p.goals || 0) || (p.totalMatches || 0) < (p.matches || 0)) await viol('gol', `totali ${p.totalGoals}/${p.totalMatches} sotto la stagione ${p.goals}/${p.matches}`);
    const mh = (p.matchHistory || []).filter(m => m && (m.season == null || m.season === p.season)); const mhG = mh.reduce((t, m) => t + (+m.goals || 0), 0);
    if (mh.length && mhG > (p.goals || 0) + (p.nationalGoals || 0) + 40) await viol('gol', `registro partite ${mhG} gol, contatore ${p.goals}`);
    const S = p.standings || [];
    if (S.length) {
      const bad = S.filter(t => (t.played || 0) !== (t.wins || 0) + (t.draws || 0) + (t.losses || 0) || (t.pts || 0) !== 3 * (t.wins || 0) + (t.draws || 0));
      if (bad.length) await viol('classifica', `${bad.length} squadre con punti/partite che non tornano (${bad[0].n || bad[0].name}: g${bad[0].played} v${bad[0].wins} p${bad[0].draws} s${bad[0].losses} pt${bad[0].pts})`);
      const gf = S.reduce((t, x) => t + (x.gf || 0), 0), ga = S.reduce((t, x) => t + (x.ga || 0), 0); if (gf !== ga) await viol('classifica', `gol fatti ${gf} ≠ subiti ${ga}`);
      const pl = S.map(x => x.played || 0); if (Math.max(...pl) - Math.min(...pl) > 2) await viol('classifica', `partite giocate da ${Math.min(...pl)} a ${Math.max(...pl)}`);
      if (p.club && !S.some(x => (x.id || x.clubId) === p.club.id)) await viol('classifica', `il club ${p.club.n} non e' in classifica`);
      const sid = new Set(S.map(x => x.id || x.clubId));
      const cbad = (p.calendar || []).filter(m => m && (!m.opponentId || !m.opponentName || (!m.isCup && !m.competition && !sid.has(m.opponentId))));
      if (cbad.length) await viol('calendario', `${cbad.length} giornate senza avversario valido (es. g${cbad[0].matchday} «${cbad[0].opponentName}» ${cbad[0].opponentId})`);
    }
    if (!p.club || !p.club.id || (ids.size && !ids.has(p.club.id))) await viol('contratto', `club non valido ${JSON.stringify(p.club).slice(0, 80)}`);
    if (p.proStatus === 'pro' && !p.contractExpired && !p.loan) { const k = p.contract || {}; if (!(k.duration >= 1) || !(k.wage > 0) || !(k.expiresAtSeason >= p.season)) await viol('contratto', `contratto ${JSON.stringify(k).slice(0, 100)} a S${p.season}`); }
    { const out = []; scanDeep(p, 'player', out); if (out.length) await viol('testo-stato', out.slice(0, 3).join(' | ')); }
    await sopra();
    if (prevP && prevP.club && p.club && prevP.club.id !== p.club.id) { C.cambiClub = (C.cambiClub || []).concat(`${dove} ${prevP.club.n} → ${p.club.n} (${traccia.slice(-4).join(', ')})`); console.log('CAMBIO-CLUB', nome, C.cambiClub[C.cambiClub.length - 1]); }
    const v = await page.evaluate(({ A }) => { const t = document.body.innerText || ''; const m = t.match(/undefined|\bNaN\b|\[object Object\]/); const re = new RegExp(A, 'i');
      const vis = b => b.offsetParent !== null && !b.disabled; const bs = [...document.querySelectorAll('button')].filter(vis);
      const dlg = [...document.querySelectorAll('[role=dialog]')].some(d => d.getBoundingClientRect().width > 0 && d.querySelector('button')) || document.querySelectorAll('[data-sopra3012]').length > 0;
      return { bad: m ? t.slice(Math.max(0, m.index - 40), m.index + 40).replace(/\s+/g, ' ') : null, avanti: dlg || bs.some(b => re.test((b.innerText || '') + ' ' + (b.getAttribute('aria-label') || ''))), home: !!document.querySelector('.cpm-nav-tabs') }; }, { A: AVANTI.source }).catch(() => null);
    if (v && v.bad) await viol('testo-schermata', `«…${v.bad}…»`, true);
    if (v && v.home && !v.avanti) { await page.evaluate(() => { const x = [...document.querySelectorAll('.cpm-nav-tabs button')][0]; x && x.click(); }).catch(() => {}); await sleep(600);
      const ok = await page.evaluate(({ A }) => { const re = new RegExp(A, 'i'); return [...document.querySelectorAll('button')].some(b => b.offsetParent !== null && !b.disabled && re.test((b.innerText || '') + ' ' + (b.getAttribute('aria-label') || ''))) || [...document.querySelectorAll('[role=dialog]')].some(d => d.getBoundingClientRect().width > 0); }, { A: AVANTI.source }).catch(() => true);
      if (!ok) await viol('uscita', 'sulla Home nessun tasto per andare avanti', true); }
    prev = g2; prevP = p;
    if (C.pageerror.length >= 20) break;
  }
  if (C.passi > MAXPASSI) await viol('blocco', `nessuna fine entro ${MAXPASSI} passi (${C.stagioni}/${STAG} stagioni)`);
  await ctx.close().catch(() => {});
  console.log('CARRIERA', nome, JSON.stringify({ profilo: C.profilo, cambiClub: C.cambiClub, salti: C.salti, settimane: C.settimane, stagioni: C.stagioni, azioni: C.azioni, violazioni: C.violazioni.length, pageerror: C.pageerror.length }));
  return C;
}

for (const seme of SEMI) for (let i = 0; i < NCAR; i++) { if (SOLO != null && i !== SOLO) continue;
  let c; try { c = await carriera(seme, i); } catch (e) { c = { nome: `s${seme}c${i}`, crollo: String(e.message).slice(0, 200) }; console.log('CROLLO', c.nome, c.crollo); }
  R.carriere.push(c); fs.writeFileSync(OUT, JSON.stringify(R, null, 1)); }
const tot = R.carriere.reduce((t, c) => t + ((c.violazioni || []).length), 0);
console.log(`FINE: ${R.carriere.length} carriere, ${R.carriere.reduce((t, c) => t + (c.settimane || 0), 0)} settimane, ${tot} violazioni`);
await browser.close(); srv.close(); process.exit(0);
