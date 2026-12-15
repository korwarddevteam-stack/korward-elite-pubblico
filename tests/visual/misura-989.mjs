/* [giro 989 PO-1190] SOLA MISURA. L'eroe Primavera nelle partite SIMULATE (percorso Simula/Avanza: simulateMatch {motore,giocatore}
   + _pSimStats + votoSimEroe) per OVR, contro: (a) la pagella del motore della STESSA esecuzione (gol/assist che il motore da' all'eroe),
   (b) i due attaccanti compagni (H9/H10) nella stessa pagella. Club: U18 di meta' classifica, avversari tutta la Primavera a turno.
   CPM_N=200 node misura-989.mjs */
import { apri } from './misura-309-sonda.mjs';
import fs from 'node:fs';
const N = +(process.env.CPM_N || 200);
const OVRS = (process.env.CPM_OVR || '55,60,65,70,75').split(',').map(Number);
const EROE = { name: 'Misura Novecentottantanove', nation: 'Italia', avatarId: 0, proStatus: 'u18', season: 1, week: 1, age: 17, ovr: 65, tutorialDone: true,
  position: 'Attaccante', club: null, stats: {}, form: 70, morale: 70, fatigue: 10 };
const { page, browser, srv, errors } = await apri(EROE);
if (process.env.CPM_ROSSO) await page.evaluate(() => { window.__CPM_NO_G989 = 1; });
if (process.env.CPM_P2) await page.evaluate(() => { window.__P2 = 1; });
const R = await page.evaluate(({ N, OVRS }) => {
  const U = window.__P2 ? U18_CLUBS_P2 : U18_CLUBS, c = U[Math.floor(U.length / 2)], L = U.filter(x => x.id !== c.id);
  const out = { club: c.n, p: c.p, prestigi: U.map(x => x.p) };
  for (const ovr of OVRS) {
    const pl = { name: 'Eroe', ovr, age: 17, position: 'Attaccante', proStatus: 'u18', archetype: null, form: 70, morale: 72, fatigue: 20, coachTrust: 60, club: c, season: 1, week: 10, standings: [], stats: {} };
    const a = { n: 0, gf: 0, ga: 0, pts: 0, g: 0, as: 0, v: 0, tit: 0, q: 0, zg: 0, za: 0, mg: 0, ma: 0, cg: 0, ca: 0, coinv: 0 };
    for (let i = 0; i < N; i++) { const o = L[i % L.length], home = i % 2 === 0, wk = 1 + (i % 30);
      const sd = (standingsSeed(c.id, 1 + Math.floor(i / 30), wk) + (i % 30) * 31 + 1) >>> 0;
      const s = window.__CPM_simMatch(c, o, ovr, home, sd, {}, { motore: true, giocatore: { ...pl, week: wk } });
      const ps = _pSimStats(s, ovr, '', seededRng((sd + 2) >>> 0)); const v = votoSimEroe(s, ps);
      a.n++; a.gf += s.homeScore; a.ga += s.awayScore; a.pts += s.won ? 3 : s.drew ? 1 : 0;
      a.g += ps.goals; a.as += ps.assists; a.v += v; if (s.stato156 === 'starter') a.tit++; a.q += (s.quota156 ?? 1);
      if (ps.goals || ps.assists) a.coinv++;
      const pg = s.pag158; if (pg) { a.mg += pg.gol | 0; a.ma += pg.assist | 0; a.mt = (a.mt||0) + (pg.tiri|0); }
      const m = window.__CPM_SIM_MOTORE({ dettaglio: true, seed: (sd >>> 0) ^ 0x5a17, forzaH: c.p, forzaA: o.p, stadio: home ? 'home' : 'away', ovr });
      for (const e of (m.pag || [])) if (e && (e.nome === 'H9' || e.nome === 'H10')) { a.cg += (e.gol | 0) / 2; a.ca += (e.assist | 0) / 2; a.ct = (a.ct||0) + (e.tiri|0)/2; }
    }
    const f = x => +(x / a.n).toFixed(3);
    out['ovr' + ovr] = { ppg: f(a.pts), gf: f(a.gf), ga: f(a.ga), titolare: f(a.tit), quota: f(a.q), golEroe: f(a.g), assEroe: f(a.as), coinvolto: f(a.coinv), voto: f(a.v),
      motoreEroe_gol: f(a.mg), motoreEroe_ass: f(a.ma), compagnoAtt_gol: f(a.cg), compagnoAtt_ass: f(a.ca), compagnoAtt_tiri: f(a.ct||0), motoreEroe_tiri: f(a.mt||0), quotaGolSquadra: +(a.g / Math.max(1, a.gf)).toFixed(3) };
  }
  return out;
}, { N, OVRS });
console.log(JSON.stringify(R, null, 1)); if (errors.length) console.log(errors);
fs.mkdirSync('out/misura-989', { recursive: true }); fs.writeFileSync('out/misura-989/' + (process.env.CPM_TAG || 'prima') + '.json', JSON.stringify(R, null, 1));
await browser.close(); srv.close();
