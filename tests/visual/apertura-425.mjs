/* [giro 1138 · PO-425] GUARDIANO «Apertura in due velocita'». Verde: a inizio stagione, aprendo la settimana compare la scelta Veloce/Completa; «Veloce» mostra
   in UNA schermata (412 px, senza scroll orizzontale) le scelte automatizzabili coi loro valori e «Avvia la stagione» le chiude tutte (ritiro, mercato, maglia,
   presentazione, conferenza equilibrata); «Completa» riporta al percorso di prima, un passo alla volta. Rosso: CPM_NO_G425=1 (nessuna scelta: sempre completa). */
import { attendiSalvataggio543 } from './lib/attese-543.mjs';
import { apri, EROE } from './misura-309-sonda.mjs';
import { sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G425, ROSSO86 = !!process.env.CPM_NO_G3086;
const U = { ...EROE, season: 2, week: 1, age: 20, jerseyNum: 9, campDone: false, injured: false,
  history: [{ season: 1, club: 'FC Augusta', clubId: 'aug', goals: 8, assists: 3, matches: 30, ovr: 66 }] };
async function parti(modo) {
  const { page, browser, srv, errors } = await apri(U);
  await page.evaluate(([r, d]) => { window.__CPM_V425 = 1; if (r) window.__CPM_NO_G425 = 1; if (d) window.__CPM_NO_G3086 = 1; }, [ROSSO, ROSSO86]);
  await page.getByText(/^\s*continua/i).last().click().catch(() => {}); await sleep(3000);
  const pend0 = await page.evaluate(() => window.__CPM_CAREER.openingPending());
  await page.getByText(/avvia\s*stagione/i).last().click().catch(() => {}); await sleep(1200);
  /* [giro 3086 · PO-3313] la scelta predefinita e' «Completa»: si parte dal passo 1, con «Veloce» a un tocco sotto */
  const S = await page.evaluate(() => ({ scelta: !!document.querySelector('[data-cpm="apertura3086-veloce"]'), unica: !!document.querySelector('[data-cpm="apertura-425-veloce"]'), passo: /Passo 1 di/.test(document.body.innerText) }));
  if (process.env.CPM_SHOT3086 && !ROSSO && modo === 'veloce') await page.screenshot({ path: process.env.CPM_SHOT3086 });
  if (S.scelta) { await page.locator('[data-cpm="apertura3086-veloce"]').first().click(); await sleep(600); }
  let V = {};
  if (S.scelta && modo === 'veloce') { /* [giro 2654] la schermata unica si apre subito, senza la finestra della scelta */
    V = await page.evaluate(() => ({ modale: !!document.querySelector('[data-cpm="apertura-425-veloce"]'), voci: [...document.querySelectorAll('[data-voce425]')].map(e => e.dataset.voce425), over: document.documentElement.scrollWidth > 412 }));
    if (!ROSSO) await page.screenshot({ path: process.env.CPM_SHOT || '/tmp/apertura-425.png' });
    await page.locator('[data-cpm="apertura-425-avvia"]').first().click(); await attendiSalvataggio543(page, { motivo: 'apertura-425 r.21' });
    V.dopo = await page.evaluate(() => window.__CPM_CAREER.openingPending());
    V.stato = await page.evaluate(() => { const p = JSON.parse(localStorage.getItem('cpm-v3')).player; return { camp: p.campDone, maglia: p.jerseyNumSeason, pres: p.presentSeason, tono: p.seasonPledge && p.seasonPledge.tone }; });
  }
  if (S.scelta && modo === 'completa') {
    await page.locator('[data-cpm="apertura-425-completa"]').first().click(); await sleep(600);
    V = await page.evaluate(() => ({ passo: /Passo 1 di/.test(document.body.innerText), veloce: !!document.querySelector('[data-cpm="apertura-425-veloce"]') }));
  }
  await browser.close(); srv.close(); return { pend0, S, V, errors };
}
const A = await parti('veloce'), B = await parti('completa');
const err = [];
console.log(`braccio ${ROSSO ? 'ROSSO' : 'VERDE'} · veloce ${JSON.stringify({ ...A, errors: A.errors.length })} · completa ${JSON.stringify({ ...B, errors: B.errors.length })}`);
if (!A.S.scelta) err.push('la scelta Veloce/Completa non compare a inizio stagione');
if (!A.S.passo || A.S.unica) err.push('l\'apertura non parte dai passi uno alla volta (predefinita: Completa)');
if (A.S.scelta) {
  if (A.pend0.length < 2) err.push('prova mal impostata: passi pendenti ' + A.pend0.length);
  if (!A.V.modale || A.V.voci.length < 3) err.push('schermata Veloce senza le voci: ' + JSON.stringify(A.V.voci)); if (A.V.over) err.push('scroll orizzontale a 412 px');
  if ((A.V.dopo || ['x']).length) err.push('dopo «Avvia» restano passi: ' + JSON.stringify(A.V.dopo));
  if (!A.V.stato || !A.V.stato.camp || A.V.stato.maglia !== 2 || A.V.stato.pres !== 2 || A.V.stato.tono !== 'equilibrato') err.push('stato dopo Veloce: ' + JSON.stringify(A.V.stato));
  if (!B.V.passo || B.V.veloce) err.push('«Completa» non riporta ai passi uno alla volta');
}
if (A.errors.length || B.errors.length) err.push('errori: ' + [...A.errors, ...B.errors].join(' | '));
console.log(err.length ? '❌ ROSSO — ' + err.join(' · ') : '✅ VERDE'); process.exit(err.length ? 1 : 0);
