/* [giro 1138 · PO-383] GUARDIANO «Bentornato» + cartolina di fine stagione. Verde: riaprendo dopo 3 giorni compare il riquadro con stagione, prossima partita
   e classifica (412 px, senza scroll orizzontale), si chiude; la stagione chiusa lascia la sua cartolina (gol/assist/presenze/trofei) nel salvataggio e nel
   Profilo; dopo meno di 2 giorni il riquadro NON compare. Rosso: CPM_NO_G383=1 (niente riquadro ne' cartolina). */
import { attendiSalvataggio543 } from './lib/attese-543.mjs';
import { apri, EROE } from './misura-309-sonda.mjs';
import { sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G383;
const U = { ...EROE, season: 5, week: 3, goals: 0, history: [{ season: 4, club: 'FC Augusta', clubId: 'aug', league: 'Deutsche Liga', goals: 17, assists: 6, matches: 33, ovr: 72 }],
  trophies: [{ season: 4, club: 'FC Augusta', league: 'Coppa', type: 'cup' }], diary: [{ season: 4, week: 30, type: 'milestone', headline: 'Doppietta nel derby' }],
  teammates: [{ name: 'Gabriele Rinaldi', archetype: 'amico', bond: 80 }],
  calendar: [{ matchday: 3, week: 3, opponentId: 'x', opponentName: 'Real Prova', isHome: true, played: false }],
  standings: [{ id: 'aug', n: 'FC Augusta', played: 2, pts: 6, gf: 5, ga: 1 }, { id: 'y', n: 'Altra Squadra', played: 2, pts: 3, gf: 2, ga: 2 }] };
const { page, browser, srv, errors } = await apri(U);
async function riapri(giorni) {
  await page.evaluate(({ g, r }) => { window.__CPM_V383 = 1; if (r) window.__CPM_NO_G383 = 1; localStorage.setItem('cpm-ultima-visita', String(Date.now() - g * 86400000)); }, { g: giorni, r: ROSSO });
  await page.addInitScript(({ g, r }) => { window.__CPM_V383 = 1; if (r) window.__CPM_NO_G383 = 1; if (!sessionStorage.getItem('v383')) { sessionStorage.setItem('v383', '1'); localStorage.setItem('cpm-ultima-visita', String(Date.now() - g * 86400000)); } }, { g: giorni, r: ROSSO });
  await page.reload({ waitUntil: 'load' }); await sleep(2500); await page.getByText(/^\s*continua/i).last().click().catch(() => {}); await sleep(3500);
}
await riapri(3);
const B = await page.evaluate(() => { const e = document.querySelector('[data-cpm="bentornato-383"]'); return { has: !!e, txt: e ? e.innerText : '', over: document.documentElement.scrollWidth > 412 }; });
if (!ROSSO && B.has) await page.screenshot({ path: process.env.CPM_SHOT || '/tmp/bentornato-383.png' });
await page.getByText(/riprendi da qui/i).last().click().catch(() => {}); await attendiSalvataggio543(page, { motivo: 'bentornato-383 r.21' });
const chiuso = await page.evaluate(() => !document.querySelector('[data-cpm="bentornato-383"]'));
const S = await page.evaluate(() => { try { const p = JSON.parse(localStorage.getItem('cpm-v3')).player; return (p.cartoline383 || []).map(c => ({ s: c.s, gol: c.gol, ast: c.ast, pres: c.pres, tr: c.trofei.length, mom: c.momento })); } catch (e) { return 'err'; } });
await page.getByText(/^\s*carriera\s*$/i).last().click().catch(() => {}); await sleep(1500);
const C = await page.evaluate(() => { const e = document.querySelector('[data-cpm="cartoline-383"]'); return { has: !!e, txt: e ? e.innerText.slice(0, 160) : '' }; });
// meno di 2 giorni: niente riquadro
await page.evaluate(() => { localStorage.setItem('cpm-ultima-visita', String(Date.now() - 3600000)); });
await page.reload({ waitUntil: 'load' }); await sleep(2500); await page.getByText(/^\s*continua/i).last().click().catch(() => {}); await sleep(3000);
const B1 = await page.evaluate(() => !!document.querySelector('[data-cpm="bentornato-383"]'));
await browser.close(); srv.close();
const err = [];
console.log(`braccio ${ROSSO ? 'ROSSO' : 'VERDE'} · riquadro ${JSON.stringify({ ...B, txt: B.txt.replace(/\s+/g, ' ').slice(0, 220) })} · chiuso ${chiuso} · cartoline ${JSON.stringify(S)} · profilo ${JSON.stringify(C)} · dopo 1h ${B1}`);
if (!B.has || !/Prossima partita: in (casa|trasferta) contro \S/.test(B.txt) || !/1° posto con 6 punti/.test(B.txt) || !/Stagione 5/.test(B.txt)) err.push('riquadro Bentornato assente o senza prossima partita/classifica/stagione');
if (B.over) err.push('scroll orizzontale a 412 px'); if (B.has && !chiuso) err.push('il riquadro non si chiude');
if (!Array.isArray(S) || S.length !== 1 || S[0].s !== 4 || S[0].gol !== 17 || S[0].ast !== 6 || S[0].pres !== 33 || S[0].tr !== 1 || S[0].mom !== 'Doppietta nel derby') err.push('cartolina della stagione 4 non salvata con numeri veri');
if (!C.has || !/Stagione 4/.test(C.txt)) err.push('cartolina assente dal Profilo');
if (B1) err.push('il riquadro compare anche dopo un\'ora');
if (errors.length) err.push('errori: ' + errors.join(' | '));
console.log(err.length ? '❌ ROSSO — ' + err.join(' · ') : '✅ VERDE'); process.exit(err.length ? 1 : 0);
