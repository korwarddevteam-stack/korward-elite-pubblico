/* [giro 3871, Antonio 1/1 «curare il ponte tra una stagione e un'altra... sempre tramite racconto. Nulla nel gioco deve essere duro, ma raccontato»]
   Guardiano del ponte fra le stagioni. Fine stagione vera (startNewSeason) in tre casi: 1 titolo con record di gol e un obiettivo mancato,
   2 retrocessione, 3 rientro dal prestito. Per ognuno:
   - il passaggio scrive i fatti della stagione chiusa (p.ponte3871) e il passo «La tua estate» li racconta (ponte3871), senza ripetere
     il piazzamento quando lo racconta gia' il rientro;
   - dopo il passaggio non escono gli avvisi secchi «❌ Mancato» e «RECORD PERSONALE» (restano il contratto, la coppa, la retrocessione);
   - a settimana 1 «Non mi era mai successo» aspetta; lo spogliatoio non parla delle gare dell'anno prima («ti deve una cena»,
     «gol importante»), finche' non si gioca la prima partita dell'anno nuovo.
   Verde + rosso (CPM_NO_G3871=1 accende __CPM_NO_G3871: il gioco di prima, deve cadere). */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G3871, v = 74, S = 3;
const atm = { id: 'atm', n: 'AT Manzanares', a: 'ATM', p: 92, c: '#dc2626', c2: '#f5f5f5', nat: '🇪🇸', lg: 'Liga Ibérica' };
const sev = { id: 'sev', n: 'FC Hispalense', a: 'HIS', p: 84, c: '#f5f5f5', c2: '#dc2626', nat: '🇪🇸', lg: 'Liga Ibérica' };
const lec = { id: 'lec', n: 'FC Salento', a: 'SAL', p: 66, c: '#facc15', c2: '#dc2626', nat: '🇮🇹', lg: 'Lega A' };
const stats = { 'velocità': v, tecnica: v, fisico: v, 'mentalità': v, tiro: v, passaggio: v, dribbling: v, posizionamento: v };
const vecchie = [1, 2, 3].map(i => ({ season: S, week: 35 + i, opponent: 'FC Prova', goals: 1, assists: 1, rating: 7.5, won: true }));
const base = (x = {}) => ({ name: 'Marco Ferri', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: S, week: 38, weekLived: false, age: 24, ovr: v, tutorialDone: true, position: 'ATT', jerseyNum: 9, hasAgent: true, bankBalance: 50000,
  club: sev, stats, form: 60, morale: 60, fatigue: 20, coachTrust: 70, teamChemistry: 50, popularity: 30, matches: 30, goals: 12, assists: 4, matchHistory: vecchie, log: [], diary: [], calendar: [], worldMemory: [],
  records: { topSeasonGoals: 8, topSeasonAssists: 9, topOvr: 70 },
  seasonObjectives: [{ type: 'goals', target: 10, label: 'Segna 10 gol' }, { type: 'assists', target: 8, label: 'Fai 8 assist' }],
  coach: { name: 'Mister Sivigliano', style: 'Bilanciato', trustMod: 0 }, contract: { duration: 3, wage: 20000, expiresAtSeason: S + 3 }, ...x });
const riga = (id, n, i) => ({ id, n, p: 38, w: 24 - i, d: 6, l: 8 + i, gf: 70 - i * 2, ga: 30 + i * 2, gd: 40 - i * 4, pts: 78 - i * 3 });
const ALTRI = ['bar', 'rea', 'val', 'vil', 'bet', 'cel', 'osa', 'ath', 'get', 'ray', 'mal', 'alm', 'gra', 'lev', 'esp', 'cad', 'elc', 'mll', 'rso'];
const IDS = [['juve','Torino Athletic'],['inter','FC Nerazzurri'],['milan','AC Rossoneri'],['napoli','FC Partenope'],['roma','FC Capitale'],['lazio','FC Biancoceleste'],['ata','FC Bergamo'],['fio','FC Viola'],['tor','FC Granata'],['bol','FC Felsineo'],['udi','FC Friulano'],['sas','FC Neroverde'],['cag','FC Sardo'],['gen','FC Grifone'],['emp','FC Empolese'],['ver','FC Scaligero'],['mon','FC Brianza'],['sal','FC Granata Sud'],['lec','FC Salento']];
const CASI = [
  { n: '1 titolo', p: base({ standings: [riga('sev', 'FC Hispalense', 0), ...ALTRI.map((id, i) => riga(id, 'FC ' + id, i + 1))] }), atteso: [/Campioni in Liga Ibérica/, /12 gol e 4 assist/, /mai segnato così tanto/, /«Fai 8 assist»/] },
  { n: '2 retrocessione', p: base({ club: lec, coach: { name: 'Mister Salentino', style: 'Bilanciato', trustMod: 0 }, standings: IDS.map(([id, n], i) => riga(id, n, i)) }), atteso: [/retrocessione/i, /Lega B/] },
  { n: '3 rientro dal prestito', p: base({ loan: { type: 'prestito', parentClubId: 'atm', parentClub: atm, untilSeason: S + 1, matches1963: 0, parentContract: { duration: 2, wage: 20000, expiresAtSeason: S + 3 } } }), atteso: [/ti ha salutato/, /12 gol/], mai: /posto|Campioni/ } ];
const srv = await startServer(), b = await launchBrowser(), guasti = [], esito = {};
for (const c of CASI.filter(c => !process.env.CPM_SOLO || c.n.startsWith(process.env.CPM_SOLO))) {
  const no = m => guasti.push(`${c.n}: ${m}`);
  const page = await b.newPage({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true }); await installCdnRoutes(page);
  page.on('pageerror', e => no(`errore di pagina ${e.message.slice(0, 120)}`));
  await page.addInitScript(([s, r]) => { window.__CPM_G2794 = 1; window.__CPM_V425 = 1; window.__CPM_GLB = false; window.__CPM_MISTER3816 = 0; if (r) window.__CPM_NO_G3871 = 1;
    localStorage.setItem('cpm-v3', JSON.stringify({ player: s })); localStorage.setItem('cpm-lang', 'it'); }, [c.p, ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load' });
  await page.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x) x.click(); return !!window.__CPM_CAREER; }, null, { timeout: 60000, polling: 300 }); await sleep(1200);
  /* fine stagione vera; poi 7 s di avvisi letti dal DOM mentre escono */
  const avvisi = await page.evaluate(async S => { const C = window.__CPM_CAREER, a = () => new Promise(r => setTimeout(r, 250)), vis = new Set();
    const sea = () => { try { return JSON.parse(localStorage.getItem('cpm-v3')).player.season; } catch (_e) { return S; } };
    window.__CPM_NOTIFQ223 = []; C.startNewSeason(); for (let i = 0; i < 480 && sea() === S; i++) await a();
    await new Promise(r => setTimeout(r, 7000));/* gli avvisi del passaggio partono entro 6 s: si legge cio' che il gioco ACCODA */
    return (window.__CPM_NOTIFQ223 || []).filter(x => /Mancato|RECORD PERSONALE|Nuova stagione iniziata|È finita un'altra stagione|RETROCESSA|QUALIFICATO/.test(x)); }, S);
  const p = await page.evaluate(() => JSON.parse(localStorage.getItem('cpm-v3')).player);
  if (p.season !== S + 1) { no('stagione non cambiata'); await page.close(); continue; }
  const testo = await page.evaluate(p => [typeof estate3814 === 'function' && estate3814(p), typeof ponte3871 === 'function' && ponte3871(p)].filter(Boolean).join(' '), p);/* cio' che il passo «La tua estate» scrive prima della domanda */
  const w1 = { ...p, week: 1, matches: 0, matchHistory: [...(p.matchHistory || []), ...vecchie] };
  const dopo = await page.evaluate(q => { const C = window.__CPM_CAREER, be = C.bond659(q), mo = SPOGLIATOIO_MOMENTS.find(x => x.id === 'sm_celebration');
    return { bond: be && be.k, cel: !!(mo && mo.cond(q)), once: (() => { const o = C.once1846({ ...q, onceSeen: {}, onceSeenSeason: 0 }); return typeof o === 'string' ? o : o && o.k; })() }; }, w1);
  const onceW2 = await page.evaluate(q => { const o = window.__CPM_CAREER.once1846(q); return typeof o === 'string' ? o : null; }, { ...w1, week: 2, onceSeen: {}, onceSeenSeason: 0 });
  esito[c.n] = { ponte: p.ponte3871, testo, avvisi, dopo };
  if (!p.ponte3871 || p.ponte3871.s !== S + 1) no('il passaggio non scrive i fatti della stagione chiusa');
  for (const r of c.atteso) if (!r.test(testo)) no(`«La tua estate» non racconta ${r}: «${testo}»`);
  if (c.mai && c.mai.test(testo)) no(`il piazzamento si ripete accanto al rientro: «${testo}»`);
  if (avvisi.some(x => /Mancato|RECORD PERSONALE/.test(x))) no('avvisi secchi dopo il passaggio: ' + avvisi.join(' · '));
  if (!avvisi.some(x => /È finita un'altra stagione/.test(x))) no('manca la riga d\'estate al passaggio: ' + avvisi.join(' · '));
  if (dopo.bond === 'cena') no('«ti deve una cena» con le gare dell\'anno prima');
  if (dopo.cel) no('«gol importante» con la gara dell\'anno prima');
  if (dopo.once) no(`evento raro a settimana 1 (${dopo.once})`);
  if (onceW2) no(`evento raro in errore: ${onceW2}`);
  await page.close();
}
console.log(JSON.stringify(esito, null, 1).slice(0, 4000));
await b.close(); srv.close();
const braccio = ROSSO ? 'ROSSO (gioco di prima)' : 'VERDE';
if (ROSSO) { if (guasti.length) { console.log(`✅ ${braccio}: il guardiano cade come deve (${guasti.length} guasti, primo: ${guasti[0]})`); process.exit(0); } console.log(`❌ ${braccio}: il gioco di prima passa, il guardiano non guarda`); process.exit(1); }
if (guasti.length) { console.log(`❌ ${braccio}\n - ` + guasti.join('\n - ')); process.exit(1); }
console.log(`✅ ${braccio}: ${Object.keys(esito).length} casi, il ponte si racconta`);
