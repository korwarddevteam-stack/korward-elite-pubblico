#!/usr/bin/env node
/* [giro 3560 · PO-3787, Antonio 28/12 «il caricamento è molto lento, a volte diversi secondi»] LA MISURA DEL TELEFONO DICE QUANTO SI ASPETTA OGNI SCENA 3D.
   Carriera vera con un'offerta di trasferimento, misura accesa come dalle Opzioni (chiave cpm-misura1075). Si accetta l'offerta appena la firma è pronta e la si lascia vedere:
     A · la riga «attesa delle scene 3D» nomina la firma, «già pronta», con secondi a meno di 0,6 da quelli cronometrati da fuori
     B · la scena ancora nascosta dietro la Home non viene contata prima del tocco
     C · «Azzera» svuota la riga, nessun errore di pagina; con la misura spenta non c'è nessun contatore
   Uso: npm run attese-3560 · CPM_ROSSO=1 (__CPM_NO_G3560) deve bocciare A. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = !!process.env.CPM_ROSSO, SAVE = fs.readFileSync(new URL('./fixtures/save-1537-offerta.json', import.meta.url), 'utf8');
const srv = await startServer(), b = await launchBrowser(), ko = [], errori = [], ok = (k, v, t) => { console.log(`  ${v ? '✓' : '✗'} ${k} · ${t}`); if (!v) ko.push(k); };
const apri = async misura => { const c = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), pg = await c.newPage(); await installCdnRoutes(pg); pg.on('pageerror', e => errori.push(String(e.message).slice(0, 120)));
  await pg.addInitScript(([s, m, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_FIRMA1019: 1, __CPM_INFERMERIA1018: 1, __CPM_G1253: 1, __CPM_POP224: 1 }, r ? { __CPM_NO_G3560: 1 } : {}); localStorage.setItem('cpm-v3', s); if (m) localStorage.setItem('cpm-misura1075', '1'); }, [SAVE, misura, ROSSO]);
  await pg.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); return pg; };
const pg = await apri(true), riga = () => pg.evaluate(() => (window.__CPM_M1075.testo().split('\n').find(l => l.startsWith('attesa delle scene 3D')) || ''));
await pg.locator('button').filter({ hasText: /Continua/i }).last().tap({ timeout: 90000 });
await pg.waitForFunction(() => statoScelta3437('firma') === 'pronta', null, { timeout: 60000, polling: 200 }); await sleep(800);
const prima = await riga(); ok('B', ROSSO || /: nessuna$/.test(prima), `prima del tocco «${prima}»`);
await pg.evaluate(() => { const t0 = performance.now(); let a = 0; const iv = setInterval(() => { const c = [...document.querySelectorAll('canvas')].find(x => !x.closest('[data-pronta3441="attesa"]') && x.getBoundingClientRect().width > 150 && x.closest('[data-pronta3441="presa"]')); if (!c) return; if (!a) a = performance.now(); const v = /brightness\(0\)/.test(c.style.filter || '') || [...document.querySelectorAll('[data-att2756]')].some(x => !x.closest('[data-pronta3441="attesa"]')); if (!v) { clearInterval(iv); window.__fuori = (performance.now() - a) / 1000; } }, 30); });
await pg.locator('button').filter({ hasText: /accett/i }).last().tap({ timeout: 8000 });
await pg.waitForFunction(() => window.__fuori != null, null, { timeout: 40000 }).catch(() => {}); await sleep(900);
const dopo = await riga(), fuori = await pg.evaluate(() => window.__fuori), m = dopo.match(/firma ([\d.]+) s( gia' pronta)?/);
ok('A', !!m && !!m[2] && Math.abs(+m[1] - fuori) < 0.6, `«${dopo}», cronometrati da fuori ${fuori == null ? 'mai' : fuori.toFixed(2)} s`);
if (!ROSSO) { await pg.evaluate(() => { document.getElementById('m1075b').click(); [...document.querySelectorAll('#m1075p button')].find(x => x.textContent === 'Azzera').click(); }); const zero = await riga(); await pg.close();
  const p2 = await apri(false); await p2.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); const spenta = await p2.evaluate(() => !window.__CPM_M1075); ok('C', /: nessuna$/.test(zero) && spenta && !errori.length, `azzerata «${zero}», misura spenta senza contatori ${spenta}, errori ${JSON.stringify(errori)}`); }
await b.close(); srv.close();
if (ROSSO) { const v = ko.join() === 'A'; console.log(`${v ? 'PASS' : 'FAIL'} [rosso] senza il 3560 la misura non parla delle scene`); process.exit(v ? 0 : 1); }
console.log(`${ko.length ? 'FAIL ' + ko : 'PASS'} [verde] la misura dice quanto si aspetta ogni scena 3D`); process.exit(ko.length ? 1 : 0);
