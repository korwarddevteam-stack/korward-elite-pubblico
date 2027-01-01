#!/usr/bin/env node
/* [giro 1014 · PO-1203] GUARDIANO (node puro, niente browser): «Il mister viene esonerato», versione completa.
   Estrae da src/08 nuovoMister1014 / presentazione1014 / esonero1014 / quota1014 (+ misterLibero215 e le liste vere) e verifica:
   (1) su 3.000 semi x 7 stili di partenza il nuovo mister ha uno stile di COACH_STYLES (con trustMod e desc suoi), mai lo stesso di prima,
       nome mai gia' usato in carriera, esito deterministico; tutti e 6 gli stili escono;
   (2) la presentazione: frase del suo stile col suo cognome, tre risposte con fiducia pos > neu > neg, tema d'ufficio esistente in src/16;
   (3) l'esonero: mister nuovo, rigo del cacciato nello storico (esonerato, numeri fino all'esonero), quota1014 li restituisce,
       il successore a fine stagione non li ricontra;
   (4) cablaggio in src/18: sackView usa nuovoMister1014 (nessuna lista «Difensivista/Motivatore»), il tasto chiama esonero1014 e apre
       il colloquio con presentazione1014, rollover e mister in carica sottraggono quota1014, lo storico dice «esonerato».
   Rosso: CPM_NO_G1014=1 (= come prima) deve uscire ≠0. */
import fs from 'node:fs'; import vm from 'node:vm';
const rd = (f) => fs.readFileSync(new URL('../../src/' + f, import.meta.url), 'utf8');
const s08 = rd('08-panchina-derby-meteo-cori.jsx'), s16 = rd('16-scene-3d-cerimonie.jsx'), s18 = rd('18-career-app.jsx');
const take = (src, re, nome) => { const m = src.match(re); if (!m) { console.error('KO: ' + nome + ' non trovata'); process.exit(2); } return m[0]; };
const codice = [
  take(s08, /const COACH_NAMES=\[[^\n]*\n/, 'COACH_NAMES'),
  take(s08, /const COACH_STYLES=\[[\s\S]*?\n\];\n/, 'COACH_STYLES'),
  take(s08, /function cognomiMister4030\(club,h\)[\s\S]*?\n(?=function misterUsati215)/, 'cognomiMister4030'),
  take(s08, /function misterUsati215\(p\)[^\n]*\n/, 'misterUsati215'),
  take(s08, /function misterLibero215\(nome,p,h(?:,club)?\)[^\n]*\n[^\n]*\n[^\n]*\n/, 'misterLibero215'),
  take(s08, /const _g1014=[\s\S]*?(?=function coachDiClub23)/, 'blocco 1014'),
].join('\n');
const ctx = { window: process.env.CPM_NO_G1014 ? { __CPM_NO_G1014: true } : {}, Math, String, Array, Object, Set, NAME_BY_NAT: { '🇮🇹': { last: ['Rossi', 'Bruni', 'Neri', 'Galli'] } } };
vm.createContext(ctx); vm.runInContext(codice + ';this.F={nuovoMister1014,presentazione1014,esonero1014,quota1014,COACH_STYLES};', ctx);
const { nuovoMister1014: nuovo, presentazione1014: pres, esonero1014: eson, quota1014: quota, COACH_STYLES: STILI } = ctx.F;
let ko = 0; const err = (t) => { if (ko++ < 12) console.log('KO ' + t); };
const nomiStili = STILI.map((c) => c.style), visti = new Set(); let prove = 0;
for (const vecchio of [...nomiStili, 'Difensivista']) for (let seed = 0; seed < 3000; seed++) {
  const p = { season: 3, coach: { name: 'Mister Rossi', style: vecchio }, coachHistory: [{ name: 'Mister Ferrari', season: 1 }, { name: 'Mister Rossi', season: 2 }] };
  const sd = (seed * 2654435761) | 0; const n = nuovo(p, sd), n2 = nuovo(p, sd); prove++;
  if (JSON.stringify(n) !== JSON.stringify(n2)) err('non deterministico');
  const cs = STILI.find((c) => c.style === n.style);
  if (!cs) { err(`stile «${n.style}» che non esiste in COACH_STYLES (seme ${sd})`); continue; }
  if (n.style === vecchio) err(`stesso stile del mister cacciato: ${vecchio}`);
  if (n.trustMod !== cs.trustMod || n.desc !== cs.desc) err('trustMod/desc non del suo stile');
  if (n.name === 'Mister Rossi' || n.name === 'Mister Ferrari') err(`nome gia' usato in carriera: ${n.name}`);
  visti.add(n.style);
}
if (visti.size !== nomiStili.length) err(`escono solo ${visti.size} stili su ${nomiStili.length}`);
console.log(`(1) ${prove} nuovi mister: stili usciti ${[...visti].join(', ')}`);
for (const st of nomiStili) {
  const d = pres({ name: 'Mister Colussi', style: st });
  if (!d.nuovo1014 || !/Colussi/.test(d.q) || /Mister Mister/.test(d.q)) err(`presentazione ${st} senza il cognome`);
  if (!(d.ef_pos.coachTrust > d.ef_neu.coachTrust && d.ef_neu.coachTrust > d.ef_neg.coachTrust)) err('le tre risposte non muovono la fiducia in ordine');
  if (!d.tone_pos || !d.tone_neu || !d.tone_neg) err('manca una risposta');
  if (!new RegExp('\\b' + d.ufficio + ':"').test(s16.match(/const UFFICIO862_TEMI=\{[^}]*\}/)[0])) err(`tema d'ufficio «${d.ufficio}» inesistente`);
}
const d1 = pres({ name: 'Mister Greco', style: 'Pressing' }), d2 = pres({ name: 'Mister Greco', style: 'Offensivo' });
if (d1.q === d2.q) err('la frase non cambia con lo stile');
console.log('(2) presentazione:', d1.q);
const p = { season: 4, week: 15, club: { n: 'Club A' }, goals: 5, assists: 2, matches: 14, ovr: 74, coachTrust: 39, coach: { name: 'Mister Rossi', style: 'Difensivo', trustMod: -5 }, coachHistory: [] };
const nv = nuovo(p, 12345); const q = { ...p, ...eson(p, nv) };
if (!q.coach || q.coach.name !== nv.name || q.coach.style !== nv.style) err('il mister non cambia');
const r = (q.coachHistory || [])[0];
if (!r || r.name !== 'Mister Rossi' || !r.esonerato1014 || r.goals !== 5 || r.assists !== 2 || r.season !== 4 || r.coachTrust !== 39) err('rigo del mister esonerato assente o sbagliato');
const qt = quota({ ...q, goals: 9, assists: 3 }); if (qt.goals !== 5 || qt.assists !== 2) err('quota1014 sbagliata');
if (quota({ ...q, season: 5 }).goals !== 0) err('quota1014 vale anche nella stagione dopo');
console.log(`(3) esonero: ${r ? r.name + ' esonerato con ' + r.goals + ' gol' : '—'} · al successore a fine stagione ${9 - qt.goals} gol su 9`);
const n = (re) => (s18.match(re) || []).length;
if (/"Difensivista","Offensivo","Bilanciato","Motivatore"/.test(s18)) err('sackView ha ancora la lista di stili a parte');
if (n(/nuovoMister1014\(p,seed\)/g) !== 1) err('sackView non usa nuovoMister1014');
if (n(/\.\.\.esonero1014\(p,/g) !== 1) err('il tasto della card non chiama esonero1014');
if (n(/setCoachModal\(\{dialogue:presentazione1014\(/g) !== 1) err('il tasto non apre la presentazione');
if (n(/quota1014\(p\)\.goals/g) < 1 || n(/quota1014\(player\)\.goals/g) < 1) err('rollover o mister in carica non sottraggono quota1014');
if (n(/esonerato1014\?" · esonerato"/g) !== 1) err('lo storico non dice «esonerato»');
if (n(/dialogue\.nuovo1014\?"👔 Il nuovo mister si presenta"/g) !== 1) err('il colloquio non ha la testata della presentazione');
console.log(ko ? `\n❌ esonero-1014 ROSSO (${ko})` : '\n✅ esonero-1014 VERDE');
process.exit(ko ? 1 : 0);
