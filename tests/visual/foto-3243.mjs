#!/usr/bin/env node
/* [giro 3243 grafica] SONDA FOTOGRAFICA (non guardiano): le tre misure del racconto dei compagni convocati con l'interfaccia nuova
   (window.__CPM_G2794=1): A) Ritrovo3243 (prima volta che ritrovi qualcuno in Nazionale), B) il quadro «Facce conosciute» nella
   scena della prima convocazione, C) Arrivo3244 (il club compra un ex compagno), D) la card del diario.
   Uso: node foto-3243.mjs [larghezza] [grande]   →   out/foto-3243/<lettera>-<larghezza>[-grande].png */
import fs from 'fs';
import { apriCarriera166, sleep } from './lib/partita-166.mjs';
import { percorri707 } from './misura-707.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const W = +(process.argv[2] || 412), H = W <= 360 ? 640 : 915, GR = process.argv[3] === 'grande';
const CHE = (process.env.CPM_CHE || 'ABCD').split('');
const OUT = new URL('./out/foto-3243/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const suf = W + (GR ? '-grande' : '');
async function apri(reseed) {
  const A = await apriCarriera166({ init: { __CPM_G2794: 1 }, nome: 'Marco Collaudini', reseed, vp: { width: W, height: H }, mobile: true, dsf: 2 });
  if (GR) { await A.page.evaluate(() => localStorage.setItem('cpm-testo-grande', '30')); await A.page.reload({ waitUntil: 'load' });
    await A.page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1200);
    try { await A.page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
    await A.page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(600); }
  A.page.on('console', m => { if (m.type() === 'error') console.log('console:', m.text().slice(0, 300)); });
  return A;
}
/* carriera con compagni di club ed ex nella Nazionale vera */
const prepara = (A, prima) => A.page.evaluate(({ w, prima }) => {
  const C = window.__CPM_CAREER, p = C.snapshot();
  const it = CLUBS.filter(c => !c.isU18 && !/-nt$/.test(c.id));
  const naz = generateTeamRoster(NAT_CLUB_DATA.Italia, 3, true);
  const conta = {}; naz.forEach(q => { if (q.clubId) conta[q.clubId] = (conta[q.clubId] || 0) + 1; });
  const da = Object.keys(conta).sort((a, b) => conta[b] - conta[a]).map(id => it.find(c => c.id === id)).filter(Boolean);
  const mio = da[0], vecchio = da[1];
  const o = (p.calendar || []).find(m => m.week === w && !m.type) || (p.calendar || [])[0];
  C.patch({ week: w, weekLived: false, nation: 'Italia', proStatus: 'pro', season: 3, club: mio, nationalCaps: prima ? 0 : 4, ritrovi3243: [],
    history: [{ season: 1, club: vecchio.n, clubId: vecchio.id }, { season: 2, club: vecchio.n, clubId: vecchio.id }],
    convocazioni848: { prima: !prima, tornei: [] }, nationsCupQueue: null, euroMondiale: null,
    calendar: [...(p.calendar || []).filter(m => m.week !== w), { ...o, week: w, matchday: 996, played: false, result: null, type: 'national', opponentName: 'Francia', opponentId: 'nat_francia' }] });
  const base = { ...p, nation: 'Italia', proStatus: 'pro', season: 3, club: mio, history: [{ season: 1, club: vecchio.n, clubId: vecchio.id }, { season: 2, club: vecchio.n, clubId: vecchio.id }] };
  return { mio: mio.n, vecchio: vecchio.n, L: window.__CPM_RITROVO3243F.ritrovo(base).persone.map(x => x.n + ' (' + x.tipo + ')'), C: window.__CPM_AZZ3243.convocati(base) };
}, { w: A.W, prima });
const scatta = async (A, nome) => { await A.page.screenshot({ path: OUT + nome + '-' + suf + '.png' }); console.log('foto', nome + '-' + suf); };
const aspettaVolti = async (A) => { await A.page.waitForFunction(() => { const v = [...document.querySelectorAll('[data-cpm=volto2797]')]; return v.length && v.every(i => i.dataset.ok === '1'); }, null, { timeout: 15000 }).catch(() => console.log('  volti non tutti pronti')); await sleep(500); };

if (CHE.includes('A') || CHE.includes('D')) {
  const A = await apri(3243);
  try {
    console.log('A dati', JSON.stringify(await prepara(A, false))); await sleep(1200);
    await A.page.evaluate(() => { window.__blk3243 = 1; document.addEventListener('click', e => { if (window.__blk3243 && e.target.closest && e.target.closest('[data-cpm=ritrovo3243-avanti]')) { e.stopPropagation(); e.preventDefault(); } }, true); });
    await A.page.evaluate(() => window.__CPM_CAREER.apriPartita('starter', 'national'));
    percorri707(A.page, 'g3243', null).catch(() => null);
    await A.page.waitForSelector('[data-cpm=ritrovo3243]', { timeout: 40000 }); await aspettaVolti(A);
    if (CHE.includes('A')) await scatta(A, 'A-ritrovo');
    if (CHE.includes('D')) {
      await A.page.evaluate(() => { window.__blk3243 = 0; }); await A.page.click('[data-cpm=ritrovo3243-avanti]').catch(() => {}); await sleep(2500);
      /* la card del diario disegnata da sola, sul fondo del gioco */
      await A.page.evaluate(() => { const C = window.__CPM_CAREER; C.patch({ diary: C.snapshot().diary }); });
      const ok = await A.page.evaluate(() => (window.__CPM_CAREER.snapshot().diary || []).some(d => d.r3243));
      console.log('D diario con volti', ok);
    }
  } catch (e) { console.log('A errore', String(e.message).slice(0, 120)); await A.page.screenshot({ path: OUT + 'dbgA.png' }); console.log(JSON.stringify(await A.page.evaluate(() => ({ u: window.__CPM_ULT848, w: window.__CPM_CAREER.snapshot().week, md: window.__CPM_CAREER.thisWeekMd() })))); }
  console.log('errori', JSON.stringify(A.errs.slice(0, 3)));
  await A.b.close().catch(() => {}); A.srv.close();
}
if (CHE.includes('E')) {/* la card del diario nella pagina vera: Carriera > Storia > Diario */
  const A = await apri(3246);
  try {
    await A.page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot();
      C.patch({ season: 3, diary: [...(p.diary || []), { season: 3, week: 6, type: 'story', e: '🤝', k3243: '3|6', headline: 'In Nazionale con te', body: "Un pezzo del FC Zebre si sposta in Nazionale: ci sono anche Christian Silvestri e Simone Rossi. In raduno ritrovi Enrico De Luca: 2 stagioni insieme al FC Nerazzurri.",
        color: '#2563eb', r3243: [{ n: 'Christian Silvestri', t: 'compagno', club: 'FC Zebre', c: 'juve', anni: 1 }, { n: 'Simone Rossi', t: 'compagno', club: 'FC Zebre', c: 'juve', anni: 1 }, { n: 'Enrico De Luca', t: 'ex', club: 'FC Nerazzurri', c: 'inter', anni: 2 }] }] }); });
    await sleep(800);
    for (const t of ['TU', 'Storia', 'Diario']) { const ok = await A.page.evaluate(t => { const L = [...document.querySelectorAll('button,[role=button],a,[data-porta],summary')].filter(e => { const x = (e.innerText || '').trim().toUpperCase(); return x === t.toUpperCase() || x.startsWith(t.toUpperCase()); });
        L.sort((a, b) => a.innerText.length - b.innerText.length); if (!L[0]) return [...document.querySelectorAll('button')].slice(-12).map(b => b.innerText.slice(0, 25)); L[0].click(); return 'ok'; }, t); console.log('  clic', t, JSON.stringify(ok)); await sleep(1300); }
    const el = await A.page.$('[data-cpm=card3243]'); if (el) { await el.scrollIntoViewIfNeeded(); await A.page.evaluate(() => window.scrollBy(0, 120)); }
    await aspettaVolti(A); await scatta(A, 'E-diario');
  } catch (e) { console.log('E errore', String(e.message).slice(0, 200)); }
  await A.b.close().catch(() => {}); A.srv.close();
}
if (CHE.includes('B')) {
  const A = await apri(3245);
  try {
    console.log('B dati', JSON.stringify(await prepara(A, true))); await sleep(1200);
    await A.page.evaluate(() => window.__CPM_CAREER.apriPartita('starter', 'national'));
    percorri707(A.page, 'g3245', null).catch(() => null);
    await A.page.waitForFunction(() => window.__CPM_SCENA2461 && window.__CPM_SCENA2461.beat === 'ritrovo', null, { timeout: 60000 });
    await aspettaVolti(A); await sleep(600); await scatta(A, 'B-scena');
  } catch (e) { console.log('B errore', String(e.message).slice(0, 200)); }
  console.log('errori', JSON.stringify(A.errs.slice(0, 3)));
  await A.b.close().catch(() => {}); A.srv.close();
}
if (CHE.includes('C')) {
  const A = await apri(3244);
  try {
    const sc = await A.page.evaluate(() => {
      const C = window.__CPM_CAREER, p = C.snapshot(), X = window.__CPM_AZZ3243;
      const it = CLUBS.filter(c => !c.isU18 && !/-nt$/.test(c.id));
      for (const mio of it) for (const vec of it) { if (mio.id === vec.id || (vec.p || 60) > (mio.p || 60)) continue;
        const R = generateTeamRoster(vec, 2, true); const t = R[9]; if (!t) continue;
        const patch = { week: 1, season: 3, proStatus: 'pro', club: mio, loan: null, exArrivi: [], exArriviS: null, teammates: [], history: [{ season: 1, club: vec.n, clubId: vec.id, mates: [t.name] }, { season: 2, club: vec.n, clubId: vec.id, mates: [t.name] }], exCompagni437: [] };
        const q = X.acquisto({ ...p, ...patch }); if (q && q.rec && q.rec.nome === t.name) return patch; }
      return null; });
    await A.page.evaluate(x => window.__CPM_CAREER.patch(x), sc);
    await A.page.waitForSelector('[data-cpm=arrivo3244]', { timeout: 20000 }); await aspettaVolti(A); await scatta(A, 'C-arrivo');
  } catch (e) { console.log('C errore', String(e.message).slice(0, 200)); }
  console.log('errori', JSON.stringify(A.errs.slice(0, 3)));
  await A.b.close().catch(() => {}); A.srv.close();
}
