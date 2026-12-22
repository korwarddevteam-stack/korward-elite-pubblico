// Guardiano giro 1081 (PO-1311): il viso del mister nell'ufficio non e' piu' «ustionato».
// Misura col metro di pelle-240 (misura-1043: resa della testa cotta contro il ritratto sugli stessi pixel) tre volti del mister:
// Conti (volto della foto di Antonio, il piu' scuro), Greco e Rossi. Verde: Conti <= 7,5 e media <= 7,5.
// Rosso (__CPM_NO_G1311, ufficio senza compensazione come prima): Conti >= 10 (misurato 12,1).
// [giro 1198 · PO-1424] IL VOLTO DI PROVA SI CERCA PER RITRATTO, NON PER COGNOME. Col giro 1099 il volto della foto di Antonio (587, ritratto
// 136,84,54) e' uscito dallo staff e «Mister Conti» ha preso un altro volto (ritratto 108,73,48): il guardiano misurava un'altra faccia e
// segnava 8,5. Ora Conti si misura con __CPM_NO_G1099 (lo staff pesca come prima del 1099, quindi Conti torna al 587) e si controlla il
// RITRATTO: se non e' piu' 136,84,54 (entro 8 per canale) la misura e' «non giudicata», mai un verde. Misurato: verde 5,9 · rosso 12,4.
import { startServer, launchBrowser } from './lib/harness.mjs';
import { misuraScena, SCENE } from './misura-1043.mjs';
const NOMI = ['Mister Conti', 'Mister Greco', 'Mister Rossi'];
const PROVA = 'Mister Conti', RIT_PROVA = [136, 84, 54];/* [giro 1198] il volto 587 del PO-1311 */
const eRitProva = r => Array.isArray(r) && r.every((x, i) => Math.abs(x - RIT_PROVA[i]) <= 8);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const out = {};
  for (const nome of (rosso ? ['Mister Conti'] : NOMI)) {
    const S = Object.assign({}, SCENE.find(s => s.k === 'ufficio'), { k: 'uff1311-' + (rosso ? 'rosso-' : '') + nome.replace(/\W/g, ''), props: { coachName: nome, tema: 'fiducia' } });
    const fl = Object.assign({}, nome === PROVA ? { __CPM_NO_G1099: 1 } : {}, rosso ? { __CPM_NO_G1311: 1 } : {});
    const R = await misuraScena(b, port, S, { flag: Object.keys(fl).length ? fl : null });
    const v = (R.visi || []).find(x => x.reso532 && x.rif) || {};
    if (R.cottura && R.cottura.scaduta) throw new Error('cottura scaduta per ' + nome);
    if (nome === PROVA && !eRitProva(v.rif)) { console.log(`${rosso ? 'ROSSO' : 'verde'} NON GIUDICATO: il volto di prova non e' piu' quello del PO-1311 (ritratto ${v.rif}, atteso ${RIT_PROVA})`); out[nome] = null; continue; }
    out[nome] = v.dRit; console.log(`${rosso ? 'ROSSO' : 'verde'} ${nome}: resa ${v.reso532} ritratto ${v.rif} scarto ${v.dRit}`);
  }
  return out;
}
let ok = true;
try {
  const V = await braccio(false), vs = Object.values(V);
  const media = vs.reduce((a, x) => a + x, 0) / vs.length;
  if (vs.some(x => typeof x !== 'number')) { ok = false; console.log('verde NON GIUDICATO: manca una misura'); }
  else if (V['Mister Conti'] > 7.5 || media > 7.5) { ok = false; console.log(`verde ROSSO: Conti ${V['Mister Conti']} media ${media.toFixed(1)}`); }
  else console.log(`verde OK: Conti ${V['Mister Conti']} media ${media.toFixed(1)}`);
  if (process.env.CPM_PROVA_ROSSO) {
    const Rr = await braccio(true), c = Rr['Mister Conti'];
    if (typeof c !== 'number' || c < 10) { ok = false; console.log(`rosso NON SEPARA: Conti ${c}`); } else console.log(`rosso OK: Conti ${c}`);
  }
} catch (e) { ok = false; console.log('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'ufficio-1311: VERDE' : 'ufficio-1311: ROSSO'); process.exit(ok ? 0 : 1);
