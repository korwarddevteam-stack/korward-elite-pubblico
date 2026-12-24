#!/usr/bin/env node
/* [giro 1913 · PO-2140] GUARDIANO: SEMI CHE CAMBIANO FRA LE STAGIONI (meteo, stile del mister di prima, controfferta).
   Le tre correzioni sono ACCESE (VARIO1913 in src/08) per scelta di Antonio, schede del 24/12 12:38. Il guardiano misura le due
   strade con window.__CPM_G1913 ("nessuno" = come prima, "tutto" = mescolato) e giudica:
   - di partenza = strada accesa (meteo, stili e si'/no identici);
   - acceso: meteo con lo stesso tempo dell'anno prima sotto il 30% (prima 83%), pioggia fra 6% e 16%; stile del mister
     di prima con almeno 4 stili diversi in 10 stagioni; controfferta con si' e no che cambiano fra le stagioni (almeno 6
     club su 10 con entrambi) e quota del si' entro 12 punti da quella di prima (soglia 0,62 invariata; misurato 43% -> 47%).
   Meteo: 3 club x stagioni 2..11 x 38 settimane. CPM_ROSSO=1 giudica la strada spenta come se fosse quella accesa (deve uscire rosso). */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apriRitiro, SAVE489 } from './misura-489.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const b = await launchBrowser(); const { ctx, page } = await apriRitiro(b, srv.address().port, {}, { viewport: { width: 384, height: 758 } });
const misura = (modo) => page.evaluate(([base, modo]) => {
  window.__CPM_G1913 = modo;
  const clubs = [base, { ...base, id: 'milan' }, { ...base, id: 'arsenal' }];
  let n = 0, pioggia = 0, uguale = 0, conf = 0; const pr = {}, firma = [];
  for (const c of clubs) for (let sn = 2; sn <= 11; sn++) for (let wk = 1; wk <= 38; wk++) {
    const w = meteoSede775(c, c, wk, sn, oraSettimana775(wk, sn), false); firma.push(w.id);
    n++; if (/rain|drizzle/.test(w.id)) pioggia++;
    const k = c.id + '|' + wk; if (pr[k] !== undefined) { conf++; if (pr[k] === w.id) uguale++; } pr[k] = w.id; }
  const stili = new Set(), fs = [];
  for (let sn = 1; sn <= 10; sn++) { const m = misterPrima912({ ...window.__CPM_P1913, season: sn }); stili.add(m.style); fs.push(m.style); }
  const cl = ['milan', 'arsenal', 'realmadrid', 'juventus', 'psg', 'inter', 'chelsea', 'bayern', 'ajax', 'porto']; let misti = 0, si = 0, tot = 0; const fc = [];
  for (const id of cl) { let a = ''; for (let sn = 1; sn <= 10; sn++) { const v = seededRng((Math.abs(_seme1913('contro', hashStr(id + '|counter|' + sn))) >>> 0) || 1)() < 0.62; a += v ? 'S' : 'n'; tot++; if (v) si++; } fc.push(a); if (/S/.test(a) && /n/.test(a)) misti++; }
  delete window.__CPM_G1913;
  return { gare: n, pioggia: +(100 * pioggia / n).toFixed(1), stessoAnnoPrima: +(100 * uguale / conf).toFixed(1), stili: stili.size, sì: +(100 * si / tot).toFixed(0), clubMisti: misti, firma: firma.join(',') + '|' + fs.join(',') + '|' + fc.join(',') };
}, [SAVE489.player.club, modo]);
await page.evaluate((p) => { window.__CPM_P1913 = p; }, SAVE489.player);
const prima = await misura('nessuno'), dflt = await misura(undefined), acceso = await misura('tutto');
const st = (o) => `stesso tempo dell'anno prima ${o.stessoAnnoPrima}% · pioggia ${o.pioggia}% · stili mister ${o.stili}/10 · controfferta sì ${o.sì}% · club con sì e no ${o.clubMisti}/10`;
console.log('spento  ', st(prima)); console.log('acceso  ', st(acceso));
const g = ROSSO ? prima : acceso; const errori = [];
/* scelte di Antonio: meteo e mister ACCESI (24/12 12:38); controfferta accesa (12:38, seconda scheda) */
const parti = (o) => o.firma.split('|');
const [dM, dS, dC] = parti(dflt), [aM, aS, aC] = parti(acceso);
if (!ROSSO && dM !== aM) errori.push('di partenza il meteo non e\' quello vario scelto da Antonio');
if (!ROSSO && dS !== aS) errori.push('di partenza lo stile del mister di prima non e\' quello vario scelto da Antonio');
if (!ROSSO && dC !== aC) errori.push('di partenza la controfferta non e\' quella variabile scelta da Antonio');
if (!(g.stessoAnnoPrima < 30)) errori.push(`meteo: stesso tempo dell'anno prima ${g.stessoAnnoPrima}% (>= 30)`);
if (!(g.pioggia >= 6 && g.pioggia <= 16)) errori.push(`meteo: pioggia ${g.pioggia}% fuori da 6-16`);
if (!(g.stili >= 4)) errori.push(`mister di prima: ${g.stili} stili in 10 stagioni (< 4)`);
if (!(g.clubMisti >= 6)) errori.push(`controfferta: solo ${g.clubMisti}/10 club cambiano risposta`);
if (!ROSSO && Math.abs(g.sì - prima.sì) > 12) errori.push(`controfferta: sì ${g.sì}% contro ${prima.sì}% di prima (la quota deve restare quella)`);
await ctx.close(); await b.close(); srv.close();
console.log(errori.length ? '❌ ' + errori.join(' · ') : '✅ verde') ; console.log(`braccio ${ROSSO ? 'ROSSO (strada spenta giudicata come accesa)' : 'verde'}`);
/* braccio rosso: deve trovare i difetti di prima, altrimenti il guardiano non guarda */
if (ROSSO) { console.log(errori.length ? 'rosso visto: il guardiano guarda' : '❌ rosso NON visto'); process.exit(errori.length ? 0 : 1); }
process.exit(errori.length ? 1 : 0);
