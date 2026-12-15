/* [giro 989 PO-1190] GUARDIANO: l'eroe Primavera nelle partite SIMULATE segna e fa assist come un attaccante della sua squadra
   (o di piu' se piu' forte), e la Primavera non diventa facile. Stessi semi nei due bracci. Rosso: CPM_NO_G989=1 (curva di prima).
   Verde: OVR 65 in un club da 58 → gol/gara in [0,28 · 0,45], assist/gara >= 0,15, coinvolto (gol o assist) <= 55%; OVR 55 >= 0,20;
   OVR 75 <= 0,65; nessuna partita cambia risultato; il professionista identico coi due bracci. Col rosso (curva di prima) OVR 65 fa ~0,13 gol: il guardiano esce 1. */
import { apri } from './misura-309-sonda.mjs';
const N = +(process.env.CPM_N || 120), ROSSO = !!process.env.CPM_NO_G989;
const { page, browser, srv, errors } = await apri({ name: 'Guardiano 989', nation: 'Italia', avatarId: 0, proStatus: 'u18', season: 1, week: 1, age: 17, ovr: 65, tutorialDone: true, position: 'Attaccante', stats: {}, form: 70, morale: 70, fatigue: 10 });
const R = await page.evaluate(({ N, ROSSO }) => {
  const giro = (flag, pro, ovr) => { window.__CPM_NO_G989 = flag ? 1 : undefined;
    const U = pro ? CLUBS.filter(x => !x.isU18 && x.lg === 'Lega A') : U18_CLUBS; const c = pro ? U.find(x => x.p >= 60 && x.p <= 72) || U[0] : U[Math.floor(U.length / 2)]; const L = U.filter(x => x.id !== c.id);
    const pl = { name: 'Eroe', ovr, age: pro ? 22 : 17, position: 'Attaccante', proStatus: pro ? 'pro' : 'u18', archetype: null, form: 70, morale: 72, fatigue: 20, coachTrust: 60, club: c, season: 1, week: 10, standings: [], stats: {} };
    let g = 0, a = 0, co = 0, ris = ''; for (let i = 0; i < N; i++) { const o = L[i % L.length], wk = 1 + (i % 30);
      const sd = (standingsSeed(c.id, 1 + Math.floor(i / 30), wk) + (i % 30) * 31 + 1) >>> 0;
      const s = window.__CPM_simMatch(c, o, ovr, i % 2 === 0, sd, {}, { motore: true, giocatore: { ...pl, week: wk } });
      const ps = _pSimStats(s, ovr, '', seededRng((sd + 2) >>> 0)); g += ps.goals; a += ps.assists; if (ps.goals || ps.assists) co++; ris += s.homeScore + '-' + s.awayScore + ';'; }
    window.__CPM_NO_G989 = undefined; return { cp: c.p, g: g / N, a: a / N, co: co / N, ris }; };
  const P = ROSSO;
  return { o55: giro(P, false, 55), o65: giro(P, false, 65), o75: giro(P, false, 75), o65rif: giro(true, false, 65),
    proV: giro(false, true, 66), proR: giro(true, true, 66) };
}, { N, ROSSO });
await browser.close(); srv.close();
const f = x => x.toFixed(3); const err = [];
console.log(`club Primavera p${R.o65.cp} · N=${N} · braccio ${ROSSO ? 'ROSSO (curva di prima)' : 'VERDE'}`);
for (const k of ['o55', 'o65', 'o75']) console.log(`  OVR ${k.slice(1)}: gol ${f(R[k].g)} · assist ${f(R[k].a)} · coinvolto ${f(R[k].co)}`);
console.log(`  professionista OVR 66: gol ${f(R.proV.g)}/${f(R.proR.g)} · assist ${f(R.proV.a)}/${f(R.proR.a)} (attivo/spento)`);
if (errors.length) err.push('errori di pagina: ' + errors.join(' | '));
if (R.o65.ris !== R.o65rif.ris) err.push('i risultati delle partite sono cambiati');
if (R.proV.g !== R.proR.g || R.proV.a !== R.proR.a || R.proV.ris !== R.proR.ris) err.push('il professionista e\' cambiato');
{ if (!(R.o65.g >= 0.28 && R.o65.g <= 0.45)) err.push(`gol/gara OVR 65 ${f(R.o65.g)} fuori da [0,28 · 0,45]`);
  if (!(R.o65.a >= 0.15)) err.push(`assist/gara OVR 65 ${f(R.o65.a)} < 0,15`); if (!(R.o65.co <= 0.55)) err.push(`coinvolto OVR 65 ${f(R.o65.co)} > 55%`);
  if (!(R.o55.g >= 0.20)) err.push(`gol/gara OVR 55 ${f(R.o55.g)} < 0,20`); if (!(R.o75.g <= 0.65)) err.push(`gol/gara OVR 75 ${f(R.o75.g)} > 0,65`); }
console.log(err.length ? '❌ ROSSO — ' + err.join(' · ') : '✅ VERDE');
process.exit(err.length ? 1 : 0);
