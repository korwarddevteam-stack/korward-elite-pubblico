/* [giro 3190 · Antonio 27/12 «Occhio ai balzelli grafici in basso durante la partita 2D, la schermata si muove troppo»] LA PARTE BASSA STA FERMA.
   Partita vera di campionato al telefono (384x758 a testo normale, 360x640 col testo grande, 375x812 col testo del telefono al 200% [giro 3192]): a ogni fotogramma del gioco sul campo 2D si leggono
   campo (anche dove comincia l'erba), fascia della telecronaca, inizio del testo, tasto «Salienti» e striscia in basso.
   VERDE: nessuno si sposta o cambia altezza di piu' di 1 px, la telecronaca non sta mai sopra il campo, il testo sta dentro la sua fascia.
   ROSSO --rosso (__CPM_NO_G3190): il riquadro si muove e copre il campo. Meno di 8 righe diverse = non giudicato. Tempi: nessuno. */
import { corsa } from './misura-3190.mjs';
const ROSSO = process.argv.includes('--rosso'), cad = {}, cade = (k, t) => { (cad[k] = cad[k] || []).push(t); };
const FERMI = ['vista3d-box', 'campo2d', '#tela', '#porta', 'com661', 'salienti476', 'striscia', 'striscia918', 'linguette918', 'voto-barra'], FINE = +(process.env.CPM_MIN || 50)/* fino a dopo l'intervallo */;
await Promise.all([[[384, 758], null], [[360, 640], '30'], [[375, 812], null, 200]].map(async ([vp, testo, scala]) => { const id = `${vp.join('x')} testo ${scala ? scala + '%' : testo || 0}`; try {
  const r = await corsa({ vp, testo, scala, rosso: ROSSO, no3192: ROSSO, fine: FINE }); r.errori.forEach(e => cade('errori', `${id}: ${e}`)); if (r.err) cade('errori', `${id}: ${r.err}`);
  if (r.testi.length < 8 || r.q < 200 || !(r.att > 10)) cade('non giudicato', `${id}: ${r.testi.length} righe, ${r.q} fotogrammi, ${r.att | 0} col campo in vista mentre si prepara la scena`);
  const mossi = {}; for (const e of r.ev) if (e.c === 'muove' && FERMI.includes(e.k) && !(e.k === '#porta' && e.r[0] - e.d[0] === 0)/* prima misura del campo */) { const s = mossi[e.k] = mossi[e.k] || { n: 0, max: 0 }; s.n++; s.max = Math.max(s.max, Math.abs(e.d[0]), Math.abs(e.d[1])); }
  /* il testo: conta solo l'inizio, le righe in piu' stanno sotto */
  const su = r.ev.filter(e => e.c === 'muove' && e.k === 'com661-testo' && Math.abs(e.d[0]) > 1).length; if (su) mossi['inizio del testo'] = { n: su, max: Math.max(...r.ev.filter(e => e.k === 'com661-testo' && e.d).map(e => Math.abs(e.d[0]))) };
  console.log(`  ${id}: ${r.testi.length} righe in ${r.minuto} minuti, ${r.q} fotogrammi (${r.att | 0} all'apertura dei momenti) · spostamenti ${JSON.stringify(mossi)} · telecronaca sul campo ${r.sopra} fotogrammi · testo fuori dalla fascia ${r.fuori}`);
  for (const [k, s] of Object.entries(mossi)) cade('A', `${id}: ${k} si muove ${s.n} volte, fino a ${s.max} px`); if (r.sopra) cade('B', `${id}: telecronaca sopra il campo in ${r.sopra} fotogrammi`); if (r.fuori) cade('C', `${id}: testo tagliato in ${r.fuori} fotogrammi`);
} catch (e) { cade('errori', id + ': ' + String(e.message).slice(0, 160)); } }));
for (const k in cad) console.log(`  ${k}: ${cad[k].join(' · ')}`);
const ok = ROSSO ? !cad.errori && !cad['non giudicato'] && cad.A && cad.B : !Object.keys(cad).length;
console.log(ok ? `✅ PASS fermo-3190 ${ROSSO ? 'ROSSO: A e B cadono come devono' : 'VERDE: la parte bassa della partita 2D sta ferma'}` : `❌ FAIL fermo-3190 ${ROSSO ? 'ROSSO' : 'VERDE'}`); process.exit(ok ? 0 : 1);
