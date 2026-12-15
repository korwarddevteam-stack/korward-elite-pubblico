#!/usr/bin/env node
/* [giro 981 · PO-1068, scelta PO 15/12 «Conta a metà come i beni»] GUARDIANO: l'accademia dell'eroe entra nel patrimonio netto a meta' del costo.
   Verde: senza accademia = saldo; livello 1 = +75.000; livello 2 = +675.000; livello 3 = +2.175.000; livello assente = 1; i beni contano come prima.
   Rosso: CPM_PROVA_ROSSO=1 accende __CPM_NO_G981 e pretende che i casi con accademia cadano. */
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriBancoV2 } from './lib/banco-v2.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const ROSSO = !!process.env.CPM_PROVA_ROSSO;
const srv = await startServer(); const b = await launchBrowser(); const port = srv.address().port; const errs = [];
const { page } = await apriBancoV2(b, port, { k: 'tel', w: 412, h: 915, touch: true }, { errs, prep: '' });
if (!page) { console.log('FAIL banco non raggiunto'); process.exit(1); }
if (ROSSO) await page.evaluate(() => { window.__CPM_NO_G981 = true; });
const r = await page.evaluate(() => { const n = (p) => patrimonioNetto24({ bankBalance: 1000000, ...p });
  const beni = (patrimonioNetto24({ bankBalance: 0, beni24: ['fondazione'] }));
  return { senza: n({}), lv1: n({ academy24: { tot: 0 } }), lv2: n({ academy24: { lv: 2 } }), lv3: n({ academy24: { lv: 3 } }), lvMatto: n({ academy24: { lv: 9 } }), beni, ipotesi: typeof legacyPatrimonio24 === 'function' ? legacyPatrimonio24({ bankBalance: 1000000, academy24: { lv: 3, tot: 0 } }).netto : null }; });
console.log(JSON.stringify(r));
const att = { senza: 1000000, lv1: 1075000, lv2: 1675000, lv3: 3175000, lvMatto: 1075000 };
const bad = Object.keys(att).filter(k => r[k] !== att[k]).map(k => `${k}: ${r[k]} invece di ${att[k]}`);
if (r.ipotesi !== 3175000) bad.push('eredita: netto ' + r.ipotesi);
const attesoFallo = ROSSO ? bad.length >= 3 : bad.length === 0;
console.log((ROSSO ? 'ROSSO ' : 'VERDE ') + (attesoFallo ? 'OK' : 'KO ' + bad.join(' | ')));
await b.close(); srv.close(); process.exit(attesoFallo ? 0 : 1);
