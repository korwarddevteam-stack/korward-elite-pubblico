#!/usr/bin/env node
/* [giro 3755 · PO-3982] LA SALA STAMPA PREPARATA DIETRO IL PULLMAN NON SI ROMPE QUANDO IL PULLMAN SI CHIUDE. Trovato dal braccio rosso di ritiro-sala-3753: «viva1903.passo is not a function».
   Banco: pullman del ritiro montato, sala stampa montata dopo dietro la pagina, si chiude il pullman, si apre la sala.
     E · nessun errore di pagina   S · aperta la sala, il suo orologio cammina e la platea ha ancora il suo passo   T · del pullman chiuso non resta la fila dei compagni
   Uso: npm run sala-dietro-3755 · CPM_ROSSO=1 (__CPM_NO_G3755) deve bocciare E. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', ko = [], ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); }, srv = await startServer(), b = await launchBrowser(), page = await (await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' })).newPage(), err = [];
await installCdnRoutes(page); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
await page.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G3755 = 1; }, ROSSO);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
const monta = (k, js) => page.evaluate(([k, js]) => { const c = CLUBS.find(x => x.lg === 'Lega A') || CLUBS[0], d = document.createElement('div'); d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#000'; document.body.appendChild(d); const r = ReactDOM.createRoot(d);
  r.render(js === 'pullman' ? React.createElement(Pullman1020, { club: c, opp: c, stadio: 'Prova', tod: 'day', parte: { nomi: { compagni: ['Luca Ferri', 'Marco Bassi', 'Davide Conti', 'Paolo Greco'], mister: 'Carlo Bruni' } } }) : React.createElement(SalaStampa1187, { avatarId: 0, club: c, ctx: 'presentazione', eroe: 'Prova', testate: [] })); (window.__R55 = window.__R55 || {})[k] = () => { r.unmount(); d.remove(); }; }, [k, js]);
const sala = () => page.evaluate(() => { const s = window.__CPM_SALA1187 || {}; return { pronta: !!s.pronta, t: s.t, fot: s.fot, e: s.errore || null }; });
try {
  await monta('P', 'pullman'); await page.waitForFunction(() => window.__CPM_G1020 && window.__CPM_G1020.pronta, null, { timeout: 60000 }); await page.evaluate(() => { window.__P55 = window.__CPM_G1020; });
  await monta('S', 'sala'); await page.waitForFunction(() => (window.__CPM_SALA1187 || {}).pronta, null, { timeout: 60000 }); await sleep(800);
  await page.evaluate(() => window.__R55.P()); await sleep(1500); const a = await sala(); await sleep(3000); const z = await sala();
  ok('S', a.pronta && z.fot > a.fot && z.t > a.t, `fotogrammi ${a.fot} -> ${z.fot}, orologio ${a.t} -> ${z.t}`);
  ok('T', await page.evaluate(() => { const i = window.__P55.imbarco3342; return !(i && i.U && i.U.length); }), 'il pullman chiuso non tiene la fila');
  await page.evaluate(() => window.__R55.S()); await sleep(500);
} catch (e) { ok('sonda', false, String(e && e.message || e).slice(0, 250)); }
ok('E', !err.length, `errori ${err.length}${err.length ? ' ' + err[0] : ''}`);
await b.close(); srv.close(); const K = [...new Set(ko)].sort().join(), buono = ROSSO ? ko.includes('E') && !ko.includes('sonda') && !ko.includes('T') : !K; console.log(`${buono ? 'PASS' : 'FAIL'} [${ROSSO ? 'rosso' : 'verde'}] falliti: ${K || 'nessuno'}`); process.exit(buono ? 0 : 1);
