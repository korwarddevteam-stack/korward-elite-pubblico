#!/usr/bin/env node
/* GUARDIANO premio-sorpresa-388 — giro 1138, PO-388, scelta PO 21/12 «Solo premi speciali».
   Fa girare generateSeasonAwards (la funzione vera) su N stagioni sintetiche e misura il premio a sorpresa del galà:
   (A) FREQUENZA: «ogni tanto» = fra il 20% e il 50% delle stagioni; tutti e quattro i tipi compaiono.
   (B) CREDIBILITA': il vincitore ha nome e club; se non e' l'eroe il suo nome sta nel roster VERO del suo club (generateTeamRoster) e il club
       sta nella classifica finale; mai l'eroe come premiato di un altro.
   (C) NESSUN PREMIO REGALATO: l'eroe vince solo «Miglior assistman» e solo se i suoi assist di lega battono quelli del rivale.
   (D) DETERMINISMO: la stessa stagione chiamata due volte da' lo stesso premio (il galà non cambia nomi al rientro).
   Verde: A,B,C,D tutti ok. Rosso (CPM_ROSSO=1 → __CPM_NO_G388): nessun premio speciale → (A) deve cadere.
   Eseguibile con: node premio-sorpresa-388.mjs   (CPM_N=<stagioni>, default 400) */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const N = parseInt(process.env.CPM_N || '400', 10);
const srv = await startServer(); const port = srv.address().port;
const browser = await launchBrowser(); const page = await browser.newPage();
await installCdnRoutes(page);
const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => typeof window.generateSeasonAwards === 'function' && typeof window.generateTeamRoster === 'function', null, { timeout: 90000 });
const v = await page.evaluate(({ rosso, n }) => {
  window.__CPM_NO_G388 = rosso ? 1 : 0;
  let s = 777; const r = () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  const ri = (a, b) => a + Math.floor(r() * (b - a + 1));
  const TOP = ['Lega A', 'Premier Division', 'Deutsche Liga', 'Ligue Nationale', 'Liga Ibérica'];
  const out = { n: 0, con: 0, kind: {}, senzaNome: 0, fuoriRoster: 0, fuoriClassifica: 0, eroeSuAltri: 0, regalati: 0, eroeVinti: 0, nonDet: 0, esempi: [] };
  for (let k = 0; k < n; k++) {
    const season = ri(1, 80), lg = TOP[ri(0, 4)];
    const clubs = CLUBS.filter(c => c && !c.isU18 && c.lg === lg).sort((a, b) => b.p - a.p);
    const hero = clubs[ri(0, Math.min(5, clubs.length - 1))];
    const st = [hero, ...clubs.filter(c => c.id !== hero.id)];
    const g = ri(5, 35), a = ri(2, 20);
    const mh = Array.from({ length: 34 }, (_, i) => ({ goals: (i < g % 34 ? 1 : 0) + Math.floor(g / 34), assists: (i < a % 34 ? 1 : 0) + Math.floor(a / 34) }));
    const p = { name: 'Eroe Prova', season, age: ri(17, 34), ovr: ri(70, 92), proStatus: 'pro', club: hero, goals: g, assists: a, matches: 34, matchHistory: mh,
      leagueRecordOverrides: {}, totalGoals: g * 3, cup: { champion: false }, euro: null };
    const aw = window.generateSeasonAwards(p, st); out.n++;
    const sp = aw.special; if (!sp) continue;
    out.con++; out.kind[sp.kind] = (out.kind[sp.kind] || 0) + 1;
    const w = sp.winner || {};
    if (!w.name || !w.club) { out.senzaNome++; continue; }
    if (sp.playerWins) {
      out.eroeVinti++;
      if (sp.kind !== 'assist' || !(w.assists > sp.rivalAssists || (w.assists === sp.rivalAssists && Array.isArray(sp.pari) && sp.pari.length))) { out.regalati++; if (out.esempi.length < 3) out.esempi.push(`regalo S.${season} ${sp.kind}`); }
    } else {
      if (w.name === p.name) out.eroeSuAltri++;
      const cl = st.find(c => c.n === w.club);
      if (!cl) out.fuoriClassifica++;
      else if (!window.generateTeamRoster(cl, season).some(x => x.name === w.name)) { out.fuoriRoster++; if (out.esempi.length < 3) out.esempi.push(`nome non nel roster: ${w.name} / ${w.club}`); }
    }
    const aw2 = window.generateSeasonAwards(p, st);
    if (!aw2.special || aw2.special.winner.name !== w.name || aw2.special.kind !== sp.kind) out.nonDet++;
  }
  return out;
}, { rosso: ROSSO, n: N });
await browser.close(); srv.close();
const q = v.con / v.n;
console.log(`braccio: ${ROSSO ? 'ROSSO (__CPM_NO_G388)' : 'VERDE'} · stagioni ${v.n} · con premio a sorpresa ${v.con} (${(100 * q).toFixed(1)}%) · tipi ${JSON.stringify(v.kind)}`);
console.log(`(B) senza nome/club ${v.senzaNome} · nome fuori dal roster ${v.fuoriRoster} · club fuori classifica ${v.fuoriClassifica} · eroe premiato come altro ${v.eroeSuAltri}`);
console.log(`(C) vittorie dell'eroe ${v.eroeVinti} · regalate ${v.regalati} · (D) non deterministici ${v.nonDet}`);
v.esempi.forEach(e => console.log('    · ' + e));
if (errs.length) console.log('errori pagina: ' + errs.slice(0, 3).join(' | '));
const A = q >= 0.2 && q <= 0.5 && Object.keys(v.kind).length === 4;
const ok = A && v.senzaNome === 0 && v.fuoriRoster === 0 && v.fuoriClassifica === 0 && v.eroeSuAltri === 0 && v.regalati === 0 && v.nonDet === 0 && !errs.length;
if (ROSSO) { console.log(!A ? 'ROSSO ATTESO: la frequenza cade' : 'ROSSO NON SEPARA'); process.exit(!A ? 0 : 1); }
console.log(ok ? 'VERDE' : 'ROSSO'); process.exit(ok ? 0 : 1);
