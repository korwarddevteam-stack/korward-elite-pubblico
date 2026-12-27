/* [giro 3095 · PO-3322, Antonio 27/12 «Spingi»] I difetti trovati giocando due stagioni intere coi tocchi veri.
   A regole: il marcatore dell'assist all'88', il procuratore dopo una partita, il ritiro con un mister freddo, il disegno del rivale.
   B apertura su telefono piccolo: a ogni passo coi disegni sopra la finestra si riconosce un oggetto o un volto, mai solo una striscia di fondo;
     la testa bassa non ripete lo stadio; niente scorre di lato.
   C trasferimento: chi firma con un club non trova piu' in Home la «Saga di mercato» di quel club.
   Verde + rosso (CPM_NO_G3095=1: comportamento di prima, deve cadere in A, B e C). CPM_FOTO=<prefisso> salva le foto. */
import fs from 'fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G3095, FOTO = process.env.CPM_FOTO, guasti = [], cade = { A: 0, B: 0, C: 0 };
const no = (g, m) => { cade[g]++; guasti.push(`${g} ${m}`); };
const grezzo = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1531-inizio-stagione.json', import.meta.url)));
const salvo = grezzo['cpm-v3'] ? JSON.parse(grezzo['cpm-v3']) : grezzo.player ? grezzo : { phase: 'career', player: grezzo };
const srv = await startServer(), b = await launchBrowser();
async function apri(vp, testo) {
  const page = await b.newPage({ viewport: { width: vp[0], height: vp[1] }, isMobile: true, hasTouch: true }); await installCdnRoutes(page);
  page.on('pageerror', e => no('A', 'errore di pagina ' + e.message.slice(0, 140)));
  await page.addInitScript(([s, t, r]) => { window.__CPM_G2794 = 1; window.__CPM_GLB = false; if (r) window.__CPM_NO_G3095 = 1; if (t) localStorage.setItem('cpm-testo-grande', t); if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [salvo, testo, ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load' });
  await page.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x) x.click(); return !!window.__CPM_CAREER; }, null, { timeout: 60000, polling: 300 }); await sleep(1200);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(300); return page;
}
let passi = 0;
{ /* A */
  const page = await apri([384, 758]);
  const r = await page.evaluate(() => {
    const ev = m => [{ type: 'player_assist', min: m, txt: `Assist per Marco Ferrara ${al2797(m)}` }], mk = m => marcatori1986(ev(m), true, 'Ferri', 99).sx[0], ag = m => agentAdvice({ matches: m, goals: 0, assists: m * 2, coachTrust: 40, morale: 60, contract: { wage: 500, duration: 3 } }, null).temi;
    const rit = t => ritiroHierarchyVerdict({ ovr: 85, age: 24, club: { p: 60 }, coachTrust: t, history: [] }, {}).band;
    const SQ = [...Array(12)].map((_, i) => ({ id: 'q' + i, played: 9, wins: 5, pts: 30 - i * 2, gf: 10, ga: 10 })), proc = id => agentCheckinAsk({ matches: 9, goals: 5, assists: 3, coachTrust: 70, morale: 70, popularity: 5, club: { id }, standings: SQ, contract: { wage: 500000, duration: 4 }, agent: { arch: 'familiare', rapport: 60, memory: { amb: ['fedelta'] } } }).lettura;
    const pr = arch => memoria3087({ season: 3, club: { id: 'q1' }, pres3087: { s: 2, cid: 'q1', imp: 'parola', t: 6 }, leagueArchive: [{ season: 2, playerClubId: arch, playerPos: 4 }] }), em = CAREER_MOMENTS.find(x => x.id === 'cm_presidente_notte'), po = { proStatus: 'pro', value: 5, season: 3, club: { id: 'q1' }, fanLegend: [{ clubId: 'q1', seasons: 2 }] };
    return { m8: mk(8), ultima: proc('q11'), prima: proc('q0'), stesso: (pr('q1') || {}).txt, via: (pr('q9') || {}).txt, scese: colloquio3087({ name: 'Marco Ferri', season: 4, proStatus: 'pro', club: { id: 'q1', n: 'FC Prova', p: 60 }, standings: SQ, fanLegend: [{ clubId: 'q1', seasons: 2 }], lastLeagueShift: { season: 3, playerRelegated: true }, leagueArchive: [{ season: 3, playerClubId: 'q1', playerPos: 18 }] }).scambi[0].q, salvi: [bassa3095(SQ, 'q2'), bassa3095(SQ, 'q8')], coppa: colloquio3087({ name: 'Marco Ferri', season: 4, proStatus: 'pro', club: { id: 'q1', n: 'FC Prova', p: 60 }, standings: SQ, fanLegend: [{ clubId: 'q1', seasons: 2 }], trophies: [{ season: 3, club: 'FC Prova', type: 'euro' }] }).scambi[0].q, notte: [em.trigger(po), em.trigger({ ...po, loan: { a: 1 } }), em.trigger({ ...po, fanLegend: [] })], m45: mk(45), m88: mk(88), ag1: ag(1), ag6: ag(6), freddo: rit(42), caldo: rit(75), riv: cosa3093('Il rivale in casa. In spogliatoio Kato si allena un\'ora in più', null).cosa.che, cap: cosa3093('Il capitano parla al gruppo in spogliatoio', null).cosa.che }; });
  console.log(JSON.stringify(r));
  for (const k of ['m8', 'm45', 'm88']) if (!/^Ferrara /.test(r[k])) no('A', `marcatore ${k}: «${r[k]}»`);
  if (r.ag1.includes('spazio')) no('A', 'il procuratore parla di spazio dopo una partita'); if (!r.ag6.includes('spazio')) no('A', 'dopo sei partite il procuratore non parla piu\' di spazio');
  if (r.freddo === 'fermo') no('A', 'ritiro: punto fermo con un mister freddo'); if (r.caldo !== 'fermo') no('A', 'ritiro: con la fiducia alta non e\' piu\' punto fermo');
  if (/squadra gira|alla squadra|gruppo ti segue|per te e/.test(r.ultima)) no('A', `ultima in classifica e il procuratore dice «${r.ultima}»`); if (/fa fatica/.test(r.prima)) no('A', 'la prima in classifica «fa fatica»');
  if (!/mantenuta/.test(r.stesso || '')) no('A', 'il presidente non ricorda la parola data'); if (!/altrove/.test(r.via || '')) no('A', 'dopo un prestito il presidente non ricorda niente');
  if (r.notte.join() !== 'true,false,false') no('A', `offerta della notte: ${r.notte}`);
  if (!/retrocessi/.test(r.scese)) no('A', `il presidente dopo la retrocessione: «${r.scese}»`);
  if (r.salvi.join() !== 'false,true') no('A', `salvezza festeggiata da terzi: ${r.salvi}`);
  if (!/trofeo/.test(r.coppa)) no('A', `il presidente dopo una coppa vinta: «${r.coppa}»`);
  if (r.riv === 'fascia') no('A', 'il rivale ha il disegno della fascia'); if (r.cap !== 'fascia') no('A', 'il capitano ha perso la fascia');
  /* C: si arma la saga col club dell'offerta e si firma */
  const c = await page.evaluate(async () => { const K = () => window.__CPM_CAREER, dorme = m => new Promise(r => setTimeout(r, m)), G = () => JSON.parse(localStorage.getItem('cpm-v3')).player, p = G(), club = CLUBS.find(x => x.lg === p.club.lg && x.id !== p.club.id), of = { club, type: 'definitivo', wage: 3000, duration: 3, fee: 1e6 };
    K().patch({ social: { ...(p.social || {}), pend: { sn: p.season, wk: p.week, opp: 'FC Prova', hs: 2, as: 0 } }, transferSaga: { offer: of, week: p.week, season: p.season, club: club.n, tone: null } }); await dorme(900); const prima = !!G().transferSaga; K().setOffer(of); await dorme(700); const a = K().acceptOffer(); await dorme(1500); const d = G(); return { prima, a, nuovo: d.club.id === club.id, saga: !!d.transferSaga, post: !!(d.social && d.social.pend) }; }).catch(e => ({ err: e.message.slice(0, 200) }));
  console.log(JSON.stringify(c)); if (c.err || !c.prima || !c.nuovo) no('C', 'non giudicato: ' + JSON.stringify(c)); else if (c.saga) no('C', 'la saga resta dopo la firma'); if (c.post) no('C', 'dopo la firma resta il post sulla partita del club lasciato'); await page.close();
}
for (const [w, h, t] of [[360, 640, '30'], [360, 640, '']]) { /* B */
  const page = await apri([w, h], t), nome = `${w}x${h}${t ? ' testo grande' : ''}`;
  await page.locator('button:visible').filter({ hasText: /avvia\s*(la\s*)?stagione|inizia la stagione/i }).first().click({ timeout: 8000 }); await sleep(900); let prec = '';
  for (let i = 0; i < 24; i++) {
    const s = await page.evaluate(() => { const q = [...document.querySelectorAll('[data-cpm="quadro2797"]')].pop(), pa = q && q.parentElement.querySelector('.cpm-pan150'); if (!pa || !/Apertura/.test(pa.innerText)) return null; const o = q.querySelector('svg[data-cosa],[data-cpm="volto2797"]'), r = o && o.getBoundingClientRect(), te = pa.querySelector('[data-cpm="finestra-testa"]');
      const volti = [...pa.querySelectorAll('[data-doppio2797]')].some(x => x.getClientRects().length); return { t: pa.innerText.replace(/\s+/g, ' ').slice(0, 130), alto: +q.dataset.alto, luogo: q.dataset.luogo, ogg: r ? Math.round(r.height) : 0, sopra: r ? Math.round(r.top) : 0, testa: te ? te.offsetHeight : 0, stadio: te ? getComputedStyle(te).backgroundImage !== 'none' : false, largo: document.documentElement.scrollWidth - innerWidth, volti }; });
    if (!s) break;
    if (s.t !== prec) { prec = s.t; passi++; console.log(`${nome} · ${s.t.slice(23, 62)} · scena ${s.alto}, cosa ${s.ogg}, testa ${s.testa}`); if (FOTO) await page.screenshot({ path: `${FOTO}-${w}-${t || 0}-${String(i).padStart(2, '0')}.png` });
      if (s.ogg < 34 && s.luogo !== 'spogliatoio') no('B', `${nome}: solo fondo sopra «${s.t.slice(23, 60)}» (scena ${s.alto})`); if (s.ogg && s.sopra < -2) no('B', `${nome}: disegno tagliato in alto (${s.sopra})`);
      if (s.alto < 130 && s.stadio) no('B', `${nome}: due strisce di fondo una sull'altra`); if (s.largo > 0) no('B', `${nome}: scorre di lato di ${s.largo}`); }
    const L = page.locator('.cpm-pan150 button'), scelta = L.filter({ hasText: /Salta il racconto|^Salta$|Benvenuti|Avanti tutta|Obiettivi chiari|Tieni #|Grazie, Presidente|Si parte|Al lavoro|Estrai/ });
    if (await scelta.count()) await scelta.first().click(); else if (await page.locator('[data-pres3087]').count()) await page.locator('[data-pres3087]').first().click(); else if (await page.locator('[data-estate851]').count()) await page.locator('[data-estate851]').first().click(); else await L.first().click(); await sleep(800); }
  await page.close();
}
await b.close(); srv.close(); if (passi < 14) no('B', `copertura: ${passi} passi`);
for (const g of guasti) console.log(' ✗ ' + g);
if (ROSSO) { const tutti = cade.A && cade.B && cade.C; console.log(`[rosso] carriera-3095: ${tutti ? 'cade in A, B e C' : 'NON cade dove deve ' + JSON.stringify(cade)}`); process.exit(tutti ? 1 : 0); }
console.log(`carriera-3095: ${guasti.length ? 'ROSSO' : 'VERDE'} · ${passi} passi`); process.exit(guasti.length ? 1 : 0);
