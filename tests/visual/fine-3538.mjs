#!/usr/bin/env node
/* [giro 3538 · PO-3765] UNA SCENA PREPARATA CHE FINISCE DA SOLA SI CHIUDE DAVVERO.
   Dal giro 3437 le scene della settimana si montano di nascosto e poi passano davanti. Il timer di fine scena chiamava la chiusura della copia nascosta: la scena spariva ma il gioco la credeva
   aperta, e quella dopo non arrivava piu'. Carriera vera (fixtures/carriera-2483.json), tre pagine insieme:
     staff · impegno · infermeria: la scena si apre preparata, finisce DA SOLA (nessun tocco), non lascia niente, e la scena dopo dello stesso tipo si apre e si vede
   Uso: npm run fine-3538 · CPM_ROSSO=1 (__CPM_NO_G3538): in tutte e tre la scena dopo non arriva. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', testo = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8'), srv = await startServer(), b = await launchBrowser();
const CASI = { staff: [['staff', 'trainer2', { tipo: 'trainer', liv: 2 }], ['vita', 'nascita', undefined]/* sempre ammessa: le altre sono una a settimana */, 'scelta2569'],
  impegno: [['impegno', { tipo: 'spot' }], ['impegno', { tipo: 'scuola' }], 'impegno863'], infermeria: [['infermeria', { tipo: 'fisio', label: 'Stiramento' }], ['infermeria', { tipo: 'visita' }], 'infermeria1018'] };
async function caso(nome) { const [s1, s2, cpm] = CASI[nome], O = { nome }, pe = []; try {
  const pg = await (await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' })).newPage(); await installCdnRoutes(pg); pg.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await pg.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_SCENE2569: 1, __CPM_IMPEGNI863: 1, __CPM_INFERMERIA1018: 1 }, r ? { __CPM_NO_G3538: 1 } : {}); if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); }, [testo, ROSSO]);
  await pg.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await pg.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 60000 });
  await pg.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.apriScelta3437, null, { timeout: 60000 }); await sleep(2500); await pg.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(1000);
  const apri = a => pg.evaluate(a => { const C = window.__CPM_CAREER; if (a[0] === 'impegno' || a[0] === 'infermeria') { C.apri3438(a[0], a[1]); return true; } return C.apriScelta3437(a[0], a[1], a[2]); }, a), sel = `[data-cpm="${cpm}"]`;
  const vista = ms => pg.waitForFunction(s => { const e = document.querySelector(s), c = e && !e.closest('[data-pronta3441="attesa"]') && [...e.querySelectorAll('canvas')].find(x => x.width > 50); return !!c && !/brightness\(0\)/.test(c.style.filter || ''); }, sel, { timeout: ms, polling: 200 }).then(() => true, () => false);
  O.parte = await apri(s1) === true; O.prima = await vista(50000); O.preparata = await pg.evaluate(() => !!document.querySelector('[data-pronta3441="presa"]'));
  O.finita = await pg.waitForFunction(s => !document.querySelector(s), sel, { timeout: 45000, polling: 200 }).then(() => true, () => false); await sleep(1500); [O.resti, O.altre] = await pg.evaluate(k => { const L = [...document.querySelectorAll('[data-pronta3441]')].map(x => x.dataset.k3441); return [L.filter(x => x === k).length, L.filter(x => x !== k).join()]; }, nome === 'staff' ? 'scelta' : nome); /* le altre in fila (intervista, ritiro) possono ripartire: non sono avanzi */
  O.accetta = await apri(s2) === true; O.dopo = O.accetta && await vista(ROSSO ? 30000 : 50000); await pg.context().close(); } catch (e) { O.err = String(e && e.message || e).slice(0, 200); }
  O.pe = pe.slice(0, 2); O.base = !O.err && !pe.length && O.parte && O.prima && O.preparata && O.finita; O.ok = O.base && !O.resti && O.dopo; return O; }
const R = await Promise.all(Object.keys(CASI).map(caso)); for (const O of R) console.log(`  ${O.ok ? '✓' : '✗'} ${JSON.stringify(O)}`);
const buono = ROSSO ? R.every(O => O.base && !O.dopo) : R.every(O => O.ok); console.log(ROSSO ? (buono ? 'PASS [rosso] senza il 3538 la scena dopo non arriva' : 'FAIL [rosso] la scena dopo arriva lo stesso, o la prima non e\' andata') : (buono ? 'PASS [verde] la scena che finisce da sola si chiude davvero' : 'FAIL [verde]'));
await b.close(); srv.close(); process.exit(buono ? 0 : 1);
