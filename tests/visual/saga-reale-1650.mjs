#!/usr/bin/env node
/* [giro 163 · PO-356 idea 3] GUARDIANO salta-163 — «Vai al prossimo momento importante».
   Gioca una stagione Primavera INTERA solo col tasto (sul gioco vero, ?cpmtest=1, percorsi veri della settimana) e giudica:
   1. CHIEDE PRIMA: il primo tocco apre il pannello di conferma e non cambia nulla (settimana, storico, calendario);
      «Annulla» chiude senza toccare nulla.
   2. NON SALTA PARTITE CHIAVE: ogni gara simulata dal tasto (testimone __CPM_SALTA153_SIM) e' NON chiave secondo la regola
      letta nell'istante; ogni fermata «partita chiave» lascia il prompt Gioca/Simula aperto e la gara NON giocata.
   3. NON ROMPE LA SETTIMANA: a fine stagione 34 gare di lega nello storico, una per settimana, nessuna settimana ripetuta,
      calendario tutto giocato, classifica a 18 righe, nessun errore di pagina.
   4. MERCATO: un'offerta che arriva durante la corsa la ferma con l'offerta aperta.
   5. FERMA: il tasto Ferma interrompe la corsa.
   6. SOLO PRIMAVERA: per un professionista il tasto non c'e'.
   Conta i tocchi serviti per finire la stagione (bersaglio del progetto: da 39 a 12 o meno — dichiarato, non giudicato).
   Braccio rosso: CPM_ROSSO163=1 accende __CPM_NO_SALTA153 (tasto assente) → il guardiano DEVE uscire 1.
   Foto: CPM_FOTO163=<cartella> salva tasto, pannello e riepilogo a 412x915 e 1280x800.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node salta-163.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'fs';

const ROSSO = process.env.CPM_ROSSO163 === '1';
const FOTO = process.env.CPM_FOTO163 || '';
const fails = [], oks = [], note = [];
const BAD = /undefined|\bNaN\b|\[object Object\]|Infinity/;
const ok = (c, m) => { (c ? oks : fails).push(m); console.log((c ? '  ✓ ' : '  ✗ ') + m); };

function savePlayer(over = {}) {
  const s = 68;
  return { name: 'Guardiano Salta', nation: 'Italia', avatarId: 0, proStatus: 'u18', season: 1, week: 1, age: 17, ovr: 68, tutorialDone: true, position: 'Attaccante',
    club: { id: 'milan', n: 'FC Milano Sempione Primavera', a: 'MSE', p: 78, c: '#dc2626', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Primavera 1', isU18: true },
    stats: { 'velocità': s, tecnica: s, fisico: s, 'mentalità': s, tiro: s + 2, passaggio: s, dribbling: s, posizionamento: s },
    form: 72, morale: 72, fatigue: 10, coachTrust: 60, contract: { duration: 1, wage: 200 }, ...over };
}

const srv = await startServer(); const port = srv.address().port;
const browser = await launchBrowser();
async function apri(vp, player, no165 = false) {
  const page = await browser.newPage({ viewport: vp, deviceScaleFactor: FOTO ? 2 : 1 });
  await installCdnRoutes(page);
  const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 200)));
  await page.addInitScript(([pl, rosso, no165]) => {
    window.__CPM_GLB = false; if (rosso) window.__CPM_NO_SALTA153 = 1; if (no165) window.__CPM_NO_G165 = 1;
    localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: pl }));
  }, [player, ROSSO, no165]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 40000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, { timeout: 40000 });
  await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 25000 });
  await sleep(1200);
  return { page, errors };
}
const stato = (page) => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot();
  return { s: p.season || 1, w: p.week || 1, lived: !!p.weekLived, mh: (p.matchHistory || []).length, calPlayed: (p.calendar || []).filter(m => m.played).length, pro: p.proStatus,
    salta: (document.querySelector('[data-cpm="salta163"]') || {}).getAttribute ? document.querySelector('[data-cpm="salta163"]').getAttribute('data-salta163') : null,
    tasto: !!document.querySelector('[data-cpm="salta163-tasto"]'), screen: window.__CPM_CAREER.screen() }; });
/* [giro 1542 · PO-1769] dal giro 1457 «Vai al prossimo momento» e' spento quando la partita chiave e' QUESTA settimana (motivo «giocala qui
   sotto»): il banco la simula dalla Home col tasto Simula della card, come farebbe il giocatore, e poi riprende col tasto del salto. */
const sblocca1542 = async (page) => { let fatto = false; for (let g = 0; g < 4; g++) { if (!(await sblocca1542uno(page))) break; fatto = true; } return fatto; };
const sblocca1542uno = async (page) => {
  const ferma = () => page.evaluate(() => { const t = document.querySelector('[data-cpm="salta163-tasto"]'), mo = document.querySelector('[data-cpm="salta163-motivo"]');
    return !!(t && t.disabled && mo && /questa settimana: gioca|prima gioca questa partita/i.test(mo.innerText || '')); });
  if (!(await ferma())) return false;
  /* settimana non ancora vissuta: Simula chiede prima «Vivi la settimana»; il banco la segna vissuta (qui si giudica il salto, non la settimana) */
  if (await page.evaluate(() => { const b = document.querySelector('[data-cpm="simula-v2"]'); return !!(b && b.disabled); })) {
    await page.evaluate(() => { try { window.__CPM_CAREER.patch({ weekLived: true }); } catch (e) {} }); await sleep(700); }
  const el = await page.$('[data-cpm="simula-v2"]'); if (!el) return false;
  try { await el.scrollIntoViewIfNeeded(); await el.click({ timeout: 4000 }); } catch (e) { return false; }
  await sleep(600); const c = await page.$('[data-cpm="simula-conferma"]'); if (c) { try { await c.click({ timeout: 4000 }); } catch (e) {} }
  for (let i = 0; i < 40 && (await ferma()); i++) await sleep(400);
  await sleep(800); return true;
};
const clicca = async (page, sel, prova = 0) => { const el = await page.$(sel); if (!el) return false; if (await el.isDisabled().catch(() => false)) return false; try { await el.scrollIntoViewIfNeeded(); await el.click({ timeout: 8000 }); return true; } catch (e) { if (prova < 3) { await sleep(400); return clicca(page, sel, prova + 1); } throw e; } };
async function aspettaFine(page, maxMs = 240000) {
  const t0 = Date.now();
  while (Date.now() - t0 < maxMs) {
    const st = await page.evaluate(() => { const el = document.querySelector('[data-cpm="salta163"]'); return el ? el.getAttribute('data-salta163') : 'assente'; });
    if (st !== 'corsa') return st;
    await sleep(400);
  }
  return 'scaduto';
}
const foto = async (page, nome) => { if (!FOTO) return; fs.mkdirSync(FOTO, { recursive: true }); const el = await page.$('[data-cpm="corsa163"]'); if (el) { await el.scrollIntoViewIfNeeded(); await sleep(250); await el.screenshot({ path: `${FOTO}/${nome}.png` }); } await page.screenshot({ path: `${FOTO}/${nome}-schermo.png` }); };


/* [giro 1650] SAGA DI MERCATO SENZA CHE IL BANCO LA CHIUDA: parte da una Primavera con la saga attiva (card sulla Home) e gioca la stagione solo
   coi tasti del giocatore: «Vai al prossimo momento» e, quando la corsa si ferma per la saga, i tasti veri della card/scheda che si apre.
   Cerca: strade senza uscita (corsa ferma senza un tasto che la faccia ripartire), testi rotti, saga che riferma all'infinito, errori di pagina. Sonda, non guardiano. */
try {
  const club = 'FC Felsineo';
  const { page, errors } = await apri({ width: 412, height: 915 }, savePlayer({ week: 6, campDone: true, presidentModalSeason: 1, jerseyNumSeason: 1, drawSeen: 1, mercatoSeen: 1, presentSeason: 1, transferSaga: { offer: null, week: 5, season: 1, club, tone: null } }));
  await page.evaluate(() => { window.__CPM_SALTA153 = []; });
  await sleep(800);
  const tasti = () => page.evaluate(() => [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null && !b.disabled).map(b => b.innerText.replace(/\s+/g, ' ').trim().slice(0, 50)).filter(Boolean));
  const stati = () => page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot(); return { w: p.week, s: p.season, saga: p.transferSaga ? JSON.stringify(p.transferSaga).slice(0, 120) : null, salta: (document.querySelector('[data-cpm="salta163"]') || { getAttribute: () => null }).getAttribute('data-salta163') }; });
  const fermate = []; let giri = 0, morto = 0;
  while (giri++ < 60) {
    const st = await stati(); if (st.s > 1 || st.w > 38) break;
    if (!(await clicca(page, '[data-cpm="salta163-tasto"]'))) {
      /* niente tasto del salto: qualcosa lo copre/lo spegne. Un giocatore usa i tasti che vede. */
      const T = await tasti(); console.log('SENZA-TASTO w' + st.w, JSON.stringify(T).slice(0, 300));
      const prova = await page.evaluate(() => { const b = [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null && !b.disabled).find(b => /^simula$|conferma|simula e avanza|vivi la settimana|continua|avanti|ho letto|ho capito|ci penso|rifiuta|chiudi|ok$/i.test(b.innerText)); if (b) { b.click(); return b.innerText.trim().slice(0, 30); } return null; });
      console.log('  tocco', prova); if (!prova) { morto++; if (morto > 2) { fails.push('strada senza uscita a W' + st.w + ': ' + JSON.stringify(T).slice(0, 200)); break; } } await sleep(900); continue;
    }
    await sleep(500); await clicca(page, '[data-cpm="salta163-vai"]');
    const esito = await aspettaFine(page, 200000); await sleep(600);
    const L = await page.evaluate(() => (window.__CPM_SALTA153 || []).slice(-1)[0] || null);
    const st2 = await stati(); const T = await tasti(); const testo = await page.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
    if (BAD.test(testo)) { const m = testo.match(BAD); fails.push('testo rotto «' + m[0] + '» a W' + st2.w); }
    fermate.push((L ? L.motivo + (L.chi ? '(' + L.chi + ')' : '') : '?') + '@W' + st2.w);
    console.log('FERMATA', fermate[fermate.length - 1], 'esito', esito, 'saga', st2.saga, '\n   tasti:', JSON.stringify(T).slice(0, 330));
    if (L && L.motivo === 'mercato') {
      /* la saga e' aperta: il giocatore legge e risponde coi tasti che vede (mai dismiss/patch del banco) */
      for (let k = 0; k < 4; k++) {
        const Tk = await tasti();
        const re = /concentrato solo|mai dire mai|apri la proposta|apri l.offerta|ascolta l.offerta|ho letto|ho capito|ci penso|rifiuta|continua|avanti|chiudi|ok$/i;
        let t = null; const bt = page.getByRole('button', { name: re }).first();
        if (await bt.count()) { t = (await bt.innerText().catch(() => '')).replace(/\s+/g, ' ').trim().slice(0, 40); await bt.click({ timeout: 5000 }).catch(e => { t += ' [CLIC-KO: ' + String(e.message).split('\n')[0].slice(0, 60) + ']'; }); }
        const _dl = await page.evaluate(() => ({ d: document.querySelectorAll('[role=dialog],[data-cpm=offerta23],[data-cpm*=saga],[data-cpm*=proposta]').length, w: window.__CPM_CAREER.snapshot().week, saga: JSON.stringify(window.__CPM_CAREER.snapshot().transferSaga || null).slice(0, 90), off: !!window.__CPM_CAREER.snapshot().transferOffer, scr: window.__CPM_CAREER.screen() })); console.log('   saga: stato dopo il tocco', JSON.stringify(_dl));
        console.log('   saga: tocco', t, '(tasti: ' + JSON.stringify(Tk).slice(0, 160) + ')'); if (!t) break; await sleep(900);
      }
    }
    if (esito === 'scaduto') { fails.push('corsa non finita a W' + st2.w); break; }
  }
  const fin = await stati();
  console.log('FINE stagione', fin.s, 'W', fin.w, 'fermate:', fermate.join(' | '));
  ok(errors.length === 0, 'nessun errore di pagina (' + errors.slice(0, 2).join(' || ') + ')');
  const mercato = fermate.filter(f => /^mercato/.test(f)); ok(mercato.length <= 6, `la saga non riferma all'infinito (fermate mercato ${mercato.length})`);
  for (const f of fails) ok(false, f);
} catch (e) { fails.push('eccezione: ' + e.message); console.log('ECCEZIONE', e.stack.slice(0, 300)); }
console.log(`\nsaga-reale-1650: ${oks.length} ok, ${fails.length} ko`); fails.forEach(f => console.log('KO', f));
await browser.close(); srv.close(); process.exit(fails.length ? 1 : 0);
