#!/usr/bin/env node
/* [giro 3861 · PO-4088] GUARDIANO: la data del salvataggio nella schermata d'avvio e' la stessa scritta di prima e non carica i dati delle lingue.
     U · 4.000 istanti fra il 2000 e il 2060 (piu' i cambi d'ora di Roma): data3861 = toLocaleDateString("it-IT", ...) carattere per carattere;
     N · aprendo il gioco con un salvataggio, fino a «Continua», nessuna chiamata a toLocaleDateString/toLocaleTimeString/DateTimeFormat;
     V · la scritta sulla schermata e' quella attesa.
   Uso: npm run data-3861 · CPM_ROSSO=1 deve far cadere N. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 412, height: 915 }, serviceWorkers: 'block', timezoneId: 'Europe/Rome' }); await installCdnRoutes(ctx); const p = await ctx.newPage(), testo = fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url), 'utf8');
await p.addInitScript(([s, r]) => { window.__CPM_NO_G4153 = 1;/* [giro 4153] la data sta nella schermata di prima; la Locandina non la mostra */ if (r) window.__CPM_NO_G3861 = 1; window.__N61 = 0; for (const k of ['toLocaleDateString', 'toLocaleTimeString']) { const f = Date.prototype[k]; Date.prototype[k] = function (...a) { window.__N61++; return f.apply(this, a); }; } const D = Intl.DateTimeFormat; Intl.DateTimeFormat = function (...a) { window.__N61++; return new D(...a); }; Intl.DateTimeFormat.prototype = D.prototype; try { localStorage.setItem('cpm-v3', s); } catch (e) {} }, [testo, ROSSO]);
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().waitFor({ timeout: 60000 }); await sleep(500);
const r = await p.evaluate(t => { const n = window.__N61, O = { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' }, L = x => new Date(x).toLocaleDateString('it-IT', O), male = []; let q = 0; const prova = x => { q++; const a = data3861(x), z = L(x); if (a !== z) male.push([x, a, z]); };
  for (let i = 0; i < 4000; i++) prova(Date.UTC(2000, 0, 1) + i * 473385599); for (const g of [Date.UTC(2026, 2, 29), Date.UTC(2026, 9, 25)]) for (let m = -180; m < 240; m += 10) prova(g + m * 60000); const s = JSON.parse(t).savedAt; return { n, q, male: male.slice(0, 3), quanti: male.length, atteso: s ? L(s) : null, testo: document.body.innerText }; }, testo);
await b.close(); srv.close(); const scritta = (r.testo.match(/💾[^\n]*/) || [''])[0].trim();
const E = [['U', !r.quanti, `istanti ${r.q}, diversi ${r.quanti} ${JSON.stringify(r.male)}`], ['N', r.n === 0, `chiamate alle date delle lingue fino a «Continua»: ${r.n}`], ['V', /^💾 (\d\d\/\d\d\/\d\d, \d\d:\d\d)$/.test(scritta) && (!r.atteso || scritta.endsWith(r.atteso)), `sulla schermata «${scritta}», attesa «${r.atteso}»`]];
for (const [n, ok, d] of E) console.log(`  ${ok ? '✓' : '✗'} ${n} · ${d}`); const V = E.every(e => e[1]); console.log(`${V ? '✅' : '❌'} data-3861 [${ROSSO ? 'rosso' : 'verde'}]`); process.exit(V ? 0 : 1);
