#!/usr/bin/env node
/* [giro 726 PO-968] GUARDIANO «il tiro del compagno fuori / sul palo / murato si vede in 3D». Dopo il passaggio arrivato dell'eroe, se il
   motore (giocaScena) decide che il tiro del compagno esce, prende il palo o viene murato, la scena lo deve mostrare cosi', non come una
   parata. Gira misura-726 con gli esiti PROVOCATI a rotazione (CPM_ESITO=giro: fuori, palo, murato), partite vere S12, semi 1234 e 99,
   pagina nuova per partita; braccio verde (gioco) e rosso (__CPM_NO_G726: l'esito non arriva alla scena, come prima del giro) in parallelo.
     verde: almeno 5 sprechi in scena e almeno uno per esito · tutti con l'esito arrivato alla scena · mostrati come deciso >= 85%;
     rosso: nessun esito arrivato alla scena e nessuno spreco mostrato come deciso (il difetto deve vedersi).
   [giro 1126] verde: anche TUTTI i tiri fuori oltre la linea di fondo · rosso1126 (__CPM_NO_G1126, solo fuori): almeno uno davanti alla linea.
   [giro 1238 PO-1465] rosso1126 spegne ANCHE __CPM_NO_G1165: dal giro 1165 il tiro largo prosegue oltre la linea da se' (velocita' fino al cartellone), quindi
   col solo __CPM_NO_G1126 il difetto non tornava piu' (misurato 22/12: 6 tiri fuori su 6 oltre la linea) e il braccio rosso diceva «il difetto non si vede».
   [giro 741 PO-981] verde: anche TUTTI i pali sul legno (fotogramma del contatto) · rosso741 (__CPM_NO_G741, solo pali): nessun palo sul legno.
   Misurato (giro 726): vedi docs/sviluppo/RAPPORTO-giro726.md.   Uso: node tiri-726.mjs [CPM_ARMI=verde,rosso] */
import { spawn } from 'node:child_process';
const ARMI = (process.env.CPM_ARMI || 'verde,rosso,rosso741').split(',');/* [giro 3031 PO-3258] rosso1126 non gira piu' da se': dal giro 1238 e' dichiarato non raggiungibile
   (il difetto vecchio non nasce piu'), quindi poteva bocciare solo per «pochi tiri in scena» dopo sette minuti di runner. Il verde giudica sempre tutti i tiri fuori. Si riaccende con CPM_ARMI. */
const corri = (arm, semi) => new Promise((res) => {
  const env = { ...process.env, CPM_ESITO: arm === 'rosso741' ? 'post' : arm === 'rosso1126' ? 'wide' : 'giro', CPM_SEMI: semi || process.env.CPM_SEMI || '1234,99', CPM_FLAG: arm === 'rosso' ? '__CPM_NO_G726' : arm === 'rosso741' ? '__CPM_NO_G741' : arm === 'rosso1126' ? '__CPM_NO_G1126,__CPM_NO_G1165,__CPM_NO_G1165B,__CPM_NO_G1165C' : '' };
  const p = spawn(process.execPath, [new URL('./misura-726.mjs', import.meta.url).pathname], { env }); let out = '', err = '';
  p.stdout.on('data', d => out += d); p.stderr.on('data', d => err += d); p.on('close', (c) => res({ arm, c, out, err }));
});
const g = [];
/* [giro 1238 PO-1465] I BRACCI GIRANO UNO ALLA VOLTA: su Actions (2 processori) i quattro in parallelo con due semi ciascuno non arrivavano mai a un tiro in scena
   entro il tetto di 420 s (corsa 51155356400: «provocati 7, in scena 0» in TUTTI i bracci; il 22/12 mattina «solo 1 tiri fuori»). Lezione muro-735:
   i guardiani lunghi in parallelo danno «non giudicato». CPM_PARALLELO=1 torna a prima. */
/* [giro 3132 PO-3359] IL VERDE CONTINUA FINCHE' NON HA VISTO ABBASTANZA. Con due semi sul runner i tiri del compagno in scena erano 3 (corsa
   52039952540), sotto il minimo di 5 e senza nemmeno un palo: «non giudicato» pur con tre su tre giusti. Se la copertura manca si giocano altri semi,
   uno alla volta (al piu' 4), e si somma: minimi e pavimenti non cambiano. */
const manca = R => R.sprechiInScena < 5 || ['wide', 'post', 'blocked'].some(e => R.perEsito[e].n < 1);
const somma = (a, b) => { if (typeof a === 'number' && typeof b === 'number') return a + b; if (Array.isArray(a)) return a.concat(b || []); if (a && typeof a === 'object') { const o = { ...a }; for (const k of Object.keys(b || {})) o[k] = k in o ? somma(o[k], b[k]) : b[k]; return o; } return a == null ? b : a; };
const riep = r => { const l = r.out.split('\n').find(x => x.startsWith('RIEPILOGO ')); return l ? JSON.parse(l.slice(10)) : null; };
async function corriArm(a) {
  const nr = x => x.out.split('\n').filter(l => /^  scena .*"v":"altro"/.test(l)), r = await corri(a); r.altro = nr(r); if (process.env.CPM_SEMI) return r;
  let R = riep(r); if (!R) return r;
  /* [giro 3823] anche i bracci rossi continuano finche' hanno visto abbastanza: sul runner 2 tiri su 3 e 0 pali su 3 (corsa 52667415963), «non giudicato» col verde giusto 5 su 5 */
  const pochi = { rosso: q => q.tiriInScena < 3, rosso741: q => q.perEsito.post.n < 3, rosso1126: q => q.perEsito.wide.n < 4 }[a] || manca;
  for (const sd of [2021, 7, 57, 311]) { if (!pochi(R)) break; const y = await corri(a, String(sd)); r.altro.push(...nr(y)); const q = riep(y); if (q) { R = somma(R, q); console.log('  ' + a + ': altro seme ' + sd + ' → sprechi con esito ' + R.sprechiInScena + ', tiri ' + R.tiriInScena); } }
  r.out = 'RIEPILOGO ' + JSON.stringify(R); return r;
}
const RIS = []; if (process.env.CPM_PARALLELO) RIS.push(...await Promise.all(ARMI.map(corriArm))); else for (const a of ARMI) RIS.push(await corriArm(a));
for (const r of RIS) {
  const riga = r.out.split('\n').find(l => l.startsWith('RIEPILOGO '));
  if (!riga) { g.push(r.arm + ': sonda senza riepilogo (uscita ' + r.c + ') ' + r.err.slice(-300)); continue; }
  const R = JSON.parse(riga.slice(10)); const pe = R.perEsito;
  if (r.arm === 'verde') for (const l of r.altro || []) console.log('  non riconosciuto' + l.slice(0, 1500));
  console.log(r.arm + ': provocati ' + R.provocati + ' · tiri del compagno in scena ' + R.tiriInScena + ' · senza esito ' + R.nessunEsito + ' · sprechi con esito ' + R.sprechiInScena + ' · mostrati come deciso ' + R.sprechiVisti + ' · per esito ' + JSON.stringify(pe) + ' · scena ' + JSON.stringify(R.scena));
  if (r.arm === 'verde') {
    if (R.sprechiInScena < 5 || ['wide', 'post', 'blocked'].some(e => pe[e].n < 1)) g.push('verde: copertura insufficiente (' + R.sprechiInScena + ' sprechi, servono 5 e uno per esito): non giudicato');
    else {
      if (R.nessunEsito > 0) g.push('verde: ' + R.nessunEsito + ' tiri del compagno senza esito in scena');
      if (R.sprechiVisti / R.sprechiInScena < 0.85) g.push('verde: mostrati come deciso ' + R.sprechiVisti + ' su ' + R.sprechiInScena + ' (pavimento 85%)');
      if (pe.post.visti < pe.post.n) g.push('verde: pali sul legno ' + pe.post.visti + ' su ' + pe.post.n + ' (giro 741: tutti)');
      if (R.oltreFondo && R.oltreFondo.oltre < R.oltreFondo.n) g.push('verde: tiri fuori oltre la linea di fondo ' + R.oltreFondo.oltre + ' su ' + R.oltreFondo.n + ' (giro 1126: tutti)');
    }
  } else if (r.arm === 'rosso1126') {/* [giro 1126] col freno di prima il tiro fuori da lontano si ferma davanti alla linea di fondo */
    const F = R.oltreFondo || { n: 0, oltre: 0 };
    if (F.n < 4) g.push('rosso1126: solo ' + F.n + ' tiri fuori in scena: non giudicato');
    else if (F.n - F.oltre < 1) console.log('  ! rosso1126 DICHIARATO NON RAGGIUNGIBILE (giro 1238): con i freni di prima (__CPM_NO_G1126 + 1165) tutti i ' + F.n + ' tiri fuori finiscono oltre la linea di fondo; il difetto vecchio (pallone fermo a x 48,22) non nasce piu con le correzioni successive. Il guardiano resta il verde (tutti oltre la linea).');
  } else if (r.arm === 'rosso741') {/* [giro 741] col pallone che si avvicina col freno di prima il rimbalzo parte davanti alla linea: nessun palo sul legno */
    if (pe.post.n < 3) g.push('rosso741: solo ' + pe.post.n + ' pali in scena: non giudicato');
    else if (pe.post.visti > 0) g.push('rosso741: il difetto non si vede (' + pe.post.visti + ' pali sul legno su ' + pe.post.n + ')');
  } else {
    if (R.tiriInScena < 3) g.push('rosso: solo ' + R.tiriInScena + ' tiri del compagno in scena: non giudicato');
    else if (R.sprechiVisti > 0 || R.nessunEsito < R.tiriInScena) g.push('rosso: il difetto non si vede (esiti arrivati ' + (R.tiriInScena - R.nessunEsito) + ', mostrati ' + R.sprechiVisti + ')');
  }
}
if (g.length) { console.log('❌ tiri-726'); g.forEach(x => console.log('  · ' + x)); process.exit(1); }
console.log('✅ tiri-726 (' + ARMI.join(' + ') + ')');
