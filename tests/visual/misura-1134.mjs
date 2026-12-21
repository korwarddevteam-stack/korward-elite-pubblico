/* [giro 1134 · PO-386] sonda: foto a 412 px delle schede Carriera>Nazionale e Stagione>Coppe di un eroe in Primavera. Uso: node misura-1134.mjs <prefisso> */
import { apri } from './misura-309-sonda.mjs';
import { sleep } from './lib/harness.mjs';
const pre = process.argv[2] || 'x';
const U = { name: 'Primavera Test', nation: 'Italia', avatarId: 0, proStatus: 'u18', season: 1, week: 6, age: 17, ovr: 62, tutorialDone: true, position: 'Attaccante', form: 70, morale: 70, fatigue: 10, goals: 3, assists: 2, matches: 5, totalMatches: 5, totalGoals: 3, popularity: 22,
  club: { id: 'napoli', n: 'FC Partenope Primavera', a: 'PRT', p: 76, c: '#38bdf8', c2: '#ffffff', nat: '🇮🇹', lg: 'Primavera 1', isU18: true } };
const { page, browser, srv, errors } = await apri(U);
const shot = async n => { await page.screenshot({ path: `out/1134/${pre}-${n}.png`, fullPage: true }); };
const click = async t => { try { await page.getByText(new RegExp(t, 'i')).last().click({ timeout: 4000 }); await sleep(1500); return true; } catch (e) { return false; } };
await click('^\\s*continua'); await sleep(3000); await shot('home');
console.log('carriera', await click('Carriera'), 'nazionale', await click('Nazionale')); await shot('nazionale');
console.log('stagione', await click('Stagione'), 'coppe', await click('Coppe')); await shot('coppe');
console.log('classifica', await click('Classifica')); await shot('classifica');
for (const t of ['Club','Agente','Ufficio','Profilo','Home']) { console.log(t, await click('^\\s*'+t+'\\s*$')); await shot('tab-'+t); }
console.log('errori', errors.join('|'));
await browser.close(); srv.close();
