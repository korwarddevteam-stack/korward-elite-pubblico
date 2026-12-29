#!/usr/bin/env node
/* [giro 1502 PO-1742] GUARDIANO «il colpo di testa fuori esce di poco anche col portiere uscito».
   fuori-1165 vedeva su gi7 («Stacco sul primo palo») il pallone fermo a 4-6 m dal palo solo col banco carico. MISURATO: non e' il carico,
   e' DOVE STA IL PORTIERE quando l'eroe sceglie. Sul banco senza attesa il portiere e' ancora sulla linea (0-1 giri del pressing di scena);
   in partita vera, dove la scena si legge per qualche secondo, la scena lo porta a x 93 logico (5,5 u fuori). Da li' il colpo di testa gli
   passa a quota 2,63-2,70, sul filo della soglia di quota della portata, e il tiro fuori cercava un punto «non ambiguo» a 3,4-7,5 m dal palo.
   Per ogni tiro (pagina nuova, esito «fuori» provocato, scelta dopo 4 giri del pressing di scena: tiro() di misura-367 con tempoScena/giri):
     verde: tre tiri su tre giudicati, bersaglio sotto il tetto del giro 367 (testimone __CPM_TIRI367 oltre:0) e, dopo l'uscita, mai piu'
            di 3,2 m dal palo (la soglia di fuori-1165);
     rosso (__CPM_NO_G1502): il difetto si rivede, oltre il tetto e oltre 3,2 m in almeno due tiri su tre.
   Uso: CPM_CHROME=… node testa-fuori-1502.mjs [CPM_SOLO=verde|rosso] [CPM_N=3] */
import { startServer } from './lib/harness.mjs';
import { tiro, misura } from './misura-367.mjs';
const BRACCI = process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso'];
const N = +(process.env.CPM_N || 3);
const sc = { gi: '7', ai: '0', fam: 'testa' };
const srv = await startServer(); const port = srv.address().port;
const esiti = {}; const righe = [];
await Promise.all(BRACCI.map(async br => {
  const L = [];
  for (let k = 0; k < N; k++) {
    const opz = { bandiera: br === 'rosso' ? '__CPM_NO_G1502' : null, tempoScena: true, prima: 0.3, giri: 4, no1621: br === 'rosso', y1502: -0.3 };/* [giro 3760] il giro 1621 (sotto il tetto il punto piu' lontano dal portiere) copriva da solo il difetto: nel rosso si spegne anche lui. Nei due bracci il pallone passa a quota 2,65 col portiere a 5,5 u dalla linea, dov'era alla misura (oggi al colpo e' gia' rientrato) */
    let o = await tiro(null, port, sc, opz); if (o.skip && /^errore/.test(o.skip)) o = await tiro(null, port, sc, opz);
    const m = o.skip ? { nonGiud: o.skip } : misura(o); const w = o.w367 || {};
    if (!o.skip && (!o.w367 || !o.sc680 || o.sc680.giri < 4)) m.nonGiud = 'testimone del tiro o giri del pressing mancanti';
    if (m.dopoLato != null && m.linea) m.dopoLato = +Math.max(0, m.dopoLato - m.linea).toFixed(2);/* [giro 3697] dal giro 1165 il pallone prosegue dietro la linea: su un colpo obliquo quella strada (fino a 2,1 m) non e' larghezza del colpo */
    L.push({ m, w, gk: o.sc680 && o.sc680.gk });
  }
  esiti[br] = L;
  for (const { m, w, gk } of L) righe.push(`  ${br.padEnd(5)} gi7 testa ` + (m.nonGiud ? 'NON GIUDICATO: ' + m.nonGiud : `portiere ${gk ? gk.x + ';' + gk.y : '?'} · bersaglio z ${w.z} (tetto ${w.tetto} m, oltre ${w.oltre}) · dopo l'uscita fino a ${m.dopoLato} m dal palo`));
}));
srv.close();
console.log(righe.sort().join('\n'));
const giud = L => L.filter(r => !r.m.nonGiud && r.m.dopoLato != null);
let ok = true; const msg = [];
if (esiti.verde) { const g = giud(esiti.verde); const ko = g.filter(r => r.w.oltre !== 0 || r.m.dopoLato > 3.2);
  const v = g.length === N && ko.length === 0; ok = ok && v;
  msg.push(`VERDE ${v ? 'ok' : 'KO'}: ${g.length - ko.length} tiri su ${g.length} sotto il tetto e entro 3,2 m dal palo, ${N - g.length} non giudicati`); }
if (esiti.rosso) { const g = giud(esiti.rosso); const visto = g.filter(r => r.w.oltre === 1 && r.m.dopoLato > 3.2).length;
  const v = g.length === N && visto >= Math.min(2, N); ok = ok && v;
  msg.push(`ROSSO ${v ? 'ok' : 'KO'}: largo oltre il tetto e oltre 3,2 m in ${visto} tiri su ${g.length}, ${N - g.length} non giudicati`); }
console.log('\n' + msg.join('\n'));
console.log(ok ? '✅ testa-fuori-1502 VERDE (verde col verde, rosso col rosso): il colpo di testa fuori esce di poco anche col portiere uscito.' : '❌ testa-fuori-1502 ROSSO');
process.exit(ok ? 0 : 1);
