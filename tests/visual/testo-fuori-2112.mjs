#!/usr/bin/env node
/* [giro highlights credibili 21/12, numero dal treno] GUARDIANO «il tiro fuori si racconta da dove esce».
   Il 3D fa uscire il tiro fuori dell'eroe sempre di LATO (bersaglio oltre il palo, src/12 giri 223/367/393/746); la riga dell'esito
   pescava «Sopra la traversa» una volta su tre (partita vera al tramonto, 66': pallone basso a fianco del palo, riga «traversa»).
   Per ogni scena: tiro forzato «fuori» (misura-367, corpi accesi, pagina nuova), uscita del pallone misurata sulle mesh e riga a schermo.
     verde: almeno 6 tiri giudicati, nessuna riga «traversa» su un tiro passato sotto la traversa, e almeno 1 riga «a lato» (il secondo posto
            del sorteggio e' stato pescato: senza, il guardiano non ha guardato niente).
     rosso (__CPM_NO_G2112B, righe di prima): almeno 1 riga «traversa» su un tiro passato sotto la traversa.
   Uso: node testo-fuori-2112.mjs  (CPM_ARMI=verde,rosso · CPM_SCENE=gi:ai:fam,… · CPM_PAR=3) */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer } = await import('./lib/harness.mjs');
const { tiro, misura } = await import('./misura-367.mjs');
/* gi8 e gi169: il sorteggio pesca la seconda riga (misurato col rosso su 23 scene di misura-367: 2 «traversa», 23 tiri su 23 sotto la traversa); le altre: famiglie diverse per il controllo del lato */
const SC = (process.env.CPM_SCENE || '8:0:tiro-da-fuori,169:1:pallonetto,11:0:tiro-da-fuori,165:0:tiro-potenza,62:1:di-prima,3:0:a-giro,1:0:volee,7:0:testa').split(',').map(s => { const [gi, ai, fam] = s.split(':'); return { gi, ai, fam }; });
const ARMI = (process.env.CPM_ARMI || 'verde,rosso').split(','), PAR = +(process.env.CPM_PAR || 3);
const srv = await startServer(); const port = srv.address().port;
const lavori = []; for (const arm of ARMI) for (const sc of SC) lavori.push({ arm, sc });
const ris = []; let nx = 0;
await Promise.all(Array.from({ length: PAR }, async () => { while (nx < lavori.length) { const L = lavori[nx++];
  const opz = { bandiera: L.arm === 'rosso' ? '__CPM_NO_G2112B' : null };
  let o = await tiro(null, port, L.sc, opz); if (o.skip && /^errore/.test(o.skip)) o = await tiro(null, port, L.sc, opz);
  const m = misura(o); const t = (o.testo || []).join(' | ');
  const trav = /traversa/i.test(t), lato = /a lato del palo/i.test(t);
  ris.push({ arm: L.arm, sc: L.sc, m, t, trav, lato });
  console.log(`  ${L.arm.padEnd(5)} gi${L.sc.gi} a${L.sc.ai} ${L.sc.fam.padEnd(15)} ` + (m.nonGiud ? 'NON GIUDICATO: ' + m.nonGiud : m.nonLinea ? 'non arriva alla linea' : `lato ${m.lato} sopra ${m.sopra}`) + ` · «${t.slice(0, 70)}»`);
} }));
srv.close();
const g = [];
for (const arm of ARMI) {
  const R = ris.filter(r => r.arm === arm && !r.m.nonGiud && r.t);
  const sotto = R.filter(r => r.m.sopra === 0 || r.m.nonLinea);
  const travSotto = sotto.filter(r => r.trav).length, lati = R.filter(r => r.lato).length;
  const sopraMai = R.filter(r => r.m.sopra > 0).length;
  console.log(`${arm}: giudicati ${R.length} · passati sotto la traversa ${sotto.length} · sopra ${sopraMai} · riga «traversa» su tiro basso ${travSotto} · riga «a lato» ${lati}`);
  if (arm === 'verde') {
    if (R.length < 6) g.push(`verde: solo ${R.length} tiri giudicati (servono 6): non giudicato`);
    else { if (travSotto > 0) g.push(`verde: ${travSotto} righe «traversa» su tiri passati sotto la traversa`);
      if (lati < 1) g.push('verde: nessuna riga «a lato»: il secondo posto del sorteggio non e\' stato pescato, non giudicato'); }
  } else {
    if (R.length < 6) g.push(`rosso: solo ${R.length} tiri giudicati: non giudicato`);
    else if (travSotto < 1) g.push('rosso: il difetto non si vede (nessuna riga «traversa» su tiro basso)');
  }
}
if (g.length) { console.log('❌ testo-fuori-2112'); g.forEach(x => console.log('  · ' + x)); process.exit(1); }
console.log('✅ testo-fuori-2112 (' + ARMI.join(' + ') + ')');
