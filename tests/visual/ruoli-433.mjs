#!/usr/bin/env node
/* [giro ruoli-433 · Antonio 02/01/2027 «Sì, controlla» sui titolari fuori ruolo nella Rosa] GUARDIANO ruoli-433.
   Due difetti misurati sulla rosa del club (generateTeamRoster, src/09) e sul suo disegno (rosterRows, src/13):
   A · nel 4-3-3 il «Difensore» dello slot 1 sta in partita sulla fascia (y 12) e il «Terzino» dello slot 3 in mezzo (y 62);
   B · la riga del campo disegnato segue l'ordine degli slot: nel 4-3-3 il centravanti (slot 10, in partita al centro) finiva a destra.
   Per OGNI club e OGNI modulo, stagioni 1-6, si confronta il disegno e il ruolo coi posti veri della partita (sagoma112 'mpH'):
   · ogni riga disegnata va da sinistra a destra nell'ordine dei posti in partita (y crescente);
   · nella linea difensiva a 4 o 5 i due esterni sono Terzini e quelli in mezzo Difensori;
   · i numeri di maglia sono IDENTICI a quelli del braccio rosso (nessuno cambia numero per la correzione).
   Bracci: VERDE deve passare; ROSSO window.__CPM_NO_RUOLI433 (comportamento 7.999.866) deve essere bocciato. «Non giudicato» = rosso.
   Uso: cd tests/visual && node ruoli-433.mjs */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { salva, apri } from './misura-199.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';

async function misura(browser, port, rosso) {
  const a = await apri(browser, port, salva({}), rosso ? ['__CPM_NO_RUOLI433'] : []);
  try {
    const R = await a.page.evaluate(() => {
      const out = { rose: 0, righe: 0, fuoriOrdine: 0, ruoliSbagliati: 0, moduli: {}, es: [], numeri: {} };
      const clubs = (typeof CLUBS !== 'undefined' ? CLUBS : []).filter(c => c && !c.isU18 && !/-nt$/.test(String(c.id || '')));
      for (const c of clubs) {
        const mod = moduloClub(c), sag = sagoma112(mod, 'mpH');
        for (let s = 1; s <= 6; s++) {
          const ros = generateTeamRoster(c, s); if (!Array.isArray(ros) || ros.length < 11) continue;
          out.rose++; out.moduli[mod] = (out.moduli[mod] || 0) + 1;
          out.numeri[c.id + '|' + s] = ros.map(q => q && q.num).join(',');
          const xi = ros.slice(0, 11).map((q, i) => ({ ...q, _slot: i }));
          for (const riga of rosterRows(xi)) {
            out.righe++;
            const ys = riga.map(q => sag[q._slot] ? sag[q._slot].y : 50);
            for (let k = 1; k < ys.length; k++) if (ys[k] < ys[k - 1]) { out.fuoriOrdine++; if (out.es.length < 6) out.es.push(`${c.n} ${mod}: riga ${riga.map(q => q.role).join('/')} disegnata fuori dai posti`); break; }
          }
          const dif = xi.filter(q => q._slot >= 1 && sag[q._slot].x <= 20);
          if (dif.length >= 4) {
            const ord = dif.slice().sort((p, q) => sag[p._slot].y - sag[q._slot].y);
            ord.forEach((q, k) => { const est = k === 0 || k === ord.length - 1, ok = est ? /terzino/i.test(q.role) : /difensore/i.test(q.role);
              if (!ok) { out.ruoliSbagliati++; if (out.es.length < 6) out.es.push(`${c.n} ${mod}: «${q.role}» a y ${sag[q._slot].y}`); } });
          }
        }
      }
      return out;
    });
    R.errori = a.errors;
    return R;
  } finally { await a.page.close().catch(() => {}); }
}

const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
let esito = 1;
try {
  const V = await misura(browser, port, false), X = await misura(browser, port, true);
  const chiavi = Object.keys(V.numeri), numDiversi = chiavi.filter(k => V.numeri[k] !== X.numeri[k]).length;
  const giud = V.rose >= 200 && X.rose === V.rose && Object.keys(V.moduli).length === 5 && !V.errori.length && !X.errori.length;
  const okV = giud && V.fuoriOrdine === 0 && V.ruoliSbagliati === 0 && numDiversi === 0;
  const bocciatoX = giud && (X.fuoriOrdine > 0 || X.ruoliSbagliati > 0);
  console.log(`moduli: ${JSON.stringify(V.moduli)} · ${V.rose} rose · ${V.righe} righe`);
  console.log(`VERDE: righe fuori posto ${V.fuoriOrdine} · ruoli fuori posto ${V.ruoliSbagliati} · rose con numeri cambiati ${numDiversi}/${chiavi.length}${V.es.length ? ' · ' + V.es.join(' | ') : ''}${V.errori.length ? ' · errori ' + V.errori.join(' / ') : ''}`);
  console.log(`ROSSO (__CPM_NO_RUOLI433): righe fuori posto ${X.fuoriOrdine} · ruoli fuori posto ${X.ruoliSbagliati}${X.es.length ? ' · es. ' + X.es.slice(0, 3).join(' | ') : ''}`);
  if (!giud) console.log('❌ ruoli-433 · NON GIUDICATO (rose o moduli insufficienti, o errori di pagina)');
  else if (okV && bocciatoX) { esito = 0; console.log('✅ ruoli-433 · verde: ogni riga nell\'ordine dei posti di partita, terzini sulle fasce, numeri invariati · rosso: il difetto si vede'); }
  else console.log(`❌ ruoli-433 · verde ${okV ? 'ok' : 'BOCCIATO'} · rosso ${bocciatoX ? 'bocciato (giusto)' : 'NON bocciato'}`);
} finally { await browser.close().catch(() => {}); srv.close && srv.close(); }
process.exit(esito);
