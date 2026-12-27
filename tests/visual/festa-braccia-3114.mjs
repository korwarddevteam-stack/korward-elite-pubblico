/* [giro 3114 · PO-3341] GUARDIANO: alla festa nello spogliatoio braccia e mani dei compagni hanno il colore del loro viso, non bianco-rosa.
   Teste gia' pronte (come in gioco dal 3013), colore reso di viso, mani e avambracci dalla camera vera (metro del giro 1879), mediana per persona e poi fra le persone.
   VERDE <= 8. ROSSO (__CPM_NO_G3114) >= 11. Meno di tre compagni in vista = non giudicato = rosso. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
import { CONTA, dE } from './viso-braccia-1879.mjs';
/* l'ordine decide chi sta davanti: e' quello delle foto del rapporto */
const FILA = ['Davide Conti', 'Matteo Sala', 'Kofi Mensah', 'Paolo Greco', 'Sadio Silva', 'Marco Bassi', 'Nicola Testa', 'Enrico Villa', 'Luca Ferri', 'Simone Leone'];
const mediana = a => [...a].sort((x, y) => x - y)[a.length >> 1];
const s = await startServer(), b = await launchBrowser(), er = [];
const braccio = async rosso => {
  const r = await apri(b, s.address().port, 'festa', { dsf: 2, props: { compagni: FILA.map((name, j) => ({ name, num: j + 2 })), eroe: 'Andrea Riva', mister: { name: 'Carlo Bruni', style: 'Offensivo' } }, sec: 7, prepara: [...FILA, 'Andrea Riva', 'Carlo Bruni'], flag: rosso ? ['__CPM_NO_G3114'] : [], conta: CONTA([50, 70, 90, 110, 130, 150, 170, 190]) });
  const M = {}, nome = rosso ? 'rosso' : 'verde';
  for (const [, chi, mano, avb, viso] of (r.g1878 || { c: [] }).c) if (viso && chi.startsWith('compagno')) for (const x of [mano, avb]) if (x) (M[chi] = M[chi] || []).push(dE(x, viso));
  const d = Object.values(M).map(mediana), v = mediana(d);
  if (d.length < 3) er.push(nome + ' non giudicato (' + d.length + ' compagni)'); else if (rosso ? v < 11 : v > 8) er.push(nome + ' ' + v);
  return nome + ': viso/braccia ' + v + ' (' + Object.entries(M).map(([k, a]) => k.slice(9).split(' #')[0] + ' ' + mediana(a)).join(', ') + ')';
};
console.log((await Promise.all([braccio(false), braccio(true)])).join('\n'));
await b.close(); s.close();
console.log(er.length ? '❌ festa-braccia-3114: ' + er.join(' · ') : '✅ festa-braccia-3114: alla festa braccia e viso hanno la stessa carnagione (rosso confermato)');
process.exitCode = er.length ? 1 : 0;
