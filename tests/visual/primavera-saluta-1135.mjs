/* [giro 1135 · PO-422] GUARDIANO: «La Primavera saluta» (solo testo e foto). Verde: salutoPrimavera1135 dai compagni veri produce >=2 messaggi
   coi nomi della rosa; i due punti di passaggio a pro (promozione e trasferimento) scrivono primaveraSaluta1135; il Profilo di un eroe che lo
   porta mostra la card con testi e figurine. Rosso: CPM_NO_G1135=1 (card assente). */
import { attendiEvento543 } from './lib/attese-543.mjs';
import { readFileSync } from 'node:fs';
import { apri } from './misura-309-sonda.mjs';
import { sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G1135;
const html = readFileSync(new URL('../../CARRIER-MANAGER-AV.html', import.meta.url), 'utf8');
const siti = html.split('primaveraSaluta1135:salutoPrimavera1135(p)').length - 1;
const TM = [{ name: 'Gabriele Rinaldi', archetype: 'amico', bond: 60 }, { name: 'Matteo Raimondi', archetype: 'conflittuale', bond: 40 }, { name: 'Gianluca Esposito', archetype: 'capitano', bond: 50 }];
const U = { name: 'Eroe Saluto', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 2, week: 3, age: 18, ovr: 66, tutorialDone: true, position: 'Attaccante', teammates: TM,
  club: { id: 'aug', n: 'FC Augusta', a: 'AGS', p: 66, c: '#16a34a', c2: '#ffffff', nat: '🇩🇪', lg: 'Deutsche Liga' }, contract: { duration: 3, wage: 3000, expiresAtSeason: 4 },
  primaveraSaluta1135: { season: 1, club: 'FC Partenope Primavera', mates: TM.map(t => t.name), msgs: [] } };
const { page, browser, srv, errors } = await apri(U);
const cons = []; page.on('console', m => { if (m.type() === 'error') cons.push(m.text().slice(0, 120)); });
const S = await page.evaluate((TM) => salutoPrimavera1135({ season: 1, club: { n: 'FC Partenope Primavera', id: 'n' }, teammates: TM }), TM);
await page.evaluate(([S, r]) => { window.__S = S; if (r) window.__CPM_NO_G1135 = 1; }, [S, ROSSO]);
await attendiEvento543(page, () => { const r = document.getElementById('root'); return !!(r && r.children.length > 0); }, { motivo: 'primavera-saluta-1135 r.18: pagina montata' });
// sostituisce il salvataggio col saluto vero e ricarica
await page.evaluate(S => { const o = JSON.parse(localStorage.getItem('cpm-v3')); o.player.primaveraSaluta1135 = S; localStorage.setItem('cpm-v3', JSON.stringify(o)); }, S);
await page.getByText(/^\s*continua/i).last().click(); await sleep(2500);
await page.getByText(/^\s*carriera\s*$/i).last().click(); await sleep(1500);
const R = await page.evaluate(() => { const e = document.querySelector('[data-cpm="primavera-saluta-1135"]'); return { has: !!e, txt: e ? e.innerText : '', img: e ? e.querySelectorAll('img,svg,canvas').length : 0 }; });
await browser.close(); srv.close();
const err = [];
console.log(`braccio ${ROSSO ? 'ROSSO' : 'VERDE'} · messaggi ${S.msgs.length} · punti di passaggio ${siti} · card ${R.has} (immagini ${R.img})`);
if (S.msgs.length < 2 || !S.msgs.every(m => TM.some(t => t.name === m.name))) err.push('messaggi mancanti o con nomi non della rosa');
if (siti !== 2) err.push(`punti di passaggio a pro con il saluto: ${siti} invece di 2`);
if (!R.has) err.push('card «La Primavera ti saluta» assente dal Profilo'); else { if (!/Primavera ti saluta/i.test(R.txt) || !/Gabriele Rinaldi/.test(R.txt)) err.push('testi della card incompleti'); if (R.img < 3) err.push('foto di squadra senza figurine'); }
if (errors.length || cons.length) err.push('errori: ' + errors.concat(cons).join(' | '));
console.log(err.length ? '❌ ROSSO — ' + err.join(' · ') : '✅ VERDE'); process.exit(err.length ? 1 : 0);
