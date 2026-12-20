// Guardiano giro 1081 (PO-1311): il viso del mister nell'ufficio non e' piu' «ustionato».
// Misura col metro di pelle-240 (misura-1043: resa della testa cotta contro il ritratto sugli stessi pixel) tre volti del mister:
// Conti (volto della foto di Antonio, il piu' scuro), Greco e Rossi. Verde: Conti <= 7,5 e media <= 7,5.
// Rosso (__CPM_NO_G1311, ufficio senza compensazione come prima): Conti >= 10 (misurato 12,1).
import { startServer, launchBrowser } from './lib/harness.mjs';
import { misuraScena, SCENE } from './misura-1043.mjs';
const NOMI = ['Mister Conti', 'Mister Greco', 'Mister Rossi'];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const out = {};
  for (const nome of (rosso ? ['Mister Conti'] : NOMI)) {
    const S = Object.assign({}, SCENE.find(s => s.k === 'ufficio'), { k: 'uff1311-' + (rosso ? 'rosso-' : '') + nome.replace(/\W/g, ''), props: { coachName: nome, tema: 'fiducia' } });
    const R = await misuraScena(b, port, S, { flag: rosso ? { __CPM_NO_G1311: 1 } : null });
    const v = (R.visi || []).find(x => x.reso532 && x.rif) || {};
    if (R.cottura && R.cottura.scaduta) throw new Error('cottura scaduta per ' + nome);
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
