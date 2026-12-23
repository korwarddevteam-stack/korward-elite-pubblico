/* [PO-440] GUARDIANO «Il Mondiale come cammino». Verde: il girone di qualificazione e' di cinque nazionali della stessa zona (per
   l'Europeo solo europee), otto giornate nelle soste W.9/19/28/35, andata nella stagione prima del torneo e ritorno in quella del
   torneo, contro ciascuna due volte; classifica coerente; passano le prime due. Sul gioco vero: a meta' della stagione d'andata il
   girone nasce da solo, le giornate passate senza di te si giocano senza di te, quella giocata col CT resta col tuo risultato; nella
   stagione del torneo le qualificazioni (natTournamentPatch, handler vero) sono le giornate di ritorno e il girone finale pesca
   fuori dal girone di qualificazione; fuori dal girone = nessun torneo. Rosso: CPM_NO_G440=1 (qualificazioni di prima). */
import { attendiSalvataggio543 } from './lib/attese-543.mjs';
import { apri } from './misura-309-sonda.mjs';
import { sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G440;
const ROSSO1254 = !!process.env.CPM_NO_G1254;/* [giro 1254] classifiche dei gironi della Nazionale coerenti + card in Home solo se ti riguarda */
const CLUB = { id: 'aug', n: 'FC Augusta', a: 'AGS', p: 66, c: '#16a34a', c2: '#ffffff', nat: '🇩🇪', lg: 'Deutsche Liga' };
const ST = { 'velocità': 80, tecnica: 82, fisico: 78, 'mentalità': 80, tiro: 84, passaggio: 78, dribbling: 80, posizionamento: 80 };
const BASE = { name: 'Eroe Cammino', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 3, week: 20, age: 25, ovr: 84, tutorialDone: true, position: 'Attaccante',
  club: CLUB, stats: ST, popularity: 60, morale: 60, nationalCaps: 6, contract: { duration: 3, wage: 9000, expiresAtSeason: 6 },
  calendar: [{ matchday: 1489, week: 19, opponentId: 'nt-x', opponentName: 'X', isHome: true, played: true, result: { homeScore: 2, awayScore: 0, won: true }, type: 'national', competition: 'Qualificazioni Mondiale · giornata 2 di 8', q440: 2, s440: 4 }] };
const errs = [];
const { page, browser, srv, errors } = await apri(BASE);
if (ROSSO) await page.evaluate(() => { window.__CPM_NO_G440 = 1; });
if (ROSSO1254) await page.evaluate(() => { window.__CPM_NO_G1254 = 1; });
// la gara giocata col CT porta l'avversario vero della giornata 2: lo si scrive prima di entrare in carriera
await page.evaluate(() => { try { const k = 'cpm-v3'; const o = JSON.parse(localStorage.getItem(k)); const c = creaCammino440('Italia', 'Mondiale', 4); o.player.calendar[0].opponentName = c.turni[1].avv; localStorage.setItem(k, JSON.stringify(o)); } catch (e) {} });
const P = await page.evaluate(() => {
  const o = {};
  o.t3 = torneo440(3, 'Italia'); o.t4 = torneo440(4, 'Italia'); o.t5 = torneo440(5, 'Italia'); o.t2 = torneo440(3, 'Brasile');
  const c = creaCammino440('Italia', 'Mondiale', 4), c2 = creaCammino440('Italia', 'Mondiale', 4);
  o.det = JSON.stringify(c) === JSON.stringify(c2); o.squadre = c.squadre; o.sett = c.turni.map(t => t.s + '.' + t.w).join(' ');
  o.zonaEU = c.squadre.every(n => ZONE440.EU.includes(n));
  o.dueVolte = c.squadre.slice(1).every(n => c.turni.filter(t => t.avv === n).length === 2);
  o.bra = creaCammino440('Brasile', 'Mondiale', 4).squadre; o.braSA = o.bra.every(n => ZONE440.SA.includes(n));
  o.eur = creaCammino440('Portogallo', 'Europeo', 6).squadre.every(n => ZONE440.EU.includes(n));
  const f = riempi440(c); const cl = classifica440(f);
  o.fatto = f.fatto; o.esito = f.esito; o.righe = cl.length;
  o.gioc = cl.reduce((a, x) => a + x.g, 0); const _ar = t => Array.isArray(t.altreRis) ? t.altreRis : (t.altraRis ? [t.altraRis] : []); o.partite = f.turni.reduce((a, t) => a + 1 + _ar(t).length, 0);
  o.ptOk = cl.reduce((a, x) => a + x.pt, 0) === f.turni.reduce((a, t) => { const m = [t.ris, ..._ar(t)].filter(Boolean); return a + m.reduce((b, r) => b + (r[0] === r[1] ? 2 : 3), 0); }, 0);
  o.idem = JSON.stringify(registra440(f, 3, 9, 9)) === JSON.stringify(f);
  let q = { Spagna: 0, Italia: 0, Svezia: 0 };
  for (const n of Object.keys(q)) for (let s = 4; s < 404; s += 4) { const x = riempi440(creaCammino440(n, 'Mondiale', s)); if (x.esito.q) q[n]++; }
  o.quota = q;
  /* [giro 1254] girone all'italiana vero: dopo ogni sosta partite giocate uguali a meno di una, uguali a fine andata e a fine girone,
     ogni coppia di nazionali s'incontra due volte, punti e gol chiusi; su 60 gironi di nazioni e tornei diversi */
  const g1254 = { scarto: 0, fineAndata: true, fine: true, coppie: true, chiuso: true };
  for (const [n, tp, s0] of [['Italia', 'Europeo', 2], ['Spagna', 'Europeo', 6], ['Brasile', 'Mondiale', 4], ['Giappone', 'Mondiale', 8], ['Marocco', 'Mondiale', 12], ['Svezia', 'Europeo', 10]]) for (let s = s0; s < s0 + 40; s += 4) {
    let x = creaCammino440(n, tp, s);
    for (let r = 1; r <= 8; r++) { x = registra440(x, r, null, null); const cl = classifica440(x); const gg = cl.map(y => y.g);
      g1254.scarto = Math.max(g1254.scarto, Math.max(...gg) - Math.min(...gg));
      if (r === 4 && !gg.every(v => v === 4)) g1254.fineAndata = false; if (r === 8 && !gg.every(v => v === 8)) g1254.fine = false;
      if (cl.reduce((a, y) => a + y.gf - y.gs, 0) !== 0 || cl.reduce((a, y) => a + y.v, 0) !== cl.reduce((a, y) => a + y.s, 0)) g1254.chiuso = false; }
    const cnt = {}; x.turni.forEach(t => { const ps = [[x.nation, t.avv], ...(Array.isArray(t.altre) ? t.altre : (t.altra ? [t.altra] : []))]; ps.forEach(pp => { const k = [...pp].sort().join('|'); cnt[k] = (cnt[k] || 0) + 1; }); });
    if (Object.keys(cnt).length !== 10 || !Object.values(cnt).every(v => v === 2)) g1254.coppie = false; }
  o.g1254 = g1254;
  /* salvataggio col girone vecchio: si rifa' da solo, i tuoi risultati restano, un girone chiuso tiene il suo esito */
  const mig = { aperto: false, tuoi: false, chiusoEsito: true };
  const _orig1254 = window.__CPM_NO_G1254;
  try { window.__CPM_NO_G1254 = 1; let v = creaCammino440('Italia', 'Europeo', 6); v = registra440(v, 1, 3, 1, true); v = registra440(v, 2, null, null); v = registra440(v, 3, 0, 0, true);
    const vf = []; for (let s = 6; s < 46; s += 4) vf.push(riempi440(creaCammino440('Portogallo', 'Europeo', s)));
    window.__CPM_NO_G1254 = _orig1254;
    const a = aggiorna440(v); const ca = classifica440(a); const ga = ca.map(y => y.g);
    mig.aperto = a.v === 1254 && Math.max(...ga) - Math.min(...ga) <= 1 && ca.find(y => y.n === 'Italia').g === 3;
    mig.tuoi = [1, 2, 3].every(r => JSON.stringify(a.turni[r - 1].ris) === JSON.stringify(v.turni[r - 1].ris)) && a.turni[0].tu && a.turni[2].tu && a.turni[1].sim;
    for (const f of vf) { const b = aggiorna440(f); if (!(b.v === 1254 && b.fatto && b.esito && b.esito.q === f.esito.q && classifica440(b).every(y => y.g === 8))) mig.chiusoEsito = false; }
  } catch (e) { mig.err = e.message; window.__CPM_NO_G1254 = _orig1254; }
  o.mig = mig;
  /* fase finale (girone a quattro): ogni giornata il tuo risultato vale anche per chi l'ha subito, le altre due giocano fra loro;
     si passa da prima o seconda della stessa classifica */
  const fin = { pari: true, chiuso: true, coerente: true, n: 0 };
  const go = ['Francia', 'Croazia', 'Svizzera'];
  for (let i = 0; i < 81; i++) { const ms = []; let v = i; for (let k = 0; k < 3; k++) { const e = v % 3; v = Math.floor(v / 3); const hs = e === 0 ? 2 : e === 1 ? 1 : 0, as = e === 0 ? 0 : e === 1 ? 1 : 2; ms.push({ opp: go[k], won: e === 0, drew: e === 1, homeScore: hs, awayScore: as });
      const t = natGroupTable('Italia', go, ms, 'Europeo|' + (i + 2)); const gg = t.map(y => y.w + y.d + y.l);
      if (!gg.every(x => x === ms.length)) fin.pari = false;
      if (t.reduce((a, y) => a + y.gf - y.ga, 0) !== 0 || t.reduce((a, y) => a + y.w, 0) !== t.reduce((a, y) => a + y.l, 0)) fin.chiuso = false; }
    if (i < 27) continue; const t = natGroupTable('Italia', go, ms, 'Europeo|' + (i + 2)); const pos = t.findIndex(y => y.isPlayer);
    if (qualGirone1254('Italia', go, ms, 'Europeo|' + (i + 2)) !== (pos <= 1)) fin.coerente = false; fin.n++; }
  o.fin = fin;
  return o; });
console.log('puro', JSON.stringify(P));
await page.getByText(/^\s*continua/i).last().click().catch(() => {}); await attendiSalvataggio543(page, { motivo: 'cammino-440 r.76' });
const G = await page.evaluate(() => { try { const p = JSON.parse(localStorage.getItem('cpm-v3')).player; const c = p.cammino440; return c ? { sT: c.sT, tipo: c.tipo, turni: c.turni.map(t => ({ r: t.r, ris: t.ris, tu: !!t.tu, sim: !!t.sim })), log: (p.log || []).filter(l => /qualificazion/i.test(l)).slice(0, 3) } : null; } catch (e) { return 'err ' + e.message; } });
console.log('gioco', JSON.stringify(G));
const card = await page.evaluate(() => { const c = document.querySelector('[data-cpm="cammino-440"]'); return c ? { righe: c.querySelectorAll('[data-riga440]').length, esito: c.getAttribute('data-esito440') } : null; });
{ const el = page.locator('[data-cpm="cammino-440"]'); if (await el.count()) { await el.evaluate(e => e.scrollIntoView({ block: 'center' })); await sleep(300); await page.screenshot({ path: process.env.CPM_SHOT || '/tmp/cammino-440.png' }); } }
const over = await page.evaluate(() => document.documentElement.scrollWidth > 412);
/* [giro 1254] la card in Home solo se il girone ti riguarda: mai convocato -> niente card in Home (nel pannello Nazione si', sempre) */
const H = await page.evaluate(async () => { const out = {};
  const prova = async (pl, sempre) => { const d = document.createElement('div'); document.body.appendChild(d); const r = ReactDOM.createRoot(d);
    r.render(React.createElement(CardCammino440, { player: pl, sempre, onChiudi: () => {} })); await new Promise(z => setTimeout(z, 400));
    const si = !!d.querySelector('[data-cpm="cammino-440"]'); r.unmount(); d.remove(); return si; };
  const c = creaCammino440('Italia', 'Europeo', 6); const base = { name: 'X', nation: 'Italia', proStatus: 'pro', season: 5, week: 9, cammino440: c, calendar: [] };
  out.mai = await prova({ ...base, nationalCaps: 0 }, false); out.pannello = await prova({ ...base, nationalCaps: 0 }, true);
  out.convocato = await prova({ ...base, nationalCaps: 0, calendar: [{ type: 'national', week: 9, q440: 1, s440: 6, played: false }] }, false);
  out.presenze = await prova({ ...base, nationalCaps: 4 }, false); out.addio = await prova({ ...base, nationalCaps: 40, addioNaz441: true }, false);
  out.lontano = await prova({ ...base, nationalCaps: 4, week: 14 }, false); return out; });
console.log('home', JSON.stringify(H));
await page.waitForFunction(() => window.__CPM_CAREER && typeof window.__CPM_CAREER.natTournamentPatch === 'function', { timeout: 30000 }).catch(() => {});
const T = await page.evaluate((B) => {
  const C = window.__CPM_CAREER; const c = creaCammino440('Italia', 'Mondiale', 4);
  let a = c; for (let r = 1; r <= 4; r++) a = registra440(a, r, null, null);
  const p = { ...B, season: 4, week: 8, cammino440: a, euroMondiale: null, worldMemory: [], nationsCupQueue: null };
  const x = C.natTournamentPatch(p); const em = x && x.patch && x.patch.euroMondiale;
  const out = { qo: em && em.qualOpponents, qw: em && em.qualWeeks, go: em && em.groupOpponents, rit: c.turni.slice(4).map(t => t.avv) };
  out.fuori = (em && em.groupOpponents || []).every(n => !c.squadre.includes(n));
  // fuori dal girone: nessun torneo
  let peg = a; for (let r = 5; r <= 8; r++) peg = registra440(peg, r, 0, 4); peg = chiudi440(peg);
  out.pegQ = peg.esito && peg.esito.q; out.pegPatch = C.natTournamentPatch({ ...p, week: 30, cammino440: peg });
  return out; }, BASE);
console.log('torneo', JSON.stringify(T));
await browser.close(); srv.close();
if (!(P.t3 && P.t3.tipo === 'Mondiale' && P.t3.sT === 4 && P.t3.leg === 1 && P.t4 && P.t4.leg === 2 && P.t5 && P.t5.tipo === 'Europeo' && P.t2 && P.t2.tipo === 'Mondiale' && P.t2.sT === 4)) errs.push('stagioni del cammino sbagliate');
if (!P.det) errs.push('girone non deterministico');
if (!(P.squadre && P.squadre.length === 5 && P.zonaEU && P.braSA && P.eur)) errs.push('girone non di cinque nazionali della stessa zona');
if (P.sett !== '3.9 3.19 3.28 3.35 4.9 4.19 4.28 4.35') errs.push('giornate fuori dalle soste: ' + P.sett);
if (!P.dueVolte) errs.push('non si incontra ogni avversaria due volte');
if (!(P.fatto && P.righe === 5 && P.gioc === 2 * P.partite && P.ptOk && P.idem)) errs.push('classifica incoerente');
if (!(P.quota && P.quota.Spagna > P.quota.Italia && P.quota.Italia > P.quota.Svezia && P.quota.Spagna >= 60 && P.quota.Svezia <= 70)) errs.push('quote di qualificazione poco credibili ' + JSON.stringify(P.quota));
if (!G || typeof G !== 'object') errs.push('il girone non nasce nella stagione d\'andata');
else {
  if (!(G.sT === 4 && G.tipo === 'Mondiale')) errs.push('girone del torneo sbagliato');
  const t = G.turni || [];
  if (!(t[0] && t[0].ris && t[0].sim)) errs.push('la giornata 1 passata non si e\' giocata senza di te');
  if (!(t[1] && t[1].ris && t[1].tu && t[1].ris[0] === 2 && t[1].ris[1] === 0)) errs.push('la giornata 2 non tiene il risultato della tua gara');
  if (!(t[2] && !t[2].ris)) errs.push('una giornata futura risulta gia\' giocata');
}
if (!card || card.righe !== 5) errs.push('card del girone assente in Home');
if (!(T.qo && JSON.stringify(T.qo) === JSON.stringify(T.rit) && JSON.stringify(T.qw) === '[9,19,28,35]')) errs.push('le qualificazioni del torneo non sono il ritorno del girone');
if (!T.fuori) errs.push('il girone finale ripesca dal girone di qualificazione');
if (!(T.pegQ === false && T.pegPatch === null)) errs.push('fuori dal girone ma il torneo parte lo stesso');
if (over) errs.push('scroll orizzontale a 412 px');
{ const g = P.g1254 || {}; if (!(g.scarto <= 1 && g.fineAndata && g.fine && g.coppie && g.chiuso)) errs.push('[1254] girone di qualificazione incoerente ' + JSON.stringify(g)); }
{ const m = P.mig || {}; if (!(m.aperto && m.tuoi && m.chiusoEsito)) errs.push('[1254] il salvataggio col girone vecchio non si sistema ' + JSON.stringify(m)); }
{ const f = P.fin || {}; if (!(f.pari && f.chiuso && f.coerente && f.n === 54)) errs.push('[1254] classifica della fase finale incoerente ' + JSON.stringify(f)); }
if (!(H && H.mai === false && H.pannello === true && H.convocato === true && H.presenze === true && H.addio === false && H.lontano === false)) errs.push('[1254] card del girone in Home quando non ti riguarda ' + JSON.stringify(H));
if (errors.length) errs.push('errori: ' + errors.join(' | '));
console.log(`braccio ${ROSSO ? 'ROSSO' : ROSSO1254 ? 'ROSSO 1254' : 'VERDE'}`);
console.log(errs.length ? '❌ ROSSO — ' + errs.join(' · ') : '✅ VERDE'); process.exit(errs.length ? 1 : 0);
