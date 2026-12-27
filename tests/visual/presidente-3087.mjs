/* [giro 3087 · PO-3314, Antonio 27/12 «Con il presidente all'inizio ci devo parlare davvero»] Il colloquio d'inizio stagione, giocato nella finestra vera.
   A dialogo: tre domande, tre risposte ognuna, reazione dopo ogni scelta, ufficio col viso del presidente, nessuna riga fuori dallo schermo;
     gli effetti scritti a schermo sono quelli che arrivano nel salvataggio (rapporto, morale, fiducia, intesa).
   B memoria: l'anno dopo si ricorda la risposta e com'e' finita (centrata e mancata); C altro club: nessun ricordo; D Primavera: nessun «rapporto».
   Verde + rosso (CPM_NO_G3087=1: il foglio di prima, deve cadere). CPM_FOTO=<prefisso> salva le foto. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { attendiSalvataggio543 } from './lib/attese-543.mjs';
const ROSSO = !!process.env.CPM_NO_G3087, FOTO = process.env.CPM_FOTO, v = 70, S = 3;
const base = (x = {}) => ({ name: 'Marco Ferri', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: S, week: 1, weekLived: false, age: 24, ovr: v, tutorialDone: true, position: 'ATT', jerseyNum: 9, jerseyNumSeason: S, presentSeason: S, mercatoSeen: S, campDone: true, seasonPledge: { season: S, tone: 'equilibrato' },
  club: { id: 'sal', n: 'FC Salernum', a: 'SAL', p: 45, c: '#7f1d1d', c2: '#ffffff', nat: '🇮🇹', lg: 'Lega B' }, stats: { 'velocità': v, tecnica: v, fisico: v, 'mentalità': v, tiro: v, passaggio: v, dribbling: v, posizionamento: v },
  form: 60, morale: 50, fatigue: 30, coachTrust: 55, teamChemistry: 50, popularity: 20, matchHistory: [], log: [], diary: [], contract: { duration: 3, wage: 2000, expiresAtSeason: S + 3 },
  fanLegend: [{ clubId: 'sal', club: 'FC Salernum', seasons: 2 }], ...x });
const ricordo = (imp, pos, cid = 'sal') => ({ pres3087: { s: S - 1, cid, imp, t: 9 }, pres870: { cid: 'sal', v: 10, s: S - 1, w: 1 }, leagueArchive: [{ season: S - 1, league: 'Lega B', champion: 'x', playerClubId: 'sal', playerPos: pos }] });
const CASI = [
  { n: 'A 384x758', vp: [384, 758], p: base(), sc: [0, 1, 2] }, { n: 'A 360x640 testo grande', vp: [360, 640], testo: '30', p: base(), sc: [1, 2, 0] }, { n: 'A PC', vp: [1280, 800], p: base(), sc: [2, 0, 1] },
  { n: 'B centrata', vp: [384, 758], p: base(ricordo('piu', 4)), sc: [0, 0, 0], mem: /Un anno fa.*quarti/, d: 5 }, { n: 'B mancata', vp: [360, 640], testo: '30', p: base(ricordo('parola', 14)), sc: [0, 0, 0], mem: /Un anno fa.*al 14° posto/, d: -3 },
  { n: 'C altro club', vp: [384, 758], p: base(ricordo('parola', 4, 'altro')), sc: [0, 0, 0] },
  { n: 'D Primavera', vp: [384, 758], u18: true, p: base({ proStatus: 'u18', season: 2, age: 17, fanLegend: [], jerseyNumSeason: 2, presentSeason: 2, seasonPledge: null }), sc: [0, 0, 1] }];
const NOMI = { 'Rapporto col presidente': 'rap', Morale: 'morale', 'Fiducia del mister': 'fid', 'Intesa con la squadra': 'intesa' };
const srv = await startServer(), b = await launchBrowser(), guasti = [];
for (const c of CASI.filter(c => !process.env.CPM_CASO || c.n.startsWith(process.env.CPM_CASO))) {
  const pc = c.vp[0] >= 900, page = await b.newPage({ viewport: { width: c.vp[0], height: c.vp[1] }, isMobile: !pc, hasTouch: !pc }), no = m => guasti.push(`${c.n}: ${m}`); await installCdnRoutes(page); page.on('pageerror', e => no('errore di pagina ' + e.message.slice(0, 120)));
  await page.addInitScript(([s, t, r]) => { window.__CPM_G2794 = 1; window.__CPM_V425 = 1; window.__CPM_GLB = false; if (r) window.__CPM_NO_G3087 = 1; if (t) localStorage.setItem('cpm-testo-grande', t); if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [{ phase: 'career', player: c.p }, c.testo || '', ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load' });
  await page.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x) x.click(); return !!window.__CPM_CAREER; }, null, { timeout: 60000, polling: 300 }); await sleep(1200);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await attendiSalvataggio543(page, { motivo: 'carriera pronta' });/* [giro 1325] */
  const leggi = () => page.evaluate(() => { const p = JSON.parse(localStorage.getItem('cpm-v3')).player; return { rap: p.pres870 && p.pres870.cid === p.club.id ? p.pres870.v : 0, morale: p.morale, fid: p.coachTrust, intesa: p.teamChemistry, s: p.presidentModalSeason, m: p.pres3087, d: (p.diary || []).filter(x => /colloquio col presidente/.test(x.headline || '')).length }; });
  const prima = await leggi();
  await page.locator('button:visible').filter({ hasText: /avvia\s*(la\s*)?stagione|inizia la stagione/i }).first().click({ timeout: 8000 }).catch(async e => { if (FOTO) await page.screenshot({ path: FOTO + '-blocco.png' }); throw e; }); await sleep(900);
  const visto = { rap: 0, morale: 0, fid: 0, intesa: 0 }, frasi = new Set(); let righe = 0;
  for (let i = 0; i < 4; i++) {
    const r = await page.evaluate(() => { const e = document.querySelector('[data-cpm=colloquio3087]'); if (!e) return null; const q = document.querySelector('[data-cpm=quadro2797]'), pa = document.querySelector('.cpm-pan150'), k = [...e.querySelectorAll('[data-pres3087]')], f = e.querySelector('[data-cpm=fx3087]');
      const sc = [pa, ...pa.querySelectorAll('*')].reduce((m, x) => Math.max(m, /auto|scroll/.test(getComputedStyle(x).overflowY) ? x.scrollHeight - x.clientHeight : 0), 0);
      return { testo: e.innerText, n: k.length, id: k.map(x => x.dataset.pres3087), fx: f ? f.textContent : '', luogo: q && q.dataset.luogo, viso: [...document.querySelectorAll('[data-cpm=volto2797]')].filter(x => x.offsetParent).length, dentro: k.every(x => { const z = x.getBoundingClientRect(); return z.top >= 0 && z.bottom <= innerHeight + 1 && z.height >= 40; }), sc, vel: [...document.querySelectorAll('[data-cpm=apertura3086-veloce]')].filter(x => x.offsetParent).length }; });
    if (!r) { no('nessun dialogo (un foglio con un tasto)'); break; }
    if (FOTO) { await sleep(500); await page.screenshot({ path: `${FOTO}-${c.n.replace(/\W+/g, '_')}-${i}.png` }); }
    if (r.luogo !== 'ufficio' || !r.viso) no(`scambio ${i}: luogo ${r.luogo}, visi ${r.viso}`); if (!r.dentro) no(`scambio ${i}: risposte fuori dallo schermo`); if (r.sc > (c.testo ? 48 : 2)/* col testo grande a 360x640 puo' restare sotto solo il collegamento «Chiudi»: le risposte devono starci tutte */) no(`scambio ${i}: da scorrere ${r.sc}px`);
    if (r.n !== (i < 3 ? 3 : 1)) no(`scambio ${i}: ${r.n} risposte`); if (frasi.has(r.testo)) no(`scambio ${i}: stesso testo di prima`); frasi.add(r.testo); if (i && r.vel) no('«Veloce» in mezzo al colloquio');
    if (i > 0 && !r.fx) no(`scambio ${i}: nessun effetto dichiarato`); if (i === 0) { if (c.mem ? !c.mem.test(r.testo.replace(/\s+/g, ' ')) : /Un anno fa/.test(r.testo)) no(`ricordo: ${r.testo.slice(0, 120)}`); if (c.d && !r.fx) no('ricordo senza effetto'); }
    if (c.u18 && /Rapporto col presidente/.test(r.testo)) no('in Primavera si parla di rapporto');
    for (const z of r.fx.split(' · ').filter(Boolean)) { const m = z.match(/^(.*) ([+−])(\d+)$/); if (!m || !NOMI[m[1]]) no('effetto illeggibile ' + z); else { visto[NOMI[m[1]]] += (m[2] === '+' ? 1 : -1) * +m[3]; righe++; } }
    await page.locator('[data-pres3087]').nth(i < 3 ? c.sc[i] : 0).click(); await sleep(350); }
  if (await page.locator('[data-cpm=colloquio3087]').count()) no('il colloquio non si chiude');
  await attendiSalvataggio543(page, { motivo: 'dopo il colloquio' }); const dopo = await leggi();/* [giro 1325] evento al posto di sleep(1500) */
  if (dopo.s !== c.p.season && !ROSSO) no('passo non chiuso'); if (!ROSSO) { for (const k of Object.keys(visto)) if ((dopo[k] || 0) - (prima[k] || 0) !== visto[k]) no(`${k}: scritto ${visto[k]}, salvato ${(dopo[k] || 0) - (prima[k] || 0)}`); if (!dopo.m || dopo.m.s !== c.p.season || !dopo.m.imp) no('risposta non ricordata'); if (dopo.d !== 1) no('diario ' + dopo.d); }
  console.log(`${c.n}: ${righe} effetti dichiarati, ${JSON.stringify(visto)}`); await page.close(); }
await b.close(); srv.close(); guasti.forEach(g => console.log('  ✗ ' + g)); const ok = !guasti.length; console.log(`[${ROSSO ? 'rosso' : 'verde'}] presidente-3087: ${ok ? 'VERDE' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
