#!/usr/bin/env node
/* [giro 3623 · PO-3850, Antonio 29/12 «La scena sembra bloccata, non termina mai»] UN'ATTESA DIMENTICATA NON FERMA LE ALTRE SCENE.
   Si lascia aperta apposta un'attesa nel conto comune e si apre lo spogliatoio della Nazionale:
     A · la scena finisce da sola · B · l'attesa dimenticata esce dal conto · C · un'attesa vera che torna a disegnare rientra nel conto · E · nessun errore di pagina
   Uso: npm run attesa-persa-3623 (verde e rosso) · CPM_ROSSO=1 solo il rosso: senza il 3623 il tempo di scena resta inchiodato. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(), ko = [], ok = (l, c, t) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + t); };
async function giro(rosso) {
  const pg = await (await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' })).newPage(), pe = []; await installCdnRoutes(pg); pg.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await pg.addInitScript(r => { Object.assign(window, { __CPM_GLB: true, __CPM_SPOG854: 1 }, r ? { __CPM_NO_G3623: 1 } : {}); }, rosso);
  await pg.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await pg.waitForFunction(() => window.__CPM_APRI854, null, { timeout: 60000 });
  const conto = await pg.evaluate(() => { window.__CPM_G854 = null; window.__P3623 = {}; _conta3441(window.__P3623); window.__CPM_APRI854({ tipo: 'nazionale' }); return _VELATI1029; });
  await pg.waitForFunction(() => window.__CPM_G854 && window.__CPM_G854.pronta && window.__CPM_G854.tScena > 0, null, { timeout: 90000, polling: 250 });
  const fine = await pg.waitForFunction(() => window.__CPM_G854.fine || window.__CPM_G854.fineS, null, { timeout: rosso ? 40000 : 90000, polling: 250 }).then(() => true).catch(() => false);
  const r = await pg.evaluate(() => { const G = window.__CPM_G854, W = window.__CPM_W3623 || {}, c = !!window.__P3623.conta41; let torna = null; if (typeof _vivo3623 === 'function' && !c) { _vivo3623(window.__P3623); torna = !!window.__P3623.conta41; } return { t: G.tScena, fot: G.fot, conta: c, tolti: W.tolti | 0, torna }; });
  await pg.close(); return { conto, fine, pe, ...r }; }
let ec = 1;
try {
  if (process.env.CPM_ROSSO !== '1') { const v = await giro(false); ok('A', v.fine, `spogliatoio finito ${v.fine}, tempo di scena ${v.t} s, ${v.fot} fotogrammi`); ok('B', v.conto >= 1 && !v.conta && v.tolti >= 1, `attesa ancora contata ${v.conta}, tolte ${v.tolti}`); ok('C', v.torna === true, `se torna a disegnare rientra nel conto: ${v.torna}`); ok('E', !v.pe.length, `errori ${JSON.stringify(v.pe)}`); }
  const verde = !ko.length, r = await giro(true); const giusto = !r.fine && r.conta && r.fot > 5; console.log(`  ${giusto ? '✓' : '✗'} rosso · senza il 3623 il tempo resta a ${r.t} s dopo ${r.fot} fotogrammi, finito ${r.fine}`);
  ec = verde && giusto ? 0 : 1; console.log(`${ec ? 'FAIL ' + ko : 'PASS'} un'attesa dimenticata non ferma le altre scene`);
} catch (e) { console.log('FAIL errore della sonda: ' + String(e.message).slice(0, 300)); }
await b.close(); srv.close(); process.exit(ec);
