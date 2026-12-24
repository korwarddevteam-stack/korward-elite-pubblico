#!/usr/bin/env node
/* [giro 1913 · PO-2140] SONDA (non guardiano): METEO FRA LE STAGIONI. meteoSede775 (src/08) sceglie il tempo con hashStr(club+settimana+stagione)
   %10000: per la stessa settimana il numero cambia di pochi millesimi da un anno all'altro. Misura su 3 club, stagioni 2..11, settimane 1..38:
   quota di gare con pioggia (pioggerella + pioggia), con nebbia, e quota di gare con lo STESSO tempo della stessa settimana dell'anno prima;
   «oggi» = funzione vera, «mescolato» = stessa funzione col seme passato da _mix32 (hashStr sostituito solo per quella chiamata). */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apriRitiro, SAVE489 } from './misura-489.mjs';
const srv = await startServer(); const b = await launchBrowser(); const { ctx, page } = await apriRitiro(b, srv.address().port, {}, { viewport: { width: 384, height: 758 } });
const out = await page.evaluate((base) => {
  const clubs = [base, { ...base, id: 'milan', n: 'Milano', nat: '🇮🇹' }, { ...base, id: 'arsenal', n: 'Londra', nat: '🏴' }];
  const orig = window.hashStr; const giro = (mix) => { let n = 0, pioggia = 0, nebbia = 0, uguale = 0, conf = 0; const pr = {};
    for (const c of clubs) for (let sn = 2; sn <= 11; sn++) for (let wk = 1; wk <= 38; wk++) {
      const key = ((c && c.id) || 'x') + wk + sn; if (mix) window.hashStr = (s) => s === key ? _mix32(orig(s)) : orig(s);
      let w; try { w = meteoSede775(c, c, wk, sn, oraSettimana775(wk, sn), false); } finally { window.hashStr = orig; }
      n++; if (/rain|drizzle/.test(w.id)) pioggia++; if (/fog|mist/.test(w.id)) nebbia++;
      const k = c.id + '|' + wk; if (pr[k] !== undefined) { conf++; if (pr[k] === w.id) uguale++; } pr[k] = w.id; }
    return { gare: n, pioggia: +(100 * pioggia / n).toFixed(1), nebbia: +(100 * nebbia / n).toFixed(1), stessoTempoAnnoPrima: +(100 * uguale / conf).toFixed(1) }; };
  return { oggi: giro(false), mescolato: giro(true) }; }, SAVE489.player.club);
console.log('oggi     ', JSON.stringify(out.oggi)); console.log('mescolato', JSON.stringify(out.mescolato));
await ctx.close(); await b.close(); srv.close();
