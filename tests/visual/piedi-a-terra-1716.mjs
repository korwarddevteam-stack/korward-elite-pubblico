#!/usr/bin/env node
/* [giro 1716 · PO-1943] GUARDIANO: nelle scene fuori partita le suole stanno sul pavimento. Metro: piedi-1716.mjs (vertici veri delle scarpe
   contro il pavimento sotto, orologio a passi, 6 s per scena). Per ogni corpo in piedi o seduto coi piedi a terra la quota mediana della suola
   sta fra -2,5 e +4,5 cm. Il corpo coi piedi per aria sul lettino (oltre 20 cm) non si giudica. Punta della scarpa: la trama delle gambe
   della tuta ha la zona scarpa che comprende i triangoli dell'osso ball_ (texel del testimone `mano`, almeno il 15% piu' del rosso).
   Rosso __CPM_NO_G1716: almeno 4 scene su 5 sotto -5 cm. Zero corpi misurati = rosso. */
import { misura } from './piedi-1716.mjs';
import { startServer, launchBrowser } from './lib/harness.mjs';
const SC = ['infermeria', 'bordocampo', 'spogliatoio', 'firma', 'ufficio'], srv = await startServer(), b = await launchBrowser(), R = { verde: {}, rosso: {} };
const lav = []; for (const br of ['verde', 'rosso']) for (const s of SC) lav.push([br, s]);
await Promise.all([0, 1, 2].map(async () => { while (lav.length) { const [br, s] = lav.shift(); const m = await misura(b, srv.address().port, s, { sec: 6, flag: br === 'rosso' ? ['__CPM_NO_G1716', '__CPM_NO_G1744', '__CPM_NO_G2049'] : []/* [25/12] i giri 1744 (piede raddrizzato nella clip) e 2049 (scarpa col piano dell'orlo) curano gli stessi due difetti: il rosso spegne anche loro */, eti: '-g1716' + br }); R[br][s] = { q: m.corpi.filter(c => c.aria && c.aria[1] < 0.2).map(c => c.aria[1]), scarpa: m.scarpa, pe: m.r.pe.length }; } }));
await b.close(); srv.close(); let ok = true, giu = 0; const no = t => { ok = false; console.log('  ✗ ' + t); };
for (const s of SC) { const v = R.verde[s], r = R.rosso[s]; console.log(`${s}: verde suole ${v.q.join(' ')} m · scarpa ${v.scarpa} · rosso ${r.q.join(' ')} m · scarpa ${r.scarpa}`);
  if (!v.q.length || !r.q.length) no(`${s}: nessun corpo misurato`); if (v.pe) no(`${s}: errori di pagina ${v.pe}`); for (const q of v.q) if (q < -0.025 || q > 0.045) no(`${s}: suola a ${q} m dal pavimento`); if (r.q.some(q => q < -0.05)) giu++; if (!(v.scarpa > r.scarpa * 1.15)) no(`${s}: punta della scarpa non dipinta (${v.scarpa} contro ${r.scarpa} del rosso)`); }
if (giu < 4) no(`il rosso affonda solo in ${giu} scene su ${SC.length}`);
console.log(`piedi-a-terra-1716: ${ok ? 'PASS' : 'ROSSO'} (verde ${ok ? 'VERDE' : 'no'} · rosso affonda in ${giu}/${SC.length})`); process.exit(ok ? 0 : 1);
