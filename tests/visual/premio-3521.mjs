#!/usr/bin/env node
/* [giro 3521 · PO-3748] GUARDIANO dei suoni del premio — `npm run premio-3521` (verde e rosso insieme, meno di un minuto). Vuole dist-web fresca.
   Antonio 28/12: «i suoni e le musiche devono essere "droga" buona per il cervello». Eventi veri dell'AudioMgr, nello stesso ordine della partita.
   A. alla scelta NON suona niente (non anticipa l'esito); con l'esito la giocata riuscita suona la nota 1, poi 2, 3, 4 e si ricomincia da 1.
   B. un errore non suona e azzera; un gol subito azzera. C. il gol suona una volta sola il motivo intero, mai anche la nota. D. un gol annunciato che non arriva
   resta una giocata riuscita. E. il traguardo di carriera ha le campane. F. file nel registro, nostri, non scaricati all'avvio. Rosso __CPM_NO_G3521: nessun suono. */
import fs from 'node:fs'; import path from 'node:path';
import { sito, apriSito, sleep, ROOT } from './lib/audio-172.mjs';
async function braccio(rosso) {
  const { srv, url } = sito(), { b, p, errs } = await apriSito(url, { extra: rosso ? () => { window.__CPM_NO_G3521 = true; } : null });
  try {
    const R = await p.evaluate(async () => {
      const w = ms => new Promise(r => setTimeout(r, ms)), P = () => __CPM_PREMIO3521(), n = () => P().log.map(x => x[0]), R = { avvio: P().file.length };
      AudioMgr.event({ type: 'MatchStart' }); for (let i = 0; i < 60 && P().file.length < 5; i++) await w(200); R.file = P().file.length;
      const scelta = async (ok, key) => { const a = n().length; AudioMgr.event({ type: 'ActionResolved', ok, key, hlType: 'pass' }); await w(150); return n().length - a; };
      const esito = async () => { const a = n().length; AudioMgr.campo('contatto'); AudioMgr.campo('esito'); AudioMgr.campo('esito'); await w(60); return n().slice(a).join('+'); };
      R.presto = 0; R.fila = []; for (let i = 0; i < 5; i++) { R.presto += await scelta(true, 'chance'); R.fila.push(await esito()); }
      R.presto += await scelta(false, 'miss'); R.errore = await esito(); await scelta(true, 'recovery'); R.dopoErrore = await esito();
      await scelta(true, 'goal'); let a = n().length; R.golPrima = await esito(); AudioMgr.event({ type: 'GoalHero' }); await esito(); R.gol = n().slice(a).join('+'); await w(2700); R.golDopo = n().slice(a).join('+');
      await scelta(true, 'chance'); R.terza = await esito(); AudioMgr.event({ type: 'GoalAgainst' }); await scelta(true, 'chance'); R.dopoSubito = await esito();
      await scelta(true, 'assist'); await esito(); a = n().length; await w(2800); R.maiArrivato = n().slice(a).join('+');
      a = n().length; await w(1900); AudioMgr.momento('career.milestone'); await w(1500); R.traguardo = n().slice(a).join('+'); return R; });
    return { ...R, errs };
  } finally { await b.close(); srv.close(); }
}
const [v, r] = await Promise.all([braccio(false), braccio(true)]);
const G = {
  'A alla scelta silenzio': x => x.file === 5 && x.presto === 0,
  'A la fila sale 1-2-3-4 e ricomincia': x => x.fila.join() === 'riuscita-1,riuscita-2,riuscita-3,riuscita-4,riuscita-1',
  'B errore muto, poi si riparte da 1': x => x.errore === '' && x.dopoErrore === 'riuscita-1', 'B gol subito azzera': x => x.terza === 'riuscita-3' && x.dopoSubito === 'riuscita-1',
  'C il gol suona una volta sola': x => x.golPrima === '' && x.gol === 'gol' && x.golDopo === 'gol', 'D gol mai arrivato = giocata riuscita': x => x.maiArrivato === 'riuscita-2', 'E traguardo': x => x.traguardo === 'traguardo',
};
const st = []; for (const [n, f] of Object.entries(G)) { st.push([n, f(v)]); st.push([n + ' · il rosso si vede', !f(r)]); }
const reg = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/audio/LICENZE.json'), 'utf8')).altri, D = path.join(ROOT, 'assets/audio/sfx/premio'), F = fs.readdirSync(D);
st.push(['F registro, peso e niente all\'avvio', v.avvio === 0 && F.length === 12 && F.every(f => { const q = reg['sfx/premio/' + f]; return q && q.cc0 === true && q.generatore && q.byte[f.slice(-3)] === fs.statSync(path.join(D, f)).size; })]);
st.push(['pagine senza errori ' + [...v.errs, ...r.errs].join(), ![...v.errs, ...r.errs].length]);
console.log('verde ' + JSON.stringify(v)); console.log('rosso ' + JSON.stringify(r)); st.forEach(([n, o]) => console.log((o ? '✓ ' : '✗ ') + n)); const male = st.filter(x => !x[1]).length;
console.log(male ? `ROSSO premio-3521: ${male} su ${st.length}` : `VERDE premio-3521: ${st.length}/${st.length}`); process.exit(male ? 1 : 0);
