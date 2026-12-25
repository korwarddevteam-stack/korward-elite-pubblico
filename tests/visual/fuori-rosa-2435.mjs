/* [giro 2435] Un professionista con ruolo «primavera» (fiducia del mister bassa) vede «Fuori rosa» nel badge del Profilo, non «Primavera»; un U18 resta «Primavera».
   Rosso: CPM_NO_G2435=1 (esce 0 se il rosso mostra «Primavera»). */
import { apri } from './misura-309-sonda.mjs';
import { sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G2435;
const U = { name: 'Eroe Fuori', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 9, week: 3, age: 34, ovr: 81, tutorialDone: true, position: 'Attaccante', coachTrust: 20, squadRole: 'primavera',
  club: { id: 'aug', n: 'FC Augusta', a: 'AGS', p: 66, c: '#16a34a', c2: '#ffffff', nat: '🇩🇪', lg: 'Deutsche Liga' }, contract: { duration: 3, wage: 3000, expiresAtSeason: 12 } };
const { page, browser, srv, errors } = await apri(U);
if (ROSSO) await page.evaluate(() => { window.__CPM_NO_G2435 = 1; });
await page.getByText(/^\s*continua/i).last().click().catch(() => {}); await sleep(2500);
await page.getByText(/^\s*carriera\s*$/i).last().click(); await sleep(1500);
const T = await page.evaluate(() => { const t = document.body.innerText; return { fuori: /Fuori rosa/.test(t), prim: /\bPrimavera\b/.test(t) && /Prossimo gradino/.test(t) || /(^|\n)\s*Primavera\s*($|\n)/.test(t) }; });
await browser.close(); srv.close();
console.log(`braccio ${ROSSO ? 'ROSSO' : 'VERDE'} ${JSON.stringify(T)} errori ${errors.length}`);
if (ROSSO) process.exit(T.fuori ? 1 : 0);
process.exit(T.fuori && !errors.length ? 0 : 1);
