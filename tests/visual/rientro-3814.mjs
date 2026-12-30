/* [giro 3814 · PO-4041, Antonio 30/12 03:11 «sono tornato alla vecchia squadra perché è finito il prestito, ho vinto il campionato e coppa con la
   precedente ma nulla mi ritrovo all'Atletico senza spiegazione. Vorrei andare via» · «Le stagioni vanno sfumate»]
   Il rientro dal prestito raccontato coi fatti veri, sui percorsi veri del gioco:
   A fine stagione vera (startNewSeason): il salvataggio ricorda da dove torni, cosa hai vinto e quante presenze; la riga dell'estate lo dice.
   B colloquio d'inizio stagione: il presidente nomina i titoli vinti col club del prestito; «Voglio andare via» apre la richiesta di cessione
     verso quel club (pref forza), che il club madre ascolta di piu' (+0,35) e il cui offerente e' proprio quel club.
   A' [giro 3815] il mister e' quello del club in cui rientri, e una riga lo dice (prima restava quello del club del prestito).
   C settimane: a fine prestito (34) il direttore del club del prestito dice come finira'; nelle prime giornate (2-4) un compagno ricorda il titolo.
   Verde + rosso (CPM_NO_G3814=1, che spegne anche __CPM_NO_G3815: il gioco di prima, deve cadere). CPM_FOTO=<prefisso> salva le foto del colloquio. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { attendiSalvataggio543 } from './lib/attese-543.mjs';
const ROSSO = !!process.env.CPM_NO_G3814, FOTO = process.env.CPM_FOTO, v = 74;
const atm = { id: 'atm', n: 'AT Manzanares', a: 'ATM', p: 92, c: '#dc2626', c2: '#f5f5f5', nat: '🇪🇸', lg: 'Liga Ibérica' };
const sev = { id: 'sev', n: 'FC Hispalense', a: 'HIS', p: 84, c: '#f5f5f5', c2: '#dc2626', nat: '🇪🇸', lg: 'Liga Ibérica' };
const stats = { 'velocità': v, tecnica: v, fisico: v, 'mentalità': v, tiro: v, passaggio: v, dribbling: v, posizionamento: v };
const base = (S, x = {}) => ({ name: 'Marco Ferri', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: S, week: 1, weekLived: false, age: 24, ovr: v, tutorialDone: true, position: 'ATT', jerseyNum: 9, jerseyNumSeason: S, presentSeason: S, mercatoSeen: S, campDone: true, seasonPledge: { season: S, tone: 'equilibrato' },
  hasAgent: true, bankBalance: 50000, club: atm, stats, form: 60, morale: 60, fatigue: 20, coachTrust: 60, teamChemistry: 50, popularity: 30, matchHistory: [], log: [], diary: [], calendar: [], standings: [], worldMemory: [],
  contract: { duration: 2, wage: 20000, expiresAtSeason: S + 2 }, teammates: [{ name: 'Luca Neri', bond: 82, archetype: 'regista' }, { name: 'Pablo Ruiz', bond: 40 }], ...x });
const rientro = S => ({ s: S, da: { n: sev.n, id: sev.id }, casa: { n: atm.n, id: atm.id }, tit: ['il campionato', 'la Coppa Nazionale'], pres: 31, tipo: 'prestito', w: {} });
const srv = await startServer(), b = await launchBrowser(), guasti = [];
const apri = async (nome, save, vp = [384, 758]) => {
  const page = await b.newPage({ viewport: { width: vp[0], height: vp[1] }, isMobile: true, hasTouch: true }); await installCdnRoutes(page);
  page.on('pageerror', e => guasti.push(`${nome}: errore di pagina ${e.message.slice(0, 120)}`));
  await page.addInitScript(([s, r]) => { window.__CPM_G2794 = 1; window.__CPM_V425 = 1; window.__CPM_GLB = false; if (r) { window.__CPM_NO_G3814 = 1; window.__CPM_NO_G3815 = 1; } if (!sessionStorage.getItem('s3814')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('s3814', '1'); } }, [{ phase: 'career', player: save }, ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load' });
  await page.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x) x.click(); return !!window.__CPM_CAREER; }, null, { timeout: 60000, polling: 300 }); await sleep(1200);
  return page; };
const salvato = page => page.evaluate(() => JSON.parse(localStorage.getItem('cpm-v3')).player);
const esito = {};

/* A — fine stagione vera da un prestito secco, titolo e coppa vinti la' */
{ const no = m => guasti.push('A: ' + m), S = 3;
  const page = await apri('A', base(S, { week: 38, club: sev, matches: 31, goals: 14, presentSeason: S, coach: { name: 'Mister Sivigliano', style: 'Bilanciato', trustMod: 0 }, trophies: [{ season: S, club: sev.n, league: sev.lg }, { season: S, club: sev.n, league: 'Coppa', type: 'cup' }],
    loan: { type: 'prestito', parentClubId: 'atm', parentClub: atm, untilSeason: S + 1, matches1963: 0, parentContract: { duration: 2, wage: 20000, expiresAtSeason: S + 3 } } }));
  await page.evaluate(async () => { window.__CPM_CAREER.startNewSeason(); for (let i = 0; i < 160 && window.__CPM_CAREER.get().season === 3; i++) await new Promise(r => setTimeout(r, 250)); await new Promise(r => setTimeout(r, 800)); });
  const p = await salvato(page), R = p.rientro3814, est = await page.evaluate(() => typeof estate3814 === 'function' ? estate3814(JSON.parse(localStorage.getItem('cpm-v3')).player) : null);
  const riga = (p.log || []).find(x => /AT Manzanares: in panchina c'è/.test(x)) || '';
  esito.A = { club: p.club && p.club.id, R, est, mister: p.coach && p.coach.name, riga };
  if (!p.coach || p.coach.name === 'Mister Sivigliano') no(`al rientro il mister e' ancora quello del club del prestito`);/* [giro 3815] */
  if (!riga || riga.indexOf(p.coach.name) < 0) no('nessuna riga sul mister del club in cui rientri: ' + riga);
  if (p.season !== 4 || !p.club || p.club.id !== 'atm') no(`stagione ${p.season}, club ${p.club && p.club.id}`);
  if (!R || R.da.id !== 'sev' || R.casa.id !== 'atm' || R.tit.join('|') !== 'il campionato|la Coppa Nazionale' || R.pres !== 31) no('fatti del prestito non salvati: ' + JSON.stringify(R));
  if (!est || !/Hispalense ti ha salutato dopo il campionato e la Coppa Nazionale\. A luglio ti aspetta l'AT Manzanares\./.test(est)) no('riga d\'estate: ' + est);
  await page.close(); }

/* B — il colloquio col presidente al rientro, «Voglio andare via» */
{ const no = m => guasti.push('B: ' + m), S = 4;
  const page = await apri('B', base(S, { rientro3814: rientro(S) }));
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await attendiSalvataggio543(page, { motivo: 'carriera pronta' });
  await page.locator('button:visible').filter({ hasText: /avvia\s*(la\s*)?stagione|inizia la stagione/i }).first().click({ timeout: 8000 }).catch(() => no('nessun tasto per avviare la stagione')); await sleep(900);
  const testi = [];
  for (let i = 0; i < 4; i++) {
    const r = await page.evaluate(() => { const e = document.querySelector('[data-cpm=colloquio3087]'); return e ? { t: e.innerText.replace(/\s+/g, ' '), id: [...e.querySelectorAll('[data-pres3087]')].map(x => x.dataset.pres3087) } : null; });
    if (!r) { no('nessun colloquio'); break; } testi.push(r.t);
    if (FOTO) { await sleep(400); await page.screenshot({ path: `${FOTO}-colloquio-${i}.png` }); }
    const pick = i === 0 ? (r.id.includes('via') ? 'via' : r.id[0]) : r.id[0]; await page.locator(`[data-pres3087="${pick}"]`).click(); await sleep(350); }
  await attendiSalvataggio543(page, { motivo: 'dopo il colloquio' });
  const p = await salvato(page), tr = p.transferRequest || null;
  const prob = await page.evaluate(q => typeof richiesta1008 === 'function' ? [richiesta1008({ ...q, transferRequest: { ...(q.transferRequest || {}), rientro3814: false } }, 0.25), richiesta1008(q, 0.25)] : null, p);
  const off = await page.evaluate(q => { try { const o = generateTransferOffer(q, q.transferRequest && q.transferRequest.pref); return o && o.club && o.club.id; } catch (e) { return 'errore ' + e.message; } }, p);
  esito.B = { primo: testi[0] && testi[0].slice(0, 200), secondo: testi[1] && testi[1].slice(0, 160), tr, prob, off };
  if (!testi[0] || !/Al FC Hispalense hai vinto il campionato e la Coppa Nazionale/.test(testi[0])) no('il presidente non ricorda il prestito: ' + (testi[0] || '').slice(0, 140));
  if (!testi[0] || !/Voglio andare via/.test(testi[0])) no('manca «Voglio andare via»');
  if (!testi[1] || !/Se arriva l'offerta giusta ti lascio andare/.test(testi[1])) no('la seconda domanda non tiene conto della risposta');
  if (!testi[2] || !/È l'unica risposta che volevo sentire/.test(testi[2]) || !/mettersi di traverso/.test(testi[2])) no('la terza domanda non tiene conto della risposta: ' + (testi[2] || '').slice(0, 160));
  if (!testi[3] || !/Non chiederò cifre assurde/.test(testi[3])) no('la reazione finale non tiene conto della richiesta');
  if (testi.some(t => /L'anno prossimo, qui, ne riparliamo|Fuori da questa stanza sei uno dei miei/.test(t))) no('il colloquio fa finta che tu resti');
  if (!tr || tr.status !== 'pending' || !tr.pref || tr.pref.clubId !== 'sev' || !tr.pref.forza || !tr.rientro3814) no('richiesta di cessione: ' + JSON.stringify(tr));
  if (!prob || !(prob[1] - prob[0] > 0.3)) no('il club madre non ascolta di piu\': ' + JSON.stringify(prob));
  if (off !== 'sev') no('l\'offerta arriva da ' + off);
  await page.close(); }

/* C — le settimane: fine prestito (33→34) e prime giornate (all'arrivo in settimana 2), col percorso «Avanza»; il compagno e' uno della rosa vera */
for (const [k, save, re] of [
  ['C34', base(3, { week: 33, club: sev, matches: 20, loan: { type: 'prestito', parentClubId: 'atm', parentClub: atm, untilSeason: 4, matches1963: 0, parentContract: { duration: 2, wage: 20000, expiresAtSeason: 6 } } }), /Il direttore del FC Hispalense.*ti rivuole/],
  ['C34o', base(3, { week: 33, club: sev, matches: 5, loan: { type: 'prestito con opzione', parentClubId: 'atm', parentClub: atm, untilSeason: 4, matches1963: 0, parentContract: { duration: 2, wage: 20000, expiresAtSeason: 6 } } }), /A fine stagione decidiamo sul riscatto\. Contano le presenze, ne hai \d+ e ne servono 8/],
  ['C3', base(4, { week: 2, rientro3814: rientro(4) }), /^\S.* ti aspetta all'uscita dello spogliatoio: «Al FC Hispalense avete vinto il campionato e la Coppa Nazionale\./]]) {
  const no = m => guasti.push(k + ': ' + m), page = await apri(k, save);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(400);
  const w0 = (await salvato(page)).week;
  await page.evaluate(() => window.__CPM_CAREER.avanza912()); await page.waitForFunction(w => JSON.parse(localStorage.getItem('cpm-v3')).player.week !== w, w0, { timeout: 20000 }).catch(() => no('la settimana non avanza'));
  await sleep(2500); await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(600);
  const p = await salvato(page), d = (p.diary || []).filter(x => re.test((x.body || '').replace(/\s+/g, ' ')));
  /* e la settimana dopo non si ripete */
  await page.evaluate(() => window.__CPM_CAREER.avanza912()); await sleep(2500); await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(600);
  const p2 = await salvato(page), d2 = (p2.diary || []).filter(x => re.test((x.body || '').replace(/\s+/g, ' ')));
  esito[k] = { w: [w0, p.week, p2.week], righe: d.length, dopo: d2.length, testo: d[0] && d[0].body };
  if (d.length !== 1) no(`righe nel diario ${d.length}`); if (d2.length !== d.length) no(`ripetuta la settimana dopo (${d2.length})`);
  await page.close(); }

await b.close(); srv.close();
console.log(JSON.stringify(esito, null, 1)); guasti.forEach(g => console.log('  ✗ ' + g));
const verde = !guasti.length;
if (ROSSO) { const ok = guasti.length >= 5; console.log(`[rosso] rientro-3814: ${ok ? 'il difetto si vede (' + guasti.length + ' guasti)' : 'ROSSO KO, il guardiano non vede il gioco di prima'}`); process.exit(ok ? 0 : 1); }
console.log(`[verde] rientro-3814: ${verde ? 'VERDE' : 'ROSSO'}`); process.exit(verde ? 0 : 1);
