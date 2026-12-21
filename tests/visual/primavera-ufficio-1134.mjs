/* [giro 1134 · PO-386] GUARDIANO: in Primavera la scheda Ufficio non e' vuota (classifica giovanile, primi traguardi, compagni) e il
   professionista non cambia. Rosso: CPM_NO_G1134=1 (la riga di prima: una frase sola). Verde: l'Ufficio ha data-cpm="ufficio-primavera-1134"
   con almeno 3 blocchi, il testo cita classifica+traguardi; nessun errore di pagina. */
import { apri } from './misura-309-sonda.mjs';
import { sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G1134;
const U = { name: 'Guardiano 1134', nation: 'Italia', avatarId: 0, proStatus: 'u18', season: 1, week: 6, age: 17, ovr: 62, tutorialDone: true, position: 'Attaccante', goals: 3, matches: 5, totalGoals: 3, totalMatches: 5,
  club: { id: 'napoli', n: 'FC Partenope Primavera', a: 'PRT', p: 76, c: '#38bdf8', c2: '#ffffff', nat: '🇮🇹', lg: 'Primavera 1', isU18: true } };
const { page, browser, srv, errors } = await apri(U);
const cons = []; page.on('console', m => { if (m.type() === 'error') cons.push(m.text().slice(0, 120)); });
if (ROSSO) await page.evaluate(() => { window.__CPM_NO_G1134 = 1; });
await sleep(1500);
await page.getByText(/^\s*continua/i).last().click(); await sleep(2500);
await page.getByText(/^\s*ufficio\s*$/i).last().click(); await sleep(1500);
const R = await page.evaluate(() => { const e = document.querySelector('[data-cpm="ufficio-primavera-1134"]'); return { has: !!e, blocchi: e ? e.children.length : 0, txt: e ? e.innerText : document.body.innerText.slice(0, 200) }; });
await browser.close(); srv.close();
const err = [];
console.log(`braccio ${ROSSO ? 'ROSSO' : 'VERDE'} · scheda piena: ${R.has} · blocchi ${R.blocchi}`);
if (!R.has) err.push('Ufficio in Primavera senza contenuti'); else { if (R.blocchi < 3) err.push('meno di 3 blocchi'); if (!/Classifica Primavera/i.test(R.txt) || !/primi traguardi/i.test(R.txt)) err.push('mancano classifica o traguardi'); }
if (errors.length || cons.length) err.push('errori: ' + errors.concat(cons).join(' | '));
console.log(err.length ? '❌ ROSSO — ' + err.join(' · ') : '✅ VERDE'); process.exit(err.length ? 1 : 0);
