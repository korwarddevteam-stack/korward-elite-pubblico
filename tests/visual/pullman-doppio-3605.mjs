#!/usr/bin/env node
/* [giro 3605 · PO-3832, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D»] DUE PULLMAN INSIEME. Dal giro 3499 il pullman del ritiro si prepara dietro la Home: se si butta mentre se ne apre un altro
   («Tournée estiva» -> «Salta il racconto»), chi si chiudeva svuotava i testimoni dell'altro e la fila dei compagni restava ferma («P.passo is not a function», trovato dal robot censo-3559).
   Banco: si monta il pullman A, poi B; appena A si chiude B sta ancora vestendo la fila. B deve finire senza errori, con le sue 5 persone, e la fila deve avanzare.
   Poi si chiude anche B: i testimoni devono restare senza pezzi di scena (regola del 3341). Uso: npm run pullman-doppio-3605 · CPM_ROSSO=1 (__CPM_NO_G3605) deve bocciare. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', KO = [], no = m => KO.push(m), srv = await startServer(), b = await launchBrowser(), page = await (await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' })).newPage(), err = [];
await installCdnRoutes(page); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
await page.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G3605 = window.__CPM_NO_G3755 = 1;/* il 3755 da solo salva gia' la fila di B */ }, ROSSO);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
const apri = k => page.evaluate(k => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#000'; document.body.appendChild(d); const r = ReactDOM.createRoot(d), c = CLUBS.find(x => x.lg === 'Lega A') || CLUBS[0]; r.render(React.createElement(Pullman1020, { club: c, opp: c, stadio: 'Prova', tod: 'day', parte: { nomi: { compagni: ['Luca Ferri', 'Marco Bassi', 'Davide Conti', 'Paolo Greco'], mister: 'Carlo Bruni' } } })); (window.__R3605 = window.__R3605 || {})[k] = () => { r.unmount(); d.remove(); }; }, k);
const G = () => page.evaluate(() => { const g = window.__CPM_G1020 || {}, i = g.imbarco3342; return { pronta: !!g.pronta, e: g.errore || null, i: !!i, n: i && i.n, ie: i && i.errore, passo: !!(i && i.passo), dentro: i && i.dentro }; });
try {
  await apri('A'); await page.waitForFunction(() => window.__CPM_G1020 && window.__CPM_G1020.imbarco3342, null, { timeout: 60000 }); await page.evaluate(() => { window.__A = window.__CPM_G1020; });
  await apri('B'); await page.waitForFunction(() => window.__CPM_G1020 !== window.__A && window.__CPM_G1020.imbarco3342, null, { timeout: 60000, polling: 20 }); const prima = await G(); if (prima.n) no('prova non valida: la fila di B era gia\' pronta');
  await page.evaluate(() => { window.__R3605.A(); }); await page.waitForFunction(() => { const i = (window.__CPM_G1020 || {}).imbarco3342; return !i || i.pronti; }, null, { timeout: 60000 }).catch(() => no('la fila di B non arriva')); await sleep(500);
  const g = await G(); if (!g.passo || g.n !== 5 || g.ie) no('la fila di B: ' + JSON.stringify(g)); await page.waitForFunction(() => ((window.__CPM_G1020 || {}).imbarco3342 || {}).dentro > 0, null, { timeout: ROSSO ? 30000 : 90000 }).catch(() => no('nessuno sale sul pullman'));
  console.log('B dopo la chiusura di A', JSON.stringify(await G()));
  await page.evaluate(() => { window.__R3605.B(); }); await sleep(800); const resta = await page.evaluate(() => { const g = window.__CPM_G1020 || {}; return !!(g.imbarco3342 && g.imbarco3342.U && g.imbarco3342.U.length); }); if (resta) no('chiusi tutti e due, il testimone tiene ancora la fila');
} catch (e) { no('sonda: ' + String(e && e.message || e).slice(0, 250)); }
if (err.length) no('errori di pagina: ' + err.slice(0, 3).join(' | '));
await b.close(); srv.close(); const bene = ROSSO ? KO.some(m => !/^sonda|non valida/.test(m)) && !KO.some(m => /^sonda|non valida/.test(m)) : !KO.length; console.log(`${bene ? 'PASS' : 'FAIL'} [${ROSSO ? 'rosso' : 'verde'}] due pullman insieme · ${KO.join(' · ')}`); process.exit(bene ? 0 : 1);
