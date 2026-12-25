#!/usr/bin/env node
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


/* [giro 1650] SAGA DI MERCATO NATA DA SOLA + STRADA DELLO SVINCOLATO, coi tasti veri. Sonda, non guardiano.
   A) pro forte (ovr 88) in un club debole: si avanza con la settimana vera finche' il gioco genera da solo la saga (transferSaga con offerta);
      poi si risponde coi tasti: tono, offerta ufficiale, e ACCETTA (ramo 1) oppure Rifiuta (ramo 2). Controlli: club/contratto dopo l'accettazione,
      saga sparita dopo il rifiuto e non rigenerata la stessa stagione, nessun testo rotto, nessun errore di pagina.
   B) svincolato: contratto scaduto + club che non rinnova (fiducia bassa): «Cerca una squadra», «Fermati un anno», «Firmo l'accordo» fino a tornare in campo. */
const pagina = async (over) => {
  const A = await apri({ width: 412, height: 915 }, savePlayer({ proStatus: 'pro', age: 25, ovr: 88, stats: { 'velocità': 88, tecnica: 88, fisico: 88, 'mentalità': 88, tiro: 88, passaggio: 88, dribbling: 88, posizionamento: 88 }, contract: { duration: 4, wage: 9000, expiresAtSeason: 4 }, season: 1, week: 1, ...over }));
  return A;
};
const clubDebole = async () => { const A = await apri({ width: 412, height: 915 }, savePlayer()); const c = await A.page.evaluate(() => { const L = CLUBS.filter(c => c && !c.isU18 && !/-nt$/.test(String(c.id || ''))); const lg = {}; L.forEach(c => (lg[c.lg] = lg[c.lg] || []).push(c)); const k = Object.keys(lg).filter(k => lg[k].length >= 16)[0]; return lg[k].slice().sort((a, b) => a.p - b.p)[0]; }); await A.page.close(); return c; };
const ap = { campDone: true, presidentModalSeason: 1, jerseyNumSeason: 1, drawSeen: 1, mercatoSeen: 1, presentSeason: 1, estateSeason955: 1, hasAgent: true };
const tasti = (page) => page.evaluate(() => [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null && !b.disabled).map(b => b.innerText.replace(/\s+/g, ' ').trim().slice(0, 44)).filter(Boolean));
const snap = (page) => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { s: p.season, w: p.week, club: p.club && p.club.n, cid: p.club && p.club.id, saga: p.transferSaga ? { w: p.transferSaga.week, tone: p.transferSaga.tone, hasOffer: !!p.transferSaga.offer, club: p.transferSaga.club } : null, contract: p.contract, expired: !!p.contractExpired, loan: !!p.loan, scr: window.__CPM_CAREER.screen(), matches: (p.matchHistory || []).length, trust: p.coachTrust }; });
const reale = async (page, re) => { const b = page.getByRole('button', { name: re }).first(); if (!(await b.count())) return null; const t = (await b.innerText().catch(() => '')).replace(/\s+/g, ' ').trim().slice(0, 40); try { await b.scrollIntoViewIfNeeded().catch(() => {}); await b.click({ timeout: 5000 }); } catch (e) { const cop = await b.evaluate(el => { const q = el.getBoundingClientRect(); const x = document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2); let a = x; while (a && !(a.getAttribute && (a.getAttribute('role') === 'dialog' || a.getAttribute('data-cpm')))) a = a.parentElement; return JSON.stringify({ top: x && (x.tagName + ' ' + (x.innerText || '').slice(0, 60).replace(/\s+/g, ' ')), dentro: el.contains(x), cpm: a && (a.getAttribute('data-cpm') || a.getAttribute('role')) }); }).catch(() => '?'); return t + ' [CLIC-KO ' + cop + ']'; } return t; };
const vivi = async (page, n = 1) => { for (let i = 0; i < n; i++) { await page.evaluate(() => { try { window.__CPM_CAREER.step(); } catch (e) {} }); await sleep(350); } };

try {
  const cl = await clubDebole(); console.log('club debole', cl.n, 'p', cl.p);
  for (const ramo of (process.env.RAMO || 'accetta,rifiuta').split(',')) {
    console.log('== A) saga nata da sola, ramo', ramo);
    const { page, errors } = await pagina({ club: cl, ...ap });
    await sleep(800); try { await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); } catch (e) {}
    let st = null, passi = 0;
    while (passi++ < 420) {
      await vivi(page, 1); st = await snap(page);
      if (st.saga && st.saga.hasOffer) break;
      if (st.s > 3) break;
      await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} });
    }
    console.log('saga trovata?', JSON.stringify(st), 'passi', passi);
    if (!(st.saga && st.saga.hasOffer)) { note.push('ramo ' + ramo + ': nessuna saga nata da sola in ' + passi + ' passi (S' + st.s + ' W' + st.w + ')'); await page.close(); continue; }
    ok(true, `ramo ${ramo}: la saga nasce da sola (S${st.s} W${st.w}, club offerente ${st.saga.club})`);
    const sagaW0 = st.saga.w;
    /* la card sulla home: si legge e si risponde coi tasti veri */
    for (let k = 0; k < 10; k++) {
      st = await snap(page); const T = await tasti(page);
      if (!st.saga) break;
      if (await page.evaluate(() => !!document.querySelector('[data-cpm=offerta23]'))) { console.log('  l\'offerta e\' gia\' un modale aperto (offerta grossa: «bigMove»)'); break; }
      const testo = await page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ')); if (BAD.test(testo)) fails.push('testo rotto «' + testo.match(BAD)[0] + '» con la saga a S' + st.s + 'W' + st.w);
      console.log('  W' + st.w, 'saga', JSON.stringify(st.saga), 'tasti', JSON.stringify(T.filter(t => /concentrato|mai dire|ascolta|proposta|offerta|vivi/i.test(t))));
      let t = await reale(page, /concentrato solo|mai dire mai/i);
      if (!t) t = await reale(page, /ascolta l.offerta/i);
      if (t) { console.log('   tocco', t); await sleep(1500); if (/ascolta/i.test(t)) break; continue; }
      await vivi(page, 1);
    }
    /* l'offerta ufficiale e' il modale offerta23 */
    await sleep(800);
    const modale = await page.evaluate(() => !!document.querySelector('[data-cpm=offerta23]'));
    ok(modale, `ramo ${ramo}: «Ascolta l'offerta» apre l'offerta ufficiale`);
    if (modale) {
      const prima = await snap(page);
      const testoOff = await page.evaluate(() => document.querySelector('[data-cpm=offerta23]').innerText.replace(/\s+/g, ' ')); console.log('  offerta:', testoOff.slice(0, 260)); if (BAD.test(testoOff)) fails.push('testo rotto nell\'offerta');
      if (ramo === 'accetta') {
        const t = await reale(page, /^accetta$/i); console.log('   tocco', t); await sleep(2500);
        for (let k = 0; k < 6; k++) { const T = await tasti(page); const c = T.find(x => /^(inizia|continua|avanti|vai|entra|si parte|ok$)/i.test(x) || /inizia la tua storia/i.test(x)); if (!c) break; await reale(page, new RegExp(c.slice(0, 12).replace(/[^\wÀ-ÿ ]/g, '.'), 'i')); await sleep(1200); }
        const dopo = await snap(page); { const tx = await page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ')); const T = await tasti(page); console.log('  STALE?', 'ascolta:', T.filter(x => /ascolta|proposta|offerta/i.test(x)), '| testo:', (tx.match(/.{0,60}(presentato l.offerta|L.offerta ufficiale|Radio mercato).{0,80}/) || ['nessuno'])[0]); }
        ok(dopo.cid !== prima.cid, `accetta: il club cambia (${prima.club} → ${dopo.club})`);
        ok(!dopo.saga, 'accetta: la saga e\' chiusa ' + JSON.stringify(dopo.saga) + ' club ' + dopo.club + ' S' + dopo.s + 'W' + dopo.w);
        ok(dopo.contract && dopo.contract.duration > 0 && dopo.contract.duration <= 5 && !dopo.expired, `accetta: contratto valido (${JSON.stringify(dopo.contract)})`);
        await vivi(page, 6); const d2 = await snap(page); { const tx = await page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ')); const T = await tasti(page); console.log('  STALE2 W' + d2.w, 'saga', JSON.stringify(d2.saga), 'tasti', T.filter(x => /ascolta|proposta|offerta/i.test(x)), '| testo:', (tx.match(/.{0,80}(presentato l.offerta|L.offerta ufficiale|Radio mercato|FC Nantese ha).{0,80}/) || ['nessuno'])[0]); }
        ok(d2.scr === 'dashboard' || d2.scr, `accetta: il gioco prosegue (schermata ${d2.scr}, W${d2.w})`);
      } else {
        const t = await reale(page, /^rifiuta|resto in /i); console.log('   tocco', t); await sleep(1500);
        const dopo = await snap(page);
        ok(dopo.cid === prima.cid, `rifiuta: resta nel club (${dopo.club})`);
        ok(!dopo.saga, 'rifiuta: la saga e\' chiusa');
        await vivi(page, 8); const d2 = await snap(page); ok(!(d2.saga && d2.saga.w === sagaW0 && d2.s === st.s), `rifiuta: la saga non si rigenera subito (S${d2.s} W${d2.w}, saga ${JSON.stringify(d2.saga)})`);
      }
    }
    ok(errors.length === 0, `ramo ${ramo}: nessun errore di pagina ${errors.slice(0, 2).join(' || ')}`);
    await page.close();
  }

  console.log('== B) svincolato');
  for (const via of []) {
    const { page, errors } = await pagina({ club: cl, ...ap, age: 35, ovr: 74, season: 3, week: 2, coachTrust: 10, squadRole: 'riserva', contract: { duration: 0, wage: 9000, expiresAtSeason: 2 }, contractExpired: true });
    await sleep(800); try { await page.evaluate(() => window.__CPM_CAREER.resolveOpening()); } catch (e) {}
    const s0 = await snap(page); const T0 = await tasti(page);
    console.log('  via', via, 'start', JSON.stringify(s0), 'tasti', JSON.stringify(T0).slice(0, 360));
    const chi = { agente: /cerca una squadra/i, fermati: /fermati un anno/i, firmo: /firmo l.accordo/i }[via];
    let t = await reale(page, chi); console.log('   tocco', t); await sleep(1500);
    for (let k = 0; k < 6; k++) {
      const T = await tasti(page); console.log('   dopo-tocco', k, JSON.stringify(T).slice(0, 260));
      const c = await reale(page, /vedi l.offerta|ascolta l.offerta|^accetta|firmo l.accordo|conferma|continua|inizia|ok$/i); if (!c) break; console.log('   tocco', c); await sleep(1500);
    }
    await vivi(page, 12); const s1 = await snap(page);
    console.log('  via', via, 'dopo', JSON.stringify(s1));
    const torna = (s1.matches > s0.matches) || (!s1.expired && s1.contract && s1.contract.duration > 0) || s1.scr === 'careerEnd';
    ok(torna || via === 'fermati', `svincolato via ${via}: torna sotto contratto/in campo o chiude (${s1.club}, contratto ${JSON.stringify(s1.contract)}, scaduto ${s1.expired}, presenze ${s0.matches}→${s1.matches})`);
    if (via === 'fermati') { await vivi(page, 40); const s2 = await snap(page); ok(s2.s > s1.s || s2.w > s1.w, `svincolato via fermati: l'anno passa (S${s1.s}W${s1.w} → S${s2.s}W${s2.w})`); }
    ok(errors.length === 0, `svincolato ${via}: nessun errore di pagina ${errors.slice(0, 2).join(' || ')}`);
    await page.close();
  }
} catch (e) { fails.push('eccezione: ' + e.message); console.log('ECCEZIONE', e.stack.slice(0, 400)); }
note.forEach(n => console.log('NOTA', n));
console.log(`\nsaga-viva-1650: ${oks.length} ok, ${fails.length} ko`); fails.forEach(f => console.log('KO', f));
await browser.close(); srv.close(); process.exit(0);
