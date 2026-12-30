/* [giro 3816 · PO-4043, Antonio 30/12 «Copri tutti gli scenari possibili» · «Immedesimato nella vita e nelle dinamiche di un calciatore»]
   Ogni cambio al passaggio di stagione ha la sua spiegazione. Fine stagione vera (startNewSeason) in quattro casi:
   1 rientro dal prestito da capitano · 2 riscatto (opzione esercitata) · 3 mister nuovo da capitano (cambio forzato __CPM_MISTER3816=1) ·
   4 resti, niente cambia (__CPM_MISTER3816=0) · 5 retrocessione (la lega cambia: la spiegazione e' la riga della retrocessione). Per ognuno: club, mister, fascia e lega di prima e dopo; ogni cambio deve avere una riga
   (registro o diario) o un racconto in arrivo (mister3816, rientro3814, riscatto3816) che lo spieghi; nessun racconto dove non cambia niente.
   Poi la riga del mister in settimana 2 (percorso «Avanza») e la prima domanda del presidente (riscatto).
   Verde + rosso (CPM_NO_G3816=1 con __CPM_NO_G3814/3815: il gioco di prima, deve cadere). */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G3816, v = 74;
const atm = { id: 'atm', n: 'AT Manzanares', a: 'ATM', p: 92, c: '#dc2626', c2: '#f5f5f5', nat: '🇪🇸', lg: 'Liga Ibérica' };
const sev = { id: 'sev', n: 'FC Hispalense', a: 'HIS', p: 84, c: '#f5f5f5', c2: '#dc2626', nat: '🇪🇸', lg: 'Liga Ibérica' };
const stats = { 'velocità': v, tecnica: v, fisico: v, 'mentalità': v, tiro: v, passaggio: v, dribbling: v, posizionamento: v };
const IDS = [['juve','Torino Athletic'],['inter','FC Nerazzurri'],['milan','AC Rossoneri'],['napoli','FC Partenope'],['roma','FC Capitale'],['lazio','FC Biancoceleste'],['ata','FC Bergamo'],['fio','FC Viola'],['tor','FC Granata'],['bol','FC Felsineo'],['udi','FC Friulano'],['sas','FC Neroverde'],['cag','FC Sardo'],['sam','FC Blucerchiati'],['gen','FC Genova'],['ver','FC Scaligero'],['mon2','FC Brianzolo'],['lec','FC Salento']];/* come classifica-94: il club dell'eroe ultimo in Lega A */
const lec = { id: 'lec', n: 'FC Salento', a: 'SAL', p: 66, c: '#facc15', c2: '#dc2626', nat: '🇮🇹', lg: 'Lega A' };
const S = 3, prest = type => ({ type, parentClubId: 'atm', parentClub: atm, untilSeason: S + 1, matches1963: 0, parentContract: { duration: 2, wage: 20000, expiresAtSeason: S + 3 } });
const base = (x = {}) => ({ name: 'Marco Ferri', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: S, week: 38, weekLived: false, age: 24, ovr: v, tutorialDone: true, position: 'ATT', jerseyNum: 9, hasAgent: true, bankBalance: 50000,
  club: sev, stats, form: 60, morale: 60, fatigue: 20, coachTrust: 70, teamChemistry: 50, popularity: 30, matches: 30, goals: 10, matchHistory: [], log: [], diary: [], calendar: [], standings: [], worldMemory: [],
  coach: { name: 'Mister Sivigliano', style: 'Bilanciato', trustMod: 0 }, contract: { duration: 3, wage: 20000, expiresAtSeason: S + 3 }, ...x });
const CASI = [
  { n: '1 rientro da capitano', p: base({ isCaptain: true, loan: prest('prestito') }), m: null, atteso: { club: 'atm', cap: false, rac: ['mister3816', 'rientro3814'], fascia: 'club' } },
  { n: '2 riscatto', p: base({ loan: prest('prestito con opzione') }), m: 0, atteso: { club: 'sev', rac: ['riscatto3816'], q: /Abbiamo deciso di riscattarti: 30 presenze/ } },
  { n: '3 mister nuovo da capitano', p: base({ isCaptain: true }), m: 1, atteso: { club: 'sev', cap: false, rac: ['mister3816'], fascia: 'mister' } },
  { n: '4 resti, niente cambia', p: base({}), m: 0, atteso: { club: 'sev', rac: [] } },
  { n: '5 retrocessione', p: base({ club: lec, coach: { name: 'Mister Salentino', style: 'Bilanciato', trustMod: 0 }, standings: IDS.map(([id, n], i) => ({ id, n, p: 38, w: 20 - i, d: 6, l: 12 + i - 6, gf: 60 - i * 2, ga: 30 + i * 2, gd: 30 - i * 4, pts: 80 - i * 3 })) }), m: 0, atteso: { club: 'lec', lg: 'Lega B', rac: [] } }];
const srv = await startServer(), b = await launchBrowser(), guasti = [], esito = {};
const apri = async (nome, save, m) => {
  const page = await b.newPage({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true }); await installCdnRoutes(page);
  page.on('pageerror', e => guasti.push(`${nome}: errore di pagina ${e.message.slice(0, 120)}`));
  await page.addInitScript(([s, r, m]) => { window.__CPM_G2794 = 1; window.__CPM_V425 = 1; window.__CPM_GLB = false; if (m != null) window.__CPM_MISTER3816 = m; if (r) { window.__CPM_NO_G3816 = 1; window.__CPM_NO_G3815 = 1; window.__CPM_NO_G3814 = 1; window.__CPM_NO_G3817 = 1; window.__CPM_NO_G3818 = 1; window.__CPM_NO_G3870 = 1; } if (!sessionStorage.getItem('s3816')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('s3816', '1'); } }, [{ phase: 'career', player: save }, ROSSO, m]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load' });
  await page.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x) x.click(); return !!window.__CPM_CAREER; }, null, { timeout: 60000, polling: 300 }); await sleep(1200);
  return page; };
/* fine stagione vera: un tocco solo (un secondo tocco a rollover lento la faceva cambiare due volte), attesa fino a 120 s */
const fineStagione = page => page.evaluate(async () => { const C = window.__CPM_CAREER, a = () => new Promise(r => setTimeout(r, 250));
  const t0 = Date.now(); C.startNewSeason(); const sea = () => { try { return JSON.parse(localStorage.getItem("cpm-v3")).player.season; } catch (_e) { return 3; } };
  for (let i = 0; i < 480 && sea() === 3; i++) await a();
  await new Promise(r => setTimeout(r, 800)); return Date.now() - t0; }).then(ms => { if (process.env.CPM_DBG) console.log('fine stagione in', ms, 'ms'); });
const salvato = page => page.evaluate(() => JSON.parse(localStorage.getItem('cpm-v3')).player);
const PARTE = process.env.CPM_PARTE || '';/* A = fine stagione (casi 1-5), B = a stagione in corso e ripresa (6-11): ognuna sta sotto i dieci minuti */
for (const c of CASI.filter(c => PARTE !== 'B' && (!process.env.CPM_SOLO || c.n.startsWith(process.env.CPM_SOLO)))) {
  const no = m => guasti.push(`${c.n}: ${m}`), page = await apri(c.n, c.p, c.m);
  await fineStagione(page);
  const p = await salvato(page), testo = [...(p.log || []), ...(p.diary || []).map(d => (d.headline || '') + ' ' + (d.body || ''))].join(' | ');
  const prima = { club: c.p.club.id, mister: c.p.coach.name, cap: !!c.p.isCaptain, lg: c.p.club.lg }, dopo = { club: p.club && p.club.id, mister: p.coach && p.coach.name, cap: !!p.isCaptain, lg: p.club && p.club.lg };
  const rac = ['mister3816', 'rientro3814', 'riscatto3816'].filter(k => p[k] && p[k].s === S + 1);
  esito[c.n] = { prima, dopo, rac, fascia: p.mister3816 && p.mister3816.fascia };
  if (p.season !== S + 1) { no('stagione non cambiata'); await page.close(); continue; }
  if (dopo.club !== c.atteso.club) no(`club ${dopo.club}`); if (c.atteso.lg && dopo.lg !== c.atteso.lg) no(`lega ${dopo.lg}, attesa ${c.atteso.lg}`);
  if (c.atteso.cap === false && dopo.cap) no('resti capitano senza che nessuno ti abbia dato la fascia');
  /* ogni cambio ha la sua spiegazione */
  if (prima.club !== dopo.club && !(testo.includes(p.club.n) && rac.includes('rientro3814'))) no('cambio di club senza spiegazione');
  if (prima.mister !== dopo.mister && !(testo.includes(dopo.mister) || rac.includes('mister3816'))) no(`mister cambiato (${prima.mister} → ${dopo.mister}) senza spiegazione`);
  if (prima.cap && !dopo.cap && !(p.mister3816 && p.mister3816.fascia)) no('fascia persa senza spiegazione');
  if (prima.lg !== dopo.lg && !/RETROCESS|PROMOSS|Lega|categoria/i.test(testo)) no('categoria cambiata senza spiegazione');
  if (c.atteso.fascia && (!p.mister3816 || p.mister3816.fascia !== c.atteso.fascia)) no(`fascia ${p.mister3816 && p.mister3816.fascia}, attesa ${c.atteso.fascia}`);
  if (JSON.stringify(rac) !== JSON.stringify(c.atteso.rac)) no(`racconti ${JSON.stringify(rac)}, attesi ${JSON.stringify(c.atteso.rac)}`);
  if (c.atteso.q) { const q = await page.evaluate(q => colloquio3087(q).scambi[0].q, p); esito[c.n].q = q; if (!c.atteso.q.test(q)) no('il presidente non nomina il riscatto: ' + q); }
  await page.close();
  /* la settimana 2 (all'arrivo, poi un «Avanza» per vedere che non si ripete): la riga del mister, una volta sola */
  if (rac.includes('mister3816')) {
    const pg = await apri(c.n + ' W2', { ...p, week: 2, presentSeason: p.season, mercatoSeen: p.season, campDone: true, jerseyNumSeason: p.season, presidentModalSeason: p.season, estateSeason955: p.season, seasonPledge: { season: p.season, tone: 'equilibrato' } }, c.m);
    await pg.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(400);
    for (let i = 0; i < 1; i++) { await pg.evaluate(() => window.__CPM_CAREER.avanza912()); await sleep(2500); await pg.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(500); }
    const q = await salvato(pg), righe = (q.diary || []).filter(d => /^(La fascia|Il mister)$/.test(d.headline || '') && d.season === p.season);
    esito[c.n].w = { sett: q.week, righe: righe.length, testo: righe[0] && righe[0].body };
    if (righe.length !== 1) no(`righe del mister ${righe.length}`); else if (c.atteso.fascia === 'club' && !/eri il capitano/.test(righe[0].body)) no('la riga non dice della fascia: ' + righe[0].body);
    else if (c.atteso.fascia === 'mister' && !/La fascia la riassegno io/.test(righe[0].body)) no('la riga non dice della fascia: ' + righe[0].body);
    await pg.close(); } }
/* [giro 3817 · PO-4044] trasferimento a stagione in corsa (gennaio, settimana 20) da capitano: offerta vera (generateTransferOffer) e firma vera
   (acceptOffer). La fascia resta al club lasciato e il mister nuovo lo dice nelle due settimane dopo l'arrivo, una volta sola. */
if (PARTE !== 'A' && (!process.env.CPM_SOLO || process.env.CPM_SOLO === '6')) { const n = '6 gennaio da capitano', no = m => guasti.push(`${n}: ${m}`), W0 = 20;
  const pg = await apri(n, base({ isCaptain: true, week: W0, presentSeason: S, mercatoSeen: S, campDone: true, jerseyNumSeason: S, presidentModalSeason: S, estateSeason955: S, seasonPledge: { season: S, tone: 'equilibrato' } }), null);
  await pg.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(400); for (let k = 0; k < 6; k++) { await pg.evaluate(() => { window.__CPM_CAREER.dismiss(); const x = [...document.querySelectorAll('button')].find(q => /^\s*(Continua|OK|Ok|Ho capito|Chiudi|Avanti)\b/.test(q.innerText || '')); if (x) x.click(); }); await sleep(350); }
  await pg.evaluate(() => window.__CPM_CAREER.goTab('dashboard')); await sleep(300);
  for (let t = 0; t < 4 && await pg.evaluate(() => (window.__CPM_CAREER.snapshot().club || {}).id === 'sev'); t++) {/* come cammini-950: offerta vera, firma col tasto ACCETTA */
    await pg.evaluate(() => { const C = window.__CPM_CAREER; const o = generateTransferOffer(C.snapshot()) || {}; const k = CLUBS.find(x => x.id === 'atm');
      o.club = { id: k.id, n: k.n, a: k.a, p: k.p, c: k.c, c2: k.c2, nat: k.nat, lg: k.lg, isU18: false }; o.type = 'trasferimento'; o.isRenewal = false; C.setOffer(o); }); await sleep(600);
    await pg.waitForFunction(() => { const az = document.querySelector('[data-cpm="offerta1247-azioni"]'); return !!(az && [...az.querySelectorAll('button')].some(x => /^\s*accetta/i.test(x.innerText))); }, null, { timeout: 4000 }).catch(() => {});
    await pg.evaluate(() => { const az = document.querySelector('[data-cpm="offerta1247-azioni"]'); const x = az && [...az.querySelectorAll('button')].find(q => /^\s*accetta/i.test(q.innerText)); if (x) x.click(); else return window.__CPM_CAREER.acceptOffer(); }).then(r => process.env.CPM_DBG && console.log('accetta', r));
    for (let i = 0; i < 40 && await pg.evaluate(() => (window.__CPM_CAREER.snapshot().club || {}).id === 'sev'); i++) await sleep(500); }
  await sleep(1500); await pg.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(400);
  if (process.env.CPM_DBG) console.log(await pg.evaluate(() => ({ offer: !!document.querySelector('[data-cpm="offerta1247-azioni"]'), txt: document.body.innerText.slice(0, 200), club: (window.__CPM_CAREER.snapshot().club||{}).id, to: typeof window.__CPM_CAREER.setOffer, d: [...document.querySelectorAll('[data-cpm]')].map(e=>e.dataset.cpm).filter(x=>/off/i.test(x)), log: (window.__CPM_CAREER.get().log || []).slice(0, 3) })));
  const p = await salvato(pg), M = p.mister3816 || null;
  esito[n] = { club: p.club && p.club.id, cap: !!p.isCaptain, mister: p.coach && p.coach.name, M };
  if ((p.club || {}).id !== 'atm') no('trasferimento non avvenuto: ' + (p.club || {}).id);
  else {
    if (p.isCaptain) no('la fascia del club lasciato ti segue nel club nuovo');
    if (!M || M.s !== S || M.w0 !== W0 || M.fascia !== 'club' || M.nome !== p.coach.name) no('nessun racconto del mister nuovo con la settimana d\'arrivo');
    await pg.evaluate(async () => { for (let k = 0; k < 2; k++) { window.__CPM_CAREER.avanza912(); await new Promise(r => setTimeout(r, 2500)); window.__CPM_CAREER.dismiss(); await new Promise(r => setTimeout(r, 500)); } });
    const q = await salvato(pg), righe = (q.diary || []).filter(d => /^(La fascia|Il mister)$/.test(d.headline || '') && d.season === S);
    esito[n].w = { sett: q.week, righe: righe.length, testo: righe[0] && righe[0].body };
    if (q.week <= W0) no('la settimana non avanza dopo la firma');
    else if (righe.length !== 1) no(`righe del mister ${righe.length}`); else if (!/eri il capitano/.test(righe[0].body)) no('la riga non dice della fascia: ' + righe[0].body); }
  await pg.close(); }
/* [giro 3818 · PO-4045] il torneo d'estate con la Nazionale: alla ripresa (settimana 2) qualcuno lo nomina, una volta sola, coi fatti veri
   (fase raggiunta, gol, titolo); niente riga se non l'hai giocato (assente) */
const nh = (comp, x = {}) => ({ season: S, week: 39, comp, opp: 'Francia', hs: 1, as: 1, goals: 0, ...x });
const TORNEI = [
  { n: '7 Mondiale, fuori ai quarti con 2 gol', x: { natHistory: [nh('Mondiale · Girone', { goals: 1 }), nh('Mondiale · Girone'), nh('Mondiale · Ottavi', { goals: 1 }), nh('Mondiale · Quarti')] }, re: /Ti ho visto al Mondiale, fuori ai quarti. E quei 2 gol li abbiamo visti tutti/ },
  { n: '8 Europeo vinto', x: { natHistory: [nh('Europeo · Girone'), nh('Europeo · Finale', { goals: 1 })], trophies: [{ season: S, club: 'Italia', league: 'Europeo', isNational: true, type: 'int' }] }, re: /Campione d'Europa! E quel gol l'abbiamo visto tutti/ },
  { n: '9 Mondiale da assente', x: { natHistory: [nh('Mondiale · Girone', { assente: 'infortunio' })] }, re: null }];
if (PARTE !== 'A' && (!process.env.CPM_SOLO || process.env.CPM_SOLO === '7')) for (const t of TORNEI) {
  const no = m => guasti.push(`${t.n}: ${m}`);
  const pg = await apri(t.n, base({ season: S + 1, week: 2, presentSeason: S + 1, mercatoSeen: S + 1, campDone: true, jerseyNumSeason: S + 1, presidentModalSeason: S + 1, estateSeason955: S + 1, seasonPledge: { season: S + 1, tone: 'equilibrato' }, ...t.x }), 0);
  await pg.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(400);
  await pg.evaluate(async () => { for (let k = 0; k < 3; k++) { window.__CPM_CAREER.avanza912(); await new Promise(r => setTimeout(r, 2500)); window.__CPM_CAREER.dismiss(); await new Promise(r => setTimeout(r, 500)); } });
  const q = await salvato(pg), righe = (q.diary || []).filter(d => /^Di ritorno/.test(d.headline || '') && d.season === S + 1);
  esito[t.n] = { sett: q.week, righe: righe.length, testo: righe[0] && righe[0].body };
  if (q.week <= 2) no('la settimana non avanza');
  else if (!t.re) { if (righe.length) no('riga del torneo senza averlo giocato: ' + righe[0].body); }
  else if (righe.length !== 1) no(`righe del torneo ${righe.length}`); else if (!t.re.test(righe[0].body)) no('la riga non racconta il torneo: ' + righe[0].body);
  await pg.close(); }
/* [giro 3870 · PO-4097] l'estate da infortunato: fine stagione vera, poi alla ripresa il medico dice com'e' andata (una volta sola) */
const INF = [{ n: '10 estate da infortunato, guarito', w: 5, re: /L'infortunio è alle spalle/ }, { n: '11 estate da infortunato, ancora fermo', w: 14, re: /L'estate non è bastata\. Ancora \d+ settiman/ }];
if (PARTE !== 'A' && (!process.env.CPM_SOLO || process.env.CPM_SOLO === '10')) for (const t of INF) {
  const no = m => guasti.push(`${t.n}: ${m}`), page = await apri(t.n, base({ injured: true, injuryWeeks: t.w, injuryType: 'stiramento' }), 0);
  await fineStagione(page);
  const p = await salvato(page); await page.close();
  esito[t.n] = { s: p.season, inf: p.injured, sett: p.injuryWeeks, I: p.estateInf3870 || null };
  if (p.season !== S + 1) { no('stagione non cambiata (settimana ' + p.week + ', stagione ' + p.season + ')'); continue; }
  if (!p.estateInf3870 || p.estateInf3870.s !== S + 1) { no('l\'estate da infortunato non lascia traccia'); continue; }
  const pg = await apri(t.n + ' W2', { ...p, week: 2, presentSeason: p.season, mercatoSeen: p.season, campDone: true, jerseyNumSeason: p.season, presidentModalSeason: p.season, estateSeason955: p.season, seasonPledge: { season: p.season, tone: 'equilibrato' } }, 0);
  await pg.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(400);
  await pg.evaluate(async () => { for (let k = 0; k < 2; k++) { window.__CPM_CAREER.avanza912(); await new Promise(r => setTimeout(r, 2500)); window.__CPM_CAREER.dismiss(); await new Promise(r => setTimeout(r, 500)); } });
  const q = await salvato(pg), righe = (q.diary || []).filter(d => /^(Ancora fermo|Di nuovo in gruppo)$/.test(d.headline || '') && d.season === S + 1);
  esito[t.n].w = { sett: q.week, righe: righe.length, testo: righe[0] && righe[0].body };
  if (righe.length !== 1) no(`righe del medico ${righe.length}`); else if (!t.re.test(righe[0].body)) no('la riga non dice com\'e\' andata: ' + righe[0].body);
  await pg.close(); }
await b.close(); srv.close();
console.log(JSON.stringify(esito, null, 1)); guasti.forEach(g => console.log('  ✗ ' + g));
if (ROSSO) { const ok = guasti.length >= (PARTE === 'B' ? 3 : 4); console.log(`[rosso] passaggi-3816: ${ok ? 'il difetto si vede (' + guasti.length + ' guasti)' : 'ROSSO KO'}`); process.exit(ok ? 0 : 1); }
console.log(`[verde] passaggi-3816: ${guasti.length ? 'ROSSO' : 'VERDE'}`); process.exit(guasti.length ? 1 : 0);
