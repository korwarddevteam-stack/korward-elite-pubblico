/* [giro 2986 · PO-3213, Antonio 26/12 17:56 e 18:01 «dopo le azioni 2D le vedo, però viene sovrapposto con la schermata rossa e verde»] FRA DUE MOMENTI SI VEDE
   IL CAMPO, POI SUBITO LA SCENA. Partita vera di campionato, corpi 3D e teatro accesi, processore a metà, nei salienti e nella partita sul campo 2D.
   VERDE: a ogni passaggio (A) zero attesa coi colori del club fra campo e scena; (B) campo scoperto almeno 2,4 s; (C) dalla scena d'apertura non si torna al
   nero (non giudicato se la scena non e' pronta entro il tetto di 12 s);
   (D) [2986b] col pallone provocato fermo a 5,5 u dall'eroe (succede a tratti da solo) nessuna attesa arriva al tetto di 12 s e il testo sulla scena sta sotto 5 s. ROSSO --rosso (__CPM_NO_G2986): A e B cadono. ROSSO --rosso-b (__CPM_NO_G2986B): D cade. */
import { corsa } from './misura-2986.mjs';
const ROSSO = process.argv.includes('--rosso'), ROSSOB = process.argv.includes('--rosso-b'), cad = {}, cade = (k, t) => { (cad[k] = cad[k] || []).push(t); };
/* [giro 3089] D gira coi corpi semplici: il pallone fermo non dipende dai corpi e sul runner di GitHub i corpi 3D lasciavano 17-23 fotogrammi in 12 s,
   mentre alla scena pronta ne servono 20-32 (misurato sul banco). Un'attesa al tetto si giudica da 40 fotogrammi in su; nessuna attesa giudicata = non giudicato. */
if (!ROSSO) try { const r = await corsa({ rossoB: ROSSOB, modo: 'salienti', cpu: 1, momenti: 2, lontano: 5.5, glb: false }), P = r.pass.filter(p => p.ap); r.errori.forEach(e => cade('errori', 'lontano: ' + e)); if (r.tiene.length < 2) cade('non giudicato', `lontano: ${r.tiene.length} attese`);
  console.log(`  pallone a 5,5 u: attese ${JSON.stringify(r.tiene.map(t => [t.attesa, t.pronta, t.quadri]))} · testo sulla scena ${P.map(p => p.apertura).join(' ')} ms`);
  if (!r.tiene.some(t => t.pronta || t.quadri >= 40)) cade('non giudicato', 'lontano: macchina troppo lenta, nessuna attesa con 40 fotogrammi');
  r.tiene.forEach((t, i) => { if (!t.pronta && t.quadri >= 40) cade('D', `attesa ${i + 1} fino al tetto, ${t.attesa} ms`); }); P.slice(1).forEach(p => { if (p.apertura > 5000) cade('D', `testo sulla scena ${p.apertura} ms`); });
} catch (e) { cade('errori', 'lontano: ' + String(e.message).slice(0, 160)); }
if (!ROSSOB) await Promise.all((ROSSO ? ['salienti'] : ['salienti', '2d']).map(async modo => { try {
  const r = await corsa({ rosso: ROSSO, modo, cpu: 2, momenti: 2 }), P = r.pass.filter(p => p.ap); r.errori.forEach(e => cade('errori', modo + ': ' + e)); if (P.length < 2) cade('non giudicato', `${modo}: ${P.length} passaggi`);
  if (r.tiene.length) console.log(`  ${modo} tenute: ${JSON.stringify(r.tiene)}`);
  for (const [i, p] of P.entries()) { const id = `${modo} ${p.m0}'-${p.m1}'`; console.log(`  ${id}: campo ${p.campo} ms · colori ${p.colori} · nero ${p.nero}\n      ${p.seq.join(' | ')}`); if (p.colori > 0) cade('A', `${id}: ${p.colori} ms di schermata coi colori`); if (p.campo < 2400) cade('B', `${id}: campo visto ${p.campo} ms`); if ((r.tiene[i] || {}).pronta !== false && /a:scena \d+ \| a:nero/.test(p.seq.join(' | '))) cade('C', id + ': scena, poi nero'); }
} catch (e) { cade('errori', modo + ': ' + String(e.message).slice(0, 160)); } }));
for (const k in cad) console.log(`  ${k}: ${cad[k].join(' · ')}`); const ok = ROSSO ? !cad.errori && !cad['non giudicato'] && cad.A && cad.B : ROSSOB ? !cad.errori && !cad['non giudicato'] && !cad.A && cad.D : !Object.keys(cad).length;
console.log(ok ? `✅ PASS campo-2986 ${ROSSO ? 'ROSSO: A e B cadono come devono' : ROSSOB ? 'ROSSO B: D cade come deve' : 'VERDE: fra due momenti si vede il campo, poi subito la scena'}` : `❌ FAIL campo-2986 ${ROSSO ? 'ROSSO' : ROSSOB ? 'ROSSO B' : 'VERDE'}`); process.exit(ok ? 0 : 1);
