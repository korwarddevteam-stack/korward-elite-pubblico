#!/usr/bin/env node
/* [giro 3516 · PO-3743] GUARDIANO della musica che segue la fine — `npm run fine-3516` (verde e rosso insieme, ~1 minuto e mezzo).
   Carriera vera sul salvataggio di prova, audio acceso:
   A. fine stagione: primo, promosso o in Europa = la musica di festa; a meta' classifica = il tema quieto; retrocesso = il brano grintoso, senza sigla (giro 3518: niente musica triste).
      L'esito della musica e' quello scritto sulla schermata.
   B. titolo vinto: fanfara e tema della vittoria, poi silenzio alla chiusura.
   C. ritiro: lo stadio, gli applausi e il tema dell'addio.
   Il rosso (__CPM_NO_G3516) deve fallire in ogni riga: stessa festa per tutti, titolo e ritiro muti. Cio' che non si riesce a provocare = rosso. */
import { apriCarriera166, sleep } from './lib/partita-166.mjs';
const CASI = [['primo', 'Lega A', 0, 'festa', /CAMPIONE/], ['Europa', 'Lega A', 3, 'festa', /IN EUROPA/i], ['meta', 'Lega A', 9, 'cosi', /Fine stagione/i], ['ultimo', 'Lega A', 17, 'giu', /RETROCESSIONE/], ['promosso', 'Lega B', 1, 'festa', /PROMOZIONE/], ['metaB', 'Lega B', 9, 'cosi', /Fine stagione/i]];
const VUOLE = { festa: x => x.cer === 'finestagione' && !x.tema, cosi: x => !x.cer && x.tema === 'sfida' && x.suona, giu: x => !x.cer && x.tema === 'sconfitta' && x.suona && !x.sigle.includes('season.relegation') };
async function braccio(rosso) {
  const { page: p, b, srv, errs } = await apriCarriera166({ glb: false, init: { __CPM_AUDIO402: true, ...(rosso ? { __CPM_NO_G3516: true } : {}) }, vel: '2', patch: { week: 6, weekLived: 6 } }), R = { fine: {}, errs };
  await p.mouse.click(4, 4); R.pronto = await p.waitForFunction(() => { const s = window.__CPM_AUDIO172 && __CPM_AUDIO172(); return s && s.ready; }, null, { timeout: 30000 }).then(() => true).catch(() => false);
  const leggi = () => p.evaluate(() => { const t = __CPM_TEMA2696(); return { tema: t.ora, suona: t.suona, cer: __CPM_FINE3516().cer, sigle: __CPM_MOMENTI3514().log.map(x => Array.isArray(x) ? x[0] : typeof x === 'string' ? x : x.k) }; });
  await sleep(1500);
  await p.evaluate(() => { __CPM_CAREER.dismiss(); __CPM_CAREER.festa251('league'); }); await sleep(rosso ? 2500 : 4000); R.titolo = { ...(await leggi()), vista: await p.evaluate(() => /CAMPIONI!/.test(document.body.innerText)) };
  await p.evaluate(() => { const D = document.querySelector('[data-cpm="festeggia251"]'); if (D) D.click(); }); await sleep(2500); R.titoloChiuso = (await leggi()).tema;
  for (const [k, lg, pos] of CASI) {
    await p.evaluate(async ([lg, pos]) => { const lega = CLUBS.filter(x => !x.isU18 && x.lg === lg).map(x => ({ id: x.id, n: x.n, a: x.a, p: x.p, c: x.c, c2: x.c2, nat: x.nat, lg: x.lg })), me = lega[0], al = lega.slice(1);
      const st = [...al.slice(0, pos), me, ...al.slice(pos)].map((x, i) => ({ ...x, pts: 90 - 4 * i, played: 34, wins: 25 - i, draws: 0, losses: i, gf: 60 - i, ga: 20, gd: 40 - i }));
      __CPM_CAREER.patch({ club: me, standings: st, euro: null, cup: null, proStatus: 'pro', loan: null, retireAnnounced: null }); await new Promise(r => setTimeout(r, 1200)); __CPM_CAREER.apriFine302('stagione'); }, [lg, pos]);
    await sleep(3500); if (pos === 0) { await p.evaluate(() => { const c = [...document.querySelectorAll('button')].find(x => /Continua/.test(x.textContent)); if (c) c.click(); }); await sleep(1200); }
    R.fine[k] = { ...(await leggi()), scritta: await p.evaluate(() => document.body.innerText.slice(0, 2500)) };
  }
  await p.evaluate(() => { window.__ap = __CPM_AUDIO149().plays['crowd.applause'] || 0; __CPM_CAREER.apriFine302('carriera'); }); await sleep(6500);
  R.ritiro = { ...(await leggi()), amb: await p.evaluate(() => __CPM_REGIA3493().amb.aperti), applausi: await p.evaluate(() => (__CPM_AUDIO149().plays['crowd.applause'] || 0) - window.__ap) };
  await b.close(); srv.close(); return R;
}
const [v, r] = await Promise.all([braccio(false), braccio(true)]), st = [];
for (const [k, , , e, re] of CASI) { st.push([`A ${k}: musica «${e}», come dice la schermata`, VUOLE[e](v.fine[k]) && re.test(v.fine[k].scritta)]); if (e !== 'festa') st.push([`A ${k} · il rosso si vede`, !VUOLE[e](r.fine[k])]); }
const T = x => x.titolo.vista && x.titolo.tema === 'vittoria' && x.titolo.sigle.includes('career.trophy') && !x.titoloChiuso, C = x => x.ritiro.tema === 'addio' && x.ritiro.suona && x.ritiro.amb.includes('stadio') && x.ritiro.applausi >= 1;
st.push(['B titolo vinto: fanfara, tema, silenzio alla chiusura', T(v)], ['B · il rosso si vede', r.titolo.vista && !T(r)], ['C ritiro: stadio, applausi e tema', C(v)], ['C · il rosso si vede', !C(r)], ['audio pronto, pagine senza errori ' + [...v.errs, ...r.errs].join(), v.pronto && r.pronto && ![...v.errs, ...r.errs].length]);
for (const x of [v, r]) for (const k in x.fine) x.fine[k].scritta = (x.fine[k].scritta.match(/CAMPIONE!|IN EUROPA|PROMOZIONE|RETROCESSIONE|Fine stagione/i) || [''])[0];
console.log('MISURE dopo  ' + JSON.stringify(v)); console.log('MISURE prima ' + JSON.stringify(r)); st.forEach(([n, o]) => console.log((o ? '✓ ' : '✗ ') + n));
const male = st.filter(x => !x[1]).length; console.log(male ? `ROSSO fine-3516: ${male} su ${st.length}` : `VERDE fine-3516: ${st.length}/${st.length}`); process.exit(male ? 1 : 0);
