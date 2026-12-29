#!/usr/bin/env node
/* [giro 3660 · PO-3887, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D»] UN'ALTRA SCENA SI CHIUDE MENTRE IL PULLMAN SI APRE. La pulizia del giro 3398, quando un disegnatore si chiude, toglieva
   le funzioni al testimone del pullman anche se era vivo: buttando l'intervista preparata la fila dei compagni si rompeva («P.passo is not a function», robot censo-3559 su save-1535 e save-194).
   Fuori dal banco (senza ?cpmtest=1 : li' la pulizia e' spenta): si apre il pullman e, mentre veste la fila, si chiude un'altra scena. La fila deve finire e salire; poi, chiuso il pullman, i suoi pezzi se ne vanno.
   Uso: npm run pullman-pulizia-3660 · CPM_ROSSO=1 (__CPM_NO_G3660) deve bocciare. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', KO = [], no = m => KO.push(m), srv = await startServer(), b = await launchBrowser(), page = await (await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' })).newPage(), err = [];
await installCdnRoutes(page); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
await page.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G3660 = 1; }, ROSSO);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
const apri = k => page.evaluate(k => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#000'; document.body.appendChild(d); const r = ReactDOM.createRoot(d), c = CLUBS.find(x => x.lg === 'Lega A') || CLUBS[0]; r.render(React.createElement(Pullman1020, { club: c, opp: c, stadio: 'Prova', tod: 'day', parte: { nomi: { compagni: ['Luca Ferri', 'Marco Bassi', 'Davide Conti', 'Paolo Greco'], mister: 'Carlo Bruni' } } })); (window.__R3605 = window.__R3605 || {})[k] = () => { r.unmount(); d.remove(); }; }, k);
const G = () => page.evaluate(() => { const g = window.__CPM_G1020 || {}, i = g.imbarco3342; return { pronta: !!g.pronta, e: g.errore || null, i: !!i, n: i && i.n, ie: i && i.errore, passo: !!(i && i.passo), dentro: i && i.dentro }; });
try {
  await page.evaluate(() => { const T = THREE, r = new T.WebGLRenderer(), s = new T.Scene(), c = new T.PerspectiveCamera(); s.userData.noVelo1029 = true; s.add(new T.Mesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial())); _velo1029(r); r.render(s, c); window.__ALTRA = r; const f = _lascia3398; window.__PULITE = 0; window._lascia3398 = S => { window.__PULITE++; return f(S); }; });
  await apri('B'); await page.waitForFunction(() => window.__CPM_G1020 && window.__CPM_G1020.imbarco3342, null, { timeout: 60000, polling: 20 });
  const pul = await page.evaluate(() => { const i = window.__CPM_G1020.imbarco3342, gia = i.pronti; __ALTRA.dispose(); return { gia, n: __PULITE }; }); if (pul.gia || !pul.n) no('prova non valida: ' + JSON.stringify(pul));
  await page.waitForFunction(() => { const i = (window.__CPM_G1020 || {}).imbarco3342; return !i || i.pronti; }, null, { timeout: 60000 }).catch(() => no('la fila non arriva')); await sleep(500);
  const g = await G(); if (!g.passo || g.n !== 5 || g.ie) no('la fila di B: ' + JSON.stringify(g)); await page.waitForFunction(() => ((window.__CPM_G1020 || {}).imbarco3342 || {}).dentro > 0, null, { timeout: 45000 }).catch(() => no('nessuno sale sul pullman'));
  console.log('dopo la pulizia', JSON.stringify(await G()));
  await page.evaluate(() => { window.__R3605.B(); }); await sleep(800); const resta = await page.evaluate(() => { const g = window.__CPM_G1020 || {}; return !!(g.imbarco3342 && g.imbarco3342.U && g.imbarco3342.U.length); }); if (resta) no('chiusi tutti e due, il testimone tiene ancora la fila');
} catch (e) { no('sonda: ' + String(e && e.message || e).slice(0, 250)); }
if (err.length) no('errori di pagina: ' + err.slice(0, 3).join(' | '));
await b.close(); srv.close(); const bene = ROSSO ? KO.some(m => !/^sonda|non valida/.test(m)) && !KO.some(m => /^sonda|non valida/.test(m)) : !KO.length; console.log(`${bene ? 'PASS' : 'FAIL'} [${ROSSO ? 'rosso' : 'verde'}] pullman e pulizia di un'altra scena · ${KO.join(' · ')}`); process.exit(bene ? 0 : 1);
