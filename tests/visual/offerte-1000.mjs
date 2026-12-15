#!/usr/bin/env node
/* [giro 1000 · PO-1196] GUARDIANO (node puro): la matrice carriere riconosce il club di un'offerta anche con il nome reso
   in MAIUSCOLO dal CSS e anche se il riquadro arriva dopo la prima lettura. Fixture = testi VERI letti dal riquadro (giro 1000).
   Rosso: CPM_NO_G1000=1 (lettura di prima) deve uscire ≠0. */
import { offerClub, leggiOfferta, offertaInCoda } from '../codex/offerta-1000.mjs';
const clubs = [{ id: 'leo', n: 'FC Leonessa' }, { id: 'mec', n: 'FC Mechelen' }, { id: 'ros', n: 'FC Rotterdam Spangen' }, { id: 'roz', n: 'FC Rotterdam' }, { id: 'x', n: 'AS Corrente' }];
const casi = [
  ['LNS\nOFFERTA UFFICIALE\nFC LEONESSA\n🇮🇹 · Lega B\nOGGI', 'leo'],
  ['MEC\nOFFERTA UFFICIALE\nFC MECHELEN\n🇧🇪 · Liga Belga', 'mec'],
  ['RSP\nOFFERTA UFFICIALE\nFC ROTTERDAM SPANGEN\n🇳🇱 · Liga Oranje', 'ros'],   // il nome piu' lungo vince su «FC Rotterdam»
];
let ko = 0; const err = (t) => { ko++; console.log('KO ' + t); };
for (const [t, id] of casi) { const o = offerClub(t, clubs, 'x'); if (o?.id !== id) err(`club non riconosciuto in «${t.split('\n')[2]}» (atteso ${id}, letto ${o?.id})`); }
if (offerClub(casi[0][0], clubs, 'leo')) err('il club corrente non deve essere riconosciuto come offerente');
if (offerClub('nessun club qui', clubs, 'x')) err('testo senza club riconosciuto');
// riquadro che arriva in ritardo: vuoto per 3 letture, poi il testo
let n = 0; const page = { evaluate: async () => (++n > 3 ? casi[1][0] : '') };
const letto = await leggiOfferta(page, async () => {});
if (!offerClub(letto, clubs, 'x')) err(`riquadro in ritardo non letto (letture ${n})`);
// offerta in coda dietro un'intervista: riquadro assente, club dallo stato
const pq = { evaluate: async () => ({ club: { id: 'ros' } }) };
if ((await offertaInCoda(pq, clubs, 'x'))?.id !== 'ros') err('offerta in coda: club non letto dallo stato');
if (await offertaInCoda(pq, clubs, 'ros')) err('offerta in coda: il club corrente non e\' un offerente');
if (await offertaInCoda({ evaluate: async () => null }, clubs, 'x')) err('nessuna offerta: nessun club');
console.log(ko ? `ROSSO (${ko})` : 'VERDE offerte-1000'); process.exit(ko ? 1 : 0);
