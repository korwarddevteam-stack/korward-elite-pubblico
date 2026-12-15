#!/usr/bin/env node
/* [giro 1015 · PO-1204] GUARDIANO (node puro, niente browser): «Giocatore del mese».
   Estrae da src/05 premioMese1015 + scriviPremioMese1015 (+ popGain, hashStr vera) e verifica su 480 mesi (30 stagioni x 4 mesi x 4 profili):
   (1) tre candidati, uno solo e' l'eroe, rivali con nome e cognome diversi fra loro, percentuali intere che fanno 100;
   (2) esito deterministico (due chiamate = stesso risultato) e vittoria SOLO se l'eroe ha la percentuale piu' alta e almeno 2 gol;
   (3) un profilo da 3 gol / voto 7,2 vince fra il 10% e il 90% dei mesi (ne' regalato ne' impossibile);
   (4) la scrittura e' idempotente, la vittoria scrive premio + diario + card (non vista), la popolarita' passa dal freno popGain (a 85 sale al massimo di 1),
       la sconfitta scrive la sua riga (nessun premio, nessuna card);
   (5) cablaggio: i due percorsi della settimana in src/18 chiamano entrambi premioMese1015 + scriviPremioMese1015 e la card esiste.
   Rosso: CPM_NO_G1015=1 (= come prima: nessun candidato, nessuna card) deve uscire ≠0. */
import fs from 'node:fs'; import vm from 'node:vm';
const rd = (f) => fs.readFileSync(new URL('../../src/' + f, import.meta.url), 'utf8');
const s05 = rd('05-cronaca-stadi-formazioni.jsx'), s09 = rd('09-audio-scout-anagrafiche.jsx'), s18 = rd('18-career-app.jsx');
const take = (src, re, nome) => { const m = src.match(re); if (!m) { console.error('KO: ' + nome + ' non trovata'); process.exit(2); } return m[0]; };
const codice = [
  take(s09, /function hashStr\(s\)\{[^\n]*\n/, 'hashStr'),
  take(s05, /function _g993\(\)[\s\S]*?\nfunction popGain\(p,amt\)\{[\s\S]*?\n\}\n/, 'popGain'),
  take(s05, /function _g1015\(\)[\s\S]*?\nfunction scriviPremioMese1015\(q,wk,r\)\{[\s\S]*?\n\}\n/, 'premioMese1015'),
].join('\n');
const CLUBS = ['a', 'b', 'c', 'd', 'e', 'f'].map((x, i) => ({ id: 'c' + x, n: 'Club ' + x, a: 'C' + x.toUpperCase(), nat: '🇮🇹', p: 50 + i * 8 }));
const ctx = { window: process.env.CPM_NO_G1015 ? { __CPM_NO_G1015: true } : {}, Math, String, Array, Object, getLeagueClubs: () => CLUBS,
  NAME_BY_NAT: { '🇮🇹': { first: ['Marco', 'Luca', 'Paolo', 'Dario', 'Elia', 'Nico', 'Sergio'], last: ['Rossi', 'Bruni', 'Conti', 'Greco', 'Villa', 'Serra', 'Moro', 'Fiore'] } },
  clamp: (v, lo, hi) => Math.max(lo, Math.min(hi, v)), capDiary: (a) => a, TH: { goldText: '#fc0' } };
vm.createContext(ctx); vm.runInContext(codice + ';this.F={premioMese1015,scriviPremioMese1015};', ctx);
const { premioMese1015: calcola, scriviPremioMese1015: scrivi } = ctx.F;
let ko = 0; const err = (t) => { if (ko++ < 12) console.log('KO ' + t); };
const mh = (gol, voto) => Array.from({ length: 6 }, (_, i) => ({ goals: i < gol ? 1 : 0, rating: voto }));
const profili = { forte: [4, 7.6], medio: [3, 7.2], misto: [2, 6.8], debole: [0, 6.2] };
let vinti = 0, tot = 0;
for (let sn = 1; sn <= 30; sn++) for (const wk of [6, 12, 18, 24]) for (const [nome, [g, v]] of Object.entries(profili)) {
  const p = { name: 'Eroe Test', season: sn, club: CLUBS[(sn + wk) % 6], form: 75, popularity: 50, matchHistory: mh(g, v) };
  const r = calcola(p, wk, 'Mese'), r2 = calcola(p, wk, 'Mese');
  if (JSON.stringify(r) !== JSON.stringify(r2)) err(`non deterministico s${sn} w${wk} ${nome}`);
  if (!r.cand || r.cand.length !== 3) { err(`nessun terzetto di candidati (s${sn} w${wk} ${nome})`); continue; }
  const eroi = r.cand.filter((c) => c.eroe); if (eroi.length !== 1) err('l\'eroe deve essere uno solo');
  if (r.cand[1].n === r.cand[2].n || r.cand[1].n.split(' ').pop() === r.cand[2].n.split(' ').pop() || r.cand[1].n === r.cand[0].n) err(`nomi uguali: ${r.cand.map((c) => c.n)}`);
  if (r.cand.reduce((a, c) => a + c.pct, 0) !== 100 || r.cand.some((c) => !Number.isInteger(c.pct) || c.pct < 1)) err('le percentuali non fanno 100');
  const mx = Math.max(...r.cand.map((c) => c.pct));
  if (r.win && !(eroi[0].pct >= mx && r.g >= 2)) err(`vince senza essere davanti: s${sn} w${wk}`);
  if (!r.win && g >= 2 && eroi[0].pct > mx) err('davanti a tutti e con gol ma non vince');
  if (nome === 'medio') { tot++; if (r.win) vinti++; }
}
console.log(`profilo medio (3 gol, voto 7,2): vince ${vinti}/${tot}`);
if (tot && (vinti / tot < 0.10 || vinti / tot > 0.90)) err(`frequenza di vittoria fuori banda: ${vinti}/${tot}`);
// scrittura
let trovato = null;
for (let sn = 1; sn <= 30 && !trovato; sn++) { const p = { name: 'E', season: sn, club: CLUBS[0], form: 80, popularity: 85, morale: 60, matchHistory: mh(4, 7.8), log: [], diary: [], mvpMonthAwards: [] }; const r = calcola(p, 12, 'Novembre'); if (r.cand && r.win) trovato = { p, r }; }
if (!trovato) err('nessuna vittoria di prova trovata');
else { const { p, r } = trovato; const q = scrivi(p, 12, r);
  if (scrivi(q, 12, r) !== q) err('la scrittura non e\' idempotente');
  if (!(q.mvpMonthAwards.length === 1 && q.giocatoreMese1015.length === 1 && q.giocatoreMese1015[0].won && !q.giocatoreMese1015[0].visto)) err('vittoria scritta male (premio/card)');
  if (!(q.popularity - 85 <= 1 && q.popularity - 85 >= 0)) err(`popolarita' fuori dal freno: 85 -> ${q.popularity}`);
  if (q.morale <= 60) err('morale non salito'); if (!q.diary.length) err('niente diario'); }
let persa = null;
for (let sn = 1; sn <= 30 && !persa; sn++) { const p = { name: 'E', season: sn, club: CLUBS[0], form: 60, popularity: 50, morale: 60, matchHistory: mh(0, 6.0), log: [], diary: [], mvpMonthAwards: [] }; const r = calcola(p, 6, 'Ottobre'); if (r.cand && !r.win) persa = { p, r }; }
if (!persa) err('nessuna sconfitta di prova trovata');
else { const q = scrivi(persa.p, 6, persa.r); if (q.mvpMonthAwards.length !== 0 || q.giocatoreMese1015.length !== 1 || q.giocatoreMese1015[0].won || !q.giocatoreMese1015[0].visto || q.popularity !== 50) err('la sconfitta deve scrivere solo la sua riga'); }
// cablaggio
const n = (re) => (s18.match(re) || []).length;
if (n(/premioMese1015\(/g) < 2 || n(/scriviPremioMese1015\(/g) < 2) err('i due percorsi della settimana non chiamano entrambi premioMese1015/scriviPremioMese1015');
if (!/cpm="giocatore-mese1015"/.test(s18)) err('card del Giocatore del mese assente');
console.log(ko ? `ROSSO (${ko})` : 'VERDE giocatore-mese-1015'); process.exit(ko ? 1 : 0);
